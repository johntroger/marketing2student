/**
 * Phân tích thị trường cho sản phẩm của người dùng, chạy hoàn toàn trong trình duyệt.
 * Số liệu thị trường lấy từ src/services/market; phần còn lại là giả định người dùng nhập.
 */
import { CATEGORY_LEADERS, ECOMMERCE_KPIS, FASTEST_CATEGORY, GMV_BY_QUARTER, PRICE_SEGMENTS, TOP_CATEGORIES, type LocalText } from '../ecommerce';
import { RETAIL_GROUPS } from '../consumer';
import { DIGITAL_KPIS, PLATFORM_USE, POPULATION } from '../social';
import type { SearchTrends } from '../searchTrends';

export type AgeId = keyof typeof POPULATION.ages;
export type GenderId = keyof typeof POPULATION.gender;
export type SalesId = 'online' | 'offline' | 'both';
export type GoalId = 'awareness' | 'sales' | 'leads' | 'retention';
/** Độ chắc chắn của một giả định: đã đo, ước tính, phỏng đoán. */
export type Certainty = 'measured' | 'estimated' | 'guess';
export type AssumptionId = 'need' | 'freq' | 'share' | 'margin';

export type IndustryId =
  | 'beauty' | 'home' | 'womenswear' | 'menswear' | 'phones' | 'appliances' | 'grocery'
  | 'otherGoods' | 'dining' | 'travel' | 'service';

interface Industry {
  id: IndustryId;
  label: LocalText;
  /** Nhóm bán lẻ tương ứng của Cục Thống kê. */
  retailGroup: 'goods' | 'catering' | 'other' | 'travel';
  /** Nhãn tiếng Anh trong số liệu thương mại điện tử, nếu nguồn có nêu ngành này. */
  ecomLabel?: string;
}

export const INDUSTRIES: Industry[] = [
  { id: 'beauty', label: { vi: 'Làm đẹp, mỹ phẩm', en: 'Beauty', zh: '美妆' }, retailGroup: 'goods', ecomLabel: 'Beauty' },
  { id: 'womenswear', label: { vi: 'Thời trang nữ', en: "Women's fashion", zh: '女装' }, retailGroup: 'goods', ecomLabel: "Women's Fashion" },
  { id: 'menswear', label: { vi: 'Thời trang nam', en: "Men's fashion", zh: '男装' }, retailGroup: 'goods', ecomLabel: "Men's Fashion" },
  { id: 'home', label: { vi: 'Nhà cửa & đời sống', en: 'Home & living', zh: '家居生活' }, retailGroup: 'goods', ecomLabel: 'Home & Living' },
  { id: 'phones', label: { vi: 'Điện thoại & máy tính bảng', en: 'Phones & tablets', zh: '手机与平板' }, retailGroup: 'goods', ecomLabel: 'Phones & Tablets' },
  { id: 'appliances', label: { vi: 'Điện gia dụng', en: 'Home appliances', zh: '家用电器' }, retailGroup: 'goods', ecomLabel: 'Home Appliances' },
  { id: 'grocery', label: { vi: 'Bách hóa & thực phẩm', en: 'Grocery & food', zh: '日用百货与食品' }, retailGroup: 'goods', ecomLabel: 'Grocery & Food' },
  { id: 'otherGoods', label: { vi: 'Hàng hóa khác', en: 'Other goods', zh: '其他商品' }, retailGroup: 'goods' },
  { id: 'dining', label: { vi: 'Ăn uống, lưu trú', en: 'Dining & accommodation', zh: '餐饮与住宿' }, retailGroup: 'catering' },
  { id: 'travel', label: { vi: 'Du lịch lữ hành', en: 'Travel & tours', zh: '旅行社服务' }, retailGroup: 'travel' },
  { id: 'service', label: { vi: 'Dịch vụ khác (giáo dục, giải trí...)', en: 'Other services (education, leisure...)', zh: '其他服务（教育、娱乐等）' }, retailGroup: 'other' },
];

export interface Assumption {
  value: number;
  certainty: Certainty;
}

export interface Competitor {
  name: string;
  price: number | null;
  share: number | null;
}

