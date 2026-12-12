import {
  CHANNEL_IDS,
  EVENT_MAP,
  MEDIA_IDS,
  type ChannelId,
  type Competitor,
  type IndustryModel,
  type MarketEvent,
  type MediaId,
  type TargetMode,
} from './presets';

// ============================================================================
// Choice model (one quarter)
//   U(brand, segment) = −α · d_w(perceived position, ideal) − β · ln(P / ref)
//   Attraction = Awareness × Availability × e^U   (mental × physical availability)
//   Share = Attraction / (e^U0 + Σ attractions)   (logit with an outside option)
// ============================================================================

export const ALPHA = 0.55;
export const OUTSIDE_U = 0;
const AWARE_MAX = 0.92;
const AWARE_FLOOR = 0.04;
const HILL = 1.3;
const AWARE_CARRY = 0.45;
export const QUARTER_DISCOUNT = 0.03;

export type Pos = [number, number];

export interface Plan {
  targeting: TargetMode;
  primary: number;
  secondary: number;
  pos: Pos;
  priceVnd: number;
  /** Numeric distribution per channel, 0..100 (% of outlets). */
  cov: Record<ChannelId, number>;
  promoM: number;
  /** Media mix, % summing to 100. */
  mix: Record<MediaId, number>;
}

export interface StpState {
  awareness: number[];
  perceived: Pos;
  actual: Pos;
  /** Price multiplier per competitor, from reactions (≤ 1). */
  compPriceMult: number[];
  entrant: Competitor | null;
}

export interface Market {
  events: MarketEvent[];
  current: MarketEvent;
  potentialMult: number[];
  priceSensMult: number;
  costMult: number;
  marginAdd: Record<ChannelId, number>;
  idealShift: Pos;
  leaderPriceMult: number;
  mediaCostMult: number;
  noise: number;
}

export interface Ctx {
  ind: IndustryModel;
  plan: Plan;
  state: StpState;
  market: Market;
  /** Steady state: awareness at its long-run level, perception equal to the product. */
  steady: boolean;
}

export interface BrandShare {
  id: string;
  titleVi: string;
  color: string;
  share: number;
  isYou: boolean;
}

export interface SegmentRow {
  idx: number;
  potential: number;
  ideal: Pos;
  targetEff: number;
  awareness: number;
  availability: number;
  distance: number;
  utility: number;
  share: number;
  outside: number;
  units: number;
  revenueM: number;
  brands: BrandShare[];
  priceIndex: number;
}

export interface Consistency {
  score: number;
  product: number;
  price: number;
  place: number;
  promotion: number;
  warnings: { id: string; textVi: string }[];
}

export interface Outcome {
  rows: SegmentRow[];
  units: number;
  retailRevenueM: number;
  channelMarginM: number;
  netSalesM: number;
  cogsM: number;
  grossProfitM: number;
  distFixedM: number;
  promoM: number;
  rdM: number;
  reformM: number;
  profitM: number;
  unitCostVnd: number;
  unitsByChannel: Record<ChannelId, number>;
  volumeSharePct: number;
  valueSharePct: number;
  totalMarketUnits: number;
  brandTotals: BrandShare[];
  consistency: Consistency;
  nextState: StpState;
  perceived: Pos;
  competitors: Competitor[];
  ideals: Pos[];
}

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
const avail = (cov01: number) => Math.pow(clamp(cov01, 0, 1), 0.7);

export function targetEffs(plan: Plan, n: number): number[] {
  return Array.from({ length: n }, (_, i) => {
    if (plan.targeting === 'mass') return 0.6;
    if (plan.targeting === 'focus') return i === plan.primary ? 1 : 0.35;
    return i === plan.primary || i === plan.secondary ? 0.8 : 0.35;
  });
}

export function targetSegments(plan: Plan): number[] {
  if (plan.targeting === 'focus') return [plan.primary];
  if (plan.targeting === 'dual') return plan.primary === plan.secondary ? [plan.primary] : [plan.primary, plan.secondary];
  return [];
}

export function unitCost(ind: IndustryModel, pos: Pos, costMult = 1): number {
  const extra = ind.attrs[0].costAt10 * Math.pow(pos[0] / 10, 1.6) + ind.attrs[1].costAt10 * Math.pow(pos[1] / 10, 1.6);
  return (ind.baseCostVnd + extra) * costMult;
}

