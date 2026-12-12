import {
  AFFILIATE_HALF_PCT,
  AFFILIATE_INCREMENTAL,
  AFFILIATE_RETURN_ADD,
  CLEARANCE_RECOVERY,
  EVENT_MAP,
  FLASH_SLOT_MIN_PCT,
  HOLDING_PCT,
  INHOUSE_HALF_HOURS,
  INHOUSE_HOURLY_M,
  INHOUSE_SETUP_M,
  LIVE_MODES,
  LIVE_ORDER,
  OPS_VND_PER_LEVEL,
  PACKING_VND,
  PLATFORMS,
  RETURN_DAMAGED_SHARE,
  RETURN_SHIP_VND,
  SHOCK_MAP,
  type CategorySpec,
  type LiveMode,
  type MarketEvent,
  type MarketShock,
  type PlatformId,
  type SourceId,
} from './presets';

export interface Plan {
  platform: PlatformId;
  flashPct: number;
  voucherPct: number;
  xtra: boolean;
  adsM: number;
  affiliatePct: number;
  liveMode: LiveMode;
  liveHours: number;
  opsLevel: number;
  /** Units bought for this wave (on top of stock carried over). */
  stockUnits: number;
}

export interface ShopState {
  carryUnits: number;
  rating: number;
  followers: number;
}

export interface Market {
  event: MarketEvent;
  shock: MarketShock;
  /** Realised demand multiplier (1 = expected). */
  demandNoise: number;
}

/** What happens to stock left after the wave: sold off at 50% of cost, or carried to the next wave. */
export type LeftoverMode = 'clearance' | 'carry';

export interface Ctx {
  cat: CategorySpec;
  plan: Plan;
  state: ShopState;
  market: Market;
  leftover: LeftoverMode;
}

export interface SourceRow {
  id: SourceId;
  sessions: number;
  /** Orders placed (after stock-outs), before returns. */
  orders: number;
  cvr: number;
  returnRate: number;
  delivered: number;
  gmvM: number;
  netRevenueM: number;
  /** Net revenue minus every per-order cost (COGS, fees, commissions, packing, returns). */
  contributionM: number;
  /** Fixed cost of the source (ads spend, live booking). */
  fixedM: number;
  /** Commission paid to affiliates or live hosts (already inside contribution). */
  commissionM: number;
  incremental: number;
  incProfitM: number;
  /** What the platform dashboard would show: GMV / (spend + commission). */
  reportedRoas: number;
}

export interface Outcome {
  pricePerUnit: number;
  totalDiscountPct: number;
  inCampaign: boolean;
  rivalPrice: number;
  priceMult: number;
  unitsPerOrder: number;
  feeRatePct: number;
  rows: SourceRow[];
  sessions: number;
  demandOrders: number;
  orders: number;
  delivered: number;
  returnRate: number;
  listValueM: number;
  discountM: number;
  gmvM: number;
  returnLossM: number;
  netRevenueM: number;
  cogsM: number;
  platformFeeM: number;
  commissionM: number;
  adsM: number;
  liveFixedM: number;
  opsM: number;
  returnCostM: number;
  inventoryCostM: number;
  profitM: number;
  netMarginPct: number;
  availableUnits: number;
  demandUnits: number;
  soldUnits: number;
  leftoverUnits: number;
  stockoutProb: number;
  lostOrders: number;
  liveViewers: number;
  reportedRoas: number;
  poas: number;
  contributionPerOrder: number;
  breakEvenDiscountPct: number;
  criticalRatio: number;
  newFollowers: number;
  nextState: ShopState;
}

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
const hill = (x: number, k: number, s: number) => (x <= 0 ? 0 : x ** s / (k ** s + x ** s));

/** 11 equally likely demand multipliers (lognormal, σ = 0.25) to price the stock-out / overstock risk. */
const DEMAND_SIGMA = 0.25;
const Z = [-1.69, -1.1, -0.75, -0.47, -0.23, 0, 0.23, 0.47, 0.75, 1.1, 1.69];
const DEMAND_SCENARIOS = Z.map((z) => Math.exp(DEMAND_SIGMA * z - (DEMAND_SIGMA * DEMAND_SIGMA) / 2));

export const startState = (): ShopState => ({ carryUnits: 0, rating: 4.7, followers: 0 });

export const neutralMarket = (eventId = 'normal', shockId = 'none'): Market => ({
  event: EVENT_MAP[eventId] ?? EVENT_MAP.normal,
  shock: SHOCK_MAP[shockId] ?? SHOCK_MAP.none,
  demandNoise: 1,
});

