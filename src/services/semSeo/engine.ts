import {
  EVENT_MAP,
  MATCH_PROFILE,
  type KeywordSpec,
  type MarketEvent,
  type MatchType,
  type SeoIndustry,
} from './presets';

// ---------------------------------------------------------------------------
// Plan & state types
// ---------------------------------------------------------------------------

export interface KeywordPlan {
  on: boolean;
  bidVnd: number;
  match: MatchType;
}

export type BidStrategy = 'manual' | 'troas';

export interface PaidPlan {
  budgetM: number;
  strategy: BidStrategy;
  troasPct: number;
  adRelevance: number;
  landing: number;
  assets: boolean;
  keywords: Record<string, KeywordPlan>;
}

export interface SeoPlan {
  contentM: Record<string, number>;
  linksM: number;
  geo: number;
}

export interface Authority {
  domain: number;
  clusters: Record<string, number>;
}

export interface Market {
  event: MarketEvent;
  /** Rival bid reaction per keyword (1 = no reaction). */
  rivalMult: Record<string, number>;
  volNoise: number;
  cvrNoise: number;
}

export interface SemContext {
  ind: SeoIndustry;
  paid: PaidPlan;
  seo: SeoPlan;
  auth: Authority;
  market: Market;
}

export const neutralMarket = (eventId = 'normal'): Market => ({
  event: EVENT_MAP[eventId] ?? EVENT_MAP.normal,
  rivalMult: {},
  volNoise: 1,
  cvrNoise: 1,
});

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

// ---------------------------------------------------------------------------
// Quality Score
// ---------------------------------------------------------------------------

export type ComponentLevel = 'below' | 'average' | 'above';

export interface QualityBreakdown {
  expCtr: number;
  relevance: number;
  landing: number;
  qs: number;
}

export const levelOf = (v: number): ComponentLevel => (v < 0.45 ? 'below' : v < 0.72 ? 'average' : 'above');

export const LEVEL_LABEL: Record<ComponentLevel, { vi: string; cls: string }> = {
  below: { vi: 'Dưới TB', cls: 'text-rose-600' },
  average: { vi: 'Trung bình', cls: 'text-amber-600' },
  above: { vi: 'Trên TB', cls: 'text-emerald-700' },
};

/**
 * QS 1–10 from the three published components. The weights (≈39% CTR, 22% relevance, 39% landing page)
 * follow practitioner analyses of Google's scoring; Google does not publish exact weights.
 */
export function qualityFor(kw: KeywordSpec, match: MatchType, paid: PaidPlan): QualityBreakdown {
  const brand = kw.intent === 'brand';
  const info = kw.intent === 'informational';
  const relevance = clamp((0.15 + 0.085 * paid.adRelevance) * MATCH_PROFILE[match].relevance * (brand ? 1.05 : 1), 0, 1);
  const landing = clamp((0.1 + 0.09 * paid.landing) * (info ? 0.85 : 1), 0, 1);
  const expCtr = clamp(0.1 + 0.55 * relevance + (paid.assets ? 0.12 : 0) + (brand ? 0.2 : 0) - (info ? 0.05 : 0), 0, 1);
  const qs = clamp(1 + 9 * (0.39 * expCtr + 0.22 * relevance + 0.39 * landing), 1, 10);
  return { expCtr, relevance, landing, qs };
}

// ---------------------------------------------------------------------------
// Costs
// ---------------------------------------------------------------------------

/** Monthly cost of ad-quality and GEO work, scaled to business size (convex: the last points are the dearest). */
export function optimizationCostM(
  paid: Pick<PaidPlan, 'adRelevance' | 'landing' | 'assets'>,
  geo: number,
  sizeMult = 1,
): number {
  return (
    sizeMult *
    (0.25 * Math.pow(Math.max(0, paid.adRelevance - 4), 1.5) +
      0.6 * Math.pow(Math.max(0, paid.landing - 4), 1.5) +
      (paid.assets ? 0.8 : 0) +
      0.5 * Math.pow(Math.max(0, geo), 1.3))
  );
}

