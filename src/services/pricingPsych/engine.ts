import { EVENT_MAP, type IndustryModel, type MarketEvent } from './presets';

// ============================================================================
// Choice model (one month, one segment)
//   P̃ = paid price × (1 − θ) when the price has a left-digit (charm) ending
//   U = α + w·q − β·ln(P̃ / R) − η·L(ln(P̃ / R_ref)) + decoy + compromise − charm penalty
//   L(x) = x for gains (x < 0), λ·x for losses (x > 0)       (prospect theory)
//   R_ref = r · R · (1 + ρ·ln(anchor / top tier))             (reference + anchor)
//   Shares: logit over the brand's options, the rival and not buying (U₀ = 0).
//   Reference adapts: r' = (1 − a)·r + a·(ω·paid/R + (1 − ω)·rival paid/R)
// ============================================================================

export const REF_ADAPT = 0.35;
export const REF_OWN_WEIGHT = 0.6;
export const MONTH_DISCOUNT = 0.01;
/** Utility penalty of an option another option of the line beats on both quality and price. */
export const DOMINATED_PENALTY = 2;
/** Extra fixed cost of a month with a promotion, as a share of fixed cost. */
export const PROMO_FIXED_SHARE = 0.03;

export type TierIdx = 0 | 1 | 2;

export interface Plan {
  prices: [number, number, number];
  decoy: { on: boolean; target: 1 | 2; price: number };
  anchor: { on: boolean; price: number };
  /** Discount on every item this month, % of list price. */
  promoPct: number;
}

export interface PriceState {
  /** Reference price multiplier per segment (1 = the segment's usual price). */
  ref: number[];
  /** Rival list price multiplier from price-war reactions and cuts. */
  rivalMult: number;
}

export interface Market {
  current: MarketEvent;
  demandMult: number;
  betaMult: number;
  costMult: number;
  vat: number;
  rivalPromo: number;
}

export interface Flags {
  charm: boolean;
  decoy: boolean;
  compromise: boolean;
  anchor: boolean;
  reference: boolean;
}

export const ALL_ON: Flags = { charm: true, decoy: true, compromise: true, anchor: true, reference: true };

export interface Ctx {
  ind: IndustryModel;
  plan: Plan;
  state: PriceState;
  market: Market;
  /** Steady state: the reference price has fully adapted to this plan. */
  steady: boolean;
  flags?: Flags;
}

export type OptionKind = 'tier' | 'decoy' | 'anchor';

export interface OptionSpec {
  key: string;
  kind: OptionKind;
  tier?: TierIdx;
  titleVi: string;
  q: number;
  cost: number;
  list: number;
  paid: number;
}

export interface SegmentRow {
  ref: number;
  refPrice: number;
  /** Shares of each option (same order as options), the rival and no purchase. */
  shares: number[];
  rivalShare: number;
  noneShare: number;
  utilities: number[];
  rivalU: number;
  decoyBonus: number[];
  compromiseBonus: number[];
  charm: boolean[];
}

export interface Outcome {
  options: OptionSpec[];
  rows: SegmentRow[];
  units: number[];
  totalUnits: number;
  rivalUnits: number;
  rivalPaid: number;
  revenueM: number;
  netRevenueM: number;
  varCostM: number;
  fixedM: number;
  grossM: number;
  profitM: number;
  arpu: number;
  /** Share of the brand's buyers on each option. */
  mix: number[];
  marketSharePct: number;
  vat: number;
  costMult: number;
  nextState: PriceState;
  state: PriceState;
}

export const snap = (ind: IndustryModel, v: number, lo = 0, hi = Infinity) =>
  Math.min(hi, Math.max(lo, Math.round(v / ind.priceStep) * ind.priceStep));

/** Left-digit check: the price ends in 9 at the price step (49.000, 1.490.000). */
export function charmLevel(ind: IndustryModel, price: number): number {
  const k = Math.round(price / ind.priceStep);
  if (k % 10 !== 9) return 0;
  const lead = (x: number) => String(Math.round(x))[0];
  return lead(price) !== lead(price + ind.priceStep) ? 1 : 0.4;
}

