import type {
  CaseStudyAcademicCategoryId,
  CaseStudyEraId,
  CaseStudyOutcome,
  CaseStudyScope,
  CaseStudyListItem,
} from '../types';
import { getCaseStudyEraId, getCaseStudyMilestoneYear } from '../data/caseStudyMeta';
import { normalizeVietnamese } from './search';

export interface TrilingualLabel {
  vi: string;
  en: string;
  zh: string;
}

export const SCOPE_OPTIONS: { id: CaseStudyScope; label: TrilingualLabel }[] = [
  { id: 'vietnam-asia', label: { vi: 'Việt Nam & Châu Á', en: 'Vietnam & Asia', zh: '越南与亚洲' } },
  { id: 'global', label: { vi: 'Kinh điển Thế giới', en: 'Global Classics', zh: '全球经典' } },
];

export const OUTCOME_OPTIONS: { id: CaseStudyOutcome; label: TrilingualLabel }[] = [
  { id: 'iconic_success', label: { vi: 'Thành công biểu tượng', en: 'Iconic Success', zh: '标杆成功' } },
  { id: 'turnaround', label: { vi: 'Lội ngược dòng', en: 'Turnaround', zh: '逆转翻盘' } },
  { id: 'classic_failure', label: { vi: 'Thất bại & Tái cấu trúc', en: 'Failure & Restructuring', zh: '失败与重组' } },
];

export const REGION_OPTIONS = [
  { id: 'vietnam', label: { vi: 'Việt Nam', en: 'Vietnam', zh: '越南' } },
  { id: 'us-na', label: { vi: 'Mỹ & Bắc Mỹ', en: 'US & North America', zh: '美国与北美' } },
  { id: 'europe', label: { vi: 'Châu Âu', en: 'Europe', zh: '欧洲' } },
  { id: 'japan', label: { vi: 'Nhật Bản', en: 'Japan', zh: '日本' } },
  { id: 'korea', label: { vi: 'Hàn Quốc', en: 'South Korea', zh: '韩国' } },
  { id: 'china', label: { vi: 'Trung Quốc', en: 'China', zh: '中国' } },
  { id: 'sea-india', label: { vi: 'Đông Nam Á & Ấn Độ', en: 'SEA & India', zh: '东南亚与印度' } },
  { id: 'global-multi', label: { vi: 'Đa quốc gia / Toàn cầu', en: 'Global / Multi-Market', zh: '全球 / 多市场' } },
] as const;
export type RegionId = (typeof REGION_OPTIONS)[number]['id'];

export interface FacetCluster {
  id: string;
  label: TrilingualLabel;
  keywords: string[];
}

