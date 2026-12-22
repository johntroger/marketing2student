import type { MarketingTool, ToolListItem } from '../../types';
import { normalizeVietnamese } from '../../utils/search';

/**
 * Bộ lọc & chỉ mục tìm kiếm nâng cao cho Sàn Công Cụ Martech (/cong-cu — 1.000+ công cụ).
 * Hỗ trợ đa chiều (Faceted Search): Nhóm công cụ, Tác vụ chuyên sâu (AND/OR), Chi phí,
 * Mức độ, Hệ sinh thái tích hợp, Quy mô đối tượng, Nền tảng, Cờ sinh viên & A–Z.
 */

export interface TrilingualText {
  vi: string;
  en: string;
  zh: string;
}

export type PlatformKey = 'web' | 'extension' | 'mobile' | 'desktop' | 'wordpress' | 'api';

export const PLATFORM_OPTIONS: { key: PlatformKey; vi: string; en: string; zh: string; test: RegExp }[] = [
  { key: 'web', vi: 'Web / Cloud', en: 'Web / Cloud', zh: 'Web / 云端', test: /web|cloud|browser|trình duyệt|portal|online|saas/i },
  { key: 'extension', vi: 'Tiện ích trình duyệt', en: 'Browser extension', zh: '浏览器插件', test: /extension|add-on|addon|tiện ích/i },
  { key: 'mobile', vi: 'Ứng dụng di động', en: 'Mobile app', zh: '移动应用', test: /ios|android|mobile|di động/i },
  { key: 'desktop', vi: 'Phần mềm máy tính', en: 'Desktop app', zh: '桌面客户端', test: /windows|macos|mac os|linux|desktop/i },
  { key: 'wordpress', vi: 'Plugin WordPress', en: 'WordPress plugin', zh: 'WordPress 插件', test: /wordpress/i },
  { key: 'api', vi: 'Có API / tích hợp', en: 'API / integrations', zh: '支持 API / 集成', test: /\bapi\b|sdk/i },
];

export type EcosystemKey = 'google' | 'meta-tiktok' | 'vn-commerce' | 'shopify' | 'wordpress' | 'crm-enterprise';

export const ECOSYSTEM_OPTIONS: { key: EcosystemKey; label: TrilingualText; test: RegExp }[] = [
  {
    key: 'google',
    label: { vi: 'Hệ sinh thái Google (GA4, Ads, Sheets)', en: 'Google Ecosystem (GA4, Ads, Sheets)', zh: 'Google 生态（GA4、Ads、Sheets）' },
    test: /\bgoogle\b|\bga4\b|\bgtm\b|looker|bigquery|youtube|search console|google sheets|google ads|google maps/i,
  },
  {
    key: 'meta-tiktok',
    label: { vi: 'Meta, Instagram & TikTok', en: 'Meta, Instagram & TikTok', zh: 'Meta、Instagram 与 TikTok' },
    test: /\bmeta\b|facebook|instagram|tiktok|reels|messenger|whatsapp|threads/i,
  },
  {
    key: 'vn-commerce',
    label: { vi: 'Zalo, Shopee & TMĐT Việt Nam', en: 'Zalo, Shopee & Vietnam E-com', zh: 'Zalo、Shopee 与越南电商生态' },
    test: /\bzalo\b|shopee|lazada|tiki|vietqr|momo|vnpay|ghn|ghtk|kiotviet|sapo|haravan|nhanh\.vn/i,
  },
  {
    key: 'shopify',
    label: { vi: 'Hệ sinh thái Shopify & DTC', en: 'Shopify & DTC Ecosystem', zh: 'Shopify 与 DTC 独立站生态' },
    test: /shopify|\bdtc\b|klaviyo|pagefly|gempages/i,
  },
  {
    key: 'wordpress',
    label: { vi: 'WordPress & WooCommerce', en: 'WordPress & WooCommerce', zh: 'WordPress 与 WooCommerce' },
    test: /wordpress|woocommerce|elementor|yoast|rank math|gutenberg/i,
  },
  {
    key: 'crm-enterprise',
    label: { vi: 'HubSpot, Salesforce & B2B Stack', en: 'HubSpot, Salesforce & B2B Stack', zh: 'HubSpot、Salesforce 与 B2B 栈' },
    test: /hubspot|salesforce|zoho|pipedrive|slack|linkedin|stripe|snowflake/i,
  },
];

