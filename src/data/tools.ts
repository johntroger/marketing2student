import { MarketingTool } from '../types';
import { vietnamMartechTools } from './tools/vietnamMartech';
import { vietnamMartechBatch2ATools } from './tools/vietnamMartechBatch2A';
import { vietnamMartechBatch2BTools } from './tools/vietnamMartechBatch2B';
import { vietnamMartechBatch3ATools } from './tools/vietnamMartechBatch3A';
import { vietnamMartechBatch3BTools } from './tools/vietnamMartechBatch3B';
import { analyticsTrackingTools } from './tools/analyticsTracking';
import { seoResearchTools } from './tools/seoResearch';
import { designVideoAiTools } from './tools/designVideoAi';
import { socialAdsResearchTools } from './tools/socialAdsResearch';
import { crmAutomationTools } from './tools/crmAutomation';
import { ecommerceLandingPageTools } from './tools/ecommerceLandingPage';
import { marketResearchAcademicTools } from './tools/marketResearchAcademic';
import { performanceAdsAffiliateTools } from './tools/performanceAdsAffiliate';
import { prEventInfluencerTools } from './tools/prEventInfluencer';
import { b2bCdpRetentionTools } from './tools/b2bCdpRetention';
import { martechDec2026ATools } from './tools/martechDec2026A';
import { martechDec2026BTools } from './tools/martechDec2026B';
import { martechDec2026CTools } from './tools/martechDec2026C';
import { expansionSeoTools } from './tools/expansionSeo';
import { expansionAnalyticsTools } from './tools/expansionAnalytics';
import { expansionCrmEmailTools } from './tools/expansionCrmEmail';
import { expansionDesignVideoTools } from './tools/expansionDesignVideo';
import { expansionSocialAdsTools } from './tools/expansionSocialAds';
import { expansionEcommerceTools } from './tools/expansionEcommerce';
import { expansionPerfAdsAffiliateTools } from './tools/expansionPerfAdsAffiliate';
import { expansionPrEventInfluencerTools } from './tools/expansionPrEventInfluencer';
import { expansionB2bCdpRetentionTools } from './tools/expansionB2bCdpRetention';
import { expansionResearchAcademicTools } from './tools/expansionResearchAcademic';
import { expansionVietnamMartechTools } from './tools/expansionVietnamMartech';

export { toolCategories } from './toolCategories';

export const marketingTools: MarketingTool[] = [
  ...vietnamMartechTools,
  ...vietnamMartechBatch2ATools,
  ...vietnamMartechBatch2BTools,
  ...vietnamMartechBatch3ATools,
  ...vietnamMartechBatch3BTools,
  ...analyticsTrackingTools,
  ...seoResearchTools,
  ...designVideoAiTools,
  ...socialAdsResearchTools,
  ...crmAutomationTools,
  ...ecommerceLandingPageTools,
  ...marketResearchAcademicTools,
  ...performanceAdsAffiliateTools,
  ...prEventInfluencerTools,
  ...b2bCdpRetentionTools,
  ...martechDec2026ATools,
  ...martechDec2026BTools,
  ...martechDec2026CTools,
  ...expansionSeoTools,
  ...expansionAnalyticsTools,
  ...expansionCrmEmailTools,
  ...expansionDesignVideoTools,
  ...expansionSocialAdsTools,
  ...expansionEcommerceTools,
  ...expansionPerfAdsAffiliateTools,
  ...expansionPrEventInfluencerTools,
  ...expansionB2bCdpRetentionTools,
  ...expansionResearchAcademicTools,
  ...expansionVietnamMartechTools,
].map((t) => ({ ...t, isAiTool: false })).sort((a, b) => a.id - b.id);
