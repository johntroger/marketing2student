import { EVENT_MAP, type IndustryModel } from './presets';
import {
  MONTH_DISCOUNT,
  buildMarket,
  clonePlan,
  evaluate,
  legacyPlan,
  mulberry32,
  optimizePlan,
  optimizeWith,
  rivalPaid,
  startState,
  type Outcome,
  type Plan,
  type PriceState,
} from './engine';

export const MONTHS = 6;
export const MONTH_LABELS = ['Tháng 1', 'Tháng 2', 'Tháng 3', 'Tháng 4', 'Tháng 5', 'Tháng 6'];
/** Value of the price position after the campaign = this many months of the next month's profit. */
export const TERMINAL_MONTHS = 3;

export interface CampaignSetup {
  events: string[];
}

export function buildCampaign(seed: number): CampaignSetup {
  const rand = mulberry32(seed);
  const pool = ['peak', 'megasale', 'cost', 'rivalcut', 'vat', 'slump'];
  // Cost inflation and the rival's price cut are always in: they are the core pricing tests.
  const pick: string[] = ['cost', 'rivalcut'];
  while (pick.length < 4) {
    const e = pool[Math.floor(rand() * pool.length) % pool.length];
    if (!pick.includes(e)) pick.push(e);
  }
  const rest: string[] = [];
  while (pick.length) rest.push(pick.splice(Math.floor(rand() * pick.length) % pick.length, 1)[0]);
  // Month 1 is calm so students can restructure; one calm month later in the run.
  const events = ['normal', ...rest];
  events.splice(2 + Math.floor(rand() * 3), 0, 'normal');
  return { events: events.slice(0, MONTHS) };
}

export interface Reaction {
  kind: 'cut' | 'restore';
  textVi: string;
}

export interface MonthResult {
  label: string;
  eventId: string;
  plan: Plan;
  outcome: Outcome;
  stateStart: PriceState;
  reaction: Reaction | null;
}

export interface CampaignResult {
  months: MonthResult[];
  profitM: number;
  terminalM: number;
  valueM: number;
  finalState: PriceState;
}

/**
 * Tit-for-tat rival: if your middle tier undercuts its price by more than 7% while you sell
 * more than it does, it cuts 7% next month (floor −25%). When you price at or above it, it
 * moves 4% back toward its normal price.
 */
export function react(ind: IndustryModel, o: Outcome, state: PriceState, listMult: number): { next: PriceState; reaction: Reaction | null } {
  const mid = o.options[1].paid;
  const rp = ind.rival.price * state.rivalMult;
  let mult = state.rivalMult;
  let reaction: Reaction | null = null;
  if (mid < rp * 0.93 && o.totalUnits > o.rivalUnits && mult > 0.75 * listMult) {
    mult = Math.max(0.75 * listMult, mult * 0.93);
    reaction = { kind: 'cut', textVi: `${ind.rival.titleVi} giảm giá 7% để đáp trả gói ${ind.tiers[1].titleVi} rẻ hơn họ.` };
  } else if (mid >= rp * 0.98 && mult < listMult) {
    mult = Math.min(listMult, mult * 1.04);
    reaction = { kind: 'restore', textVi: `${ind.rival.titleVi} thấy bạn không đánh giá nên nâng giá trở lại 4%.` };
  }
  return { next: { ...state, rivalMult: mult }, reaction };
}