export type AudienceKey = 'student-solo' | 'sme-startup' | 'agency-team' | 'enterprise' | 'academic-nckh';

export const AUDIENCE_OPTIONS: { key: AudienceKey; label: TrilingualText; test: RegExp }[] = [
  {
    key: 'student-solo',
    label: { vi: 'Sinh viên, Cá nhân & Freelancer', en: 'Students, Solo & Freelancers', zh: '学生、个人与自由职业者' },
    test: /sinh viên|cá nhân|freelancer|solo|creator|blogger|portfolio|người mới|beginner|student|indie/i,
  },
  {
    key: 'sme-startup',
    label: { vi: 'SME, Shop Online & Startup', en: 'SMEs, Online Shops & Startups', zh: '中小企业、网店与初创团队' },
    test: /\bsme\b|\bsmb\b|startup|shop online|cửa hàng nhỏ|doanh nghiệp nhỏ|doanh nghiệp vừa|small business/i,
  },
  {
    key: 'agency-team',
    label: { vi: 'Agency & Đội nhóm Marketing', en: 'Agencies & Marketing Teams', zh: '代理商与营销协作团队' },
    test: /agency|white-label|white label|đội ngũ|cộng tác|client report|team|nhóm|collaboration/i,
  },
  {
    key: 'enterprise',
    label: { vi: 'Tập đoàn & Enterprise', en: 'Enterprise & Large Brands', zh: '大型企业与跨国集团' },
    test: /enterprise|tập đoàn|doanh nghiệp lớn|chuỗi|đa quốc gia|fortune 500|hợp đồng năm/i,
  },
  {
    key: 'academic-nckh',
    label: { vi: 'Nghiên cứu Khoa học & Khóa luận', en: 'Academic Research & Theses', zh: '学术研究与毕业论文' },
    test: /khóa luận|luận văn|nckh|học thuật|apa 7|scopus|\bsem\b|spss|zotero|mendeley|bibtex|latex|journal|preprint|academic|thesis|statistical/i,
  },
];

export interface CapabilityCluster {
  id: string;
  label: TrilingualText;
  keywords: string[];
}

