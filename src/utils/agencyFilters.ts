import { Agency, AgencyListItem, AgencyCity, AgencySize, AgencyType } from '../types';
import { normalizeVietnamese } from './search';

export interface TrilingualText {
  vi: string;
  en: string;
  zh: string;
}

export const CITY_OPTIONS: AgencyCity[] = ['TP.HCM', 'Hà Nội', 'Đà Nẵng', 'Toàn quốc'];

export const TYPE_OPTIONS: AgencyType[] = [
  'Global Network',
  'Local Independent',
  'Holding Group',
  'Regional Network',
];

export const SIZE_OPTIONS: AgencySize[] = ['Large (200+)', 'Mid-size (50–200)', 'Boutique (< 50)'];

export const HQ_OPTIONS = [
  { id: 'hcmc', label: { vi: 'TP. Hồ Chí Minh', en: 'Ho Chi Minh City', zh: '胡志明市' } },
  { id: 'hanoi', label: { vi: 'Hà Nội', en: 'Hanoi', zh: '河内' } },
  { id: 'danang', label: { vi: 'Đà Nẵng', en: 'Da Nang', zh: '岘港' } },
  { id: 'haiphong', label: { vi: 'Hải Phòng', en: 'Hai Phong', zh: '海防' } },
  { id: 'cantho', label: { vi: 'Cần Thơ', en: 'Can Tho', zh: '芹苴' } },
  { id: 'other', label: { vi: 'Tỉnh / Thành khác', en: 'Other Cities', zh: '其他城市' } },
] as const;
export type HqId = (typeof HQ_OPTIONS)[number]['id'];

export const ERA_OPTIONS = [
  { id: 'veteran', label: { vi: 'Lâu đời (Trước 2010)', en: 'Veteran (Pre-2010)', zh: '资深老牌（2010年前）' } },
  { id: 'established', label: { vi: 'Trưởng thành (2010–2017)', en: 'Established (2010–2017)', zh: '成熟发展（2010–2017）' } },
  { id: 'modern', label: { vi: 'Thế hệ mới (Từ 2018+)', en: 'Next-Gen (2018+)', zh: '新生代（2018年起）' } },
] as const;
export type EraId = (typeof ERA_OPTIONS)[number]['id'];

export const GROUP_OPTIONS = [
  { id: 'wpp', label: { vi: 'WPP (Ogilvy, VML, GroupM...)', en: 'WPP (Ogilvy, VML, GroupM...)', zh: 'WPP 集团（Ogilvy、VML、GroupM…）' } },
  { id: 'publicis', label: { vi: 'Publicis Groupe (Leo Burnett, Digitas...)', en: 'Publicis Groupe (Leo Burnett, Digitas...)', zh: '阳狮集团（Publicis Groupe）' } },
  { id: 'dentsu', label: { vi: 'Dentsu Group (Redder, Carat, Merkle...)', en: 'Dentsu Group (Redder, Carat, Merkle...)', zh: '电通集团（Dentsu Group）' } },
  { id: 'omnicom', label: { vi: 'Omnicom Group (TBWA, BBDO, OMD...)', en: 'Omnicom Group (TBWA, BBDO, OMD...)', zh: '宏盟集团（Omnicom Group）' } },
  { id: 'ipg', label: { vi: 'IPG (McCann, FCB, UM, Weber...)', en: 'IPG (McCann, FCB, UM, Weber...)', zh: '埃培智集团（IPG）' } },
  { id: 'vn-ecosystem', label: { vi: 'Hệ sinh thái Tập đoàn VN (VCCorp, VNG, FPT...)', en: 'Vietnam Conglomerates (VCCorp, VNG, FPT...)', zh: '越南本土生态集团（VCCorp、VNG、FPT…）' } },
  { id: 'independent', label: { vi: 'Độc lập (Independent)', en: 'Independent Agencies', zh: '独立代理机构' } },
] as const;
export type HoldingGroupId = (typeof GROUP_OPTIONS)[number]['id'];

