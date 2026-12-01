import { categories } from '../data/categories';
import { claimPracticePoints } from './vnePointsService';

const KEY_SRS = 'm2s_srs_progress_v1';
const KEY_MISTAKES = 'm2s_mistake_vault_v1';
const KEY_HISTORY = 'm2s_practice_history_v1';
const KEY_QUESTS = 'm2s_daily_quests_v1';
const KEY_MASTERED = 'm2s_mastered_flashcards_v1';

export type PracticeDomain = string;
export type PracticeSourceType = 'core' | 'article';

export type DiagnosticTag =
  | 'nham-lan-khai-niem'
  | 'sai-lech-do-luong'
  | 'toi-uu-kenh-ngan-sach'
  | 'ao-giac-ai-prompt';

export interface PracticeQuestion {
  id: string;
  domain: PracticeDomain;
  domainLabel: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  diagnosticTag: DiagnosticTag;
  sourceType?: PracticeSourceType;
  articleSlug?: string;
  articleTitle?: string;
}

export interface FlashcardItem {
  slug: string;
  term: string;
  englishName: string;
  domain: PracticeDomain;
  domainLabel: string;
  definition: string;
  formulaOrExample: string;
}

export interface SrsRecord {
  slug: string;
  repetition: number;
  intervalDays: number;
  easeFactor: number;
  lastReviewedAt: string;
  nextReviewDate: string;
}

export interface MistakeEntry {
  id: string;
  question: PracticeQuestion;
  selectedOption: number;
  mistakeCount: number;
  resolved: boolean;
  lastMissedAt: string;
}

export interface PracticeSessionLog {
  id: string;
  domain: string;
  score: number;
  total: number;
  pointsEarned: number;
  completedAt: string;
}

export interface DailyQuestItem {
  id: 'arena_sprint' | 'srs_review' | 'revenge_mistake';
  title: string;
  desc: string;
  target: number;
  current: number;
  rewardVne: number;
  completed: boolean;
  claimed: boolean;
}

export interface DailyQuestState {
  date: string;
  quests: DailyQuestItem[];
}

export const DIAGNOSTIC_TAG_LABELS: Record<DiagnosticTag, string> = {
  'nham-lan-khai-niem': 'Nhầm lẫn khái niệm & Mô hình',
  'sai-lech-do-luong': 'Bẫy đo lường GA4, UTM & ROAS/POAS',
  'toi-uu-kenh-ngan-sach': 'Sai lầm phân bổ kênh & Ads',
  'ao-giac-ai-prompt': 'Bẫy Ảo giác AI & Kiểm soát Prompt',
};

export function getPracticeDomainLabel(domain: string): string {
  const found = categories.find((c) => c.slug === domain || c.id === domain);
  return found ? found.shortName : domain;
}