export const CAPABILITY_CLUSTERS: CapabilityCluster[] = [
  {
    id: 'keyword-content-seo',
    label: { vi: 'Từ khóa, Content SEO & AEO/GEO', en: 'Keywords, Content SEO & AEO/GEO', zh: '关键词、内容 SEO 与 AEO/GEO' },
    keywords: ['keyword', 'tu khoa', 'search intent', 'clustering', 'people also ask', 'aeo', 'geo', 'content seo', 'nlp', 'topical', 'serp', 'rank track'],
  },
  {
    id: 'technical-seo',
    label: { vi: 'Technical SEO, Audit & Tốc độ Web', en: 'Technical SEO, Audits & Speed', zh: '技术 SEO、站点审计与提速' },
    keywords: ['technical seo', 'crawler', 'site audit', 'core web vitals', 'pagespeed', 'schema', 'json-ld', 'hreflang', 'log file', 'broken link', 'cdn', 'caching', 'sitemap', 'redirect'],
  },
  {
    id: 'backlinks-pr',
    label: { vi: 'Backlink, Digital PR & Báo chí', en: 'Backlinks, Digital PR & Press', zh: '外链建设、数字公关与新闻稿' },
    keywords: ['backlink', 'link building', 'digital pr', 'press release', 'journalist', 'newsroom', 'haro', 'outreach', 'trust flow', 'earned media', 'media monitoring', 'thong cao'],
  },
  {
    id: 'web-analytics',
    label: { vi: 'Đo lường Web, GA4, UTM & Attribution', en: 'Web Analytics, GA4, UTM & Attribution', zh: '网站分析、GA4、UTM 与归因' },
    keywords: ['ga4', 'google analytics', 'tag manager', 'gtm', 'utm', 'attribution', 'privacy analytics', 'cookieless', 'mmp', 'mobile analytics', 'conversion api', 'capi', 'server-side'],
  },
  {
    id: 'cro-ux',
    label: { vi: 'Heatmap, Session Replay & A/B Testing', en: 'Heatmaps, Replay & A/B Testing', zh: '热图、会话回放与 A/B 测试' },
    keywords: ['heatmap', 'session replay', 'session recording', 'a/b test', 'ab test', 'experimentation', 'cro', 'feature flag', 'usability', 'ux research', 'card sorting', 'prototype test'],
  },
  {
    id: 'bi-etl',
    label: { vi: 'BI Dashboard, ETL & Kho dữ liệu', en: 'BI Dashboards, ETL & Warehouses', zh: 'BI 看板、ETL 与数据仓库' },
    keywords: ['dashboard', 'looker', 'power bi', 'tableau', 'etl', 'elt', 'reverse etl', 'bigquery', 'snowflake', 'sql', 'dbt', 'data visualization', 'client reporting', 'kpi'],
  },
  {
    id: 'crm-b2b',
    label: { vi: 'CRM, B2B Outbound & ABM', en: 'CRM, B2B Outbound & ABM', zh: 'CRM、B2B 获客与 ABM' },
    keywords: ['crm', 'b2b', 'outbound', 'cold email', 'abm', 'lead scoring', 'sales navigator', 'enrichment', 'prospecting', 'pipeline', 'proposal', 'e-signature', 'booking', 'scheduling'],
  },
  {
    id: 'email-newsletter',
    label: { vi: 'Email Marketing, Newsletter & SMTP', en: 'Email Marketing, Newsletters & SMTP', zh: '邮件营销、通讯订阅与发信接口' },
    keywords: ['email marketing', 'newsletter', 'deliverability', 'transactional email', 'smtp', 'email verification', 'spam', 'autoresponder', 'email builder', 'email api'],
  },
  {
    id: 'automation-nocode',
    label: { vi: 'Tự động hóa, No-Code & Chatbot', en: 'Workflow Automation, No-Code & Chatbots', zh: '流程自动化、无代码与机器人' },
    keywords: ['automation', 'workflow', 'no-code', 'ipaas', 'webhook', 'chatbot', 'live chat', 'shared inbox', 'helpdesk', 'omnichannel chat', 'whatsapp', 'zalo oa', 'scraping'],
  },
  {
    id: 'design-uiux',
    label: { vi: 'Thiết kế Đồ họa, UI/UX, 3D & Mockup', en: 'Graphic Design, UI/UX, 3D & Mockups', zh: '平面设计、UI/UX、3D 与样机' },
    keywords: ['graphic design', 'ui/ux', 'vector', 'mockup', '3d', 'infographic', 'presentation', 'pitch deck', 'whiteboard', 'wireframe', 'flowchart', 'color palette', 'font', 'svg', 'icons', 'image compression'],
  },
  {
    id: 'video-audio',
    label: { vi: 'Video, Livestream, Podcast & Stock', en: 'Video, Livestream, Podcast & Stock', zh: '视频剪辑、直播、播客与正版素材' },
    keywords: ['video', 'screen recording', 'livestream', 'podcast', 'audio', 'stock', 'music', 'sfx', 'motion', 'thumbnail', 'youtube', 'webinar'],
  },
  {
    id: 'social-listening',
    label: { vi: 'Lập lịch Social, Listening & Soi Ads', en: 'Social Scheduling, Listening & Ad Spy', zh: '社媒排期、舆情聆听与广告情报' },
    keywords: ['social', 'scheduling', 'social listening', 'ad spy', 'ad library', 'swipe file', 'link in bio', 'url shortener', 'qr code', 'hashtag', 'community', 'reddit'],
  },
  {
    id: 'paid-affiliate',
    label: { vi: 'Quảng cáo Paid Ads, Local SEO & Affiliate', en: 'Paid Ads, Local SEO & Affiliate', zh: '付费广告、本地 SEO 与联盟营销' },
    keywords: ['google ads', 'meta ads', 'tiktok ads', 'ppc', 'programmatic', 'dsp', 'native ads', 'retargeting', 'click fraud', 'product feed', 'affiliate', 'local seo', 'google maps', 'gbp'],
  },
  {
    id: 'ecommerce-ops',
    label: { vi: 'Vận hành TMĐT, Landing Page & POS/Ship', en: 'E-com Ops, Landing Pages & Fulfillment', zh: '电商运营、落地页与收银履约' },
    keywords: ['e-commerce', 'ecommerce', 'landing page', 'page builder', 'pos', 'fulfillment', 'logistics', 'shipping', 'payment', 'vietqr', 'pod', 'print on demand', 'upsell', 'popup', 'courses', 'lms'],
  },
  {
    id: 'retention-loyalty',
    label: { vi: 'CDP, Loyalty, Referral & Đánh giá', en: 'CDP, Loyalty, Referrals & Reviews', zh: 'CDP、会员积分、裂变与评价' },
    keywords: ['cdp', 'loyalty', 'referral', 'review', 'ugc', 'nps', 'csat', 'push notification', 'sms marketing', 'onboarding', 'product tour', 'customer success', 'e-voucher', 'giveaway'],
  },
  {
    id: 'research-academic',
    label: { vi: 'Nghiên cứu Thị trường, Khảo sát & NCKH', en: 'Market Research, Surveys & Academic', zh: '市场研究、问卷调查与学术统计' },
    keywords: ['market research', 'survey', 'form builder', 'statistics', 'spss', 'smartpls', 'qualitative', 'citation', 'apa 7', 'doi', 'dataset', 'macroeconomics', 'trade map', 'benchmark', 'report'],
  },
];