export function weightedDistance(a: Pos, b: Pos, w: [number, number]): number {
  return Math.sqrt(w[0] * (a[0] - b[0]) ** 2 + w[1] * (a[1] - b[1]) ** 2);
}

/** Long-run awareness of each segment for a promotion plan. */
export function steadyAwareness(ind: IndustryModel, plan: Plan, mediaCostMult = 1): number[] {
  const effs = targetEffs(plan, ind.segments.length);
  const meanPot = ind.segments.reduce((a, s) => a + s.potential, 0) / ind.segments.length;
  return ind.segments.map((seg, i) => {
    const habitFit = MEDIA_IDS.reduce((a, m) => a + (plan.mix[m] / 100) * seg.mediaHabit[m], 0) / Math.max(...MEDIA_IDS.map((m) => seg.mediaHabit[m]));
    const eff = plan.promoM * mediaCostMult * effs[i] * habitFit;
    const k = ind.halfAwareM * Math.sqrt(seg.potential / meanPot);
    const resp = eff <= 0 ? 0 : Math.pow(eff, HILL) / (Math.pow(k, HILL) + Math.pow(eff, HILL));
    return AWARE_FLOOR + (AWARE_MAX - AWARE_FLOOR) * resp;
  });
}

export function startState(ind: IndustryModel): StpState {
  return {
    awareness: ind.segments.map(() => ind.startAwareness),
    perceived: [...ind.legacy.pos] as Pos,
    actual: [...ind.legacy.pos] as Pos,
    compPriceMult: ind.competitors.map(() => 1),
    entrant: null,
  };
}

export function legacyPlan(ind: IndustryModel): Plan {
  return {
    targeting: 'mass',
    primary: 0,
    secondary: 1,
    pos: [...ind.legacy.pos] as Pos,
    priceVnd: ind.legacy.priceVnd,
    cov: { ...ind.legacy.cov },
    promoM: ind.legacy.promoM,
    mix: { ...ind.legacy.mix },
  };
}

export function buildMarket(ind: IndustryModel, events: string[], index: number, noise = 1, includeCurrent = true): Market {
  const list = events.map((id) => EVENT_MAP[id] ?? EVENT_MAP.normal);
  const current = includeCurrent ? list[index] ?? EVENT_MAP.normal : EVENT_MAP.normal;
  const active = list.filter((e, i) => (i < index && e.persistent) || (includeCurrent && i === index) || (!includeCurrent && i <= index && e.persistent));
  const m: Market = {
    events: active,
    current,
    potentialMult: ind.segments.map(() => 1),
    priceSensMult: 1,
    costMult: 1,
    marginAdd: { trad: 0, modern: 0, online: 0 },
    idealShift: [0, 0],
    leaderPriceMult: 1,
    mediaCostMult: 1,
    noise,
  };
  for (const e of active) {
    ind.segments.forEach((s, i) => {
      m.potentialMult[i] *= (e.potentialMult ?? 1) * (e.segmentMult?.[s.id] ?? 1);
    });
    m.priceSensMult *= e.priceSensMult ?? 1;
    m.costMult *= e.costMult ?? 1;
    CHANNEL_IDS.forEach((c) => (m.marginAdd[c] += e.marginAdd?.[c] ?? 0));
    if (e.idealShift) m.idealShift = [m.idealShift[0] + e.idealShift[0], m.idealShift[1] + e.idealShift[1]];
    m.leaderPriceMult *= e.leaderPriceMult ?? 1;
    m.mediaCostMult *= e.mediaCostMult ?? 1;
  }
  return m;
}

export function neutralMarket(ind: IndustryModel, eventId: string): Market {
  return buildMarket(ind, [eventId], 0);
}

function leaderIndex(ind: IndustryModel): number {
  let best = 0;
  ind.competitors.forEach((c, i) => {
    if (c.awareness > ind.competitors[best].awareness) best = i;
  });
  return best;
}

export function activeCompetitors(ind: IndustryModel, state: StpState, market: Market): Competitor[] {
  const lead = leaderIndex(ind);
  const list = ind.competitors.map((c, i) => ({
    ...c,
    priceVnd: Math.round(c.priceVnd * state.compPriceMult[i] * (i === lead ? market.leaderPriceMult : 1)),
  }));
  return state.entrant ? [...list, state.entrant] : list;
}