export const INDUSTRY_CLUSTERS: FacetCluster[] = [
  {
    id: 'fmcg-beverage',
    label: { vi: 'FMCG, Đồ uống & Thực phẩm', en: 'FMCG, Food & Beverage', zh: '快消、食品与饮料' },
    keywords: [
      'fmcg', 'do uong', 'thuc pham', 'beverage', 'drink', 'food', 'sua', 'dairy', 'milk', 'bia', 'beer',
      'banh keo', 'snack', 'confectionery', 'gia vi', 'nuoc mam', 'nuoc cham', 'mi an lien', 'noodle',
      'ca phe hoa tan', 'tra dong chai', 'nuoc ngot', 'nuoc khoang', 'bot giat', 'cham soc gia dinh',
      'household', 'cpg', 'soft drink', 'soda', 'chocolate', 'ice cream', 'kem', 'ruou', 'vodka', 'spirits',
      'thuoc la', 'tobacco', 'nuoc tang luc', 'energy drink',
    ],
  },
  {
    id: 'fnb-qsr',
    label: { vi: 'F&B, Chuỗi Cà phê & QSR', en: 'F&B, Cafes & QSR', zh: '餐饮、咖啡连锁与快餐' },
    keywords: [
      'f&b', 'qsr', 'thuc an nhanh', 'fast food', 'nha hang', 'restaurant', 'chuoi ca phe', 'coffee chain',
      'tra sua', 'milk tea', 'pizza', 'ga ran', 'burger', 'lau', 'hotpot', 'am thuc', 'cafe', 'dining',
    ],
  },
  {
    id: 'retail-ecommerce',
    label: { vi: 'Bán lẻ, Siêu thị & TMĐT', en: 'Retail & E-commerce', zh: '零售、商超与电商' },
    keywords: [
      'ban le', 'retail', 'tmdt', 'thuong mai dien tu', 'e-commerce', 'ecommerce', 'sieu thi', 'supermarket',
      'grocery', 'trung tam thuong mai', 'mall', 'dien may', 'electronics retail', 'nha thuoc', 'pharmacy',
      'me & be', 'me va be', 'cua hang tien loi', 'convenience', 'marketplace', 'shoppertainment', 'social commerce',
      'noi that', 'furniture', 'do choi', 'toy', 'gia dung', 'homeware', 'pet', 'thu cung', 'sach', 'bookstore',
    ],
  },
  {
    id: 'tech-saas-ai',
    label: { vi: 'Công nghệ, SaaS, AI & App', en: 'Tech, SaaS, AI & Apps', zh: '科技、SaaS、AI 与应用' },
    keywords: [
      'cong nghe', 'technology', 'tech', 'saas', 'phan mem', 'software', 'ai', 'tri tue nhan tao', 'cloud',
      'app', 'ung dung', 'mang xa hoi', 'social media', 'search', 'tim kiem', 'vien thong', 'telecom',
      'dien thoai', 'smartphone', 'phan cung', 'hardware', 'semiconductor', 'ban dan', 'chip', 'cybersecurity',
      'developer', 'edtech', 'giao duc', 'education', 'superapp', 'super-app', 'drone', 'camera',
    ],
  },
  {
    id: 'finance-fintech',
    label: { vi: 'Tài chính, Ngân hàng & Fintech', en: 'Finance, Banking & Fintech', zh: '金融、银行与金融科技' },
    keywords: [
      'tai chinh', 'finance', 'ngan hang', 'bank', 'fintech', 'vi dien tu', 'e-wallet', 'thanh toan', 'payment',
      'bao hiem', 'insurance', 'the tin dung', 'credit card', 'dau tu', 'investment', 'asset management',
      'crypto', 'bnpl', 'brokerage', 'chung khoan', 'financial',
    ],
  },
  {
    id: 'fashion-luxury',
    label: { vi: 'Thời trang, Xa xỉ & Thể thao', en: 'Fashion, Luxury & Sportswear', zh: '时尚、奢侈品与运动服饰' },
    keywords: [
      'thoi trang', 'fashion', 'xa xi', 'luxury', 'giay', 'footwear', 'sneaker', 'trang suc', 'jewelry',
      'dong ho', 'watch', 'kinh mat', 'eyewear', 'tui xach', 'handbag', 'the thao', 'sportswear', 'athleisure',
      'apparel', 'may mac', 'luggage', 'vali', 'outdoor',
    ],
  },
  {
    id: 'beauty-personal-care',
    label: { vi: 'Mỹ phẩm & Chăm sóc cá nhân', en: 'Beauty & Personal Care', zh: '美妆与个人护理' },
    keywords: [
      'my pham', 'beauty', 'cosmetic', 'skincare', 'cham soc da', 'cham soc ca nhan', 'personal care',
      'dau goi', 'shampoo', 'xa phong', 'soap', 'nuoc hoa', 'perfume', 'fragrance', 'cao rau', 'shaving',
      'rang mieng', 'oral care', 'kem danh rang', 'toothpaste', 'haircare', 'makeup',
    ],
  },
  {
    id: 'auto-mobility',
    label: { vi: 'Ô tô, Xe máy & Di chuyển', en: 'Automotive & Mobility', zh: '汽车、两轮车与出行' },
    keywords: [
      'o to', 'automotive', 'auto', 'xe dien', 'ev', 'xe may', 'motorcycle', 'goi xe', 'ride-hailing',
      'mobility', 'taxi', 'lop xe', 'tire', 'van tai', 'transport', 'giao thong', 'xe tai', 'truck',
    ],
  },
  {
    id: 'media-gaming-sports',
    label: { vi: 'Giải trí, Media, Game & Thể thao', en: 'Media, Gaming & Sports', zh: '文娱、媒体、游戏与体育' },
    keywords: [
      'giai tri', 'entertainment', 'media', 'truyen thong', 'bao chi', 'publishing', 'streaming', 'phim',
      'film', 'cinema', 'am nhac', 'music', 'game', 'gaming', 'esports', 'sports', 'the thao chuyen nghiep',
      'news', 'tin tuc', 'broadcast', 'podcast', 'creator', 'ip', 'anime', 'character',
    ],
  },
  {
    id: 'travel-hospitality',
    label: { vi: 'Hàng không, Du lịch & Khách sạn', en: 'Aviation, Travel & Hospitality', zh: '航空、旅游与酒店' },
    keywords: [
      'hang khong', 'aviation', 'airline', 'du lich', 'travel', 'tourism', 'khach san', 'hotel', 'hospitality',
      'nghi duong', 'resort', 'ota', 'booking', 'luu tru', 'accommodation', 'theme park', 'cong vien',
    ],
  },
  {
    id: 'b2b-industrial',
    label: { vi: 'B2B, Logistics, Công nghiệp & BĐS', en: 'B2B, Logistics, Industrial & Real Estate', zh: 'B2B、物流、工业与地产' },
    keywords: [
      'b2b', 'logistics', 'giao hang', 'shipping', 'delivery', 'chuyen phat', 'express', 'cong nghiep',
      'industrial', 'tu van', 'consulting', 'advisory', 'bat dong san', 'real estate', 'coworking',
      'nang luong', 'energy', 'dau khi', 'oil', 'may moc', 'machinery', 'nong nghiep', 'agriculture',
      'hang hai', 'maritime', 'vat lieu', 'materials', 'san xuat', 'manufacturing', 'enterprise',
    ],
  },
  {
    id: 'healthcare-nonprofit',
    label: { vi: 'Y tế, Dược phẩm & Phi lợi nhuận', en: 'Healthcare, Pharma & Nonprofit', zh: '医疗、制药与公益组织' },
    keywords: [
      'y te', 'healthcare', 'health', 'duoc', 'pharma', 'vaccine', 'suc khoe', 'wellness', 'fitness',
      'phi loi nhuan', 'nonprofit', 'ngo', 'cong dong', 'charity', 'tu thien', 'moi truong', 'conservation',
      'public safety', 'an toan cong cong', 'medical', 'dinh duong y hoc',
    ],
  },
];

