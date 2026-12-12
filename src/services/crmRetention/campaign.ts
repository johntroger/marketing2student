import { AB_TRUE_LIFTS, AB_VARIANTS, EVENT_MAP, MONTHLY_DISCOUNT, type IndustryModel } from './presets';
import { customerEquityM, evaluate, optimizeWith, startState, zeroPlan, type CrmState, type Market, type MonthOutcome, type Plan } from './engine';
import { mulberry32, type TestSetup } from './abtest';

export const MONTHS = 6;
export const MONTH_LABELS = ['Tháng 1', 'Tháng 2', 'Tháng 3', 'Tháng 4', 'Tháng 5', 'Tháng 6'];
/** Months (0-based) in which a new message variant is A/B tested before the month is committed. */
export const AB_MONTHS = [1, 3];
/** Days of traffic the in-campaign A/B test may use. */
export const AB_MAX_DAYS = 28;
/** Click-through rate of the current message (variant A) in campaign tests. */
export const AB_BASE_RATE = 0.08;

export interface AbSpec {
  month: number;
  variantId: string;
  trueLift: number;
  seed: number;
}

export interface CampaignSetup {
  events: string[];
  ab: AbSpec[];
}

export interface MonthDecision {
  plan: Plan;
  /** Ship variant B after this month's A/B test (only in AB months). */
  ship: boolean;
}

export function buildCampaign(seed: number): CampaignSetup {
  const rand = mulberry32(seed);
  const pick = <T,>(opts: T[]) => opts[Math.floor(rand() * opts.length) % opts.length];
  const hard = ['tet', 'mega_sale', 'zns_price', 'competitor', 'spam_crackdown', 'email_deliverability', 'low_season'];
  const events: string[] = [pick(['normal', 'low_season'])];
  while (events.length < MONTHS) {
    const e = pick([...hard, 'normal']);
    if (e === 'normal' || !events.includes(e)) events.push(e);
  }
  const variants = [...AB_VARIANTS];
  const ab = AB_MONTHS.map((month) => {
    const idx = Math.floor(rand() * variants.length) % variants.length;
    const v = variants.splice(idx, 1)[0];
    return { month, variantId: v.id, trueLift: pick(AB_TRUE_LIFTS), seed: Math.floor(rand() * 1e9) };
  });
  return { events, ab };
}

export function abSetupFor(ind: IndustryModel, spec: AbSpec): TestSetup {
  return {
    seed: spec.seed,
    baseRate: AB_BASE_RATE,
    trueLift: spec.trueLift,
    dailyPerArm: Math.round(ind.customers * 0.03),
    days: AB_MAX_DAYS,
    novelty: spec.variantId === 'urgency',
    srmBug: false,
  };
}

export function monthMarket(setup: CampaignSetup, m: number, noise = 1): Market {
  return { event: EVENT_MAP[setup.events[m]] ?? EVENT_MAP.normal, demandNoise: noise };
}

export interface MonthResult {
  label: string;
  eventId: string;
  decision: MonthDecision;
  outcome: MonthOutcome;
  stateStart: CrmState;
  ab: AbSpec | null;
}

export interface CampaignResult {
  months: MonthResult[];
  profitM: number;
  equityEndM: number;
  valueM: number;
  finalState: CrmState;
}

type Policy = (m: number, state: CrmState) => MonthDecision;

function runCampaign(ind: IndustryModel, setup: CampaignSetup, policy: Policy, noiseSeed?: number, count = MONTHS): CampaignResult {
  const rand = noiseSeed !== undefined ? mulberry32(noiseSeed) : null;
  let state = startState(ind);
  const months: MonthResult[] = [];
  let profit = 0;
  for (let m = 0; m < count; m += 1) {
    const decision = policy(m, state);
    const outcome = evaluate({ ind, plan: decision.plan, state, market: monthMarket(setup, m, rand ? 0.9 + rand() * 0.2 : 1) });
    const ab = setup.ab.find((a) => a.month === m) ?? null;
    let next = outcome.nextState;
    if (ab && decision.ship) next = { ...next, variantLift: (1 + next.variantLift) * (1 + ab.trueLift) - 1 };
    months.push({ label: MONTH_LABELS[m], eventId: setup.events[m], decision, outcome, stateStart: state, ab });
    profit += outcome.profitM / Math.pow(1 + MONTHLY_DISCOUNT, m);
    state = next;
  }
  const equityEndM = customerEquityM(ind, state);
  return { months, profitM: profit, equityEndM, valueM: profit + equityEndM / Math.pow(1 + MONTHLY_DISCOUNT, count), finalState: state };
}

export function simulateCampaign(params: { ind: IndustryModel; setup: CampaignSetup; decisions: MonthDecision[]; noiseSeed?: number; noHoldout?: boolean }): CampaignResult {
  const { ind, setup, decisions, noiseSeed, noHoldout } = params;
  return runCampaign(
    ind,
    setup,
    (m) => (noHoldout ? { ...decisions[m], plan: { ...decisions[m].plan, holdoutPct: 0 } } : decisions[m]),
    noiseSeed,
    Math.min(MONTHS, decisions.length),
  );
}

export interface OraclePlan {
  decisions: MonthDecision[];
  result: CampaignResult;
}

/** Reference: knows every month's event and the true effect of each variant; re-optimises each month against the whole campaign. */
export function computeOracle(ind: IndustryModel, setup: CampaignSetup, start: Plan): OraclePlan {
  const ship = (m: number) => (setup.ab.find((a) => a.month === m)?.trueLift ?? 0) > 0;
  let decisions: MonthDecision[] = Array.from({ length: MONTHS }, (_, m) => ({ plan: { ...start, holdoutPct: 0 }, ship: ship(m) }));
  const total = (ds: MonthDecision[]) => runCampaign(ind, setup, (m) => ds[m]).valueM;
  for (let pass = 0; pass < 2; pass += 1) {
    for (let m = 0; m < MONTHS; m += 1) {
      const res = optimizeWith(
        decisions[m].plan,
        (p) => total(decisions.map((d, i) => (i === m ? { ...d, plan: p } : d))),
        1,
      );
      decisions = decisions.map((d, i) => (i === m ? { ...d, plan: res.plan } : d));
    }
  }
  return { decisions, result: runCampaign(ind, setup, (m) => decisions[m]) };
}

/** No CRM contact at all for six months. */
export function zeroValue(ind: IndustryModel, setup: CampaignSetup): number {
  return runCampaign(ind, setup, () => ({ plan: zeroPlan(), ship: false })).valueM;
}

export type CampaignGrade = 'S' | 'A' | 'B' | 'C';

/** Score = share of the reference plan's value over "send nothing" that the student captured. */
export function gradeCampaign(studentM: number, oracleM: number, zeroM: number): { grade: CampaignGrade; score: number } {
  const span = Math.max(oracleM - zeroM, 0.05 * Math.abs(oracleM) + 10);
  const score = Math.max(0, Math.min(100, Math.round(((studentM - zeroM) / span) * 100)));
  const grade: CampaignGrade = score >= 90 ? 'S' : score >= 75 ? 'A' : score >= 55 ? 'B' : 'C';
  return { grade, score };
}
