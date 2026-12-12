// ============================================================================
// Lab #1 campaign mode: 6 months with a shared budget pool (pacing), carry-over
// adstock between months, seasonal + random market events, model noise, and an
// "oracle" plan used to grade decision quality instead of luck.
// ============================================================================
import {
  CHANNEL_IDS,
  EVENT_MAP,
  RANDOM_SHOCK_POOL,
  type ChannelId,
  type IndustryModel,
} from './presets';
import {
  effectiveParams,
  evaluateMonth,
  isEnabled,
  mediaPressure,
  optimizeAt,
  priceEffects,
  zeroVector,
  type ChannelVector,
  type Outcome,
  type ScenarioContext,
} from './engine';

export const CAMPAIGN_MONTHS = 6;
export const TAIL_MONTHS = 3;
export const MONTH_LABELS = ['Tháng 8', 'Tháng 9', 'Tháng 10', 'Tháng 11', 'Tháng 12', 'Tháng 1 (Tết)'];

export function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function gaussian(rand: () => number): number {
  const u = Math.max(1e-9, rand());
  const v = rand();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
}

/** Seasonal skeleton of a Vietnamese H2: Aug → Tết, with two random shocks. */
export function buildCalendar(seed: number): string[] {
  const rand = mulberry32(seed);
  const pool = [...RANDOM_SHOCK_POOL];
  const pick = () => pool.splice(Math.floor(rand() * pool.length), 1)[0];
  const shockA = pick();
  const shockB = pick();
  return ['normal', 'double_day', shockA, 'mega_1111', shockB, 'tet'];
}

export interface MonthDecision {
  spend: ChannelVector;
  voucherPct: number;
}

export interface MonthResult {
  index: number;
  label: string;
  eventId: string;
  isTail: boolean;
  spend: ChannelVector;
  voucherPct: number;
  adstock: ChannelVector;
  expected: Outcome;
  realizedRevenueM: number;
  realizedContributionM: number;
}

export interface HorizonResult {
  months: MonthResult[];
  expectedContributionM: number;
  realizedContributionM: number;
  totalSpendM: number;
}

export function simulateHorizon(params: {
  industry: IndustryModel;
  scaleMult: number;
  calendar: string[];
  decisions: MonthDecision[];
  noiseSeed?: number;
  includeTail?: boolean;
}): HorizonResult {
  const { industry, scaleMult, calendar, decisions } = params;
  const includeTail = params.includeTail ?? true;
  const rand = params.noiseSeed !== undefined ? mulberry32(params.noiseSeed) : null;
  let adstock = zeroVector();
  const months: MonthResult[] = [];
  let expectedTotal = 0;
  let realizedTotal = 0;
  let spendTotal = 0;
  const horizon = decisions.length + (includeTail ? TAIL_MONTHS : 0);

  for (let m = 0; m < horizon; m += 1) {
    const isTail = m >= decisions.length;
    const eventId = isTail ? 'normal' : calendar[m] ?? 'normal';
    const decision = isTail ? { spend: zeroVector(), voucherPct: 0 } : decisions[m];
    const ctx: ScenarioContext = {
      industry,
      scaleMult,
      voucherPct: decision.voucherPct,
      event: EVENT_MAP[eventId] ?? EVENT_MAP.normal,
    };
    const next = zeroVector();
    for (const id of CHANNEL_IDS) {
      const p = effectiveParams(ctx, id);
      next[id] = (1 - p.lambda) * mediaPressure(ctx, id, decision.spend[id]) + p.lambda * adstock[id];
    }
    adstock = next;
    const expected = evaluateMonth(ctx, decision.spend, adstock);

    let realizedRevenue = expected.totalRevenueM;
    let realizedContribution = expected.contributionM;
    if (rand) {
      const price = priceEffects(industry, decision.voucherPct, ctx.event.elasticityMult);
      for (const id of CHANNEL_IDS) {
        const p = effectiveParams(ctx, id);
        if (!p.enabled) continue;
        const eps = gaussian(rand) * p.uncertainty * 0.6;
        const dRev = expected.channels[id].landingM * eps;
        realizedRevenue += dRev;
        realizedContribution += dRev * (1 - price.cogs / price.p - p.feePct / 100);
      }
      // Baseline demand also wobbles a little
      const baseEps = gaussian(rand) * 0.04;
      realizedRevenue += expected.baseRevenueM * baseEps;
      realizedContribution += expected.baseRevenueM * baseEps * (1 - price.cogs - industry.baseFeePct / 100);
    }

    months.push({
      index: m,
      label: isTail ? `Sau chiến dịch +${m - decisions.length + 1}` : MONTH_LABELS[m] ?? `Tháng ${m + 1}`,
      eventId,
      isTail,
      spend: decision.spend,
      voucherPct: decision.voucherPct,
      adstock,
      expected,
      realizedRevenueM: realizedRevenue,
      realizedContributionM: realizedContribution,
    });
    expectedTotal += expected.contributionM;
    realizedTotal += realizedContribution;
    spendTotal += expected.totalSpendM;
  }

  return {
    months,
    expectedContributionM: expectedTotal,
    realizedContributionM: realizedTotal,
    totalSpendM: spendTotal,
  };
}