export const defaultPlan = (cat: CategorySpec, platform: PlatformId = 'shopee'): Plan => ({
  platform,
  flashPct: 15,
  voucherPct: 5,
  xtra: false,
  adsM: 15,
  affiliatePct: 8,
  liveMode: 'inhouse',
  liveHours: 12,
  opsLevel: 3,
  stockUnits: cat.defaultStock,
});

/** "Do nothing special": list price, no paid traffic, no live, stock for organic demand. */
export const zeroPlan = (_cat: CategorySpec, platform: PlatformId): Plan => ({
  platform,
  flashPct: 0,
  voucherPct: 0,
  xtra: false,
  adsM: 0,
  affiliatePct: 0,
  liveMode: 'none',
  liveHours: 0,
  opsLevel: 3,
  stockUnits: 0,
});

export function salePrice(cat: CategorySpec, plan: Plan): number {
  return cat.listPriceVnd * (1 - plan.flashPct / 100) * (1 - plan.voucherPct / 100);
}

export function liveFixedCostM(plan: Plan): number {
  if (plan.liveMode === 'inhouse') return plan.liveHours > 0 ? INHOUSE_SETUP_M + INHOUSE_HOURLY_M * plan.liveHours : 0;
  return LIVE_MODES[plan.liveMode].fixedM;
}

/** Platform take rate (% of net revenue) for this plan and market. */
export function feeRatePct(cat: CategorySpec, plan: Plan, market: Market): number {
  const pf = PLATFORMS[plan.platform];
  return cat.commissionPct[plan.platform] + (market.shock.feeAddPct ?? 0) + pf.transactionPct + (plan.xtra ? pf.xtraFeePct : 0);
}