export const CORE_PRACTICE_QUESTIONS: PracticeQuestion[] = [
  {
    id: 'm2s_stp_1',
    domain: 'chien-luoc-marketing',
    domainLabel: 'Chiến lược Marketing',
    prompt: 'Trong mô hình STP, bước "Positioning" (Định vị) thực chất giải quyết câu hỏi nào?',
    options: [
      'Chọn địa điểm thuê mặt bằng cửa hàng vật lý',
      'Xác lập hình ảnh khác biệt và giá trị cốt lõi của thương hiệu trong tâm trí khách hàng mục tiêu so với đối thủ',
      'Tính toán chi phí vận chuyển hàng tồn kho',
      'Thiết lập mã giảm giá trên sàn thương mại điện tử',
    ],
    correctIndex: 1,
    explanation: 'Định vị (Positioning) là việc thiết kế sản phẩm và hình ảnh thương hiệu để chiếm một vị trí khác biệt, rõ ràng trong tâm trí phân khúc mục tiêu.',
    diagnosticTag: 'nham-lan-khai-niem',
  },
  {
    id: 'm2s_ga4_1',
    domain: 'do-luong-marketing',
    domainLabel: 'Đo lường & Analytics',
    prompt: 'Trong Google Analytics 4 (GA4), sự khác biệt lớn nhất về mô hình dữ liệu so với Universal Analytics (UA) là gì?',
    options: [
      'GA4 chỉ đo được lượt xem trang (Pageview), không đo được sự kiện',
      'GA4 sử dụng mô hình hướng sự kiện (Event-based) thống nhất cho cả Web và App thay vì Session-based',
      'GA4 không hỗ trợ gắn thẻ UTM',
      'GA4 bắt buộc phải trả phí 150.000 USD/năm cho sinh viên',
    ],
    correctIndex: 1,
    explanation: 'Mọi tương tác trong GA4 (page_view, scroll, purchase, click) đều được ghi nhận dưới dạng Event kèm Parameters, giúp đo lường xuyên suốt Web & App.',
    diagnosticTag: 'sai-lech-do-luong',
  },
  {
    id: 'm2s_utm_1',
    domain: 'do-luong-marketing',
    domainLabel: 'Đo lường & Analytics',
    prompt: 'Khi gắn link UTM cho chiến dịch chạy Facebook Ads, lỗi nào phổ biến nhất khiến báo cáo GA4 bị phân mảnh dữ liệu?',
    options: [
      'Viết hoa/viết thường không nhất quán (ví dụ lúc dùng utm_source=Facebook, lúc dùng utm_source=facebook)',
      'Đặt utm_medium=cpc cho quảng cáo trả phí',
      'Dùng dấu gạch dưới hoặc gạch ngang trong utm_campaign',
      'Rút gọn link bằng Bitly sau khi gắn UTM',
    ],
    correctIndex: 0,
    explanation: 'GA4 phân biệt chữ hoa và chữ thường (case-sensitive) trong tham số UTM. Chuẩn thực chiến là luôn viết thường toàn bộ (lowercase) theo quy ước đặt tên.',
    diagnosticTag: 'sai-lech-do-luong',
  },
  {
    id: 'm2s_roas_poas_1',
    domain: 'do-luong-marketing',
    domainLabel: 'Đo lường & Analytics',
    prompt: 'Vì sao chỉ số POAS (Profit on Ad Spend) ngày càng được ưu tiên hơn ROAS khi tối ưu quảng cáo E-Commerce?',
    options: [
      'Vì ROAS không tính đến giá vốn hàng bán (COGS), phí sàn, voucher giảm giá và chi phí vận chuyển',
      'Vì POAS luôn có giá trị lớn hơn ROAS gấp 10 lần',
      'Vì Meta Ads không hiển thị chỉ số ROAS',
      'Vì POAS bỏ qua chi phí quảng cáo',
    ],
    correctIndex: 0,
    explanation: 'ROAS = Doanh thu / Chi phí Ads có thể rất cao (vd 5x) nhưng doanh nghiệp vẫn lỗ nếu biên lợi nhuận gộp mỏng và phí sàn cao. POAS đo lợi nhuận gộp thực tế trên mỗi đồng Ads.',
    diagnosticTag: 'sai-lech-do-luong',
  },
  {
    id: 'm2s_ab_1',
    domain: 'do-luong-marketing',
    domainLabel: 'Đo lường & Analytics',
    prompt: 'Trong thử nghiệm A/B Testing, hiện tượng "Peeking Problem" (xem kết quả sớm và dừng test ngay khi thấy p < 0.05) gây ra rủi ro gì?',
    options: [
      'Làm tăng tỷ lệ dương tính giả (False Positive) — kết luận nhầm rằng biến thể B thắng trong khi thực tế chỉ là nhiễu ngẫu nhiên',
      'Làm giảm tốc độ tải trang của website',
      'Làm mất dữ liệu lịch sử của Google Ads',
      'Làm tăng chi phí tên miền',
    ],
    correctIndex: 0,
    explanation: 'Dừng test trước khi đạt đủ cỡ mẫu tối thiểu (Statistical Power >= 80%) khiến p-value dao động ngẫu nhiên và đẩy tỷ lệ sai lầm loại I (Alpha) tăng vọt.',
    diagnosticTag: 'sai-lech-do-luong',
  },
  {
    id: 'm2s_seo_1',
    domain: 'seo-content-marketing',
    domainLabel: 'SEO & Content',
    prompt: 'Mô hình "Topic Cluster" (Cụm chủ đề) trong SEO hiện đại bao gồm 3 thành phần cốt lõi nào?',
    options: [
      'Trang trụ cột (Pillar Page), các bài viết nhánh (Cluster Content) và hệ thống liên kết nội bộ (Internal Links) hai chiều',
      'Chỉ cần 1 bài viết 10.000 từ không có liên kết nào',
      'Mua 100 tên miền phụ và trỏ backlink về trang chủ',
      'Nhồi nhét từ khóa vào thẻ meta keywords',
    ],
    correctIndex: 0,
    explanation: 'Topic Cluster giúp Google hiểu độ sâu chuyên môn (Topical Authority) thông qua cấu trúc Pillar – Cluster liên kết chặt chẽ theo Search Intent.',
    diagnosticTag: 'nham-lan-khai-niem',
  },
  {
    id: 'm2s_geo_1',
    domain: 'seo-content-marketing',
    domainLabel: 'SEO & Content',
    prompt: 'Để nội dung Marketing dễ được AI Overviews / Perplexity trích dẫn (GEO - Generative Engine Optimization), yếu tố nào quan trọng nhất?',
    options: [
      'Có câu trả lời trực diện (Answer-First), số liệu có nguồn kiểm chứng và Schema JSON-LD rõ ràng',
      'Ẩn văn bản màu trắng trùng màu nền',
      'Viết đoạn mở đầu dài 800 từ kể chuyện vòng vo trước khi vào chủ đề',
      'Không sử dụng thẻ tiêu đề H2, H3',
    ],
    correctIndex: 0,
    explanation: 'Các công cụ tìm kiếm tạo sinh ưu tiên trích đoạn ngắn gọn, định nghĩa chuẩn xác, có dẫn chứng nguồn uy tín và dữ liệu có cấu trúc.',
    diagnosticTag: 'nham-lan-khai-niem',
  },
  {
    id: 'm2s_ads_1',
    domain: 'quang-cao-b2b-tang-truong',
    domainLabel: 'Quảng cáo & Tăng trưởng',
    prompt: 'Hiện tượng "Ad Fatigue" (Mỏi quảng cáo) trên Meta/TikTok Ads xảy ra khi nào và dấu hiệu nhận biết là gì?',
    options: [
      'Tần suất hiển thị (Frequency) tăng cao trên cùng một tệp nhỏ, làm CTR giảm dần và CPM/CPA tăng vọt',
      'Ngân sách quảng cáo bằng 0 đồng',
      'Website chuyển sang giao thức HTTPS',
      'Khách hàng bấm vào nút chia sẻ bài viết quá nhiều',
    ],
    correctIndex: 0,
    explanation: 'Khi một người xem đi xem lại cùng một mẫu quảng cáo quá nhiều lần, họ sẽ phớt lờ nó; thuật toán đấu giá sẽ phạt điểm chất lượng và đẩy giá thầu lên.',
    diagnosticTag: 'toi-uu-kenh-ngan-sach',
  },
  {
    id: 'm2s_mmm_1',
    domain: 'quang-cao-b2b-tang-truong',
    domainLabel: 'Quảng cáo & Tăng trưởng',
    prompt: 'Đường cong bão hòa Hill (Diminishing Returns) trong phân bổ ngân sách Marketing (MMM) chỉ ra điều gì?',
    options: [
      'Nếu dồn ngân sách vô hạn vào một kênh, doanh thu tăng thêm trên mỗi đồng chi thêm (Marginal ROAS) sẽ giảm dần đến ngưỡng bão hòa',
      'Chi càng nhiều tiền vào một kênh thì ROAS biên càng tăng theo cấp số nhân',
      'Mọi kênh quảng cáo đều có điểm bão hòa giống hệt nhau',
      'SEO không có hiệu ứng tích lũy theo thời gian',
    ],
    correctIndex: 0,
    explanation: 'Nguyên lý tối ưu ngân sách Water-filling yêu cầu dịch chuyển ngân sách từ kênh có Marginal ROAS thấp (đã bão hòa) sang kênh có Marginal ROAS cao hơn.',
    diagnosticTag: 'toi-uu-kenh-ngan-sach',
  },
  {
    id: 'm2s_ai_1',
    domain: 'ai-marketing',
    domainLabel: 'AI Marketing',
    prompt: 'Rủi ro lớn nhất khi sinh viên dùng ChatGPT/Gemini viết báo cáo nghiên cứu thị trường mà không kiểm chứng lại là gì?',
    options: [
      'AI bịa đặt số liệu thống kê, tỷ lệ tăng trưởng thị trường hoặc trích dẫn nghiên cứu không có thật (AI Hallucination)',
      'AI không biết định dạng dấu gạch đầu dòng',
      'AI trả lời quá nhanh so với gõ tay',
      'AI không hiểu được tiếng Việt có dấu',
    ],
    correctIndex: 0,
    explanation: 'LLM dự đoán chuỗi từ theo xác suất nên dễ tạo ra số liệu "nghe rất hợp lý" nhưng hoàn toàn sai sự thật. Luôn phải đối chiếu với báo cáo gốc (Statista, DataReportal, GSO).',
    diagnosticTag: 'ao-giac-ai-prompt',
  },
  {
    id: 'm2s_ai_2',
    domain: 'ai-marketing',
    domainLabel: 'AI Marketing',
    prompt: 'Khi viết Prompt cho AI xây dựng chiến dịch Marketing, kỹ thuật "Few-Shot Prompting" có tác dụng gì?',
    options: [
      'Cung cấp 2–3 ví dụ mẫu về giọng văn, cấu trúc đầu ra mong muốn để AI bắt chước chuẩn xác hơn',
      'Giới hạn AI chỉ được trả lời tối đa 2 từ',
      'Tắt toàn bộ ngữ cảnh thương hiệu',
      'Bắt buộc AI tạo ảnh thay vì văn bản',
    ],
    correctIndex: 0,
    explanation: 'Few-Shot Prompting giúp thu hẹp độ lệch phong cách (Brand Voice) và định dạng bảng biểu so với Zero-Shot Prompting.',
    diagnosticTag: 'ao-giac-ai-prompt',
  },
  {
    id: 'm2s_crm_1',
    domain: 'crm-trai-nghiem-khach-hang',
    domainLabel: 'CRM & Trải nghiệm',
    prompt: 'Mô hình phân khúc khách hàng RFM trong CRM dựa trên 3 biến số nào?',
    options: [
      'Recency (Lần mua gần nhất), Frequency (Tần suất mua), Monetary (Tổng giá trị chi tiêu)',
      'Reach, Follow, Mention',
      'Revenue, Fixed Cost, Margin',
      'Retention, Funnel, Media',
    ],
    correctIndex: 0,
    explanation: 'RFM giúp nhận diện nhóm khách hàng VIP (R cao, F cao, M cao) và nhóm có nguy cơ rời bỏ (R thấp) để gửi chiến dịch Email/Zalo OA đúng lúc.',
    diagnosticTag: 'nham-lan-khai-niem',
  },
  {
    id: 'm2s_brand_1',
    domain: 'thuong-hieu-hanh-vi-khach-hang',
    domainLabel: 'Thương hiệu & Hành vi',
    prompt: 'Trong tâm lý học hành vi tiêu dùng, hiệu ứng "Social Proof" (Bằng chứng xã hội) hoạt động mạnh nhất trong tình huống nào?',
    options: [
      'Khi khách hàng đối mặt với sự bất định (chưa từng dùng thử sản phẩm) và thấy số đông hoặc chuyên gia đánh giá tích cực',
      'Khi sản phẩm được phân phối độc quyền bắt buộc',
      'Khi khách hàng mua lại hàng hóa thiết yếu quen thuộc hàng ngày',
      'Khi giá sản phẩm bằng 0 đồng',
    ],
    correctIndex: 0,
    explanation: 'Theo Robert Cialdini, trong trạng thái thiếu thông tin, con người có xu hướng tin vào hành vi và đánh giá của những người giống mình hoặc KOL/KOC uy tín.',
    diagnosticTag: 'nham-lan-khai-niem',
  },
  {
    id: 'm2s_research_1',
    domain: 'nghien-cuu-thi-truong',
    domainLabel: 'Nghiên cứu & Insight',
    prompt: 'Điểm khác biệt quan trọng giữa "Dữ liệu thô / Quan sát" (Observation) và "Customer Insight" thực sự là gì?',
    options: [
      'Insight khám phá ra động cơ ẩn sâu (why) hoặc mâu thuẫn tâm lý chưa được thỏa mãn đằng sau hành vi, có thể hành động hóa thành chiến dịch',
      'Insight chỉ đơn giản là số liệu tuổi và thu nhập bình quân',
      'Insight là tên gọi khác của bảng hỏi Google Form',
      'Insight không cần kiểm chứng bằng dữ liệu định tính hay định lượng',
    ],
    correctIndex: 0,
    explanation: 'Ví dụ: "80% sinh viên uống trà sữa mỗi tuần" là dữ liệu (Fact); "Sinh viên uống trà sữa không chỉ vì khát mà để mua 2 tiếng ngồi điều hòa chạy deadline cùng bạn" mới là Insight.',
    diagnosticTag: 'nham-lan-khai-niem',
  },
];