export const isCharm = (ind: IndustryModel, price: number) => charmLevel(ind, price) > 0;

/** Closest charm ending (…9.000); toRound gives the closest round ending (…0.000 or …5.000). */
export function toCharm(ind: IndustryModel, price: number): number {
  const big = ind.priceStep * 10;
  return Math.max(ind.priceStep * 9, Math.round((price + ind.priceStep) / big) * big - ind.priceStep);
}

export function toRound(ind: IndustryModel, price: number): number {
  const big = ind.priceStep * 5;
  return Math.max(big, Math.round(price / big) * big);
}

export function buildMarket(events: string[], index: number): Market {
  let costMult = 1;
  let vat = 0.08;
  for (let i = 0; i <= index && i < events.length; i += 1) {
    const e = EVENT_MAP[events[i]] ?? EVENT_MAP.normal;
    if (e.persistent && e.costMult) costMult *= e.costMult;
    if (e.persistent && e.vat) vat = e.vat;
  }
  const cur = EVENT_MAP[events[index]] ?? EVENT_MAP.normal;
  return {
    current: cur,
    demandMult: cur.demandMult ?? 1,
    betaMult: cur.betaMult ?? 1,
    costMult,
    vat,
    rivalPromo: cur.rivalPromo ?? 0,
  };
}

export function neutralMarket(eventId = 'normal'): Market {
  const e = EVENT_MAP[eventId] ?? EVENT_MAP.normal;
  return {
    current: e,
    demandMult: e.demandMult ?? 1,
    betaMult: e.betaMult ?? 1,
    costMult: e.costMult ?? 1,
    vat: e.vat ?? 0.08,
    rivalPromo: e.rivalPromo ?? 0,
  };
}

export function legacyPlan(ind: IndustryModel): Plan {
  return {
    prices: [...ind.legacy.prices] as [number, number, number],
    decoy: { on: false, target: 2, price: ind.legacy.prices[2] },
    anchor: { on: false, price: snap(ind, ind.legacy.prices[2] * 2) },
    promoPct: ind.legacy.promoPct,
  };
}

export function clonePlan(p: Plan): Plan {
  return { prices: [...p.prices] as [number, number, number], decoy: { ...p.decoy }, anchor: { ...p.anchor }, promoPct: p.promoPct };
}

export function buildOptions(ind: IndustryModel, plan: Plan): OptionSpec[] {
  const disc = 1 - plan.promoPct / 100;
  const paid = (list: number) => snap(ind, list * disc, ind.priceStep);
  const opts: OptionSpec[] = ind.tiers.map((t, i) => ({
    key: `t${i}`,
    kind: 'tier' as const,
    tier: i as TierIdx,
    titleVi: t.titleVi,
    q: t.q,
    cost: t.cost,
    list: plan.prices[i],
    paid: paid(plan.prices[i]),
  }));
  if (plan.decoy.on) {
    const t = plan.decoy.target;
    const lower = ind.tiers[t - 1];
    const target = ind.tiers[t];
    opts.push({
      key: 'decoy',
      kind: 'decoy',
      titleVi: ind.decoyVi[t - 1],
      q: target.q - 1,
      cost: Math.round((lower.cost + target.cost * 2) / 3),
      list: plan.decoy.price,
      paid: paid(plan.decoy.price),
    });
  }
  if (plan.anchor.on) {
    opts.push({
      key: 'anchor',
      kind: 'anchor',
      titleVi: ind.anchor.titleVi,
      q: ind.anchor.q,
      cost: ind.anchor.cost,
      list: plan.anchor.price,
      paid: paid(plan.anchor.price),
    });
  }
  return opts;
}

const lossFn = (x: number, lambda: number) => (x > 0 ? lambda * x : x);