export interface ServiceCluster {
  id: string;
  label: TrilingualText;
  keywords: string[];
}

export const SERVICE_CLUSTERS: ServiceCluster[] = [
  {
    id: 'seo',
    label: { vi: 'SEO & Tối ưu Tìm kiếm', en: 'SEO & Search Optimization', zh: 'SEO 与搜索优化' },
    keywords: ['seo', 'search', 'organic', 'geo', 'entity', 'google maps'],
  },
  {
    id: 'paid-ads',
    label: { vi: 'Quảng cáo Performance (Google/Meta/TikTok)', en: 'Performance Ads (Google/Meta/TikTok)', zh: '效果广告（Google/Meta/TikTok）' },
    keywords: ['performance', 'google ads', 'facebook ads', 'meta ads', 'tiktok ads', 'ppc', 'paid media', 'paid social', 'zalo ads', 'lead gen', 'conversion', 'user acquisition', 'quang cao'],
  },
  {
    id: 'ecommerce',
    label: { vi: 'Thương mại Điện tử & TikTok Shop', en: 'E-commerce & TikTok Shop', zh: '电商运营与 TikTok Shop' },
    keywords: ['e-commerce', 'ecommerce', 'tiktok shop', 'tsp', 'shopee', 'lazada', 'marketplace', 'livestream', 'live-commerce', 'social commerce', 'fulfillment', 'tmđt', 'thuong mai dien tu'],
  },
  {
    id: 'branding',
    label: { vi: 'Chiến lược & Nhận diện Thương hiệu', en: 'Brand Strategy & Identity', zh: '品牌战略与视觉识别' },
    keywords: ['brand strategy', 'brand identity', 'visual identity', 'logo', 'rebranding', 'naming', 'brand positioning', 'brand architecture', 'nhan dien thuong hieu', 'thuong hieu'],
  },
  {
    id: 'packaging',
    label: { vi: 'Thiết kế Bao bì & Ấn phẩm', en: 'Packaging & Print Collateral', zh: '包装与印刷设计' },
    keywords: ['packaging', 'bao bi', 'rigid box', 'print', 'catalogue', 'merchandise'],
  },
  {
    id: 'imc-creative',
    label: { vi: 'Chiến dịch IMC & Sáng tạo Big Idea', en: 'IMC & Creative Campaigns', zh: 'IMC 整合传播与创意战役' },
    keywords: ['imc', 'integrated', 'creative campaign', 'big idea', 'atl', 'creative direction', 'key visual', 'copywriting', 'sang tao'],
  },
  {
    id: 'social-kol',
    label: { vi: 'Social Media, KOL/KOC & MCN', en: 'Social Media, KOL/KOC & MCN', zh: '社媒、KOL/KOC 与 MCN' },
    keywords: ['kol', 'koc', 'influencer', 'mcn', 'creator', 'social media', 'seeding', 'community', 'fanpage', 'affiliate'],
  },
  {
    id: 'pr-crisis',
    label: { vi: 'PR Báo chí & Quản trị Khủng hoảng', en: 'Press PR & Crisis Comms', zh: '媒体公关与危机管理' },
    keywords: ['pr', 'public relations', 'press', 'crisis', 'reputation', 'media relations', 'csr', 'public affairs', 'government relations', 'bao chi', 'khung hoang'],
  },
  {
    id: 'media-ooh',
    label: { vi: 'Media Buying, TV, Radio & OOH/LED', en: 'Media Buying, TV, Radio & OOH/LED', zh: '媒介采买、广播电视与户外 LED' },
    keywords: ['ooh', 'dooh', 'billboard', 'pano', 'led', 'elevator', 'airport', 'transit', 'media buying', 'media planning', 'programmatic', 'tv ', 'radio', 'broadcast'],
  },
  {
    id: 'event-mice',
    label: { vi: 'Tổ chức Sự kiện, MICE & Triển lãm', en: 'Events, MICE & Exhibitions', zh: '活动策划、MICE 与展览' },
    keywords: ['event', 'mice', 'conference', 'gala', 'exhibition', 'festival', 'concert', 'seminar', 'su kien', 'hoi nghi'],
  },
  {
    id: 'trade-btl',
    label: { vi: 'Trade Marketing, BTL & Activation', en: 'Trade Marketing, BTL & Activation', zh: '渠道营销、BTL 与品牌激活' },
    keywords: ['activation', 'btl', 'trade marketing', 'posm', 'roadshow', 'sampling', 'merchandising', 'field', 'shopper', 'experiential'],
  },
  {
    id: 'tvc-video',
    label: { vi: 'Sản xuất TVC, Phim Doanh nghiệp & Ảnh', en: 'TVC, Corporate Film & Photography', zh: 'TVC、企业宣传片与商业摄影' },
    keywords: ['tvc', 'corporate film', 'video production', 'brand film', 'commercial', 'filming', 'photography', 'music video', 'production house', 'line production'],
  },
  {
    id: 'animation-vfx',
    label: { vi: '2D/3D Animation, Motion & VFX/CGI', en: '2D/3D Animation, Motion & VFX/CGI', zh: '2D/3D 动画、动效与 VFX/CGI' },
    keywords: ['animation', 'motion', 'vfx', 'cgi', '3d', '2d', 'explainer', 'ar/vr', 'game art'],
  },
  {
    id: 'web-ux',
    label: { vi: 'Thiết kế Website, App & UI/UX', en: 'Web, App & UI/UX Design', zh: '网站、应用与 UI/UX 设计' },
    keywords: ['website', 'web design', 'web dev', 'ui/ux', 'ux', 'landing page', 'app', 'jamstack', 'headless'],
  },
  {
    id: 'martech-crm',
    label: { vi: 'Martech, CRM, CDP & Automation', en: 'Martech, CRM, CDP & Automation', zh: 'Martech、CRM、CDP 与自动化' },
    keywords: ['martech', 'crm', 'cdp', 'automation', 'chatbot', 'saas', 'omnichannel', 'contact center', 'email marketing', 'loyalty'],
  },
  {
    id: 'research-data',
    label: { vi: 'Nghiên cứu Thị trường & Social Listening', en: 'Market Research & Social Listening', zh: '市场调研与社媒聆听' },
    keywords: ['market research', 'social listening', 'data analytics', 'intelligence', 'insights', 'consumer panel', 'audit', 'measurement', 'valuation'],
  },
];