export const CORE_FLASHCARDS: FlashcardItem[] = [
  {
    slug: 'cac-customer-acquisition-cost',
    term: 'CAC (Customer Acquisition Cost)',
    englishName: 'Chi phí thu hút một khách hàng mới',
    domain: 'do-luong-marketing',
    domainLabel: 'Đo lường & Analytics',
    definition: 'Tổng chi phí Marketing và Bán hàng chia cho số lượng khách hàng mới thu được trong cùng một giai đoạn.',
    formulaOrExample: 'CAC = (Chi phí Ads + Chi phí Sales & Content) / Số khách hàng mới. Chuẩn bền vững: LTV / CAC ≥ 3.0.',
  },
  {
    slug: 'ltv-lifetime-value',
    term: 'LTV / CLV (Customer Lifetime Value)',
    englishName: 'Giá trị vòng đời khách hàng',
    domain: 'crm-trai-nghiem-khach-hang',
    domainLabel: 'CRM & Trải nghiệm',
    definition: 'Tổng lợi nhuận ròng dự kiến mà một khách hàng mang lại cho doanh nghiệp trong suốt thời gian gắn bó.',
    formulaOrExample: 'LTV = (AOV × Biên lợi nhuận gộp × Tần suất mua/năm) × Thời gian giữ chân.',
  },
  {
    slug: 'roas-vs-poas',
    term: 'ROAS vs. POAS',
    englishName: 'Return on Ad Spend vs. Profit on Ad Spend',
    domain: 'do-luong-marketing',
    domainLabel: 'Đo lường & Analytics',
    definition: 'ROAS đo doanh thu trên mỗi đồng quảng cáo; POAS đo lợi nhuận gộp thực tế (đã trừ COGS, phí sàn, voucher) trên mỗi đồng quảng cáo.',
    formulaOrExample: 'POAS = (Doanh thu × Biên gộp - Phí sàn) / Chi phí Ads. POAS < 1.0 nghĩa là chạy Ads càng nhiều càng lỗ.',
  },
  {
    slug: 'incrementality-testing',
    term: 'Incrementality (Tác động tăng thêm)',
    englishName: 'Incremental Lift Measurement',
    domain: 'do-luong-marketing',
    domainLabel: 'Đo lường & Analytics',
    definition: 'Đo lường phần doanh thu thực sự sinh ra NHỜ có quảng cáo (nếu không chạy quảng cáo thì khách hàng sẽ không mua), loại bỏ đơn hàng tự nhiên.',
    formulaOrExample: 'Thường đo qua Geo-lift test hoặc Holdout group (nhóm đối chứng không thấy quảng cáo).',
  },
  {
    slug: 'adstock-carryover',
    term: 'Adstock & Carryover Effect',
    englishName: 'Hiệu ứng tích lũy & dư âm quảng cáo',
    domain: 'quang-cao-b2b-tang-truong',
    domainLabel: 'Quảng cáo & Tăng trưởng',
    definition: 'Tác động của quảng cáo ở tuần trước vẫn còn ảnh hưởng đến nhận thức và quyết định mua ở các tuần sau đó theo hệ số suy giảm λ.',
    formulaOrExample: 'SEO và Brand Video có λ cao (0.65–0.8); Search Ads có λ thấp hơn vì tác động tức thời.',
  },
  {
    slug: 'hill-saturation-curve',
    term: 'Hill Saturation (Đường cong bão hòa)',
    englishName: 'Diminishing Marginal Returns',
    domain: 'quang-cao-b2b-tang-truong',
    domainLabel: 'Quảng cáo & Tăng trưởng',
    definition: 'Hàm phi tuyến mô tả hiệu quả quảng cáo tăng nhanh ở giai đoạn đầu nhưng chậm dần và bão hòa khi chi tiêu vượt ngưỡng.',
    formulaOrExample: 'R(x) = α · x^γ / (K^γ + x^γ). Dùng để tìm điểm tối ưu Marginal ROAS.',
  },
  {
    slug: 'topic-cluster-seo',
    term: 'Topic Cluster & Pillar Page',
    englishName: 'Kiến trúc nội dung cụm chủ đề',
    domain: 'seo-content-marketing',
    domainLabel: 'SEO & Content',
    definition: 'Chiến lược SEO nhóm các bài viết chuyên sâu (Cluster) xoay quanh một trang tổng quan (Pillar) qua hệ thống Internal Link.',
    formulaOrExample: 'Giúp tăng Topical Authority và tránh lỗi Cannibalization (tự ăn thịt từ khóa).',
  },
  {
    slug: 'search-intent-4-types',
    term: '4 Nhóm Search Intent',
    englishName: 'Ý định tìm kiếm của người dùng',
    domain: 'seo-content-marketing',
    domainLabel: 'SEO & Content',
    definition: 'Phân loại mục đích đằng sau truy vấn Google: Informational (Tìm hiểu), Navigational (Tìm thương hiệu), Commercial (So sánh), Transactional (Mua ngay).',
    formulaOrExample: 'Từ khóa "review phần mềm email" thuộc Commercial; "cài đặt GA4" thuộc Informational.',
  },
  {
    slug: 'utm-parameters-5',
    term: '5 Tham số UTM chuẩn GA4',
    englishName: 'Urchin Tracking Module',
    domain: 'do-luong-marketing',
    domainLabel: 'Đo lường & Analytics',
    definition: 'Các thẻ gắn sau URL để GA4 nhận diện chính xác nguồn lưu lượng: utm_source, utm_medium, utm_campaign, utm_content, utm_term.',
    formulaOrExample: '?utm_source=facebook&utm_medium=paid_social&utm_campaign=back_to_school_2026',
  },
  {
    slug: 'rfm-segmentation',
    term: 'Mô hình phân khúc RFM',
    englishName: 'Recency - Frequency - Monetary',
    domain: 'crm-trai-nghiem-khach-hang',
    domainLabel: 'CRM & Trải nghiệm',
    definition: 'Phương pháp chấm điểm khách hàng dựa trên thời gian mua gần nhất (R), số lần mua (F) và tổng chi tiêu (M).',
    formulaOrExample: 'Nhóm Champions (5-5-5) nhận ưu đãi VIP; nhóm At-Risk (1-4-4) nhận chiến dịch Win-back.',
  },
  {
    slug: 'few-shot-prompting',
    term: 'Few-Shot & Chain-of-Thought',
    englishName: 'Kỹ thuật Prompt Engineering nâng cao',
    domain: 'ai-marketing',
    domainLabel: 'AI Marketing',
    definition: 'Few-Shot đưa ví dụ mẫu vào Prompt; Chain-of-Thought yêu cầu AI suy luận từng bước trước khi chốt kết quả Marketing.',
    formulaOrExample: 'Áp dụng khi viết Copywriting giữ đúng Brand Voice hoặc phân tích dữ liệu khảo sát.',
  },
  {
    slug: 'shapley-value-attribution',
    term: 'Shapley Value Attribution',
    englishName: 'Phân bổ đóng góp đa chạm theo Lý thuyết Trò chơi',
    domain: 'do-luong-marketing',
    domainLabel: 'Đo lường & Analytics',
    definition: 'Mô hình Data-Driven Attribution chia công bằng giá trị chuyển đổi cho mọi kênh tham gia vào hành trình khách hàng thay vì dồn 100% cho Last-Click.',
    formulaOrExample: 'Giúp không cắt nhầm ngân sách của SEO/Paid Social vốn đóng vai trò mở đầu phễu (Top-of-Funnel).',
  },
];