function runCampaign(ind: IndustryModel, setup: CampaignSetup, plans: Plan[], noiseSeed?: number): CampaignResult {
  const rand = noiseSeed !== undefined ? mulberry32(noiseSeed) : null;
  let state = startState(ind);
  let listMult = 1;
  const months: MonthResult[] = [];
  let profit = 0;
  const count = Math.min(MONTHS, plans.length);
  for (let m = 0; m < count; m += 1) {
    const ev = EVENT_MAP[setup.events[m]];
    if (ev?.rivalCut) {
      listMult *= ev.rivalCut;
      state = { ...state, rivalMult: state.rivalMult * ev.rivalCut };
    }
    const market = buildMarket(setup.events, m);
    if (rand) market.demandMult *= 0.94 + rand() * 0.12;
    const stateStart = state;
    const outcome = evaluate({ ind, plan: plans[m], state, market, steady: false });
    const r = react(ind, outcome, outcome.nextState, listMult);
    months.push({ label: MONTH_LABELS[m], eventId: setup.events[m], plan: plans[m], outcome, stateStart, reaction: r.reaction });
    profit += outcome.profitM / Math.pow(1 + MONTH_DISCOUNT, m);
    state = r.next;
  }
  let terminalM = 0;
  if (count === MONTHS) {
    const market = buildMarket(setup.events, MONTHS - 1);
    const calm = { ...market, current: EVENT_MAP.normal, demandMult: 1, betaMult: 1, rivalPromo: 0 };
    const o = evaluate({ ind, plan: plans[MONTHS - 1], state, market: calm, steady: false });
    terminalM = (Math.max(0, o.profitM) * TERMINAL_MONTHS) / Math.pow(1 + MONTH_DISCOUNT, MONTHS);
  }
  return { months, profitM: profit, terminalM, valueM: profit + terminalM, finalState: state };
}

export function simulateCampaign(ind: IndustryModel, setup: CampaignSetup, plans: Plan[], noiseSeed?: number): CampaignResult {
  return runCampaign(ind, setup, plans, noiseSeed);
}

/** State and market a student faces at the start of month `index`, given committed plans. */
export function monthContext(ind: IndustryModel, setup: CampaignSetup, plans: Plan[]) {
  const done = runCampaign(ind, setup, plans);
  let state = plans.length > 0 ? done.finalState : startState(ind);
  const m = plans.length;
  const ev = EVENT_MAP[setup.events[m]];
  if (ev?.rivalCut) state = { ...state, rivalMult: state.rivalMult * ev.rivalCut };
  return { state, market: buildMarket(setup.events, m), history: done };
}

export interface OraclePlan {
  plans: Plan[];
  result: CampaignResult;
}

/** Reference: knows every month's event and re-optimises each month on the value of the whole campaign. */
export function computeOracle(ind: IndustryModel, setup: CampaignSetup): OraclePlan {
  const steady = optimizePlan(ind, buildMarket(['normal'], 0)).plan;
  let plans: Plan[] = Array.from({ length: MONTHS }, () => clonePlan(steady));
  const total = (ps: Plan[]) => runCampaign(ind, setup, ps).valueM;
  for (let pass = 0; pass < 2; pass += 1) {
    for (let m = 0; m < MONTHS; m += 1) {
      const withM = (p: Plan) => plans.map((x, i) => (i === m ? p : x));
      const res = optimizeWith(plans[m], (p) => total(withM(p)), ind, 6);
      plans = withM(res.plan);
    }
  }
  return { plans, result: runCampaign(ind, setup, plans) };
}

/** Keep the legacy price list and its constant promotion for six months. */
export function statusQuoValue(ind: IndustryModel, setup: CampaignSetup): number {
  const p = legacyPlan(ind);
  return runCampaign(ind, setup, Array.from({ length: MONTHS }, () => p)).valueM;
}

export type CampaignGrade = 'S' | 'A' | 'B' | 'C';

/** Score = share of the reference plan's gain over the status quo that the student captured. */
export function gradeCampaign(studentM: number, oracleM: number, baseM: number): { grade: CampaignGrade; score: number } {
  const span = Math.max(oracleM - baseM, 0.05 * Math.abs(oracleM) + 10);
  const score = Math.max(0, Math.min(100, Math.round(((studentM - baseM) / span) * 100)));
  const grade: CampaignGrade = score >= 90 ? 'S' : score >= 75 ? 'A' : score >= 55 ? 'B' : 'C';
  return { grade, score };
}

export { rivalPaid };
