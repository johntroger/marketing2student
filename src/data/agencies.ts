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
];

export function getAgencyBySlug(slug: string): Agency | undefined {
  return agencies.find((a) => a.slug === slug);
}
