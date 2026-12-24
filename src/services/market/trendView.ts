import { classify, type Safety, type TopicId } from './trendTopics';
import type { PlaceTrends, TrendItem } from './searchTrends';

export interface TrendRow {
  keyword: string;
  traffic: number;
  /** null khi xem theo tuần. */
  firstSeen: string | null;
  news: TrendItem['news'];
  topic: TopicId;
  safety: Safety;
  /** Những ngày từ khóa xuất hiện trong phần dữ liệu trang nhận được, cũ trước mới sau. */
  history: { date: string; traffic: number }[];
  /** Chỉ có khi xem theo tuần và tuần trước đủ dữ liệu; 0 là tuần trước chưa xuất hiện. */
  previousTraffic: number | null;
}

export type Period = { kind: 'day'; date: string } | { kind: 'week'; start: string };

const key = (s: string) => s.toLocaleLowerCase('vi').normalize('NFC');

/** Ngày mới nhất; đầu ngày còn ít từ khóa thì mở ngày liền trước. */
export function defaultPeriod(place: PlaceTrends): Period {
  const [today, yesterday] = place.days;
  return { kind: 'day', date: today.items.length < 5 && yesterday ? yesterday.date : today.date };
}

export function buildRows(place: PlaceTrends, period: Period): TrendRow[] {
  const history = new Map<string, TrendRow['history']>();
  const news = new Map<string, TrendItem['news']>();
  for (const day of [...place.days].reverse()) {
    for (const item of day.items) {
      const k = key(item.keyword);
      history.set(k, [...(history.get(k) ?? []), { date: day.date, traffic: item.traffic }]);
      if (item.news.length) news.set(k, item.news);
    }
  }
  const row = (item: { keyword: string; traffic: number; news?: TrendItem['news'] }, firstSeen: string | null, previousTraffic: number | null): TrendRow => {
    const k = key(item.keyword);
    const related = item.news?.length ? item.news : (news.get(k) ?? []);
    return { keyword: item.keyword, traffic: item.traffic, firstSeen, previousTraffic, news: related, history: history.get(k) ?? [], ...classify({ keyword: item.keyword, news: related }) };
  };
  if (period.kind === 'week') {
    const week = place.weeks.find((w) => w.start === period.start) ?? place.weeks[0];
    return week.items.map((item) => row(item, null, item.previousTraffic));
  }
  const day = place.days.find((d) => d.date === period.date) ?? place.days[0];
  return day.items.map((item) => row(item, item.firstSeen, null));
}

export type SortId = 'traffic' | 'latest' | 'repeat';

export interface Filters {
  topic: TopicId | null;
  usableOnly: boolean;
  query: string;
  sort: SortId;
}

const plain = (s: string) => key(s).normalize('NFD').replace(/\p{M}/gu, '').replace(/đ/g, 'd');

export function filterRows(rows: TrendRow[], f: Filters): TrendRow[] {
  const q = f.query.trim();
  // Gõ không dấu thì tìm không dấu; gõ có dấu thì tìm đúng dấu.
  const fold = q && plain(q) === key(q) ? plain : key;
  const out = rows.filter(
    (r) => (!f.topic || r.topic === f.topic) && (!f.usableOnly || r.safety === 'ok') && (!q || fold(`${r.keyword} ${r.news.map((n) => n.title).join(' ')}`).includes(fold(q))),
  );
  if (f.sort === 'latest') return out.sort((a, b) => (b.firstSeen ?? '').localeCompare(a.firstSeen ?? ''));
  if (f.sort === 'repeat') return out.sort((a, b) => b.history.length - a.history.length || b.traffic - a.traffic);
  return out.sort((a, b) => b.traffic - a.traffic);
}

/** Ô bắt đầu bằng = + - @ bị Excel hiểu là công thức: thêm dấu nháy phía trước. */
const cell = (v: string | number) => {
  const s = typeof v === 'string' && /^[=+\-@\t\r]/.test(v) ? `'${v}` : String(v);
  return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};
export const toCsv = (rows: (string | number)[][]) => `\ufeff${rows.map((r) => r.map(cell).join(',')).join('\r\n')}`;

export type GeoId = 'VN' | 'VN-HN' | 'VN-SG' | 'VN-DN';
export type RangeId = 'now 7-d' | 'today 3-m' | 'today 12-m' | 'today 5-y';

export const MAX_TERMS = 5;
export const parseTerms = (text: string) => {
  const seen = new Set<string>();
  return text
    .split(/[,;\n]/)
    .map((t) => t.trim().replace(/\s+/g, ' ').slice(0, 80))
    .filter((t) => t && !seen.has(key(t)) && seen.add(key(t)))
    .slice(0, MAX_TERMS);
};

const HL = { vi: 'vi', en: 'en', zh: 'zh-CN' };

/** Biểu đồ nhúng chính thức của Google Trends. */
export function embedUrl(widget: 'TIMESERIES' | 'RELATED_QUERIES' | 'GEO_MAP', terms: string[], geo: GeoId, range: RangeId, lang: keyof typeof HL) {
  const req = { comparisonItem: terms.map((keyword) => ({ keyword, geo, time: range })), category: 0, property: '' };
  return `https://trends.google.com/trends/embed/explore/${widget}?req=${encodeURIComponent(JSON.stringify(req))}&tz=-420&hl=${HL[lang]}`;
}
export const exploreUrl = (terms: string[], geo: GeoId = 'VN', range: RangeId = 'today 12-m') =>
  `https://trends.google.com/trends/explore?geo=${geo}&date=${encodeURIComponent(range)}&q=${terms.map(encodeURIComponent).join(',')}`;