interface RawArticleQuizLocale {
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  diagnosticTag?: DiagnosticTag;
}

interface RawArticleQuizItem {
  slug: string;
  categorySlug?: string;
  title: string;
  quiz?: {
    vi?: RawArticleQuizLocale;
  };
}

const VALID_DIAGNOSTIC_TAGS: DiagnosticTag[] = [
  'nham-lan-khai-niem',
  'sai-lech-do-luong',
  'toi-uu-kenh-ngan-sach',
  'ao-giac-ai-prompt',
];

let cachedArticleQuizItems: RawArticleQuizItem[] | null = null;

export async function fetchArticlePracticeQuestions(): Promise<PracticeQuestion[]> {
  if (!cachedArticleQuizItems) {
    try {
      const res = await fetch('/data/article-quizzes.json');
      if (res.ok) {
        const json = (await res.json()) as { items?: RawArticleQuizItem[] };
        cachedArticleQuizItems = Array.isArray(json.items) ? json.items : [];
      } else {
        cachedArticleQuizItems = [];
      }
    } catch {
      cachedArticleQuizItems = [];
    }
  }

  const out: PracticeQuestion[] = [];
  for (const item of cachedArticleQuizItems) {
    const vi = item?.quiz?.vi;
    if (
      !item?.slug ||
      !vi?.prompt ||
      !Array.isArray(vi.options) ||
      vi.options.length !== 4 ||
      typeof vi.correctIndex !== 'number'
    ) {
      continue;
    }
    const domain = item.categorySlug || 'chien-luoc-marketing';
    const diagnosticTag: DiagnosticTag =
      vi.diagnosticTag && VALID_DIAGNOSTIC_TAGS.includes(vi.diagnosticTag)
        ? vi.diagnosticTag
        : 'nham-lan-khai-niem';

    out.push({
      id: `art_${item.slug}`,
      domain,
      domainLabel: getPracticeDomainLabel(domain),
      prompt: vi.prompt,
      options: vi.options,
      correctIndex: vi.correctIndex,
      explanation: vi.explanation,
      diagnosticTag,
      sourceType: 'article',
      articleSlug: item.slug,
      articleTitle: item.title || item.slug,
    });
  }
  return out;
}

