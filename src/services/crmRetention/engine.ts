import {
  AUTOMATION_ENGAGEMENT,
  AUTOMATION_OPTOUT,
  CHANNELS,
  CHANNEL_IDS,
  EVENT_MAP,
  MONTHLY_DISCOUNT,
  REDEMPTION,
  SATURATION_TOUCHES,
  SEGMENTS,
  SEGMENT_IDS,
  TRANSITIONS,
  type ChannelId,
  type IndustryModel,
  type MonthEvent,
  type SegmentId,
} from './presets';

export interface SegmentPlan {
  channel: ChannelId;
  /** Messages per month; 0 = do not contact this segment. */
  freq: number;
  voucherPct: number;
}

export interface Plan {
  segments: Record<SegmentId, SegmentPlan>;
  automation: boolean;
  /** Share of every contacted segment kept as a no-contact control group, %. */
  holdoutPct: number;
}

export interface CrmState {
  counts: Record<SegmentId, number>;
  lost: number;
  /** Share of the active base that has opted out / blocked each channel. */
  optOut: Record<ChannelId, number>;
  /** 0..1: how much customers have learned to wait for a voucher. */
  dealIndex: number;
  /** Relative response change from message variants shipped after A/B tests. */
  variantLift: number;
}

export interface Market {
  event: MonthEvent;
  /** Multiplies every purchase probability (realized demand noise). */
  demandNoise: number;
}

export type Quadrant = 'none' | 'sure' | 'persuadable' | 'lost_cause' | 'sleeping';

export const QUADRANT_LABELS: Record<Quadrant, { titleVi: string; descVi: string; cls: string }> = {
  none: { titleVi: 'Không gửi', descVi: 'Nhóm này không nhận tin tháng này.', cls: 'bg-slate-100 text-ink-600' },
  sure: {
    titleVi: 'Sure things',
    descVi: 'Đằng nào cũng mua: tin chỉ thêm ít đơn, voucher chủ yếu trợ giá cho đơn sẵn có.',
    cls: 'bg-emerald-50 text-emerald-800',
  },
  persuadable: { titleVi: 'Persuadables', descVi: 'Phản hồi mạnh với liên hệ: nơi CRM tạo ra nhiều đơn tăng thêm nhất.', cls: 'bg-brand-50 text-brand-800' },
  lost_cause: { titleVi: 'Lost causes', descVi: 'Gửi gì cũng ít người mua: tốn tiền tin mà không đổi được hành vi.', cls: 'bg-amber-50 text-amber-800' },
  sleeping: {
    titleVi: 'Sleeping dogs',
    descVi: 'Gửi quá dày làm khách khó chịu: mua ít hơn so với không gửi gì.',
    cls: 'bg-rose-50 text-rose-700',
  },
};

export interface SegmentRow {
  id: SegmentId;
  count: number;
  plan: SegmentPlan;
  reachShare: number;
  targeted: number;
  reached: number;
  touches: number;
  /** No-contact monthly purchase probability. */
  baseRate: number;
  /** Purchase probability of a reached customer. */
  treatedRate: number;
  deltaPp: number;
  buyers: number;
  incBuyers: number;
  revenueM: number;
  incMarginM: number;
  voucherM: number;
  subsidyM: number;
  msgM: number;
  incProfitM: number;
  optOutRate: number;
  optOuts: number;
  attributedRevenueM: number;
  quadrant: Quadrant;
}

export interface Measurement {
  nTreat: number;
  nHold: number;
  treatRate: number;
  holdRate: number;
  liftPp: number;
  ciLowPp: number;
  ciHighPp: number;
  significant: boolean;
  measuredIncOrders: number;
}

export interface MonthOutcome {
  rows: SegmentRow[];
  activeCustomers: number;
  buyers: number;
  incBuyers: number;
  revenueM: number;
  marginM: number;
  voucherM: number;
  subsidyM: number;
  msgM: number;
  automationM: number;
  profitM: number;
  incProfitM: number;
  incRevenueM: number;
  attributedRevenueM: number;
  optOuts: number;
  optOutPct: number;
  measurement: Measurement | null;
  nextState: CrmState;
}

