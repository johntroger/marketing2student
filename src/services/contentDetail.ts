import { useCallback, useEffect, useState } from 'react';
import version from 'virtual:m2s/content-version';
import type {
  Agency,
  AgencyListItem,
  Article,
  ArticleListItem,
  CaseStudyListItem,
  MarketingCaseStudy,
  MarketingTool,
  ToolListItem,
} from '../types';

export interface CrossSiloCaseLink {
  id: string;
  slug: string;
  brand: string;
  title: string;
  titleEn?: string;
  titleZh?: string;
  outcome?: string;
  eraOrYear?: string;
  headlineMetric?: string;
  headlineMetricEn?: string;
  headlineMetricZh?: string;
}

export interface CrossSiloToolLink {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  taglineEn?: string;
  taglineZh?: string;
  isAiTool?: boolean;
  pricing?: string;
}

export interface CrossSiloArticleLink {
  id: number;
  slug: string;
  title: string;
  categorySlug?: string;
  readTime?: string;
}

interface ToolDetail {
  item: MarketingTool;
  relatedTools: ToolListItem[];
  relatedArticles: ArticleListItem[];
  /** Đường dẫn trang của công cụ thay thế, theo slug; chỉ có công cụ đang có trên web. */
  alternativeLinks: Record<string, string>;
}

interface DetailTypes {
  blog: Pick<Article, 'content'> & {
    relatedArticleSlugs?: string[];
    relatedCases?: CrossSiloCaseLink[];
    relatedTools?: CrossSiloToolLink[];
  };
  'case-study': {
    item: MarketingCaseStudy;
    relatedCases: CaseStudyListItem[];
    relatedArticles: CrossSiloArticleLink[];
    relatedTools: CrossSiloToolLink[];
  };
  tool: ToolDetail;
  'ai-tool': ToolDetail;
  agency: {
    item: Agency;
    relatedAgencies: AgencyListItem[];
    relatedArticles?: CrossSiloArticleLink[];
    relatedCases?: CrossSiloCaseLink[];
  };
}
type Kind = keyof DetailTypes;

export type ContentDetail<K extends Kind> =
  | { status: 'loading' | 'missing' }
  | { status: 'error'; retry: () => void }
  | { status: 'ready'; data: DetailTypes[K] };

const cache = new Map<string, unknown>();

/** Trả null khi mục không tồn tại; ném lỗi khi mạng hoặc máy chủ hỏng. */
async function fetchDetail(key: string): Promise<unknown> {
  const res = await fetch(`/data/${key}.json?v=${version}`);
  // Máy chủ trả index.html cho đường dẫn không có tệp.
  if (res.status === 404 || (res.ok && res.headers.get('content-type')?.includes('text/html'))) return null;
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

/** Nội dung đầy đủ của một mục: bài viết, case study, công cụ, agency (tệp do scripts/vite-content-split.ts tạo). */
export function useContentDetail<K extends Kind>(kind: K, slug: string | undefined): ContentDetail<K> {
  const key = slug && /^[a-z0-9_-]+$/i.test(slug) ? `${kind}/${slug}` : null;
  const [failedKey, setFailedKey] = useState<string | null>(null);
  const [, refresh] = useState(0);

  useEffect(() => {
    if (!key || cache.has(key) || failedKey === key) return;
    let cancelled = false;
    fetchDetail(key).then(
      (data) => {
        cache.set(key, data);
        if (!cancelled) refresh((n) => n + 1);
      },
      () => {
        if (!cancelled) setFailedKey(key);
      },
    );
    return () => {
      cancelled = true;
    };
  }, [key, failedKey]);

  const retry = useCallback(() => setFailedKey(null), []);

  if (!key) return { status: 'missing' };
  if (cache.has(key)) {
    const data = cache.get(key);
    return data ? { status: 'ready', data: data as DetailTypes[K] } : { status: 'missing' };
  }
  return failedKey === key ? { status: 'error', retry } : { status: 'loading' };
}