export interface AnalysisInput {
  product: string;
  industry: IndustryId;
  sales: SalesId;
  goal: GoalId;
  ages: AgeId[];
  gender: GenderId;
  /** % khách mục tiêu nằm trong khu vực có thể phục vụ. */
  region: number;
  /** Đồng mỗi lần mua. */
  price: number;
  /** need: % người trong nhóm có nhu cầu; freq: số lần mua mỗi năm; share: % thị phần kỳ vọng; margin: % lãi gộp. */
  assumptions: Record<AssumptionId, Assumption>;
  /** Ngân sách marketing và chi phí cố định một năm, triệu đồng. */
  budgetM: number;
  fixedM: number;
  /** Tăng trưởng doanh thu của người dùng so với năm trước, %. */
  growth: number | null;
  competitors: Competitor[];
  keywords: string;
}

export const DEFAULT_INPUT: AnalysisInput = {
  product: '',
  industry: 'beauty',
  sales: 'online',
  goal: 'sales',
  ages: ['18-24', '25-34'],
  gender: 'all',
  region: 60,
  price: 250_000,
  assumptions: {
    need: { value: 15, certainty: 'guess' },
    freq: { value: 3, certainty: 'estimated' },
    share: { value: 0.2, certainty: 'guess' },
    margin: { value: 45, certainty: 'estimated' },
  },
  budgetM: 300,
  fixedM: 400,
  growth: null,
  competitors: [],
  keywords: '',
};

/** Khoảng dao động quanh giá trị nhập, dùng cho mô phỏng và độ nhạy. */
export const SPREAD: Record<Certainty, number> = { measured: 0.1, estimated: 0.3, guess: 0.6 };
export const ASSUMPTION_IDS: AssumptionId[] = ['need', 'freq', 'share', 'margin'];
const RUNS = 4000;

/** 1 đến 3: mức phù hợp của nền tảng với mục tiêu. Đây là đánh giá của Marketing2Student, không phải số liệu đo. */
const FIT: Record<GoalId, Record<string, number>> = {
  awareness: { Facebook: 3, Zalo: 1, TikTok: 3, YouTube: 3, Instagram: 3, Threads: 2, LinkedIn: 1 },
  sales: { Facebook: 3, Zalo: 2, TikTok: 3, YouTube: 2, Instagram: 2, Threads: 1, LinkedIn: 1 },
  leads: { Facebook: 3, Zalo: 2, TikTok: 2, YouTube: 2, Instagram: 1, Threads: 1, LinkedIn: 3 },
  retention: { Facebook: 2, Zalo: 3, TikTok: 1, YouTube: 2, Instagram: 2, Threads: 1, LinkedIn: 1 },
};

export type InputIssue = 'ages' | 'region' | 'price' | 'need' | 'freq' | 'share' | 'margin' | 'budget' | 'growth' | 'competitorPrice' | 'competitorShare';

export function validate(i: AnalysisInput): InputIssue[] {
  const out: InputIssue[] = [];
  const pct = (v: number) => Number.isFinite(v) && v > 0 && v <= 100;
  const a = i.assumptions;
  if (i.ages.length === 0) out.push('ages');
  if (!pct(i.region)) out.push('region');
  if (!(Number.isFinite(i.price) && i.price >= 1000)) out.push('price');
  if (!pct(a.need.value)) out.push('need');
  if (!(a.freq.value > 0 && a.freq.value <= 365)) out.push('freq');
  if (!pct(a.share.value)) out.push('share');
  if (!pct(a.margin.value)) out.push('margin');
  if (!(i.budgetM > 0) || !(i.fixedM >= 0) || !Number.isFinite(i.budgetM + i.fixedM)) out.push('budget');
  if (i.growth !== null && !(i.growth > -100 && i.growth <= 10_000)) out.push('growth');
  if (i.competitors.some((c) => c.price !== null && !(c.price > 0))) out.push('competitorPrice');
  const shares = i.competitors.map((c) => c.share).filter((v): v is number => v !== null);
  if (shares.some((v) => !(v > 0 && v <= 100)) || shares.reduce((x, y) => x + y, 0) > 100) out.push('competitorShare');
  return out;
}

