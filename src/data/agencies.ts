import { Agency } from '../types';
import { agencyCategories } from './agencies/categories';
import { globalAndCreativeAgencies } from './agencies/globalAndCreative';
import { digitalAndSeoAgencies } from './agencies/digitalAndSeo';
import { prBrandingMediaEventAgencies } from './agencies/prBrandingMediaEvent';
import { creativeAndBrandingMoreAgencies } from './agencies/creativeAndBrandingMore';
import { digitalPerformanceMoreAgencies } from './agencies/digitalPerformanceMore';
import { seoContentSocialMoreAgencies } from './agencies/seoContentSocialMore';
import { prMediaEventProdMoreAgencies } from './agencies/prMediaEventProdMore';

export { agencyCategories };

export const agencies: Agency[] = [
  ...globalAndCreativeAgencies,
  ...digitalAndSeoAgencies,
  ...prBrandingMediaEventAgencies,
  ...creativeAndBrandingMoreAgencies,
  ...digitalPerformanceMoreAgencies,
  ...seoContentSocialMoreAgencies,
  ...prMediaEventProdMoreAgencies,
];

export function getAgencyBySlug(slug: string): Agency | undefined {
  return agencies.find((a) => a.slug === slug);
}
