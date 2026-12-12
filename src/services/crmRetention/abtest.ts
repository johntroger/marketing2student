/** Frequentist and Bayesian tools for two-proportion A/B tests, plus a Monte Carlo study of peeking. */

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

function gaussian(rand: () => number): number {
  const u = Math.max(1e-12, rand());
  const v = rand();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
}

/** Standard normal CDF (Zelen & Severo / A&S 26.2.17, error < 7.5e-8). */
export function normCdf(x: number): number {
  const t = 1 / (1 + 0.2316419 * Math.abs(x));
  const d = 0.3989422804014327 * Math.exp((-x * x) / 2);
  const p = d * t * (0.31938153 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429))));
  return x >= 0 ? 1 - p : p;
}

/** Inverse standard normal CDF (Acklam). */
export function normInv(p: number): number {
  const a = [-39.69683028665376, 220.9460984245205, -275.9285104469687, 138.357751867269, -30.66479806614716, 2.506628277459239];
  const b = [-54.47609879822406, 161.5858368580409, -155.6989798598866, 66.80131188771972, -13.28068155288572];
  const c = [-0.007784894002430293, -0.3223964580411365, -2.400758277161838, -2.549732539343734, 4.374664141464968, 2.938163982698783];
  const d = [0.007784695709041462, 0.3224671290700398, 2.445134137142996, 3.754408661907416];
  const pl = 0.02425;
  const q = Math.min(1 - 1e-12, Math.max(1e-12, p));
  if (q < pl) {
    const r = Math.sqrt(-2 * Math.log(q));
    return (((((c[0] * r + c[1]) * r + c[2]) * r + c[3]) * r + c[4]) * r + c[5]) / ((((d[0] * r + d[1]) * r + d[2]) * r + d[3]) * r + 1);
  }
  if (q > 1 - pl) {
    const r = Math.sqrt(-2 * Math.log(1 - q));
    return -(((((c[0] * r + c[1]) * r + c[2]) * r + c[3]) * r + c[4]) * r + c[5]) / ((((d[0] * r + d[1]) * r + d[2]) * r + d[3]) * r + 1);
  }
  const r = q - 0.5;
  const s = r * r;
  return ((((((a[0] * s + a[1]) * s + a[2]) * s + a[3]) * s + a[4]) * s + a[5]) * r) / (((((b[0] * s + b[1]) * s + b[2]) * s + b[3]) * s + b[4]) * s + 1);
}

/** Visitors per arm for a two-sided two-proportion z-test. */
export function sampleSizePerArm(p1: number, relLift: number, alpha = 0.05, power = 0.8): number {
  const p2 = p1 * (1 + relLift);
  const delta = Math.abs(p2 - p1);
  if (delta <= 0) return Infinity;
  const za = normInv(1 - alpha / 2);
  const zb = normInv(power);
  return Math.ceil(((za + zb) ** 2 * (p1 * (1 - p1) + p2 * (1 - p2))) / delta ** 2);
}

export function powerAt(nPerArm: number, p1: number, relLift: number, alpha = 0.05): number {
  const p2 = p1 * (1 + relLift);
  const se = Math.sqrt((p1 * (1 - p1) + p2 * (1 - p2)) / Math.max(1, nPerArm));
  return normCdf(Math.abs(p2 - p1) / se - normInv(1 - alpha / 2));
}

export interface TestStats {
  nA: number;
  nB: number;
  convA: number;
  convB: number;
  pA: number;
  pB: number;
  relLift: number;
  z: number;
  pValue: number;
  ciLowRel: number;
  ciHighRel: number;
  probBBetter: number;
}

export function zTest(convA: number, nA: number, convB: number, nB: number, alpha = 0.05): TestStats {
  const pA = nA > 0 ? convA / nA : 0;
  const pB = nB > 0 ? convB / nB : 0;
  const pooled = (convA + convB) / Math.max(1, nA + nB);
  const sePooled = Math.sqrt(Math.max(1e-12, pooled * (1 - pooled) * (1 / Math.max(1, nA) + 1 / Math.max(1, nB))));
  const seUn = Math.sqrt(Math.max(1e-12, (pA * (1 - pA)) / Math.max(1, nA) + (pB * (1 - pB)) / Math.max(1, nB)));
  const diff = pB - pA;
  const z = diff / sePooled;
  const zc = normInv(1 - alpha / 2);
  return {
    nA,
    nB,
    convA,
    convB,
    pA,
    pB,
    relLift: pA > 0 ? diff / pA : 0,
    z,
    pValue: Math.min(1, 2 * (1 - normCdf(Math.abs(z)))),
    ciLowRel: pA > 0 ? (diff - zc * seUn) / pA : 0,
    ciHighRel: pA > 0 ? (diff + zc * seUn) / pA : 0,
    // Beta(1,1) priors, normal approximation of the posterior difference.
    probBBetter: normCdf(diff / seUn),
  };
}

/** Sample ratio mismatch: chi-square test of the observed split against 50/50. */
export function srmPValue(nA: number, nB: number): number {
  const n = nA + nB;
  if (n <= 0) return 1;
  const e = n / 2;
  const chi2 = ((nA - e) ** 2 + (nB - e) ** 2) / e;
  return 2 * (1 - normCdf(Math.sqrt(chi2)));
}

const WEEKDAY_TRAFFIC = [1, 0.95, 0.95, 1, 1.1, 1.25, 1.2];
const WEEKDAY_CVR = [1, 0.97, 0.97, 1, 1.03, 1.1, 1.08];

export interface DayStat extends TestStats {
  day: number;
  srmP: number;
}