export function makeEntrant(_ind: IndustryModel, perceived: Pos, priceVnd: number): Competitor {
  return {
    id: 'entrant',
    titleVi: 'Thương hiệu mới (bắt chước)',
    strategyVi: 'Sao chép vị trí của bạn, giá rẻ hơn 10%, phủ online trước',
    pos: [...perceived] as Pos,
    priceVnd: Math.round(priceVnd * 0.9),
    awareness: 0.35,
    dist: { trad: 0.15, modern: 0.3, online: 0.7 },
    color: '#a855f7',
  };
}

export function evaluate(ctx: Ctx): Outcome {
  const { ind, plan, state, market, steady } = ctx;
  const n = ind.segments.length;
  const comps = activeCompetitors(ind, state, market);
  const effs = targetEffs(plan, n);
  const awareSS = steadyAwareness(ind, plan, market.mediaCostMult);
  const awareness = steady ? awareSS : state.awareness.map((a, i) => a + (awareSS[i] - a) * (1 - AWARE_CARRY));

  // Perception moves toward the real product faster with more, more focused promotion.
  const focus = plan.targeting === 'focus' ? 1 : plan.targeting === 'dual' ? 0.8 : 0.55;
  const clarity = Math.min(1, plan.promoM / (2 * ind.halfAwareM)) * focus;
  const speed = 0.25 + 0.5 * clarity;
  const perceived: Pos = steady
    ? [...plan.pos]
    : [state.perceived[0] + (plan.pos[0] - state.perceived[0]) * speed, state.perceived[1] + (plan.pos[1] - state.perceived[1]) * speed];

  const tradeSpend = (plan.promoM * plan.mix.trade) / 100;
  const shelfBoost = 1 + 0.3 * (1 - Math.exp(-tradeSpend / (0.4 * ind.halfAwareM)));

  const ideals: Pos[] = ind.segments.map((s) => [clamp(s.ideal[0] + market.idealShift[0], 0, 10), clamp(s.ideal[1] + market.idealShift[1], 0, 10)]);
  const unitsByChannel: Record<ChannelId, number> = { trad: 0, modern: 0, online: 0 };
  const compUnits = comps.map(() => 0);
  const compValue = comps.map(() => 0);
  let totalMarketUnits = 0;
  let retail = 0;

  const rows: SegmentRow[] = ind.segments.map((seg, i) => {
    const beta = seg.priceSens * market.priceSensMult;
    const potential = seg.potential * market.potentialMult[i] * market.noise;
    const util = (pos: Pos, price: number) => -ALPHA * weightedDistance(pos, ideals[i], seg.weights) - beta * Math.log(price / seg.refPriceVnd);
    const youChannel = CHANNEL_IDS.map((c) => seg.channelHabit[c] * avail(plan.cov[c] / 100) * (c === 'online' ? 1 : shelfBoost));
    const availability = Math.min(1, youChannel.reduce((a, b) => a + b, 0));
    const uYou = util(perceived, plan.priceVnd);
    const attrYou = awareness[i] * availability * Math.exp(uYou);
    const compAttr = comps.map((c) => c.awareness * CHANNEL_IDS.reduce((a, ch) => a + seg.channelHabit[ch] * avail(c.dist[ch]), 0) * Math.exp(util(c.pos, c.priceVnd)));
    const denom = Math.exp(OUTSIDE_U) + attrYou + compAttr.reduce((a, b) => a + b, 0);
    const share = attrYou / denom;
    const units = potential * share;
    const chSum = youChannel.reduce((a, b) => a + b, 0) || 1;
    CHANNEL_IDS.forEach((c, k) => (unitsByChannel[c] += (units * youChannel[k]) / chSum));
    comps.forEach((c, k) => {
      compUnits[k] += (potential * compAttr[k]) / denom;
      compValue[k] += ((potential * compAttr[k]) / denom) * c.priceVnd;
    });
    totalMarketUnits += potential * (1 - Math.exp(OUTSIDE_U) / denom);
    retail += units * plan.priceVnd;
    return {
      idx: i,
      potential,
      ideal: ideals[i],
      targetEff: effs[i],
      awareness: awareness[i],
      availability,
      distance: weightedDistance(perceived, ideals[i], seg.weights),
      utility: uYou,
      share,
      outside: Math.exp(OUTSIDE_U) / denom,
      units,
      revenueM: (units * plan.priceVnd) / 1e6,
      brands: [
        { id: 'you', titleVi: ind.brandVi, color: '#2563eb', share, isYou: true },
        ...comps.map((c, k) => ({ id: c.id, titleVi: c.titleVi, color: c.color, share: compAttr[k] / denom, isYou: false })),
      ],
      priceIndex: plan.priceVnd / seg.refPriceVnd,
    };
  });

  const units = rows.reduce((a, r) => a + r.units, 0);
  const retailRevenueM = retail / 1e6;
  const channelMarginM =
    CHANNEL_IDS.reduce((a, c) => a + unitsByChannel[c] * plan.priceVnd * ((ind.channels[c].marginPct + market.marginAdd[c]) / 100), 0) / 1e6;
  const netSalesM = retailRevenueM - channelMarginM;
  const uc = unitCost(ind, plan.pos, market.costMult);
  const cogsM = (units * uc) / 1e6;
  const grossProfitM = netSalesM - cogsM;
  const distFixedM = CHANNEL_IDS.reduce((a, c) => a + plan.cov[c] * ind.channels[c].fixedPerPtM, 0);
  const rdM = ind.rdPerPtM * (plan.pos[0] + plan.pos[1]);
  const reformM = steady ? 0 : Math.hypot(plan.pos[0] - state.actual[0], plan.pos[1] - state.actual[1]) * ind.reformPerPtM;
  const profitM = grossProfitM - distFixedM - plan.promoM - rdM - reformM;

  const totalUnits = units + compUnits.reduce((a, b) => a + b, 0);
  const totalValue = retail + compValue.reduce((a, b) => a + b, 0);
  const brandTotals: BrandShare[] = [
    { id: 'you', titleVi: ind.brandVi, color: '#2563eb', share: totalUnits ? units / totalUnits : 0, isYou: true },
    ...comps.map((c, k) => ({ id: c.id, titleVi: c.titleVi, color: c.color, share: totalUnits ? compUnits[k] / totalUnits : 0, isYou: false })),
  ];

  const consistency = scoreConsistency(ind, plan, rows, comps);

  const nextState: StpState = {
    awareness,
    perceived,
    actual: [...plan.pos] as Pos,
    compPriceMult: [...state.compPriceMult],
    entrant: state.entrant,
  };

  return {
    rows,
    units,
    retailRevenueM,
    channelMarginM,
    netSalesM,
    cogsM,
    grossProfitM,
    distFixedM,
    promoM: plan.promoM,
    rdM,
    reformM,
    profitM,
    unitCostVnd: uc,
    unitsByChannel,
    volumeSharePct: totalUnits ? (units / totalUnits) * 100 : 0,
    valueSharePct: totalValue ? (retail / totalValue) * 100 : 0,
    totalMarketUnits,
    brandTotals,
    consistency,
    nextState,
    perceived,
    competitors: comps,
    ideals,
  };
}