function horizonValue(
  industry: IndustryModel,
  scaleMult: number,
  calendar: string[],
  spends: ChannelVector[],
  vouchers: number[],
): number {
  return simulateHorizon({
    industry,
    scaleMult,
    calendar,
    decisions: spends.map((spend, i) => ({ spend, voucherPct: vouchers[i] })),
  }).expectedContributionM;
}

export interface OraclePlan {
  spends: ChannelVector[];
  vouchers: number[];
  expectedContributionM: number;
  poolUsedM: number;
}

/**
 * Near-optimal plan with full knowledge of the calendar: greedy allocation of
 * the pool over (month × channel) cells, judged on the whole horizon (adstock
 * tail included), then per-month voucher tuning.
 */
export function computeOracle(params: {
  industry: IndustryModel;
  scaleMult: number;
  calendar: string[];
  poolM: number;
}): OraclePlan {
  const { industry, scaleMult, calendar, poolM } = params;
  const months = calendar.length;
  const enabled = CHANNEL_IDS.filter((id) => isEnabled(industry, id));
  const chunk = poolM / 90;

  const runGreedy = (voucher: number): OraclePlan => {
    const vouchers = new Array<number>(months).fill(voucher);
    const spends = Array.from({ length: months }, () => zeroVector());
    let used = 0;
    let current = horizonValue(industry, scaleMult, calendar, spends, vouchers);
    while (used < poolM - 1e-9) {
      let best: { m: number; id: ChannelId; amount: number; value: number; gain: number } | null = null;
      for (let m = 0; m < months; m += 1) {
        for (const id of enabled) {
          for (const k of [1, 6]) {
            const amount = Math.min(k * chunk, poolM - used);
            const trial = spends.map((s, i) => (i === m ? { ...s, [id]: s[id] + amount } : s));
            const value = horizonValue(industry, scaleMult, calendar, trial, vouchers);
            const gain = (value - current) / amount;
            if (!best || gain > best.gain) best = { m, id, amount, value, gain };
          }
        }
      }
      if (!best || best.gain <= 0) break;
      spends[best.m] = { ...spends[best.m], [best.id]: spends[best.m][best.id] + best.amount };
      used += best.amount;
      current = best.value;
    }
    return { spends, vouchers, expectedContributionM: current, poolUsedM: used };
  };

  // Start 1: greedy over cells. Start 2: steady-state optimum per month, paced by demand.
  let plan = runGreedy(0);
  const weightsByMonth = calendar.map((id) => {
    const ev = EVENT_MAP[id] ?? EVENT_MAP.normal;
    return ev.demand / Math.sqrt(ev.cpm);
  });
  const wSum = weightsByMonth.reduce((a, b) => a + b, 0);
  const paced: ChannelVector[] = calendar.map((id, m) =>
    optimizeAt(
      { industry, scaleMult, voucherPct: 0, event: EVENT_MAP[id] ?? EVENT_MAP.normal },
      (poolM * weightsByMonth[m]) / wSum,
    ),
  );
  const pacedValue = horizonValue(industry, scaleMult, calendar, paced, new Array<number>(months).fill(0));
  if (pacedValue > plan.expectedContributionM) {
    plan = { spends: paced, vouchers: new Array<number>(months).fill(0), expectedContributionM: pacedValue, poolUsedM: poolM };
  }

  // Exchange: add, drop or move one step of budget between (month × channel) cells
  // as long as the whole-horizon contribution improves.
  let spends = plan.spends.map((s) => ({ ...s }));
  const vouchers = [...plan.vouchers];
  let current = horizonValue(industry, scaleMult, calendar, spends, vouchers);
  const apply = (base: ChannelVector[], m: number, id: ChannelId, delta: number) =>
    base.map((s, i) => (i === m ? { ...s, [id]: Math.max(0, s[id] + delta) } : s));
  for (const step of [poolM / 24, poolM / 96]) {
    for (let iter = 0; iter < 150; iter += 1) {
      const used = spends.reduce((acc, s) => acc + CHANNEL_IDS.reduce((x, id) => x + s[id], 0), 0);
      let bestAdd: { m: number; id: ChannelId; g: number } | null = null;
      let bestRem: { m: number; id: ChannelId; g: number } | null = null;
      for (let m = 0; m < months; m += 1) {
        for (const id of enabled) {
          const gAdd = horizonValue(industry, scaleMult, calendar, apply(spends, m, id, step), vouchers) - current;
          if (!bestAdd || gAdd > bestAdd.g) bestAdd = { m, id, g: gAdd };
          if (spends[m][id] >= step - 1e-9) {
            const gRem = horizonValue(industry, scaleMult, calendar, apply(spends, m, id, -step), vouchers) - current;
            if (!bestRem || gRem > bestRem.g) bestRem = { m, id, g: gRem };
          }
        }
      }
      if (bestAdd && bestAdd.g > 1e-6 && used + step <= poolM + 1e-9) {
        spends = apply(spends, bestAdd.m, bestAdd.id, step);
      } else if (bestRem && bestRem.g > 1e-6) {
        spends = apply(spends, bestRem.m, bestRem.id, -step);
      } else if (bestAdd && bestRem && !(bestAdd.m === bestRem.m && bestAdd.id === bestRem.id)) {
        const moved = apply(apply(spends, bestRem.m, bestRem.id, -step), bestAdd.m, bestAdd.id, step);
        const value = horizonValue(industry, scaleMult, calendar, moved, vouchers);
        if (value <= current + 1e-6) break;
        spends = moved;
      } else {
        break;
      }
      current = horizonValue(industry, scaleMult, calendar, spends, vouchers);
    }
  }

  // Per-month voucher tuning (coordinate ascent)
  for (let pass = 0; pass < 2; pass += 1) {
    for (let m = 0; m < months; m += 1) {
      for (let v = 0; v <= 30; v += 2) {
        const trial = vouchers.map((x, i) => (i === m ? v : x));
        const value = horizonValue(industry, scaleMult, calendar, spends, trial);
        if (value > current + 1e-6) {
          current = value;
          vouchers[m] = v;
        }
      }
    }
  }
  const poolUsedM = spends.reduce((acc, s) => acc + CHANNEL_IDS.reduce((x, id) => x + s[id], 0), 0);
  return { spends, vouchers, expectedContributionM: current, poolUsedM };
}

export function zeroPlanValue(industry: IndustryModel, scaleMult: number, calendar: string[]): number {
  return horizonValue(
    industry,
    scaleMult,
    calendar,
    calendar.map(() => zeroVector()),
    calendar.map(() => 0),
  );
}

export type CampaignGrade = 'S' | 'A' | 'B' | 'C';

/** Share of the achievable marketing value (oracle − no-marketing) the student captured. */
export function gradeCampaign(studentM: number, oracleM: number, zeroM: number): {
  grade: CampaignGrade;
  score: number;
} {
  const span = oracleM - zeroM;
  const ratio = span > 0 ? (studentM - zeroM) / span : 1;
  const score = Math.max(0, Math.min(100, Math.round(ratio * 100)));
  const grade: CampaignGrade = score >= 90 ? 'S' : score >= 75 ? 'A' : score >= 55 ? 'B' : 'C';
  return { grade, score };
}