/** Rival's price this month (list × reactions × temporary promo). */
export function rivalPaid(ind: IndustryModel, state: PriceState, market: Market): number {
  return ind.rival.price * state.rivalMult * (1 - market.rivalPromo);
}

function evaluateOnce(ctx: Ctx, state: PriceState): Omit<Outcome, 'nextState' | 'state'> & { nextRef: number[] } {
  const { ind, plan, market } = ctx;
  const f = ctx.flags ?? ALL_ON;
  const options = buildOptions(ind, plan);
  const rPaid = rivalPaid(ind, state, market);
  const anchorOpt = options.find((o) => o.kind === 'anchor');
  const anchorLift = anchorOpt && f.anchor ? Math.min(0.9, Math.max(0, Math.log(anchorOpt.paid / options[2].paid))) : 0;

  // Compromise: interior options of the brand's line by price get the bonus.
  const order = options.map((o, i) => ({ i, p: o.paid })).sort((a, b) => a.p - b.p);
  const interior = new Set(options.length >= 3 ? order.slice(1, -1).map((x) => x.i) : []);
  const interiorScale = interior.size > 1 ? 0.6 : 1;

  // Decoy: asymmetrically dominated by its target (lower quality, same or higher price).
  let decoyTarget = -1;
  let decoyCloseness = 0;
  const di = options.findIndex((o) => o.kind === 'decoy');
  if (di >= 0) {
    const t = plan.decoy.target;
    const ratio = options[di].paid / options[t].paid;
    if (ratio >= 0.98) {
      decoyTarget = t;
      decoyCloseness = Math.exp(-Math.pow((ratio - 1.03) / 0.12, 2));
    }
  }

  const dominated = options.map((o, i) =>
    options.some((k, j) => j !== i && k.q >= o.q && k.paid <= o.paid && (k.q > o.q || k.paid < o.paid)),
  );

  const units = options.map(() => 0);
  let rivalUnits = 0;
  const rows: SegmentRow[] = [];
  const nextRef: number[] = [];
  ind.segments.forEach((s, si) => {
    const r = state.ref[si];
    const refPrice = r * s.refPrice * (1 + s.rho * anchorLift);
    const beta = s.beta * market.betaMult;
    const charm: boolean[] = [];
    const decoyBonus: number[] = [];
    const compromiseBonus: number[] = [];
    const util = options.map((o, i) => {
      const cl = f.charm ? charmLevel(ind, o.paid) : 0;
      charm.push(cl > 0);
      const pt = o.paid * (1 - s.theta * cl);
      let u = s.alpha + s.w * o.q - beta * Math.log(pt / s.refPrice);
      if (f.reference) u -= s.eta * lossFn(Math.log(pt / refPrice), s.lambda);
      if (cl > 0 && o.q >= 7) u -= s.kappa;
      if (dominated[i]) u -= DOMINATED_PENALTY;
      const db = f.decoy && i === decoyTarget ? s.delta * decoyCloseness : 0;
      const cb = f.compromise && interior.has(i) ? s.mu * interiorScale : 0;
      decoyBonus.push(db);
      compromiseBonus.push(cb);
      return u + db + cb;
    });
    let rivalU = s.alpha + ind.rival.alphaAdj + s.w * ind.rival.q - beta * Math.log(rPaid / s.refPrice);
    if (f.reference) rivalU -= s.eta * lossFn(Math.log(rPaid / (r * s.refPrice)), s.lambda);
    const ex = util.map((u) => Math.exp(u));
    const exR = Math.exp(rivalU);
    const denom = 1 + exR + ex.reduce((a, b) => a + b, 0);
    const shares = ex.map((e) => e / denom);
    const rivalShare = exR / denom;
    const size = s.size * market.demandMult;
    shares.forEach((sh, i) => (units[i] += sh * size));
    rivalUnits += rivalShare * size;
    rows.push({ ref: r, refPrice, shares, rivalShare, noneShare: 1 / denom, utilities: util, rivalU, decoyBonus, compromiseBonus, charm });

    const own = shares.reduce((a, b) => a + b, 0);
    const paidRatio = own > 1e-9 ? shares.reduce((a, sh, i) => a + sh * options[i].paid, 0) / own / s.refPrice : r;
    const target = REF_OWN_WEIGHT * paidRatio + (1 - REF_OWN_WEIGHT) * (rPaid / s.refPrice);
    nextRef.push((1 - REF_ADAPT) * r + REF_ADAPT * target);
  });

  const totalUnits = units.reduce((a, b) => a + b, 0);
  const revenue = units.reduce((a, u, i) => a + u * options[i].paid, 0);
  const netRevenue = revenue / (1 + market.vat);
  const varCost = units.reduce((a, u, i) => a + u * options[i].cost * market.costMult, 0);
  // Running a promotion has its own cost: vouchers, banners, POS and app setup.
  const fixedM = ind.fixedCostM * (plan.promoPct > 0 ? 1 + PROMO_FIXED_SHARE : 1);
  const grossM = (netRevenue - varCost) / 1e6;
  return {
    options,
    rows,
    units,
    totalUnits,
    rivalUnits,
    rivalPaid: rPaid,
    revenueM: revenue / 1e6,
    netRevenueM: netRevenue / 1e6,
    varCostM: varCost / 1e6,
    fixedM,
    grossM,
    profitM: grossM - fixedM,
    arpu: totalUnits > 0 ? revenue / totalUnits : 0,
    mix: units.map((u) => (totalUnits > 0 ? u / totalUnits : 0)),
    marketSharePct: totalUnits + rivalUnits > 0 ? (100 * totalUnits) / (totalUnits + rivalUnits) : 0,
    vat: market.vat,
    costMult: market.costMult,
    nextRef,
  };
}