function scoreConsistency(ind: IndustryModel, plan: Plan, rows: SegmentRow[], comps: Competitor[]): Consistency {
  const targets = targetSegments(plan);
  const focus = targets.length ? targets : rows.map((r) => r.idx);
  const avg = (f: (i: number) => number) => focus.reduce((a, i) => a + f(i), 0) / focus.length;
  const product = Math.round(avg((i) => 100 * Math.exp(-rows[i].distance / 2.5)));
  const price = Math.round(avg((i) => 100 * Math.exp(-2 * Math.abs(Math.log(rows[i].priceIndex)))));
  const place = Math.round(avg((i) => 100 * rows[i].availability));
  const promotion = Math.round(
    avg((i) => {
      const seg = ind.segments[i];
      const fit = MEDIA_IDS.reduce((a, m) => a + (plan.mix[m] / 100) * seg.mediaHabit[m], 0) / Math.max(...MEDIA_IDS.map((m) => seg.mediaHabit[m]));
      return 100 * fit;
    }),
  );
  const warnings: { id: string; textVi: string }[] = [];
  const minDist = Math.min(...rows.map((r) => r.distance));
  const bestShare = Math.max(...rows.map((r) => r.share));
  if (minDist > 2.6 && bestShare < 0.2) {
    warnings.push({ id: 'stuck', textVi: 'Mắc kẹt ở giữa: sản phẩm không gần điểm lý tưởng của phân khúc nào và không dẫn đầu ở đâu cả.' });
  }
  if (plan.targeting === 'mass') {
    warnings.push({ id: 'mass', textVi: 'Truyền thông đại trà: mỗi phân khúc chỉ nhận 60% hiệu quả và nhận thức dịch chuyển chậm.' });
  }
  if (targets.length && product < 45) {
    warnings.push({ id: 'product', textVi: 'Sản phẩm cách xa nhu cầu của phân khúc mục tiêu: chọn lại mục tiêu hoặc dời vị trí trên bản đồ.' });
  }
  if (price < 45) {
    const hi = avg((i) => rows[i].priceIndex) > 1;
    warnings.push({ id: 'price', textVi: hi ? 'Giá cao hơn nhiều so với mức khách mục tiêu quen trả.' : 'Giá thấp hơn nhiều so với mức khách mục tiêu sẵn sàng trả: đang bỏ tiền trên bàn.' });
  }
  if (place < 40) warnings.push({ id: 'place', textVi: 'Khách mục tiêu khó tìm thấy sản phẩm: kênh họ hay mua chưa được phủ.' });
  if (promotion < 60) warnings.push({ id: 'promotion', textVi: 'Cơ cấu truyền thông lệch thói quen tiếp nhận của khách mục tiêu.' });
  const close = comps.find((c) => Math.hypot(c.pos[0] - plan.pos[0], c.pos[1] - plan.pos[1]) < 1 && c.awareness > 0.6 && c.priceVnd <= plan.priceVnd * 1.05);
  if (close) warnings.push({ id: 'headon', textVi: `Đối đầu trực diện với ${close.titleVi}: cùng vị trí, họ nổi tiếng hơn và không đắt hơn.` });
  const score = Math.round(0.3 * product + 0.25 * price + 0.25 * place + 0.2 * promotion);
  return { score, product, price, place, promotion, warnings };
}