export const sizeMultOf = (ind: SeoIndustry) => ind.defaultBudgetM / 20;

export const seoSpendM = (seo: SeoPlan) => Object.values(seo.contentM).reduce((s, x) => s + x, 0) + seo.linksM;

// ---------------------------------------------------------------------------
// SEO authority dynamics (monthly)
// ---------------------------------------------------------------------------

export const startAuthority = (ind: SeoIndustry): Authority => ({
  domain: ind.startDomain,
  clusters: Object.fromEntries(ind.clusters.map((c) => [c.id, ind.startCluster])),
});

export function stepAuthority(ind: SeoIndustry, auth: Authority, seo: SeoPlan): Authority {
  const contentSum = Object.values(seo.contentM).reduce((s, x) => s + Math.sqrt(Math.max(0, x)), 0);
  const domain = clamp(
    auth.domain * 0.985 + (1.6 * Math.sqrt(Math.max(0, seo.linksM)) + 0.12 * contentSum) * (1 - auth.domain / 100),
    0,
    100,
  );
  const clusters: Record<string, number> = {};
  ind.clusters.forEach((c) => {
    const a = auth.clusters[c.id] ?? 0;
    const x = Math.max(0, seo.contentM[c.id] ?? 0);
    clusters[c.id] = clamp(a * 0.965 + 3.2 * Math.sqrt(x) * (1 - a / 100) * (0.8 + 0.04 * seo.geo), 0, 100);
  });
  return { domain, clusters };
}

export function authorityAfter(ind: SeoIndustry, start: Authority, seo: SeoPlan, months: number): Authority {
  let a = start;
  for (let m = 0; m < months; m += 1) a = stepAuthority(ind, a, seo);
  return a;
}

/** Core update: cluster authority multiplier depends on E-E-A-T / GEO effort. */
export const coreUpdateFactor = (geo: number) => (geo >= 6 ? 1.05 : geo >= 3 ? 0.93 : 0.85);

export function applyCoreUpdate(auth: Authority, geo: number): Authority {
  const f = coreUpdateFactor(geo);
  return {
    domain: auth.domain,
    clusters: Object.fromEntries(Object.entries(auth.clusters).map(([k, v]) => [k, clamp(v * f, 0, 100)])),
  };
}

// ---------------------------------------------------------------------------
// Organic SERP
// ---------------------------------------------------------------------------

export function organicPosition(kw: KeywordSpec, auth: Authority, geo: number): number {
  if (kw.intent === 'brand') return 1;
  const score = 0.6 * (auth.clusters[kw.clusterId] ?? 0) + 0.4 * auth.domain + 0.6 * geo;
  const gap = score - kw.difficulty;
  return clamp(1 + 7 * Math.exp(-gap / 12), 1, 50);
}

const ORG_CTR: [number, number][] = [
  [1, 0.28],
  [2, 0.15],
  [3, 0.1],
  [4, 0.07],
  [5, 0.05],
  [6, 0.04],
  [7, 0.03],
  [8, 0.025],
  [10, 0.018],
  [15, 0.008],
  [20, 0.004],
  [30, 0.0012],
  [50, 0.0002],
];

export function organicCtr(pos: number, brand = false): number {
  if (brand) return 0.55;
  if (pos <= 1) return ORG_CTR[0][1];
  for (let i = 1; i < ORG_CTR.length; i += 1) {
    const [p1, c1] = ORG_CTR[i];
    const [p0, c0] = ORG_CTR[i - 1];
    if (pos <= p1) {
      const t = (pos - p0) / (p1 - p0);
      return Math.exp(Math.log(c0) + t * (Math.log(c1) - Math.log(c0)));
    }
  }
  return ORG_CTR[ORG_CTR.length - 1][1];
}

export const aioShare = (kw: KeywordSpec, event: MarketEvent) =>
  kw.intent === 'brand' ? 0 : clamp((kw.aioPct + event.aioBoostPts) / 100, 0, 0.98);