/** Công cụ có ưu đãi chính thức cho sinh viên / giáo dục (email trường, gói Education, giá sinh viên, sandbox miễn phí). Cập nhật 2026-12-22. */
export const EDU_PERK_SLUGS = new Set<string>([
  'figma', 'figjam-figma', 'notion-ai', 'power-bi-desktop', 'tableau-public', 'piktochart', 'framer', 'jotform', 'shopify',
  'webflow', 'smartpls', 'qualtrics', 'misa-amis-crm', 'miro', 'kahoot', 'vnpay-merchant', 'clipchamp',
  'adobe-creative-cloud-pro', 'envato', 'salesforce-trailhead', 'kobotoolbox', 'zoom-workplace',
  'google-sheets', 'microsoft-excel', 'prolific', 'stata',
  // Đợt mở rộng 1.000+ công cụ (2026-12-22)
  'qlik-sense', 'google-merchandise-demo-ga4', 'coda-io', 'sketch-app', 'final-cut-pro', 'lucidchart',
  'protopie', 'squarespace-commerce', 'twilio-sendgrid', 'overleaf-latex', 'condens-ux', 'trademap-itc',
  'gpower-stats', 'unpaywall-extension', 'doaj-journals', 'osf-open-science', 'kaggle-datasets',
]);

/** Công cụ có học viện / khóa học / chứng chỉ miễn phí chính chủ. Cập nhật 2026-12-22. */
export const FREE_CERT_SLUGS = new Set<string>([
  'semrush', 'hubspot-crm', 'amplitude', 'hootsuite', 'tiktok-shop-seller-center', 'meta-ads-manager',
  'google-ads-manager', 'tiktok-ads-manager', 'brightlocal', 'braze', 'brandcamp-vn', 'tiki-seller-center',
  'salesforce-trailhead', 'google-skillshop', 'zendesk', 'google-analytics-4',
  // Đợt mở rộng 1.000+ công cụ (2026-12-22)
  'hubspot-academy', 'semrush-academy', 'meta-blueprint', 'tiktok-academy', 'linkedin-marketing-labs',
  'coursera-google-digital-marketing', 'pendo', 'mode-analytics', 'dbt-labs', 'the-trade-desk',
  'stackadapt', 'kaggle-datasets', 'mailshake',
]);

