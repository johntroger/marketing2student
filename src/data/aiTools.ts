import { MarketingTool } from '../types';
import { vietnamAiTools } from './ai-tools/vietnamAiTools';
import { llmChatbotsTools } from './ai-tools/llmChatbots';
import { aiResearchAcademicTools } from './ai-tools/aiResearchAcademic';
import { aiWritingContentTools } from './ai-tools/aiWritingContent';
import { aiImageDesignTools } from './ai-tools/aiImageDesign';
import { aiVideoAvatarTools } from './ai-tools/aiVideoAvatar';
import { aiAudioMusicTools } from './ai-tools/aiAudioMusic';
import { aiSlidesProductivityTools } from './ai-tools/aiSlidesProductivity';
import { aiCodingAgentsTools } from './ai-tools/aiCodingAgents';
import { expansionAiMarketingSalesTools } from './ai-tools/expansionAiMarketingSales';
import { expansionAiAutomationWorkflowTools } from './ai-tools/expansionAiAutomationWorkflow';
import { expansionAiDataBiTools } from './ai-tools/expansionAiDataBi';
import { expansionAiEcommerceRetailTools } from './ai-tools/expansionAiEcommerceRetail';
import { expansionAiCustomerSupportTools } from './ai-tools/expansionAiCustomerSupport';
import { expansionAiDevMlopsTools } from './ai-tools/expansionAiDevMlops';
import { expansionLlmChatbotsTools } from './ai-tools/expansionLlmChatbots';
import { expansionAiWritingContentTools } from './ai-tools/expansionAiWritingContent';
import { expansionAiImageDesignTools } from './ai-tools/expansionAiImageDesign';
import { expansionAiVideoAvatarTools } from './ai-tools/expansionAiVideoAvatar';
import { expansionAiAudioMusicTools } from './ai-tools/expansionAiAudioMusic';
import { expansionAiSlidesProductivityTools } from './ai-tools/expansionAiSlidesProductivity';
import { expansionAiResearchAcademicTools } from './ai-tools/expansionAiResearchAcademic';
import { expansionAiCodingAgentsTools } from './ai-tools/expansionAiCodingAgents';
import { expansionVietnamAndVerticalAiTools } from './ai-tools/expansionVietnamAndVerticalAi';

export { aiToolCategories } from './aiToolCategories';

export const aiTools: MarketingTool[] = [
  ...vietnamAiTools,
  ...llmChatbotsTools,
  ...aiResearchAcademicTools,
  ...aiWritingContentTools,
  ...aiImageDesignTools,
  ...aiVideoAvatarTools,
  ...aiAudioMusicTools,
  ...aiSlidesProductivityTools,
  ...aiCodingAgentsTools,
  ...expansionAiMarketingSalesTools,
  ...expansionAiAutomationWorkflowTools,
  ...expansionAiDataBiTools,
  ...expansionAiEcommerceRetailTools,
  ...expansionAiCustomerSupportTools,
  ...expansionAiDevMlopsTools,
  ...expansionLlmChatbotsTools,
  ...expansionAiWritingContentTools,
  ...expansionAiImageDesignTools,
  ...expansionAiVideoAvatarTools,
  ...expansionAiAudioMusicTools,
  ...expansionAiSlidesProductivityTools,
  ...expansionAiResearchAcademicTools,
  ...expansionAiCodingAgentsTools,
  ...expansionVietnamAndVerticalAiTools,
].map((t) => ({ ...t, isAiTool: true })).sort((a, b) => a.id - b.id);
