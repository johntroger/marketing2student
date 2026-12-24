import { EVENT_MAP, type SeoIndustry } from './presets';
import {
  applyCoreUpdate,
  defaultSeo,
  evaluate,
  optimizeBids,
  startAuthority,
  stepAuthority,
  zeroPaid,
  zeroSeo,
  type Authority,
  type Market,
  type Outcome,
  type PaidPlan,
  type SeoPlan,
} from './engine';

export const QUARTERS = 4;
export const MONTHS_PER_QUARTER = 3;
export const TAIL_MONTHS = 6;
export const QUARTER_LABELS = ['Quý 1', 'Quý 2', 'Quý 3', 'Quý 4'];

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

/** Q1 and Q3 draw a competitive shock, Q2 a search-engine shock, Q4 is always the year-end peak. */
export function buildCalendar(seed: number): string[] {
  const rand = mulberry32(seed);
  const pick = (opts: string[]) => opts[Math.floor(rand() * opts.length) % opts.length];
  return [pick(['normal', 'brand_attack']), pick(['core_update', 'aio_expand']), pick(['cpc_war', 'brand_attack', 'aio_expand']), 'peak'];
}

export interface QuarterDecision {
  paid: PaidPlan;
  seo: SeoPlan;
}

export interface QuarterResult {
  label: string;
  eventId: string;
  months: Outcome[];
  profitM: number;
  adSpendM: number;
  seoCostM: number;
  optCostM: number;
  paidClicks: number;
  orgClicks: number;
  conversions: number;
  authStart: Authority;
  authEnd: Authority;
  rivalMult: Record<string, number>;
  /** Quyết định đã dùng trong quý (thiếu ở kết quả lưu trước khi có báo cáo phân tích). */
  decision?: QuarterDecision;
}

export interface CampaignResult {
  quarters: QuarterResult[];
  tailProfitM: number;
  totalM: number;
  finalAuth: Authority;
  /** Rival bid reactions going into the next quarter. */
  nextRivalMult: Record<string, number>;
}

type Policy = (q: number, auth: Authority, market: Market) => QuarterDecision;

function runCampaign(
  ind: SeoIndustry,
  calendar: string[],
  policy: Policy,
  noiseSeed?: number,
  quarterCount = QUARTERS,
): CampaignResult {
  const rand = noiseSeed !== undefined ? mulberry32(noiseSeed) : null;
  let auth = startAuthority(ind);
  let rivalMult: Record<string, number> = {};
  const quarters: QuarterResult[] = [];
  let lastPaid: PaidPlan = zeroPaid(ind);
  for (let q = 0; q < quarterCount; q += 1) {
    const event = EVENT_MAP[calendar[q]] ?? EVENT_MAP.normal;
    const market: Market = {
      event,
      rivalMult,
      volNoise: rand ? 1 + (rand() - 0.5) * 0.16 : 1,
      cvrNoise: rand ? 1 + (rand() - 0.5) * 0.2 : 1,
    };
    const decision = policy(q, auth, market);
    lastPaid = decision.paid;
    const authStart = auth;
    if (event.coreUpdate) auth = applyCoreUpdate(auth, decision.seo.geo);
    const months: Outcome[] = [];
    for (let m = 0; m < MONTHS_PER_QUARTER; m += 1) {
      auth = stepAuthority(ind, auth, decision.seo);
      months.push(evaluate({ ind, paid: decision.paid, seo: decision.seo, auth, market }));
    }
    const sum = (f: (o: Outcome) => number) => months.reduce((s, o) => s + f(o), 0);
    quarters.push({
      label: QUARTER_LABELS[q],
      eventId: event.id,
      months,
      profitM: sum((o) => o.profitM),
      adSpendM: sum((o) => o.adSpendM),
      seoCostM: sum((o) => o.seoCostM),
      optCostM: sum((o) => o.optCostM),
      paidClicks: sum((o) => o.paidClicks),
      orgClicks: sum((o) => o.orgClicks),
      conversions: sum((o) => o.conversions),
      authStart,
      authEnd: auth,
      rivalMult,
      decision,
    });
    // Rivals react to how aggressively you held the top spot.
    const last = months[months.length - 1];
    const next: Record<string, number> = { ...rivalMult };
    last.rows.forEach((r) => {
      if (r.kw.intent === 'brand') return;
      const cur = next[r.id] ?? 1;
      const dominant = r.impShare > 0.5 && r.absTop / Math.max(0.01, r.impShare) > 0.6;
      next[r.id] = Math.min(1.6, Math.max(0.8, dominant ? cur * 1.12 : r.impShare < 0.1 ? cur * 0.95 : cur));
    });
    rivalMult = next;
  }
  // Tail: no more spending; the authority you built keeps earning (and slowly decays).
  let tail = 0;
  const idle: PaidPlan = { ...lastPaid, budgetM: 0, keywords: {} };
  const z = zeroSeo(ind);
  const tailMarket: Market = { event: EVENT_MAP.normal, rivalMult: {}, volNoise: 1, cvrNoise: 1 };
  let a = auth;
  for (let m = 0; m < TAIL_MONTHS; m += 1) {
    a = stepAuthority(ind, a, z);
    tail += evaluate({ ind, paid: idle, seo: z, auth: a, market: tailMarket }).grossProfitM;
  }
  const totalM = quarters.reduce((s, q) => s + q.profitM, 0) + tail;
  return { quarters, tailProfitM: tail, totalM, finalAuth: auth, nextRivalMult: rivalMult };
}

