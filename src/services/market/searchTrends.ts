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
}

export interface TrendWeek {
  start: string;
  end: string;
  daysCovered: number;
  comparable: boolean;
  total: number;
  items: TrendWeekItem[];
}

export interface SearchTrends {
  updatedAt: string;
  days: TrendDay[];
  weeks: TrendWeek[];
}

export type SearchTrendsState = { status: 'loading' | 'empty' } | { status: 'ready'; data: SearchTrends };

let cached: Promise<SearchTrends | null> | null = null;

function load(): Promise<SearchTrends | null> {
  cached ??= fetch('/data/market/trends.json', { cache: 'no-cache' })
    .then((res) => {
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res.json() as Promise<SearchTrends>;
    })
    .then((data) => {
      if (!data?.days?.length || !data.weeks?.length) throw new Error('no data');
      return data;
    })
    .catch(() => {
      cached = null;
      return null;
    });
  return cached;
}

export function useSearchTrends(): SearchTrendsState {
  const [state, setState] = useState<SearchTrendsState>({ status: 'loading' });
  useEffect(() => {
    let active = true;
    void load().then((data) => {
      if (active) setState(data ? { status: 'ready', data } : { status: 'empty' });
    });
    return () => {
      active = false;
    };
  }, []);
  return state;
}