/** Reference prices once customers have fully adapted to a plan (fixed point). */
export function steadyRef(ctx: Ctx): number[] {
  let state: PriceState = { ref: ctx.ind.segments.map(() => 1), rivalMult: ctx.state.rivalMult };
  for (let k = 0; k < 14; k += 1) {
    const o = evaluateOnce(ctx, state);
    state = { ...state, ref: o.nextRef };
  }
  return state.ref;
}

export function evaluate(ctx: Ctx): Outcome {
  const state: PriceState = ctx.steady ? { ref: steadyRef(ctx), rivalMult: ctx.state.rivalMult } : ctx.state;
  const o = evaluateOnce(ctx, state);
  const { nextRef, ...rest } = o;
  return { ...rest, state, nextState: { ref: nextRef, rivalMult: state.rivalMult } };
}

/** The brand starts where the legacy plan (constant promotion) has left customers' reference prices. */
export function startState(ind: IndustryModel): PriceState {
  const ctx: Ctx = { ind, plan: legacyPlan(ind), state: { ref: ind.segments.map(() => 1), rivalMult: 1 }, market: neutralMarket(), steady: true };
  return { ref: steadyRef(ctx), rivalMult: 1 };
}

// ----------------------------------------------------------------------------
// Effect decomposition: profit with each psychological effect switched off.
// ----------------------------------------------------------------------------

export const EFFECTS: { id: keyof Flags; titleVi: string }[] = [
  { id: 'charm', titleVi: 'Giá lẻ (chữ số bên trái)' },
  { id: 'decoy', titleVi: 'Chim mồi' },
  { id: 'compromise', titleVi: 'Thỏa hiệp (chọn giữa)' },
  { id: 'anchor', titleVi: 'Mỏ neo giá cao' },
  { id: 'reference', titleVi: 'Giá tham chiếu & ngại mất' },
];

export function effectContributions(ctx: Ctx): { id: keyof Flags; titleVi: string; deltaM: number }[] {
  const base = evaluate(ctx).profitM;
  return EFFECTS.map((e) => {
    const flags = { ...ALL_ON, [e.id]: false };
    // Keep the same reference state so only the effect itself changes.
    const off = evaluate({ ...ctx, flags, steady: false, state: ctx.steady ? { ref: steadyRef(ctx), rivalMult: ctx.state.rivalMult } : ctx.state });
    return { id: e.id, titleVi: e.titleVi, deltaM: base - off.profitM };
  });
}

