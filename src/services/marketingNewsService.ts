import rawCatalog from '../data/marketingNewsCatalog.json';
import type { SupportedLanguage } from '../i18n/i18nService';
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
    zh: string;
    shortVi: string;
    shortEn: string;
    shortZh: string;
  }
> = {
  daily: {
    path: '/tin-tuc-marketing/theo-ngay',
    badgeClass: 'bg-sky-500/15 text-sky-700 border-sky-500/30',
    accentColor: '#0284C7',
    vi: 'Theo Ngày',
    en: 'Daily Briefs',
    zh: '每日简报',
    shortVi: 'NGÀY',
    shortEn: 'DAILY',
    shortZh: '每日',
  },
  weekly: {
    path: '/tin-tuc-marketing/theo-tuan',
    badgeClass: 'bg-emerald-500/15 text-emerald-700 border-emerald-500/30',
    accentColor: '#0F766E',
    vi: 'Theo Tuần',
    en: 'Weekly Digests',
    zh: '每周精选',
    shortVi: 'TUẦN',
    shortEn: 'WEEKLY',
    shortZh: '每周',
  },
  monthly: {
    path: '/tin-tuc-marketing/theo-thang',
    badgeClass: 'bg-violet-500/15 text-violet-700 border-violet-500/30',
    accentColor: '#7C3AED',
    vi: 'Theo Tháng',
    en: 'Monthly Reports',
    zh: '月度报告',
    shortVi: 'THÁNG',
    shortEn: 'MONTHLY',
    shortZh: '每月',
  },
  yearly: {
    path: '/tin-tuc-marketing/theo-nam',
    badgeClass: 'bg-amber-500/15 text-amber-800 border-amber-500/30',
    accentColor: '#D97706',
    vi: 'Theo Năm',
    en: 'Annual Yearbooks',
    zh: '年度综述',
    shortVi: 'NĂM',
    shortEn: 'ANNUAL',
    shortZh: '年度',
  },
};

export const MARKETING_FOCUS_TAGS: Record<
  MarketingNewsFocusTag,
  { color: string; vi: string; en: string; zh: string }
> = {
  'thi-truong-tieu-dung': {
    color: '#146EBE',
    vi: 'Thị trường & Hành vi tiêu dùng',
    en: 'Market & Consumer Behavior',
    zh: '市场与消费者行为',
  },
  'quang-cao-truyen-thong': {
    color: '#DC2626',
    vi: 'Quảng cáo & Paid Media',
    en: 'Advertising & Paid Media',
    zh: '广告与付费媒体 (Paid Media)',
  },
  'thuong-hieu-chien-dich': {
    color: '#D97706',
    vi: 'Thương hiệu & Chiến dịch',
    en: 'Brand & Campaigns',
    zh: '品牌与营销战役',
  },
  'ai-martech': {
    color: '#7C3AED',
    vi: 'AI & MarTech',
    en: 'AI & MarTech',
    zh: 'AI 与 MarTech',
  },
  'thuong-mai-dien-tu-social': {
    color: '#0F766E',
    vi: 'TMĐT & Social Commerce',
    en: 'E-commerce & Social Commerce',
    zh: '电商与社交电商 (Social Commerce)',
  },
  'seo-content-nen-tang': {
    color: '#0284C7',
    vi: 'SEO, Content & Nền tảng số',
    en: 'SEO, Content & Digital Platforms',
    zh: 'SEO、内容与数字平台',
  },
  'chinh-sach-bao-mat-du-lieu': {
    color: '#047857',
    vi: 'Chính sách, Pháp lý & Dữ liệu',
    en: 'Policy, Privacy & Data',
    zh: '政策、隐私与数据合规',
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
  lang: SupportedLanguage,
): LocalizedMarketingNewsItem {
  const loc = lang === 'zh' ? rec.zh || rec.en || rec.vi : lang === 'en' ? rec.en || rec.vi : rec.vi;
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

export function getMarketingNewsList(lang: SupportedLanguage): LocalizedMarketingNewsItem[] {
  const catalog = rawCatalog as MarketingNewsCatalogFile;
  const items = Array.isArray(catalog?.items) ? catalog.items : [];
  return items
    .map((rec) => localizeRecord(rec, lang))
    .sort((a, b) => b.published_at.localeCompare(a.published_at));
}

export function getMarketingNewsBySlug(
  slug: string,
  lang: SupportedLanguage,
): LocalizedMarketingNewsItem | undefined {
  return getMarketingNewsList(lang).find((item) => item.slug === slug);
}

const bodyCache = new Map<string, MarketingNewsBodyPayload>();

export async function fetchMarketingNewsBody(
  slug: string,
  lang: SupportedLanguage,
): Promise<MarketingNewsBodyLocale | null> {
  try {
    let payload = bodyCache.get(slug);
    if (!payload) {
      const res = await fetch(`/news-content/${encodeURIComponent(slug)}.json`);
      if (!res.ok) return null;
      payload = (await res.json()) as MarketingNewsBodyPayload;
      bodyCache.set(slug, payload);
    }
    return lang === 'zh' ? payload.zh || payload.en || payload.vi : lang === 'en' ? payload.en || payload.vi : payload.vi;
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
  lang: SupportedLanguage,
  short = false,
): string {
  const m = CADENCE_META[cadence];
  if (short) return lang === 'zh' ? m.shortZh : lang === 'en' ? m.shortEn : m.shortVi;
  return lang === 'zh' ? m.zh : lang === 'en' ? m.en : m.vi;
}
