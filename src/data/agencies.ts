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
];

export function getAgencyBySlug(slug: string): Agency | undefined {
  return agencies.find((a) => a.slug === slug);
}