export function buildBalancedQuizSession(
  bank: PracticeQuestion[],
  domainFilter: 'all' | PracticeDomain,
  sourceFilter: 'all' | PracticeSourceType = 'all',
  shuffleSeed = 0,
  limit = 10,
): PracticeQuestion[] {
  const filtered = bank.filter((q) => {
    const matchDomain = domainFilter === 'all' || q.domain === domainFilter;
    const matchSource = sourceFilter === 'all' || (q.sourceType || 'core') === sourceFilter;
    return matchDomain && matchSource;
  });

  const seededCopy = [...filtered];
  for (let i = seededCopy.length - 1; i > 0; i--) {
    const j = (i * 7 + (shuffleSeed + 1) * 13) % (i + 1);
    [seededCopy[i], seededCopy[j]] = [seededCopy[j], seededCopy[i]];
  }

  if (domainFilter !== 'all' || seededCopy.length <= limit) {
    return seededCopy.slice(0, limit);
  }

  const buckets = new Map<PracticeDomain, PracticeQuestion[]>();
  for (const q of seededCopy) {
    const list = buckets.get(q.domain) || [];
    list.push(q);
    buckets.set(q.domain, list);
  }

  const balanced: PracticeQuestion[] = [];
  const keys = Array.from(buckets.keys());
  let idx = 0;
  while (balanced.length < limit && keys.length > 0) {
    const key = keys[idx % keys.length];
    const bucket = buckets.get(key);
    if (bucket && bucket.length > 0) {
      const nextQ = bucket.shift();
      if (nextQ) balanced.push(nextQ);
      idx++;
    } else {
      keys.splice(idx % keys.length, 1);
    }
  }
  return balanced;
}

