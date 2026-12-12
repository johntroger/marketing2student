// ============================================================================
// Lab #1 MMM engine: Hill saturation + normalized geometric adstock,
// baseline vs incremental decomposition, cross-channel synergy, exact Shapley
// attribution, profit-based marginal analysis and budget optimizer.
// Money is in million VND (Tr) per month.
// ============================================================================
import {
  CHANNELS,
  CHANNEL_IDS,
  EVENT_MAP,
  SYNERGY,
  type ChannelId,
  type ChannelParams,
  type IndustryModel,
  type MarketEvent,
} from './presets';

export type ChannelVector = Record<ChannelId, number>;

export const zeroVector = (): ChannelVector => ({
  sem: 0,
  paid_social: 0,
  seo: 0,
  kol: 0,
  marketplace: 0,
  crm: 0,
});

export interface ScenarioContext {
  industry: IndustryModel;
  scaleMult: number;
  voucherPct: number;
  event: MarketEvent;
}

export const NORMAL_EVENT = EVENT_MAP.normal;

export function isEnabled(industry: IndustryModel, id: ChannelId): boolean {
  return industry.channels[id] !== null;
}

export function channelLabel(industry: IndustryModel, id: ChannelId): string {
  return industry.labelOverrides?.[id] ?? CHANNELS.find((c) => c.id === id)!.nameVi;
}

export function hill(x: number, beta: number, K: number, S: number): number {
  if (x <= 0 || beta <= 0 || K <= 0) return 0;
  const xs = Math.pow(x, S);
  return (beta * xs) / (Math.pow(K, S) + xs);
}

export function saturation(x: number, K: number, S: number): number {
  if (x <= 0 || K <= 0) return 0;
  const xs = Math.pow(x, S);
  return xs / (Math.pow(K, S) + xs);
}

/** Share of baseline (loyal/organic) buyers who also redeem a sitewide voucher. */
export const BASE_REDEMPTION = 0.6;

/** Price effects of a sitewide voucher. COGS is charged per unit at list price. */
export function priceEffects(industry: IndustryModel, voucherPct: number, elasticityMult = 1) {
  const p = Math.max(0.5, 1 - voucherPct / 100);
  const e = industry.elasticity * elasticityMult;
  // New demand: volume lift p^-e, every new buyer pays the discounted price.
  const incVolumeMult = Math.pow(p, -e);
  const incRevMult = incVolumeMult * p;
  // Baseline: weaker volume lift (40% of e), only part of them redeem the voucher.
  const baseVolumeMult = Math.pow(p, -e * 0.4);
  const basePriceMult = 1 - BASE_REDEMPTION + BASE_REDEMPTION * p;
  const cogs = industry.cogsPct / 100;
  return { p, e, incVolumeMult, incRevMult, baseVolumeMult, basePriceMult, cogs };
}

interface EffectiveParams extends ChannelParams {
  enabled: boolean;
}

export function effectiveParams(ctx: ScenarioContext, id: ChannelId): EffectiveParams {
  const raw = ctx.industry.channels[id];
  if (!raw) {
    return { beta: 0, K: 1, S: 1, lambda: 0, feePct: 0, uncertainty: 0, claimRate: 0, enabled: false };
  }
  const shock = ctx.event.channel[id] ?? 1;
  return {
    ...raw,
    beta: raw.beta * ctx.scaleMult * ctx.event.demand * shock,
    K: raw.K * ctx.scaleMult,
    feePct: raw.feePct + (id === 'marketplace' ? ctx.event.feeAdd : 0),
    enabled: true,
  };
}

/** Converts money into "media pressure": paid media buys less when auctions are expensive. */
export function mediaPressure(ctx: ScenarioContext, id: ChannelId, spendM: number): number {
  const meta = CHANNELS.find((c) => c.id === id)!;
  return meta.paidMedia ? spendM / ctx.event.cpm : spendM;
}

export interface ChannelOutcome {
  id: ChannelId;
  enabled: boolean;
  spendM: number;
  adstockM: number;
  saturation: number;
  /** Stand-alone incremental revenue (no synergy). */
  standaloneM: number;
  /** Revenue transacted through this channel, synergy included. */
  landingM: number;
  feeM: number;
}

export interface Outcome {
  channels: Record<ChannelId, ChannelOutcome>;
  baseRevenueM: number;
  incrementalRevenueM: number;
  totalRevenueM: number;
  totalSpendM: number;
  cogsM: number;
  feesM: number;
  marginRate: number;
  /** Revenue − COGS − fees − marketing spend. */
  contributionM: number;
  /** Contribution minus what the business would earn with zero marketing (same voucher/event). */
  incrementalProfitM: number;
}

