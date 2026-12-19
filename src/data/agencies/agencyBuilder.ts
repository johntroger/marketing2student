import { Agency, AgencyCategorySlug, AgencyCity, AgencySize, AgencyType } from '../../types';

const CATEGORY_MAP: Record<AgencyCategorySlug, { vi: string; en: string }> = {
  'creative-integrated': {
    vi: 'Creative & Truyền thông Tích hợp (IMC)',
    en: 'Creative & Integrated (IMC)',
  },
  'digital-performance': {
    vi: 'Digital & Performance Marketing',
    en: 'Digital & Performance',
  },
  'pr-communications': {
    vi: 'PR & Quan hệ Công chúng',
    en: 'PR & Communications',
  },
  'media-ooh': {
    vi: 'Media Booking & OOH',
    en: 'Media Buying & OOH',
  },
  'branding-design': {
    vi: 'Branding & Thiết kế Thương hiệu',
    en: 'Branding & Design',
  },
  'seo-content': {
    vi: 'SEO & Content Marketing',
    en: 'SEO & Content Marketing',
  },
  'social-kol-influencer': {
    vi: 'Social Media & KOL / Influencer',
    en: 'Social & Influencer Marketing',
  },
  'event-activation': {
    vi: 'Event & Brand Activation',
    en: 'Event & Activation',
  },
  'production-video': {
    vi: 'Production House & TVC',
    en: 'Production House & TVC',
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
  'Toàn quốc': 'Nationwide',
};

export interface AgencySeed {
  id: number;
  slug: string;
  name: string;
  tagline: string;
  taglineEn: string;
  excerpt: string;
  excerptEn: string;
  description?: string;
  descriptionEn?: string;
  categorySlug: AgencyCategorySlug;
  secondaryCategories?: AgencyCategorySlug[];
  agencyType?: AgencyType;
  cities: AgencyCity[];
  headquarters: string;
  companySize: AgencySize;
  foundedYear?: number;
  officialUrl: string;
  services: string[];
  servicesEn?: string[];
  notableClients?: string[];
  strengths: string[];
  strengthsEn?: string[];
  studentOpportunity?: string;
  studentOpportunityEn?: string;
  hiringInterns?: boolean;
  featured?: boolean;
  tags: string[];
}

export function buildAgency(seed: AgencySeed): Agency {
  const cat = CATEGORY_MAP[seed.categorySlug];
  const hqEn = HQ_EN_MAP[seed.headquarters] ?? seed.headquarters;
  return {
    id: seed.id,
    slug: seed.slug,
    name: seed.name,
    tagline: seed.tagline,
    taglineEn: seed.taglineEn,
    excerpt: seed.excerpt,
    excerptEn: seed.excerptEn,
    description: seed.description ?? seed.excerpt,
    descriptionEn: seed.descriptionEn ?? seed.excerptEn,
    category: cat.vi,
    categoryEn: cat.en,
    categorySlug: seed.categorySlug,
    secondaryCategories: seed.secondaryCategories,
    agencyType: seed.agencyType ?? 'Local Independent',
    cities: seed.cities,
    headquarters: seed.headquarters,
    headquartersEn: hqEn,
    companySize: seed.companySize,
    foundedYear: seed.foundedYear,
    officialUrl: seed.officialUrl,
    services: seed.services,
    servicesEn: seed.servicesEn ?? seed.services,
    notableClients: seed.notableClients ?? ['Doanh nghiệp nội địa & nhãn hàng đa ngành tại Việt Nam'],
    strengths: seed.strengths,
    strengthsEn: seed.strengthsEn ?? seed.strengths,
    studentOpportunity:
      seed.studentOpportunity ??
      `Phù hợp cho sinh viên thực tập các vị trí Account, Creative, Content và vận hành chiến dịch tại ${seed.name}.`,
    studentOpportunityEn:
      seed.studentOpportunityEn ??
      `Great internship environment for students pursuing Account, Creative, Content, and campaign roles at ${seed.name}.`,
    hiringInterns: seed.hiringInterns ?? true,
    featured: seed.featured,
    tags: seed.tags,
    verifiedAt: '2026-12-19',
  };
}