export function evaluate(ctx: Ctx): Outcome {
  const { cat, plan, state, market } = ctx;
  const pf = PLATFORMS[plan.platform];
  const ev = market.event;
  const sh = market.shock;
  const L = cat.listPriceVnd;
  const p = salePrice(cat, plan);
  const totalDiscountPct = (1 - p / L) * 100;
  const rivalPrice = L * (1 - clamp(ev.rivalDiscountPct + (sh.rivalAddPct ?? 0), 0, 60) / 100);
  const elasticity = cat.elasticity * ev.elasticityMult;
  const priceMult = clamp((p / rivalPrice) ** -elasticity, 0.06, 4);
  const ratingMult = 1 + (state.rating - 4.7) * 0.6;
  const xtraMult = plan.xtra ? 1 + pf.xtraLift : 1;
  const upo = cat.unitsPerOrder * (1 + 0.006 * plan.voucherPct);
  const baseCvr = (cat.cvrPct[plan.platform] / 100) * priceMult * ratingMult * xtraMult;
  const organicBase = cat.organicSessions[plan.platform];
  const followersMult = 1 + state.followers / (organicBase * 4);

  // Traffic by source.
  const inCampaign = totalDiscountPct + 1e-9 >= ev.campaignMinPct;
  const trafficMult = inCampaign ? ev.traffic : 1 + (ev.traffic - 1) * 0.3;
  const organicSessions = organicBase * trafficMult * followersMult * (plan.flashPct >= FLASH_SLOT_MIN_PCT ? 1 + pf.flashSlotLift : 1);
  const cpc = ev.cpcMult * (sh.cpcMult ?? 1);
  const adsSessions = organicBase * cat.adsBetaMult * ev.traffic * hill(plan.adsM / cpc, cat.adsKM, 1.25);
  const affSessions =
    organicBase *
    1.2 *
    pf.affiliateMult *
    cat.affiliateAffinity *
    ev.affiliateMult *
    (sh.affiliateMult ?? 1) *
    hill(plan.affiliatePct, AFFILIATE_HALF_PCT, 2.5);
  const live = LIVE_MODES[plan.liveMode];
  const liveBase =
    organicBase * pf.liveMult * cat.liveAffinity * ev.liveMult * (sh.liveMult ?? 1) * (1 + state.followers / (organicBase * 2));
  let liveSessions = 0;
  if (plan.liveMode === 'inhouse') liveSessions = liveBase * live.reachMult * hill(plan.liveHours, INHOUSE_HALF_HOURS, 1.1);
  else if (plan.liveMode !== 'none') liveSessions = liveBase * live.reachMult * (sh.kolMult ?? 1);
  const liveCvrMult = live.cvrMult * (totalDiscountPct + 1e-9 >= live.minDiscountPct ? 1 : 0.5);

  const returnBase = cat.baseReturnPct + ev.returnAddPct + (sh.returnAddPct ?? 0) + (plan.platform === 'tiktok' ? 1.5 : 0);
  const opsFactor = 1 - 0.035 * plan.opsLevel;
  const kolReturnAdd = plan.liveMode === 'koc' || plan.liveMode === 'kol' ? (sh.kolReturnAddPct ?? 0) : 0;

  const sources: { id: SourceId; sessions: number; cvr: number; returnAdd: number; incremental: number; fixedM: number; commissionPct: number }[] = [
    { id: 'organic', sessions: organicSessions, cvr: baseCvr, returnAdd: 0, incremental: 1, fixedM: 0, commissionPct: 0 },
    { id: 'ads', sessions: adsSessions, cvr: baseCvr * pf.adsCvrMult, returnAdd: 0.5, incremental: pf.adsIncremental, fixedM: plan.adsM, commissionPct: 0 },
    {
      id: 'affiliate',
      sessions: affSessions,
      cvr: baseCvr * 0.9,
      returnAdd: AFFILIATE_RETURN_ADD,
      incremental: AFFILIATE_INCREMENTAL,
      fixedM: 0,
      commissionPct: plan.affiliatePct,
    },
    {
      id: 'live',
      sessions: liveSessions,
      cvr: baseCvr * liveCvrMult,
      returnAdd: live.returnAddPct + kolReturnAdd,
      incremental: live.incremental,
      fixedM: liveFixedCostM(plan),
      commissionPct: live.commissionPct,
    },
  ];

  // Cannibalisation: non-incremental paid orders are buyers who would have come organically anyway.
  const organicOrders = sources[0].sessions * sources[0].cvr;
  const captured = sources.slice(1).reduce((s, x) => s + x.sessions * x.cvr * (1 - x.incremental), 0);
  const organicKept = organicOrders > 0 ? Math.max(0.3 * organicOrders, organicOrders - captured) / organicOrders : 1;
  sources[0].sessions *= organicKept;

  // Stock-out risk: expected share of demand served across demand scenarios.
  const demandOrders = sources.reduce((s, x) => s + x.sessions * x.cvr, 0) * market.demandNoise;
  const demandUnits = demandOrders * upo;
  const available = Math.max(0, plan.stockUnits) + state.carryUnits;
  let served = 0;
  let stockouts = 0;
  DEMAND_SCENARIOS.forEach((m) => {
    const d = demandUnits * m;
    served += Math.min(d, available);
    if (d > available) stockouts += 1;
  });
  served /= DEMAND_SCENARIOS.length;
  const fill = demandUnits > 0 ? served / demandUnits : 0;

  const fee = feeRatePct(cat, plan, market);
  const fixedPerOrderVnd = PACKING_VND + OPS_VND_PER_LEVEL * plan.opsLevel;

  let restockedUnits = 0;
  const rows: SourceRow[] = sources.map((s) => {
    const orders = s.sessions * s.cvr * market.demandNoise * fill;
    const returnRate = clamp(((returnBase + s.returnAdd) * opsFactor) / 100, 0, 0.6);
    const returned = orders * returnRate;
    const delivered = orders - returned;
    const gmv = orders * upo * p;
    const net = delivered * upo * p;
    const commission = (net * s.commissionPct) / 100;
    const variable =
      delivered * upo * cat.cogsVnd +
      returned * upo * cat.cogsVnd * RETURN_DAMAGED_SHARE +
      (net * fee) / 100 +
      delivered * pf.perOrderVnd +
      commission +
      orders * fixedPerOrderVnd +
      returned * RETURN_SHIP_VND;
    restockedUnits += returned * upo * (1 - RETURN_DAMAGED_SHARE);
    const contributionM = (net - variable) / 1e6;
    const spend = s.fixedM + commission / 1e6;
    return {
      id: s.id,
      sessions: s.sessions,
      orders,
      cvr: s.cvr,
      returnRate,
      delivered,
      gmvM: gmv / 1e6,
      netRevenueM: net / 1e6,
      contributionM,
      fixedM: s.fixedM,
      commissionM: commission / 1e6,
      incremental: s.incremental,
      incProfitM: contributionM * s.incremental - s.fixedM,
      reportedRoas: spend > 0 ? gmv / 1e6 / spend : 0,
    };
  });

  const sum = (f: (r: SourceRow) => number) => rows.reduce((s, r) => s + f(r), 0);
  const orders = sum((r) => r.orders);
  const delivered = sum((r) => r.delivered);
  const returnedOrders = orders - delivered;
  const soldUnits = served;
  const leftoverUnits = Math.max(0, available - soldUnits) + restockedUnits;

  const listValueM = (orders * upo * L) / 1e6;
  const gmvM = sum((r) => r.gmvM);
  const netRevenueM = sum((r) => r.netRevenueM);
  const cogsM = (delivered * upo * cat.cogsVnd + returnedOrders * upo * cat.cogsVnd * RETURN_DAMAGED_SHARE) / 1e6;
  const platformFeeM = (netRevenueM * fee) / 100 + (delivered * pf.perOrderVnd) / 1e6;
  const commissionM = sum((r) => r.commissionM);
  const liveFixedM = liveFixedCostM(plan);
  const opsM = (orders * fixedPerOrderVnd) / 1e6;
  const returnCostM = (returnedOrders * RETURN_SHIP_VND) / 1e6;
  const inventoryCostM =
    ctx.leftover === 'clearance'
      ? (leftoverUnits * cat.cogsVnd * (1 - CLEARANCE_RECOVERY)) / 1e6
      : (leftoverUnits * cat.cogsVnd * HOLDING_PCT) / 100 / 1e6;
  const profitM =
    netRevenueM - cogsM - platformFeeM - commissionM - plan.adsM - liveFixedM - opsM - returnCostM - inventoryCostM;
  const returnRate = orders > 0 ? returnedOrders / orders : 0;

  // Break-even total discount for an ordinary (organic) order, before fixed costs.
  const r0 = rows[0].returnRate;
  const breakEvenPrice =
    (cat.cogsVnd * upo * (1 - r0) +
      pf.perOrderVnd * (1 - r0) +
      r0 * (RETURN_SHIP_VND + cat.cogsVnd * upo * RETURN_DAMAGED_SHARE) +
      fixedPerOrderVnd) /
    (upo * (1 - r0) * (1 - fee / 100));
  const breakEvenDiscountPct = (1 - breakEvenPrice / L) * 100;

  // Newsvendor: underage = margin lost per unit short, overage = cost of an unsold unit.
  const unitMargin = p * (1 - fee / 100) - cat.cogsVnd - (fixedPerOrderVnd + pf.perOrderVnd) / upo;
  const overage = ctx.leftover === 'clearance' ? cat.cogsVnd * (1 - CLEARANCE_RECOVERY) : (cat.cogsVnd * HOLDING_PCT) / 100;
  const criticalRatio = unitMargin > 0 ? unitMargin / (unitMargin + overage) : 0;

  const newFollowers = rows[3].sessions * (plan.liveMode === 'inhouse' ? 0.05 : 0.015) + delivered * 0.08;
  const nextState: ShopState = {
    carryUnits: ctx.leftover === 'carry' ? leftoverUnits : 0,
    rating: clamp(state.rating + 0.06 * (cat.baseReturnPct - returnRate * 100) - (stockouts / DEMAND_SCENARIOS.length > 0.5 ? 0.04 : 0), 4.2, 4.95),
    followers: state.followers * 0.9 + newFollowers,
  };

  const adsRow = rows[1];
  const allSpend = plan.adsM + liveFixedM + commissionM;
  return {
    pricePerUnit: p,
    totalDiscountPct,
    inCampaign,
    rivalPrice,
    priceMult,
    unitsPerOrder: upo,
    feeRatePct: fee,
    rows,
    sessions: sum((r) => r.sessions),
    demandOrders,
    orders,
    delivered,
    returnRate,
    listValueM,
    discountM: listValueM - gmvM,
    gmvM,
    returnLossM: gmvM - netRevenueM,
    netRevenueM,
    cogsM,
    platformFeeM,
    commissionM,
    adsM: plan.adsM,
    liveFixedM,
    opsM,
    returnCostM,
    inventoryCostM,
    profitM,
    netMarginPct: netRevenueM > 0 ? (profitM / netRevenueM) * 100 : 0,
    availableUnits: available,
    demandUnits,
    soldUnits,
    leftoverUnits,
    stockoutProb: stockouts / DEMAND_SCENARIOS.length,
    lostOrders: Math.max(0, demandOrders - orders),
    liveViewers: rows[3].sessions,
    reportedRoas: adsRow.fixedM > 0 ? adsRow.gmvM / adsRow.fixedM : 0,
    poas: allSpend > 0 ? (profitM + allSpend) / allSpend : 0,
    contributionPerOrder: delivered > 0 ? ((netRevenueM - cogsM - platformFeeM - commissionM - opsM - returnCostM) * 1e6) / delivered : 0,
    breakEvenDiscountPct,
    criticalRatio,
    newFollowers,
    nextState,
  };
}