/** Probability that your page is cited inside the AI Overview. */
export function aiCitation(pos: number, geo: number): number {
  const posFactor = pos <= 3 ? 1 : pos <= 10 ? 0.7 : 0.25;
  return clamp((0.04 + 0.075 * geo) * posFactor, 0, 0.92);
}

/** Share of paid clicks that are truly incremental given your organic rank (Google, 2012). */
export function paidIncrementality(kw: KeywordSpec, pos: number, event: MarketEvent): number {
  if (kw.intent === 'brand') return event.brandAttack ? 0.6 : 0.2;
  if (pos <= 1) return 0.5;
  if (pos <= 4) return 0.5 + ((pos - 1) / 3) * 0.32;
  if (pos <= 8) return 0.82 + ((pos - 4) / 4) * 0.14;
  return 0.96;
}

// ---------------------------------------------------------------------------
// Auction (generalized second price with auction-time noise)
// ---------------------------------------------------------------------------

const DRAWS = 96;
const SIGMA = 0.22;
const ASSET_BOOST = 1.08;
const RIVAL_ASSET_BOOST = 1.05;
const SLOTS = 4;
/** Noise values per auction draw: you + 4 rivals. */
const STRIDE = 5;
const POS_CTR = [0.065, 0.038, 0.024, 0.015];
const BRAND_POS_CTR = [0.32, 0.09, 0.05, 0.03];

const noiseCache = new Map<string, Float64Array>();

function hashStr(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i += 1) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Common random numbers per keyword: draws × participants of lognormal multipliers. */
function noiseFor(kwId: string): Float64Array {
  const cached = noiseCache.get(kwId);
  if (cached) return cached;
  const r = rng(hashStr(kwId));
  const out = new Float64Array(DRAWS * STRIDE);
  for (let i = 0; i < out.length; i += 2) {
    const u1 = Math.max(1e-9, r());
    const u2 = r();
    const m = Math.sqrt(-2 * Math.log(u1));
    out[i] = Math.exp(SIGMA * m * Math.cos(2 * Math.PI * u2));
    if (i + 1 < out.length) out[i + 1] = Math.exp(SIGMA * m * Math.sin(2 * Math.PI * u2));
  }
  noiseCache.set(kwId, out);
  return out;
}

export interface RivalBid {
  name: string;
  bidVnd: number;
  qs: number;
}

export const LONG_TAIL_RIVAL = { name: 'Nhóm nhà quảng cáo nhỏ lẻ', bidMult: 0.7, qs: 5.5 };
const RIVALS = 4;

export function rivalBids(ind: SeoIndustry, kw: KeywordSpec, market: Market): RivalBid[] {
  const react = market.rivalMult[kw.id] ?? 1;
  return [...ind.rivals.slice(0, RIVALS - 1), LONG_TAIL_RIVAL].map((r, i) => {
    const offset = ((hashStr(`${kw.id}:${i}`) % 1000) / 1000 - 0.5) * 1.6;
    if (kw.intent === 'brand') {
      // Rivals only bid on your brand term during a brand attack, with low relevance.
      return {
        name: r.name,
        bidVnd: market.event.brandAttack && i < 2 ? Math.round(kw.cpcVnd * (5 - i * 1.5)) : 0,
        qs: 3 + i * 0.5,
      };
    }
    return {
      name: r.name,
      bidVnd: Math.round(kw.cpcVnd * r.bidMult * market.event.rivalBidMult * react),
      qs: clamp(r.qs + offset, 3, 9.5),
    };
  });
}

/** Minimum Ad Rank to show at all (reserve). */
export const adRankThreshold = (kw: KeywordSpec) => kw.cpcVnd * 2.5;

export interface AuctionStats {
  /** Share of auctions where your ad shows. */
  impShare: number;
  /** Share of auctions lost to Ad Rank (rank or threshold). */
  lostRank: number;
  /** Share of auctions where you are in position 1. */
  absTop: number;
  avgPos: number;
  /** Expected paid CTR per query (0 when not shown). */
  ctrPerQuery: number;
  /** Expected cost per query, VND. */
  costPerQuery: number;
}