// ----------------------------------------------------------------------------
// Demand curve for one item, everything else fixed
// ----------------------------------------------------------------------------

export interface CurvePoint {
  price: number;
  units: number;
  lineUnits: number;
  profitM: number;
  revenueM: number;
}

export function tierCurve(ctx: Ctx, tier: TierIdx, points = 40): CurvePoint[] {
  const t = ctx.ind.tiers[tier];
  const out: CurvePoint[] = [];
  for (let k = 0; k <= points; k += 1) {
    const price = snap(ctx.ind, t.minPrice + ((t.maxPrice - t.minPrice) * k) / points, t.minPrice, t.maxPrice);
    const prices = [...ctx.plan.prices] as [number, number, number];
    prices[tier] = price;
    const o = evaluate({ ...ctx, plan: { ...ctx.plan, prices } });
    out.push({ price, units: o.units[tier], lineUnits: o.totalUnits, profitM: o.profitM, revenueM: o.revenueM });
  }
  return out;
}

/** Own-price arc elasticity of a tier's units at the current price (±1 step × 3). */
export function tierElasticity(ctx: Ctx, tier: TierIdx): { own: number; line: number } {
  const p = ctx.plan.prices[tier];
  const h = ctx.ind.priceStep * 3;
  const at = (price: number) => {
    const prices = [...ctx.plan.prices] as [number, number, number];
    prices[tier] = price;
    return evaluate({ ...ctx, plan: { ...ctx.plan, prices } });
  };
  const lo = at(p - h);
  const hi = at(p + h);
  const dp = (2 * h) / p;
  const own = (hi.units[tier] - lo.units[tier]) / ((hi.units[tier] + lo.units[tier]) / 2) / dp;
  const line = (hi.totalUnits - lo.totalUnits) / ((hi.totalUnits + lo.totalUnits) / 2) / dp;
  return { own, line };
}

// ----------------------------------------------------------------------------
// Optimiser (coordinate search over every lever)
// ----------------------------------------------------------------------------

function candidates(ind: IndustryModel, p: Plan): Plan[] {
  const out: Plan[] = [];
  const st = ind.priceStep;
  for (let i = 0; i < 3; i += 1) {
    const t = ind.tiers[i];
    const cur = p.prices[i];
    const vals = new Set<number>();
    for (const m of [-20, -10, -5, -2, -1, 1, 2, 5, 10, 20]) vals.add(snap(ind, cur + m * st, t.minPrice, t.maxPrice));
    vals.add(Math.min(t.maxPrice, Math.max(t.minPrice, toCharm(ind, cur))));
    vals.add(Math.min(t.maxPrice, Math.max(t.minPrice, toRound(ind, cur))));
    vals.delete(cur);
    vals.forEach((v) => {
      const c = clonePlan(p);
      c.prices[i] = v;
      if (c.decoy.on && c.decoy.target === i) c.decoy.price = Math.max(c.decoy.price, v);
      out.push(c);
    });
  }
  for (const d of [0, 5, 10, 15, 20, 30]) {
    if (d === p.promoPct) continue;
    const c = clonePlan(p);
    c.promoPct = d;
    out.push(c);
    // Same paid prices with a different list price / discount split.
    const k = (1 - p.promoPct / 100) / (1 - d / 100);
    const r = clonePlan(c);
    r.prices = r.prices.map((v, i) => snap(ind, v * k, ind.tiers[i].minPrice, ind.tiers[i].maxPrice)) as [number, number, number];
    r.decoy.price = snap(ind, r.decoy.price * k);
    r.anchor.price = snap(ind, r.anchor.price * k, ind.anchor.minPrice, ind.anchor.maxPrice);
    out.push(r);
  }
  // Decoy
  const off = clonePlan(p);
  off.decoy.on = !p.decoy.on;
  out.push(off);
  for (const target of [1, 2] as const) {
    for (const m of [0, 1, 2, 3, 5]) {
      const c = clonePlan(p);
      c.decoy = { on: true, target, price: snap(ind, p.prices[target] + m * st) };
      out.push(c);
    }
  }
  // Anchor
  const a = clonePlan(p);
  a.anchor.on = !p.anchor.on;
  out.push(a);
  for (const m of [1.5, 2, 2.5, 3]) {
    const c = clonePlan(p);
    c.anchor = { on: true, price: snap(ind, p.prices[2] * m, ind.anchor.minPrice, ind.anchor.maxPrice) };
    out.push(c);
  }
  return out;
}

