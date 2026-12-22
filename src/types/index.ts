export type ArticleFormat =
  | 'Hướng dẫn thực hành'
  | 'Phân tích nghiên cứu'
  | 'Phân tích tình huống'
  | 'Góc nhìn'
  | 'Cập nhật';

export type PublicationStatus = 'published' | 'draft' | 'archived';

export interface ArticleFormatInfo {
  id: string;
  slug: string;
  name: ArticleFormat;
  description: string;
}

export interface Article {
  id: number;
  wpId: number;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  categorySlug: string;
  topic: string;
  tags: string[];
  featuredImage: string;
  publishedAt: string;
  modifiedAt: string;
  readTime: string;
  author: string;
  authorRole: string;
  hasPracticalExercise: boolean;
  hasAcademicCitation: boolean;
  content: string;
  /** Dạng bài viết theo cách trình bày (thay thế bộ lọc chủ đề kỹ năng) */
  articleFormat?: ArticleFormat;
  /** Trạng thái xuất bản: mặc định 'published' nếu chưa khai báo */
  publicationStatus?: PublicationStatus;
  /** Alt text riêng cho ảnh bìa */
  coverAlt?: string;
  /** Người biên tập (tách biệt với tác giả gốc) */
  editor?: string;
  /** Nguồn bài viết gốc (nếu có) */
  sourceUrl?: string;
  /** Ngày kiểm tra/xác minh nguồn thực tế (chỉ điền khi đã kiểm tra) */
  sourceVerifiedAt?: string;
}

/** Bài viết không kèm nội dung, dùng cho danh sách, thẻ và tìm kiếm. */
export type ArticleListItem = Omit<Article, 'content'>;

export interface StudentProject {
  id: string;
  wpId: number;
  slug: string;
  title: string;
  brandName: string;
  industry: string;
  studentGroup: string;
  semester: string;
  excerpt: string;
  coverImage: string;
  gallery: string[];
  highlights: string[];
  marketingAngles: string[];
  publishedAt: string;
  contentHtml: string;
}

export interface CategoryInfo {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  description: string;
  iconName: string;
  legacySlugs?: string[];
  featuredInNav?: boolean;
  featuredInFooter?: boolean;
}

export interface TopicInfo {
  id: string;
  name: string;
  description: string;
}

export interface ToolFAQItem {
  q: string;
  a: string;
}

export interface ToolAlternativeItem {
  name: string;
  slug?: string;
  comparison: string;
}

export interface MarketingTool {
  id: number;
  slug: string;
  name: string;
  tagline: string;
  excerpt: string;
  category: string;
  categorySlug: string;
  pricing: 'Miễn phí 100%' | 'Freemium' | 'Mã nguồn mở' | 'Dùng thử / Trả phí';
  pricingDetail: string;
  level: 'Cơ bản' | 'Trung bình' | 'Nâng cao';
  officialUrl: string;
  tags: string[];
  useCases: string[];
  pros: string[];
  limitations: string;
  studentTip: string;
  featured?: boolean;
  verifiedAt: string;
  /** Đánh dấu công cụ thuộc Sàn AI Tools (/ai-tools/:slug) thay vì Sàn Công Cụ Martech (/cong-cu/:slug) */
  isAiTool?: boolean;

  // --- Mở rộng chuẩn SEO / AEO / GEO & Đăng bài hàng loạt (Optional with auto-fallback) ---
  /** [AEO Direct Answer] Câu định nghĩa cốt lõi 40–60 từ trả lời trực tiếp "Công cụ X là gì & giải quyết bài toán nào?" cho AI Overviews */
  whatIsIt?: string;
  /** [GEO Target Persona] Chân dung đối tượng phù hợp nhất & trường hợp chưa cần dùng */
  bestFor?: string;
  /** [GEO Technical Entity] Nền tảng hỗ trợ (vd: "Web Browser, Chrome Extension, iOS/Android, API") */
  platforms?: string;
  /** [GEO Localization] Mức độ hỗ trợ tiếng Việt & dữ liệu thị trường Việt Nam */
  vietnameseSupport?: string;
  /** [GEO Edu Perk] Ưu đãi cho email sinh viên (.edu.vn) hoặc hạn mức gói miễn phí chính xác */
  studentPerk?: string;
  /** [HowTo Schema & Practical Guide] Các bước thiết lập & ứng dụng thực hành nhanh cho đồ án */
  quickSteps?: string[];
  /** [GEO Prompt / Practice] Mẫu câu lệnh (Prompt) hoặc bài tập thực hành nhanh với công cụ */
  samplePromptOrTask?: string;
  /** [GEO Entity Comparison] Đặt lên bàn cân so sánh với các công cụ thay thế cùng nhóm */
  alternatives?: ToolAlternativeItem[];
  /** [AEO FAQPage Schema] Bộ câu hỏi thường gặp chuyên sâu theo từng công cụ */
  faqs?: ToolFAQItem[];
  /** [SEO Internal Linking] Danh sách slug bài viết học thuật/thực chiến liên quan trên Marketing2Student */
  relatedArticleSlugs?: string[];
  /** [Long-form SEO Body] Nội dung bài viết HTML chuyên sâu (nếu muốn xuất bản bài review dài 1.000–2.000 từ) */
  contentHtml?: string;

