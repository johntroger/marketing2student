import { EVENT_MAP, SHOCK_MAP, type CategorySpec, type PlatformId } from './presets';
import { bestStock, evaluate, optimizePlan, startState, zeroPlan, type Outcome, type Plan, type ShopState } from './engine';

export const WAVES = 4;
export const WAVE_EVENTS = ['d99', 'd1010', 'd1111', 'd1212'];
export const WAVE_LABELS = ['Đợt 9.9', 'Đợt 10.10', 'Đợt 11.11', 'Đợt 12.12'];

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

/** One shock per wave: the first wave draws a mild one, later waves any. */
export function buildShocks(seed: number): string[] {
  const rand = mulberry32(seed);
  const pick = (opts: string[]) => opts[Math.floor(rand() * opts.length) % opts.length];
  const hard = ['fee_hike', 'price_war', 'kol_scandal', 'live_boost', 'logistics', 'ads_cheap'];
  return [pick(['none', 'ads_cheap', 'live_boost']), pick(hard), pick(hard), pick(['logistics', 'price_war', 'fee_hike', 'none'])];
}

export interface WaveResult {
  label: string;
  eventId: string;
  shockId: string;
  plan: Plan;
  outcome: Outcome;
  stateStart: ShopState;
}

export interface CampaignResult {
  waves: WaveResult[];
  totalM: number;
  gmvM: number;
  finalState: ShopState;
}

type Policy = (w: number, state: ShopState) => Plan;

function runCampaign(cat: CategorySpec, shocks: string[], policy: Policy, noiseSeed?: number, waveCount = WAVES): CampaignResult {
  const rand = noiseSeed !== undefined ? mulberry32(noiseSeed) : null;
  let state = startState();
  const waves: WaveResult[] = [];
  for (let w = 0; w < waveCount; w += 1) {
    const plan = policy(w, state);
    const outcome = evaluate({
      cat,
      plan,
      state,
      market: { event: EVENT_MAP[WAVE_EVENTS[w]], shock: SHOCK_MAP[shocks[w]] ?? SHOCK_MAP.none, demandNoise: rand ? 0.85 + rand() * 0.3 : 1 },
      leftover: w === WAVES - 1 ? 'clearance' : 'carry',
    });
    waves.push({ label: WAVE_LABELS[w], eventId: WAVE_EVENTS[w], shockId: shocks[w], plan, outcome, stateStart: state });
    state = outcome.nextState;
  }
  return {
    waves,
    totalM: waves.reduce((s, w) => s + w.outcome.profitM, 0),
    gmvM: waves.reduce((s, w) => s + w.outcome.gmvM, 0),
    finalState: state,
  };
}

export function simulateCampaign(params: { cat: CategorySpec; shocks: string[]; decisions: Plan[]; noiseSeed?: number }): CampaignResult {
  return runCampaign(params.cat, params.shocks, (w) => params.decisions[w], params.noiseSeed, Math.min(WAVES, params.decisions.length));
}

/** Market of wave w for previews in the UI. */
export function waveMarket(shocks: string[], w: number) {
  return { event: EVENT_MAP[WAVE_EVENTS[w]], shock: SHOCK_MAP[shocks[w]] ?? SHOCK_MAP.none, demandNoise: 1 };
}

export interface OraclePlan {
  decisions: Plan[];
  result: CampaignResult;
}

/** Reference: re-optimises every lever (both platforms) at the start of each wave, knowing that wave's event. */
export function computeOracle(cat: CategorySpec, shocks: string[], start: Plan): OraclePlan {
  const decisions: Plan[] = [];
  const result = runCampaign(cat, shocks, (w, state) => {
    const { plan } = optimizePlan(
      { cat, plan: decisions[w - 1] ?? start, state, market: waveMarket(shocks, w), leftover: w === WAVES - 1 ? 'clearance' : 'carry' },
      { platforms: ['shopee', 'tiktok'] },
    );
    decisions.push(plan);
    return plan;
  });
  // Refine each wave against the whole-campaign objective (stock carry, rating and followers matter later).
  let best = { decisions: [...decisions], totalM: result.totalM };
  const total = (ds: Plan[]) => runCampaign(cat, shocks, (w) => ds[w]).totalM;
  const grid: ((p: Plan) => Plan[])[] = [
    (p) => [0, 5, 10, 15, 20, 25, 30, 35, 40].map((flashPct) => ({ ...p, flashPct })),
    (p) => [0, 5, 10, 15, 20, 25].map((voucherPct) => ({ ...p, voucherPct })),
    (p) => [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((opsLevel) => ({ ...p, opsLevel })),
    (p) => [0.5, 0.7, 0.85, 1.15, 1.3, 1.6].map((m) => ({ ...p, stockUnits: Math.round((p.stockUnits * m) / 10) * 10 })),
    (p) => [0.5, 0.75, 1.25, 1.5].map((m) => ({ ...p, adsM: Math.round(p.adsM * m) })),
    (p) => (['none', 'inhouse', 'koc', 'kol'] as const).map((liveMode) => ({ ...p, liveMode })),
  ];
  for (let pass = 0; pass < 2; pass += 1) {
    for (let w = 0; w < WAVES; w += 1) {
      grid.forEach((g) => {
        g(best.decisions[w]).forEach((cand) => {
          const ds = best.decisions.map((d, i) => (i === w ? cand : d));
          const v = total(ds);
          if (v > best.totalM + 1e-6) best = { decisions: ds, totalM: v };
        });
      });
    }
  }
  return { decisions: best.decisions, result: runCampaign(cat, shocks, (w) => best.decisions[w]) };
}

/** "Do nothing special" on the better platform: list price, no paid traffic, stock sized for organic demand. */
export function zeroPlanValue(cat: CategorySpec, shocks: string[]): number {
  return Math.max(
    ...(['shopee', 'tiktok'] as PlatformId[]).map(
      (pf) =>
        runCampaign(cat, shocks, (w, state) => {
          const plan = zeroPlan(cat, pf);
          const units = bestStock({ cat, plan, state, market: waveMarket(shocks, w), leftover: w === WAVES - 1 ? 'clearance' : 'carry' }).units;
          return { ...plan, stockUnits: units };
        }).totalM,
    ),
  );
}

export type CampaignGrade = 'S' | 'A' | 'B' | 'C';

/** Score = share of the reference plan's gain over "do nothing special" that the student captured. */
export function gradeCampaign(studentM: number, oracleM: number, zeroM: number): { grade: CampaignGrade; score: number } {
  const span = Math.max(oracleM - zeroM, 0.05 * Math.abs(oracleM) + 10);
  const score = Math.max(0, Math.min(100, Math.round(((studentM - zeroM) / span) * 100)));
  const grade: CampaignGrade = score >= 90 ? 'S' : score >= 75 ? 'A' : score >= 55 ? 'B' : 'C';
  return { grade, score };
}