export interface Ctx {
  ind: IndustryModel;
  plan: Plan;
  state: CrmState;
  market: Market;
}

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

export function startState(ind: IndustryModel): CrmState {
  const counts = {} as Record<SegmentId, number>;
  SEGMENT_IDS.forEach((s) => {
    counts[s] = Math.round(ind.customers * ind.mix[s]);
  });
  return { counts, lost: 0, optOut: { push: 0, email: 0, zns: 0, sms: 0 }, dealIndex: 0.15, variantLift: 0 };
}

export function neutralMarket(eventId = 'normal'): Market {
  return { event: EVENT_MAP[eventId] ?? EVENT_MAP.normal, demandNoise: 1 };
}

export const zeroSegment = (): SegmentPlan => ({ channel: 'zns', freq: 0, voucherPct: 0 });

export function zeroPlan(): Plan {
  const segments = {} as Record<SegmentId, SegmentPlan>;
  SEGMENT_IDS.forEach((s) => {
    segments[s] = zeroSegment();
  });
  return { segments, automation: false, holdoutPct: 0 };
}

/** The "send everyone the same ZNS with a voucher" plan many brands start from. */
export function defaultPlan(): Plan {
  return {
    segments: {
      champions: { channel: 'zns', freq: 3, voucherPct: 10 },
      loyal: { channel: 'zns', freq: 3, voucherPct: 10 },
      new: { channel: 'zns', freq: 3, voucherPct: 10 },
      atrisk: { channel: 'zns', freq: 3, voucherPct: 10 },
      hibernating: { channel: 'zns', freq: 3, voucherPct: 10 },
    },
    automation: false,
    holdoutPct: 10,
  };
}

export function baseRateOf(ind: IndustryModel, s: SegmentId, state: CrmState, market: Market): number {
  const pressure = s === 'loyal' || s === 'atrisk' ? market.event.churnPressure : 1;
  return clamp((ind.baseBuyPct[s] / 100) * market.event.baseMult * pressure * market.demandNoise * (1 - 0.15 * state.dealIndex), 0, 0.95);
}

function reachOf(ind: IndustryModel, c: ChannelId, state: CrmState, market: Market): number {
  return clamp(ind.reach[c] * (market.event.reachMult[c] ?? 1) * (1 - state.optOut[c]), 0, 1);
}

