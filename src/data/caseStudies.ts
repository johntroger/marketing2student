import type { CaseStudyAcademicCategoryId, CaseStudyCategoryInfo, MarketingCaseStudy } from '../types';
import { vietnamAsiaSuccessCases } from './case-studies/vietnamAsiaSuccess';
import { globalClassicsCases } from './case-studies/globalClassics';
import { failuresAndCrisisCases } from './case-studies/failuresAndCrisis';

export const CASE_STUDY_CATEGORIES: CaseStudyCategoryInfo[] = [
  {
    id: 'stp-tai-dinh-vi',
    slug: 'stp-tai-dinh-vi',
    name: 'STP & Tái định vị thương hiệu',
    nameEn: 'STP & Brand Repositioning',
    shortName: 'STP & Định vị',
    shortNameEn: 'STP & Positioning',
    description: 'Phân khúc thị trường, chọn khách hàng mục tiêu, định vị và làm mới nhận diện thương hiệu.',
    descriptionEn: 'Segmentation, targeting, brand positioning, and visual/strategic identity refresh.',
  },
  {
    id: 'thuong-hieu-insight',
    slug: 'thuong-hieu-insight',
    name: 'Quản trị Thương hiệu & Insight',
    nameEn: 'Brand Management & Insight',
    shortName: 'Thương hiệu & Insight',
    shortNameEn: 'Brand & Insight',
    description: 'Khai phá sự thật ngầm hiểu (Consumer Insight), trẻ hóa thương hiệu và Purpose-driven Marketing.',
    descriptionEn: 'Uncovering consumer tension, brand rejuvenation, and purpose-driven brand equity.',
  },
  {
    id: 'imc-viral',
    slug: 'imc-viral',
    name: 'Truyền thông Tích hợp (IMC & Viral)',
    nameEn: 'Integrated Marketing Communications',
    shortName: 'IMC & Viral',
    shortNameEn: 'IMC & Viral',
    description: 'Phối hợp đa kênh, tạo độ phủ tâm trí (Mental Availability) và tài sản thương hiệu đặc trưng.',
    descriptionEn: 'Multi-channel campaign phasing, mental availability, and distinctive brand assets.',
  },
  {
    id: 'chien-luoc-4ps',
    slug: 'chien-luoc-4ps',
    name: 'Chiến lược 4Ps & Bản địa hóa',
    nameEn: '4Ps Strategy & Localization',
    shortName: 'Chiến lược 4Ps',
    shortNameEn: '4Ps & Glocalization',
    description: 'Đổi mới sản phẩm, bao bì, chính sách giá, kênh phân phối và chiến lược bản địa hóa.',
    descriptionEn: 'Product/packaging innovation, pricing, distribution channels, and hyper-localization.',
  },
  {
    id: 'digital-growth-data',
    slug: 'digital-growth-data',
    name: 'Digital, Growth & Dữ liệu',
    nameEn: 'Digital, Growth & Data',
    shortName: 'Digital & Growth',
    shortNameEn: 'Digital & Data',
    description: 'Gamification, tăng trưởng dựa trên sản phẩm (PLG), dữ liệu hành vi và giữ chân người dùng.',
    descriptionEn: 'Gamification loops, product-led growth, behavioral storytelling, and retention.',
  },
  {
    id: 'khung-hoang-that-bai',
    slug: 'khung-hoang-that-bai',
    name: 'Bài học Thất bại & Tái cấu trúc',
    nameEn: 'Classic Failures & Restructuring',
    shortName: 'Thất bại & Phản biện',
    shortNameEn: 'Failures & Crisis',
    description: 'Sai lầm nghiên cứu thị trường, thiển cận Marketing, khủng hoảng PR và bài toán Unit Economics.',
    descriptionEn: 'Market research bias, marketing myopia, PR crises, and unit economics restructuring.',
  },
];

export const caseStudies: MarketingCaseStudy[] = [
  ...vietnamAsiaSuccessCases,
  ...globalClassicsCases,
  ...failuresAndCrisisCases,
];

export function getCaseStudyCategoryById(id: CaseStudyAcademicCategoryId): CaseStudyCategoryInfo | undefined {
  return CASE_STUDY_CATEGORIES.find((c) => c.id === id);
}

export function getCaseStudyIndustries(): string[] {
  return Array.from(new Set(caseStudies.map((c) => c.industry)));
}