export function auctionStats(
  ind: SeoIndustry,
  kw: KeywordSpec,
  bidVnd: number,
  q: QualityBreakdown,
  assets: boolean,
  market: Market,
): AuctionStats {
  if (bidVnd <= 0) return { impShare: 0, lostRank: 1, absTop: 0, avgPos: 0, ctrPerQuery: 0, costPerQuery: 0 };
  const noise = noiseFor(kw.id);
  const rivals = rivalBids(ind, kw, market);
  const thr = adRankThreshold(kw);
  const myQ = q.qs * (assets ? ASSET_BOOST : 1);
  const ctrTable = kw.intent === 'brand' ? BRAND_POS_CTR : POS_CTR;
  const ctrMult = (0.6 + 0.8 * q.expCtr) * (1 - 0.25 * aioShare(kw, market.event));
  let shown = 0;
  let top = 0;
  let posSum = 0;
  let ctrSum = 0;
  let costSum = 0;
  const nR = rivals.length;
  const ranks: number[] = new Array(nR).fill(0);
  for (let d = 0; d < DRAWS; d += 1) {
    const myNoise = noise[d * STRIDE];
    const myRank = bidVnd * myQ * myNoise;
    if (myRank < thr) continue;
    for (let i = 0; i < nR; i += 1) {
      const r = rivals[i];
      const rank = r.bidVnd > 0 ? r.bidVnd * r.qs * RIVAL_ASSET_BOOST * noise[d * STRIDE + 1 + i] : 0;
      ranks[i] = rank >= thr ? rank : 0;
    }
    let above = 0;
    let below = 0;
    for (let i = 0; i < nR; i += 1) {
      if (ranks[i] > myRank) above += 1;
      else if (ranks[i] > below) below = ranks[i];
    }
    if (above >= SLOTS) continue;
    const pos = above + 1;
    const priceRank = Math.max(thr, below);
    const cpc = Math.min(bidVnd, priceRank / (myQ * myNoise) + 100);
    const ctr = ctrTable[pos - 1] * ctrMult;
    shown += 1;
    if (pos === 1) top += 1;
    posSum += pos;
    ctrSum += ctr;
    costSum += ctr * cpc;
  }
  return {
    impShare: shown / DRAWS,
    lostRank: 1 - shown / DRAWS,
    absTop: top / DRAWS,
    avgPos: shown > 0 ? posSum / shown : 0,
    ctrPerQuery: ctrSum / DRAWS,
    costPerQuery: costSum / DRAWS,
  };
}

// ---------------------------------------------------------------------------
// Keyword & account evaluation
// ---------------------------------------------------------------------------

const LP_CVR = [0.7, 0.78, 0.85, 0.91, 0.96, 1, 1.03, 1.06, 1.08, 1.1];
/** Conversion-rate multiplier from landing-page quality 1–10, with diminishing returns. */
export const lpCvrMult = (landing: number) => {
  const l = clamp(landing, 1, 10);
  const i = Math.floor(l) - 1;
  const t = l - Math.floor(l);
  return i >= 9 ? LP_CVR[9] : LP_CVR[i] + t * (LP_CVR[i + 1] - LP_CVR[i]);
};
export const TROAS_SIGNAL_UPLIFT = 1.08;

export function paidCvr(kw: KeywordSpec, match: MatchType, paid: PaidPlan, market: Market): number {
  return (
    (kw.cvrPct / 100) *
    MATCH_PROFILE[match].cvr *
    lpCvrMult(paid.landing) *
    market.event.cvrMult *
    market.cvrNoise *
    (paid.strategy === 'troas' ? TROAS_SIGNAL_UPLIFT : 1)
  );
}