export const FRAMEWORK_CLUSTERS: FacetCluster[] = [
  {
    id: 'stp-positioning',
    label: { vi: 'STP, Định vị & Tái định vị', en: 'STP, Positioning & Repositioning', zh: 'STP、品牌定位与重塑' },
    keywords: ['stp', 'positioning', 'repositioning', 'dinh vi', 'blue ocean', 'category creation', 'challenger', 'segmentation', 'differentiation', 'niche'],
  },
  {
    id: 'brand-assets',
    label: { vi: 'Tài sản Thương hiệu & Mental Availability', en: 'Brand Equity & Mental Availability', zh: '品牌资产与心智显著度' },
    keywords: ['brand equity', 'distinctive brand', 'mental availability', 'byron sharp', 'sonic', 'packaging', 'brand architecture', 'heritage', 'rebrand', 'brand identity', 'mascot', 'archetype'],
  },
  {
    id: 'insight-purpose',
    label: { vi: 'Consumer Insight, Cảm xúc & Purpose', en: 'Consumer Insight, Emotion & Purpose', zh: '消费者洞察、情感与使命营销' },
    keywords: ['insight', 'emotional', 'purpose', 'storytelling', 'cultural', 'tension', 'activism', 'sustainability', 'esg', 'trust', 'authenticity'],
  },
  {
    id: 'imc-viral-pr',
    label: { vi: 'IMC, Viral, PR & Newsjacking', en: 'IMC, Viral, PR & Newsjacking', zh: 'IMC、病毒传播、公关与热点借势' },
    keywords: ['imc', 'viral', 'earned media', 'pr', 'newsjacking', 'real-time', 'super bowl', 'cannes', 'guerrilla', 'stunt', 'music marketing', 'ooh', 'product placement', 'sponsorship', 'co-branding'],
  },
  {
    id: '4ps-pricing-retail',
    label: { vi: '4Ps, Định giá, Bao bì & Bán lẻ', en: '4Ps, Pricing, Packaging & Retail', zh: '4Ps、定价、包装与零售' },
    keywords: ['4ps', 'pricing', 'edlp', 'freemium', 'razor-and-blade', 'unbundling', 'distribution', 'retail', 'omnichannel', 'supply chain', 'vertical integration', 'private label', 'scarcity', 'drop', 'loss-leader', 'merchandising'],
  },
  {
    id: 'plg-freemium',
    label: { vi: 'PLG, Growth Loop & Referral', en: 'PLG, Growth Loops & Referrals', zh: '产品驱动增长（PLG）与裂变' },
    keywords: ['plg', 'product-led', 'referral', 'growth loop', 'flywheel', 'network effect', 'seo', 'inbound', 'self-serve', 'waitlist', 'freemium', 'data-driven', 'a/b testing', 'personalization', 'algorithm'],
  },
  {
    id: 'community-ugc-social',
    label: { vi: 'Cộng đồng, UGC & Influencer', en: 'Community, UGC & Influencers', zh: '社区运营、UGC 与达人营销' },
    keywords: ['community', 'ugc', 'user-generated', 'influencer', 'kol', 'koc', 'creator', 'tribal', 'co-creation', 'word-of-mouth', 'wom', 'social-first', 'fandom', 'affiliate'],
  },
  {
    id: 'behavioral-gamification',
    label: { vi: 'Tâm lý Hành vi & Gamification', en: 'Behavioral Economics & Gamification', zh: '行为经济学与游戏化' },
    keywords: ['behavioral', 'gamification', 'streak', 'blind box', 'ikea effect', 'habit', 'nudg', 'loss aversion', 'variable ratio', 'peak-end', 'psychology', 'retention', 'loyalty'],
  },
  {
    id: 'b2b-ingredient',
    label: { vi: 'B2B, Ingredient Branding & Thought Leadership', en: 'B2B, Ingredient Branding & Thought Leadership', zh: 'B2B、成分品牌与思想领导力' },
    keywords: ['b2b', 'ingredient branding', 'thought leadership', 'enterprise', 'developer', 'ecosystem', 'platform', 'b2b2c', 'account-based', 'saas'],
  },
  {
    id: 'glocalization',
    label: { vi: 'Bản địa hóa (Glocalization)', en: 'Glocalization & Localization', zh: '本土化与全球化适配' },
    keywords: ['glocalization', 'localization', 'hyper-local', 'ban dia', 'local', 'regional', 'provincial'],
  },
  {
    id: 'crisis-turnaround',
    label: { vi: 'Khủng hoảng PR, Thất bại & Tái cấu trúc', en: 'Crisis Comms, Failures & Turnarounds', zh: '公关危机、失败教训与逆转重组' },
    keywords: ['crisis', 'recall', 'boycott', 'backlash', 'myopia', 'turnaround', 'restructuring', 'over-extension', 'unit economics', 'governance', 'fraud', 'failure', 'transparency', 'apology'],
  },
  {
    id: 'business-model-innovation',
    label: { vi: 'Đổi mới Mô hình Kinh doanh & IP', en: 'Business Model & IP Innovation', zh: '商业模式创新与 IP 生态' },
    keywords: ['business model', 'subscription', 'd2c', 'dtc', 'ip', 'transmedia', 'disrupt', 'innovation', 'open innovation', 'membership', 'super-app', 'servitization'],
  },
];

