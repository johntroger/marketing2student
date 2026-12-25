import { Agency } from '../types';
import { agencyCategories } from './agencies/categories';
import { globalAndCreativeAgencies } from './agencies/globalAndCreative';
import { digitalAndSeoAgencies } from './agencies/digitalAndSeo';
import { prBrandingMediaEventAgencies } from './agencies/prBrandingMediaEvent';
import { creativeAndBrandingMoreAgencies } from './agencies/creativeAndBrandingMore';
import { digitalPerformanceMoreAgencies } from './agencies/digitalPerformanceMore';
import { seoContentSocialMoreAgencies } from './agencies/seoContentSocialMore';
import { prMediaEventProdMoreAgencies } from './agencies/prMediaEventProdMore';
import { batch3CreativeBrandingPrAgencies } from './agencies/batch3CreativeBrandingPr';
import { batch3DigitalSeoMediaEventAgencies } from './agencies/batch3DigitalSeoMediaEvent';
import { batch4DigitalCreativeBrandingAgencies } from './agencies/batch4DigitalCreativeBranding';
import { batch4MediaEventProductionAgencies } from './agencies/batch4MediaEventProduction';
import { batch5CreativeBrandingAgencies } from './agencies/batch5CreativeBranding';
import { batch5DigitalMartechAAgencies } from './agencies/batch5DigitalMartechA';
import { batch5DigitalMartechBAgencies } from './agencies/batch5DigitalMartechB';
import { batch5SeoSocialPrMediaAgencies } from './agencies/batch5SeoSocialPrMedia';
import { batch5EventProductionAgencies } from './agencies/batch5EventProduction';
import { batch6CreativeBrandingAAgencies } from './agencies/batch6CreativeBrandingA';
import { batch6CreativeBrandingBAgencies } from './agencies/batch6CreativeBrandingB';
import { batch6DigitalPerformanceAAgencies } from './agencies/batch6DigitalPerformanceA';
import { batch6DigitalPerformanceBAgencies } from './agencies/batch6DigitalPerformanceB';
import { batch6SeoContentWebAgencies } from './agencies/batch6SeoContentWeb';
import { batch6PrMediaOohAgencies } from './agencies/batch6PrMediaOoh';
import { batch6SocialKolMcnAgencies } from './agencies/batch6SocialKolMcn';
import { batch6EventActivationBtlAgencies } from './agencies/batch6EventActivationBtl';
import { batch6ProductionPhotoVfxAgencies } from './agencies/batch6ProductionPhotoVfx';
import { batch6MartechRegionalAgencies } from './agencies/batch6MartechRegional';
import { batch7DigitalCommerceAgencies } from './agencies/batch7DigitalCommerce';
import { batch7BrandingCreativeAgencies } from './agencies/batch7BrandingCreative';
import { batch7ImcResearchProdAgencies } from './agencies/batch7ImcResearchProd';
import { batch7BtlGroupsGlobalAgencies } from './agencies/batch7BtlGroupsGlobal';

export { agencyCategories };

export const agencies: Agency[] = [
  ...globalAndCreativeAgencies,
  ...digitalAndSeoAgencies,
  ...prBrandingMediaEventAgencies,
  ...creativeAndBrandingMoreAgencies,
  ...digitalPerformanceMoreAgencies,
  ...seoContentSocialMoreAgencies,
  ...prMediaEventProdMoreAgencies,
  ...batch3CreativeBrandingPrAgencies,
  ...batch3DigitalSeoMediaEventAgencies,
  ...batch4DigitalCreativeBrandingAgencies,
  ...batch4MediaEventProductionAgencies,
  ...batch5CreativeBrandingAgencies,
  ...batch5DigitalMartechAAgencies,
  ...batch5DigitalMartechBAgencies,
  ...batch5SeoSocialPrMediaAgencies,
  ...batch5EventProductionAgencies,
  ...batch6CreativeBrandingAAgencies,
  ...batch6CreativeBrandingBAgencies,
  ...batch6DigitalPerformanceAAgencies,
  ...batch6DigitalPerformanceBAgencies,
  ...batch6SeoContentWebAgencies,
  ...batch6PrMediaOohAgencies,
  ...batch6SocialKolMcnAgencies,
  ...batch6EventActivationBtlAgencies,
  ...batch6ProductionPhotoVfxAgencies,
  ...batch6MartechRegionalAgencies,
  ...batch7DigitalCommerceAgencies,
  ...batch7BrandingCreativeAgencies,
  ...batch7ImcResearchProdAgencies,
  ...batch7BtlGroupsGlobalAgencies,
];

export function getAgencyBySlug(slug: string): Agency | undefined {
  return agencies.find((a) => a.slug === slug);
}
