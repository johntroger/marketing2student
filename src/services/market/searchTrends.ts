import { useEffect, useState } from 'react';

// Khớp với buildPublished() trong scripts/collect-search-trends.mjs
export interface TrendItem {
  keyword: string;
  traffic: number;
  firstSeen: string;
  news: { title: string; url: string; source: string }[];
}

export interface TrendDay {
  date: string;
  total: number;
  items: TrendItem[];
}

export interface TrendWeekItem {
  keyword: string;
  days: number;
  traffic: number;
  /** null: tuần trước chưa đủ dữ liệu; 0: tuần trước chưa xuất hiện. */
  previousTraffic: number | null;
  /** Bản dữ liệu thu thập trước 24/12/2026 chưa có. */
  news?: TrendItem['news'];
}

export interface TrendWeek {
  start: string;
  end: string;
  daysCovered: number;
  comparable: boolean;
  total: number;
  items: TrendWeekItem[];
}

export type RegionId = 'VN-HN' | 'VN-SG' | 'VN-DN';

export interface PlaceTrends {
  updatedAt: string;
  days: TrendDay[];
  weeks: TrendWeek[];
}

export interface SearchTrends extends PlaceTrends {
  regions?: Partial<Record<RegionId, PlaceTrends>>;
}

export type SearchTrendsState = { status: 'loading' | 'empty' } | { status: 'ready'; data: SearchTrends };

/** Bản mới mỗi giờ trên nhánh market-data; bản kèm website là dự phòng khi không đọc được. */
const LATEST_URL = 'https://raw.githubusercontent.com/johntroger/marketing2student/market-data/trends.json';

async function read(url: string, init: RequestInit): Promise<SearchTrends | null> {
  try {
    const res = await fetch(url, init);
    if (!res.ok) return null;
    const data = (await res.json()) as SearchTrends;
    return data?.days?.length && data.weeks?.length ? data : null;
  } catch {
    return null;
  }
}

let bundled: Promise<SearchTrends | null> | null = null;
let latest: Promise<SearchTrends | null> | null = null;

function loadBundled() {
  bundled ??= read('/data/market/trends.json', { cache: 'no-cache' }).then((data) => {
    if (!data) bundled = null;
    return data;
  });
  return bundled;
}

function loadLatest() {
  const abort = new AbortController();
  const timer = setTimeout(() => abort.abort(), 8000);
  latest ??= read(LATEST_URL, { signal: abort.signal, credentials: 'omit', referrerPolicy: 'no-referrer' }).then((data) => {
    if (!data) latest = null;
    return data;
  });
  return latest.finally(() => clearTimeout(timer));
}

export const newer = (a: SearchTrends | null, b: SearchTrends | null) => (a && b ? (Date.parse(b.updatedAt) > Date.parse(a.updatedAt) ? b : a) : (a ?? b));

export function useSearchTrends(): SearchTrendsState {
  const [state, setState] = useState<SearchTrendsState>({ status: 'loading' });
  useEffect(() => {
    let active = true;
    const fresh = loadLatest();
    void loadBundled().then(async (first) => {
      if (active && first) setState({ status: 'ready', data: first });
      const best = newer(first, await fresh);
      if (active) setState(best ? { status: 'ready', data: best } : { status: 'empty' });
    });
    return () => {
      active = false;
    };
  }, []);
  return state;
}
