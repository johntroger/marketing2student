/**
 * Teaching presets for the SEM auction & SEO/GEO lab.
 * Volumes, CPCs and conversion rates are plausible Vietnam-market assumptions
 * for classroom use, not data from any real advertiser.
 */

export type Intent = 'brand' | 'transactional' | 'commercial' | 'informational';
export type MatchType = 'exact' | 'phrase' | 'broad';

export const INTENT_LABEL: Record<Intent, { vi: string; cls: string }> = {
  brand: { vi: 'Thương hiệu', cls: 'bg-violet-50 text-violet-700 border-violet-200' },
  transactional: { vi: 'Mua hàng', cls: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
  commercial: { vi: 'Cân nhắc', cls: 'bg-amber-50 text-amber-700 border-amber-200' },
  informational: { vi: 'Thông tin', cls: 'bg-sky-50 text-sky-700 border-sky-200' },
};

export const MATCH_LABEL: Record<MatchType, string> = {
  exact: 'Chính xác',
  phrase: 'Cụm từ',
  broad: 'Mở rộng',
};

/** Reach (queries matched) and conversion quality of extra queries by match type. */
export const MATCH_PROFILE: Record<MatchType, { reach: number; cvr: number; relevance: number }> = {
  exact: { reach: 1, cvr: 1, relevance: 1 },
  phrase: { reach: 1.35, cvr: 0.9, relevance: 0.93 },
  broad: { reach: 1.9, cvr: 0.7, relevance: 0.8 },
};

export interface KeywordSpec {
  id: string;
  keyword: string;
  intent: Intent;
  clusterId: string;
  /** Monthly searches on the exact term. */
  volume: number;
  /** Typical top-of-page CPC in VND. */
  cpcVnd: number;
  /** Landing-page conversion rate (%) at average page quality. */
  cvrPct: number;
  /** SEO keyword difficulty 0–100. */
  difficulty: number;
  /** Share of results pages that show an AI Overview (%). */
  aioPct: number;
}

export interface ClusterSpec {
  id: string;
  titleVi: string;
  descVi: string;
}

export interface RivalSpec {
  name: string;
  /** Bid as a multiple of the keyword's typical CPC. */
  bidMult: number;
  /** Average quality score. */
  qs: number;
}

export interface SeoIndustry {
  id: IndustryId;
  titleVi: string;
  insightVi: string;
  convLabel: string;
  /** Revenue (or expected revenue for a lead) per conversion, VND. */
  valuePerConvVnd: number;
  /** Gross margin on that value, %. */
  marginPct: number;
  defaultBudgetM: number;
  maxBudgetM: number;
  startDomain: number;
  startCluster: number;
  defaultContentM: number;
  rivals: RivalSpec[];
  clusters: ClusterSpec[];
  keywords: KeywordSpec[];
}

export type IndustryId = 'd2c_beauty' | 'edu_ielts' | 'b2b_saas' | 'dental';

export const INDUSTRIES: SeoIndustry[] = [
  {
    id: 'd2c_beauty',
    titleVi: 'Mỹ phẩm D2C (bán qua website)',
    insightVi:
      'Đơn hàng nhỏ, biên tốt, nhiều truy vấn "kiến thức da" bị AI Overviews trả lời thẳng. SEO nội dung là lợi thế dài hạn, Search trả phí nên dồn vào từ khóa mua hàng.',
    convLabel: 'đơn hàng',
    valuePerConvVnd: 460_000,
    marginPct: 58,
    defaultBudgetM: 20,
    maxBudgetM: 120,
    startDomain: 22,
    startCluster: 18,
    defaultContentM: 5,
    rivals: [
      { name: 'Đối thủ A (chuỗi mỹ phẩm)', bidMult: 1.1, qs: 7.5 },
      { name: 'Đối thủ B (sàn TMĐT)', bidMult: 0.95, qs: 6.5 },
      { name: 'Đối thủ C (thương hiệu ngoại)', bidMult: 0.8, qs: 6 },
    ],
    clusters: [
      { id: 'serum', titleVi: 'Serum & đặc trị', descVi: 'Trang danh mục, so sánh hoạt chất, hướng dẫn trị thâm' },
      { id: 'sunscreen', titleVi: 'Chống nắng', descVi: 'Chọn kem chống nắng theo loại da, chỉ số SPF/PA' },
      { id: 'routine', titleVi: 'Kiến thức skincare', descVi: 'Quy trình dưỡng da, cách phối hoạt chất' },
    ],
    keywords: [
      { id: 'b1', keyword: 'm2s skincare chính hãng', intent: 'brand', clusterId: 'serum', volume: 6000, cpcVnd: 1500, cvrPct: 9, difficulty: 5, aioPct: 0 },
      { id: 'b2', keyword: 'mua serum vitamin c chính hãng', intent: 'transactional', clusterId: 'serum', volume: 14000, cpcVnd: 9000, cvrPct: 4.5, difficulty: 45, aioPct: 5 },
      { id: 'b3', keyword: 'serum trị thâm loại nào tốt', intent: 'commercial', clusterId: 'serum', volume: 22000, cpcVnd: 6000, cvrPct: 2.8, difficulty: 40, aioPct: 45 },
      { id: 'b4', keyword: 'kem chống nắng cho da dầu mụn', intent: 'commercial', clusterId: 'sunscreen', volume: 33000, cpcVnd: 7000, cvrPct: 3.2, difficulty: 55, aioPct: 40 },
      { id: 'b5', keyword: 'mua kem chống nắng giá tốt', intent: 'transactional', clusterId: 'sunscreen', volume: 12000, cpcVnd: 8500, cvrPct: 4, difficulty: 50, aioPct: 5 },
      { id: 'b6', keyword: 'cách dùng retinol cho người mới', intent: 'informational', clusterId: 'routine', volume: 27000, cpcVnd: 2500, cvrPct: 0.6, difficulty: 30, aioPct: 80 },
      { id: 'b7', keyword: 'skincare routine da dầu buổi tối', intent: 'informational', clusterId: 'routine', volume: 40000, cpcVnd: 2200, cvrPct: 0.7, difficulty: 35, aioPct: 75 },
      { id: 'b8', keyword: 'vitamin c và niacinamide dùng chung được không', intent: 'informational', clusterId: 'serum', volume: 15000, cpcVnd: 1800, cvrPct: 0.5, difficulty: 20, aioPct: 85 },
    ],
  },
  {
    id: 'edu_ielts',
    titleVi: 'Trung tâm luyện thi IELTS (thu lead)',
    insightVi:
      'Mỗi lead đáng giá cao (khoảng 20% đăng ký khóa 12 triệu) nên CPC đắt. Từ khóa thông tin như "lệ phí thi" có lượng tìm lớn nhưng gần như toàn bị AI Overviews trả lời.',
    convLabel: 'lead',
    valuePerConvVnd: 2_400_000,
    marginPct: 40,
    defaultBudgetM: 20,
    maxBudgetM: 120,
    startDomain: 25,
    startCluster: 20,
    defaultContentM: 6,
    rivals: [
      { name: 'Đối thủ A (hệ thống lớn)', bidMult: 1.15, qs: 7.8 },
      { name: 'Đối thủ B (nền tảng online)', bidMult: 1.0, qs: 7 },
      { name: 'Đối thủ C (trung tâm địa phương)', bidMult: 0.75, qs: 5.5 },
    ],
    clusters: [
      { id: 'khoa_hoc', titleVi: 'Khóa học & học phí', descVi: 'Trang khóa học, lịch khai giảng, cam kết đầu ra' },
      { id: 'luyen_thi', titleVi: 'Luyện kỹ năng', descVi: 'Đề mẫu Writing, Speaking, bài chữa chi tiết' },
      { id: 'lo_trinh', titleVi: 'Lộ trình & kỳ thi', descVi: 'Lệ phí, lịch thi, so sánh chứng chỉ, lộ trình học' },
    ],
    keywords: [
      { id: 'e1', keyword: 'm2s english ielts', intent: 'brand', clusterId: 'khoa_hoc', volume: 3500, cpcVnd: 2500, cvrPct: 12, difficulty: 5, aioPct: 0 },
      { id: 'e2', keyword: 'khóa học ielts online', intent: 'transactional', clusterId: 'khoa_hoc', volume: 18000, cpcVnd: 18000, cvrPct: 2.5, difficulty: 60, aioPct: 10 },
      { id: 'e3', keyword: 'trung tâm ielts uy tín tphcm', intent: 'commercial', clusterId: 'khoa_hoc', volume: 9000, cpcVnd: 22000, cvrPct: 3, difficulty: 55, aioPct: 30 },
      { id: 'e4', keyword: 'luyện speaking ielts 1 kèm 1', intent: 'transactional', clusterId: 'luyen_thi', volume: 5000, cpcVnd: 15000, cvrPct: 2.5, difficulty: 40, aioPct: 10 },
      { id: 'e5', keyword: 'đề ielts writing task 2 có bài mẫu', intent: 'informational', clusterId: 'luyen_thi', volume: 20000, cpcVnd: 3500, cvrPct: 0.45, difficulty: 35, aioPct: 60 },
      { id: 'e6', keyword: 'học ielts mất bao lâu', intent: 'informational', clusterId: 'lo_trinh', volume: 12000, cpcVnd: 6000, cvrPct: 0.6, difficulty: 30, aioPct: 85 },
      { id: 'e7', keyword: 'lệ phí thi ielts 2026', intent: 'informational', clusterId: 'lo_trinh', volume: 25000, cpcVnd: 3000, cvrPct: 0.25, difficulty: 25, aioPct: 90 },
      { id: 'e8', keyword: 'nên thi ielts hay toeic', intent: 'commercial', clusterId: 'lo_trinh', volume: 8000, cpcVnd: 4000, cvrPct: 0.8, difficulty: 30, aioPct: 80 },
    ],
  },
  {
    id: 'b2b_saas',
    titleVi: 'Phần mềm B2B cho SME (đăng ký dùng thử)',
    insightVi:
      'Ít lượt tìm nhưng mỗi khách dùng thử có giá trị kỳ vọng khoảng 1,5 triệu và biên phần mềm rất cao. Nội dung chuyên môn (E-E-A-T) quyết định khả năng được AI trích dẫn.',
    convLabel: 'đăng ký dùng thử',
    valuePerConvVnd: 1_500_000,
    marginPct: 75,
    defaultBudgetM: 15,
    maxBudgetM: 100,
    startDomain: 20,
    startCluster: 15,
    defaultContentM: 6,
    rivals: [
      { name: 'Đối thủ A (phần mềm nội địa lớn)', bidMult: 1.2, qs: 7.5 },
      { name: 'Đối thủ B (SaaS quốc tế)', bidMult: 1.05, qs: 6.5 },
      { name: 'Đối thủ C (startup mới)', bidMult: 0.85, qs: 6 },
    ],
    clusters: [
      { id: 'crm', titleVi: 'CRM', descVi: 'Trang tính năng, so sánh giải pháp CRM, bảng giá' },
      { id: 'ban_hang', titleVi: 'Quản lý bán hàng & kho', descVi: 'Phần mềm bán lẻ, quản lý kho, POS' },
      { id: 'kien_thuc', titleVi: 'Kiến thức quản trị', descVi: 'Mẫu KPI, quy trình chăm sóc khách hàng, template' },
    ],
    keywords: [
      { id: 's1', keyword: 'm2s crm đăng nhập', intent: 'brand', clusterId: 'crm', volume: 1500, cpcVnd: 3000, cvrPct: 15, difficulty: 5, aioPct: 0 },
      { id: 's2', keyword: 'phần mềm crm cho doanh nghiệp nhỏ', intent: 'commercial', clusterId: 'crm', volume: 6000, cpcVnd: 28000, cvrPct: 3, difficulty: 60, aioPct: 40 },
      { id: 's3', keyword: 'so sánh phần mềm crm 2026', intent: 'commercial', clusterId: 'crm', volume: 4000, cpcVnd: 20000, cvrPct: 1.8, difficulty: 50, aioPct: 60 },
      { id: 's4', keyword: 'crm là gì', intent: 'informational', clusterId: 'crm', volume: 18000, cpcVnd: 5000, cvrPct: 0.3, difficulty: 45, aioPct: 95 },
      { id: 's5', keyword: 'phần mềm quản lý bán hàng miễn phí', intent: 'transactional', clusterId: 'ban_hang', volume: 14000, cpcVnd: 15000, cvrPct: 2, difficulty: 65, aioPct: 20 },
      { id: 's6', keyword: 'phần mềm quản lý kho bán lẻ', intent: 'transactional', clusterId: 'ban_hang', volume: 7000, cpcVnd: 16000, cvrPct: 2.5, difficulty: 55, aioPct: 15 },
      { id: 's7', keyword: 'mẫu kpi nhân viên kinh doanh excel', intent: 'informational', clusterId: 'kien_thuc', volume: 16000, cpcVnd: 3500, cvrPct: 0.4, difficulty: 30, aioPct: 50 },
      { id: 's8', keyword: 'cách quản lý khách hàng hiệu quả', intent: 'informational', clusterId: 'kien_thuc', volume: 9000, cpcVnd: 4500, cvrPct: 0.5, difficulty: 35, aioPct: 85 },
    ],
  },
  {
    id: 'dental',
    titleVi: 'Nha khoa (dịch vụ địa phương, thu lead)',
    insightVi:
      'CPC rất cao vì một ca niềng/implant trị giá hàng chục triệu. Truy vấn "gần đây" ưu tiên kết quả địa phương; câu hỏi chăm sóc răng thì AI Overviews trả lời gần hết.',
    convLabel: 'lịch hẹn',
    valuePerConvVnd: 3_750_000,
    marginPct: 40,
    defaultBudgetM: 35,
    maxBudgetM: 200,
    startDomain: 18,
    startCluster: 15,
    defaultContentM: 5,
    rivals: [
      { name: 'Đối thủ A (chuỗi nha khoa)', bidMult: 1.15, qs: 7.5 },
      { name: 'Đối thủ B (bệnh viện tư)', bidMult: 0.95, qs: 7 },
      { name: 'Đối thủ C (phòng khám nhỏ)', bidMult: 0.8, qs: 5.5 },
    ],
    clusters: [
      { id: 'nieng', titleVi: 'Niềng răng', descVi: 'Bảng giá, so sánh mắc cài và khay trong suốt, ca thực tế' },
      { id: 'implant', titleVi: 'Implant', descVi: 'Quy trình, chi phí, bảo hành trụ implant' },
      { id: 'cham_soc', titleVi: 'Chăm sóc răng miệng', descVi: 'Cạo vôi, tẩy trắng, chăm sóc tại nhà' },
    ],
    keywords: [
      { id: 'd1', keyword: 'nha khoa m2s', intent: 'brand', clusterId: 'nieng', volume: 4000, cpcVnd: 3000, cvrPct: 14, difficulty: 5, aioPct: 0 },
      { id: 'd2', keyword: 'niềng răng trong suốt giá bao nhiêu', intent: 'commercial', clusterId: 'nieng', volume: 20000, cpcVnd: 25000, cvrPct: 2.2, difficulty: 55, aioPct: 50 },
      { id: 'd3', keyword: 'nha khoa niềng răng uy tín gần đây', intent: 'transactional', clusterId: 'nieng', volume: 12000, cpcVnd: 30000, cvrPct: 3, difficulty: 50, aioPct: 10 },
      { id: 'd4', keyword: 'trồng răng implant giá', intent: 'commercial', clusterId: 'implant', volume: 15000, cpcVnd: 32000, cvrPct: 2.5, difficulty: 60, aioPct: 45 },
      { id: 'd5', keyword: 'cấy implant có đau không', intent: 'informational', clusterId: 'implant', volume: 8000, cpcVnd: 6000, cvrPct: 0.6, difficulty: 30, aioPct: 85 },
      { id: 'd6', keyword: 'cách chăm sóc răng khi niềng', intent: 'informational', clusterId: 'nieng', volume: 10000, cpcVnd: 3000, cvrPct: 0.3, difficulty: 25, aioPct: 85 },
      { id: 'd7', keyword: 'cạo vôi răng bao lâu một lần', intent: 'informational', clusterId: 'cham_soc', volume: 22000, cpcVnd: 2500, cvrPct: 0.25, difficulty: 20, aioPct: 90 },
      { id: 'd8', keyword: 'tẩy trắng răng có an toàn không', intent: 'commercial', clusterId: 'cham_soc', volume: 9000, cpcVnd: 9000, cvrPct: 1, difficulty: 40, aioPct: 55 },
    ],
  },
];

export const INDUSTRY_MAP = Object.fromEntries(INDUSTRIES.map((i) => [i.id, i])) as Record<IndustryId, SeoIndustry>;

export interface MarketEvent {
  id: string;
  titleVi: string;
  descVi: string;
  lessonVi: string;
  volumeMult: number;
  cvrMult: number;
  /** Multiplier on rivals' bids for non-brand keywords. */
  rivalBidMult: number;
  /** Rivals start bidding on your brand term. */
  brandAttack: boolean;
  /** Extra AI Overview coverage in percentage points. */
  aioBoostPts: number;
  /** Core update: authority multiplier applied once at the start of the quarter, depends on E-E-A-T (GEO level). */
  coreUpdate: boolean;
}

export const MARKET_EVENTS: MarketEvent[] = [
  {
    id: 'normal',
    titleVi: 'Thị trường bình thường',
    descVi: 'Lượng tìm kiếm và giá thầu đối thủ ở mức thường.',
    lessonVi: 'Mốc để so sánh các bối cảnh khác.',
    volumeMult: 1,
    cvrMult: 1,
    rivalBidMult: 1,
    brandAttack: false,
    aioBoostPts: 0,
    coreUpdate: false,
  },
  {
    id: 'peak',
    titleVi: 'Mùa cao điểm cuối năm',
    descVi: 'Lượng tìm kiếm +35%, tỷ lệ chuyển đổi +10%, đối thủ tăng giá thầu 25%.',
    lessonVi: 'Cầu tăng thì giá trị mỗi click tăng: nâng ngân sách để không mất hiển thị vì hết tiền.',
    volumeMult: 1.35,
    cvrMult: 1.1,
    rivalBidMult: 1.25,
    brandAttack: false,
    aioBoostPts: 0,
    coreUpdate: false,
  },
  {
    id: 'brand_attack',
    titleVi: 'Đối thủ đấu thầu từ khóa thương hiệu',
    descVi: 'Đối thủ đặt quảng cáo trên tên thương hiệu của bạn.',
    lessonVi: 'Khi có đối thủ chen trên SERP thương hiệu, quảng cáo brand mới thật sự tạo thêm click.',
    volumeMult: 1,
    cvrMult: 1,
    rivalBidMult: 1,
    brandAttack: true,
    aioBoostPts: 0,
    coreUpdate: false,
  },
  {
    id: 'cpc_war',
    titleVi: 'Đối thủ mới tham gia đấu thầu',
    descVi: 'Một đối thủ được gọi vốn đẩy giá thầu từ khóa mua hàng lên 40%.',
    lessonVi: 'Không nhất thiết phải giữ vị trí 1: tính lại giá thầu theo giá trị mỗi click.',
    volumeMult: 1,
    cvrMult: 1,
    rivalBidMult: 1.4,
    brandAttack: false,
    aioBoostPts: 0,
    coreUpdate: false,
  },
  {
    id: 'aio_expand',
    titleVi: 'AI Overviews mở rộng',
    descVi: 'Tỷ lệ trang kết quả có AI Overviews tăng thêm 20 điểm %.',
    lessonVi: 'Click tự nhiên giảm; trang được AI trích dẫn (GEO) mất ít hơn.',
    volumeMult: 1,
    cvrMult: 1,
    rivalBidMult: 1,
    brandAttack: false,
    aioBoostPts: 20,
    coreUpdate: false,
  },
  {
    id: 'core_update',
    titleVi: 'Google Core Update',
    descVi: 'Thuật toán đánh giá lại chất lượng nội dung. Site có E-E-A-T yếu mất 15% độ uy tín cụm chủ đề.',
    lessonVi: 'Nội dung mỏng, thiếu tác giả và dữ liệu gốc dễ bị phạt; đầu tư GEO/E-E-A-T là bảo hiểm.',
    volumeMult: 1,
    cvrMult: 1,
    rivalBidMult: 1,
    brandAttack: false,
    aioBoostPts: 0,
    coreUpdate: true,
  },
];

export const EVENT_MAP = Object.fromEntries(MARKET_EVENTS.map((e) => [e.id, e])) as Record<string, MarketEvent>;

export const BENCHMARK_SOURCES: { label: string; url: string; noteVi: string }[] = [
  {
    label: 'Google Ads Help: About Ad Rank',
    url: 'https://support.google.com/google-ads/answer/1722122',
    noteVi: 'Ad Rank gồm giá thầu, chất lượng quảng cáo, ngưỡng Ad Rank, bối cảnh tìm kiếm và tác động của tiện ích (assets).',
  },
  {
    label: 'Google Ads Help: Ad Rank thresholds',
    url: 'https://support.google.com/google-ads/answer/7634668',
    noteVi: 'Ngưỡng tối thiểu để quảng cáo được hiển thị; giá CPC thực có thể do ngưỡng quyết định khi không có ai ngay dưới.',
  },
  {
    label: 'Google Ads Help: About ad quality',
    url: 'https://support.google.com/google-ads/answer/156066',
    noteVi: 'Quality Score 1–10 từ 3 thành phần: CTR dự kiến, mức độ liên quan, trải nghiệm trang đích.',
  },
  {
    label: 'Google Ads Help: AI Max for Search campaigns',
    url: 'https://support.google.com/google-ads/answer/15910187',
    noteVi: 'Mở rộng truy vấn bằng AI dựa trên broad match và nội dung trang đích: tăng phạm vi, cần kiểm soát chất lượng truy vấn.',
  },
  {
    label: 'Google Research (2012): Organic ranking & ad click incrementality',
    url: 'https://research.google/pubs/impact-of-ranking-of-organic-search-results-on-the-incrementality-of-search-ads/',
    noteVi: 'Khi site đứng #1 tự nhiên, khoảng 50% click quảng cáo là tăng thêm; #2–4 khoảng 82%; thấp hơn khoảng 96%.',
  },
  {
    label: 'Ahrefs (2025): AI Overviews reduce clicks by 58%',
    url: 'https://ahrefs.com/blog/ai-overviews-reduce-clicks-update/',
    noteVi: 'CTR của kết quả tự nhiên vị trí 1 giảm khoảng 58% khi trang kết quả có AI Overviews.',
  },
];