export function evaluate(ctx: Ctx): MonthOutcome {
  const { ind, plan, state, market } = ctx;
  const ev = market.event;
  const unitMargin = ind.aovVnd * (ind.marginPct / 100);
  const h = clamp(plan.holdoutPct, 0, 50) / 100;
  const newOpt: Record<ChannelId, number> = { push: 0, email: 0, zns: 0, sms: 0 };
  let voucherReachSum = 0;

  let measTreatBuyers = 0;
  let measTreatN = 0;
  let measHoldBuyers = 0;
  let measHoldN = 0;

  const rows: SegmentRow[] = SEGMENT_IDS.map((s) => {
    const sp = plan.segments[s];
    const ch = CHANNELS[sp.channel];
    const count = state.counts[s];
    const base = baseRateOf(ind, s, state, market);
    const contacted = sp.freq > 0;
    const reachShare = contacted ? reachOf(ind, sp.channel, state, market) : 0;
    const targeted = contacted ? count * (1 - h) : 0;
    const reached = targeted * reachShare;
    const touches = contacted ? sp.freq * ch.engagement * ev.engagementMult * (plan.automation ? AUTOMATION_ENGAGEMENT : 1) : 0;
    const response = 1 - Math.exp(-touches / SATURATION_TOUCHES);
    const voucherMult = 1 + ind.voucherSens * ev.voucherSensMult * (1 - Math.exp(-sp.voucherPct / 10));
    const over = Math.max(0, sp.freq - SEGMENTS[s].comfortPerMonth);
    const annoy = (base * 0.08 + 0.003) * Math.pow(over, 1.2);
    const delta = contacted ? (ind.upliftPp[s] / 100) * response * voucherMult * (1 + state.variantLift) * market.demandNoise - annoy : 0;
    const treatedRate = clamp(base + delta, 0, 0.97);
    const deltaReal = treatedRate - base;

    const buyers = reached * treatedRate + (count - reached) * base;
    const incBuyers = reached * deltaReal;
    const voucherVnd = reached * treatedRate * REDEMPTION * (sp.voucherPct / 100) * ind.aovVnd;
    const subsidyVnd = reached * base * REDEMPTION * (sp.voucherPct / 100) * ind.aovVnd;
    const costMult = ev.costMult[sp.channel] ?? 1;
    const msgVnd = contacted ? reached * sp.freq * ch.costVnd * costMult : 0;
    const incMarginVnd = incBuyers * unitMargin;
    const optOutRate = contacted
      ? clamp(ch.optOutPerMsg * sp.freq * ev.optOutMult * (plan.automation ? AUTOMATION_OPTOUT : 1) * (1 + 0.8 * Math.pow(over, 1.3)), 0, 0.6)
      : 0;
    const optOuts = reached * optOutRate;
    if (contacted) newOpt[sp.channel] += optOuts;
    voucherReachSum += reached * Math.min(1, sp.voucherPct / 15);

    if (contacted) {
      measTreatN += targeted;
      measTreatBuyers += reached * treatedRate + (targeted - reached) * base;
      measHoldN += count * h;
      measHoldBuyers += count * h * base;
    }

    let quadrant: Quadrant = 'none';
    if (contacted) {
      if (deltaReal < 0) quadrant = 'sleeping';
      else if (base >= 0.15 && deltaReal < 0.3 * base) quadrant = 'sure';
      else if (deltaReal >= 0.02) quadrant = 'persuadable';
      else quadrant = 'lost_cause';
    }

    return {
      id: s,
      count,
      plan: sp,
      reachShare,
      targeted,
      reached,
      touches,
      baseRate: base,
      treatedRate,
      deltaPp: deltaReal * 100,
      buyers,
      incBuyers,
      revenueM: (buyers * ind.aovVnd - voucherVnd) / 1e6,
      incMarginM: incMarginVnd / 1e6,
      voucherM: voucherVnd / 1e6,
      subsidyM: subsidyVnd / 1e6,
      msgM: msgVnd / 1e6,
      incProfitM: (incMarginVnd - voucherVnd - msgVnd) / 1e6,
      optOutRate,
      optOuts,
      attributedRevenueM: (reached * treatedRate * ind.aovVnd * (1 - (REDEMPTION * sp.voucherPct) / 100)) / 1e6,
      quadrant,
    };
  });

  const activeCustomers = SEGMENT_IDS.reduce((a, s) => a + state.counts[s], 0);
  const sum = (f: (r: SegmentRow) => number) => rows.reduce((a, r) => a + f(r), 0);
  const buyers = sum((r) => r.buyers);
  const voucherM = sum((r) => r.voucherM);
  const msgM = sum((r) => r.msgM);
  const automationM = plan.automation ? ind.automationFeeM : 0;
  const marginM = (buyers * ind.aovVnd * (ind.marginPct / 100)) / 1e6 - voucherM;
  const incProfitM = sum((r) => r.incProfitM) - automationM;
  const optOuts = sum((r) => r.optOuts);

  // Next month: RFM flows, newcomers, opt-outs, voucher conditioning.
  const counts = {} as Record<SegmentId, number>;
  SEGMENT_IDS.forEach((s) => {
    counts[s] = 0;
  });
  let lost = state.lost;
  rows.forEach((r) => {
    const t = TRANSITIONS[r.id];
    const bought = r.buyers;
    const stayed = r.count - bought;
    (Object.entries(t.buy) as [SegmentId | 'lost', number][]).forEach(([dest, p]) => {
      if (dest === 'lost') lost += bought * p;
      else counts[dest] += bought * p;
    });
    (Object.entries(t.noBuy) as [SegmentId | 'lost', number][]).forEach(([dest, p]) => {
      if (dest === 'lost') lost += stayed * p;
      else counts[dest] += stayed * p;
    });
  });
  counts.new += ind.newPerMonth;
  const activeNext = SEGMENT_IDS.reduce((a, s) => a + counts[s], 0);
  const optOut = {} as Record<ChannelId, number>;
  CHANNEL_IDS.forEach((c) => {
    optOut[c] = clamp((state.optOut[c] * activeCustomers + newOpt[c]) / Math.max(1, activeNext), 0, 0.95);
  });
  const voucherPressure = activeCustomers > 0 ? voucherReachSum / activeCustomers : 0;
  const dealIndex = clamp(0.7 * state.dealIndex + 0.3 * Math.min(1, voucherPressure * 1.6), 0, 1);

  let measurement: Measurement | null = null;
  if (measHoldN >= 1 && measTreatN >= 1) {
    const pT = measTreatBuyers / measTreatN;
    const pH = measHoldBuyers / measHoldN;
    const se = Math.sqrt((pT * (1 - pT)) / measTreatN + (pH * (1 - pH)) / measHoldN);
    const lift = pT - pH;
    measurement = {
      nTreat: measTreatN,
      nHold: measHoldN,
      treatRate: pT,
      holdRate: pH,
      liftPp: lift * 100,
      ciLowPp: (lift - 1.96 * se) * 100,
      ciHighPp: (lift + 1.96 * se) * 100,
      significant: lift - 1.96 * se > 0,
      measuredIncOrders: lift * measTreatN,
    };
  }

  const incBuyers = sum((r) => r.incBuyers);
  return {
    rows,
    activeCustomers,
    buyers,
    incBuyers,
    revenueM: sum((r) => r.revenueM),
    marginM,
    voucherM,
    subsidyM: sum((r) => r.subsidyM),
    msgM,
    automationM,
    profitM: marginM - msgM - automationM,
    incProfitM,
    incRevenueM: (incBuyers * ind.aovVnd) / 1e6 - voucherM,
    attributedRevenueM: sum((r) => r.attributedRevenueM),
    optOuts,
    optOutPct: activeCustomers > 0 ? (optOuts / activeCustomers) * 100 : 0,
    measurement,
    nextState: { counts, lost, optOut, dealIndex, variantLift: state.variantLift },
  };
}