export const organicCvr = (kw: KeywordSpec, paid: PaidPlan, market: Market) =>
  (kw.cvrPct / 100) * lpCvrMult(paid.landing) * market.event.cvrMult * market.cvrNoise;

/** Bid the tROAS algorithm would set: expected revenue per click ÷ target ROAS. */
export function troasBid(ind: SeoIndustry, kw: KeywordSpec, match: MatchType, paid: PaidPlan, market: Market): number {
  const revPerClick = paidCvr(kw, match, paid, market) * ind.valuePerConvVnd;
  return Math.round(revPerClick / Math.max(0.5, paid.troasPct / 100));
}

export function effectiveBid(ctx: SemContext, kw: KeywordSpec, kp: KeywordPlan): number {
  if (!kp.on) return 0;
  return ctx.paid.strategy === 'troas' ? troasBid(ctx.ind, kw, kp.match, ctx.paid, ctx.market) : Math.max(0, kp.bidVnd);
}

export interface KeywordResult {
  id: string;
  kw: KeywordSpec;
  plan: KeywordPlan;
  quality: QualityBreakdown;
  bidVnd: number;
  queries: number;
  impShare: number;
  lostRank: number;
  lostBudget: number;
  absTop: number;
  avgPos: number;
  paidClicks: number;
  avgCpc: number;
  /** Marginal CPC: extra cost per extra click if you raise the bid by 10%. */
  mCpc: number;
  /** Gross profit per paid click before cannibalisation. */
  valuePerClick: number;
  costVnd: number;
  paidConv: number;
  paidRevenue: number;
  reportedRoas: number;
  orgPos: number;
  aio: number;
  cite: number;
  orgBaseClicks: number;
  orgClicks: number;
  orgConv: number;
  incrementality: number;
  incConv: number;
  incRevenue: number;
  /** Incremental gross profit from paid minus ad cost, VND. */
  incProfit: number;
}

interface RawKeyword {
  stats: AuctionStats;
  queries: number;
  cvrP: number;
  cvrO: number;
  orgBase: number;
  orgPos: number;
  aio: number;
  cite: number;
  inc: number;
  quality: QualityBreakdown;
  bid: number;
}

function rawKeyword(ctx: SemContext, kw: KeywordSpec, kp: KeywordPlan, bidOverride?: number): RawKeyword {
  const { ind, paid, seo, auth, market } = ctx;
  const quality = qualityFor(kw, kp.match, paid);
  const bid = bidOverride ?? effectiveBid(ctx, kw, kp);
  const stats = auctionStats(ind, kw, kp.on || bidOverride !== undefined ? bid : 0, quality, paid.assets, market);
  const queries = kw.volume * MATCH_PROFILE[kp.match].reach * market.event.volumeMult * market.volNoise;
  const exactQueries = kw.volume * market.event.volumeMult * market.volNoise;
  const orgPos = organicPosition(kw, auth, seo.geo);
  const aio = aioShare(kw, market.event);
  const cite = aiCitation(orgPos, seo.geo);
  let orgBase = exactQueries * organicCtr(orgPos, kw.intent === 'brand') * (1 - aio + aio * (0.42 + 0.33 * cite));
  if (kw.intent === 'brand' && market.event.brandAttack) orgBase *= 1 - 0.2 * (1 - stats.impShare);
  return {
    stats,
    queries,
    cvrP: paidCvr(kw, kp.match, paid, market),
    cvrO: organicCvr(kw, paid, market),
    orgBase,
    orgPos,
    aio,
    cite,
    inc: paidIncrementality(kw, orgPos, market.event),
    quality,
    bid,
  };
}

