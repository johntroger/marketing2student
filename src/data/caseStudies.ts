import type { MarketingCaseStudy } from '../types';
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
import { expansionBrandsVietnamVnCases } from './case-studies/expansionBrandsVietnamVn';
import { expansionBrandsVietnamGlobalCases } from './case-studies/expansionBrandsVietnamGlobal';

export * from './caseStudyMeta';

/**
 * Kho đầy đủ, chỉ dùng cho script và bước build. Trong trang web hãy dùng services/caseStudyList
 * và services/contentDetail để không bắt người đọc tải cả kho.
 */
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
  ...expansionBrandsVietnamVnCases,
  ...expansionBrandsVietnamGlobalCases,
];

export function getCaseStudyIndustries(): string[] {
  return Array.from(new Set(caseStudies.map((c) => c.industry)));
}
