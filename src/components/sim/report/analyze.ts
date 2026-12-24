import { applyCampaignRules, type CampaignFlags } from '../../../services/simEconomyService';
import type { CampaignInput, Knob } from './types';

/**
 * Chia khoảng cách tới kế hoạch tham chiếu cho từng nhóm quyết định bằng giá trị Shapley chính xác:
 * trung bình phần giá trị tăng thêm khi sửa một nhóm, xét mọi thứ tự sửa. Tổng luôn bằng đúng khoảng cách,
 * nên không phụ thuộc việc sửa nhóm nào trước (các quyết định trong mô hình ảnh hưởng lẫn nhau).
 */
export function shapley(n: number, value: (mask: number) => number): { phi: number[]; v: number[] } {
  const v = Array.from({ length: 1 << n }, (_, mask) => value(mask));
  const fact = [1];
  for (let i = 1; i <= n; i += 1) fact.push(fact[i - 1] * i);
  const size = (m: number) => {
    let c = 0;
    for (let x = m; x; x >>= 1) c += x & 1;
    return c;
  };
  const phi = Array.from({ length: n }, (_, i) => {
    let sum = 0;
    for (let mask = 0; mask < v.length; mask += 1) {
      if (mask & (1 << i)) continue;
      const s = size(mask);
      sum += ((fact[s] * fact[n - s - 1]) / fact[n]) * (v[mask | (1 << i)] - v[mask]);
    }
    return sum;
  });
  return { phi, v };
}

export interface CostlyDecision {
  period: number;
  lever: number;
  gainM: number;
  mine: string;
  ref: string;
}

export interface CampaignAnalysis {
  mineM: number;
  refM: number;
  gapM: number;
  spanM: number;
  /** Phần khoảng cách do từng nhóm quyết định (dương = bỏ lỡ, âm = làm tốt hơn tham chiếu). */
  phi: number[];
  /** cells[kỳ][nhóm]: giá trị cả chiến dịch thay đổi nếu chỉ sửa đúng một ô; null = hai bên chọn như nhau hoặc khác mà không ảnh hưởng. */
  cells: (number | null)[][];
  /** Sửa cả một kỳ theo tham chiếu, giữ nguyên các kỳ khác. */
  periodGain: number[];
  costly: CostlyDecision[];
  strong: CostlyDecision[];
  luck: { diffM: number; p10: number; p50: number; p90: number; percentile: number };
  /** Ít nhóm quyết định nhất cần sửa để lên hạng kế tiếp; null nếu đã hạng S. */
  next: { grade: string; levers: number[]; score: number; blockedByOptimizer: boolean } | null;
}

const NEXT_GRADE: Record<string, { grade: string; min: number }> = {
  C: { grade: 'B', min: 55 },
  B: { grade: 'A', min: 75 },
  A: { grade: 'S', min: 90 },
};
const NOISE_RUNS = 200;