function finalize(ctx: SemContext, kw: KeywordSpec, kp: KeywordPlan, raw: RawKeyword, scale: number, mCpc: number): KeywordResult {
  const { ind } = ctx;
  const margin = ind.marginPct / 100;
  const paidClicks = raw.queries * raw.stats.ctrPerQuery * scale;
  const costVnd = raw.queries * raw.stats.costPerQuery * scale;
  const paidConv = paidClicks * raw.cvrP;
  const lost = Math.min(raw.orgBase * 0.9, paidClicks * (1 - raw.inc));
  const orgClicks = raw.orgBase - lost;
  const orgConv = orgClicks * raw.cvrO;
  const incConv = paidConv - lost * raw.cvrO;
  const paidRevenue = paidConv * ind.valuePerConvVnd;
  const incRevenue = incConv * ind.valuePerConvVnd;
  return {
    id: kw.id,
    kw,
    plan: kp,
    quality: raw.quality,
    bidVnd: raw.bid,
    queries: raw.queries,
    impShare: raw.stats.impShare * scale,
    lostRank: raw.stats.lostRank,
    lostBudget: raw.stats.impShare * (1 - scale),
    absTop: raw.stats.absTop * scale,
    avgPos: raw.stats.avgPos,
    paidClicks,
    avgCpc: paidClicks > 0 ? costVnd / paidClicks : 0,
    mCpc,
    valuePerClick: raw.cvrP * ind.valuePerConvVnd * margin,
    costVnd,
    paidConv,
    paidRevenue,
    reportedRoas: costVnd > 0 ? paidRevenue / costVnd : 0,
    orgPos: raw.orgPos,
    aio: raw.aio,
    cite: raw.cite,
    orgBaseClicks: raw.orgBase,
    orgClicks,
    orgConv,
    incrementality: raw.inc,
    incConv,
    incRevenue,
    incProfit: incRevenue * margin - costVnd,
  };
}

function marginalCpc(ctx: SemContext, kw: KeywordSpec, kp: KeywordPlan, raw: RawKeyword): number {
  if (raw.bid <= 0) return 0;
  const up = rawKeyword(ctx, kw, { ...kp, on: true }, raw.bid * 1.1);
  const dClicks = raw.queries * (up.stats.ctrPerQuery - raw.stats.ctrPerQuery);
  const dCost = raw.queries * (up.stats.costPerQuery - raw.stats.costPerQuery);
  if (dClicks <= 1e-6) return Infinity;
  return dCost / dClicks;
}

export interface Outcome {
  rows: KeywordResult[];
  budgetScale: number;
  adSpendM: number;
  uncappedSpendM: number;
  paidClicks: number;
  orgClicks: number;
  conversions: number;
  paidConv: number;
  revenueM: number;
  grossProfitM: number;
  seoCostM: number;
  optCostM: number;
  profitM: number;
  reportedRoas: number;
  incrementalRoas: number;
  organicShare: number;
  avgQs: number;
  lostBudgetIS: number;
  lostRankIS: number;
  aiCitationShare: number;
}

