/**
 * Thu thập từ khóa đang tăng tại Việt Nam, Hà Nội, TP.HCM và Đà Nẵng từ RSS công khai của Google Trends.
 * Chạy theo lịch trong .github/workflows/market-data.yml, dữ liệu nằm ở nhánh `market-data`.
 *
 *   node scripts/collect-search-trends.mjs <thư mục dữ liệu>
 *
 * store.json: dữ liệu gộp theo ngày (giờ Việt Nam). trends.json: bản gọn cho website.
 */
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const feedUrl = (geo) => `https://trends.google.com/trending/rss?geo=${geo}`;
export const REGIONS = ['VN-HN', 'VN-SG', 'VN-DN'];
const KEEP_DAYS = 63;
/** Số ngày, số tuần và số từ khóa đưa lên web; giữ file đủ nhẹ cho điện thoại. */
const NATIONAL = { days: 10, weeks: 8, topDay: 60, topWeek: 40 };
const REGIONAL = { days: 7, weeks: 2, topDay: 30, topWeek: 30 };
const KEEP_NEWS = 3;
/** Tuần trước phải có ít nhất chừng này ngày dữ liệu thì mới so sánh. */
const MIN_DAYS_TO_COMPARE = 5;
const DAY_MS = 86_400_000;

/** Không đưa từ khóa người lớn lên trang học tập. */
const ADULT = /(^|[^\p{L}\p{N}])(sex|porn|pornhub|xnxx|xvideos|xxx|jav|hentai|khiêu dâm|phim cấp 3|phim 18\+)(?=$|[^\p{L}\p{N}])/iu;

const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };

function decode(text) {
  return text
    .replace(/^\s*<!\[CDATA\[([\s\S]*?)\]\]>\s*$/, '$1')
    .replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (all, code) => {
      if (code[0] !== '#') return ENTITIES[code.toLowerCase()] ?? all;
      const point = /^#x/i.test(code) ? parseInt(code.slice(2), 16) : parseInt(code.slice(1), 10);
      return point > 0 && point <= 0x10ffff ? String.fromCodePoint(point) : '';
    })
    .replace(/\s+/g, ' ')
    .trim();
}

function tag(xml, name) {
  const match = xml.match(new RegExp(`<${name}(?:\\s[^>]*)?>([\\s\\S]*?)</${name}>`));
  return match ? decode(match[1]) : '';
}

function blocks(xml, name) {
  return [...xml.matchAll(new RegExp(`<${name}(?:\\s[^>]*)?>([\\s\\S]*?)</${name}>`, 'g'))].map((m) => m[1]);
}

