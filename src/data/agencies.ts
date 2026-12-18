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
];

export function getAgencyBySlug(slug: string): Agency | undefined {
  return agencies.find((a) => a.slug === slug);
}
