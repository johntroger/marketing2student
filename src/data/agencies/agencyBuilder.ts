import { Agency, AgencyCategorySlug, AgencyCity, AgencySize, AgencyType } from '../../types';

const CATEGORY_MAP: Record<AgencyCategorySlug, { vi: string; en: string; zh: string }> = {
  'creative-integrated': {
    vi: 'Creative & Truyền thông Tích hợp (IMC)',
    en: 'Creative & Integrated (IMC)',
    zh: '创意与整合营销传播（IMC）',
  },
  'digital-performance': {
    vi: 'Digital & Performance Marketing',
    en: 'Digital & Performance',
    zh: '数字营销与效果广告',
  },
  'pr-communications': {
    vi: 'PR & Quan hệ Công chúng',
    en: 'PR & Communications',
    zh: '公关与企业传播',
  },
  'media-ooh': {
    vi: 'Media Booking & OOH',
    en: 'Media Buying & OOH',
    zh: '媒介策划与户外广告（OOH）',
  },
  'branding-design': {
    vi: 'Branding & Thiết kế Thương hiệu',
    en: 'Branding & Design',
    zh: '品牌策划与视觉设计',
  },
  'seo-content': {
    vi: 'SEO & Content Marketing',
    en: 'SEO & Content Marketing',
    zh: 'SEO 与内容营销',
  },
  'social-kol-influencer': {
    vi: 'Social Media & KOL / Influencer',
    en: 'Social & Influencer Marketing',
    zh: '社媒运营与 KOL / 达人营销',
  },
  'event-activation': {
    vi: 'Event & Brand Activation',
    en: 'Event & Activation',
    zh: '活动策划与品牌激活',
  },
  'production-video': {
    vi: 'Production House & TVC',
    en: 'Production House & TVC',
    zh: '影视制作与 TVC',
  },
};

const HQ_EN_MAP: Record<string, string> = {
  'TP.HCM': 'Ho Chi Minh City',
  'Hà Nội': 'Hanoi',
  'Đà Nẵng': 'Da Nang',
  'Cần Thơ': 'Can Tho',
  'Hải Phòng': 'Hai Phong',
  'Nha Trang': 'Nha Trang',
  'Bình Dương': 'Binh Duong',
  'Đồng Nai': 'Dong Nai',
  'Huế': 'Hue',
  'Vũng Tàu': 'Vung Tau',
  'Toàn quốc': 'Nationwide',
};

const HQ_ZH_MAP: Record<string, string> = {
  'TP.HCM': '胡志明市',
  'Hà Nội': '河内',
  'Đà Nẵng': '岘港',
  'Cần Thơ': '芹苴',
  'Hải Phòng': '海防',
  'Nha Trang': '芽庄',
  'Bình Dương': '平阳',
  'Đồng Nai': '同奈',
  'Huế': '顺化',
  'Vũng Tàu': '头顿',
  'Toàn quốc': '全国',
};

export interface AgencySeed {
  id: number;
  slug: string;
  name: string;
  tagline: string;
  taglineEn: string;
  taglineZh?: string;
  excerpt: string;
  excerptEn: string;
  excerptZh?: string;
  description?: string;
  descriptionEn?: string;
  descriptionZh?: string;
  categorySlug: AgencyCategorySlug;
  secondaryCategories?: AgencyCategorySlug[];
  agencyType?: AgencyType;
  cities: AgencyCity[];
  headquarters: string;
  companySize: AgencySize;
  foundedYear?: number;
  parentGroup?: string;
  officialUrl: string;
  services: string[];
  servicesEn?: string[];
  servicesZh?: string[];
  notableClients?: string[];
  strengths: string[];
  strengthsEn?: string[];
  strengthsZh?: string[];
  studentOpportunity?: string;
  studentOpportunityEn?: string;
  studentOpportunityZh?: string;
  hiringInterns?: boolean;
  featured?: boolean;
  tags: string[];
}

export function buildAgency(seed: AgencySeed): Agency {
  const cat = CATEGORY_MAP[seed.categorySlug];
  const hqEn = HQ_EN_MAP[seed.headquarters] ?? seed.headquarters;
  const hqZh = HQ_ZH_MAP[seed.headquarters] ?? seed.headquarters;
  return {
    id: seed.id,
    slug: seed.slug,
    name: seed.name,
    tagline: seed.tagline,
    taglineEn: seed.taglineEn,
    taglineZh: seed.taglineZh,
    excerpt: seed.excerpt,
    excerptEn: seed.excerptEn,
    excerptZh: seed.excerptZh,
    description: seed.description ?? seed.excerpt,
    descriptionEn: seed.descriptionEn ?? seed.excerptEn,
    descriptionZh: seed.descriptionZh ?? seed.excerptZh,
    category: cat.vi,
    categoryEn: cat.en,
    categoryZh: cat.zh,
    categorySlug: seed.categorySlug,
    secondaryCategories: seed.secondaryCategories,
    agencyType: seed.agencyType ?? 'Local Independent',
    cities: seed.cities,
    headquarters: seed.headquarters,
    headquartersEn: hqEn,
    headquartersZh: hqZh,
    companySize: seed.companySize,
    foundedYear: seed.foundedYear,
    parentGroup: seed.parentGroup,
    officialUrl: seed.officialUrl,
    services: seed.services,
    servicesEn: seed.servicesEn ?? seed.services,
    servicesZh: seed.servicesZh,
    notableClients: seed.notableClients ?? ['Doanh nghiệp nội địa & nhãn hàng đa ngành tại Việt Nam'],
    strengths: seed.strengths,
    strengthsEn: seed.strengthsEn ?? seed.strengths,
    strengthsZh: seed.strengthsZh,
    studentOpportunity:
      seed.studentOpportunity ??
      `Phù hợp cho sinh viên thực tập các vị trí Account, Creative, Content và vận hành chiến dịch tại ${seed.name}.`,
    studentOpportunityEn:
      seed.studentOpportunityEn ??
      `Great internship environment for students pursuing Account, Creative, Content, and campaign roles at ${seed.name}.`,
    studentOpportunityZh:
      seed.studentOpportunityZh ??
      `适合关注客户管理、创意策划、内容运营及项目执行实习岗位的学生加入 ${seed.name}。`,
    hiringInterns: seed.hiringInterns ?? true,
    featured: seed.featured,
    tags: seed.tags,
    verifiedAt: '2026-12-21',
  };
}
