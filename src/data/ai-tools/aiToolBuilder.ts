import { MarketingTool } from '../../types';

const AI_TOOL_CATEGORY_NAMES_VI: Record<string, string> = {
  'vietnam-ai-tools': 'Công cụ AI Việt Nam (Make-in-VN)',
  'llm-chatbots': 'Mô hình Ngôn ngữ & Chatbot AI',
  'ai-research-academic': 'AI Nghiên cứu Khoa học & Học tập',
  'ai-writing-content': 'AI Viết lách, Biên tập & Dịch thuật',
  'ai-image-design': 'AI Tạo ảnh, Thiết kế & Đồ họa 3D',
  'ai-video-avatar': 'AI Tạo Video, Avatar & Cắt Clip',
  'ai-audio-music': 'AI Giọng nói, Âm nhạc & Họp trực tuyến',
  'ai-slides-productivity': 'AI Làm Slide, Sơ đồ & Năng suất',
  'ai-coding-agents': 'AI Dựng Web/App, GEO & AI Agents',
  'ai-marketing-sales': 'AI Marketing, SEO, Ads & Sales',
  'ai-automation-workflow': 'AI Tự động hóa & Workflow',
  'ai-data-bi': 'AI Dữ liệu, BI & Phân tích',
  'ai-ecommerce-retail': 'AI Thương mại điện tử & Bán lẻ',
  'ai-customer-support': 'AI CSKH, CRM & Giao tiếp',
  'ai-dev-mlops': 'AI Lập trình, MLOps & Hạ tầng',
};

export interface AiToolSeed {
  id: number;
  slug: string;
  name: string;
  categorySlug: keyof typeof AI_TOOL_CATEGORY_NAMES_VI;
  pricing: MarketingTool['pricing'];
  level: MarketingTool['level'];
  officialUrl: string;
  tags: string[];
  featured?: boolean;
  verifiedAt: string;
  platforms?: string;
  vietnameseSupport?: string;
  studentPerk?: string;
  tagline: string;
  taglineEn: string;
  taglineZh: string;
  excerpt: string;
  excerptEn: string;
  excerptZh: string;
  pricingDetail: string;
  pricingDetailEn: string;
  pricingDetailZh: string;
  studentTip: string;
  studentTipEn: string;
  studentTipZh: string;
  limitations: string;
  limitationsEn: string;
  limitationsZh: string;
  useCases?: string[];
  pros?: string[];
}

export function buildAiTools(seeds: AiToolSeed[]): MarketingTool[] {
  return seeds.map((s) => {
    const category = AI_TOOL_CATEGORY_NAMES_VI[s.categorySlug] || s.categorySlug;
    return {
      id: s.id,
      slug: s.slug,
      name: s.name,
      category,
      categorySlug: s.categorySlug,
      pricing: s.pricing,
      level: s.level,
      officialUrl: s.officialUrl,
      tags: s.tags,
      featured: s.featured,
      verifiedAt: s.verifiedAt,
      isAiTool: true,
      platforms: s.platforms || 'Web Browser',
      vietnameseSupport:
        s.vietnameseSupport ||
        (s.categorySlug === 'vietnam-ai-tools'
          ? 'Giao diện tiếng Việt đầy đủ, tối ưu cho thị trường Việt Nam.'
          : 'Giao diện tiếng Anh; hỗ trợ câu lệnh (prompt) và dữ liệu tiếng Việt UTF-8 ở mức khá đến tốt.'),
      studentPerk: s.studentPerk || s.pricingDetail,
      tagline: s.tagline,
      taglineEn: s.taglineEn,
      taglineZh: s.taglineZh,
      excerpt: s.excerpt,
      excerptEn: s.excerptEn,
      excerptZh: s.excerptZh,
      pricingDetail: s.pricingDetail,
      pricingDetailEn: s.pricingDetailEn,
      pricingDetailZh: s.pricingDetailZh,
      studentTip: s.studentTip,
      studentTipEn: s.studentTipEn,
      studentTipZh: s.studentTipZh,
      limitations: s.limitations,
      limitationsEn: s.limitationsEn,
      limitationsZh: s.limitationsZh,
      useCases: s.useCases || [
        `Ứng dụng chính: ${s.tagline}.`,
        `Triển khai trong đồ án & dự án thực chiến nhóm ${category}: ${s.excerpt}`,
        `Gợi ý thực hành cho sinh viên: ${s.studentTip}`,
      ],
      pros: s.pros || [
        `Công cụ AI nổi bật thuộc nhóm ${category} với mô hình ${s.pricing}.`,
        `Độ khó mức ${s.level}, dễ đưa vào quy trình làm việc và báo cáo học thuật.`,
        s.studentTip,
      ],
    };
  });
}
