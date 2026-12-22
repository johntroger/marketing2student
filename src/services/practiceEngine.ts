import { categories } from '../data/categories';
import { claimPracticePoints } from './vnePointsService';
import { tx } from '../i18n/i18nService';
import { localizeCategoryShortName } from '../i18n/catalogEnService';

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
  promptEn?: string;
  promptZh?: string;
  options: string[];
  optionsEn?: string[];
  optionsZh?: string[];
  correctIndex: number;
  explanation: string;
  explanationEn?: string;
  explanationZh?: string;
  diagnosticTag: DiagnosticTag;
  sourceType?: PracticeSourceType;
  articleSlug?: string;
  articleTitle?: string;
}

export interface FlashcardItem {
  slug: string;
  term: string;
  termEn?: string;
  termZh?: string;
  englishName: string;
  englishNameEn?: string;
  englishNameZh?: string;
  domain: PracticeDomain;
  domainLabel: string;
  definition: string;
  definitionEn?: string;
  definitionZh?: string;
  formulaOrExample: string;
  formulaOrExampleEn?: string;
  formulaOrExampleZh?: string;
  pitfall?: string;
  pitfallEn?: string;
  pitfallZh?: string;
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

export function getDiagnosticTagLabel(tag: DiagnosticTag): string {
  const map: Record<DiagnosticTag, { vi: string; en: string; zh: string }> = {
    'nham-lan-khai-niem': {
      vi: 'Nhầm lẫn khái niệm & Mô hình',
      en: 'Concept & Framework Confusion',
      zh: '概念与模型混淆',
    },
    'sai-lech-do-luong': {
      vi: 'Bẫy đo lường GA4, UTM & ROAS/POAS',
      en: 'GA4, UTM & ROAS/POAS Tracking Traps',
      zh: 'GA4、UTM 与 ROAS/POAS 衡量陷阱',
    },
    'toi-uu-kenh-ngan-sach': {
      vi: 'Sai lầm phân bổ kênh & Ads',
      en: 'Channel & Ads Allocation Mistakes',
      zh: '渠道与广告预算分配误区',
    },
    'ao-giac-ai-prompt': {
      vi: 'Bẫy Ảo giác AI & Kiểm soát Prompt',
      en: 'AI Hallucination & Prompt Control Traps',
      zh: 'AI 幻觉与提示词控制陷阱',
    },
  };
  return tx(map[tag]);
}

export function localizePracticeQuestion(q: PracticeQuestion): PracticeQuestion {
  return {
    ...q,
    domainLabel: localizeCategoryShortName(q.domain, q.domainLabel),
    prompt: tx({ vi: q.prompt, en: q.promptEn || q.prompt, zh: q.promptZh || q.promptEn || q.prompt }),
    options: tx({ vi: q.options, en: q.optionsEn || q.options, zh: q.optionsZh || q.optionsEn || q.options }),
    explanation: tx({
      vi: q.explanation,
      en: q.explanationEn || q.explanation,
      zh: q.explanationZh || q.explanationEn || q.explanation,
    }),
  };
}

export function localizeFlashcard(c: FlashcardItem): FlashcardItem {
  return {
    ...c,
    domainLabel: localizeCategoryShortName(c.domain, c.domainLabel),
    term: tx({ vi: c.term, en: c.termEn || c.term, zh: c.termZh || c.termEn || c.term }),
    englishName: tx({
      vi: c.englishName,
      en: c.englishNameEn || c.englishName,
      zh: c.englishNameZh || c.englishNameEn || c.englishName,
    }),
    definition: tx({
      vi: c.definition,
      en: c.definitionEn || c.definition,
      zh: c.definitionZh || c.definitionEn || c.definition,
    }),
    formulaOrExample: tx({
      vi: c.formulaOrExample,
      en: c.formulaOrExampleEn || c.formulaOrExample,
      zh: c.formulaOrExampleZh || c.formulaOrExampleEn || c.formulaOrExample,
    }),
    pitfall: c.pitfall
      ? tx({
          vi: c.pitfall,
          en: c.pitfallEn || c.pitfall,
          zh: c.pitfallZh || c.pitfallEn || c.pitfall,
        })
      : undefined,
  };
}

export function getPracticeDomainLabel(domain: string): string {
  if (domain === 'all') {
    return tx({ vi: 'Tất cả Chuyên mục', en: 'All Categories', zh: '全部专题' });
  }
  const found = categories.find((c) => c.slug === domain || c.id === domain);
  return found ? localizeCategoryShortName(found.slug, found.shortName) : domain;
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
    promptEn: 'In the STP framework, which question does the "Positioning" step actually answer?',
    promptZh: '在 STP 模型中，“定位（Positioning）”这一步核心解决什么问题？',
    optionsEn: [
      'Where to rent a physical retail storefront',
      'Establishing a distinct image and core value of the brand in target customers’ minds relative to competitors',
      'Calculating warehouse shipping costs',
      'Setting discount vouchers on e-commerce marketplaces',
    ],
    optionsZh: [
      '选择线下门店的租赁位置',
      '在目标客户心智中确立相对竞品独特且清晰的品牌形象与核心价值',
      '计算仓库与物流运输成本',
      '在电商平台设置满减优惠券',
    ],
    explanationEn: 'Positioning is the act of designing a company’s offering and image to occupy a distinctive, clear place in the minds of the target market.',
    explanationZh: '定位（Positioning）是通过设计产品与品牌形象，在目标细分客户心智中占据独特而清晰的位置。',
    diagnosticTag: 'nham-lan-khai-niem',
  },
  {
    id: 'm2s_ansoff_1',
    domain: 'chien-luoc-marketing',
    domainLabel: 'Chiến lược Marketing',
    prompt: 'Trong Ma trận Ansoff, chiến lược nào có mức độ rủi ro cao nhất đối với doanh nghiệp?',
    options: [
      'Thâm nhập thị trường (Market Penetration)',
      'Phát triển sản phẩm (Product Development)',
      'Phát triển thị trường (Market Development)',
      'Đa dạng hóa (Diversification — sản phẩm mới hoàn toàn ở thị trường mới hoàn toàn)',
    ],
    correctIndex: 3,
    explanation: 'Đa dạng hóa (Diversification) đòi hỏi doanh nghiệp đồng thời chinh phục năng lực sản xuất mới và tệp khách hàng chưa từng tiếp cận nên rủi ro thất bại cao nhất.',
    promptEn: 'In the Ansoff Matrix, which growth strategy carries the highest level of business risk?',
    promptZh: '在安索夫矩阵（Ansoff Matrix）中，哪一种增长战略的企业风险最高？',
    optionsEn: [
      'Market Penetration',
      'Product Development',
      'Market Development',
      'Diversification (brand-new products in brand-new markets)',
    ],
    optionsZh: [
      '市场渗透（Market Penetration）',
      '产品开发（Product Development）',
      '市场开发（Market Development）',
      '多元化（Diversification — 在全新市场推出全新产品）',
    ],
    explanationEn: 'Diversification requires building unfamiliar product capabilities while entering an unproven market simultaneously, making it the highest-risk quadrant.',
    explanationZh: '多元化要求企业同时攻克陌生的产品能力与未知的新市场需求，因此风险最高。',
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
    promptEn: 'In Google Analytics 4 (GA4), what is the biggest data-model shift compared to Universal Analytics (UA)?',
    promptZh: '与 Universal Analytics（UA）相比，Google Analytics 4（GA4）在数据模型上最大的区别是什么？',
    optionsEn: [
      'GA4 only measures Pageviews and cannot track events',
      'GA4 uses a unified Event-based model across Web and App instead of a Session-based model',
      'GA4 does not support UTM tagging',
      'GA4 charges students $150,000 per year',
    ],
    optionsZh: [
      'GA4 仅能统计浏览量（Pageview），无法追踪事件',
      'GA4 在 Web 和 App 端统一采用基于事件（Event-based）的模型，而非基于会话（Session-based）',
      'GA4 不支持 UTM 参数追踪',
      'GA4 强制向学生收取每年 15 万美元费用',
    ],
    explanationEn: 'Every interaction in GA4 (page_view, scroll, purchase, click) is logged as an Event with Parameters, unifying measurement across Web and App.',
    explanationZh: 'GA4 将所有交互（page_view、scroll、purchase、click）统一记录为带参数的事件（Event），实现跨 Web 与 App 的一致衡量。',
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
    promptEn: 'When tagging links with UTM parameters for Facebook Ads, what is the most common mistake that fragments GA4 reports?',
    promptZh: '为 Facebook 广告添加 UTM 参数时，哪种常见错误会导致 GA4 报表数据碎片化？',
    optionsEn: [
      'Inconsistent capitalization (e.g. mixing utm_source=Facebook and utm_source=facebook)',
      'Using utm_medium=cpc for paid ads',
      'Using underscores or hyphens inside utm_campaign',
      'Shortening the URL with Bitly after adding UTMs',
    ],
    optionsZh: [
      '大小写不统一（例如混用 utm_source=Facebook 与 utm_source=facebook）',
      '付费广告使用 utm_medium=cpc',
      '在 utm_campaign 中使用下划线或连字符',
      '添加 UTM 后使用 Bitly 缩短链接',
    ],
    explanationEn: 'GA4 treats UTM values as case-sensitive. The practical standard is always lowercase naming conventions.',
    explanationZh: 'GA4 对 UTM 参数区分大小写。实战规范是全部统一使用小写（lowercase）命名。',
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
    promptEn: 'Why is POAS (Profit on Ad Spend) increasingly preferred over ROAS for e-commerce ad optimization?',
    promptZh: '在电商广告优化中，为什么 POAS（广告利润回报率）正越来越受青睐并取代单一的 ROAS？',
    optionsEn: [
      'Because ROAS ignores COGS, marketplace fees, vouchers, and shipping costs',
      'Because POAS is always 10x larger than ROAS',
      'Because Meta Ads cannot display ROAS',
      'Because POAS ignores ad spend',
    ],
    optionsZh: [
      '因为 ROAS 未计入商品成本（COGS）、平台抽佣、优惠券补贴与物流成本',
      '因为 POAS 数值永远是 ROAS 的 10 倍',
      '因为 Meta Ads 后台无法显示 ROAS',
      '因为 POAS 忽略了广告支出',
    ],
    explanationEn: 'ROAS = Revenue / Ad Spend can look high (e.g. 5x) while the business still loses money due to thin margins and high marketplace fees. POAS measures actual gross profit per ad dollar.',
    explanationZh: 'ROAS = 营收 / 广告费，即便高达 5x，若毛利薄且平台费率高仍可能亏损；POAS 衡量每 1 元广告费带来的真实毛利。',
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
    promptEn: 'In A/B testing, what risk does the "Peeking Problem" (checking results early and stopping as soon as p < 0.05) create?',
    promptZh: '在 A/B 测试中，“偷看效应（Peeking Problem）”（提前查看结果并在 p < 0.05 时立刻叫停）会带来什么风险？',
    optionsEn: [
      'It inflates False Positives — falsely concluding variant B wins when it is just random noise',
      'It slows down website loading speed',
      'It deletes historical Google Ads data',
      'It increases domain renewal fees',
    ],
    optionsZh: [
      '大幅抬高假阳性率（False Positive）——将随机波动误判为变体 B 胜出',
      '降低网站加载速度',
      '丢失 Google Ads 历史数据',
      '增加域名续费成本',
    ],
    explanationEn: 'Stopping before reaching the required sample size (Statistical Power >= 80%) lets p-values drift randomly and sharply inflates Type I error (Alpha).',
    explanationZh: '未达到预设最小样本量（统计功效 >= 80%）就提前停测，会导致 p 值随机剧烈波动，显著推高第一类错误（Alpha）。',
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
    promptEn: 'What are the 3 core components of a modern SEO "Topic Cluster" model?',
    promptZh: '现代 SEO 的“主题集群（Topic Cluster）”模型包含哪 3 个核心组成部分？',
    optionsEn: [
      'A Pillar Page, supporting Cluster Content articles, and bidirectional Internal Links',
      'A single 10,000-word post with zero links',
      'Buying 100 satellite domains pointing backlinks to the homepage',
      'Stuffing keywords into the meta keywords tag',
    ],
    optionsZh: [
      '支柱页面（Pillar Page）、集群子文章（Cluster Content）以及双向内链结构（Internal Links）',
      '仅需一篇 10,000 字且无任何链接的文章',
      '购买 100 个站群域名向首页堆砌外链',
      '在 meta keywords 标签中堆砌关键词',
    ],
    explanationEn: 'Topic Clusters help Google recognize Topical Authority through tightly interlinked Pillar–Cluster structures aligned with search intent.',
    explanationZh: '主题集群通过围绕搜索意图紧密互链的 Pillar–Cluster 结构，帮助搜索引擎建立主题权威度（Topical Authority）。',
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
    promptEn: 'To increase the chance of being cited by AI Overviews / Perplexity (GEO - Generative Engine Optimization), which factor matters most?',
    promptZh: '想让营销内容更容易被 AI Overviews / Perplexity 引用（GEO 生成式引擎优化），哪项因素最关键？',
    optionsEn: [
      'Answer-first clarity, verifiable sourced numbers, and clean JSON-LD Schema',
      'Hiding white text on a white background',
      'Writing an 800-word rambling intro before addressing the topic',
      'Avoiding H2 and H3 headings altogether',
    ],
    optionsZh: [
      '结论先行（Answer-First）、有据可查的数据来源以及清晰的 JSON-LD 结构化数据',
      '使用与背景同色的隐藏白字',
      '在切入正题前先写 800 字铺垫故事',
      '完全不使用 H2、H3 标题标签',
    ],
    explanationEn: 'Generative search engines favor concise, well-defined passages backed by credible citations and structured markup.',
    explanationZh: '生成式搜索引擎优先提取表述直白、定义准确、附带权威引用及结构化标记的段落。',
    diagnosticTag: 'nham-lan-khai-niem',
  },
  {
    id: 'm2s_social_1',
    domain: 'social-video-marketing',
    domainLabel: 'Social & Video',
    prompt: 'Trong sản xuất Short-form Video (TikTok/Reels/Shorts), 3 giây đầu tiên ("Hook") đóng vai trò quyết định chỉ số nào trước tiên?',
    options: [
      'Tỷ lệ giữ chân người xem qua 3 giây đầu (3-Second Hold Rate / Thumbstop Ratio)',
      'Chi phí thuê kho bãi logistics',
      'Tốc độ index sitemap của Google Search Console',
      'Tỷ lệ mở email giao dịch',
    ],
    correctIndex: 0,
    explanation: 'Thuật toán đề xuất video ngắn đánh giá mạnh 3-Second Hold Rate và Watch Time trung bình để quyết định có phân phối video sang nhóm khán giả lớn hơn hay không.',
    promptEn: 'In short-form video (TikTok/Reels/Shorts), which metric does the first 3-second "Hook" primarily determine?',
    promptZh: '在短视频（TikTok/Reels/Shorts）制作中，前 3 秒的“黄金钩子（Hook）”首先决定哪项核心指标？',
    optionsEn: [
      '3-Second Hold Rate (Thumbstop Ratio) and early viewer retention',
      'Warehouse logistics rent',
      'Google Search Console sitemap indexing speed',
      'Transactional email open rate',
    ],
    optionsZh: [
      '前 3 秒留存率（3-Second Hold Rate / 停滑率）',
      '仓储物流租金成本',
      'Google Search Console 网站地图抓取速度',
      '交易类邮件打开率',
    ],
    explanationEn: 'Short-form recommendation engines heavily weight 3-second hold rate and average watch time before pushing a video to broader audience pools.',
    explanationZh: '短视频推荐算法高度依赖前 3 秒停滑率与平均完播时长，以此决定是否将视频推入更大流量池。',
    diagnosticTag: 'toi-uu-kenh-ngan-sach',
  },
  {
    id: 'm2s_social_2',
    domain: 'social-video-marketing',
    domainLabel: 'Social & Video',
    prompt: 'Khi đánh giá một KOC/Influencer trước khi booking chiến dịch chuyển đổi, chỉ số nào giúp phát hiện tài khoản mua tương tác ảo tốt nhất?',
    options: [
      'Tổng số lượt theo dõi (Followers) càng lớn càng chắc chắn thật',
      'Tỷ lệ tương tác thực trên lượt xem (Engagement-to-Views), chất lượng bình luận tự nhiên và tệp khán giả trùng khớp sản phẩm',
      'Số lượng bài đăng có dùng nhiều hashtag nhất',
      'Màu sắc ảnh đại diện của kênh',
    ],
    correctIndex: 1,
    explanation: 'Followers dễ bị bơm ảo. Cần soi tỷ lệ View/Follower, tỷ lệ comment có câu hỏi mua hàng thật và lịch sử chuyển đổi Affiliate/Livestream.',
    promptEn: 'When vetting a KOC/Influencer for a conversion campaign, which signal best uncovers fake followers or inflated engagement?',
    promptZh: '在为转化型活动筛选 KOC/达人时，哪项指标最能识别虚假粉丝或刷量互动？',
    optionsEn: [
      'Assuming larger total follower counts are always authentic',
      'Engagement-to-views ratio, organic comment quality (buyer intent questions), and audience-product fit',
      'Counting the maximum number of hashtags used per post',
      'The color palette of the creator’s profile picture',
    ],
    optionsZh: [
      '单纯认为粉丝总数越多越真实',
      '互动/播放比、真实购买意图评论质量以及受众与产品的匹配度',
      '每条帖子使用的标签数量',
      '账号头像的配色风格',
    ],
    explanationEn: 'Follower counts are easy to inflate. Auditing view-to-follower consistency, authentic product-question comments, and historical conversion signals protects ad spend.',
    explanationZh: '粉丝数极易注水；核查播粉比、真实询单评论及历史带货转化表现，才能有效避免投放浪费。',
    diagnosticTag: 'toi-uu-kenh-ngan-sach',
  },
  {
    id: 'm2s_pricing_1',
    domain: 'san-pham-gia-phan-phoi',
    domainLabel: 'Sản phẩm & Giá',
    prompt: 'Trong chiến lược định giá tâm lý, hiệu ứng "Decoy Pricing" (Giá mồi nhử) hoạt động theo cơ chế nào?',
    options: [
      'Giảm giá tất cả sản phẩm xuống 0 đồng',
      'Thêm một gói lựa chọn thứ 3 kém hấp dẫn hơn rõ rệt nhằm làm nổi bật giá trị của gói mục tiêu (thường là gói cao cấp hơn)',
      'Che giấu giá bán cho đến khi khách hàng nhận hàng',
      'Chỉ bán duy nhất 1 phiên bản sản phẩm trên toàn thị trường',
    ],
    correctIndex: 1,
    explanation: 'Gói mồi (Decoy) bị chi phối bất đối xứng (asymmetrically dominated) khiến khách hàng so sánh trực giác và dịch chuyển sang gói mục tiêu có biên lợi nhuận cao hơn.',
    promptEn: 'In behavioral pricing, how does the "Decoy Pricing" effect work?',
    promptZh: '在心理定价策略中，“诱饵定价（Decoy Pricing）”效应是如何发挥作用的？',
    optionsEn: [
      'Discounting every SKU down to zero',
      'Introducing a clearly inferior third option to make the target (often higher-margin) tier look far more attractive',
      'Hiding the product price until delivery',
      'Selling only one single product tier across the entire market',
    ],
    optionsZh: [
      '将所有商品价格降至 0 元',
      '引入一个明显性价比更低的第三选项，从而凸显目标套餐（通常为高毛利档位）的超值感',
      '直到送货上门才告知价格',
      '全市场仅提供单一规格产品',
    ],
    explanationEn: 'An asymmetrically dominated decoy anchors comparison and nudges buyers toward the higher-value target package.',
    explanationZh: '非对称劣势的“诱饵选项”会重塑消费者的比较锚点，促使其倾向选择利润更高的目标套餐。',
    diagnosticTag: 'nham-lan-khai-niem',
  },
  {
    id: 'm2s_pricing_2',
    domain: 'san-pham-gia-phan-phoi',
    domainLabel: 'Sản phẩm & Giá',
    prompt: 'Sự khác biệt cốt lõi giữa định giá hớt váng (Price Skimming) và định giá thâm nhập (Penetration Pricing) khi ra mắt sản phẩm mới là gì?',
    options: [
      'Skimming đặt giá khởi điểm cao rồi giảm dần theo vòng đời; Penetration đặt giá khởi điểm thấp để chiếm thị phần nhanh',
      'Skimming chỉ dùng cho hàng nông sản tươi sống',
      'Penetration luôn mang lại biên lợi nhuận đơn vị cao hơn Skimming ngay ngày đầu',
      'Hai chiến lược hoàn toàn giống hệt nhau về mức giá khởi điểm',
    ],
    correctIndex: 0,
    explanation: 'Price Skimming phù hợp sản phẩm đổi mới khác biệt mạnh (như iPhone thế hệ mới), còn Penetration Pricing phù hợp thị trường nhạy cảm giá và có hiệu ứng mạng lưới/lợi thế quy mô.',
    promptEn: 'What is the core difference between Price Skimming and Penetration Pricing for a new product launch?',
    promptZh: '新品上市时，撇脂定价（Price Skimming）与渗透定价（Penetration Pricing）的核心区别是什么？',
    optionsEn: [
      'Skimming starts high and steps down over time; Penetration starts low to capture market share rapidly',
      'Skimming applies only to fresh agricultural produce',
      'Penetration always delivers higher unit profit margin on day one',
      'Both strategies use the exact same launch price',
    ],
    optionsZh: [
      '撇脂定价先高后降收割早期高意愿客户；渗透定价先低后稳以快速抢占市场份额',
      '撇脂定价仅适用于生鲜农产品',
      '渗透定价在首日总能获得更高的单件毛利',
      '两种策略在首发定价上完全一致',
    ],
    explanationEn: 'Skimming fits differentiated innovations with low early price elasticity; Penetration fits price-sensitive categories with strong scale or network effects.',
    explanationZh: '撇脂定价适合差异化强、早期价格弹性低的创新品；渗透定价适合价格敏感且具备规模效应或网络效应的品类。',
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
    promptEn: 'When does "Ad Fatigue" happen on Meta/TikTok Ads and what are its telltale signs?',
    promptZh: 'Meta/TikTok 广告的“广告疲劳（Ad Fatigue）”通常在什么时候发生？有何典型信号？',
    optionsEn: [
      'Frequency climbs too high on a narrow audience, causing CTR to decline and CPM/CPA to spike',
      'When the ad budget equals zero',
      'When the website switches to HTTPS',
      'When users share the post too frequently',
    ],
    optionsZh: [
      '同一小众人群的展示频次（Frequency）过高，导致 CTR 持续下滑、CPM/CPA 飙升',
      '当广告预算为 0 时',
      '当网站启用 HTTPS 协议时',
      '当用户频繁转发帖子时',
    ],
    explanationEn: 'When people repeatedly see the same creative, they tune it out; auction algorithms penalize quality/engagement signals and push costs up.',
    explanationZh: '同一受众反复看到相同素材会产生视觉麻木；竞价算法会下调质量信号评分，从而推高投放成本。',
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
    promptEn: 'What does the Hill Saturation Curve (Diminishing Returns) in Marketing Mix Modeling (MMM) tell us?',
    promptZh: '营销组合建模（MMM）中的 Hill 饱和曲线（边际收益递减）揭示了什么规律？',
    optionsEn: [
      'Pouring unlimited budget into one channel drives Marginal ROAS steadily down toward saturation',
      'Spending more on one channel grows marginal ROAS exponentially',
      'Every ad channel saturates at the exact same spend level',
      'SEO has no compounding effect over time',
    ],
    optionsZh: [
      '若将预算无限集中于单一渠道，新增投入的边际回报（Marginal ROAS）会递减直至饱和',
      '单一渠道投入越多，边际 ROAS 呈指数级增长',
      '所有广告渠道的饱和拐点完全相同',
      'SEO 不具备时间复利效应',
    ],
    explanationEn: 'Water-filling optimization shifts spend away from saturated low-marginal-ROAS channels into higher-marginal-ROAS channels.',
    explanationZh: '“注水法（Water-filling）”预算最优原则要求将资金从边际 ROAS 较低（已饱和）的渠道转移到边际 ROAS 更高的渠道。',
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
    promptEn: 'What is the biggest risk when students use ChatGPT/Gemini to write market research reports without fact-checking?',
    promptZh: '学生使用 ChatGPT/Gemini 撰写市场调研报告却不核验来源时，最大的风险是什么？',
    optionsEn: [
      'AI fabricates statistics, market growth rates, or non-existent citations (AI Hallucination)',
      'AI cannot format bullet points',
      'AI responds faster than typing manually',
      'AI cannot read diacritical marks',
    ],
    optionsZh: [
      'AI 捏造统计数字、市场增速或根本不存在的文献引用（AI 幻觉）',
      'AI 无法生成列表符号',
      'AI 生成速度比手打更快',
      'AI 无法识别重音字符',
    ],
    explanationEn: 'LLMs predict plausible token sequences and can fabricate convincing-looking stats. Always verify against primary reports (Statista, DataReportal, GSO).',
    explanationZh: '大语言模型基于概率预测文本，极易生成“听起来很合理”的虚假数字。务必对照 Statista、DataReportal、GSO 等一手报告核验。',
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
    promptEn: 'When writing marketing prompts, what does the "Few-Shot Prompting" technique do?',
    promptZh: '在撰写营销提示词时，“少样本提示（Few-Shot Prompting）”起什么作用？',
    optionsEn: [
      'Provides 2–3 examples of the desired tone and output format so the AI matches it accurately',
      'Limits the AI reply to 2 words maximum',
      'Turns off all brand context',
      'Forces the AI to generate images instead of text',
    ],
    optionsZh: [
      '提供 2–3 个期望语气与输出结构的示例，让 AI 更精准地模仿风格',
      '限制 AI 最多只能回复 2 个词',
      '关闭全部品牌上下文',
      '强制 AI 生成图片而非文字',
    ],
    explanationEn: 'Few-Shot Prompting sharply reduces Brand Voice drift and formatting errors compared to Zero-Shot Prompting.',
    explanationZh: '相比零样本提示，Few-Shot 能大幅减少品牌语气偏移（Brand Voice Drift）与表格格式偏差。',
    diagnosticTag: 'ao-giac-ai-prompt',
  },
  {
    id: 'm2s_ai_3',
    domain: 'ai-marketing',
    domainLabel: 'AI Marketing',
    prompt: 'Vì sao khi dùng AI phân tích dữ liệu khách hàng (CRM/Survey), doanh nghiệp tuyệt đối không được dán nguyên bảng chứa số điện thoại, email, CCCD vào chatbot công cộng?',
    options: [
      'Vì vi phạm bảo mật dữ liệu cá nhân (PII / Nghị định 13/2023/NĐ-CP) và dữ liệu có thể bị dùng để huấn luyện mô hình công cộng',
      'Vì chatbot không đọc được ký tự số',
      'Vì file CSV không thể chuyển thành chữ',
      'Vì làm tăng tốc độ phản hồi quá mức',
    ],
    correctIndex: 0,
    explanation: 'Luôn phải ẩn danh hóa dữ liệu (Anonymization/Masking) loại bỏ PII trước khi đưa vào LLM, hoặc sử dụng gói Enterprise/API có cam kết không huấn luyện lại dữ liệu.',
    promptEn: 'Why must teams never paste raw customer phone numbers, emails, or national IDs (PII) into public AI chatbots for CRM analysis?',
    promptZh: '在使用 AI 分析 CRM 或调研数据时，为什么绝对不能直接将包含手机号、邮箱、身份证号的原始表粘贴到公开聊天机器人中？',
    optionsEn: [
      'It violates personal data privacy regulations (PII/GDPR) and exposes sensitive records to external model logs or training',
      'Chatbots cannot read numeric characters',
      'CSV files cannot be converted to text',
      'It makes model response speed too fast',
    ],
    optionsZh: [
      '这违反个人隐私保护法规（PII/GDPR），并可能导致敏感客户数据泄露或被用于外部模型训练',
      '聊天机器人无法识别数字字符',
      'CSV 文件无法转换为文本',
      '会导致模型响应速度过快',
    ],
    explanationEn: 'Always anonymize or mask PII before prompting, or use zero-data-retention Enterprise/API environments.',
    explanationZh: '务必在输入提示前对 PII 进行脱敏/匿名化处理，或使用承诺不留存训练数据的企业版/API 环境。',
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
    promptEn: 'Which 3 variables make up the RFM customer segmentation model in CRM?',
    promptZh: 'CRM 中的 RFM 客户分层模型基于哪 3 个核心变量？',
    optionsEn: [
      'Recency, Frequency, Monetary',
      'Reach, Follow, Mention',
      'Revenue, Fixed Cost, Margin',
      'Retention, Funnel, Media',
    ],
    optionsZh: [
      'Recency（最近一次购买）、Frequency（购买频次）、Monetary（消费金额）',
      'Reach、Follow、Mention',
      'Revenue、Fixed Cost、Margin',
      'Retention、Funnel、Media',
    ],
    explanationEn: 'RFM identifies VIP customers (high R, F, M) and at-risk segments (low R) to trigger timely Email/Zalo OA flows.',
    explanationZh: 'RFM 可精准识别高价值 VIP 客群（高 R/F/M）与流失风险客群（低 R），以便在合适时机触达挽回。',
    diagnosticTag: 'nham-lan-khai-niem',
  },
  {
    id: 'm2s_crm_2',
    domain: 'crm-trai-nghiem-khach-hang',
    domainLabel: 'CRM & Trải nghiệm',
    prompt: 'Chỉ số NPS (Net Promoter Score) được tính theo công thức nào từ khảo sát thang điểm 0–10?',
    options: [
      '% Người ủng hộ (9–10 điểm) trừ % Người không hài lòng (0–6 điểm)',
      'Điểm trung bình cộng của tất cả câu trả lời',
      '% Người trung lập (7–8 điểm) nhân với 10',
      'Tổng số email gửi thành công chia cho số khách hàng mới',
    ],
    correctIndex: 0,
    explanation: 'NPS = % Promoters (9–10) − % Detractors (0–6), dao động từ −100 đến +100. Nhóm Passives (7–8) nằm ở mẫu số nhưng không cộng hay trừ trực tiếp.',
    promptEn: 'How is NPS (Net Promoter Score) calculated from a 0–10 recommendation survey?',
    promptZh: '在 0–10 分推荐意愿调研中，净推荐值（NPS）的计算公式是什么？',
    optionsEn: [
      '% Promoters (9–10) minus % Detractors (0–6)',
      'Simple arithmetic mean of all scores',
      '% Passives (7–8) multiplied by 10',
      'Delivered emails divided by new customers',
    ],
    optionsZh: [
      '推荐者占比（9–10 分）减去贬损者占比（0–6 分）',
      '所有评分的算术平均值',
      '中立者占比（7–8 分）乘以 10',
      '成功送达邮件数除以新客户数',
    ],
    explanationEn: 'NPS = % Promoters (9–10) minus % Detractors (0–6), ranging from -100 to +100. Passives (7–8) are included in the total respondent denominator.',
    explanationZh: 'NPS = 推荐者比例（9–10 分）减去贬损者比例（0–6 分），范围从 -100 到 +100；中立者（7–8 分）计入总样本分母。',
    diagnosticTag: 'sai-lech-do-luong',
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
    promptEn: 'In consumer psychology, when is the "Social Proof" effect strongest?',
    promptZh: '在消费者行为心理学中，“社会认同（Social Proof）”效应在哪种情境下最强？',
    optionsEn: [
      'When customers face uncertainty (first-time trial) and see peers or experts giving positive reviews',
      'When a product is distributed under mandatory monopoly',
      'When buying habitual everyday essentials',
      'When a product is priced at zero',
    ],
    optionsZh: [
      '当消费者面对不确定性（首次尝试）且看到多数人或权威专家给出好评时',
      '当产品属于强制性垄断分销时',
      '当日常高频复购熟悉日用品时',
      '当产品定价为 0 时',
    ],
    explanationEn: 'Per Robert Cialdini, when information is scarce, people rely on the actions and reviews of similar peers or credible KOL/KOCs.',
    explanationZh: '根据罗伯特·西奥迪尼的研究，在信息不充分时，人们倾向于参考相似群体或可信 KOL/KOC 的行为与评价。',
    diagnosticTag: 'nham-lan-khai-niem',
  },
  {
    id: 'm2s_brand_2',
    domain: 'thuong-hieu-hanh-vi-khach-hang',
    domainLabel: 'Thương hiệu & Hành vi',
    prompt: 'Theo Ehrenberg-Bass (Byron Sharp), "Mental Availability" (Độ sẵn có trong tâm trí) nghĩa là gì?',
    options: [
      'Khả năng thương hiệu được khách hàng nhớ ra nhanh chóng trong các tình huống mua hàng thực tế (Category Entry Points)',
      'Số lượng cửa hàng vật lý mở trên toàn quốc',
      'Mức giảm giá tối đa trong ngày hội siêu sale',
      'Thời gian nhân viên trực tổng đài chăm sóc khách hàng',
    ],
    correctIndex: 0,
    explanation: 'Mental Availability là xác suất thương hiệu bật ra trong tâm trí khi phát sinh nhu cầu (CEP), kết hợp cùng Physical Availability để thúc đẩy tăng trưởng thị phần.',
    promptEn: 'According to the Ehrenberg-Bass Institute (Byron Sharp), what is "Mental Availability"?',
    promptZh: '根据 Ehrenberg-Bass 研究所（Byron Sharp）的理论，“心智可得性（Mental Availability）”是指什么？',
    optionsEn: [
      'The propensity for a brand to be noticed or come to mind in real buying situations (Category Entry Points)',
      'The number of physical retail outlets nationwide',
      'The deepest discount offered during mega-sales',
      'The hours a customer support hotline stays open',
    ],
    optionsZh: [
      '在真实购买情境（品类切入点 CEP）中，品牌被消费者迅速想起或注意到的概率',
      '全国线下实体门店的总数量',
      '大促期间提供的最高折扣力度',
      '客服热线每日在线服务时长',
    ],
    explanationEn: 'Mental Availability works alongside Physical Availability so buyers effortlessly recall and find the brand across diverse Category Entry Points.',
    explanationZh: '心智可得性与实体可得性（Physical Availability）相辅相成，决定品牌在各类消费场景中能否被轻松想起并买到。',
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
    promptEn: 'What is the key difference between a raw "Observation / Fact" and a true "Customer Insight"?',
    promptZh: '原始“数据/观察（Observation）”与真正的“消费者洞察（Customer Insight）”的核心区别是什么？',
    optionsEn: [
      'An insight uncovers the hidden motivation ("why") or unresolved tension behind behavior and can drive campaign strategy',
      'An insight is simply age and average income data',
      'An insight is just another name for a Google Form survey',
      'An insight needs no qualitative or quantitative validation',
    ],
    optionsZh: [
      '洞察揭示行为背后深层的动机（“为什么”）或未满足的心理矛盾，并可直接指导战役策略',
      '洞察仅仅是年龄与平均收入数据',
      '洞察只是 Google 问卷表单的另一种叫法',
      '洞察不需要定性或定量数据验证',
    ],
    explanationEn: 'Example: "80% of students drink milk tea weekly" is a Fact; "Students buy milk tea not just for thirst but to rent 2 hours of A/C to meet deadlines with friends" is an Insight.',
    explanationZh: '例：“80% 的学生每周喝奶茶”是事实；“学生买奶茶不仅为解渴，而是为了换取两小时吹空调与同伴赶 Deadline 的空间”才是洞察。',
    diagnosticTag: 'nham-lan-khai-niem',
  },
  {
    id: 'm2s_research_2',
    domain: 'nghien-cuu-thi-truong',
    domainLabel: 'Nghiên cứu & Insight',
    prompt: 'Trong thiết kế bảng hỏi khảo sát thị trường, câu hỏi "Bạn có thích giao diện đẹp mắt và cực kỳ tiện lợi của ứng dụng mới không?" mắc lỗi nghiêm trọng nào?',
    options: [
      'Câu hỏi dẫn dắt (Leading Question) kết hợp hỏi gộp hai ý (Double-Barreled Question)',
      'Câu hỏi quá ngắn gọn',
      'Dùng thang đo Likert 5 mức độ',
      'Đặt câu hỏi sàng lọc ở đầu bảng hỏi',
    ],
    correctIndex: 0,
    explanation: 'Các từ cảm tính ("đẹp mắt", "cực kỳ tiện lợi") ép người trả lời nghiêng về "Có", đồng thời gộp 2 tiêu chí (đẹp vs. tiện lợi) khiến dữ liệu không thể phân tích tách bạch.',
    promptEn: 'In survey design, what critical flaw does the question "Do you love our new app’s gorgeous design and super-convenient workflow?" suffer from?',
    promptZh: '在市场调研问卷设计中，“您是否喜欢我们新 App 精美的外观和极其便捷的流程？”存在什么严重缺陷？',
    optionsEn: [
      'It combines a Leading Question with a Double-Barreled Question',
      'It is too short',
      'It uses a 5-point Likert scale',
      'It places a screener at the start of the survey',
    ],
    optionsZh: [
      '同时犯了引导性提问（Leading Question）与双重提问（Double-Barreled Question）错误',
      '问题过于简短',
      '使用了 5 点李克特量表',
      '在问卷开头设置了筛选题',
    ],
    explanationEn: 'Loaded adjectives bias respondents toward agreement, while bundling two separate attributes (design vs. usability) makes the results impossible to interpret cleanly.',
    explanationZh: '带有情绪色彩的形容词会诱导受访者倾向同意，而将“外观”与“便捷”混为一题会导致数据无法拆解分析。',
    diagnosticTag: 'sai-lech-do-luong',
  },
  {
    id: 'm2s_growth_b2b_1',
    domain: 'quang-cao-b2b-tang-truong',
    domainLabel: 'Quảng cáo & Tăng trưởng',
    prompt: 'Trong phễu B2B Marketing, sự khác biệt chính giữa MQL (Marketing Qualified Lead) và SQL (Sales Qualified Lead) là gì?',
    options: [
      'MQL đã tương tác nội dung và khớp chân dung cơ bản; SQL đã được đội Sales xác thực nhu cầu, ngân sách và sẵn sàng tư vấn chốt hợp đồng',
      'MQL là khách hàng đã thanh toán xong 100%',
      'SQL là người mới chỉ thấy banner quảng cáo 1 lần',
      'MQL và SQL chỉ áp dụng cho bán lẻ tạp hóa FMCG',
    ],
    correctIndex: 0,
    explanation: 'Phân tách rõ SLA giữa MQL và SQL giúp đội Marketing không bàn giao lead "rác" cho Sales và đo chính xác chi phí chuyển đổi thực tế xuống pipeline doanh thu.',
    promptEn: 'In a B2B marketing funnel, what distinguishes an MQL (Marketing Qualified Lead) from an SQL (Sales Qualified Lead)?',
    promptZh: '在 B2B 营销漏斗中，MQL（市场认可线索）与 SQL（销售认可线索）的主要区别是什么？',
    optionsEn: [
      'An MQL engaged with content and fits basic ICP criteria; an SQL has been vetted by Sales for active need, budget, and buying readiness',
      'An MQL has already paid 100% of the contract',
      'An SQL only saw one display banner impression',
      'MQL and SQL apply only to FMCG convenience stores',
    ],
    optionsZh: [
      'MQL 互动了营销内容并符合基础 ICP 画像；SQL 已由销售验证明确需求、预算与成交意向',
      'MQL 是已完成 100% 付款的客户',
      'SQL 仅浏览过一次展示广告横幅',
      'MQL 与 SQL 仅适用于快消品便利店',
    ],
    explanationEn: 'A clear MQL-to-SQL SLA prevents low-intent leads from clogging sales pipelines and links marketing spend to real pipeline revenue.',
    explanationZh: '清晰的 MQL/SQL 交接标准（SLA）能避免低意向线索占用销售精力，并将营销投入与真实商机管道挂钩。',
    diagnosticTag: 'toi-uu-kenh-ngan-sach',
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
    pitfall: 'Chỉ lấy chi phí chạy Ads mà quên cộng lương đội ngũ Marketing/Sales, phí agency và công cụ MarTech sẽ làm CAC bị tính thấp giả tạo.',
    englishNameEn: 'Customer Acquisition Cost',
    englishNameZh: '获客成本（CAC）',
    definitionEn: 'Total Marketing and Sales spend divided by the number of new customers acquired in the same period.',
    definitionZh: '特定周期内市场与销售总支出除以新增付费客户数。',
    formulaOrExampleEn: 'CAC = (Ad Spend + Sales & Content Costs) / New Customers. Healthy benchmark: LTV / CAC >= 3.0.',
    formulaOrExampleZh: 'CAC =（广告费 + 销售与内容成本）/ 新客户数。健康基准：LTV / CAC >= 3.0。',
    pitfallEn: 'Counting only paid media spend while excluding salaries, agency retainers, and MarTech fees artificially understates true CAC.',
    pitfallZh: '仅计入投放广告费而忽略团队薪酬、代理费和 MarTech 工具费，会严重低估真实获客成本。',
  },
  {
    slug: 'ltv-lifetime-value',
    term: 'LTV / CLV (Customer Lifetime Value)',
    englishName: 'Giá trị vòng đời khách hàng',
    domain: 'crm-trai-nghiem-khach-hang',
    domainLabel: 'CRM & Trải nghiệm',
    definition: 'Tổng lợi nhuận ròng dự kiến mà một khách hàng mang lại cho doanh nghiệp trong suốt thời gian gắn bó.',
    formulaOrExample: 'LTV = (AOV × Biên lợi nhuận gộp × Tần suất mua/năm) × Thời gian giữ chân.',
    pitfall: 'Tính LTV dựa trên Doanh thu (Revenue) thay vì Lợi nhuận gộp (Gross Margin) khiến doanh nghiệp sẵn sàng đốt CAC quá tay và lỗ dòng tiền.',
    englishNameEn: 'Customer Lifetime Value',
    englishNameZh: '客户生命周期价值（LTV/CLV）',
    definitionEn: 'Total expected net profit a single customer generates over their entire relationship with the brand.',
    definitionZh: '单个客户在与品牌保持关系的全周期内预计带来的总净利润。',
    formulaOrExampleEn: 'LTV = (AOV x Gross Margin x Purchase Frequency/year) x Retention Lifespan.',
    formulaOrExampleZh: 'LTV =（客单价 x 毛利率 x 年购买频次）x 留存年限。',
    pitfallEn: 'Calculating LTV from top-line revenue instead of gross margin inflates perceived value and causes teams to overspend on CAC.',
    pitfallZh: '用总营收而非毛利计算 LTV 会虚增客户价值，导致团队在获客投放上过度烧钱。',
  },
  {
    slug: 'roas-vs-poas',
    term: 'ROAS vs. POAS',
    englishName: 'Return on Ad Spend vs. Profit on Ad Spend',
    domain: 'do-luong-marketing',
    domainLabel: 'Đo lường & Analytics',
    definition: 'ROAS đo doanh thu trên mỗi đồng quảng cáo; POAS đo lợi nhuận gộp thực tế (đã trừ COGS, phí sàn, voucher) trên mỗi đồng quảng cáo.',
    formulaOrExample: 'POAS = (Doanh thu × Biên gộp - Phí sàn) / Chi phí Ads. POAS < 1.0 nghĩa là chạy Ads càng nhiều càng lỗ.',
    pitfall: 'Chạy sản phẩm biên lợi nhuận 15% đạt ROAS 4.0x trông rất đẹp trên trình quản lý quảng cáo nhưng thực tế POAS chỉ 0.6x (lỗ nặng).',
    englishNameEn: 'Return on Ad Spend vs. Profit on Ad Spend',
    englishNameZh: '广告收入回报 vs. 广告利润回报',
    definitionEn: 'ROAS tracks revenue per ad dollar; POAS tracks actual gross profit (after COGS, fees, vouchers) per ad dollar.',
    definitionZh: 'ROAS 衡量每 1 元广告费产生的营收；POAS 衡量扣除成本、平台费与补贴后的真实毛利回报。',
    formulaOrExampleEn: 'POAS = (Revenue x Gross Margin - Marketplace Fees) / Ad Spend. POAS < 1.0 means scaling ads loses money.',
    formulaOrExampleZh: 'POAS =（营收 x 毛利率 - 平台费）/ 广告费。POAS < 1.0 说明放量投流反而越卖越亏。',
    pitfallEn: 'A 15%-margin SKU hitting 4.0x ROAS looks strong in Ads Manager, yet its POAS is just 0.6x — losing money on every order.',
    pitfallZh: '毛利率仅 15% 的商品即便 ROAS 达到 4.0x，真实 POAS 也只有 0.6x，每卖一单都在亏损。',
  },
  {
    slug: 'incrementality-testing',
    term: 'Incrementality (Tác động tăng thêm)',
    englishName: 'Incremental Lift Measurement',
    domain: 'do-luong-marketing',
    domainLabel: 'Đo lường & Analytics',
    definition: 'Đo lường phần doanh thu thực sự sinh ra NHỜ có quảng cáo (nếu không chạy quảng cáo thì khách hàng sẽ không mua), loại bỏ đơn hàng tự nhiên.',
    formulaOrExample: 'Thường đo qua Geo-lift test hoặc Holdout group (nhóm đối chứng không thấy quảng cáo).',
    pitfall: 'Quảng cáo Branded Search và Retargeting thường có ROAS nền tảng cực cao nhưng Incrementality thực tế rất thấp vì khách vốn đã định mua.',
    termEn: 'Incrementality Testing',
    termZh: '增量效应测试（Incrementality）',
    englishNameEn: 'Incremental Lift Measurement',
    englishNameZh: '增量提升衡量',
    definitionEn: 'Measures the revenue genuinely caused BY ads (purchases that would not have happened organically), stripping out baseline orders.',
    definitionZh: '衡量真正由广告带来的新增订单（剔除自然成交基线）。',
    formulaOrExampleEn: 'Typically measured via Geo-lift tests or Holdout control groups.',
    formulaOrExampleZh: '通常通过地理区域增量测试（Geo-lift）或留白对照组（Holdout Group）验证。',
    pitfallEn: 'Branded Search and Retargeting often boast high platform ROAS while delivering low true incrementality because buyers would have converted anyway.',
    pitfallZh: '品牌词搜索与再营销广告往往账面 ROAS 极高，但真实增量很低，因为用户原本就会自然下单。',
  },
  {
    slug: 'adstock-carryover',
    term: 'Adstock & Carryover Effect',
    englishName: 'Hiệu ứng tích lũy & dư âm quảng cáo',
    domain: 'quang-cao-b2b-tang-truong',
    domainLabel: 'Quảng cáo & Tăng trưởng',
    definition: 'Tác động của quảng cáo ở tuần trước vẫn còn ảnh hưởng đến nhận thức và quyết định mua ở các tuần sau đó theo hệ số suy giảm λ.',
    formulaOrExample: 'SEO và Brand Video có λ cao (0.65–0.8); Search Ads có λ thấp hơn vì tác động tức thời.',
    pitfall: 'Tắt ngay chiến dịch Brand Video sau 3 ngày chỉ vì chưa thấy đơn hàng trực tiếp sẽ bỏ lỡ hiệu ứng dư âm kéo dài 2–4 tuần sau đó.',
    termEn: 'Adstock & Carryover Effect',
    termZh: 'Adstock 与广告滞后效应',
    englishNameEn: 'Cumulative & decaying ad impact',
    englishNameZh: '广告记忆累积与衰减效应',
    definitionEn: 'Last week’s ad exposure still shapes awareness and purchases in following weeks, decaying at factor lambda.',
    definitionZh: '上周的广告曝光仍会影响未来几周的认知与购买决策，并按衰减系数 lambda 逐期减弱。',
    formulaOrExampleEn: 'SEO & Brand Video have high decay retention (0.65-0.8); Search Ads decay faster due to immediate intent capture.',
    formulaOrExampleZh: 'SEO 与品牌视频留存系数较高（0.65–0.8）；搜索广告即时性强，衰减更快。',
    pitfallEn: 'Killing a Brand Video campaign after 3 days for lacking instant conversions ignores 2-4 weeks of carryover lift.',
    pitfallZh: '若仅因前 3 天没有直接成交就关停品牌视频投放，会白白错失随后 2–4 周的滞后转化红利。',
  },
  {
    slug: 'hill-saturation-curve',
    term: 'Hill Saturation (Đường cong bão hòa)',
    englishName: 'Diminishing Marginal Returns',
    domain: 'quang-cao-b2b-tang-truong',
    domainLabel: 'Quảng cáo & Tăng trưởng',
    definition: 'Hàm phi tuyến mô tả hiệu quả quảng cáo tăng nhanh ở giai đoạn đầu nhưng chậm dần và bão hòa khi chi tiêu vượt ngưỡng.',
    formulaOrExample: 'R(x) = α · x^γ / (K^γ + x^γ). Dùng để tìm điểm tối ưu Marginal ROAS.',
    pitfall: 'Giả định tuyến tính "tăng gấp đôi ngân sách thì doanh thu gấp đôi" là nguyên nhân phổ biến khiến CPA tăng vọt khi scale Ads.',
    termEn: 'Hill Saturation Curve',
    termZh: 'Hill 饱和曲线',
    englishNameEn: 'Diminishing Marginal Returns',
    englishNameZh: '边际收益递减曲线',
    definitionEn: 'Nonlinear function showing ad efficiency rises fast early on, then slows and plateaus past a spend threshold.',
    definitionZh: '非线性函数：刻画广告回报初期快速增长，超过阈值后增速放缓并趋于饱和。',
    formulaOrExampleEn: 'R(x) = a * x^g / (K^g + x^g). Used to find the optimal Marginal ROAS point.',
    formulaOrExampleZh: 'R(x) = a * x^g / (K^g + x^g)，用于求解最优边际 ROAS 分配点。',
    pitfallEn: 'Assuming linear scaling ("double spend = double revenue") is the #1 reason CPA explodes during aggressive budget scale-ups.',
    pitfallZh: '错误假设线性增长（“预算翻倍 = 营收翻倍”）是放量期 CPA 失控飙升的首要原因。',
  },
  {
    slug: 'topic-cluster-seo',
    term: 'Topic Cluster & Pillar Page',
    englishName: 'Kiến trúc nội dung cụm chủ đề',
    domain: 'seo-content-marketing',
    domainLabel: 'SEO & Content',
    definition: 'Chiến lược SEO nhóm các bài viết chuyên sâu (Cluster) xoay quanh một trang tổng quan (Pillar) qua hệ thống Internal Link.',
    formulaOrExample: 'Giúp tăng Topical Authority và tránh lỗi Cannibalization (tự ăn thịt từ khóa).',
    pitfall: 'Viết 5 bài trùng cùng một Search Intent thay vì chia nhánh câu hỏi phụ sẽ khiến các bài tự cạnh tranh nhau trên Google.',
    termEn: 'Topic Cluster & Pillar Page',
    termZh: '主题集群与支柱页面',
    englishNameEn: 'Topic Cluster Content Architecture',
    englishNameZh: '主题集群内容架构',
    definitionEn: 'SEO architecture grouping deep Cluster articles around one comprehensive Pillar page via internal links.',
    definitionZh: '围绕一个综合支柱页（Pillar）通过内链聚集多篇深度子文章（Cluster）的 SEO 架构。',
    formulaOrExampleEn: 'Builds Topical Authority and prevents keyword cannibalization.',
    formulaOrExampleZh: '有助于提升主题权威度并避免内部关键词蚕食。',
    pitfallEn: 'Publishing multiple posts targeting the exact same search intent causes keyword cannibalization instead of cluster authority.',
    pitfallZh: '多篇文章瞄准完全相同的搜索意图会导致内部关键词蚕食，而非形成主题权威。',
  },
  {
    slug: 'search-intent-4-types',
    term: '4 Nhóm Search Intent',
    englishName: 'Ý định tìm kiếm của người dùng',
    domain: 'seo-content-marketing',
    domainLabel: 'SEO & Content',
    definition: 'Phân loại mục đích đằng sau truy vấn Google: Informational (Tìm hiểu), Navigational (Tìm thương hiệu), Commercial (So sánh), Transactional (Mua ngay).',
    formulaOrExample: 'Từ khóa "review phần mềm email" thuộc Commercial; "cài đặt GA4" thuộc Informational.',
    pitfall: 'Đẩy trang bán hàng (Product Page) cho từ khóa Informational sẽ khó lên Top vì lệch hoàn toàn loại nội dung Google muốn hiển thị.',
    termEn: '4 Types of Search Intent',
    termZh: '4 类核心搜索意图',
    englishNameEn: 'User Query Intent Taxonomy',
    englishNameZh: '用户查询意图分类',
    definitionEn: 'Categorizes the goal behind a Google query: Informational, Navigational, Commercial, and Transactional.',
    definitionZh: '按查询动机分为：信息型、导航型、商业调研型与交易型。',
    formulaOrExampleEn: '"best email software review" = Commercial; "how to set up GA4" = Informational.',
    formulaOrExampleZh: '“邮件营销软件评测”属于商业调研型；“如何安装 GA4”属于信息型。',
    pitfallEn: 'Trying to rank a hard-sell product page for an Informational query fails because it mismatches SERP intent.',
    pitfallZh: '用硬广商品页去抢占信息型搜索词很难拿到排名，因为与搜索引擎意图严重错配。',
  },
  {
    slug: 'utm-parameters-5',
    term: '5 Tham số UTM chuẩn GA4',
    englishName: 'Urchin Tracking Module',
    domain: 'do-luong-marketing',
    domainLabel: 'Đo lường & Analytics',
    definition: 'Các thẻ gắn sau URL để GA4 nhận diện chính xác nguồn lưu lượng: utm_source, utm_medium, utm_campaign, utm_content, utm_term.',
    formulaOrExample: '?utm_source=facebook&utm_medium=paid_social&utm_campaign=back_to_school_2026',
    pitfall: 'Tuyệt đối không gắn UTM vào liên kết nội bộ (Internal Links) trên chính website của bạn vì sẽ ghi đè nguồn gốc phiên truy cập (Session) ban đầu.',
    termEn: '5 Standard GA4 UTM Parameters',
    termZh: '5 个标准 GA4 UTM 参数',
    englishNameEn: 'Urchin Tracking Module',
    englishNameZh: '链接追踪参数',
    definitionEn: 'URL tags that let GA4 accurately attribute traffic: utm_source, utm_medium, utm_campaign, utm_content, utm_term.',
    definitionZh: '附加在 URL 后的标记，帮助 GA4 精准识别流量来源：source、medium、campaign、content、term。',
    formulaOrExampleEn: '?utm_source=facebook&utm_medium=paid_social&utm_campaign=back_to_school_2026',
    formulaOrExampleZh: '?utm_source=facebook&utm_medium=paid_social&utm_campaign=back_to_school_2026',
    pitfallEn: 'Never add UTM tags to internal links on your own website — doing so overwrites the original acquisition source and breaks attribution.',
    pitfallZh: '切勿在站内链接上添加 UTM 参数，否则会覆盖原始流量来源并破坏归因链路。',
  },
  {
    slug: 'rfm-segmentation',
    term: 'Mô hình phân khúc RFM',
    englishName: 'Recency - Frequency - Monetary',
    domain: 'crm-trai-nghiem-khach-hang',
    domainLabel: 'CRM & Trải nghiệm',
    definition: 'Phương pháp chấm điểm khách hàng dựa trên thời gian mua gần nhất (R), số lần mua (F) và tổng chi tiêu (M).',
    formulaOrExample: 'Nhóm Champions (5-5-5) nhận ưu đãi VIP; nhóm At-Risk (1-4-4) nhận chiến dịch Win-back.',
    pitfall: 'Gửi cùng một mã giảm giá 30% cho cả nhóm Champions lẫn nhóm sắp rời bỏ vừa lãng phí biên lợi nhuận vừa làm giảm cảm nhận giá trị VIP.',
    termEn: 'RFM Segmentation Model',
    termZh: 'RFM 客户分层模型',
    englishNameEn: 'Recency - Frequency - Monetary',
    englishNameZh: '最近购买 – 频次 – 金额',
    definitionEn: 'Customer scoring model based on how recently they bought (R), how often (F), and how much they spent (M).',
    definitionZh: '依据最近购买时间（R）、购买频率（F）与消费总额（M）对客户进行分层评分。',
    formulaOrExampleEn: 'Champions (5-5-5) get VIP perks; At-Risk (1-4-4) enter Win-back flows.',
    formulaOrExampleZh: '核心 VIP（5-5-5）享专属权益；流失预警客群（1-4-4）触发召回活动。',
    pitfallEn: 'Blasting the same 30% discount to Champions and At-Risk customers erodes margins on loyal buyers who would have paid full price.',
    pitfallZh: '向高忠诚 VIP 与流失预警客户群发相同的 30% 折扣券，既侵蚀利润又削弱高端体验。',
  },
  {
    slug: 'few-shot-prompting',
    term: 'Few-Shot & Chain-of-Thought',
    englishName: 'Kỹ thuật Prompt Engineering nâng cao',
    domain: 'ai-marketing',
    domainLabel: 'AI Marketing',
    definition: 'Few-Shot đưa ví dụ mẫu vào Prompt; Chain-of-Thought yêu cầu AI suy luận từng bước trước khi chốt kết quả Marketing.',
    formulaOrExample: 'Áp dụng khi viết Copywriting giữ đúng Brand Voice hoặc phân tích dữ liệu khảo sát.',
    pitfall: 'Đưa ví dụ mẫu mâu thuẫn nhau hoặc thiếu ngữ cảnh khách hàng mục tiêu khiến AI sinh nội dung chung chung, sáo rỗng.',
    termEn: 'Few-Shot & Chain-of-Thought',
    termZh: '少样本与思维链提示',
    englishNameEn: 'Advanced Prompt Engineering',
    englishNameZh: '进阶提示词工程技巧',
    definitionEn: 'Few-Shot includes sample outputs in the prompt; Chain-of-Thought asks the AI to reason step by step before answering.',
    definitionZh: 'Few-Shot 在提示中提供输出示例；Chain-of-Thought 引导 AI 分步推理后再得出结论。',
    formulaOrExampleEn: 'Useful for keeping brand voice consistent in copywriting or analyzing survey data.',
    formulaOrExampleZh: '适用于保持广告文案品牌调性一致或分析调研数据。',
    pitfallEn: 'Supplying inconsistent examples or omitting target persona context causes AI copy to drift into generic filler.',
    pitfallZh: '若示例风格互相矛盾或缺少目标受众画像，AI 输出仍会流于空洞套话。',
  },
  {
    slug: 'shapley-value-attribution',
    term: 'Shapley Value Attribution',
    englishName: 'Phân bổ đóng góp đa chạm theo Lý thuyết Trò chơi',
    domain: 'do-luong-marketing',
    domainLabel: 'Đo lường & Analytics',
    definition: 'Mô hình Data-Driven Attribution chia công bằng giá trị chuyển đổi cho mọi kênh tham gia vào hành trình khách hàng thay vì dồn 100% cho Last-Click.',
    formulaOrExample: 'Giúp không cắt nhầm ngân sách của SEO/Paid Social vốn đóng vai trò mở đầu phễu (Top-of-Funnel).',
    pitfall: 'Chỉ nhìn Last-Click trên Google Analytics sẽ dễ cắt sạch ngân sách TikTok/YouTube nhận diện thương hiệu, khiến lưu lượng tìm kiếm sụt mạnh sau 1 tháng.',
    termEn: 'Shapley Value Attribution',
    termZh: 'Shapley 值多触点归因',
    englishNameEn: 'Game-Theory Multi-Touch Attribution',
    englishNameZh: '基于博弈论的公平归因',
    definitionEn: 'Data-driven attribution fairly sharing conversion credit across every assisting channel instead of giving 100% to Last-Click.',
    definitionZh: '基于博弈论将转化功劳公平分配给旅程中参与协助的各个渠道，而非 100% 归于末次点击。',
    formulaOrExampleEn: 'Prevents mistakenly cutting Top-of-Funnel budgets like SEO or Paid Social.',
    formulaOrExampleZh: '避免误砍处于漏斗顶部的 SEO 或社媒种草预算。',
    pitfallEn: 'Relying purely on Last-Click often leads teams to slash upper-funnel TikTok/YouTube spend, starving branded search weeks later.',
    pitfallZh: '仅看末次点击往往会误砍 TikTok/YouTube 顶部种草预算，导致几周后品牌搜索流量断崖式下跌。',
  },
  {
    slug: 'stp-framework',
    term: 'Mô hình STP (Segmentation – Targeting – Positioning)',
    englishName: 'Chiến lược Phân khúc, Mục tiêu & Định vị',
    domain: 'chien-luoc-marketing',
    domainLabel: 'Chiến lược Marketing',
    definition: 'Khung chiến lược cốt lõi gồm 3 bước: chia thị trường thành nhóm đồng nhất (S), chọn phân khúc hấp dẫn nhất (T), và định vị giá trị khác biệt (P).',
    formulaOrExample: 'Định vị tốt luôn trả lời rõ: Cho ai? Khác biệt gì? Lý do để tin (RTB)?',
    pitfall: 'Nhầm lẫn Targeting là "bán cho tất cả mọi người từ 18–55 tuổi toàn quốc" khiến thông điệp loãng và ngân sách quảng cáo bị phân tán.',
    termEn: 'STP Framework (Segmentation, Targeting, Positioning)',
    termZh: 'STP 战略模型（细分、目标、定位）',
    englishNameEn: 'Core Strategic Marketing Framework',
    englishNameZh: '市场细分、目标市场与品牌定位',
    definitionEn: 'Three-stage strategic framework: segmenting a heterogeneous market (S), selecting the most attractive segments (T), and positioning a distinct value proposition (P).',
    definitionZh: '核心战略三步曲：细分异质市场（S）、选定高潜力目标客群（T）、建立差异化心智定位（P）。',
    formulaOrExampleEn: 'Strong positioning answers: For whom? What key difference? What Reason to Believe (RTB)?',
    formulaOrExampleZh: '清晰定位需回答：面向谁？核心差异是什么？可信支撑点（RTB）是什么？',
    pitfallEn: 'Defining target audiences as "everyone aged 18-55" dilutes messaging and wastes acquisition spend.',
    pitfallZh: '将目标客群宽泛定为“18–55 岁所有人”会稀释传播信息并浪费投放预算。',
  },
  {
    slug: 'aarrr-pirate-metrics',
    term: 'Phễu Tăng trưởng AARRR (Pirate Metrics)',
    englishName: 'Acquisition – Activation – Retention – Referral – Revenue',
    domain: 'quang-cao-b2b-tang-truong',
    domainLabel: 'Quảng cáo & Tăng trưởng',
    definition: 'Mô hình đo lường 5 nút thắt tăng trưởng sản phẩm số từ lúc thu hút người dùng đến khi họ trải nghiệm giá trị cốt lõi (Aha Moment), quay lại và trả tiền.',
    formulaOrExample: 'Nếu Retention 30 ngày < 10%, việc bơm thêm ngân sách Acquisition chỉ là "đổ nước vào xô thủng".',
    pitfall: 'Chạy ads kéo traffic ồ ạt (Acquisition) trước khi sửa lỗi trải nghiệm đăng ký/onboarding (Activation) làm cháy ngân sách.',
    termEn: 'AARRR Pirate Metrics Funnel',
    termZh: 'AARRR 海盗增长漏斗模型',
    englishNameEn: 'Acquisition, Activation, Retention, Referral, Revenue',
    englishNameZh: '获客、激活、留存、推荐与变现',
    definitionEn: 'Five-stage growth diagnostics tracking how users discover a product, reach the Aha Moment, retain, refer peers, and monetize.',
    definitionZh: '追踪用户从发现产品、体验核心价值（Aha Moment）、持续留存、口碑裂变到商业变现的五大增长环节。',
    formulaOrExampleEn: 'If 30-day Retention is below 10%, pouring budget into Acquisition is filling a leaky bucket.',
    formulaOrExampleZh: '若 30 日留存率低于 10%，继续砸钱买量无异于往漏水的桶里倒水。',
    pitfallEn: 'Scaling paid Acquisition before fixing broken onboarding (Activation) burns cash without building sustainable growth.',
    pitfallZh: '在修复新手引导（激活）断层前就盲目放大投放，只会加速消耗预算。',
  },
  {
    slug: 'jobs-to-be-done',
    term: 'Jobs-to-be-Done (JTBD)',
    englishName: 'Khung phân tích "Công việc khách hàng cần hoàn thành"',
    domain: 'nghien-cuu-thi-truong',
    domainLabel: 'Nghiên cứu & Insight',
    definition: 'Khách hàng không mua sản phẩm vì tính năng mà "thuê" sản phẩm để giải quyết một công việc cụ thể về mặt chức năng, cảm xúc hoặc xã hội.',
    formulaOrExample: 'Khi [tình huống], tôi muốn [động lực], để tôi có thể [kết quả mong đợi].',
    pitfall: 'Chỉ nhìn đối thủ cùng ngành (vd hãng khoan) mà bỏ qua đối thủ thay thế giải quyết cùng "Job" (vd móc dán tường không cần khoan).',
    termEn: 'Jobs-to-be-Done (JTBD)',
    termZh: '待办任务理论（JTBD）',
    englishNameEn: 'Customer Progress & Need Framework',
    englishNameZh: '客户需求与场景任务框架',
    definitionEn: 'Customers do not buy features; they "hire" a product to accomplish a specific functional, emotional, or social job.',
    definitionZh: '客户不是为功能买单，而是“雇佣”产品来完成特定的功能性、情感性或社交性任务。',
    formulaOrExampleEn: 'When [situation], I want to [motivation], so I can [expected outcome].',
    formulaOrExampleZh: '当处于[某情境]时，我希望[某动机]，从而实现[预期结果]。',
    pitfallEn: 'Tracking only direct category rivals misses substitute solutions that complete the same underlying customer job.',
    pitfallZh: '只盯着同品类竞品，容易忽视用完全不同形态解决同一“待办任务”的跨界替代品。',
  },
  {
    slug: 'decoy-anchoring-pricing',
    term: 'Price Anchoring & Decoy Effect',
    englishName: 'Neo giá & Hiệu ứng Mồi nhử',
    domain: 'san-pham-gia-phan-phoi',
    domainLabel: 'Sản phẩm & Giá',
    definition: 'Khách hàng đánh giá mức giá dựa trên mốc so sánh đầu tiên nhìn thấy (Anchor) hoặc gói mồi kém hấp dẫn (Decoy) đặt cạnh gói mục tiêu.',
    formulaOrExample: 'Đặt gói Enterprise 999k cạnh gói Pro 399k và gói Basic 349k (thiếu nhiều tính năng) để đẩy tỷ lệ chọn Pro.',
    pitfall: 'Tạo giá gốc "ảo" quá vô lý hoặc khuyến mãi quanh năm làm khách hàng mất niềm tin và phá hủy nhận thức giá trị thương hiệu.',
    termEn: 'Price Anchoring & Decoy Effect',
    termZh: '价格锚定与诱饵效应',
    englishNameEn: 'Behavioral Pricing Architecture',
    englishNameZh: '行为经济学定价架构',
    definitionEn: 'Buyers judge price relative to the first reference point (Anchor) or an asymmetrically inferior option (Decoy) next to the target tier.',
    definitionZh: '消费者会依据最先看到的参考价（锚点）或紧邻目标档位的劣势选项（诱饵）来判断性价比。',
    formulaOrExampleEn: 'Placing a $99 Enterprise tier beside a $39 Pro tier and a stripped-down $35 Basic tier nudges signups to Pro.',
    formulaOrExampleZh: '在 $39 专业版旁设置 $99 企业版和精简的 $35 基础版，能显著提升专业版转化。',
    pitfallEn: 'Fake inflated list prices or perpetual "90% off" timers destroy trust and train buyers never to pay full price.',
    pitfallZh: '虚标原价或常年“限时 1 折”会摧毁品牌信任，并让用户彻底拒绝原价购买。',
  },
  {
    slug: 'product-market-fit',
    term: 'Product-Market Fit (PMF) & Sean Ellis Test',
    englishName: 'Độ phù hợp Sản phẩm – Thị trường',
    domain: 'san-pham-gia-phan-phoi',
    domainLabel: 'Sản phẩm & Giá',
    definition: 'Trạng thái sản phẩm giải quyết đủ sâu nỗi đau của một thị trường đủ lớn, thể hiện qua giữ chân tự nhiên và truyền miệng mạnh.',
    formulaOrExample: 'Quy tắc Sean Ellis: Nếu ≥ 40% người dùng nói sẽ "rất thất vọng" nếu sản phẩm biến mất → dấu hiệu đạt PMF.',
    pitfall: 'Đổ tiền thuê KOL rầm rộ khi chưa đạt PMF chỉ giúp lan truyền nhanh hơn trải nghiệm sản phẩm chưa hoàn thiện.',
    termEn: 'Product-Market Fit (PMF) & Sean Ellis Test',
    termZh: '产品市场契合度（PMF）与 Sean Ellis 测试',
    englishNameEn: 'Market Validation Benchmark',
    englishNameZh: '产品与市场匹配验证基准',
    definitionEn: 'The stage where a product satisfies strong real-world market demand, visible through organic retention and word-of-mouth.',
    definitionZh: '产品深度满足足够大市场真实痛点的状态，表现为自然留存企稳与口碑自传播。',
    formulaOrExampleEn: 'Sean Ellis Benchmark: >= 40% of surveyed users saying they would be "very disappointed" if the product disappeared signals PMF.',
    formulaOrExampleZh: 'Sean Ellis 基准：若 >= 40% 用户表示“若产品消失会非常失望”，则说明具备 PMF 信号。',
    pitfallEn: 'Hiring expensive influencers before reaching PMF only accelerates word-of-mouth around an unready product.',
    pitfallZh: '在未达成 PMF 前重金投放达人，只会加速放大产品体验缺陷的负面口碑。',
  },
  {
    slug: 'hook-hold-rate-video',
    term: '3-Second Hook Rate & Hold Rate',
    englishName: 'Chỉ số giữ chân Video ngắn (TikTok / Reels)',
    domain: 'social-video-marketing',
    domainLabel: 'Social & Video',
    definition: 'Hook Rate = Lượt xem ≥ 3 giây / Tổng lượt hiển thị; Hold Rate = Lượt xem ≥ 15 giây (hoặc hết video) / Lượt xem ≥ 3 giây.',
    formulaOrExample: 'Hook Rate tốt ≥ 30–35%; nếu Hook cao nhưng Hold thấp → mở đầu hấp dẫn nhưng phần thân bị đuối nhịp.',
    pitfall: 'Làm Hook giật gân câu view (clickbait) không liên quan đến sản phẩm khiến tỷ lệ thoát sau giây thứ 4 tăng vọt và không ra đơn.',
    termEn: '3-Second Hook Rate & Hold Rate',
    termZh: '短视频 3 秒停滑率与完播留存率',
    englishNameEn: 'Short-Form Video Retention Diagnostics',
    englishNameZh: '短视频留存诊断指标',
    definitionEn: 'Hook Rate = 3-second views / impressions; Hold Rate = ThruPlays (15s+ or full watch) / 3-second views.',
    definitionZh: 'Hook Rate = 3 秒播放数 / 总曝光；Hold Rate = 15 秒或完播数 / 3 秒播放数。',
    formulaOrExampleEn: 'Strong Hook Rate >= 30-35%; high Hook with low Hold means the opening worked but the body lost pacing.',
    formulaOrExampleZh: '健康 Hook Rate >= 30–35%；若 Hook 高但 Hold 低，说明开头吸睛但中后段节奏拖沓。',
    pitfallEn: 'Unrelated clickbait hooks spike 3-second views but cause immediate drop-offs and zero purchase intent.',
    pitfallZh: '与产品无关的标题党开头虽能拉高 3 秒点击，却会导致第 4 秒断崖流失且零转化。',
  },
  {
    slug: 'brand-equity-cbbe',
    term: 'Tháp Tài sản Thương hiệu CBBE (Keller)',
    englishName: 'Customer-Based Brand Equity',
    domain: 'thuong-hieu-hanh-vi-khach-hang',
    domainLabel: 'Thương hiệu & Hành vi',
    definition: 'Mô hình 4 tầng xây dựng thương hiệu bền vững: Nhận diện (Identity) → Ý nghĩa (Meaning) → Phản hồi (Response) → Cộng hưởng trung thành (Resonance).',
    formulaOrExample: 'Đỉnh tháp Resonance là khi khách hàng chủ động bảo vệ và giới thiệu thương hiệu như một phần bản sắc cá nhân.',
    pitfall: 'Nhảy cóc làm chiến dịch kêu gọi lòng trung thành khi khách hàng thậm chí chưa nhớ nổi thương hiệu bán gì (thiếu tầng Salience).',
    termEn: 'Keller’s CBBE Brand Equity Pyramid',
    termZh: '凯勒 CBBE 品牌资产金字塔',
    englishNameEn: 'Customer-Based Brand Equity',
    englishNameZh: '基于消费者的品牌资产模型',
    definitionEn: 'Four-tier brand building pyramid: Salience (Identity) -> Performance & Imagery (Meaning) -> Judgments & Feelings (Response) -> Resonance.',
    definitionZh: '四层品牌建设模型：显著性（认知）-> 绩效与形象（内涵）-> 评判与感受（反应）-> 深度共鸣（忠诚）。',
    formulaOrExampleEn: 'Peak Resonance occurs when customers actively advocate for the brand as part of their identity.',
    formulaOrExampleZh: '金字塔顶端的共鸣，指消费者将品牌视为自我认同的一部分并自发安利。',
    pitfallEn: 'Running loyalty or advocacy campaigns before establishing basic brand salience fails because buyers do not yet know what you stand for.',
    pitfallZh: '在消费者尚未建立基础认知（显著性）前就强推忠诚度活动，往往事倍功半。',
  },
  {
    slug: 'mental-physical-availability',
    term: 'Mental & Physical Availability',
    englishName: 'Độ sẵn có trong tâm trí & tại điểm bán',
    domain: 'thuong-hieu-hanh-vi-khach-hang',
    domainLabel: 'Thương hiệu & Hành vi',
    definition: 'Hai trụ cột tăng trưởng thương hiệu của Ehrenberg-Bass: khách dễ nhớ đến bạn khi phát sinh nhu cầu (Mental) và dễ mua được bạn ngay lúc đó (Physical).',
    formulaOrExample: 'Tài sản nhận diện đặc trưng (Distinctive Brand Assets: màu sắc, jingle, linh vật) giúp rút ngắn thời gian nhận ra thương hiệu.',
    pitfall: 'Thay đổi logo, màu sắc và thông điệp liên tục mỗi năm khiến thương hiệu tự xóa sạch ký ức đã tích lũy trong tâm trí khách hàng.',
    termEn: 'Mental & Physical Availability',
    termZh: '心智可得性与实体可得性',
    englishNameEn: 'Ehrenberg-Bass Brand Growth Pillars',
    englishNameZh: 'Ehrenberg-Bass 品牌增长双支柱',
    definitionEn: 'Two brand growth drivers: being easily recalled in buying moments (Mental) and being effortless to find and purchase (Physical).',
    definitionZh: '品牌增长双引擎：在消费需求触发时容易被想起（心智可得性），且在渠道中容易买到（实体可得性）。',
    formulaOrExampleEn: 'Distinctive Brand Assets (colors, sonic logos, mascots) speed up brand recognition at the shelf or feed.',
    formulaOrExampleZh: '独特品牌资产（色彩、声音标识、吉祥物）能大幅缩短消费者在货架或信息流中的识别时间。',
    pitfallEn: 'Constantly redesigning colors, slogans, and visual identity every year destroys accumulated memory structures.',
    pitfallZh: '每年频繁更换品牌色、口号与视觉锤，会不断清零已积累的消费者记忆结构。',
  },
  {
    slug: 'zero-first-party-data',
    term: 'Zero-Party vs. First-Party Data',
    englishName: 'Dữ liệu khách hàng chủ động chia sẻ & Dữ liệu hành vi sở hữu',
    domain: 'crm-trai-nghiem-khach-hang',
    domainLabel: 'CRM & Trải nghiệm',
    definition: 'Zero-Party là dữ liệu khách chủ động khai báo (quiz chọn da, sở thích); First-Party là dữ liệu hành vi thu trên kênh sở hữu (web, app, đơn hàng).',
    formulaOrExample: 'Trong kỷ nguyên hạn chế Third-Party Cookie, kết hợp Zero + First-Party giúp cá nhân hóa Email/Zalo chuẩn xác.',
    pitfall: 'Bắt khách điền form 15 trường ngay lần đầu truy cập mà không trao lại giá trị (ebook, quiz chẩn đoán) làm tỷ lệ thoát tăng mạnh.',
    termEn: 'Zero-Party vs. First-Party Data',
    termZh: '零方数据与一方数据',
    englishNameEn: 'Owned Privacy-First Customer Data',
    englishNameZh: '隐私优先的自有客户数据体系',
    definitionEn: 'Zero-Party data is proactively shared by customers (preference quizzes); First-Party data is observed across owned properties (site, app, orders).',
    definitionZh: '零方数据由客户主动提供（如偏好测试）；一方数据来自企业自有渠道的行为记录（网站、App、订单）。',
    formulaOrExampleEn: 'In a post-third-party-cookie era, combining Zero + First-Party data powers accurate CRM personalization.',
    formulaOrExampleZh: '在第三方 Cookie 受限时代，结合零方与一方数据是精准个性化触达的核心基础。',
    pitfallEn: 'Forcing visitors to fill a 15-field form without a clear value exchange (quiz, template, discount) tanks conversion rates.',
    pitfallZh: '若不提供明确价值交换（诊断工具、资料包、优惠）就要求填写 15 项表单，转化率会大幅暴跌。',
  },
  {
    slug: 'geo-generative-engine-optimization',
    term: 'GEO (Generative Engine Optimization)',
    englishName: 'Tối ưu nội dung để được AI Search trích dẫn',
    domain: 'seo-content-marketing',
    domainLabel: 'SEO & Content',
    definition: 'Tối ưu cấu trúc bài viết (Answer-First, định nghĩa rõ, số liệu có nguồn, Schema JSON-LD) để ChatGPT, Perplexity và Google AI Overviews trích dẫn làm nguồn tin cậy.',
    formulaOrExample: 'Mỗi mục H2 nên mở đầu bằng 1–2 câu trả lời trực diện trước khi đi vào phân tích chi tiết.',
    pitfall: 'Viết bài dài dòng nhưng thiếu số liệu xác thực, không ghi rõ tác giả/nguồn sẽ bị AI bỏ qua khi tổng hợp câu trả lời.',
    termEn: 'GEO (Generative Engine Optimization)',
    termZh: 'GEO（生成式引擎优化）',
    englishNameEn: 'AI Search Citation Optimization',
    englishNameZh: 'AI 搜索引用优化',
    definitionEn: 'Structuring content with answer-first clarity, sourced statistics, and JSON-LD Schema so ChatGPT, Perplexity, and Google AI Overviews cite it.',
    definitionZh: '通过结论先行、权威数据来源与 JSON-LD 结构化标记，提升内容被 ChatGPT、Perplexity 和 Google AI Overviews 引用的概率。',
    formulaOrExampleEn: 'Open each H2 section with a crisp 1-2 sentence direct answer before diving into detailed commentary.',
    formulaOrExampleZh: '每个 H2 小节开头先用 1–2 句话给出直接结论，再展开深度分析。',
    pitfallEn: 'Long, opinionated walls of text without citations, dates, or clear entities are routinely skipped by AI retrieval engines.',
    pitfallZh: '缺乏数据引用、时间戳与清晰实体的冗长抒情长文，通常会被 AI 检索系统直接忽略。',
  },
  {
    slug: 'rag-marketing-knowledge',
    term: 'RAG trong AI Marketing',
    englishName: 'Retrieval-Augmented Generation',
    domain: 'ai-marketing',
    domainLabel: 'AI Marketing',
    definition: 'Kỹ thuật cho AI truy xuất tài liệu nội bộ (Brand Guidelines, bảng giá, FAQ, báo cáo) trước khi sinh câu trả lời để đảm bảo chính xác và giảm ảo giác.',
    formulaOrExample: 'Chatbot CSKH dùng RAG sẽ trả lời đúng chính sách đổi trả mới nhất thay vì tự bịa thông tin.',
    pitfall: 'Nạp tài liệu cũ đã hết hạn hoặc mâu thuẫn nhau vào kho tri thức RAG sẽ khiến AI trích dẫn sai chính sách dù không "bịa".',
    termEn: 'RAG in AI Marketing',
    termZh: 'AI 营销中的 RAG 检索增强生成',
    englishNameEn: 'Retrieval-Augmented Generation',
    englishNameZh: '检索增强生成技术',
    definitionEn: 'Grounding LLM responses by retrieving verified internal docs (Brand Guidelines, pricing, FAQs) into context before generation.',
    definitionZh: '在生成回复前先从企业知识库（品牌规范、价目表、FAQ）检索核验文档，显著降低 AI 幻觉。',
    formulaOrExampleEn: 'A RAG-powered support bot quotes the exact current return policy instead of inventing terms.',
    formulaOrExampleZh: '接入 RAG 的客服机器人会准确引用最新退换货政策，而非胡编条款。',
    pitfallEn: 'Feeding outdated or conflicting PDFs into a RAG knowledge base causes the AI to confidently quote obsolete policies.',
    pitfallZh: '若 RAG 知识库中混入过期或互相矛盾的旧文档，AI 也会自信地输出错误政策。',
  },
  {
    slug: 'pesomodel-media',
    term: 'Mô hình Truyền thông PESO',
    englishName: 'Paid – Earned – Shared – Owned Media',
    domain: 'chien-luoc-marketing',
    domainLabel: 'Chiến lược Marketing',
    definition: 'Khung tích hợp 4 nhóm kênh truyền thông: Trả phí (Paid), Lan tỏa tự nhiên/Báo chí (Earned), Mạng xã hội chia sẻ (Shared) và Kênh sở hữu (Owned).',
    formulaOrExample: 'Dùng Paid Ads khuếch đại bài Blog (Owned), tạo thảo luận trên Social (Shared) để thu hút báo chí đưa tin (Earned).',
    pitfall: 'Phụ thuộc 100% vào Paid Ads mà không xây Owned Media (Website/Email/Cộng đồng) khiến doanh nghiệp kiệt quệ khi giá thầu CPM tăng.',
    termEn: 'PESO Integrated Media Model',
    termZh: 'PESO 整合媒体模型',
    englishNameEn: 'Paid, Earned, Shared, Owned Media',
    englishNameZh: '付费、赢得、共享与自有媒体',
    definitionEn: 'Integrated framework orchestrating Paid ads, Earned PR/press, Shared social conversations, and Owned channels (website, email, app).',
    definitionZh: '统筹付费广告（Paid）、公关口碑（Earned）、社交互动（Shared）与自有阵地（Owned）的四维媒体框架。',
    formulaOrExampleEn: 'Amplify an Owned blog guide via Paid Ads to spark Shared social discussion and earn press coverage.',
    formulaOrExampleZh: '用付费广告放大自有官网深度文章，引发社交讨论并撬动媒体自发报道。',
    pitfallEn: 'Relying 100% on Paid Media without building Owned assets leaves the business vulnerable whenever ad CPMs rise.',
    pitfallZh: '100% 依赖付费买量而不沉淀自有流量阵地，一旦平台 CPM 上涨企业便会陷入被动。',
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
    en?: RawArticleQuizLocale;
    zh?: RawArticleQuizLocale;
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
    const en = item?.quiz?.en;
    const zh = item?.quiz?.zh;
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
      promptEn: en?.prompt,
      promptZh: zh?.prompt || en?.prompt,
      options: vi.options,
      optionsEn: en?.options && en.options.length === 4 ? en.options : undefined,
      optionsZh:
        zh?.options && zh.options.length === 4
          ? zh.options
          : en?.options && en.options.length === 4
            ? en.options
            : undefined,
      correctIndex: vi.correctIndex,
      explanation: vi.explanation,
      explanationEn: en?.explanation,
      explanationZh: zh?.explanation || en?.explanation,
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

export function getMasteredFlashcardsCount(): number {
  try {
    const raw = localStorage.getItem(KEY_MASTERED);
    const list = raw ? (JSON.parse(raw) as string[]) : [];
    return Array.isArray(list) ? list.length : 0;
  } catch {
    return 0;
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

  if (days < 30) {
    return tx({
      vi: `${days} ngày`,
      en: `${days} ${days === 1 ? 'day' : 'days'}`,
      zh: `${days} 天`,
    });
  }
  const months = Math.round(days / 30);
  return tx({
    vi: `${months} tháng`,
    en: `${months} ${months === 1 ? 'month' : 'months'}`,
    zh: `${months} 个月`,
  });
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
        title: tx({ vi: 'Khai chiến Đấu trường Arena', en: 'Knowledge Arena Sprint', zh: '竞技场冲刺挑战' }),
        desc: tx({
          vi: 'Hoàn thành 1 lượt trắc nghiệm kiến thức Marketing & AI',
          en: 'Complete 1 Marketing & AI knowledge quiz round',
          zh: '完成 1 轮市场营销与 AI 知识测验',
        }),
        target: 1,
        current: 0,
        rewardVne: 30,
        completed: false,
        claimed: false,
      },
      {
        id: 'srs_review',
        title: tx({ vi: 'Ôn tập Flashcard SM-2', en: 'SM-2 Flashcard Recall', zh: 'SM-2 抽认卡复习' }),
        desc: tx({
          vi: 'Chấm điểm trí nhớ 5 thẻ thuật ngữ & công thức Marketing',
          en: 'Rate memory recall on 5 marketing concept & formula cards',
          zh: '完成 5 张营销术语与公式卡片的记忆自评',
        }),
        target: 5,
        current: 0,
        rewardVne: 25,
        completed: false,
        claimed: false,
      },
      {
        id: 'revenge_mistake',
        title: tx({ vi: 'Vá lỗ hổng Mistake Vault', en: 'Clear the Mistake Vault', zh: '错题本复仇特训' }),
        desc: tx({
          vi: 'Giải đúng lại 1 câu hỏi từng sai trong Kho Lỗi sai',
          en: 'Correctly answer 1 previously missed question in Mistake Vault',
          zh: '在错题本（Mistake Vault）中答对 1 道曾错题',
        }),
        target: 1,
        current: 0,
        rewardVne: 20,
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
    // Always localize quest labels and sync updated reward values dynamically.
    return {
      ...parsed,
      quests: parsed.quests.map((q) => {
        const meta = fallback.quests.find((f) => f.id === q.id);
        return meta ? { ...q, title: meta.title, desc: meta.desc, rewardVne: meta.rewardVne } : q;
      }),
    };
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
    return {
      ok: false,
      message: tx({
        vi: 'Nhiệm vụ chưa hoàn thành hoặc đã nhận thưởng.',
        en: 'Quest is not completed yet or reward already claimed.',
        zh: '任务尚未完成或奖励已领取。',
      }),
      state,
    };
  }
  state.quests = state.quests.map((q) => (q.id === questId ? { ...q, claimed: true } : q));
  try {
    localStorage.setItem(KEY_QUESTS, JSON.stringify(state));
  } catch {
    // Ignore
  }
  const res = claimPracticePoints(
    target.rewardVne,
    `${tx({ vi: 'Nhiệm vụ ngày', en: 'Daily quest', zh: '每日任务' })}: ${target.title}`,
  );
  return { ok: true, message: res.message, state };
}