export const SORT_OPTIONS = ['featured', 'relevance', 'name', 'oldest', 'size', 'services'] as const;
export type SortKey = (typeof SORT_OPTIONS)[number];
export type FlagKey = 'featured' | 'intern' | 'multiCity' | 'multiSpec';
export type MatchMode = 'any' | 'all';
export type ViewMode = 'grid' | 'list';
export type GroupKey = 'cat' | 'service' | 'city' | 'hq' | 'type' | 'size' | 'group' | 'era' | 'letter' | FlagKey;

export interface AgencyFilters {
  q: string;
  cat: string[];
  service: string[];
  city: string[];
  hq: string[];
  type: string[];
  size: string[];
  group: string[];
  era: string[];
  letter: string;
  mode: MatchMode;
  featured: boolean;
  intern: boolean;
  multiCity: boolean;
  multiSpec: boolean;
}

/** Nhóm lọc tính sẵn khi build (scripts/vite-content-split.ts), vì phép phân nhóm cần toàn bộ dữ liệu agency. */
export interface AgencyFacets {
  hqId: HqId;
  groupId: HoldingGroupId;
  serviceIds: string[];
}

export type AgencyCatalogItem = AgencyListItem & { facets: AgencyFacets };

export interface AgencyIndexEntry {
  agency: AgencyCatalogItem;
  hqId: HqId;
  eraId: EraId | null;
  groupId: HoldingGroupId;
  serviceIds: Set<string>;
  allCats: Set<string>;
  letter: string;
  multiCity: boolean;
  multiSpec: boolean;
  searchBlob: string;
  normName: string;
}