  // --- Trường đa ngôn ngữ nội tuyến (VI / EN / ZH) ---
  taglineEn?: string;
  taglineZh?: string;
  excerptEn?: string;
  excerptZh?: string;
  pricingDetailEn?: string;
  pricingDetailZh?: string;
  studentTipEn?: string;
  studentTipZh?: string;
  limitationsEn?: string;
  limitationsZh?: string;
}

/** Công cụ rút gọn cho danh sách, thẻ và tìm kiếm. */
export type ToolListItem = Pick<
  MarketingTool,
  | 'id' | 'slug' | 'name' | 'tagline' | 'excerpt' | 'category' | 'categorySlug'
  | 'pricing' | 'level' | 'officialUrl' | 'tags' | 'featured' | 'isAiTool'
> &
  // Chỉ có sau khi tải phần bổ sung (`services/martechToolList`, `services/aiToolList`).
  Partial<
    Pick<
      MarketingTool,
      | 'taglineEn' | 'taglineZh' | 'excerptEn' | 'excerptZh'
      | 'pricingDetail' | 'studentTip' | 'studentPerk' | 'platforms'
    >
  >;

export interface ToolCategoryInfo {
  id: string;
  slug: string;
  name: string;
  description: string;
  iconName: string;
}

export type CaseStudyScope = 'vietnam-asia' | 'global';
export type CaseStudyOutcome = 'iconic_success' | 'turnaround' | 'classic_failure';
export type CaseStudyEraId = 'pre-2000' | '2000-2010' | '2011-2019' | '2020-present';

export type CaseStudyAcademicCategoryId =
  | 'stp-tai-dinh-vi'
  | 'thuong-hieu-insight'
  | 'imc-viral'
  | 'chien-luoc-4ps'
  | 'digital-growth-data'
  | 'khung-hoang-that-bai';

export interface CaseStudyDilemmaOption {
  id: 'A' | 'B' | 'C';
  label: string;
  rationale: string;
  isActualChoice: boolean;
}

export interface CaseStudyMetric {
  label: string;
  value: string;
  note?: string;
}

export interface CaseStudySource {
  title: string;
  publisher: string;
  year?: string;
  url?: string;
}

export interface CaseStudyLocalizedBody {
  title: string;
  executiveSummary: string;
  industry: string;
  countryOrRegion: string;
  frameworksUsed: string[];
  keyMetrics: CaseStudyMetric[];
  contextHtml: string;
  insightAnatomy: {
    observation: string;
    tension: string;
    consumerTruth: string;
  };
  cmoDilemma: {
    situationPrompt: string;
    options: CaseStudyDilemmaOption[];
  };
  strategyAndExecutionHtml: string;
  resultsAndImpactHtml: string;
  criticalReviewHtml: string;
  studentToolkit: {
    slideOutline: string[];
    discussionQuestions: string[];
    apaReference: string;
  };
}

export interface MarketingCaseStudy {
  id: number;
  slug: string;
  title: string;
  titleEn?: string;
  titleZh?: string;
  brand: string;
  countryOrRegion: string;
  countryOrRegionEn?: string;
  countryOrRegionZh?: string;
  industry: string;
  industryEn?: string;
  industryZh?: string;
  scope: CaseStudyScope;
  outcome: CaseStudyOutcome;
  eraOrYear: string;
  /** Năm cột mốc chính của chiến dịch/sự kiện để lọc giai đoạn & sắp xếp niên đại */
  milestoneYear?: number;
  academicCategorySlug: CaseStudyAcademicCategoryId;
  frameworksUsed: string[];
  headlineMetric: string;
  headlineMetricEn?: string;
  headlineMetricZh?: string;
  keyMetrics: CaseStudyMetric[];
  keyMetricsEn?: CaseStudyMetric[];
  keyMetricsZh?: CaseStudyMetric[];
  executiveSummary: string;
  executiveSummaryEn?: string;
  executiveSummaryZh?: string;
  contextHtml: string;
  insightAnatomy: {
    observation: string;
    tension: string;
    consumerTruth: string;
  };
  cmoDilemma: {
    situationPrompt: string;
    options: CaseStudyDilemmaOption[];
  };
  strategyAndExecutionHtml: string;
  resultsAndImpactHtml: string;
  criticalReviewHtml: string;
  studentToolkit: {
    slideOutline: string[];
    discussionQuestions: string[];
    apaReference: string;
  };
  localizedBody?: Partial<Record<'en' | 'zh', CaseStudyLocalizedBody>>;
  faqs?: ToolFAQItem[];
  relatedArticleSlugs?: string[];
  relatedToolSlugs?: string[];
  relatedBookSlugs?: string[];
  sources: CaseStudySource[];
  verifiedAt: string;
}