export const PRICING_OPTIONS = ['Miễn phí 100%', 'Freemium', 'Mã nguồn mở', 'Dùng thử / Trả phí'] as const;
export const LEVEL_OPTIONS = ['Cơ bản', 'Trung bình', 'Nâng cao'] as const;
export const SORT_OPTIONS = ['featured', 'relevance', 'free_first', 'newest', 'name', 'name_desc'] as const;
export type SortKey = (typeof SORT_OPTIONS)[number];
export type FlagKey = 'picks' | 'edu' | 'cert' | 'vn';
export type ViewMode = 'grid' | 'list';
export type MatchMode = 'any' | 'all';
export type GroupKey = 'cat' | 'cap' | 'pricing' | 'level' | 'eco' | 'aud' | 'platform' | FlagKey | 'letter';

export const ALPHABET_LETTERS = [
  'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M',
  'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z', '#',
] as const;

export interface ToolFilters {
  q: string;
  cat: string[];
  cap: string[];
  capMode: MatchMode;
  pricing: string[];
  level: string[];
  eco: string[];
  aud: string[];
  platform: string[];
  picks: boolean;
  edu: boolean;
  cert: boolean;
  vn: boolean;
  letter: string;
}

export interface SmartToolPreset {
  id: string;
  label: TrilingualText;
  params: Record<string, string>;
  accent?: 'brand' | 'emerald' | 'rose' | 'indigo' | 'amber';
}

export const SMART_TOOL_PRESETS: SmartToolPreset[] = [
  {
    id: 'student-free',
    label: { vi: 'Đồ án 0đ (Cơ bản)', en: '0-Cost Beginner Stack', zh: '零成本入门套件' },
    params: { pricing: 'Miễn phí 100%,Mã nguồn mở', level: 'Cơ bản' },
    accent: 'emerald',
  },
  {
    id: 'make-in-vn',
    label: { vi: 'Make-in-VN', en: 'Make-in-VN', zh: '越南本土工具' },
    params: { cat: 'vietnam-martech' },
    accent: 'rose',
  },
  {
    id: 'free-certs',
    label: { vi: 'Chứng chỉ làm CV', en: 'Free Certs for CV', zh: '免费认证证书' },
    params: { cert: '1' },
    accent: 'amber',
  },
  {
    id: 'thesis-nckh',
    label: { vi: 'Khóa luận & NCKH', en: 'Thesis & Academic', zh: '毕业论文与科研' },
    params: { aud: 'academic-nckh' },
    accent: 'indigo',
  },
  {
    id: 'seo-free',
    label: { vi: 'SEO & Content 0đ', en: 'Free SEO & Content', zh: '免费 SEO 与内容' },
    params: { cat: 'seo-keyword-research', pricing: 'Miễn phí 100%,Freemium,Mã nguồn mở' },
    accent: 'brand',
  },
  {
    id: 'shopify-dtc',
    label: { vi: 'Hệ Shopify DTC', en: 'Shopify DTC Stack', zh: 'Shopify DTC 生态' },
    params: { eco: 'shopify' },
    accent: 'brand',
  },
  {
    id: 'chrome-ext',
    label: { vi: 'Chrome Extensions', en: 'Chrome Extensions', zh: '浏览器插件' },
    params: { platform: 'extension' },
    accent: 'brand',
  },
  {
    id: 'nocode-auto',
    label: { vi: 'No-Code & Tự động hóa', en: 'No-Code & Automation', zh: '无代码与自动化' },
    params: { cap: 'automation-nocode' },
    accent: 'brand',
  },
];

export function getToolPlatforms(tool: MarketingTool): PlatformKey[] {
  const src = tool.platforms || '';
  return PLATFORM_OPTIONS.filter((p) => p.test.test(src)).map((p) => p.key);
}

/** Giao diện hoặc nội dung dùng được bằng tiếng Việt (công cụ Make-in-VN, hoặc mô tả ghi rõ giao diện tiếng Việt). */
export function hasVietnameseUI(tool: MarketingTool): boolean {
  const s = (tool.vietnameseSupport || '').toLowerCase();
  if (/giao diện[^.;]{0,25}(tiếng anh|english)/.test(s) && !/giao diện[^.;]{0,25}tiếng việt/.test(s)) return false;
  return (
    tool.categorySlug === 'vietnam-martech' ||
    /(100\s*%\s*tiếng việt|giao diện[^.;]{0,40}tiếng việt|việt hóa|tiếng việt (đầy đủ|hoàn toàn))/.test(s)
  );
}

