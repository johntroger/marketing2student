import type {
  CaseStudyAcademicCategoryId,
  CaseStudyCategoryInfo,
  CaseStudyEraId,
  CaseStudyEraInfo,
  MarketingCaseStudy,
} from '../types';
import { vietnamAsiaSuccessCases } from './case-studies/vietnamAsiaSuccess';
import { vietnamBatch2Cases } from './case-studies/vietnamBatch2';
import { vietnamAsiaBatch3ACases } from './case-studies/vietnamAsiaBatch3A';
import { vietnamAsiaBatch3BCases } from './case-studies/vietnamAsiaBatch3B';
import { vietnamBatch6ACases } from './case-studies/vietnamBatch6A';
import { vietnamBatch6BCases } from './case-studies/vietnamBatch6B';
import { asiaBatch7ACases } from './case-studies/asiaBatch7A';
import { asiaBatch7BCases } from './case-studies/asiaBatch7B';
import { globalClassicsCases } from './case-studies/globalClassics';
import { classicsBatch8ACases } from './case-studies/classicsBatch8A';
import { classicsBatch8BCases } from './case-studies/classicsBatch8B';
import { classicsBatch9ACases } from './case-studies/classicsBatch9A';
import { classicsBatch9BCases } from './case-studies/classicsBatch9B';
import { classicsBatch10ACases } from './case-studies/classicsBatch10A';
import { classicsBatch10BCases } from './case-studies/classicsBatch10B';
import { classicsBatch4ACases } from './case-studies/classicsBatch4A';
import { classicsBatch4BCases } from './case-studies/classicsBatch4B';
import { batch5ACases } from './case-studies/batch5A';
import { batch5BCases } from './case-studies/batch5B';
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

export const CASE_STUDY_ERAS: CaseStudyEraInfo[] = [
  {
    id: '2020-present',
    label: '2020 – Nay',
    labelEn: '2020 – Present',
    subLabel: 'TikTok, AI & Tái cấu trúc',
    subLabelEn: 'TikTok, AI & Restructuring',
  },
  {
    id: '2011-2019',
    label: '2011 – 2019',
    labelEn: '2011 – 2019',
    subLabel: 'Mạng xã hội, Mobile & O2O',
    subLabelEn: 'Social, Mobile & O2O Boom',
  },
  {
    id: '2000-2010',
    label: '2000 – 2010',
    labelEn: '2000 – 2010',
    subLabel: 'Định vị & Truyền thông Đại chúng',
    subLabelEn: 'Brand Positioning & Mass Media',
  },
  {
    id: 'pre-2000',
    label: 'Trước 2000',
    labelEn: 'Pre-2000',
    subLabel: 'Kinh điển Nền tảng Thế kỷ 20',
    subLabelEn: '20th-Century Classics',
  },
];

export const caseStudies: MarketingCaseStudy[] = [
  ...vietnamAsiaSuccessCases,
  ...vietnamBatch2Cases,
  ...vietnamAsiaBatch3ACases,
  ...vietnamAsiaBatch3BCases,
  ...vietnamBatch6ACases,
  ...vietnamBatch6BCases,
  ...asiaBatch7ACases,
  ...asiaBatch7BCases,
  ...globalClassicsCases,
  ...classicsBatch8ACases,
  ...classicsBatch8BCases,
  ...classicsBatch9ACases,
  ...classicsBatch9BCases,
  ...classicsBatch10ACases,
  ...classicsBatch10BCases,
  ...classicsBatch4ACases,
  ...classicsBatch4BCases,
  ...batch5ACases,
  ...batch5BCases,
  ...failuresAndCrisisCases,
];

export function getCaseStudyCategoryById(id: CaseStudyAcademicCategoryId): CaseStudyCategoryInfo | undefined {
  return CASE_STUDY_CATEGORIES.find((c) => c.id === id);
}

export function getCaseStudyIndustries(): string[] {
  return Array.from(new Set(caseStudies.map((c) => c.industry)));
}

export function getCaseStudyMilestoneYear(item: MarketingCaseStudy): number {
  if (typeof item.milestoneYear === 'number') {
    return item.milestoneYear;
  }
  const match = item.eraOrYear.match(/(19|20)\d{2}/);
  return match ? Number(match[0]) : 2020;
}

export function getCaseStudyEraId(item: MarketingCaseStudy): CaseStudyEraId {
  const year = getCaseStudyMilestoneYear(item);
  if (year >= 2020) return '2020-present';
  if (year >= 2011) return '2011-2019';
  if (year >= 2000) return '2000-2010';
  return 'pre-2000';
}