/** Units that maximise expected profit with everything else fixed (grid around expected demand). */
export function bestStock(ctx: Ctx): { units: number; profitM: number } {
  const probe = evaluate({ ...ctx, plan: { ...ctx.plan, stockUnits: 1e9 } });
  const demand = probe.demandUnits;
  let best = { units: 0, profitM: -Infinity };
  for (let m = 0; m <= 2.0001; m += 0.05) {
    const units = Math.max(0, Math.round((demand * m - ctx.state.carryUnits) / 10) * 10);
    const profitM = evaluate({ ...ctx, plan: { ...ctx.plan, stockUnits: units } }).profitM;
    if (profitM > best.profitM) best = { units, profitM };
  }
  return best;
}

const range = (lo: number, hi: number, step: number) => {
  const xs: number[] = [];
  for (let v = lo; v <= hi + 1e-9; v += step) xs.push(Math.round(v * 100) / 100);
  return xs;
};

/**
 * Coordinate search over every lever (stock re-optimised after each one). A strong reference,
 * not a proven global optimum: students can beat it.
 */
export function optimizePlan(ctx: Ctx, opts: { platforms?: PlatformId[]; maxAdsM?: number } = {}): { plan: Plan; profitM: number } {
  const platforms = opts.platforms ?? [ctx.plan.platform];
  const maxAds = opts.maxAdsM ?? 200;
  let best: { plan: Plan; profitM: number } | null = null;
  platforms.forEach((platform) => {
    let plan: Plan = { ...ctx.plan, platform };
    const score = (pl: Plan) => evaluate({ ...ctx, plan: pl }).profitM;
    const withStock = (pl: Plan) => ({ ...pl, stockUnits: bestStock({ ...ctx, plan: pl }).units });
    plan = withStock(plan);
    let cur = score(plan);
    const tryAll = (cands: Plan[]) => {
      cands.forEach((c) => {
        const cs = withStock(c);
        const v = score(cs);
        if (v > cur + 1e-6) {
          cur = v;
          plan = cs;
        }
      });
    };
    for (let pass = 0; pass < 3; pass += 1) {
      tryAll(range(0, 50, 5).map((flashPct) => ({ ...plan, flashPct })));
      tryAll(range(0, 25, 5).map((voucherPct) => ({ ...plan, voucherPct })));
      tryAll([true, false].map((xtra) => ({ ...plan, xtra })));
      tryAll(range(0, maxAds, 5).map((adsM) => ({ ...plan, adsM })));
      tryAll(range(0, 30, 2).map((affiliatePct) => ({ ...plan, affiliatePct })));
      tryAll(
        LIVE_ORDER.flatMap((liveMode): Plan[] =>
          liveMode === 'inhouse' ? range(4, 40, 4).map((liveHours) => ({ ...plan, liveMode, liveHours })) : [{ ...plan, liveMode }],
        ),
      );
      tryAll(range(0, 10, 1).map((opsLevel) => ({ ...plan, opsLevel })));
    }
    if (!best || cur > best.profitM) best = { plan, profitM: cur };
  });
  return best as unknown as { plan: Plan; profitM: number };
}

/** Profit as one lever moves, everything else fixed; with reoptStock the stock is re-sized for each point. */
export function sweep(ctx: Ctx, key: 'flashPct' | 'affiliatePct' | 'adsM' | 'stockUnits', xs: number[], reoptStock = false) {
  return xs.map((x) => {
    let plan: Plan = { ...ctx.plan, [key]: x };
    if (reoptStock) plan = { ...plan, stockUnits: bestStock({ ...ctx, plan }).units };
    const o = evaluate({ ...ctx, plan });
    return { x, profitM: o.profitM, gmvM: o.gmvM, o };
  });
}

/** The four livestream options with the same prices, each with its own best stock level. */
export function liveComparison(ctx: Ctx) {
  return LIVE_ORDER.map((mode) => {
    let plan: Plan = { ...ctx.plan, liveMode: mode, liveHours: mode === 'inhouse' ? Math.max(ctx.plan.liveHours, 4) : ctx.plan.liveHours };
    plan = { ...plan, stockUnits: bestStock({ ...ctx, plan }).units };
    const o = evaluate({ ...ctx, plan });
    return { mode, o, row: o.rows[3] };
  });
}