/** Case study rút gọn cho danh sách, thẻ và tìm kiếm. */
export type CaseStudyListItem = Pick<
  MarketingCaseStudy,
  | 'id' | 'slug' | 'brand' | 'scope' | 'outcome' | 'academicCategorySlug'
  | 'title' | 'titleEn' | 'titleZh'
  | 'executiveSummary' | 'executiveSummaryEn' | 'executiveSummaryZh'
  | 'industry' | 'industryEn' | 'industryZh'
  | 'countryOrRegion' | 'countryOrRegionEn' | 'countryOrRegionZh'
  | 'headlineMetric' | 'headlineMetricEn' | 'headlineMetricZh'
  | 'eraOrYear' | 'milestoneYear' | 'frameworksUsed'
> & {
  /** Nhóm lọc tính sẵn khi build, vì phép phân nhóm cần cả tên tiếng Anh. */
  facets?: { region: string; industries: string[]; frameworks: string[] };
};

export interface CaseStudyCategoryInfo {
  id: CaseStudyAcademicCategoryId;
  slug: CaseStudyAcademicCategoryId;
  name: string;
  nameEn: string;
  nameZh?: string;
  shortName: string;
  shortNameEn: string;
  shortNameZh?: string;
  description: string;
  descriptionEn: string;
  descriptionZh?: string;
}

export interface CaseStudyEraInfo {
  id: CaseStudyEraId;
  label: string;
  labelEn: string;
  labelZh?: string;
  subLabel: string;
  subLabelEn: string;
  subLabelZh?: string;
}

export type AgencyCategorySlug =
  | 'creative-integrated'
  | 'digital-performance'
  | 'pr-communications'
  | 'media-ooh'
  | 'branding-design'
  | 'seo-content'
  | 'social-kol-influencer'
  | 'event-activation'
  | 'production-video';

export type AgencyType =
  | 'Global Network'
  | 'Regional Network'
  | 'Holding Group'
  | 'Local Independent';

export type AgencyCity = 'TP.HCM' | 'Hà Nội' | 'Đà Nẵng' | 'Toàn quốc';

export type AgencySize = 'Boutique (< 50)' | 'Mid-size (50–200)' | 'Large (200+)';

export interface AgencyCategoryInfo {
  id: AgencyCategorySlug;
  slug: AgencyCategorySlug;
  name: string;
  nameEn: string;
  nameZh?: string;
  shortName: string;
  shortNameEn: string;
  shortNameZh?: string;
  description: string;
  descriptionEn: string;
  descriptionZh?: string;
}

export interface Agency {
  id: number;
  slug: string;
  name: string;
  tagline: string;
  taglineEn: string;
  taglineZh?: string;
  excerpt: string;
  excerptEn: string;
  excerptZh?: string;
  description: string;
  descriptionEn: string;
  descriptionZh?: string;
  category: string;
  categoryEn: string;
  categoryZh?: string;
  categorySlug: AgencyCategorySlug;
  secondaryCategories?: AgencyCategorySlug[];
  agencyType: AgencyType;
  cities: AgencyCity[];
  headquarters: string;
  headquartersEn: string;
  headquartersZh?: string;
  companySize: AgencySize;
  foundedYear?: number;
  parentGroup?: string;
  officialUrl: string;
  services: string[];
  servicesEn: string[];
  servicesZh?: string[];
  notableClients: string[];
  strengths: string[];
  strengthsEn: string[];
  strengthsZh?: string[];
  studentOpportunity: string;
  studentOpportunityEn: string;
  studentOpportunityZh?: string;
  hiringInterns: boolean;
  featured?: boolean;
  tags: string[];
  verifiedAt: string;
}

/** Agency rút gọn cho danh sách, thẻ và tìm kiếm. */
export type AgencyListItem = Pick<
  Agency,
  | 'id' | 'slug' | 'name' | 'excerpt' | 'category' | 'categorySlug' | 'secondaryCategories'
  | 'agencyType' | 'cities' | 'companySize' | 'foundedYear' | 'officialUrl' | 'services'
  | 'hiringInterns' | 'featured'
> &
  // Chỉ có sau khi tải phần bổ sung (`services/agencyList`).
  Partial<
    Pick<
      Agency,
      | 'tagline' | 'taglineEn' | 'excerptEn' | 'excerptZh' | 'categoryEn' | 'categoryZh'
      | 'headquarters' | 'headquartersEn' | 'servicesEn' | 'servicesZh'
      | 'notableClients' | 'parentGroup' | 'tags'
    >
  >;