export const hasEduPerk = (tool: Pick<MarketingTool, 'slug'>) => EDU_PERK_SLUGS.has(tool.slug);
export const hasFreeCert = (tool: Pick<MarketingTool, 'slug'>) => FREE_CERT_SLUGS.has(tool.slug);

/** Nhóm lọc tính sẵn khi build (scripts/vite-content-split.ts), vì phép phân nhóm cần toàn bộ dữ liệu công cụ. */
export interface ToolFacets {
  platforms: PlatformKey[];
  ecosystems: EcosystemKey[];
  audiences: AudienceKey[];
  capabilities: string[];
  vn: boolean;
}

export type MartechListItem = ToolListItem & { facets: ToolFacets };

export interface IndexedTool extends ToolFacets {
  tool: MartechListItem;
  edu: boolean;
  cert: boolean;
  letter: string;
  normName: string;
  normSlug: string;
  normTags: string;
  normText: string;
}

function getInitialLetter(name: string): string {
  const clean = normalizeVietnamese(name).replace(/[^a-z0-9]/g, '');
  const first = clean[0]?.toUpperCase() || '#';
  return /^[A-Z]$/.test(first) ? first : '#';
}

function toolSearchText(tool: ToolListItem): string {
  return [
    tool.name,
    tool.tagline,
    tool.taglineEn || '',
    tool.taglineZh || '',
    tool.excerpt,
    tool.excerptEn || '',
    tool.excerptZh || '',
    tool.category,
    tool.pricing,
    tool.pricingDetail || '',
    tool.studentTip || '',
    tool.platforms || '',
    tool.tags.join(' '),
  ].join(' ');
}

export function classifyTool(tool: MarketingTool): ToolFacets {
  const combinedRaw = toolSearchText(tool);
  const normText = normalizeVietnamese(combinedRaw);

  const platforms = getToolPlatforms(tool);
  const ecosystems = ECOSYSTEM_OPTIONS.filter((e) => e.test.test(combinedRaw)).map((e) => e.key);
  const audiences = AUDIENCE_OPTIONS.filter((a) => a.test.test(combinedRaw)).map((a) => a.key);
  const capabilities = CAPABILITY_CLUSTERS.filter((c) =>
    c.keywords.some((kw) => normText.includes(normalizeVietnamese(kw))),
  ).map((c) => c.id);

  // Ensure every tool maps to at least one capability cluster via its primary category
  if (capabilities.length === 0) {
    const catFallback: Record<string, string> = {
      'seo-keyword-research': 'keyword-content-seo',
      'analytics-tracking': 'web-analytics',
      'design-video-ai': 'design-uiux',
      'social-ads-research': 'social-listening',
      'crm-email-automation': 'crm-b2b',
      'ecommerce-landing-page': 'ecommerce-ops',
      'market-research-academic': 'research-academic',
      'performance-ads-affiliate': 'paid-affiliate',
      'pr-event-influencer': 'backlinks-pr',
      'b2b-cdp-retention': 'retention-loyalty',
      'vietnam-martech': 'ecommerce-ops',
    };
    const fb = catFallback[tool.categorySlug];
    if (fb) capabilities.push(fb);
  }

  // Ensure every tool has at least one audience bucket based on pricing/level
  if (audiences.length === 0) {
    if (tool.pricing === 'Miễn phí 100%' || tool.pricing === 'Mã nguồn mở' || tool.level === 'Cơ bản') {
      audiences.push('student-solo');
    } else if (tool.level === 'Nâng cao') {
      audiences.push('enterprise');
    } else {
      audiences.push('sme-startup');
    }
  }

  return { platforms, ecosystems, audiences, capabilities, vn: hasVietnameseUI(tool) };
}

export function buildToolIndex(tools: MartechListItem[]): IndexedTool[] {
  return tools.map((tool) => ({
    ...tool.facets,
    tool,
    edu: hasEduPerk(tool),
    cert: hasFreeCert(tool),
    letter: getInitialLetter(tool.name),
    normName: normalizeVietnamese(tool.name),
    normSlug: normalizeVietnamese(tool.slug.replace(/-/g, ' ')),
    normTags: normalizeVietnamese(tool.tags.join(' ')),
    normText: normalizeVietnamese(toolSearchText(tool)),
  }));
}