/**
 * Expected discounted contribution a customer in each segment brings over `horizon` months with no
 * CRM contact (used for CLV and end-of-period customer equity).
 */
export function noContactValue(ind: IndustryModel, dealIndex: number, horizon = 12): Record<SegmentId, number> {
  const state: CrmState = { counts: { champions: 0, loyal: 0, new: 0, atrisk: 0, hibernating: 0 }, lost: 0, optOut: { push: 0, email: 0, zns: 0, sms: 0 }, dealIndex, variantLift: 0 };
  const market = neutralMarket();
  const unit = ind.aovVnd * (ind.marginPct / 100);
  let v: Record<SegmentId, number> = { champions: 0, loyal: 0, new: 0, atrisk: 0, hibernating: 0 };
  for (let k = 0; k < horizon; k += 1) {
    const next = {} as Record<SegmentId, number>;
    SEGMENT_IDS.forEach((s) => {
      const b = baseRateOf(ind, s, state, market);
      const t = TRANSITIONS[s];
      const cont = (dist: Partial<Record<SegmentId | 'lost', number>>) =>
        (Object.entries(dist) as [SegmentId | 'lost', number][]).reduce((a, [d, p]) => a + (d === 'lost' ? 0 : p * v[d]), 0);
      next[s] = b * unit + (b * cont(t.buy) + (1 - b) * cont(t.noBuy)) / (1 + MONTHLY_DISCOUNT);
    });
    v = next;
  }
  return v;
}

export function customerEquityM(ind: IndustryModel, state: CrmState): number {
  const v = noContactValue(ind, state.dealIndex);
  return SEGMENT_IDS.reduce((a, s) => a + state.counts[s] * v[s], 0) / 1e6;
}