export function simulateCampaign(params: {
  ind: SeoIndustry;
  calendar: string[];
  decisions: QuarterDecision[];
  noiseSeed?: number;
}): CampaignResult {
  return runCampaign(
    params.ind,
    params.calendar,
    (q) => params.decisions[q],
    params.noiseSeed,
    Math.min(QUARTERS, params.decisions.length),
  );
}

export interface OraclePlan {
  decisions: QuarterDecision[];
  result: CampaignResult;
}

/**
 * Reference plan: picks ad quality levers, one constant SEO plan from a grid, and re-optimises bids at the start
 * of every quarter knowing the event. It is a strong benchmark, not the global optimum, so a student can beat it.
 */
export function computeOracle(ind: SeoIndustry, calendar: string[]): OraclePlan {
  const z = zeroPaid(ind);
  const midAuth = (() => {
    let a = startAuthority(ind);
    for (let m = 0; m < 6; m += 1) a = stepAuthority(ind, a, defaultSeo(ind));
    return a;
  })();
  const normal: Market = { event: EVENT_MAP.normal, rivalMult: {}, volNoise: 1, cvrNoise: 1 };
  let bestLevers = { adRelevance: 6, landing: 6, assets: false };
  let bestLeverProfit = -Infinity;
  [5, 7, 9].forEach((adRelevance) =>
    [5, 7, 9].forEach((landing) =>
      [false, true].forEach((assets) => {
        const paid: PaidPlan = { ...z, adRelevance, landing, assets, budgetM: 1e6 };
        const seo = defaultSeo(ind);
        const ctx = { ind, paid, seo, auth: midAuth, market: normal };
        const { keywords } = optimizeBids(ctx);
        const p = evaluate({ ...ctx, paid: { ...paid, keywords } }).profitM;
        if (p > bestLeverProfit) {
          bestLeverProfit = p;
          bestLevers = { adRelevance, landing, assets };
        }
      }),
    ),
  );

  let best: OraclePlan | null = null;
  [0, 3, 6, 10, 15].forEach((content) =>
    [0, 3, 6, 10].forEach((linksM) =>
      [0, 3, 6, 9].forEach((geo) => {
        const seo: SeoPlan = { contentM: Object.fromEntries(ind.clusters.map((c) => [c.id, content])), linksM, geo };
        const decisions: QuarterDecision[] = [];
        const result = runCampaign(ind, calendar, (_q, auth, market) => {
          const base: PaidPlan = { ...z, ...bestLevers, budgetM: 1e6 };
          const opt = optimizeBids({ ind, paid: base, seo, auth, market });
          const d = { paid: { ...base, keywords: opt.keywords, budgetM: Math.ceil(opt.costM * 1.15 + 1) }, seo };
          decisions.push(d);
          return d;
        });
        if (!best || result.totalM > best.result.totalM) best = { decisions, result };
      }),
    ),
  );
  return best as unknown as OraclePlan;
}

export function zeroPlanValue(ind: SeoIndustry, calendar: string[]): number {
  const d: QuarterDecision = { paid: zeroPaid(ind), seo: zeroSeo(ind) };
  return runCampaign(ind, calendar, () => d).totalM;
}

export type CampaignGrade = 'S' | 'A' | 'B' | 'C';

/** Score = share of the reference plan's value over doing nothing that the student captured. */
export function gradeCampaign(studentM: number, oracleM: number, zeroM: number): { grade: CampaignGrade; score: number } {
  const span = oracleM - zeroM;
  const ratio = span > 0 ? (studentM - zeroM) / span : 1;
  const score = Math.max(0, Math.min(100, Math.round(ratio * 100)));
  const grade: CampaignGrade = score >= 90 ? 'S' : score >= 75 ? 'A' : score >= 55 ? 'B' : 'C';
  return { grade, score };
}
