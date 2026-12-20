export type NewsCadence = 'daily' | 'weekly' | 'monthly' | 'yearly';

export type MarketingNewsFocusTag =
  | 'thi-truong-tieu-dung'
  | 'quang-cao-truyen-thong'
  | 'thuong-hieu-chien-dich'
  | 'ai-martech'
  | 'thuong-mai-dien-tu-social'
  | 'seo-content-nen-tang'
  | 'chinh-sach-bao-mat-du-lieu';

export interface LocalizedNewsKpi {
  label: string;
  value: string;
  change?: string;
  trend?: 'up' | 'down' | 'neutral';
}

export type ArticleChartType =
  | 'line'
  | 'area'
  | 'bar'
  | 'grouped_bar'
  | 'stacked_bar'
  | 'combo'
  | 'horizontal_bar'
  | 'donut';

export interface LocalizedChartSeries {
  name: string;
  style?: 'bar' | 'line';
  axis?: 'left' | 'right';
  values: Array<number | null>;
}

export interface LocalizedArticleChartSpec {
  id: string;
  type: ArticleChartType;
  title: string;
  subtitle?: string;
  unit: string;
  x_labels: string[];
  series: LocalizedChartSeries[];
  reference_line?: { value: number; label: string };
  source: string;
  as_of: string;
}

export interface NewsCitation {
  url: string;
  title: string;
  publisher: string;
  accessed_at: string;
  published_at?: string;
}

export interface NewsFaqItem {
  q: string;
  a: string;
}

export interface NewsQuizLocale {
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  diagnosticTag?: string;
}

export interface NewsLocaleMeta {
  title: string;
  excerpt: string;
  tldr: string;
  seo_title?: string;
  seo_description?: string;
  featured_image_alt?: string;
  featured_image_caption?: string;
  kpi_strip: LocalizedNewsKpi[];
}

export interface MarketingNewsCatalogRecord {
  slug: string;
  published_at: string;
  reading_minutes: number;
  author_name: string;
  featured_image?: string;
  cadence: NewsCadence;
  period_key: string;
  period_range: { from: string; to: string };
  focus_tags: MarketingNewsFocusTag[];
  chart_count: number;
  vi: NewsLocaleMeta;
  en: NewsLocaleMeta;
  zh?: NewsLocaleMeta;
}

export interface MarketingNewsCatalogFile {
  generated_at: string;
  count: number;
  items: MarketingNewsCatalogRecord[];
}

export interface LocalizedMarketingNewsItem {
  slug: string;
  published_at: string;
  reading_minutes: number;
  author_name: string;
  featured_image?: string;
  featured_image_alt?: string;
  featured_image_caption?: string;
  cadence: NewsCadence;
  period_key: string;
  period_range: { from: string; to: string };
  focus_tags: MarketingNewsFocusTag[];
  chart_count: number;
  title: string;
  excerpt: string;
  tldr: string;
  seo_title?: string;
  seo_description?: string;
  kpi_strip: LocalizedNewsKpi[];
}

export interface MarketingNewsBodyLocale {
  body_html: string;
  charts: LocalizedArticleChartSpec[];
  faq: NewsFaqItem[];
  citations: NewsCitation[];
  quiz?: NewsQuizLocale;
}

export interface MarketingNewsBodyPayload {
  slug: string;
  vi: MarketingNewsBodyLocale;
  en: MarketingNewsBodyLocale;
  zh?: MarketingNewsBodyLocale;
}