export function getSrsMap(): Record<string, SrsRecord> {
  try {
    const raw = localStorage.getItem(KEY_SRS);
    return raw ? (JSON.parse(raw) as Record<string, SrsRecord>) : {};
  } catch {
    return {};
  }
}

export function previewSrsInterval(record: SrsRecord | undefined, grade: 1 | 3 | 4 | 5): string {
  const rep = record?.repetition ?? 0;
  const interval = record?.intervalDays ?? 0;
  const ef = record?.easeFactor ?? 2.5;
  let days = 1;
  if (grade < 3) days = 1;
  else if (rep === 0) days = 1;
  else if (rep === 1) days = 3;
  else days = Math.max(1, Math.round(interval * ef));

  return days < 30 ? `${days} ngày` : `${Math.round(days / 30)} tháng`;
}

export function submitSrsReview(slug: string, grade: 1 | 3 | 4 | 5): SrsRecord {
  const map = getSrsMap();
  const prev = map[slug];
  let repetition = prev?.repetition ?? 0;
  let intervalDays = prev?.intervalDays ?? 0;
  let easeFactor = prev?.easeFactor ?? 2.5;

  if (grade < 3) {
    repetition = 0;
    intervalDays = 1;
  } else {
    if (repetition === 0) intervalDays = 1;
    else if (repetition === 1) intervalDays = 3;
    else intervalDays = Math.max(1, Math.round(intervalDays * easeFactor));
    repetition += 1;
  }

  easeFactor = easeFactor + (0.1 - (5 - grade) * (0.08 + (5 - grade) * 0.02));
  easeFactor = Math.max(1.3, Math.min(3.0, Math.round(easeFactor * 100) / 100));

  const now = new Date();
  const nextDate = new Date(now.getTime() + intervalDays * 24 * 60 * 60 * 1000);

  const nextRec: SrsRecord = {
    slug,
    repetition,
    intervalDays,
    easeFactor,
    lastReviewedAt: now.toISOString(),
    nextReviewDate: nextDate.toISOString(),
  };

  map[slug] = nextRec;
  try {
    localStorage.setItem(KEY_SRS, JSON.stringify(map));
    if (grade >= 4) {
      const mastered = JSON.parse(localStorage.getItem(KEY_MASTERED) || '[]') as string[];
      if (!mastered.includes(slug)) {
        localStorage.setItem(KEY_MASTERED, JSON.stringify([slug, ...mastered].slice(0, 500)));
      }
    }
  } catch {
    // Ignore
  }
  recordQuestProgress('srs_review', 1);
  return nextRec;
}

