import { ASSUMPTION_IDS, DEFAULT_INPUT, INDUSTRIES, SPREAD, type AnalysisInput, type Certainty } from './model';
import { POPULATION } from '../social';

const KEY = 'm2s_market_analysis';

const num = (v: unknown) => (typeof v === 'number' ? v : NaN);
const optional = (v: unknown) => (typeof v === 'number' ? v : null);
const text = (v: unknown, max: number) => (typeof v === 'string' ? v.slice(0, max) : '');
const pick = <T extends string>(v: unknown, all: readonly T[], fallback: T): T => (all.includes(v as T) ? (v as T) : fallback);

/** Đọc bản nháp cũ một cách an toàn: trường lạ hoặc hỏng thì dùng giá trị mặc định. */
export function parseDraft(raw: string | null): AnalysisInput {
  const d = DEFAULT_INPUT;
  let s: Record<string, unknown>;
  try {
    const parsed: unknown = JSON.parse(raw ?? 'null');
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return d;
    s = parsed as Record<string, unknown>;
  } catch {
    return d;
  }
  const saved = (s.assumptions ?? {}) as Record<string, { value?: unknown; certainty?: unknown } | undefined>;
  const ages = Array.isArray(s.ages) ? s.ages : d.ages;
  return {
    product: text(s.product, 80),
    industry: pick(s.industry, INDUSTRIES.map((x) => x.id), d.industry),
    sales: pick(s.sales, ['online', 'offline', 'both'], d.sales),
    goal: pick(s.goal, ['awareness', 'sales', 'leads', 'retention'], d.goal),
    ages: (Object.keys(POPULATION.ages) as AnalysisInput['ages']).filter((a) => ages.includes(a)),
    gender: pick(s.gender, ['all', 'female', 'male'], d.gender),
    region: num(s.region),
    price: num(s.price),
    assumptions: Object.fromEntries(
      ASSUMPTION_IDS.map((id) => [id, { value: num(saved[id]?.value), certainty: pick(saved[id]?.certainty, Object.keys(SPREAD) as Certainty[], 'guess') }]),
    ) as AnalysisInput['assumptions'],
    budgetM: num(s.budgetM),
    fixedM: num(s.fixedM),
    growth: optional(s.growth),
    competitors: (Array.isArray(s.competitors) ? s.competitors : []).slice(0, 5).map((c: Record<string, unknown> | null) => ({ name: text(c?.name, 60), price: optional(c?.price), share: optional(c?.share) })),
    keywords: text(s.keywords, 200),
  };
}

/** Bản nháp chỉ nằm trong trình duyệt của người dùng. */
export function loadDraft(): AnalysisInput {
  try {
    return parseDraft(localStorage.getItem(KEY));
  } catch {
    return DEFAULT_INPUT;
  }
}
export function saveDraft(input: AnalysisInput) {
  try {
    localStorage.setItem(KEY, JSON.stringify(input));
  } catch {
    // Trình duyệt chặn lưu: form vẫn dùng được, chỉ mất nháp khi đóng trang.
  }
}
export function clearDraft() {
  try {
    localStorage.removeItem(KEY);
  } catch {
    // Không có gì để xóa.
  }
}