// ---------------------------------------------------------------------------
// Optimiser (coordinate search) used for the reference plan and hints
// ---------------------------------------------------------------------------
export function snapPrice(ind: IndustryModel, v: number): number {
  return clamp(Math.round(v / ind.priceStep) * ind.priceStep, ind.priceMin, ind.priceMax);
}

function neighbours(ind: IndustryModel, p: Plan): Plan[] {
  const out: Plan[] = [];
  const n = ind.segments.length;
  for (const k of [0, 1] as const) {
    for (const d of [-2, -1, -0.5, 0.5, 1, 2]) {
      const pos: Pos = [...p.pos] as Pos;
      pos[k] = clamp(Math.round((pos[k] + d) * 2) / 2, 0, 10);
      if (pos[k] !== p.pos[k]) out.push({ ...p, pos });
    }
  }
  for (const f of [0.8, 0.9, 0.95, 0.975, 1.025, 1.05, 1.1, 1.25]) {
    const priceVnd = snapPrice(ind, p.priceVnd * f);
    if (priceVnd !== p.priceVnd) out.push({ ...p, priceVnd });
  }
  for (const c of CHANNEL_IDS) {
    for (const d of [-30, -10, 10, 30]) {
      const v = clamp(p.cov[c] + d, 0, 100);
      if (v !== p.cov[c]) out.push({ ...p, cov: { ...p.cov, [c]: v } });
    }
  }
  for (const f of [0.6, 0.8, 1.25, 1.6]) {
    const promoM = clamp(Math.round((p.promoM * f || ind.halfAwareM * 0.5) / ind.promoStepM) * ind.promoStepM, 0, ind.promoMaxM);
    if (promoM !== p.promoM) out.push({ ...p, promoM });
  }
  for (const a of MEDIA_IDS) {
    for (const b of MEDIA_IDS) {
      if (a === b) continue;
      for (const d of [10, 25]) {
        const take = Math.min(d, p.mix[b]);
        if (take > 0) out.push({ ...p, mix: { ...p.mix, [a]: p.mix[a] + take, [b]: p.mix[b] - take } });
      }
    }
  }
  if (p.targeting === 'dual') {
    for (let s = 0; s < n; s += 1) if (s !== p.primary && s !== p.secondary) out.push({ ...p, secondary: s });
  }
  return out;
}