export function isSrsDue(record: SrsRecord | undefined): boolean {
  if (!record) return true;
  return new Date(record.nextReviewDate).getTime() <= Date.now();
}

export function getMistakeVault(): MistakeEntry[] {
  try {
    const raw = localStorage.getItem(KEY_MISTAKES);
    return raw ? (JSON.parse(raw) as MistakeEntry[]) : [];
  } catch {
    return [];
  }
}

export function recordPracticeMistake(question: PracticeQuestion, selectedOption: number): MistakeEntry[] {
  const list = getMistakeVault();
  const existing = list.find((m) => m.id === question.id);
  const entry: MistakeEntry = {
    id: question.id,
    question,
    selectedOption,
    mistakeCount: (existing?.mistakeCount || 0) + 1,
    resolved: false,
    lastMissedAt: new Date().toISOString(),
  };
  const updated = [entry, ...list.filter((m) => m.id !== question.id)].slice(0, 50);
  try {
    localStorage.setItem(KEY_MISTAKES, JSON.stringify(updated));
  } catch {
    // Ignore
  }
  return updated;
}

export function resolvePracticeMistake(questionId: string): MistakeEntry[] {
  const list = getMistakeVault();
  const updated = list.map((m) => (m.id === questionId ? { ...m, resolved: true } : m));
  try {
    localStorage.setItem(KEY_MISTAKES, JSON.stringify(updated));
  } catch {
    // Ignore
  }
  recordQuestProgress('revenge_mistake', 1);
  return updated;
}

