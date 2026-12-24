/**
 * Thu thập bảng xếp hạng ứng dụng iPhone tại Việt Nam (RSS công khai của Apple)
 * và video phổ biến trên YouTube (cần biến môi trường YOUTUBE_API_KEY; không có thì bỏ qua).
 *
 *   node scripts/collect-platform-charts.mjs <thư mục dữ liệu>
 *
 * charts.json vừa là bản cho website vừa là dữ liệu để so hạng với ngày trước.
 */
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { vnDate } from './collect-search-trends.mjs';

const APPS_URL = 'https://rss.marketingtools.apple.com/api/v2/vn/apps/top-free/25/apps.json';
const VIDEOS_URL = 'https://www.googleapis.com/youtube/v3/videos?part=snippet,statistics&chart=mostPopular&regionCode=VN&maxResults=10';

async function getJson(url, headers = {}) {
  let lastError;
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const res = await fetch(url, { headers, signal: AbortSignal.timeout(30_000) });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    } catch (error) {
      lastError = error;
      if (attempt < 3) await new Promise((r) => setTimeout(r, attempt * 10_000));
    }
  }
  throw lastError;
}

export function parseApps(json) {
  const items = (json?.feed?.results ?? [])
    .filter((a) => a?.id && a.name && /^https:\/\/apps\.apple\.com\//.test(a.url))
    .map((a) => ({ id: String(a.id), name: a.name, artist: a.artistName ?? '', url: a.url }));
  if (items.length === 0) throw new Error('Bảng xếp hạng ứng dụng rỗng');
  return items;
}

export function parseVideos(json) {
  const items = (json?.items ?? [])
    .filter((v) => /^[\w-]{6,20}$/.test(v?.id ?? '') && v.snippet?.title)
    .map((v) => ({
      id: v.id,
      title: v.snippet.title,
      channel: v.snippet.channelTitle ?? '',
      views: Number(v.statistics?.viewCount) || 0,
    }));
  if (items.length === 0) throw new Error('Danh sách video rỗng');
  return items;
}

/** Hạng so với lần thu thập cuối của ngày trước đó; null khi chưa có ngày trước để so. */
export function rankApps(previous, items, now) {
  const today = vnDate(now);
  const isNewDay = previous?.date && previous.date < today;
  const baseline = isNewDay ? { date: previous.date, ids: previous.items.map((a) => a.id) } : (previous?.baseline ?? null);
  return {
    updatedAt: new Date(now).toISOString(),
    date: today,
    baseline,
    items: items.map((item, i) => {
      const at = baseline ? baseline.ids.indexOf(item.id) : -1;
      return { ...item, rank: i + 1, previousRank: baseline ? (at === -1 ? 0 : at + 1) : null };
    }),
  };
}

async function main() {
  const dir = process.argv[2];
  if (!dir) throw new Error('Thiếu thư mục dữ liệu');
  const file = path.join(dir, 'charts.json');
  const charts = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : {};
  const now = Date.now();
  const key = process.env.YOUTUBE_API_KEY;
  const errors = [];

  try {
    charts.apps = rankApps(charts.apps, parseApps(await getJson(APPS_URL)), now);
    console.log(`Ứng dụng: ${charts.apps.items.length}`);
  } catch (error) {
    errors.push(`Apple: ${error.message}`);
  }

  if (key) {
    try {
      const items = parseVideos(await getJson(VIDEOS_URL, { 'x-goog-api-key': key }));
      charts.videos = { updatedAt: new Date(now).toISOString(), items };
      console.log(`Video: ${items.length}`);
    } catch (error) {
      errors.push(`YouTube: ${error.message}`);
    }
  } else {
    console.log('Chưa có YOUTUBE_API_KEY, bỏ qua video.');
  }
  // Chính sách YouTube không cho giữ dữ liệu API quá 30 ngày.
  if (charts.videos && now - Date.parse(charts.videos.updatedAt) > 7 * 86_400_000) delete charts.videos;

  // Nguồn lỗi giữ số liệu cũ kèm giờ cập nhật cũ.
  fs.writeFileSync(file, JSON.stringify(charts));
  if (errors.length > 0) throw new Error(errors.join('; '));
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((error) => {
    console.error(`::error::Không lấy đủ bảng xếp hạng: ${error.message}`);
    process.exit(1);
  });
}