export function targetConfigs(n: number): Pick<Plan, 'targeting' | 'primary' | 'secondary'>[] {
  const out: Pick<Plan, 'targeting' | 'primary' | 'secondary'>[] = [{ targeting: 'mass', primary: 0, secondary: 1 }];
  for (let i = 0; i < n; i += 1) out.push({ targeting: 'focus', primary: i, secondary: (i + 1) % n });
  for (let i = 0; i < n; i += 1) for (let j = i + 1; j < n; j += 1) out.push({ targeting: 'dual', primary: i, secondary: j });
  return out;
}

export function optimizeWith(start: Plan, objective: (p: Plan) => number, ind: IndustryModel, passes = 6): { plan: Plan; value: number } {
  let best = start;
  let bestV = objective(start);
  for (let pass = 0; pass < passes; pass += 1) {
    let improved = false;
    for (const cand of neighbours(ind, best)) {
      const v = objective(cand);
      if (v > bestV + 1e-6) {
        best = cand;
        bestV = v;
        improved = true;
      }
    }
    if (!improved) break;
  }
  return { plan: best, value: bestV };
}

/** Best long-run (steady-state) quarterly profit, searching every targeting configuration. */
export function optimizePlan(ind: IndustryModel, market: Market, from?: Plan): { plan: Plan; profitM: number } {
  const base = from ?? legacyPlan(ind);
  const state = startState(ind);
  const obj = (p: Plan) => evaluate({ ind, plan: p, state, market, steady: true }).profitM;
  let best = { plan: base, value: obj(base) };
  for (const cfg of targetConfigs(ind.segments.length)) {
    const seed: Plan = cfg.targeting === 'mass' ? { ...base, ...cfg } : { ...base, ...cfg, pos: [...ind.segments[cfg.primary].ideal] as Pos, priceVnd: snapPrice(ind, ind.segments[cfg.primary].refPriceVnd) };
    const res = optimizeWith(seed, obj, ind, 8);
    if (res.value > best.value) best = res;
  }
  return { plan: best.plan, profitM: best.value };
}

/** Profit as a function of price, everything else fixed. */
export function priceCurve(ctx: Ctx, points = 36): { price: number; profitM: number; units: number }[] {
  const { ind } = ctx;
  const out: { price: number; profitM: number; units: number }[] = [];
  for (let k = 0; k <= points; k += 1) {
    const price = snapPrice(ind, ind.priceMin + ((ind.priceMax - ind.priceMin) * k) / points);
    const o = evaluate({ ...ctx, plan: { ...ctx.plan, priceVnd: price } });
    out.push({ price, profitM: o.profitM, units: o.units });
  }
  return out;
}

/** Profit landscape over the perceptual map (steady state, other 4P fixed). */
export function profitGrid(ctx: Ctx, step = 0.5): { x: number; y: number; profitM: number }[] {
  const out: { x: number; y: number; profitM: number }[] = [];
  for (let x = 0; x <= 10 + 1e-9; x += step) {
    for (let y = 0; y <= 10 + 1e-9; y += step) {
      const o = evaluate({ ...ctx, steady: true, plan: { ...ctx.plan, pos: [x, y] } });
      out.push({ x, y, profitM: o.profitM });
    }
  }
  return out;
}

/** Segment attractiveness inputs (independent of the student's plan). */
export interface SegmentFacts {
  idx: number;
  valuePoolM: number;
  growthPct: number;
  /** Share competitors already take if a well-fitted newcomer is absent (0..1). */
  rivalShare: number;
  /** Gross margin at the ideal point and reference price, after an average channel margin. */
  marginPct: number;
  /** Distance from the brand's current product to the segment's ideal (map points). */
  gap: number;
  nearestRival: string;
  nearestRivalDist: number;
}