export function getPracticeHistory(): PracticeSessionLog[] {
  try {
    const raw = localStorage.getItem(KEY_HISTORY);
    return raw ? (JSON.parse(raw) as PracticeSessionLog[]) : [];
  } catch {
    return [];
  }
}

export function savePracticeSession(
  domain: string,
  score: number,
  total: number,
  pointsEarned: number,
): PracticeSessionLog[] {
  const list = getPracticeHistory();
  const next: PracticeSessionLog[] = [
    {
      id: `prac_${Date.now()}`,
      domain,
      score,
      total,
      pointsEarned,
      completedAt: new Date().toISOString(),
    },
    ...list,
  ].slice(0, 30);
  try {
    localStorage.setItem(KEY_HISTORY, JSON.stringify(next));
  } catch {
    // Ignore
  }
  recordQuestProgress('arena_sprint', 1);
  return next;
}

function todayKey(): string {
  try {
    return new Date().toLocaleDateString('en-CA');
  } catch {
    return new Date().toISOString().slice(0, 10);
  }
}

export function getDailyQuests(): DailyQuestState {
  const today = todayKey();
  const fallback: DailyQuestState = {
    date: today,
    quests: [
      {
        id: 'arena_sprint',
        title: 'Chiến binh Arena',
        desc: 'Hoàn thành 1 lượt trắc nghiệm kiến thức Marketing & AI',
        target: 1,
        current: 0,
        rewardVne: 25,
        completed: false,
        claimed: false,
      },
      {
        id: 'srs_review',
        title: 'Ôn tập Flashcard SM-2',
        desc: 'Chấm điểm trí nhớ 5 thẻ thuật ngữ & công thức Marketing',
        target: 5,
        current: 0,
        rewardVne: 20,
        completed: false,
        claimed: false,
      },
      {
        id: 'revenge_mistake',
        title: 'Phục thù Lỗi sai',
        desc: 'Giải đúng lại 1 câu hỏi trong Kho Lỗi sai (Mistake Vault)',
        target: 1,
        current: 0,
        rewardVne: 15,
        completed: false,
        claimed: false,
      },
    ],
  };

  try {
    const raw = localStorage.getItem(KEY_QUESTS);
    if (!raw) {
      localStorage.setItem(KEY_QUESTS, JSON.stringify(fallback));
      return fallback;
    }
    const parsed = JSON.parse(raw) as DailyQuestState;
    if (parsed.date !== today) {
      localStorage.setItem(KEY_QUESTS, JSON.stringify(fallback));
      return fallback;
    }
    return parsed;
  } catch {
    return fallback;
  }
}

export function recordQuestProgress(questId: DailyQuestItem['id'], step = 1): DailyQuestState {
  const state = getDailyQuests();
  state.quests = state.quests.map((q) => {
    if (q.id !== questId) return q;
    const nextCurrent = Math.min(q.target, q.current + step);
    return { ...q, current: nextCurrent, completed: nextCurrent >= q.target };
  });
  try {
    localStorage.setItem(KEY_QUESTS, JSON.stringify(state));
  } catch {
    // Ignore
  }
  return state;
}

export function claimDailyQuestReward(questId: DailyQuestItem['id']): {
  ok: boolean;
  message: string;
  state: DailyQuestState;
} {
  const state = getDailyQuests();
  const target = state.quests.find((q) => q.id === questId);
  if (!target || !target.completed || target.claimed) {
    return { ok: false, message: 'Nhiệm vụ chưa hoàn thành hoặc đã nhận thưởng.', state };
  }
  state.quests = state.quests.map((q) => (q.id === questId ? { ...q, claimed: true } : q));
  try {
    localStorage.setItem(KEY_QUESTS, JSON.stringify(state));
  } catch {
    // Ignore
  }
  const res = claimPracticePoints(target.rewardVne, `Nhiệm vụ ngày: ${target.title}`);
  return { ok: true, message: res.message, state };
}