export function evaluate(ctx: SemContext, opts: { withMarginal?: boolean } = {}): Outcome {
  const { ind, paid, seo } = ctx;
  const raws = ind.keywords.map((kw) => {
    const kp = paid.keywords[kw.id] ?? { on: false, bidVnd: kw.cpcVnd, match: 'exact' as MatchType };
    return { kw, kp, raw: rawKeyword(ctx, kw, kp) };
  });
  const uncapped = raws.reduce((s, r) => s + r.raw.queries * r.raw.stats.costPerQuery, 0);
  const budgetVnd = Math.max(0, paid.budgetM) * 1_000_000;
  const scale = uncapped > budgetVnd ? (uncapped > 0 ? budgetVnd / uncapped : 0) : 1;
  const rows = raws.map(({ kw, kp, raw }) =>
    finalize(ctx, kw, kp, raw, scale, opts.withMarginal ? marginalCpc(ctx, kw, kp, raw) : 0),
  );
  const margin = ind.marginPct / 100;
  const adSpend = rows.reduce((s, r) => s + r.costVnd, 0);
  const paidClicks = rows.reduce((s, r) => s + r.paidClicks, 0);
  const orgClicks = rows.reduce((s, r) => s + r.orgClicks, 0);
  const paidConv = rows.reduce((s, r) => s + r.paidConv, 0);
  const conversions = paidConv + rows.reduce((s, r) => s + r.orgConv, 0);
  const revenue = conversions * ind.valuePerConvVnd;
  const paidRevenue = rows.reduce((s, r) => s + r.paidRevenue, 0);
  const incRevenue = rows.reduce((s, r) => s + r.incRevenue, 0);
  const seoCostM = seoSpendM(seo);
  const optCostM = optimizationCostM(paid, seo.geo, sizeMultOf(ind));
  const active = rows.filter((r) => r.plan.on);
  const queriesActive = active.reduce((s, r) => s + r.queries, 0);
  const aioQueries = rows.reduce((s, r) => s + r.queries * r.aio, 0);
  return {
    rows,
    budgetScale: scale,
    adSpendM: adSpend / 1e6,
    uncappedSpendM: uncapped / 1e6,
    paidClicks,
    orgClicks,
    conversions,
    paidConv,
    revenueM: revenue / 1e6,
    grossProfitM: (revenue * margin) / 1e6,
    seoCostM,
    optCostM,
    profitM: (revenue * margin - adSpend) / 1e6 - seoCostM - optCostM,
    reportedRoas: adSpend > 0 ? paidRevenue / adSpend : 0,
    incrementalRoas: adSpend > 0 ? incRevenue / adSpend : 0,
    organicShare: paidClicks + orgClicks > 0 ? orgClicks / (paidClicks + orgClicks) : 0,
    avgQs: active.length ? active.reduce((s, r) => s + r.quality.qs, 0) / active.length : 0,
    lostBudgetIS: queriesActive > 0 ? active.reduce((s, r) => s + r.queries * r.lostBudget, 0) / queriesActive : 0,
    lostRankIS: queriesActive > 0 ? active.reduce((s, r) => s + r.queries * r.lostRank, 0) / queriesActive : 0,
    aiCitationShare: aioQueries > 0 ? rows.reduce((s, r) => s + r.queries * r.aio * r.cite, 0) / aioQueries : 0,
  };
}

// ---------------------------------------------------------------------------
// Bid landscape & optimisation
// ---------------------------------------------------------------------------

export interface LandscapePoint {
  bidVnd: number;
  clicks: number;
  costM: number;
  incProfitM: number;
  impShare: number;
}

const BID_GRID = [0.15, 0.2, 0.25, 0.3, 0.35, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1, 1.1, 1.2, 1.35, 1.5, 1.7, 1.9, 2.1, 2.4, 2.7, 3, 3.5, 4];

export function bidLandscape(ctx: SemContext, kw: KeywordSpec, match: MatchType): LandscapePoint[] {
  const kp: KeywordPlan = { on: true, bidVnd: 0, match };
  return BID_GRID.map((m) => {
    const bid = Math.round(kw.cpcVnd * m);
    const r = finalize(ctx, kw, kp, rawKeyword(ctx, kw, kp, bid), 1, 0);
    return { bidVnd: bid, clicks: r.paidClicks, costM: r.costVnd / 1e6, incProfitM: r.incProfit / 1e6, impShare: r.impShare };
  });
}

export interface BestBid {
  plan: KeywordPlan;
  incProfitVnd: number;
  costVnd: number;
}

/** Profit-maximising bid and match type per keyword, ignoring the budget cap. */
export function optimizeKeyword(ctx: SemContext, kw: KeywordSpec, matches: MatchType[] = ['exact', 'phrase', 'broad']): BestBid {
  let best: BestBid = { plan: { on: false, bidVnd: kw.cpcVnd, match: matches[0] }, incProfitVnd: 0, costVnd: 0 };
  const manual: SemContext = { ...ctx, paid: { ...ctx.paid, strategy: 'manual' } };
  matches.forEach((match) => {
    const kp: KeywordPlan = { on: true, bidVnd: 0, match };
    BID_GRID.forEach((m) => {
      const bid = Math.round(kw.cpcVnd * m);
      const r = finalize(manual, kw, kp, rawKeyword(manual, kw, kp, bid), 1, 0);
      if (r.incProfit > best.incProfitVnd) best = { plan: { on: true, bidVnd: bid, match }, incProfitVnd: r.incProfit, costVnd: r.costVnd };
    });
  });
  return best;
}