/** Chấm điểm độ khớp tìm kiếm (0 = không khớp) hỗ trợ tiếng Việt không dấu, tiếng Anh & tiếng Trung. */
export function scoreToolQuery(idx: IndexedTool, rawQuery: string): number {
  const trimmed = rawQuery.trim();
  if (!trimmed) return 1;

  const qLower = trimmed.toLowerCase();
  const normQ = normalizeVietnamese(trimmed);
  const tokens = normQ.split(/\s+/).filter(Boolean);

  // Support CJK direct substring search
  const hasCjk = /[\u4e00-\u9fff]/.test(trimmed);
  if (hasCjk) {
    const zhHay = `${idx.tool.name} ${idx.tool.taglineZh || ''} ${idx.tool.excerptZh || ''} ${idx.tool.tags.join(' ')}`.toLowerCase();
    if (zhHay.includes(qLower)) return 80;
    return 0;
  }

  let score = 0;
  if (idx.normName === normQ) score += 140;
  else if (idx.normName.startsWith(normQ)) score += 95;
  else if (idx.normName.includes(normQ)) score += 65;

  if (idx.normSlug.includes(normQ)) score += 40;
  if (idx.normTags.includes(normQ)) score += 35;
  if (idx.normText.includes(normQ)) score += 20;

  if (score === 0 && tokens.length > 1) {
    if (tokens.every((tk) => idx.normText.includes(tk))) {
      score = 25;
      if (tokens.every((tk) => idx.normName.includes(tk) || idx.normTags.includes(tk))) {
        score = 55;
      }
    }
  }

  return score;
}

export function matchesToolFilters(
  f: IndexedTool,
  filters: ToolFilters,
  searchOk: boolean,
  skip?: GroupKey,
): boolean {
  const t = f.tool;
  if (!searchOk) return false;
  if (skip !== 'cat' && filters.cat.length && !filters.cat.includes(t.categorySlug)) return false;
  if (skip !== 'cap' && filters.cap.length) {
    const ok =
      filters.capMode === 'all'
        ? filters.cap.every((c) => f.capabilities.includes(c))
        : filters.cap.some((c) => f.capabilities.includes(c));
    if (!ok) return false;
  }
  if (skip !== 'pricing' && filters.pricing.length && !filters.pricing.includes(t.pricing)) return false;
  if (skip !== 'level' && filters.level.length && !filters.level.includes(t.level)) return false;
  if (skip !== 'eco' && filters.eco.length && !filters.eco.some((e) => f.ecosystems.includes(e as EcosystemKey))) return false;
  if (skip !== 'aud' && filters.aud.length && !filters.aud.some((a) => f.audiences.includes(a as AudienceKey))) return false;
  if (skip !== 'platform' && filters.platform.length && !filters.platform.some((p) => f.platforms.includes(p as PlatformKey))) return false;
  if (skip !== 'picks' && filters.picks && !t.featured) return false;
  if (skip !== 'edu' && filters.edu && !f.edu) return false;
  if (skip !== 'cert' && filters.cert && !f.cert) return false;
  if (skip !== 'vn' && filters.vn && !f.vn) return false;
  if (skip !== 'letter' && filters.letter && f.letter !== filters.letter) return false;
  return true;
}

export const splitParam = (v: string | null) =>
  v
    ? v
        .split(',')
        .map((x) => x.trim())
        .filter(Boolean)
    : [];

export const freeRank = (p: string) => (p === 'Miễn phí 100%' ? 0 : p === 'Mã nguồn mở' ? 1 : p === 'Freemium' ? 2 : 3);

export function buildPaginationRange(current: number, total: number): (number | '…')[] {
  const pages: (number | '…')[] = [];
  for (let i = 1; i <= total; i++) {
    if (i === 1 || i === total || Math.abs(i - current) <= 1) pages.push(i);
    else if (pages[pages.length - 1] !== '…') pages.push('…');
  }
  return pages;
}