/** Evaluates one month. `spend` is the cost; response is driven by adstocked `adstock`. */
export function evaluateMonth(
  ctx: ScenarioContext,
  spend: ChannelVector,
  adstock: ChannelVector,
): Outcome {
  const price = priceEffects(ctx.industry, ctx.voucherPct, ctx.event.elasticityMult);
  const params = {} as Record<ChannelId, EffectiveParams>;
  const standalone = zeroVector();
  const h = zeroVector();
  for (const id of CHANNEL_IDS) {
    const p = effectiveParams(ctx, id);
    params[id] = p;
    if (!p.enabled) continue;
    standalone[id] = hill(adstock[id], p.beta, p.K, p.S) * price.incRevMult;
    h[id] = saturation(adstock[id], p.K, p.S);
  }

  const channels = {} as Record<ChannelId, ChannelOutcome>;
  let incremental = 0;
  let fees = 0;
  let totalSpend = 0;
  for (const id of CHANNEL_IDS) {
    let lift = 0;
    for (const from of CHANNEL_IDS) {
      if (from === id) continue;
      lift += (SYNERGY[from]?.[id] ?? 0) * h[from];
    }
    const landing = standalone[id] * (1 + lift);
    const fee = (landing * params[id].feePct) / 100;
    incremental += landing;
    fees += fee;
    totalSpend += spend[id];
    channels[id] = {
      id,
      enabled: params[id].enabled,
      spendM: spend[id],
      adstockM: adstock[id],
      saturation: h[id],
      standaloneM: standalone[id],
      landingM: landing,
      feeM: fee,
    };
  }

  const baseListM = ctx.industry.baseRevenueM * ctx.scaleMult * ctx.event.demand * price.baseVolumeMult;
  const base = baseListM * price.basePriceMult;
  const baseFee = (base * ctx.industry.baseFeePct) / 100;
  const total = base + incremental;
  const cogsM = price.cogs * (baseListM + incremental / price.p);
  const contribution = total - cogsM - fees - baseFee - totalSpend;
  const baseOnlyContribution = base - baseFee - price.cogs * baseListM;

  return {
    channels,
    baseRevenueM: base,
    incrementalRevenueM: incremental,
    totalRevenueM: total,
    totalSpendM: totalSpend,
    cogsM,
    feesM: fees + baseFee,
    marginRate: total > 0 ? 1 - cogsM / total : 0,
    contributionM: contribution,
    incrementalProfitM: contribution - baseOnlyContribution,
  };
}

/** Steady state: same spend every month; normalized adstock converges to media pressure. */
export function steadyAdstock(ctx: ScenarioContext, spend: ChannelVector): ChannelVector {
  const a = zeroVector();
  for (const id of CHANNEL_IDS) a[id] = mediaPressure(ctx, id, spend[id]);
  return a;
}

/** First month from a cold start: A1 = (1 − λ)·x. */
export function coldStartAdstock(ctx: ScenarioContext, spend: ChannelVector): ChannelVector {
  const a = zeroVector();
  for (const id of CHANNEL_IDS) {
    const p = effectiveParams(ctx, id);
    a[id] = (1 - p.lambda) * mediaPressure(ctx, id, spend[id]);
  }
  return a;
}

export function weightsToSpend(
  industry: IndustryModel,
  weights: ChannelVector,
  totalBudgetM: number,
): ChannelVector {
  const out = zeroVector();
  let sum = 0;
  for (const id of CHANNEL_IDS) if (isEnabled(industry, id)) sum += Math.max(0, weights[id]);
  if (sum <= 0) return out;
  for (const id of CHANNEL_IDS) {
    out[id] = isEnabled(industry, id) ? (totalBudgetM * Math.max(0, weights[id])) / sum : 0;
  }
  return out;
}

export function steadyOutcome(ctx: ScenarioContext, spend: ChannelVector): Outcome {
  return evaluateMonth(ctx, spend, steadyAdstock(ctx, spend));
}

// ---------------------------------------------------------------------------
// Marginal analysis
// ---------------------------------------------------------------------------
export type ChannelStatus = 'off' | 'below_threshold' | 'scale_up' | 'near_optimal' | 'over_spent';