export function parseFeed(xml) {
  const items = [];
  for (const block of blocks(xml, 'item')) {
    const own = block.replace(/<ht:news_item(?:\s[^>]*)?>[\s\S]*?<\/ht:news_item>/g, '');
    const keyword = tag(own, 'title');
    const time = Date.parse(tag(own, 'pubDate'));
    if (!keyword || Number.isNaN(time) || ADULT.test(keyword)) continue;
    const news = blocks(block, 'ht:news_item')
      .map((n) => ({
        title: tag(n, 'ht:news_item_title'),
        url: tag(n, 'ht:news_item_url'),
        source: tag(n, 'ht:news_item_source'),
      }))
      .filter((n) => n.title && /^https:\/\//.test(n.url));
    items.push({
      keyword,
      traffic: Number(tag(own, 'ht:approx_traffic').replace(/\D/g, '')) || 0,
      firstSeen: new Date(time).toISOString(),
      news: news.slice(0, KEEP_NEWS),
    });
  }
  return items;
}

/** Ngày theo giờ Việt Nam (UTC+7, không đổi giờ mùa hè). */
export function vnDate(time) {
  return new Date(new Date(time).getTime() + 7 * 3_600_000).toISOString().slice(0, 10);
}

function addDays(date, n) {
  return new Date(Date.parse(date) + n * DAY_MS).toISOString().slice(0, 10);
}

export function weekStart(date) {
  return addDays(date, -((new Date(date).getUTCDay() + 6) % 7));
}

export function mergeIntoStore(store, items, now) {
  const oldest = addDays(vnDate(now), -KEEP_DAYS);
  const days = Object.fromEntries(Object.entries(store.days ?? {}).filter(([date]) => date >= oldest));
  for (const item of items) {
    const date = vnDate(item.firstSeen);
    if (date < oldest || date > vnDate(now)) continue;
    const list = [...(days[date] ?? [])];
    const key = item.keyword.toLocaleLowerCase('vi');
    const at = list.findIndex((x) => x.keyword.toLocaleLowerCase('vi') === key);
    if (at === -1) {
      list.push(item);
    } else {
      const old = list[at];
      list[at] = {
        ...old,
        traffic: Math.max(old.traffic, item.traffic),
        firstSeen: old.firstSeen < item.firstSeen ? old.firstSeen : item.firstSeen,
        news: item.news.length > 0 ? item.news : old.news,
      };
    }
    days[date] = list;
  }
  return { ...store, updatedAt: new Date(now).toISOString(), days };
}

function weekSummary(days, start) {
  const byKey = new Map();
  let daysCovered = 0;
  for (let i = 0; i < 7; i++) {
    const list = days[addDays(start, i)];
    if (!list?.length) continue;
    daysCovered += 1;
    for (const { keyword, traffic, news } of list) {
      const key = keyword.toLocaleLowerCase('vi');
      const seen = byKey.get(key) ?? { keyword, days: 0, traffic: 0, news: [] };
      byKey.set(key, {
        ...seen,
        days: seen.days + 1,
        traffic: Math.max(seen.traffic, traffic),
        news: news?.length ? news.slice(0, 1) : seen.news,
      });
    }
  }
  return { byKey, daysCovered };
}

function buildPlace(store, limit) {
  const dates = Object.keys(store.days).sort().reverse();
  const starts = [...new Set(dates.map(weekStart))].slice(0, limit.weeks);
  return {
    days: dates.slice(0, limit.days).map((date, i) => ({
      date,
      total: store.days[date].length,
      items: [...store.days[date]]
        .sort((a, b) => b.traffic - a.traffic || b.firstSeen.localeCompare(a.firstSeen))
        .slice(0, limit.topDay)
        // Hai ngày mới nhất giữ đủ tin liên quan, ngày cũ hơn chỉ giữ một tin.
        .map((item) => (i < 2 ? item : { ...item, news: item.news.slice(0, 1) })),
    })),
    weeks: starts.map((start) => {
      const current = weekSummary(store.days, start);
      const before = weekSummary(store.days, addDays(start, -7));
      const comparable = before.daysCovered >= MIN_DAYS_TO_COMPARE;
      return {
        start,
        end: addDays(start, 6),
        daysCovered: current.daysCovered,
        comparable,
        total: current.byKey.size,
        items: [...current.byKey.entries()]
          .sort(([, a], [, b]) => b.traffic - a.traffic || b.days - a.days || a.keyword.localeCompare(b.keyword, 'vi'))
          .slice(0, limit.topWeek)
          .map(([key, item]) => ({
            ...item,
            previousTraffic: comparable ? (before.byKey.get(key)?.traffic ?? 0) : null,
          })),
      };
    }),
  };
}

export function buildPublished(store) {
  const regions = Object.entries(store.regions ?? {}).filter(([, region]) => Object.keys(region.days ?? {}).length > 0);
  return {
    updatedAt: store.updatedAt,
    ...buildPlace(store, NATIONAL),
    regions: Object.fromEntries(regions.map(([geo, region]) => [geo, { updatedAt: region.updatedAt, ...buildPlace(region, REGIONAL) }])),
  };
}

async function fetchFeed(geo) {
  let lastError;
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const res = await fetch(feedUrl(geo), { signal: AbortSignal.timeout(30_000) });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const items = parseFeed(await res.text());
      if (items.length === 0) throw new Error('RSS không có từ khóa nào (có thể Google đã đổi định dạng)');
      return items;
    } catch (error) {
      lastError = error;
      if (attempt < 3) await new Promise((r) => setTimeout(r, attempt * 20_000));
    }
  }
  throw lastError;
}

async function main() {
  const dir = process.argv[2];
  if (!dir) throw new Error('Thiếu thư mục dữ liệu');
  const storePath = path.join(dir, 'store.json');
  // File hỏng thì dừng lại, không ghi đè lịch sử.
  const store = fs.existsSync(storePath) ? JSON.parse(fs.readFileSync(storePath, 'utf8')) : { days: {} };
  const items = await fetchFeed('VN');
  const next = mergeIntoStore(store, items, Date.now());
  // Một thành phố lỗi thì giữ số liệu cũ của nơi đó, vẫn ghi phần còn lại rồi báo lỗi ở cuối.
  const failed = [];
  next.regions = { ...store.regions };
  for (const geo of REGIONS) {
    try {
      const { updatedAt, days } = mergeIntoStore(next.regions[geo] ?? { days: {} }, await fetchFeed(geo), Date.now());
      next.regions[geo] = { updatedAt, days };
    } catch (error) {
      failed.push(`${geo}: ${error.message}`);
    }
  }
  fs.writeFileSync(storePath, JSON.stringify(next));
  fs.writeFileSync(path.join(dir, 'trends.json'), JSON.stringify(buildPublished(next)));
  console.log(`Nhận ${items.length} từ khóa; đang lưu ${Object.keys(next.days).length} ngày.`);
  if (failed.length > 0) throw new Error(failed.join('; '));
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((error) => {
    console.error(`::error::Không lấy được dữ liệu Google Trends: ${error.message}`);
    process.exit(1);
  });
}