export function optimizeBids(ctx: SemContext): { keywords: Record<string, KeywordPlan>; costM: number } {
  const keywords: Record<string, KeywordPlan> = {};
  let cost = 0;
  ctx.ind.keywords.forEach((kw) => {
    const b = optimizeKeyword(ctx, kw);
    keywords[kw.id] = b.plan;
    cost += b.costVnd;
  });
  return { keywords, costM: cost / 1e6 };
}

// ---------------------------------------------------------------------------
// SEO trajectory (J-curve)
// ---------------------------------------------------------------------------

export interface TrajectoryPoint {
  month: number;
  orgClicks: number;
  orgClicksNoSeo: number;
  cumNetM: number;
  avgPos: number;
}

const ZERO_SEO = (ind: SeoIndustry): SeoPlan => ({
  contentM: Object.fromEntries(ind.clusters.map((c) => [c.id, 0])),
  linksM: 0,
  geo: 0,
});

/** Organic-only view: what the SEO plan earns versus doing no SEO, month by month (no ads, so no cannibalisation). */
export function seoTrajectory(ind: SeoIndustry, paid: PaidPlan, seo: SeoPlan, market: Market, months = 24): TrajectoryPoint[] {
  const noAds: PaidPlan = { ...paid, budgetM: 0, keywords: {} };
  const zero = ZERO_SEO(ind);
  let a = startAuthority(ind);
  let z = startAuthority(ind);
  let cum = 0;
  const pts: TrajectoryPoint[] = [];
  const geoCost = optimizationCostM({ adRelevance: 0, landing: 0, assets: false }, seo.geo, sizeMultOf(ind));
  for (let m = 1; m <= months; m += 1) {
    a = stepAuthority(ind, a, seo);
    z = stepAuthority(ind, z, zero);
    const withSeo = evaluate({ ind, paid: noAds, seo, auth: a, market });
    const noSeo = evaluate({ ind, paid: noAds, seo: zero, auth: z, market });
    cum += withSeo.grossProfitM - noSeo.grossProfitM - seoSpendM(seo) - geoCost;
    const nonBrand = withSeo.rows.filter((r) => r.kw.intent !== 'brand');
    pts.push({
      month: m,
      orgClicks: withSeo.orgClicks,
      orgClicksNoSeo: noSeo.orgClicks,
      cumNetM: cum,
      avgPos: nonBrand.reduce((s, r) => s + r.orgPos, 0) / Math.max(1, nonBrand.length),
    });
  }
  return pts;
}

// ---------------------------------------------------------------------------
// Defaults
// ---------------------------------------------------------------------------

export function defaultPaid(ind: SeoIndustry): PaidPlan {
  return {
    budgetM: ind.defaultBudgetM,
    strategy: 'manual',
    troasPct: 400,
    adRelevance: 6,
    landing: 6,
    assets: false,
    keywords: Object.fromEntries(
      ind.keywords.map((kw) => [kw.id, { on: true, bidVnd: kw.cpcVnd, match: 'phrase' as MatchType }]),
    ),
  };
}

export function defaultSeo(ind: SeoIndustry): SeoPlan {
  return {
    contentM: Object.fromEntries(ind.clusters.map((c) => [c.id, ind.defaultContentM])),
    linksM: 3,
    geo: 3,
  };
}

export const zeroPaid = (ind: SeoIndustry): PaidPlan => ({
  budgetM: 0,
  strategy: 'manual',
  troasPct: 400,
  adRelevance: 3,
  landing: 3,
  assets: false,
  keywords: Object.fromEntries(ind.keywords.map((kw) => [kw.id, { on: false, bidVnd: kw.cpcVnd, match: 'exact' as MatchType }])),
});

export const zeroSeo = ZERO_SEO;