export interface MarginalRow {
  id: ChannelId;
  /** Extra total revenue per extra 1đ spent (synergy included). */
  mRoas: number;
  /** Extra contribution before ad cost per extra 1đ. Breakeven = 1. */
  mPoas: number;
  /** Revenue landing on the channel / its spend. */
  avgRoas: number;
  status: ChannelStatus;
}

export function marginalAnalysis(ctx: ScenarioContext, spend: ChannelVector): MarginalRow[] {
  const total = CHANNEL_IDS.reduce((s, id) => s + spend[id], 0);
  const delta = Math.max(0.2 * ctx.scaleMult, total * 0.01);
  const baseOut = steadyOutcome(ctx, spend);
  return CHANNEL_IDS.map((id) => {
    const p = effectiveParams(ctx, id);
    if (!p.enabled) return { id, mRoas: 0, mPoas: 0, avgRoas: 0, status: 'off' as const };
    const out = steadyOutcome(ctx, { ...spend, [id]: spend[id] + delta });
    const mRoas = (out.totalRevenueM - baseOut.totalRevenueM) / delta;
    const mPoas = (out.contributionM - baseOut.contributionM) / delta + 1;
    const avgRoas = spend[id] > 0 ? baseOut.channels[id].landingM / spend[id] : 0;
    // Inflection of the Hill S-curve: below it, average return still rises with spend.
    const pressure = mediaPressure(ctx, id, spend[id]);
    const inflection = p.S > 1 ? p.K * Math.pow((p.S - 1) / (p.S + 1), 1 / p.S) : 0;
    let status: ChannelStatus;
    if (spend[id] <= 0.0001) status = mPoas > 1 ? 'scale_up' : 'off';
    else if (pressure < inflection * 0.8 && avgRoas < mRoas) status = 'below_threshold';
    else if (mPoas < 0.9) status = 'over_spent';
    else if (mPoas > 1.3) status = 'scale_up';
    else status = 'near_optimal';
    return { id, mRoas, mPoas, avgRoas, status };
  });
}

// ---------------------------------------------------------------------------
// Exact Shapley attribution over the synergy value function
// ---------------------------------------------------------------------------
export interface AttributionRow {
  id: ChannelId;
  spendM: number;
  shapleyM: number;
  /** v(N) − v(N \ {i}): what a holdout / geo-lift test would measure. */
  holdoutM: number;
  platformReportedM: number;
  lastClickPct: number;
  firstClickPct: number;
  linearPct: number;
  uShapedPct: number;
  shapleyPct: number;
}

function factorial(n: number): number {
  let r = 1;
  for (let i = 2; i <= n; i += 1) r *= i;
  return r;
}

export function computeAttribution(ctx: ScenarioContext, spend: ChannelVector): {
  rows: AttributionRow[];
  outcome: Outcome;
  platformTotalM: number;
  trueIncrementalM: number;
} {
  const outcome = steadyOutcome(ctx, spend);
  const ids = CHANNEL_IDS;
  const n = ids.length;
  const R = ids.map((id) => outcome.channels[id].standaloneM);
  const h = ids.map((id) => outcome.channels[id].saturation);

  const value = (mask: number): number => {
    let v = 0;
    for (let i = 0; i < n; i += 1) {
      if (!(mask & (1 << i))) continue;
      let lift = 0;
      for (let j = 0; j < n; j += 1) {
        if (j === i || !(mask & (1 << j))) continue;
        lift += (SYNERGY[ids[j]]?.[ids[i]] ?? 0) * h[j];
      }
      v += R[i] * (1 + lift);
    }
    return v;
  };

  const full = (1 << n) - 1;
  const vCache = new Float64Array(1 << n);
  for (let m = 0; m <= full; m += 1) vCache[m] = value(m);
  const fn = factorial(n);
  const shapley = new Array<number>(n).fill(0);
  for (let i = 0; i < n; i += 1) {
    for (let m = 0; m <= full; m += 1) {
      if (m & (1 << i)) continue;
      let size = 0;
      for (let b = m; b; b &= b - 1) size += 1;
      const w = (factorial(size) * factorial(n - size - 1)) / fn;
      shapley[i] += w * (vCache[m | (1 << i)] - vCache[m]);
    }
  }

  // Rule-based attribution of the journeys a tracking pixel would see
  const roleOf = (i: number) => CHANNELS.find((c) => c.id === ids[i])!;
  const touch = ids.map((_, i) => h[i] * roleOf(i).touchWeight);
  const share = (score: number[]) => {
    const s = score.reduce((a, b) => a + b, 0) || 1;
    return score.map((x) => (x / s) * 100);
  };
  const last = share(ids.map((_, i) => touch[i] * roleOf(i).role.last));
  const first = share(ids.map((_, i) => touch[i] * roleOf(i).role.first));
  const linear = share(
    ids.map((_, i) => touch[i] * ((roleOf(i).role.first + roleOf(i).role.mid + roleOf(i).role.last) / 3)),
  );
  const uShaped = share(
    ids.map((_, i) => touch[i] * (0.4 * roleOf(i).role.first + 0.2 * roleOf(i).role.mid + 0.4 * roleOf(i).role.last)),
  );
  const totalShapley = shapley.reduce((a, b) => a + b, 0) || 1;

  let platformTotal = 0;
  const rows: AttributionRow[] = ids.map((id, i) => {
    const p = effectiveParams(ctx, id);
    const claimed = spend[id] > 0 ? outcome.baseRevenueM * p.claimRate * h[i] : 0;
    const reported = outcome.channels[id].landingM + claimed;
    platformTotal += reported;
    return {
      id,
      spendM: spend[id],
      shapleyM: shapley[i],
      holdoutM: vCache[full] - vCache[full & ~(1 << i)],
      platformReportedM: reported,
      lastClickPct: last[i],
      firstClickPct: first[i],
      linearPct: linear[i],
      uShapedPct: uShaped[i],
      shapleyPct: (shapley[i] / totalShapley) * 100,
    };
  });

  return { rows, outcome, platformTotalM: platformTotal, trueIncrementalM: vCache[full] };
}