export interface SmartPreset {
  id: string;
  label: TrilingualText;
  description: TrilingualText;
  params: Record<string, string>;
}

export const SMART_PRESETS: SmartPreset[] = [
  {
    id: 'student-intern-global',
    label: { vi: 'Thực tập Big Global', en: 'Global Internships', zh: '跨国 4A 实习' },
    description: {
      vi: 'Các tập đoàn đa quốc gia có tuyển thực tập sinh',
      en: 'Global network agencies recruiting interns',
      zh: '招收实习生的跨国网络代理商',
    },
    params: { type: 'Global Network', intern: '1' },
  },
  {
    id: 'performance-ecom',
    label: { vi: 'Performance & TMĐT', en: 'Performance & E-com', zh: '效果广告与电商' },
    description: {
      vi: 'Agency mạnh về Paid Ads, TikTok Shop & sàn TMĐT',
      en: 'Agencies excelling in Paid Ads, TikTok Shop & E-commerce',
      zh: '擅长效果广告、TikTok Shop 与电商运营的机构',
    },
    params: { service: 'paid-ads,ecommerce' },
  },
  {
    id: 'branding-packaging',
    label: { vi: 'Branding & Bao bì', en: 'Branding & Packaging', zh: '品牌与包装设计' },
    description: {
      vi: 'Studio thiết kế nhận diện thương hiệu & bao bì',
      en: 'Visual identity & packaging design studios',
      zh: '品牌视觉识别与包装设计工作室',
    },
    params: { cat: 'branding-design', service: 'packaging' },
  },
  {
    id: 'kol-mcn',
    label: { vi: 'MCN, KOL & Livestream', en: 'MCN, KOL & Live', zh: 'MCN、达人与直播' },
    description: {
      vi: 'Mạng lưới Creator, booking KOL/KOC & Live Commerce',
      en: 'Creator networks, KOL/KOC booking & live commerce',
      zh: '达人网络、KOL/KOC 合作与直播电商',
    },
    params: { cat: 'social-kol-influencer' },
  },
  {
    id: 'tvc-vfx',
    label: { vi: 'TVC, Film & 3D/VFX', en: 'TVC, Film & 3D/VFX', zh: 'TVC、影视与 3D/VFX' },
    description: {
      vi: 'Production House, hoạt hình 2D/3D và kỹ xảo VFX',
      en: 'Production houses, 2D/3D animation & VFX studios',
      zh: '影视制作公司、2D/3D 动画与 VFX 工作室',
    },
    params: { cat: 'production-video' },
  },
  {
    id: 'martech-data',
    label: { vi: 'Martech, CRM & Data', en: 'Martech, CRM & Data', zh: 'Martech、CRM 与数据' },
    description: {
      vi: 'Nền tảng CRM, Automation, Social Listening & Nghiên cứu thị trường',
      en: 'CRM, Automation, Social Listening & Market Research',
      zh: 'CRM、营销自动化、社媒聆听与市场调研',
    },
    params: { service: 'martech-crm,research-data' },
  },
  {
    id: 'event-btl',
    label: { vi: 'Event, Activation & OOH', en: 'Event, BTL & OOH', zh: '活动、激活与户外' },
    description: {
      vi: 'Tổ chức sự kiện, kích hoạt điểm bán và quảng cáo ngoài trời',
      en: 'Event management, retail activation & outdoor media',
      zh: '活动策划、线下品牌激活与户外广告',
    },
    params: { cat: 'event-activation,media-ooh' },
  },
  {
    id: 'regional-hubs',
    label: { vi: 'Đà Nẵng & Tỉnh thành', en: 'Da Nang & Regional', zh: '岘港及区域机构' },
    description: {
      vi: 'Agency có trụ sở tại Đà Nẵng, Hải Phòng, Cần Thơ...',
      en: 'Agencies headquartered in Da Nang, Hai Phong, Can Tho...',
      zh: '总部位于岘港、海防、芹苴等地的区域机构',
    },
    params: { hq: 'danang,haiphong,cantho,other' },
  },
];