export const SORT_OPTIONS = ['curated', 'relevance', 'newest', 'oldest', 'brand-az', 'brand-za'] as const;
export type SortKey = (typeof SORT_OPTIONS)[number];
export type MatchMode = 'any' | 'all';
export type ViewMode = 'grid' | 'list';
export type FilterGroupKey = 'scope' | 'region' | 'era' | 'cat' | 'outcome' | 'industry' | 'fw' | 'letter';

export interface CaseStudyFilters {
  q: string;
  scope: CaseStudyScope[];
  region: RegionId[];
  era: CaseStudyEraId[];
  cat: CaseStudyAcademicCategoryId[];
  outcome: CaseStudyOutcome[];
  industry: string[];
  fw: string[];
  letter: string;
  mode: MatchMode;
}

export interface SmartPreset {
  id: string;
  label: TrilingualLabel;
  description: TrilingualLabel;
  params: Partial<Record<'scope' | 'region' | 'era' | 'cat' | 'outcome' | 'industry' | 'fw', string>>;
}

export const SMART_PRESETS: SmartPreset[] = [
  {
    id: 'vn-classics',
    label: { vi: 'Việt Nam Kinh điển', en: 'Vietnam Classics', zh: '越南经典案例' },
    description: {
      vi: 'Toàn bộ chiến dịch & bài học thương hiệu nổi bật tại thị trường Việt Nam',
      en: 'Iconic brand campaigns and retail/tech lessons from Vietnam',
      zh: '越南市场最具代表性的品牌战役与商业案例',
    },
    params: { region: 'vietnam' },
  },
  {
    id: 'failures-crisis',
    label: { vi: 'Thất bại & Khủng hoảng', en: 'Failures & Crises', zh: '失败与危机教训' },
    description: {
      vi: 'Các cú ngã tỷ đô, sai lầm định vị và bài học xử lý khủng hoảng PR',
      en: 'Billion-dollar blunders, positioning misses & PR crisis lessons',
      zh: '十亿美元级失误、定位偏差与公关危机复盘',
    },
    params: { outcome: 'classic_failure' },
  },
  {
    id: 'turnarounds',
    label: { vi: 'Lội ngược dòng', en: 'Turnarounds', zh: '逆转翻盘' },
    description: {
      vi: 'Những cuộc giải cứu thương hiệu từ bờ vực phá sản đến dẫn đầu thị trường',
      en: 'Historic brand turnarounds from crisis back to market leadership',
      zh: '从危机边缘重返行业巅峰的经典逆转战役',
    },
    params: { outcome: 'turnaround' },
  },
  {
    id: 'imc-cannes',
    label: { vi: 'IMC, Viral & Cannes', en: 'IMC, Viral & Cannes', zh: 'IMC、病毒传播与戛纳' },
    description: {
      vi: 'Chiến dịch truyền thông tích hợp bùng nổ Earned Media & giải Cannes Lions',
      en: 'Breakthrough IMC, viral campaigns & Cannes Lions Grand Prix winners',
      zh: '刷屏级整合传播与戛纳狮子全场大奖案例',
    },
    params: { cat: 'imc-viral' },
  },
  {
    id: 'tech-saas-plg',
    label: { vi: 'Tech, SaaS & PLG', en: 'Tech, SaaS & PLG', zh: '科技、SaaS 与 PLG' },
    description: {
      vi: 'Tăng trưởng dựa trên sản phẩm, hiệu ứng mạng lưới và nền tảng AI/Cloud',
      en: 'Product-led growth, network effects & global AI/Cloud platforms',
      zh: '产品驱动增长、网络效应与全球 AI/云平台案例',
    },
    params: { industry: 'tech-saas-ai' },
  },
  {
    id: 'asia-champions',
    label: { vi: 'Châu Á Đột phá', en: 'Asia Champions', zh: '亚洲标杆品牌' },
    description: {
      vi: 'Nhật Bản, Hàn Quốc, Trung Quốc, ĐNÁ & Ấn Độ chinh phục thế giới',
      en: 'Japan, Korea, China, SEA & India champions scaling globally',
      zh: '日本、韩国、中国、东南亚及印度领军品牌',
    },
    params: { region: 'japan,korea,china,sea-india' },
  },
  {
    id: 'pre-2000-classics',
    label: { vi: 'Kinh điển Thế kỷ 20', en: '20th-Century Classics', zh: '20 世纪奠基经典' },
    description: {
      vi: 'Những chiến dịch đặt nền móng giáo trình Marketing trước năm 2000',
      en: 'Foundational textbook campaigns launched before the year 2000',
      zh: '2000 年以前奠定现代营销教科书的传奇战役',
    },
    params: { era: 'pre-2000' },
  },
  {
    id: 'luxury-beauty',
    label: { vi: 'Luxury, Thời trang & Beauty', en: 'Luxury, Fashion & Beauty', zh: '奢侈品、时尚与美妆' },
    description: {
      vi: 'Nghệ thuật khan hiếm, cộng đồng sneaker và định vị ngành làm đẹp',
      en: 'Scarcity moats, sneaker culture & prestige beauty positioning',
      zh: '稀缺护城河、潮流球鞋文化与美妆品牌定位',
    },
    params: { industry: 'fashion-luxury,beauty-personal-care' },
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

export function classifyRegion(item: CaseStudyListItem): RegionId {
  const hay = normalizeVietnamese(`${item.countryOrRegion} ${item.countryOrRegionEn || ''}`);
  if (/\bviet nam\b|\bvietnam\b/.test(hay)) return 'vietnam';
  if (/\bnhat ban\b|\bjapan\b/.test(hay)) return 'japan';
  if (/\bhan quoc\b|\bsouth korea\b|\bkorea\b/.test(hay)) return 'korea';
  if (/\btrung quoc\b|\bchina\b|\bdai loan\b|\btaiwan\b|\bhong kong\b/.test(hay)) return 'china';
  if (
    /\bdong nam a\b|\bsoutheast asia\b|\bphilippines\b|\bindonesia\b|\bsingapore\b|\bmalaysia\b|\bthai lan\b|\bthailand\b|\ban do\b|\bindia\b/.test(
      hay
    )
  ) {
    return 'sea-india';
  }
  if (
    /\bmy\b|\bhoa ky\b|\busa\b|\bu\.s\.\b|\bunited states\b|\bcanada\b|\bbac my\b|\bnorth america\b|\baustralia\b|\buc\b/.test(
      hay
    )
  ) {
    return 'us-na';
  }
  if (
    /\bphap\b|\bfrance\b|\bduc\b|\bgermany\b|\banh\b|\bvuong quoc anh\b|\buk\b|\bunited kingdom\b|\bbritain\b|\bthuy dien\b|\bsweden\b|\bthuy si\b|\bswitzerland\b|\by\b|\bitaly\b|\bdan mach\b|\bdenmark\b|\btay ban nha\b|\bspain\b|\bha lan\b|\bnetherlands\b|\bchau au\b|\beurope\b|\bireland\b|\bpalau\b/.test(
      hay
    )
  ) {
    return 'europe';
  }
  return item.scope === 'vietnam-asia' ? 'sea-india' : 'global-multi';
}

function escapeRegex(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function hasKeywordMatch(hay: string, kw: string): boolean {
  if (kw.length <= 3 && /^[a-z0-9]+$/.test(kw)) {
    return new RegExp(`\\b${escapeRegex(kw)}\\b`).test(hay);
  }
  return hay.includes(kw);
}

export function classifyIndustries(item: CaseStudyListItem): Set<string> {
  const hay = normalizeVietnamese(`${item.industry} ${item.industryEn || ''}`);
  const matched = new Set<string>();
  for (const cluster of INDUSTRY_CLUSTERS) {
    if (cluster.keywords.some((kw) => hasKeywordMatch(hay, kw))) {
      matched.add(cluster.id);
    }
  }
  if (matched.size === 0) {
    const fallbackHay = normalizeVietnamese(`${item.brand} ${item.title} ${item.titleEn || ''}`);
    for (const cluster of INDUSTRY_CLUSTERS) {
      if (cluster.keywords.some((kw) => hasKeywordMatch(fallbackHay, kw))) {
        matched.add(cluster.id);
      }
    }
  }
  if (matched.size === 0) {
    if (item.academicCategorySlug === 'digital-growth-data') matched.add('tech-saas-ai');
    else matched.add('fmcg-beverage');
  }
  return matched;
}

export function classifyFrameworks(item: CaseStudyListItem): Set<string> {
  const hay = normalizeVietnamese(
    `${item.frameworksUsed.join(' ')} ${item.academicCategorySlug} ${item.outcome === 'classic_failure' ? 'failure crisis' : item.outcome === 'turnaround' ? 'turnaround' : ''}`
  );
  const matched = new Set<string>();
  for (const cluster of FRAMEWORK_CLUSTERS) {
    if (cluster.keywords.some((kw) => hasKeywordMatch(hay, kw))) {
      matched.add(cluster.id);
    }
  }
  if (matched.size === 0) {
    const fallbackMap: Record<CaseStudyAcademicCategoryId, string> = {
      'stp-tai-dinh-vi': 'stp-positioning',
      'thuong-hieu-insight': 'insight-purpose',
      'imc-viral': 'imc-viral-pr',
      'chien-luoc-4ps': '4ps-pricing-retail',
      'digital-growth-data': 'plg-freemium',
      'khung-hoang-that-bai': 'crisis-turnaround',
    };
    matched.add(fallbackMap[item.academicCategorySlug]);
  }
  return matched;
}

export function extractBrandLetter(brand: string): string {
  const norm = normalizeVietnamese(brand).replace(/^[^a-z0-9]+/, '');
  if (!norm) return '0-9';
  const ch = norm[0].toUpperCase();
  return ch >= 'A' && ch <= 'Z' ? ch : '0-9';
}

export interface IndexedCaseStudy {
  item: CaseStudyListItem;
  year: number;
  era: CaseStudyEraId;
  region: RegionId;
  industries: Set<string>;
  frameworks: Set<string>;
  letter: string;
  normBrand: string;
  normTitle: string;
  normFrameworks: string;
  searchText: string;
}

export function buildCaseStudyIndex(items: CaseStudyListItem[]): IndexedCaseStudy[] {
  return items.map((item) => {
    const normBrand = normalizeVietnamese(item.brand);
    const normTitle = normalizeVietnamese(`${item.title} ${item.titleEn || ''} ${item.titleZh || ''}`);
    const normFrameworks = normalizeVietnamese(item.frameworksUsed.join(' '));
    const searchText = normalizeVietnamese(
      `${item.brand} ${item.title} ${item.titleEn || ''} ${item.titleZh || ''} ${item.executiveSummary} ${item.executiveSummaryEn || ''} ${item.executiveSummaryZh || ''} ${item.industry} ${item.industryEn || ''} ${item.industryZh || ''} ${item.countryOrRegion} ${item.countryOrRegionEn || ''} ${item.countryOrRegionZh || ''} ${item.frameworksUsed.join(' ')} ${item.eraOrYear} ${item.slug}`
    );
    return {
      item,
      year: getCaseStudyMilestoneYear(item),
      era: getCaseStudyEraId(item),
      region: (item.facets?.region as RegionId | undefined) ?? classifyRegion(item),
      industries: item.facets ? new Set(item.facets.industries) : classifyIndustries(item),
      frameworks: item.facets ? new Set(item.facets.frameworks) : classifyFrameworks(item),
      letter: extractBrandLetter(item.brand),
      normBrand,
      normTitle,
      normFrameworks,
      searchText,
    };
  });
}

export function scoreCaseStudyQuery(
  idx: IndexedCaseStudy,
  normQuery: string,
  tokens: string[]
): number {
  if (!normQuery) return 1;
  let score = 0;

  if (idx.normBrand === normQuery) score += 120;
  else if (idx.normBrand.startsWith(normQuery)) score += 85;
  else if (idx.normBrand.includes(normQuery)) score += 65;

  if (idx.normTitle.startsWith(normQuery)) score += 60;
  else if (idx.normTitle.includes(normQuery)) score += 45;

  if (idx.normFrameworks.includes(normQuery) || idx.item.slug.includes(normQuery)) score += 32;
  if (score === 0 && idx.searchText.includes(normQuery)) score += 20;

  if (score === 0 && tokens.length > 1) {
    if (tokens.every((t) => idx.searchText.includes(t))) {
      score += 18;
    }
  }
  return score;
}

export function matchesCaseStudyFilters(
  idx: IndexedCaseStudy,
  filters: CaseStudyFilters,
  excludeGroup?: FilterGroupKey
): boolean {
  if (filters.q.trim()) {
    const normQ = normalizeVietnamese(filters.q);
    const tokens = normQ.split(/\s+/).filter(Boolean);
    if (scoreCaseStudyQuery(idx, normQ, tokens) <= 0) return false;
  }

  if (excludeGroup !== 'scope' && filters.scope.length > 0) {
    if (!filters.scope.includes(idx.item.scope)) return false;
  }

  if (excludeGroup !== 'region' && filters.region.length > 0) {
    if (!filters.region.includes(idx.region)) return false;
  }

  if (excludeGroup !== 'era' && filters.era.length > 0) {
    if (!filters.era.includes(idx.era)) return false;
  }

  if (excludeGroup !== 'cat' && filters.cat.length > 0) {
    if (!filters.cat.includes(idx.item.academicCategorySlug)) return false;
  }

  if (excludeGroup !== 'outcome' && filters.outcome.length > 0) {
    if (!filters.outcome.includes(idx.item.outcome)) return false;
  }

  if (excludeGroup !== 'industry' && filters.industry.length > 0) {
    const matched = filters.industry.some((id) => idx.industries.has(id));
    if (!matched) return false;
  }

  if (excludeGroup !== 'fw' && filters.fw.length > 0) {
    const matched =
      filters.mode === 'all'
        ? filters.fw.every((id) => idx.frameworks.has(id))
        : filters.fw.some((id) => idx.frameworks.has(id));
    if (!matched) return false;
  }

  if (excludeGroup !== 'letter' && filters.letter) {
    if (idx.letter !== filters.letter) return false;
  }

  return true;
}

export function buildPaginationRange(current: number, total: number): (number | 'ellipsis')[] {
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }
  const pages: (number | 'ellipsis')[] = [1];
  const left = Math.max(2, current - 1);
  const right = Math.min(total - 1, current + 1);

  if (left > 2) pages.push('ellipsis');
  for (let p = left; p <= right; p += 1) pages.push(p);
  if (right < total - 1) pages.push('ellipsis');
  pages.push(total);
  return pages;
}