// ---------------------------------------------------------------------------
// Budget optimizer (steady state)
// ---------------------------------------------------------------------------

/**
 * Profit-maximizing split of a fixed budget. Multi-start (greedy fill with
 * lookahead, equal split, industry default, warm start) followed by pairwise
 * exchanges, because S-curves make the problem non-convex.
 */
export function optimizeAt(ctx: ScenarioContext, budgetM: number, warm?: ChannelVector): ChannelVector {
  const enabled = CHANNEL_IDS.filter((id) => isEnabled(ctx.industry, id));
  const profit = (v: ChannelVector) => steadyOutcome(ctx, v).contributionM;
  if (budgetM <= 0 || enabled.length === 0) return zeroVector();

  const scaled = (v: ChannelVector): ChannelVector => {
    const out = zeroVector();
    const total = enabled.reduce((s, id) => s + Math.max(0, v[id]), 0);
    if (total <= 0) return out;
    for (const id of enabled) out[id] = (Math.max(0, v[id]) / total) * budgetM;
    return out;
  };

  const greedy = (): ChannelVector => {
    let spend = zeroVector();
    const chunk = budgetM / 60;
    let used = 0;
    let current = profit(spend);
    while (used < budgetM - 1e-9) {
      let bestId = enabled[0];
      let bestGain = -Infinity;
      let bestAmount = chunk;
      for (const id of enabled) {
        for (const k of [1, 4, 12, 30]) {
          const amount = Math.min(k * chunk, budgetM - used);
          const gain = (profit({ ...spend, [id]: spend[id] + amount }) - current) / amount;
          if (gain > bestGain) {
            bestGain = gain;
            bestId = id;
            bestAmount = amount;
          }
        }
      }
      spend = { ...spend, [bestId]: spend[bestId] + bestAmount };
      used += bestAmount;
      current = profit(spend);
    }
    return spend;
  };

  const exchange = (start: ChannelVector): { spend: ChannelVector; value: number } => {
    let spend = { ...start };
    let current = profit(spend);
    for (const step of [budgetM / 8, budgetM / 30, budgetM / 120]) {
      for (let iter = 0; iter < 150; iter += 1) {
        let best: { from: ChannelId; to: ChannelId; value: number } | null = null;
        for (const from of enabled) {
          const amount = Math.min(step, spend[from]);
          if (amount <= 1e-9) continue;
          for (const to of enabled) {
            if (to === from) continue;
            const value = profit({ ...spend, [from]: spend[from] - amount, [to]: spend[to] + amount });
            if (value > current + 1e-6 && (!best || value > best.value)) best = { from, to, value };
          }
        }
        if (!best) break;
        const amount = Math.min(step, spend[best.from]);
        spend = { ...spend, [best.from]: spend[best.from] - amount, [best.to]: spend[best.to] + amount };
        current = best.value;
      }
    }
    return { spend, value: current };
  };

  const equal = zeroVector();
  for (const id of enabled) equal[id] = 1;
  const starts: ChannelVector[] = [greedy(), scaled(equal), scaled(ctx.industry.defaultWeights)];
  if (warm) starts.push(scaled(warm));
  let best = exchange(starts[0]);
  for (const s of starts.slice(1)) {
    const r = exchange(s);
    if (r.value > best.value) best = r;
  }
  return best.spend;
}