export interface TestSetup {
  seed: number;
  baseRate: number;
  trueLift: number;
  dailyPerArm: number;
  days: number;
  /** B looks better at first only because it is new; the extra effect fades within ~2 weeks. */
  novelty: boolean;
  /** A tracking bug drops 6% of B's visitors. */
  srmBug: boolean;
}

export function simulateTest(t: TestSetup): DayStat[] {
  const rand = mulberry32(t.seed);
  let nA = 0;
  let nB = 0;
  let cA = 0;
  let cB = 0;
  const out: DayStat[] = [];
  for (let day = 1; day <= t.days; day += 1) {
    const w = (day - 1) % 7;
    const trafficNoise = 1 + 0.06 * gaussian(rand);
    const dA = Math.max(1, Math.round(t.dailyPerArm * WEEKDAY_TRAFFIC[w] * trafficNoise));
    const dB = Math.max(1, Math.round(dA * (t.srmBug ? 0.94 : 1) * (1 + 0.004 * gaussian(rand))));
    const pa = Math.min(0.95, t.baseRate * WEEKDAY_CVR[w]);
    const nov = t.novelty ? 0.18 * Math.exp(-(day - 1) / 4) : 0;
    const pb = Math.min(0.95, pa * (1 + t.trueLift + nov));
    const draw = (n: number, p: number) => Math.max(0, Math.round(n * p + Math.sqrt(n * p * (1 - p)) * gaussian(rand)));
    nA += dA;
    nB += dB;
    cA += draw(dA, pa);
    cB += draw(dB, pb);
    out.push({ day, srmP: srmPValue(nA, nB), ...zTest(cA, nA, cB, nB) });
  }
  return out;
}

export interface PeekingStudy {
  sims: number;
  fixedDay: number;
  boundaryC: number;
  fprPeek: number;
  fprFixed: number;
  fprSeq: number;
  powerPeek: number;
  powerFixed: number;
  powerSeq: number;
  avgStopPeek: number;
  avgStopSeq: number;
  /** Share of A/A tests that showed p < 0.05 at least once by each day. */
  peekCurve: number[];
}

/**
 * Runs A/A tests (no real difference) and A/B tests (true lift) with daily looks and compares three
 * decision rules: stop at the first p < 0.05, test once at the planned day, and an O'Brien–Fleming
 * style boundary |z_k| ≥ c·√(K/k) whose c is calibrated on the A/A runs so the false-positive rate is 5%.
 */
export function runPeekingStudy(params: { baseRate: number; dailyPerArm: number; days: number; fixedDay: number; lift: number; sims?: number; seed?: number }): PeekingStudy {
  const sims = params.sims ?? 400;
  const K = params.days;
  const fixedDay = Math.min(K, Math.max(1, params.fixedDay));
  const rand = mulberry32(params.seed ?? 20261212);
  const zc = 1.959964;

  const path = (lift: number): number[] => {
    let nA = 0;
    let cA = 0;
    let cB = 0;
    const zs: number[] = [];
    const p = params.baseRate;
    const pb = Math.min(0.95, p * (1 + lift));
    for (let k = 0; k < K; k += 1) {
      const n = params.dailyPerArm;
      nA += n;
      cA += n * p + Math.sqrt(n * p * (1 - p)) * gaussian(rand);
      cB += n * pb + Math.sqrt(n * pb * (1 - pb)) * gaussian(rand);
      const pooled = (cA + cB) / (2 * nA);
      const se = Math.sqrt(Math.max(1e-12, pooled * (1 - pooled) * (2 / nA)));
      zs.push((cB - cA) / nA / se);
    }
    return zs;
  };

  const nullPaths = Array.from({ length: sims }, () => path(0));
  const altPaths = Array.from({ length: sims }, () => path(params.lift));

  const stat = nullPaths.map((zs) => Math.max(...zs.map((z, k) => Math.abs(z) * Math.sqrt((k + 1) / K)))).sort((a, b) => a - b);
  const boundaryC = stat[Math.min(stat.length - 1, Math.floor(0.95 * stat.length))];

  const firstCross = (zs: number[], rule: 'peek' | 'seq'): number => {
    for (let k = 0; k < zs.length; k += 1) {
      const thr = rule === 'peek' ? zc : boundaryC * Math.sqrt(K / (k + 1));
      if (Math.abs(zs[k]) >= thr) return k + 1;
    }
    return 0;
  };

  const rate = (paths: number[][], rule: 'peek' | 'seq' | 'fixed') =>
    paths.filter((zs) => (rule === 'fixed' ? Math.abs(zs[fixedDay - 1]) >= zc : firstCross(zs, rule) > 0)).length / paths.length;
  const avgStop = (paths: number[][], rule: 'peek' | 'seq') =>
    paths.reduce((a, zs) => a + (firstCross(zs, rule) || K), 0) / paths.length;

  const peekCurve: number[] = [];
  for (let d = 1; d <= K; d += 1) {
    peekCurve.push(nullPaths.filter((zs) => zs.slice(0, d).some((z) => Math.abs(z) >= zc)).length / sims);
  }

  return {
    sims,
    fixedDay,
    boundaryC,
    fprPeek: rate(nullPaths, 'peek'),
    fprFixed: rate(nullPaths, 'fixed'),
    fprSeq: rate(nullPaths, 'seq'),
    powerPeek: rate(altPaths, 'peek'),
    powerFixed: rate(altPaths, 'fixed'),
    powerSeq: rate(altPaths, 'seq'),
    avgStopPeek: avgStop(altPaths, 'peek'),
    avgStopSeq: avgStop(altPaths, 'seq'),
    peekCurve,
  };
}
