import { EVENT_MAP, eventsFor, type IndustryModel } from './presets';
import {
  QUARTER_DISCOUNT,
  buildMarket,
  evaluate,
  legacyPlan,
  makeEntrant,
  optimizePlan,
  optimizeWith,
  startState,
  targetConfigs,
  type Outcome,
  type Plan,
  type StpState,
} from './engine';

export const QUARTERS = 4;
export const QUARTER_LABELS = ['Quý 1', 'Quý 2', 'Quý 3', 'Quý 4'];
/** Value of the brand position after the campaign = this many quarters of the next quarter's profit. */
export const TERMINAL_QUARTERS = 2.5;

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

export interface CampaignSetup {
  events: string[];
}

export function buildCampaign(ind: IndustryModel, seed: number): CampaignSetup {
  const rand = mulberry32(seed);
  const pick = <T,>(opts: T[]) => opts[Math.floor(rand() * opts.length) % opts.length];
  const pool = eventsFor(ind.id)
    .map((e) => e.id)
    .filter((id) => id !== 'normal' && id !== 'peak');
  const events: string[] = [pick(['normal', 'normal', 'peak'])];
  // Industry-specific events (policy shocks) are always in the campaign.
  const special = eventsFor(ind.id).filter((e) => e.industries).map((e) => e.id);
  const want = [...special];
  while (want.length < QUARTERS - 1) {
    const e = pick(pool);
    if (!want.includes(e)) want.push(e);
  }
  while (want.length) events.push(want.splice(Math.floor(rand() * want.length) % want.length, 1)[0]);
  return { events: events.slice(0, QUARTERS) };
}

export interface Reaction {
  competitor: string;
  segment: string;
}

export interface QuarterResult {
  label: string;
  eventId: string;
  plan: Plan;
  outcome: Outcome;
  stateStart: StpState;
  reactions: Reaction[];
}

export interface CampaignResult {
  quarters: QuarterResult[];
  profitM: number;
  terminalM: number;
  valueM: number;
  finalState: StpState;
}

/** Competitors defend their home segment: if you out-sell them there with >15% share, they cut price 7% (floor −20%). */
function react(ind: IndustryModel, o: Outcome, state: StpState): { next: StpState; reactions: Reaction[] } {
  const mult = [...state.compPriceMult];
  const reactions: Reaction[] = [];
  ind.competitors.forEach((c, k) => {
    let home = 0;
    o.rows.forEach((r, i) => {
      if (r.brands[k + 1].share > o.rows[home].brands[k + 1].share) home = i;
    });
    const row = o.rows[home];
    if (row.share > 0.15 && row.share > row.brands[k + 1].share && mult[k] > 0.8) {
      mult[k] = Math.max(0.8, mult[k] * 0.93);
      reactions.push({ competitor: c.titleVi, segment: ind.segments[home].titleVi });
    }
  });
  return { next: { ...state, compPriceMult: mult }, reactions };
}

function runCampaign(ind: IndustryModel, setup: CampaignSetup, plans: Plan[], noiseSeed?: number): CampaignResult {
  const rand = noiseSeed !== undefined ? mulberry32(noiseSeed) : null;
  let state = startState(ind);
  const quarters: QuarterResult[] = [];
  let profit = 0;
  const count = Math.min(QUARTERS, plans.length);
  for (let q = 0; q < count; q += 1) {
    const plan = plans[q];
    const market = buildMarket(ind, setup.events, q, rand ? 0.92 + rand() * 0.16 : 1);
    if (setup.events[q] === 'entrant' && !state.entrant) state = { ...state, entrant: makeEntrant(ind, state.perceived, plan.priceVnd) };
    const stateStart = state;
    const outcome = evaluate({ ind, plan, state, market, steady: false });
    const r = react(ind, outcome, outcome.nextState);
    quarters.push({ label: QUARTER_LABELS[q], eventId: setup.events[q], plan, outcome, stateStart, reactions: r.reactions });
    profit += outcome.profitM / Math.pow(1 + QUARTER_DISCOUNT, q);
    state = r.next;
  }
  let terminalM = 0;
  if (count === QUARTERS) {
    const last = plans[QUARTERS - 1];
    const o = evaluate({ ind, plan: last, state, market: buildMarket(ind, setup.events, QUARTERS - 1, 1, false), steady: false });
    terminalM = (Math.max(0, o.profitM) * TERMINAL_QUARTERS) / Math.pow(1 + QUARTER_DISCOUNT, QUARTERS);
  }
  return { quarters, profitM: profit, terminalM, valueM: profit + terminalM, finalState: state };
}

export function simulateCampaign(ind: IndustryModel, setup: CampaignSetup, plans: Plan[], noiseSeed?: number): CampaignResult {
  return runCampaign(ind, setup, plans, noiseSeed);
}

export interface OraclePlan {
  plans: Plan[];
  result: CampaignResult;
}

/** Reference: knows every quarter's event, re-optimises each quarter against the value of the whole campaign. */
export function computeOracle(ind: IndustryModel, setup: CampaignSetup): OraclePlan {
  const steady = optimizePlan(ind, buildMarket(ind, ['normal'], 0)).plan;
  let plans: Plan[] = Array.from({ length: QUARTERS }, () => ({ ...steady }));
  const total = (ps: Plan[]) => runCampaign(ind, setup, ps).valueM;
  const configs = targetConfigs(ind.segments.length);
  for (let pass = 0; pass < 2; pass += 1) {
    for (let q = 0; q < QUARTERS; q += 1) {
      const withQ = (p: Plan) => plans.map((x, i) => (i === q ? p : x));
      let bestPlan = plans[q];
      let bestV = total(plans);
      for (const cfg of configs) {
        const cand = { ...plans[q], ...cfg };
        const v = total(withQ(cand));
        if (v > bestV) {
          bestV = v;
          bestPlan = cand;
        }
      }
      const res = optimizeWith(bestPlan, (p) => total(withQ(p)), ind, 3);
      plans = withQ(res.plan);
    }
  }
  return { plans, result: runCampaign(ind, setup, plans) };
}

/** Keep the legacy plan for four quarters. */
export function statusQuoValue(ind: IndustryModel, setup: CampaignSetup): number {
  const p = legacyPlan(ind);
  return runCampaign(ind, setup, Array.from({ length: QUARTERS }, () => p)).valueM;
}

export type CampaignGrade = 'S' | 'A' | 'B' | 'C';

/** Score = share of the reference plan's gain over the status quo that the student captured. */
export function gradeCampaign(studentM: number, oracleM: number, baseM: number): { grade: CampaignGrade; score: number } {
  const span = Math.max(oracleM - baseM, 0.05 * Math.abs(oracleM) + 10);
  const score = Math.max(0, Math.min(100, Math.round(((studentM - baseM) / span) * 100)));
  const grade: CampaignGrade = score >= 90 ? 'S' : score >= 75 ? 'A' : score >= 55 ? 'B' : 'C';
  return { grade, score };
}

export const eventTitle = (id: string) => (EVENT_MAP[id] ?? EVENT_MAP.normal).titleVi;