export interface FrontierPoint {
  budgetM: number;
  contributionM: number;
  spend: ChannelVector;
}

/** Profit-maximizing allocation at each total budget level (efficient frontier). */
export function buildFrontier(ctx: ScenarioContext, maxBudgetM: number, steps = 25): FrontierPoint[] {
  const points: FrontierPoint[] = [];
  let warm: ChannelVector | undefined;
  for (let i = 0; i <= steps; i += 1) {
    const budget = (maxBudgetM * i) / steps;
    const spend = optimizeAt(ctx, budget, warm);
    if (budget > 0) warm = spend;
    points.push({ budgetM: budget, contributionM: steadyOutcome(ctx, spend).contributionM, spend });
  }
  return points;
}

export function bestOnFrontier(frontier: FrontierPoint[]): FrontierPoint {
  return frontier.reduce((a, b) => (b.contributionM > a.contributionM ? b : a), frontier[0]);
}

export function spendToWeights(spend: ChannelVector): ChannelVector {
  const total = CHANNEL_IDS.reduce((s, id) => s + spend[id], 0);
  const w = zeroVector();
  if (total <= 0) return w;
  let acc = 0;
  CHANNEL_IDS.forEach((id) => {
    w[id] = Math.round((spend[id] / total) * 100);
    acc += w[id];
  });
  const largest = CHANNEL_IDS.reduce((a, b) => (w[b] > w[a] ? b : a), CHANNEL_IDS[0]);
  w[largest] += 100 - acc;
  return w;
}

export function bestVoucher(
  ctx: ScenarioContext,
  spend: ChannelVector,
): { voucherPct: number; contributionM: number } {
  let best = { voucherPct: 0, contributionM: -Infinity };
  for (let v = 0; v <= 30; v += 1) {
    const c = steadyOutcome({ ...ctx, voucherPct: v }, spend).contributionM;
    if (c > best.contributionM) best = { voucherPct: v, contributionM: c };
  }
  return best;
}

// ---------------------------------------------------------------------------
// Unit economics
// ---------------------------------------------------------------------------
export interface UnitEconomics {
  netAovVnd: number;
  newCustomers: number;
  cacVnd: number;
  firstOrderContributionVnd: number;
  ltvVnd: number;
  ltvCac: number;
  /** Months until cumulative contribution covers CAC; 0 = the first order already pays back. */
  paybackMonths: number | null;
}

export function unitEconomics(ctx: ScenarioContext, outcome: Outcome): UnitEconomics {
  const price = priceEffects(ctx.industry, ctx.voucherPct, ctx.event.elasticityMult);
  const netAov = ctx.industry.aovVnd * price.p;
  const channelFees = CHANNEL_IDS.reduce((s, id) => s + outcome.channels[id].feeM, 0);
  const feeRate = outcome.incrementalRevenueM > 0 ? channelFees / outcome.incrementalRevenueM : 0;
  const firstOrder = netAov * (1 - feeRate) - ctx.industry.aovVnd * price.cogs;
  const newCustomers = netAov > 0 ? (outcome.incrementalRevenueM * 1_000_000) / netAov : 0;
  const cac = newCustomers > 0 ? (outcome.totalSpendM * 1_000_000) / newCustomers : 0;
  // Repeat orders over the next 11 months at list price, average baseline fee.
  const r = Math.min(0.97, Math.max(0, ctx.industry.repeatPct / 100));
  const repeat = ctx.industry.aovVnd * (1 - price.cogs - ctx.industry.baseFeePct / 100);
  let ltv = firstOrder;
  let cumulative = firstOrder - cac;
  let payback: number | null = cumulative >= 0 ? 0 : null;
  for (let m = 1; m <= 11; m += 1) {
    const add = repeat * Math.pow(r, m);
    ltv += add;
    const prev = cumulative;
    cumulative += add;
    if (payback === null && cumulative >= 0 && add > 0) payback = m - 1 + -prev / add;
  }
  return {
    netAovVnd: netAov,
    newCustomers,
    cacVnd: cac,
    firstOrderContributionVnd: firstOrder,
    ltvVnd: ltv,
    ltvCac: cac > 0 ? ltv / cac : 0,
    paybackMonths: payback,
  };
}