/** CLV (VND, 12 months, discounted) of one customer starting in each segment when the plan repeats every month. */
export function planClv(ind: IndustryModel, plan: Plan, horizon = 12): Record<SegmentId, number> {
  const out = {} as Record<SegmentId, number>;
  const base = startState(ind);
  SEGMENT_IDS.forEach((s0) => {
    let state: CrmState = { ...base, counts: { champions: 0, loyal: 0, new: 0, atrisk: 0, hibernating: 0 }, lost: 0 };
    state.counts[s0] = 1;
    let total = 0;
    for (let k = 0; k < horizon; k += 1) {
      const o = evaluate({ ind, plan: { ...plan, holdoutPct: 0, automation: false }, state, market: neutralMarket() });
      total += (o.marginM * 1e6 - o.msgM * 1e6) / Math.pow(1 + MONTHLY_DISCOUNT, k);
      // Track only this cohort: drop newcomers, keep the population's opt-out shares, let voucher conditioning evolve.
      const counts = { ...o.nextState.counts, new: o.nextState.counts.new - ind.newPerMonth };
      state = { ...state, counts, lost: o.nextState.lost, dealIndex: o.nextState.dealIndex };
    }
    out[s0] = total;
  });
  return out;
}

export interface Projection {
  months: { month: number; profitM: number; active: number; buyers: number; optOutZns: number; dealIndex: number }[];
  profitM: number;
  equityEndM: number;
  valueM: number;
  endState: CrmState;
}

/** Repeat the plan for `months` months in a normal market. Value = discounted profit + end customer equity. */
export function project(ind: IndustryModel, plan: Plan, months = 12, state0?: CrmState): Projection {
  let state = state0 ?? startState(ind);
  const rows: Projection['months'] = [];
  let profit = 0;
  for (let m = 0; m < months; m += 1) {
    const o = evaluate({ ind, plan, state, market: neutralMarket() });
    profit += o.profitM / Math.pow(1 + MONTHLY_DISCOUNT, m);
    rows.push({ month: m + 1, profitM: o.profitM, active: o.activeCustomers, buyers: o.buyers, optOutZns: state.optOut.zns, dealIndex: state.dealIndex });
    state = o.nextState;
  }
  const equityEndM = customerEquityM(ind, state);
  return { months: rows, profitM: profit, equityEndM, valueM: profit + equityEndM / Math.pow(1 + MONTHLY_DISCOUNT, months), endState: state };
}

export const FREQ_GRID = [1, 2, 3, 4, 6, 8];
export const VOUCHER_GRID = [0, 5, 10, 15, 20, 30];

export function segmentCandidates(): SegmentPlan[] {
  const out: SegmentPlan[] = [zeroSegment()];
  CHANNEL_IDS.forEach((channel) => FREQ_GRID.forEach((freq) => VOUCHER_GRID.forEach((voucherPct) => out.push({ channel, freq, voucherPct }))));
  return out;
}

/** Coordinate descent over segments (and the automation switch) for any plan objective. */
export function optimizeWith(start: Plan, objective: (p: Plan) => number, passes = 2): { plan: Plan; value: number } {
  const cands = segmentCandidates();
  let best = { plan: { ...start, segments: { ...start.segments } }, value: objective(start) };
  for (let pass = 0; pass < passes; pass += 1) {
    SEGMENT_IDS.forEach((s) => {
      cands.forEach((c) => {
        const p: Plan = { ...best.plan, segments: { ...best.plan.segments, [s]: c } };
        const v = objective(p);
        if (v > best.value + 1e-9) best = { plan: p, value: v };
      });
    });
    [true, false].forEach((automation) => {
      const p: Plan = { ...best.plan, automation };
      const v = objective(p);
      if (v > best.value + 1e-9) best = { plan: p, value: v };
    });
  }
  return best;
}

/** Best plan for the 12-month value created (plan repeated every month). Keeps the holdout. */
export function optimizePlan(ind: IndustryModel, start: Plan): { plan: Plan; valueM: number } {
  const res = optimizeWith(start, (p) => project(ind, p).valueM);
  return { plan: res.plan, valueM: res.value };
}
