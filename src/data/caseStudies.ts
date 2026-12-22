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
import { expansionVietnamFmcgFnbCases } from './case-studies/expansionVietnamFmcgFnb';
import { expansionVietnamTechRetailFinanceCases } from './case-studies/expansionVietnamTechRetailFinance';
import { expansionAsiaChampionsCases } from './case-studies/expansionAsiaChampions';
import { expansionGlobalTechSaasPlatformCases } from './case-studies/expansionGlobalTechSaasPlatform';
import { expansionGlobalFmcgRetailFnbCases } from './case-studies/expansionGlobalFmcgRetailFnb';
import { expansionLuxuryFashionBeautyCases } from './case-studies/expansionLuxuryFashionBeauty';
import { expansionAutoTravelMediaSportsCases } from './case-studies/expansionAutoTravelMediaSports';
import { expansionB2bFinanceHealthcareCases } from './case-studies/expansionB2bFinanceHealthcare';
import { expansionIconicCampaignsCannesCases } from './case-studies/expansionIconicCampaignsCannes';
import { expansionClassicFailuresCrisesCases } from './case-studies/expansionClassicFailuresCrises';

export const CASE_STUDY_CATEGORIES: CaseStudyCategoryInfo[] = [
  {
    id: 'stp-tai-dinh-vi',
    slug: 'stp-tai-dinh-vi',
    name: 'STP & Tái định vị thương hiệu',
    nameEn: 'STP & Brand Repositioning',
    nameZh: 'STP 与品牌重塑定位',
    shortName: 'STP & Định vị',
    shortNameEn: 'STP & Positioning',
    shortNameZh: 'STP 与定位',
    description: 'Phân khúc thị trường, chọn khách hàng mục tiêu, định vị và làm mới nhận diện thương hiệu.',
    descriptionEn: 'Segmentation, targeting, brand positioning, and visual/strategic identity refresh.',
    descriptionZh: '市场细分、目标客群选择、品牌定位与形象焕新。',
  },
  {
    id: 'thuong-hieu-insight',
    slug: 'thuong-hieu-insight',
    name: 'Quản trị Thương hiệu & Insight',
    nameEn: 'Brand Management & Insight',
    nameZh: '品牌管理与消费者洞察',
    shortName: 'Thương hiệu & Insight',
    shortNameEn: 'Brand & Insight',
    shortNameZh: '品牌与洞察',
    description: 'Khai phá sự thật ngầm hiểu (Consumer Insight), trẻ hóa thương hiệu và Purpose-driven Marketing.',
    descriptionEn: 'Uncovering consumer tension, brand rejuvenation, and purpose-driven brand equity.',
    descriptionZh: '挖掘消费者洞察、品牌年轻化与使命驱动营销。',
  },
  {
    id: 'imc-viral',
    slug: 'imc-viral',
    name: 'Truyền thông Tích hợp (IMC & Viral)',
    nameEn: 'Integrated Marketing Communications',
    nameZh: '整合营销传播（IMC 与病毒式传播）',
    shortName: 'IMC & Viral',
    shortNameEn: 'IMC & Viral',
    shortNameZh: 'IMC 与传播',
    description: 'Phối hợp đa kênh, tạo độ phủ tâm trí (Mental Availability) và tài sản thương hiệu đặc trưng.',
    descriptionEn: 'Multi-channel campaign phasing, mental availability, and distinctive brand assets.',
    descriptionZh: '多渠道战役协同、心智显著度与独特品牌资产建设。',
  },
  {
    id: 'chien-luoc-4ps',
    slug: 'chien-luoc-4ps',
    name: 'Chiến lược 4Ps & Bản địa hóa',
    nameEn: '4Ps Strategy & Localization',
    nameZh: '4Ps 策略与本土化',
    shortName: 'Chiến lược 4Ps',
    shortNameEn: '4Ps & Glocalization',
    shortNameZh: '4Ps 策略',
    description: 'Đổi mới sản phẩm, bao bì, chính sách giá, kênh phân phối và chiến lược bản địa hóa.',
    descriptionEn: 'Product/packaging innovation, pricing, distribution channels, and hyper-localization.',
    descriptionZh: '产品与包装创新、定价策略、分销渠道与深度本土化。',
  },
  {
    id: 'digital-growth-data',
    slug: 'digital-growth-data',
    name: 'Digital, Growth & Dữ liệu',
    nameEn: 'Digital, Growth & Data',
    nameZh: '数字化、增长与数据',
    shortName: 'Digital & Growth',
    shortNameEn: 'Digital & Data',
    shortNameZh: '数字与增长',
    description: 'Gamification, tăng trưởng dựa trên sản phẩm (PLG), dữ liệu hành vi và giữ chân người dùng.',
    descriptionEn: 'Gamification loops, product-led growth, behavioral storytelling, and retention.',
    descriptionZh: '游戏化增长、产品驱动增长（PLG）、行为数据与留存。',
  },
  {
    id: 'khung-hoang-that-bai',
    slug: 'khung-hoang-that-bai',
    name: 'Bài học Thất bại & Tái cấu trúc',
    nameEn: 'Classic Failures & Restructuring',
    nameZh: '经典失败案例与重组',
    shortName: 'Thất bại & Phản biện',
    shortNameEn: 'Failures & Crisis',
    shortNameZh: '失败与反思',
    description: 'Sai lầm nghiên cứu thị trường, thiển cận Marketing, khủng hoảng PR và bài toán Unit Economics.',
    descriptionEn: 'Market research bias, marketing myopia, PR crises, and unit economics restructuring.',
    descriptionZh: '市场调研偏差、营销近视症、公关危机与单位经济模型重构。',
  },
];

export const CASE_STUDY_ERAS: CaseStudyEraInfo[] = [
  {
    id: '2020-present',
    label: '2020 – Nay',
    labelEn: '2020 – Present',
    labelZh: '2020 – 至今',
    subLabel: 'TikTok, AI & Tái cấu trúc',
    subLabelEn: 'TikTok, AI & Restructuring',
    subLabelZh: 'TikTok、AI 与业务重构',
  },
  {
    id: '2011-2019',
    label: '2011 – 2019',
    labelEn: '2011 – 2019',
    labelZh: '2011 – 2019',
    subLabel: 'Mạng xã hội, Mobile & O2O',
    subLabelEn: 'Social, Mobile & O2O Boom',
    subLabelZh: '社交、移动与 O2O 浪潮',
  },
  {
    id: '2000-2010',
    label: '2000 – 2010',
    labelEn: '2000 – 2010',
    labelZh: '2000 – 2010',
    subLabel: 'Định vị & Truyền thông Đại chúng',
    subLabelEn: 'Brand Positioning & Mass Media',
    subLabelZh: '品牌定位与大众媒介',
  },
  {
    id: 'pre-2000',
    label: 'Trước 2000',
    labelEn: 'Pre-2000',
    labelZh: '2000 年前',
    subLabel: 'Kinh điển Nền tảng Thế kỷ 20',
    subLabelEn: '20th-Century Classics',
    subLabelZh: '20 世纪经典案例',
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
  ...expansionVietnamFmcgFnbCases,
  ...expansionVietnamTechRetailFinanceCases,
  ...expansionAsiaChampionsCases,
  ...expansionGlobalTechSaasPlatformCases,
  ...expansionGlobalFmcgRetailFnbCases,
  ...expansionLuxuryFashionBeautyCases,
  ...expansionAutoTravelMediaSportsCases,
  ...expansionB2bFinanceHealthcareCases,
  ...expansionIconicCampaignsCannesCases,
  ...expansionClassicFailuresCrisesCases,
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