export const ALPHABET_LETTERS = [
  'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M',
  'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z', '0-9',
] as const;

export const splitParam = (v: string | null): string[] =>
  v
    ? v
        .split(',')
        .map((x) => x.trim())
        .filter(Boolean)
    : [];

export const sizeRank = (s: AgencySize): number =>
  s === 'Large (200+)' ? 0 : s === 'Mid-size (50–200)' ? 1 : 2;

export function classifyHq(hq: string): HqId {
  const n = normalizeVietnamese(hq);
  if (n.includes('hcm') || n.includes('ho chi minh') || n.includes('saigon')) return 'hcmc';
  if (n.includes('ha noi') || n.includes('hanoi')) return 'hanoi';
  if (n.includes('da nang') || n.includes('danang')) return 'danang';
  if (n.includes('hai phong')) return 'haiphong';
  if (n.includes('can tho')) return 'cantho';
  return 'other';
}

export function classifyEra(foundedYear?: number): EraId | null {
  if (!foundedYear) return null;
  if (foundedYear < 2010) return 'veteran';
  if (foundedYear <= 2017) return 'established';
  return 'modern';
}

export function classifyHoldingGroup(a: Agency): HoldingGroupId {
  const hay = normalizeVietnamese(`${a.parentGroup || ''} ${a.name} ${a.tags.join(' ')}`);
  if (/\bwpp\b|groupm|ogilvy|vml|mindshare|wavemaker|essencemediacom|burson|bates chi/.test(hay)) return 'wpp';
  if (/publicis|leo burnett|saatchi|starcom|zenith|performics|digitas|msl|prodigious/.test(hay)) return 'publicis';
  if (/dentsu|carat|iprospect|isobar|merkle/.test(hay)) return 'dentsu';
  if (/omnicom|tbwa|bbdo|\bddb\b|\bomd\b|\bphd\b|fleishman/.test(hay)) return 'omnicom';
  if (/\bipg\b|mccann|\bfcb\b|mullenlowe|mediabrands|initiative|weber shandwick|golin/.test(hay)) return 'ipg';
  if (
    a.agencyType === 'Holding Group' ||
    /vccorp|\bvng\b|\bfpt\b|viettel|datvietvac|younet|novaon|clever group|mvv|vtc|vtv|yeah1|appota/.test(hay)
  ) {
    return 'vn-ecosystem';
  }
  return 'independent';
}

export function classifyServices(a: Agency): Set<string> {
  const hay = normalizeVietnamese(
    `${a.services.join(' ')} ${a.servicesEn.join(' ')} ${a.tags.join(' ')} ${a.tagline} ${a.taglineEn} ${a.category} ${a.categoryEn}`,
  );
  const matched = new Set<string>();
  for (const cluster of SERVICE_CLUSTERS) {
    if (cluster.keywords.some((kw) => hay.includes(kw))) {
      matched.add(cluster.id);
    }
  }
  return matched;
}

export function getInitialLetter(name: string): string {
  const norm = normalizeVietnamese(name).replace(/[^a-z0-9]/g, '');
  if (!norm) return '0-9';
  const first = norm[0].toUpperCase();
  if (first >= 'A' && first <= 'Z') return first;
  return '0-9';
}

export function classifyAgency(agency: Agency): AgencyFacets {
  return {
    hqId: classifyHq(agency.headquarters),
    groupId: classifyHoldingGroup(agency),
    serviceIds: [...classifyServices(agency)],
  };
}