/** Bộ sinh số ngẫu nhiên có hạt giống cố định: cùng đầu vào luôn ra cùng báo cáo. */
function random(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function triangular(u: number, lo: number, mode: number, hi: number): number {
  if (hi <= lo) return mode;
  const c = (mode - lo) / (hi - lo);
  return u < c ? lo + Math.sqrt(u * (hi - lo) * (mode - lo)) : hi - Math.sqrt((1 - u) * (hi - lo) * (hi - mode));
}

export function range(id: AssumptionId, a: Assumption): [number, number] {
  const e = SPREAD[a.certainty];
  return [a.value * (1 - e), id === 'freq' ? a.value * (1 + e) : Math.min(100, a.value * (1 + e))];
}

export const median = (xs: number[]): number => {
  const s = [...xs].sort((x, y) => x - y);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
};

/** HHI khi chỉ biết thị phần vài đối thủ lớn nhất: phần còn lại phân tán hết mức hoặc tập trung hết mức. */
export function hhiBounds(shares: number[]): { low: number; high: number; known: number } {
  const known = shares.reduce((x, y) => x + y, 0);
  const low = shares.reduce((x, y) => x + y * y, 0);
  const rest = Math.max(0, 100 - known);
  const cap = Math.min(...shares);
  const n = Math.floor(rest / cap);
  return { low, high: low + n * cap * cap + (rest - n * cap) ** 2, known };
}

const plain = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
const words = (s: string) => s.split(/[^\p{L}\p{N}]+/u).filter(Boolean);

/** Khớp trọn từ; người dùng gõ không dấu thì so không dấu. */
export function matchTrends(keywords: string, trends: SearchTrends | null) {
  const terms = keywords.split(/[,;\n]/).map((k) => k.trim().toLowerCase().normalize('NFC')).filter(Boolean).slice(0, 10);
  const hits = new Map<string, { keyword: string; term: string; traffic: number; date: string }>();
  for (const day of trends?.days.slice(0, 7) ?? []) {
    for (const item of day.items) {
      const key = item.keyword.toLowerCase().normalize('NFC');
      const term = terms.find((t) => {
        const noMarks = plain(t) === t;
        const has = new Set(words(noMarks ? plain(key) : key));
        const need = words(t);
        return need.length > 0 && need.every((w) => has.has(w));
      });
      const old = hits.get(key);
      if (term && (!old || item.traffic > old.traffic)) hits.set(key, { keyword: item.keyword, term, traffic: item.traffic, date: day.date });
    }
  }
  return { terms, hits: [...hits.values()].sort((a, b) => b.traffic - a.traffic) };
}

export function analyze(i: AnalysisInput, trends: SearchTrends | null) {
  const industry = INDUSTRIES.find((x) => x.id === i.industry)!;
  const online = i.sales === 'online';
  const v = Object.fromEntries(ASSUMPTION_IDS.map((id) => [id, i.assumptions[id].value])) as Record<AssumptionId, number>;

  // Quy mô: người -> người có nhu cầu -> khu vực phục vụ được -> thị phần kỳ vọng.
  const ageShare = i.ages.reduce((s, a) => s + POPULATION.ages[a], 0);
  const peopleM = POPULATION.total * (ageShare / 100) * (POPULATION.gender[i.gender] / 100) * (online ? DIGITAL_KPIS.internet.share / 100 : 1);
  const calc = (x: Record<AssumptionId, number>) => {
    const buyersM = peopleM * (x.need / 100);
    const perBuyer = x.freq * i.price; // đồng mỗi năm
    const tamM = buyersM * perBuyer; // triệu người x đồng = triệu đồng
    const samM = tamM * (i.region / 100);
    const somM = samM * (x.share / 100);
    const customers = buyersM * 1e6 * (i.region / 100) * (x.share / 100);
    const grossM = somM * (x.margin / 100);
    return { buyersM, tamM, samM, somM, customers, grossM, netM: grossM - i.budgetM - i.fixedM };
  };
  const base = calc(v);
  const costM = i.budgetM + i.fixedM;
  /** Lãi gộp một khách mang lại trong năm đầu, đồng: mức trần của chi phí để có một khách. */
  const maxCac = i.price * v.freq * (v.margin / 100);
  const cac = (i.budgetM * 1e6) / base.customers;
  const breakEven = costM / base.grossM;

  const rand = random(20261224);
  const som: number[] = [];
  const net: number[] = [];
  for (let r = 0; r < RUNS; r++) {
    const x = { ...v };
    for (const id of ASSUMPTION_IDS) {
      const [lo, hi] = range(id, i.assumptions[id]);
      x[id] = triangular(rand(), lo, v[id], hi);
    }
    const y = calc(x);
    som.push(y.somM);
    net.push(y.netM);
  }
  som.sort((a, b) => a - b);
  net.sort((a, b) => a - b);
  const q = (xs: number[], p: number) => xs[Math.min(RUNS - 1, Math.floor(p * RUNS))];
  const simulation = {
    runs: RUNS,
    som: { p10: q(som, 0.1), p50: q(som, 0.5), p90: q(som, 0.9) },
    net: { p10: q(net, 0.1), p50: q(net, 0.5), p90: q(net, 0.9) },
    profitChance: (net.filter((n) => n >= 0).length / RUNS) * 100,
  };

  const sensitivity = ASSUMPTION_IDS.map((id) => {
    const [lo, hi] = range(id, i.assumptions[id]);
    const downM = calc({ ...v, [id]: lo }).netM - base.netM;
    const upM = calc({ ...v, [id]: hi }).netM - base.netM;
    // Các giả định nhân với nhau nên mức hòa vốn tỷ lệ thẳng.
    return { id, value: v[id], lo, hi, downM, upM, required: v[id] * breakEven, certainty: i.assumptions[id].certainty };
  }).sort((a, b) => b.upM - b.downM - (a.upM - a.downM));

  // Mốc tăng trưởng của thị trường.
  const group = RETAIL_GROUPS.find((g) => g.id === industry.retailGroup)!;
  const goods = industry.retailGroup === 'goods';
  const ecomFastest = industry.id === 'grocery';
  const onlineGrowth = goods ? (ecomFastest ? FASTEST_CATEGORY.change : ECOMMERCE_KPIS.gmv.change) : null;
  const benchmark = online && onlineGrowth !== null ? onlineGrowth : group.change;
  const shareShift = i.growth === null ? null : ((1 + i.growth / 100) / (1 + benchmark / 100) - 1) * 100;

  // Đối chiếu từ trên xuống: doanh số ngành trên 4 sàn, lấy quý gần nhất nhân 4.
  const category = industry.ecomLabel ? TOP_CATEGORIES.find((c) => c.label.en === industry.ecomLabel) : undefined;
  const onlineGoods = goods && i.sales !== 'offline';
  const categoryYearM = category && onlineGoods ? category.gmv * 4 * 1e6 : null;
  const actual = GMV_BY_QUARTER.filter((x) => !x.forecast);
  const leader = onlineGoods && industry.ecomLabel ? (CATEGORY_LEADERS.find((c) => c.label.en === industry.ecomLabel) ?? null) : null;
  const band = onlineGoods ? PRICE_SEGMENTS[i.price < 200_000 ? 0 : i.price <= 1_000_000 ? 1 : 2] : null;

  const prices = i.competitors.map((c) => c.price).filter((p): p is number => p !== null);
  const priceIndex = prices.length ? i.price / median(prices) : null;
  const shares = i.competitors.map((c) => c.share).filter((s): s is number => s !== null);
  const hhi = shares.length >= 2 ? hhiBounds(shares) : null;

  const channels = PLATFORM_USE.filter((p) => FIT[i.goal][p.name])
    .map((p) => ({ name: p.name, reach: p.share, fit: FIT[i.goal][p.name], score: (p.share * FIT[i.goal][p.name]) / 3 }))
    .sort((a, b) => b.score - a.score);
  const top = channels.slice(0, 3);
  const sum = top.reduce((s, c) => s + c.score, 0);
  const second = Math.round(((top[1].score / sum) * 100) / 5) * 5;
  const third = Math.round(((top[2].score / sum) * 100) / 5) * 5;
  const split = [100 - second - third, second, third];

  const untouched = ASSUMPTION_IDS.filter((id) => i.assumptions[id].value === DEFAULT_INPUT.assumptions[id].value);
  // Cỡ mẫu tối thiểu để ước lượng tỷ lệ nhu cầu với sai số 5 điểm %, tin cậy 95%.
  const p = v.need / 100;
  const sampleSize = Math.max(30, Math.ceil((1.96 ** 2 * p * (1 - p)) / 0.05 ** 2));

  return {
    input: i, industry, peopleM, ageShare, base, costM, maxCac, cac, breakEven, simulation, sensitivity,
    group, onlineGrowth, benchmark, shareShift, category, categoryYearM,
    latestQuarter: actual[actual.length - 1], leader, band, prices, priceIndex, shares, hhi,
    channels, split, trend: matchTrends(i.keywords, trends), untouched, sampleSize,
  };
}

export type Analysis = ReturnType<typeof analyze>;

/** Nên triển khai, thử nhỏ trước, hay làm lại phương án. */
export function verdict(a: Analysis): 'go' | 'test' | 'rework' {
  if (a.simulation.profitChance < 40 || a.cac > a.maxCac) return 'rework';
  if (a.simulation.profitChance >= 70 && a.untouched.length === 0 && a.input.assumptions[a.sensitivity[0].id].certainty !== 'guess') return 'go';
  return 'test';
}
