import rawCatalog from '../data/marketingNewsCatalog.json';
import type {
  LocalizedMarketingNewsItem,
  MarketingNewsBodyLocale,
  MarketingNewsBodyPayload,
  MarketingNewsCatalogFile,
  MarketingNewsCatalogRecord,
  MarketingNewsFocusTag,
  NewsCadence,
} from '../types/news';

export const CADENCE_META: Record<
  NewsCadence,
  {
    path: string;
    badgeClass: string;
    accentColor: string;
    vi: string;
    en: string;
    shortVi: string;
    shortEn: string;
  }
> = {
  daily: {
    path: '/tin-tuc-marketing/theo-ngay',
    badgeClass: 'bg-sky-500/15 text-sky-700 border-sky-500/30',
    accentColor: '#0284C7',
    vi: 'Theo Ngày',
    en: 'Daily Briefs',
    shortVi: 'NGÀY',
    shortEn: 'DAILY',
  },
  weekly: {
    path: '/tin-tuc-marketing/theo-tuan',
    badgeClass: 'bg-emerald-500/15 text-emerald-700 border-emerald-500/30',
    accentColor: '#0F766E',
    vi: 'Theo Tuần',
    en: 'Weekly Digests',
    shortVi: 'TUẦN',
    shortEn: 'WEEKLY',
  },
  monthly: {
    path: '/tin-tuc-marketing/theo-thang',
    badgeClass: 'bg-violet-500/15 text-violet-700 border-violet-500/30',
    accentColor: '#7C3AED',
    vi: 'Theo Tháng',
    en: 'Monthly Reports',
    shortVi: 'THÁNG',
    shortEn: 'MONTHLY',
  },
  yearly: {
    path: '/tin-tuc-marketing/theo-nam',
    badgeClass: 'bg-amber-500/15 text-amber-800 border-amber-500/30',
    accentColor: '#D97706',
    vi: 'Theo Năm',
    en: 'Annual Yearbooks',
    shortVi: 'NĂM',
    shortEn: 'ANNUAL',
  },
};

export const MARKETING_FOCUS_TAGS: Record<
  MarketingNewsFocusTag,
  { color: string; vi: string; en: string }
> = {
  'thi-truong-tieu-dung': {
    color: '#146EBE',
    vi: 'Thị trường & Hành vi tiêu dùng',
    en: 'Market & Consumer Behavior',
  },
  'quang-cao-truyen-thong': {
    color: '#DC2626',
    vi: 'Quảng cáo & Paid Media',
    en: 'Advertising & Paid Media',
  },
  'thuong-hieu-chien-dich': {
    color: '#D97706',
    vi: 'Thương hiệu & Chiến dịch',
    en: 'Brand & Campaigns',
  },
  'ai-martech': {
    color: '#7C3AED',
    vi: 'AI & MarTech',
    en: 'AI & MarTech',
  },
  'thuong-mai-dien-tu-social': {
    color: '#0F766E',
    vi: 'TMĐT & Social Commerce',
    en: 'E-commerce & Social Commerce',
  },
  'seo-content-nen-tang': {
    color: '#0284C7',
    vi: 'SEO, Content & Nền tảng số',
    en: 'SEO, Content & Digital Platforms',
  },
  'chinh-sach-bao-mat-du-lieu': {
    color: '#047857',
    vi: 'Chính sách, Pháp lý & Dữ liệu',
    en: 'Policy, Privacy & Data',
  },
};

export const FOCUS_TAG_ORDER: MarketingNewsFocusTag[] = [
  'thi-truong-tieu-dung',
  'quang-cao-truyen-thong',
  'thuong-hieu-chien-dich',
  'ai-martech',
  'thuong-mai-dien-tu-social',
  'seo-content-nen-tang',
  'chinh-sach-bao-mat-du-lieu',
];

function localizeRecord(
  rec: MarketingNewsCatalogRecord,
  lang: 'vi' | 'en',
): LocalizedMarketingNewsItem {
  const loc = lang === 'en' ? rec.en || rec.vi : rec.vi;
  return {
    slug: rec.slug,
    published_at: rec.published_at,
    reading_minutes: rec.reading_minutes,
    author_name: rec.author_name,
    featured_image: rec.featured_image,
    featured_image_alt: loc.featured_image_alt,
    featured_image_caption: loc.featured_image_caption,
    cadence: rec.cadence,
    period_key: rec.period_key,
    period_range: rec.period_range,
    focus_tags: rec.focus_tags,
    chart_count: rec.chart_count,
    title: loc.title,
    excerpt: loc.excerpt,
    tldr: loc.tldr,
    seo_title: loc.seo_title,
    seo_description: loc.seo_description,
    kpi_strip: loc.kpi_strip || [],
  };
}

export function getMarketingNewsList(lang: 'vi' | 'en'): LocalizedMarketingNewsItem[] {
  const catalog = rawCatalog as MarketingNewsCatalogFile;
  const items = Array.isArray(catalog?.items) ? catalog.items : [];
  return items
    .map((rec) => localizeRecord(rec, lang))
    .sort((a, b) => b.published_at.localeCompare(a.published_at));
}

export function getMarketingNewsBySlug(
  slug: string,
  lang: 'vi' | 'en',
): LocalizedMarketingNewsItem | undefined {
  return getMarketingNewsList(lang).find((item) => item.slug === slug);
}

const bodyCache = new Map<string, MarketingNewsBodyPayload>();

export async function fetchMarketingNewsBody(
  slug: string,
  lang: 'vi' | 'en',
): Promise<MarketingNewsBodyLocale | null> {
  try {
    let payload = bodyCache.get(slug);
    if (!payload) {
      const res = await fetch(`/news-content/${encodeURIComponent(slug)}.json`);
      if (!res.ok) return null;
      payload = (await res.json()) as MarketingNewsBodyPayload;
      bodyCache.set(slug, payload);
    }
    return lang === 'en' ? payload.en || payload.vi : payload.vi;
  } catch {
    return null;
  }
}

function normalizeForSearch(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd');
}

export function searchMarketingNews(
  items: LocalizedMarketingNewsItem[],
  query: string,
  limit = 4,
): LocalizedMarketingNewsItem[] {
  const q = normalizeForSearch(query.trim());
  if (!q) return [];
  return items
    .filter((item) => {
      const hay = normalizeForSearch(
        `${item.title} ${item.excerpt} ${item.tldr} ${item.period_key} ${item.focus_tags.join(' ')}`,
      );
      return hay.includes(q);
    })
    .slice(0, limit);
}

export function getCadenceLabel(
  cadence: NewsCadence,
  lang: 'vi' | 'en',
  short = false,
): string {
  const m = CADENCE_META[cadence];
  if (short) return lang === 'en' ? m.shortEn : m.shortVi;
  return lang === 'en' ? m.en : m.vi;
}