export function buildAgencyIndex(list: AgencyCatalogItem[]): AgencyIndexEntry[] {
  return list.map((agency) => {
    const normName = normalizeVietnamese(agency.name);
    const searchBlob = normalizeVietnamese(
      [
        agency.name, agency.tagline, agency.taglineEn, agency.excerpt, agency.excerptEn, agency.category, agency.categoryEn,
        agency.agencyType, ...agency.cities, agency.headquarters, agency.headquartersEn, ...agency.services,
        ...(agency.servicesEn || []), ...(agency.notableClients || []), agency.parentGroup, ...(agency.tags || []), agency.slug,
      ].map((part) => part || '').join(' '),
    );
    return {
      agency,
      hqId: agency.facets.hqId,
      eraId: classifyEra(agency.foundedYear),
      groupId: agency.facets.groupId,
      serviceIds: new Set(agency.facets.serviceIds),
      allCats: new Set<string>([agency.categorySlug, ...(agency.secondaryCategories || [])]),
      letter: getInitialLetter(agency.name),
      multiCity: agency.cities.length > 1 || agency.cities.includes('Toàn quốc'),
      multiSpec: Boolean(agency.secondaryCategories && agency.secondaryCategories.length > 0),
      searchBlob,
      normName,
    };
  });
}

export function scoreAgencyQuery(entry: AgencyIndexEntry, rawQuery: string): number {
  const q = rawQuery.trim();
  if (!q) return 1;
  const normQ = normalizeVietnamese(q);
  if (!normQ) return 1;

  if (entry.normName === normQ) return 120;
  if (entry.normName.startsWith(normQ)) return 90;
  if (entry.normName.includes(normQ)) return 70;
  if (entry.agency.slug.includes(normQ)) return 60;
  if (entry.searchBlob.includes(normQ)) return 40;

  const tokens = normQ.split(/\s+/).filter(Boolean);
  if (tokens.length > 1 && tokens.every((t) => entry.searchBlob.includes(t))) {
    const nameHits = tokens.filter((t) => entry.normName.includes(t)).length;
    return 25 + nameHits * 15;
  }
  return 0;
}

export function matchesAgencyFilters(
  entry: AgencyIndexEntry,
  filters: AgencyFilters,
  searchScore: number,
  skip?: GroupKey,
): boolean {
  if (searchScore <= 0) return false;

  const a = entry.agency;
  const checkMulti = (selected: string[], test: (val: string) => boolean) =>
    filters.mode === 'all' ? selected.every(test) : selected.some(test);

  if (skip !== 'cat' && filters.cat.length && !checkMulti(filters.cat, (c) => entry.allCats.has(c))) return false;
  if (skip !== 'service' && filters.service.length && !checkMulti(filters.service, (s) => entry.serviceIds.has(s))) return false;
  if (skip !== 'city' && filters.city.length && !checkMulti(filters.city, (c) => a.cities.includes(c as AgencyCity))) return false;
  if (skip !== 'hq' && filters.hq.length && !filters.hq.includes(entry.hqId)) return false;
  if (skip !== 'type' && filters.type.length && !filters.type.includes(a.agencyType)) return false;
  if (skip !== 'size' && filters.size.length && !filters.size.includes(a.companySize)) return false;
  if (skip !== 'group' && filters.group.length && !filters.group.includes(entry.groupId)) return false;
  if (skip !== 'era' && filters.era.length && (!entry.eraId || !filters.era.includes(entry.eraId))) return false;
  if (skip !== 'letter' && filters.letter && entry.letter !== filters.letter) return false;
  if (skip !== 'featured' && filters.featured && !a.featured) return false;
  if (skip !== 'intern' && filters.intern && !a.hiringInterns) return false;
  if (skip !== 'multiCity' && filters.multiCity && !entry.multiCity) return false;
  if (skip !== 'multiSpec' && filters.multiSpec && !entry.multiSpec) return false;

  return true;
}

export function buildPaginationRange(current: number, total: number): Array<number | 'ellipsis'> {
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }
  const pages: Array<number | 'ellipsis'> = [1];
  const left = Math.max(2, current - 1);
  const right = Math.min(total - 1, current + 1);

  if (left > 2) pages.push('ellipsis');
  for (let p = left; p <= right; p += 1) pages.push(p);
  if (right < total - 1) pages.push('ellipsis');
  pages.push(total);
  return pages;
}
