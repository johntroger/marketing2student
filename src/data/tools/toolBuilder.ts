import { MarketingTool } from '../../types';

const TOOL_CATEGORY_NAMES_VI: Record<string, string> = {
  'vietnam-martech': 'Công cụ Việt Nam (Make-in-VN)',
  'seo-keyword-research': 'SEO & Nghiên cứu Từ khóa',
  'analytics-tracking': 'Đo lường & Phân tích Dữ liệu',
  'design-video-ai': 'Thiết kế, Bao bì 3D, Ảnh & Video',
  'social-ads-research': 'Social Media & Thư viện Quảng cáo',
  'crm-email-automation': 'Email Marketing, CRM & Tự động hóa',
  'ecommerce-landing-page': 'Thương mại điện tử & Landing Page',
  'market-research-academic': 'Nghiên cứu Thị trường & NCKH',
  'performance-ads-affiliate': 'Quảng cáo, Local SEO & Affiliate',
  'pr-event-influencer': 'PR, Sự kiện & Influencer Marketing',
  'b2b-cdp-retention': 'B2B Outbound, CDP & Retention',
};

export interface MartechToolSeed {
  id: number;
  slug: string;
  name: string;
  categorySlug: keyof typeof TOOL_CATEGORY_NAMES_VI;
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

export function buildMartechTools(seeds: MartechToolSeed[]): MarketingTool[] {
  return seeds.map((s) => {
    const category = TOOL_CATEGORY_NAMES_VI[s.categorySlug] || s.categorySlug;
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
      platforms: s.platforms || 'Web Browser',
      vietnameseSupport:
        s.vietnameseSupport ||
        (s.categorySlug === 'vietnam-martech'
          ? 'Giao diện tiếng Việt đầy đủ, tối ưu cho thị trường Việt Nam.'
          : 'Giao diện tiếng Anh; hỗ trợ nội dung/dữ liệu tiếng Việt ở mức cơ bản đến khá.'),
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
        `Công cụ uy tín thuộc nhóm ${category} với mô hình ${s.pricing}.`,
        `Độ khó mức ${s.level}, dễ đưa vào quy trình làm việc và báo cáo học thuật.`,
        s.studentTip,
      ],
    };
  });
}