export function optimizeWith(start: Plan, objective: (p: Plan) => number, ind: IndustryModel, passes = 30): { plan: Plan; value: number } {
  let best = start;
  let bestV = objective(start);
  for (let pass = 0; pass < passes; pass += 1) {
    let improved = false;
    for (const cand of candidates(ind, best)) {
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

/** Best steady-state monthly profit. */
export function optimizePlan(ind: IndustryModel, market: Market, from?: Plan): { plan: Plan; profitM: number } {
  const state = startState(ind);
  const obj = (p: Plan) => evaluate({ ind, plan: p, state, market, steady: true }).profitM;
  const seeds = [from ?? legacyPlan(ind), { ...legacyPlan(ind), promoPct: 0 }];
  let best = { plan: seeds[0], value: -Infinity };
  for (const s of seeds) {
    const r = optimizeWith(s, obj, ind);
    if (r.value > best.value) best = r;
  }
  return { plan: best.plan, profitM: best.value };
}

// ----------------------------------------------------------------------------
// Van Westendorp price sensitivity meter (synthetic survey)
// ----------------------------------------------------------------------------

export function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const gauss = (rand: () => number) => {
  const u = Math.max(1e-9, rand());
  const v = rand();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
};

/** Fair price of quality q for a segment: equal appeal to what it usually buys. */
export const fairPrice = (s: IndustryModel['segments'][number], q: number) => s.refPrice * Math.exp((s.w * (q - s.refQ)) / s.beta);

export interface VwResult {
  grid: number[];
  tooCheap: number[];
  cheap: number[];
  expensive: number[];
  tooExpensive: number[];
  pmc: number | null;
  opp: number | null;
  ipp: number | null;
  pme: number | null;
  n: number;
  bySegment: number[];
}

function crossing(grid: number[], a: number[], b: number[]): number | null {
  for (let i = 1; i < grid.length; i += 1) {
    const d0 = a[i - 1] - b[i - 1];
    const d1 = a[i] - b[i];
    if (d0 === 0) return grid[i - 1];
    if (d0 * d1 < 0 || d1 === 0) {
      const t = d0 / (d0 - d1);
      return grid[i - 1] + t * (grid[i] - grid[i - 1]);
    }
  }
  return null;
}

export function runSurvey(ind: IndustryModel, tier: TierIdx, n: number, seed: number): VwResult {
  const rand = mulberry32(seed);
  const t = ind.tiers[tier];
  const totalSize = ind.segments.reduce((a, s) => a + s.size, 0);
  const answers: [number, number, number, number][] = [];
  const bySegment = ind.segments.map(() => 0);
  for (let k = 0; k < n; k += 1) {
    let x = rand() * totalSize;
    let si = 0;
    while (si < ind.segments.length - 1 && x > ind.segments[si].size) {
      x -= ind.segments[si].size;
      si += 1;
    }
    bySegment[si] += 1;
    const s = ind.segments[si];
    const f = fairPrice(s, t.q) * Math.exp(0.16 * gauss(rand));
    const j = () => Math.exp(0.07 * gauss(rand));
    const a = [f * 0.55 * j(), f * 0.8 * j(), f * 1.22 * j(), f * 1.6 * j()].sort((p, q) => p - q) as [number, number, number, number];
    answers.push(a);
  }
  const lo = t.minPrice * 0.6;
  const hi = t.maxPrice * 1.2;
  const grid: number[] = [];
  for (let k = 0; k <= 80; k += 1) grid.push(lo + ((hi - lo) * k) / 80);
  const pct = (fn: (a: [number, number, number, number]) => boolean) => (answers.filter(fn).length / Math.max(1, n)) * 100;
  const tooCheap = grid.map((p) => pct((a) => a[0] >= p));
  const cheap = grid.map((p) => pct((a) => a[1] >= p));
  const expensive = grid.map((p) => pct((a) => a[2] <= p));
  const tooExpensive = grid.map((p) => pct((a) => a[3] <= p));
  const notCheap = cheap.map((v) => 100 - v);
  const notExpensive = expensive.map((v) => 100 - v);
  return {
    grid,
    tooCheap,
    cheap,
    expensive,
    tooExpensive,
    pmc: crossing(grid, tooCheap, notCheap),
    opp: crossing(grid, tooCheap, tooExpensive),
    ipp: crossing(grid, cheap, expensive),
    pme: crossing(grid, tooExpensive, notExpensive),
    n,
    bySegment,
  };
}

// ----------------------------------------------------------------------------
// Diagnostics shown as warnings
// ----------------------------------------------------------------------------

export interface Warning {
  id: string;
  textVi: string;
}

export function diagnose(ind: IndustryModel, plan: Plan, o: Outcome): Warning[] {
  const w: Warning[] = [];
  const [p0, p1, p2] = plan.prices;
  if (!(p0 < p1 && p1 < p2)) w.push({ id: 'order', textVi: 'Giá các gói không tăng dần theo chất lượng: khách sẽ thấy gói cao hơn rẻ hơn gói thấp, bảng giá mất logic.' });
  if (plan.decoy.on) {
    const di = o.options.findIndex((x) => x.kind === 'decoy');
    const t = o.options[plan.decoy.target];
    if (di >= 0 && o.options[di].paid < t.paid * 0.98)
      w.push({ id: 'decoy-cheap', textVi: `Gói "${o.options[di].titleVi}" rẻ hơn gói mục tiêu nên không bị lấn át: nó là một lựa chọn bình thường và ăn mòn gói ${t.titleVi}, không phải chim mồi.` });
    if (di >= 0 && o.mix[di] > 0.12) w.push({ id: 'decoy-popular', textVi: 'Chim mồi đang được chọn hơn 12%: chim mồi tốt hầu như không ai mua, hãy đặt giá sát hoặc cao hơn gói mục tiêu.' });
  }
  if (isCharm(ind, o.options[2].paid)) w.push({ id: 'charm-premium', textVi: `Gói ${ind.tiers[2].titleVi} dùng giá lẻ: với khách cao cấp, đuôi 9 gợi cảm giác hàng giảm giá, làm giảm cảm nhận chất lượng.` });
  if (plan.promoPct >= 15) w.push({ id: 'promo', textVi: `Giảm giá ${plan.promoPct}% thường xuyên kéo giá tham chiếu của khách xuống: ngừng khuyến mãi sẽ bị cảm nhận như tăng giá.` });
  if (plan.anchor.on && o.mix[o.options.findIndex((x) => x.kind === 'anchor')] > 0.08)
    w.push({ id: 'anchor-sells', textVi: 'Mỏ neo đang bán khá nhiều: giá mỏ neo có thể đang thấp, hoặc đây thật ra là một gói đáng bán.' });
  if (o.profitM < 0) w.push({ id: 'loss', textVi: 'Lợi nhuận tháng âm: doanh thu sau thuế không đủ bù chi phí cố định.' });
  return w;
}

export const optionLabel = (o: OptionSpec) => (o.kind === 'decoy' ? `${o.titleVi} (chim mồi)` : o.kind === 'anchor' ? `${o.titleVi} (mỏ neo)` : o.titleVi);
