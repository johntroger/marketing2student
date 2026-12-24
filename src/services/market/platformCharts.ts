import { useEffect, useState } from 'react';

// Khớp với scripts/collect-platform-charts.mjs
export interface ChartApp {
  id: string;
  name: string;
  artist: string;
  url: string;
  rank: number;
  /** null: chưa có ngày trước để so; 0: ngày trước chưa có trong bảng. */
  previousRank: number | null;
}

export interface ChartVideo {
  id: string;
  title: string;
  channel: string;
  views: number;
}

export interface PlatformCharts {
  apps: { updatedAt: string; date: string; items: ChartApp[] };
  /** Chỉ có khi kho mã đã đặt YOUTUBE_API_KEY. */
  videos?: { updatedAt: string; items: ChartVideo[] };
}

export type PlatformChartsState = { status: 'loading' | 'empty' } | { status: 'ready'; data: PlatformCharts };

let cached: Promise<PlatformCharts | null> | null = null;

function load(): Promise<PlatformCharts | null> {
  cached ??= fetch('/data/market/charts.json', { cache: 'no-cache' })
    .then((res) => {
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res.json() as Promise<PlatformCharts>;
    })
    .then((data) => {
      if (!data?.apps?.items?.length) throw new Error('no data');
      return data;
    })
    .catch(() => {
      cached = null;
      return null;
    });
  return cached;
}

export function usePlatformCharts(): PlatformChartsState {
  const [state, setState] = useState<PlatformChartsState>({ status: 'loading' });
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
