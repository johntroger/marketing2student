import { MarketingTool, ToolCategoryInfo } from '../types';
import { marketingTools } from './tools';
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

export const aiToolCategories: ToolCategoryInfo[] = [
  {
    id: 'vietnam-ai-tools',
    slug: 'vietnam-ai-tools',
    name: 'Công cụ AI Việt Nam (Make-in-VN)',
    description: 'Hệ sinh thái 46+ công cụ AI do người Việt phát triển: AI Hay, Vbee, FPT.AI, Viettel AI, VNPT AI, GreenNode, Filum AI, PREP AI, eJOY, AIKTP, ELSA Speak, VinAI, Base.vn, MISA, Pancake, TopCV.',
    iconName: 'Flag'
  },
  {
    id: 'llm-chatbots',
    slug: 'llm-chatbots',
    name: 'Mô hình Ngôn ngữ & Chatbot AI',
    description: 'ChatGPT, Claude, Gemini, DeepSeek, Grok và các mô hình suy luận đa năng hàng đầu cho học tập & công việc.',
    iconName: 'Bot'
  },
  {
    id: 'ai-research-academic',
    slug: 'ai-research-academic',
    name: 'AI Nghiên cứu Khoa học & Học tập',
    description: 'Trọn bộ 105+ công cụ AI cho NCKH chuẩn Q1/Q2 & Học tập: Connected Papers, ResearchRabbit, PRISMA SLR, VOSviewer, Định tính, Thống kê R, Deep Research & Kiểm định APA 7.',
    iconName: 'GraduationCap'
  },
  {
    id: 'ai-writing-content',
    slug: 'ai-writing-content',
    name: 'AI Viết lách, Biên tập & Dịch thuật',
    description: 'Viết nội dung chuẩn Brand Voice, paraphrase học thuật, dịch thuật chuyên sâu và kiểm tra văn phong AI.',
    iconName: 'FileText'
  },
  {
    id: 'ai-image-design',
    slug: 'ai-image-design',
    name: 'AI Tạo ảnh, Thiết kế & Đồ họa 3D',
    description: 'Tạo Key Visual, Poster chuẩn chữ, chụp ảnh sản phẩm AI (Product Studio), nâng nét 4K và tạo mô hình 3D.',
    iconName: 'Palette'
  },
  {
    id: 'ai-video-avatar',
    slug: 'ai-video-avatar',
    name: 'AI Tạo Video, Avatar & Cắt Clip',
    description: 'Chuyển văn bản/ảnh thành video điện ảnh, MC ảo thuyết trình khớp môi và cắt clip ngắn Viral tự động.',
    iconName: 'Video'
  },
  {
    id: 'ai-audio-music',
    slug: 'ai-audio-music',
    name: 'AI Giọng nói, Âm nhạc & Họp trực tuyến',
    description: 'Lồng tiếng tự nhiên (TTS), sáng tác bài hát/Jingle, khử ồn phòng thu và tự động ghi biên bản cuộc họp.',
    iconName: 'Mic'
  },
  {
    id: 'ai-slides-productivity',
    slug: 'ai-slides-productivity',
    name: 'AI Làm Slide, Sơ đồ & Năng suất',
    description: 'Tạo Pitch Deck thuyết trình trong 60 giây, vẽ Flowchart/Mindmap từ chữ và quản lý lịch làm việc thông minh.',
    iconName: 'Presentation'
  },
  {
    id: 'ai-coding-agents',
    slug: 'ai-coding-agents',
    name: 'AI Dựng Web/App, GEO & AI Agents',
    description: 'Vibe Coding tạo Landing Page/App không cần biết lập trình, xây dựng AI Agent tự động hóa và theo dõi thứ hạng GEO.',
    iconName: 'Cpu'
  },
  {
    id: 'ai-marketing-sales',
    slug: 'ai-marketing-sales',
    name: 'AI Marketing, SEO, Ads & Sales',
    description: 'Tối ưu nội dung SEO/GEO, sáng tạo quảng cáo AI, tự động hóa Social Media, tìm kiếm khách hàng B2B và hỗ trợ chốt đơn.',
    iconName: 'TrendingUp'
  },
  {
    id: 'ai-automation-workflow',
    slug: 'ai-automation-workflow',
    name: 'AI Tự động hóa & Workflow',
    description: 'Nền tảng kết nối ứng dụng, xây dựng AI Agent đa tác tử, RPA thông minh và tự động hóa trình duyệt không cần code.',
    iconName: 'Workflow'
  },
  {
    id: 'ai-data-bi',
    slug: 'ai-data-bi',
    name: 'AI Dữ liệu, BI & Phân tích',
    description: 'Phân tích bảng tính bằng ngôn ngữ tự nhiên, Text-to-SQL, BI Copilot, dự báo ML và phân tích hành vi sản phẩm.',
    iconName: 'BarChart3'
  },
  {
    id: 'ai-ecommerce-retail',
    slug: 'ai-ecommerce-retail',
    name: 'AI Thương mại điện tử & Bán lẻ',
    description: 'Tối ưu trang sản phẩm, gợi ý cá nhân hóa, định giá động, dự báo tồn kho và tạo nội dung bán hàng đa kênh.',
    iconName: 'ShoppingBag'
  },
  {
    id: 'ai-customer-support',
    slug: 'ai-customer-support',
    name: 'AI CSKH, CRM & Giao tiếp',
    description: 'Chatbot chăm sóc khách hàng tự động, trợ lý tổng đài, phân tích cảm xúc và đồng bộ CRM thông minh.',
    iconName: 'Headphones'
  },
  {
    id: 'ai-dev-mlops',
    slug: 'ai-dev-mlops',
    name: 'AI Lập trình, MLOps & Hạ tầng',
    description: 'IDE AI, đánh giá mô hình, vector database, quan sát LLM (LLMOps) và hạ tầng triển khai AI quy mô lớn.',
    iconName: 'Server'
  }
];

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

export const allPlatformTools: MarketingTool[] = [...marketingTools, ...aiTools];