export function analyzeCampaign<D>(c: CampaignInput<D>, flags: CampaignFlags): CampaignAnalysis {
  const n = c.levers.length;
  const swapped = (mask: number) =>
    c.mine.map((d, p) => c.levers.reduce((acc, lever, i) => (mask & (1 << i) ? lever.swap(acc, c.ref[p]) : acc), d));
  const { phi, v } = shapley(n, (mask) => c.simulate(swapped(mask)));
  const mineM = v[0];
  const refM = v[v.length - 1];

  const withPeriod = (p: number, d: D) => c.mine.map((x, i) => (i === p ? d : x));
  const cells = c.mine.map((d, p) =>
    c.levers.map((lever) => {
      const fixed = lever.swap(d, c.ref[p]);
      if (JSON.stringify(fixed) === JSON.stringify(d)) return null;
      const gain = c.simulate(withPeriod(p, fixed)) - mineM;
      return Math.abs(gain) < 1e-9 ? null : gain;
    }),
  );
  const periodGain = c.mine.map((_, p) => c.simulate(withPeriod(p, c.ref[p])) - mineM);

  const spanM = Math.max(1e-6, refM - c.baseM);
  const minor = spanM * 0.005;
  const flat = cells.flatMap((row, period) =>
    row.flatMap((gainM, lever) => {
      if (gainM === null) return [];
      const { compare, describe } = c.levers[lever];
      const [mine, ref] = compare ? compare(c.mine[period], c.ref[period]) : [describe(c.mine[period]), describe(c.ref[period])];
      return [{ period, lever, gainM, mine, ref }];
    }),
  );
  const costly = flat.filter((x) => x.gainM > minor).sort((a, b) => b.gainM - a.gainM).slice(0, 5);
  const strong = flat.filter((x) => x.gainM < -minor).sort((a, b) => a.gainM - b.gainM).slice(0, 3);

  const draws = Array.from({ length: NOISE_RUNS }, (_, i) => c.simulateNoisy(7919 * (i + 1))).sort((a, b) => a - b);
  const q = (x: number) => draws[Math.round(x * (NOISE_RUNS - 1))];
  const luck = {
    diffM: c.realizedM - c.expectedM,
    p10: q(0.1),
    p50: q(0.5),
    p90: q(0.9),
    percentile: Math.round((draws.filter((x) => x <= c.realizedM).length / NOISE_RUNS) * 100),
  };

  let next: CampaignAnalysis['next'] = null;
  const target = NEXT_GRADE[c.grade];
  if (target) {
    // Luật trừ phí nghiên cứu và trần hạng B khi dùng Tối ưu tham chiếu áp dụng y như lúc chấm điểm.
    const scoreOf = (mask: number, f: CampaignFlags) => applyCampaignRules(c.gradeFn, v[mask], refM, c.baseM, f).score;
    const free = { ...flags, optimizer: false };
    const best = v
      .map((_, mask) => ({ mask, levers: c.levers.map((__, i) => i).filter((i) => mask & (1 << i)), score: scoreOf(mask, free) }))
      .filter((x) => x.mask > 0 && x.score >= target.min)
      .sort((a, b) => a.levers.length - b.levers.length || b.score - a.score)[0];
    if (best) next = { grade: target.grade, levers: best.levers, score: best.score, blockedByOptimizer: flags.optimizer && target.min > 74 };
  }

  return { mineM, refM, gapM: refM - mineM, spanM, phi, cells, periodGain, costly, strong, luck, next };
}

export interface KnobResult {
  label: string;
  current: string;
  up: { label: string; deltaM: number } | null;
  down: { label: string; deltaM: number } | null;
  swingM: number;
}

/** Độ nhạy: với mỗi yếu tố, lấy thay đổi nhỏ có lợi nhất và thay đổi nhỏ gây hại nhất. */
export function analyzeKnobs(knobs: Knob[], baseM: number): KnobResult[] {
  return knobs
    .map((k) => {
      const deltas = k.options.map((o) => ({ label: o.label, deltaM: o.valueM - baseM })).sort((a, b) => b.deltaM - a.deltaM);
      const best = deltas[0];
      const worst = deltas[deltas.length - 1];
      const up = best && best.deltaM > 1e-6 ? best : null;
      const down = worst && worst.deltaM < -1e-6 ? worst : null;
      return { label: k.label, current: k.current, up, down, swingM: Math.max(up?.deltaM ?? 0, -(down?.deltaM ?? 0)) };
    })
    .filter((k) => k.swingM > 0)
    .sort((a, b) => b.swingM - a.swingM);
}

/** Bài đã lưu không ghi ngành của chiến dịch, còn sinh viên có thể đã đổi ngành sau đó: dò lại ngành khớp kết quả. */
export function findCampaignScope<T>(candidates: T[], valueOf: (c: T) => number, expectedM: number): T | null {
  const tol = 1e-6 * Math.max(1, Math.abs(expectedM));
  return candidates.find((c) => Math.abs(valueOf(c) - expectedM) <= tol) ?? null;
}

/** Chọn tối đa hai thành phần lệch nhau nhiều nhất để mô tả một nhóm quyết định nhiều thành phần. */
export function topDiffs<T extends string>(ids: readonly T[], diff: (id: T) => number, mine: (id: T) => string, ref: (id: T) => string): [string, string] {
  const picked = ids
    .filter((id) => mine(id) !== ref(id))
    .sort((a, b) => Math.abs(diff(b)) - Math.abs(diff(a)))
    .slice(0, 2);
  return [picked.map(mine).join('; ') || '–', picked.map(ref).join('; ') || '–'];
}