export function segmentFacts(ind: IndustryModel): SegmentFacts[] {
  const comps = ind.competitors;
  return ind.segments.map((seg, i) => {
    const util = (pos: Pos, price: number) => -ALPHA * weightedDistance(pos, seg.ideal, seg.weights) - seg.priceSens * Math.log(price / seg.refPriceVnd);
    const attr = comps.map((c) => c.awareness * CHANNEL_IDS.reduce((a, ch) => a + seg.channelHabit[ch] * avail(c.dist[ch]), 0) * Math.exp(util(c.pos, c.priceVnd)));
    const sum = attr.reduce((a, b) => a + b, 0);
    const avgMargin = CHANNEL_IDS.reduce((a, c) => a + seg.channelHabit[c] * ind.channels[c].marginPct, 0) / 100;
    const net = seg.refPriceVnd * (1 - avgMargin);
    const cost = unitCost(ind, seg.ideal);
    let nearest = comps[0];
    let nd = Infinity;
    comps.forEach((c) => {
      const d = Math.hypot(c.pos[0] - seg.ideal[0], c.pos[1] - seg.ideal[1]);
      if (d < nd) {
        nd = d;
        nearest = c;
      }
    });
    return {
      idx: i,
      valuePoolM: (seg.potential * seg.refPriceVnd) / 1e6,
      growthPct: seg.growthPctYear,
      rivalShare: sum / (1 + sum),
      marginPct: ((net - cost) / net) * 100,
      gap: Math.hypot(seg.ideal[0] - ind.legacy.pos[0], seg.ideal[1] - ind.legacy.pos[1]),
      nearestRival: nearest.titleVi,
      nearestRivalDist: nd,
    };
  });
}

/** Points of difference / parity against the closest competitor for the target. */
export function positioningPoints(ind_: IndustryModel, plan: Plan, comps: Competitor[], ideals: Pos[]) {
  const targets = targetSegments(plan);
  // Mass marketing: compare against the segment the product is closest to.
  let t = targets[0] ?? 0;
  if (!targets.length) {
    ideals.forEach((id, i) => {
      if (weightedDistance(plan.pos, id, ind_.segments[i].weights) < weightedDistance(plan.pos, ideals[t], ind_.segments[t].weights)) t = i;
    });
  }
  const ideal = ideals[t];
  let rival = comps[0];
  let rd = Infinity;
  comps.forEach((c) => {
    const d = Math.hypot(c.pos[0] - ideal[0], c.pos[1] - ideal[1]);
    if (d < rd) {
      rd = d;
      rival = c;
    }
  });
  const points = ([0, 1] as const).map((k) => {
    const youGap = Math.abs(plan.pos[k] - ideal[k]);
    const rivalGap = Math.abs(rival.pos[k] - ideal[k]);
    const kind: 'pod' | 'pop' | 'pon' = youGap + 0.75 < rivalGap ? 'pod' : youGap <= rivalGap + 0.75 ? 'pop' : 'pon';
    return { k, kind, youGap, rivalGap };
  });
  const priceDiff = plan.priceVnd / rival.priceVnd - 1;
  return { target: t, rival, points, priceDiff };
}

export function positioningStatement(ind: IndustryModel, plan: Plan, comps: Competitor[], ideals: Pos[]): string {
  const pp = positioningPoints(ind, plan, comps, ideals);
  const seg = ind.segments[pp.target];
  const pods = pp.points.filter((p) => p.kind === 'pod').map((p) => ind.attrs[p.k].podVi);
  const who = plan.targeting === 'mass' ? 'mọi người tiêu dùng' : `${seg.titleVi.toLowerCase()}, những người ${seg.needVi}`;
  const benefit = pods.length ? pods.join(' và ') : `không khác biệt rõ so với ${pp.rival.titleVi}`;
  const priceFrame =
    pp.priceDiff <= -0.1
      ? `, với giá rẻ hơn ${pp.rival.titleVi} khoảng ${Math.round(-pp.priceDiff * 100)}%`
      : pp.priceDiff >= 0.1
        ? `, đáng giá hơn ${Math.round(pp.priceDiff * 100)}% so với ${pp.rival.titleVi}`
        : `, ngang giá ${pp.rival.titleVi}`;
  return `Dành cho ${who}, ${ind.brandVi} là ${ind.productVi} ${benefit}${priceFrame}.`;
}
