import type { SupportedLanguage } from '../../i18n/i18nService';

/**
 * Dữ liệu tĩnh của AI Lab: chế độ chấm bài, câu hỏi gợi ý, thư viện prompt và FAQ.
 * Mỗi mục có đủ 3 ngôn ngữ: Tiếng Việt (vi), English (en), 简体中文 (zh).
 */

export type ReviewModeId =
  | 'imc_plan'
  | 'content_social'
  | 'seo_brief'
  | 'brand_positioning'
  | 'thesis_research'
  | 'thesis_applied'
  | 'prompt_copy';

export interface ReviewMode {
  id: ReviewModeId;
  label: string;
  labelEn: string;
  labelZh: string;
  desc: string;
  descEn: string;
  descZh: string;
  role: string;
  roleEn: string;
  roleZh: string;
  criteria: string[];
  criteriaEn: string[];
  criteriaZh: string[];
  placeholder: string;
  placeholderEn: string;
  placeholderZh: string;
}

export const REVIEW_MODES: ReviewMode[] = [
  {
    id: 'imc_plan',
    label: 'Kế hoạch IMC / Digital',
    labelEn: 'IMC / Digital Plan',
    labelZh: 'IMC / 数字营销计划',
    desc: 'Mục tiêu, insight, big idea, kênh, ngân sách, KPI',
    descEn: 'Objectives, insight, big idea, channels, budget, KPIs',
    descZh: '目标、洞察、Big Idea、渠道、预算、KPI',
    role: 'Giảng viên kiêm Giám đốc Chiến lược Digital Marketing',
    roleEn: 'Lecturer and Digital Marketing Strategy Director',
    roleZh: '市场营销讲师兼数字营销战略总监',
    criteria: [
      'Mục tiêu SMART và gắn với mục tiêu kinh doanh',
      'Chân dung khách hàng và insight có cơ sở dữ liệu',
      'Big idea và thông điệp chủ đạo nhất quán',
      'Phân bổ kênh theo phễu và ngân sách hợp lý (CAC, ROAS)',
      'Kế hoạch đo lường: KPI, GA4, UTM, mốc đánh giá',
    ],
    criteriaEn: [
      'SMART objectives tied to business goals',
      'Customer persona and data-backed insight',
      'Consistent big idea and key message',
      'Funnel-based channel mix and sensible budget (CAC, ROAS)',
      'Measurement plan: KPIs, GA4, UTM, checkpoints',
    ],
    criteriaZh: [
      'SMART 目标并与商业目标紧密挂钩',
      '用户画像与有数据支撑的消费者洞察',
      'Big Idea 与核心信息高度一致',
      '按漏斗配置渠道且预算合理（CAC、ROAS）',
      '衡量计划：KPI、GA4、UTM 与复盘节点',
    ],
    placeholder: 'Dán tóm tắt kế hoạch: bối cảnh, mục tiêu, khách hàng mục tiêu, big idea, kênh, ngân sách, KPI...',
    placeholderEn: 'Paste your plan summary: context, objectives, target audience, big idea, channels, budget, KPIs...',
    placeholderZh: '粘贴方案摘要：背景、目标、目标人群、Big Idea、渠道、预算、KPI...',
  },
  {
    id: 'content_social',
    label: 'Content plan / Social',
    labelEn: 'Content plan / Social',
    labelZh: '内容计划 / 社交媒体',
    desc: 'Content pillar, lịch đăng, định dạng, tương tác',
    descEn: 'Content pillars, calendar, formats, engagement',
    descZh: '内容支柱、排期表、形式、互动设计',
    role: 'Content Lead nhiều năm kinh nghiệm vận hành fanpage, TikTok và cộng đồng',
    roleEn: 'Content Lead experienced in running fanpages, TikTok and communities',
    roleZh: '拥有多年社媒、TikTok 与社群运营经验的 Content Lead',
    criteria: [
      'Content pillar rõ ràng, bám mục tiêu và chân dung khách hàng',
      'Định dạng phù hợp từng nền tảng (Facebook, TikTok, Instagram...)',
      'Lịch đăng khả thi về tần suất và nguồn lực',
      'Hook, CTA và khả năng tạo tương tác',
      'Chỉ số đo lường và cách tối ưu sau mỗi chu kỳ',
    ],
    criteriaEn: [
      'Clear content pillars tied to goals and persona',
      'Formats that fit each platform (Facebook, TikTok, Instagram...)',
      'Feasible posting cadence and resources',
      'Hooks, CTAs and engagement potential',
      'Metrics and an optimisation loop per cycle',
    ],
    criteriaZh: [
      '内容支柱清晰，紧扣目标与用户画像',
      '内容形式适配各平台（Facebook、TikTok、Instagram 等）',
      '发布频率与资源安排切实可行',
      '开头 Hook、CTA 与互动潜力',
      '衡量指标及每周期优化闭环',
    ],
    placeholder: 'Dán content plan hoặc lịch đăng: mục tiêu, pillar, ví dụ bài đăng, tần suất, kênh...',
    placeholderEn: 'Paste your content plan or calendar: goals, pillars, sample posts, cadence, channels...',
    placeholderZh: '粘贴内容计划或排期表：目标、内容支柱、帖子示例、频率、平台...',
  },
  {
    id: 'seo_brief',
    label: 'SEO brief / Bài chuẩn SEO',
    labelEn: 'SEO brief / SEO article',
    labelZh: 'SEO Brief / SEO 文章',
    desc: 'Search intent, từ khóa, cấu trúc, E-E-A-T',
    descEn: 'Search intent, keywords, structure, E-E-A-T',
    descZh: '搜索意图、关键词、结构、E-E-A-T',
    role: 'SEO Manager am hiểu Google Search, E-E-A-T và AI Overviews',
    roleEn: 'SEO Manager versed in Google Search, E-E-A-T and AI Overviews',
    roleZh: '精通 Google Search、E-E-A-T 与 AI Overviews 的 SEO 经理',
    criteria: [
      'Đúng search intent và chọn từ khóa chính/phụ hợp lý',
      'Cấu trúc heading, độ phủ chủ đề so với đối thủ',
      'E-E-A-T: trải nghiệm, nguồn dẫn, tác giả',
      'Title, meta description, internal link, schema',
      'Khả năng được trích dẫn trong AI Overviews/chatbot (AEO/GEO)',
    ],
    criteriaEn: [
      'Matches search intent with sensible primary/secondary keywords',
      'Heading structure and topical coverage vs competitors',
      'E-E-A-T: experience, sources, authorship',
      'Title, meta description, internal links, schema',
      'Likelihood of being cited by AI Overviews/chatbots (AEO/GEO)',
    ],
    criteriaZh: [
      '匹配搜索意图，主/副关键词选择合理',
      '标题层级结构与相对竞品的主题覆盖度',
      'E-E-A-T：真实经验、引用来源、作者背景',
      'Title、Meta Description、内链与 Schema',
      '被 AI Overviews/对话机器人引用的潜力（AEO/GEO）',
    ],
    placeholder: 'Dán SEO brief hoặc bài viết (kèm từ khóa mục tiêu nếu có)...',
    placeholderEn: 'Paste your SEO brief or article (include the target keyword if any)...',
    placeholderZh: '粘贴 SEO Brief 或文章正文（如有目标关键词请一并附上）...',
  },
  {
    id: 'brand_positioning',
    label: 'Định vị thương hiệu',
    labelEn: 'Brand positioning',
    labelZh: '品牌定位',
    desc: 'STP, tuyên bố định vị, điểm khác biệt',
    descEn: 'STP, positioning statement, differentiation',
    descZh: 'STP、定位宣言、差异化卖点',
    role: 'Chuyên gia Chiến lược Thương hiệu',
    roleEn: 'Brand Strategy expert',
    roleZh: '品牌战略专家',
    criteria: [
      'Phân khúc và chọn thị trường mục tiêu có lập luận',
      'Tuyên bố định vị rõ khách hàng, nhu cầu, lợi ích, lý do tin',
      'Điểm khác biệt so với đối thủ cụ thể và khó sao chép',
      'Nhất quán giữa định vị, tính cách thương hiệu và 4P/7P',
    ],
    criteriaEn: [
      'Reasoned segmentation and target market choice',
      'Positioning statement covering audience, need, benefit, reason to believe',
      'Specific, hard-to-copy differentiation vs competitors',
      'Consistency between positioning, brand personality and 4P/7P',
    ],
    criteriaZh: [
      '市场细分与目标市场选择有充分论证',
      '定位宣言涵盖人群、需求、利益点与信任状（RTB）',
      '相对竞品的差异化具体且难以复制',
      '定位、品牌人格与 4P/7P 保持一致',
    ],
    placeholder: 'Dán phần phân tích STP, tuyên bố định vị, đối thủ và điểm khác biệt...',
    placeholderEn: 'Paste your STP analysis, positioning statement, competitors and differentiation...',
    placeholderZh: '粘贴 STP 分析、定位宣言、竞品对比与差异化说明...',
  },
  {
    id: 'thesis_research',
    label: 'Khóa luận hướng nghiên cứu',
    labelEn: 'Research thesis',
    labelZh: '研究型毕业论文',
    desc: 'Khoảng trống, mô hình, giả thuyết, thang đo',
    descEn: 'Gap, model, hypotheses, measures',
    descZh: '研究缺口、模型、假设、量表',
    role: 'Giảng viên hướng dẫn khóa luận tốt nghiệp ngành Marketing, chuẩn đánh giá trình độ đại học',
    roleEn: 'Marketing thesis supervisor, judging at undergraduate level',
    roleZh: '市场营销本科毕业论文指导教师',
    criteria: [
      'Vấn đề, khoảng trống và câu hỏi nghiên cứu',
      'Lý thuyết nền và lập luận cho từng giả thuyết',
      'Thang đo kế thừa có nguồn, phù hợp khái niệm',
      'Phương pháp: mẫu, thu thập, phân tích (SPSS/PLS-SEM)',
      'Văn phong học thuật và trích dẫn APA',
    ],
    criteriaEn: [
      'Problem, research gap and questions',
      'Underpinning theory and argument for each hypothesis',
      'Adapted measures with sources that fit the constructs',
      'Method: sample, data collection, analysis (SPSS/PLS-SEM)',
      'Academic style and APA citations',
    ],
    criteriaZh: [
      '研究问题、研究缺口（Research Gap）清晰',
      '基础理论与各假设推导论证充分',
      '量表继承来源明确且契合构念',
      '研究方法：抽样、收集与分析（SPSS/PLS-SEM）',
      '学术写作规范与 APA 引用格式',
    ],
    placeholder: 'Dán đề cương hoặc một chương: tên đề tài, mục tiêu, mô hình, giả thuyết, thang đo...',
    placeholderEn: 'Paste your proposal or a chapter: title, objectives, model, hypotheses, measures...',
    placeholderZh: '粘贴开题报告或章节内容：题目、目标、概念模型、假设、量表...',
  },
  {
    id: 'thesis_applied',
    label: 'Khóa luận ứng dụng / Báo cáo thực tập',
    labelEn: 'Applied thesis / Internship report',
    labelZh: '应用型论文 / 实习报告',
    desc: 'Thực trạng doanh nghiệp và giải pháp',
    descEn: 'Company situation analysis and solutions',
    descZh: '企业现状分析与改进方案',
    role: 'Giảng viên hướng dẫn khóa luận ứng dụng ngành Marketing, từng làm quản lý marketing doanh nghiệp',
    roleEn: 'Applied marketing thesis supervisor with in-house marketing management experience',
    roleZh: '具有企业营销管理经验的应用型毕业论文导师',
    criteria: [
      'Cơ sở lý luận dùng được để phân tích, không chép giáo trình',
      'Thực trạng có số liệu, nguồn và đánh giá ưu/nhược rõ',
      'Giải pháp bám đúng vấn đề đã phân tích',
      'Tính khả thi: nguồn lực, chi phí, lộ trình, KPI',
      'Trình bày, bảng biểu và trích dẫn',
    ],
    criteriaEn: [
      'Usable theoretical basis, not copied textbook content',
      'Situation analysis with data, sources and clear pros/cons',
      'Solutions that address the problems found',
      'Feasibility: resources, cost, roadmap, KPIs',
      'Presentation, tables and citations',
    ],
    criteriaZh: [
      '理论框架可用于实际分析而非照搬教材',
      '现状分析有数据、有来源、优缺点明确',
      '解决方案精准对应前文诊断的问题',
      '可行性：资源、预算、路线图与 KPI',
      '排版呈现、图表与引用规范',
    ],
    placeholder: 'Dán phần thực trạng và giải pháp (hoặc mục lục kèm tóm tắt từng chương)...',
    placeholderEn: 'Paste your situation analysis and solutions (or the outline with chapter summaries)...',
    placeholderZh: '粘贴企业现状分析与改进方案（或目录及各章摘要）...',
  },
  {
    id: 'prompt_copy',
    label: 'Prompt / Ad copy',
    labelEn: 'Prompt / Ad copy',
    labelZh: 'Prompt / 广告文案',
    desc: 'Độ rõ, đối tượng, hook, CTA và bản viết lại',
    descEn: 'Clarity, audience, hook, CTA and a rewrite',
    descZh: '清晰度、受众、Hook、CTA 与改写建议',
    role: 'Chuyên gia AI Marketing và Copywriting',
    roleEn: 'AI Marketing and Copywriting expert',
    roleZh: 'AI 营销与广告文案专家',
    criteria: [
      'Ngữ cảnh, vai trò và đối tượng mục tiêu rõ ràng',
      'Hook và lợi ích cụ thể, tránh chung chung',
      'CTA và phù hợp nền tảng/định dạng',
      'Rủi ro: ảo giác, sai chính sách quảng cáo, giọng điệu',
    ],
    criteriaEn: [
      'Clear context, role and target audience',
      'Specific hook and benefits, not generic',
      'CTA and fit with platform/format',
      'Risks: hallucination, ad-policy issues, tone',
    ],
    criteriaZh: [
      '背景、角色与目标受众清晰',
      'Hook 与核心利益点具体不空洞',
      'CTA 明确且适配平台与格式',
      '风险排查：AI 幻觉、广告违规词与语气问题',
    ],
    placeholder: 'Dán prompt hoặc mẫu quảng cáo bạn muốn tối ưu...',
    placeholderEn: 'Paste the prompt or ad copy you want to improve...',
    placeholderZh: '粘贴需要优化的 Prompt 或广告文案...',
  },
];

function resolveLang(langOrIsEn: SupportedLanguage | boolean): SupportedLanguage {
  if (typeof langOrIsEn === 'string') return langOrIsEn;
  return langOrIsEn ? 'en' : 'vi';
}

export function buildReviewSystemPrompt(mode: ReviewMode, langOrIsEn: SupportedLanguage | boolean): string {
  const lang = resolveLang(langOrIsEn);
  if (lang === 'zh') {
    const criteria = mode.criteriaZh.map((c, i) => `${i + 1}. ${c}`).join('\n');
    return `你是一名${mode.roleZh}。请公正、具体地批改学生的作品。必须使用简体中文（zh-CN）和 Markdown 格式作答（可保留必要的英文营销术语，严禁出现越南语）。

评分标准：
${criteria}

请严格按以下结构输出：
## 总体评价
2-3 句话概括，并给出 10 分制总分。
## 评分细则表
Markdown 表格，列名为 | 评分维度 | 得分 /10 | 点评 |，每个标准一行。
## 待改进问题
分为 **严重**、**中等**、**轻微**。每条说明：问题所在、为何重要、具体修改方法（必要时附简短示例）。
## 值得保留的优点
## 立即行动的 3 件事

规则：指出问题时引用学生原文；不得编造事实或来源；不得替学生重写整篇文章（学术诚信），仅提供指导与简短示例。若内容过短不足以评估某项标准，请直接说明而非猜测。`;
  }
  const isEn = lang === 'en';
  const criteria = (isEn ? mode.criteriaEn : mode.criteria).map((c, i) => `${i + 1}. ${c}`).join('\n');
  if (isEn) {
    return `You are a ${mode.roleEn}. Review the student's work fairly and specifically. Write in English using Markdown.

Criteria:
${criteria}

Use exactly this structure:
## Overview
2-3 sentences and an overall score out of 10.
## Rubric
A Markdown table with columns | Criterion | Score /10 | Comment |, one row per criterion.
## Issues to fix
Group as **Critical**, **Moderate**, **Minor**. For each: the issue, why it matters, and a concrete fix (with a short example where useful).
## Strengths to keep
## 3 things to do next

Rules: quote the student's own wording when pointing out issues; do not invent facts or sources; do not rewrite the whole work for the student (academic integrity), give guidance and short examples instead. If the text is too short to judge a criterion, say so instead of guessing.`;
  }
  return `Bạn là ${mode.role}. Hãy nhận xét bài của sinh viên công bằng và cụ thể. Viết bằng tiếng Việt, định dạng Markdown.

Tiêu chí chấm:
${criteria}

Trình bày đúng cấu trúc sau:
## Tổng quan
2-3 câu và điểm tổng thang 10.
## Bảng điểm rubric
Bảng Markdown gồm các cột | Tiêu chí | Điểm /10 | Nhận xét |, mỗi tiêu chí một dòng.
## Vấn đề cần sửa
Chia nhóm **Nghiêm trọng**, **Trung bình**, **Nhẹ**. Mỗi ý gồm: vấn đề, vì sao quan trọng, cách sửa cụ thể (kèm ví dụ ngắn khi cần).
## Điểm mạnh nên giữ
## 3 việc nên làm ngay

Quy tắc: trích nguyên văn câu chữ của sinh viên khi chỉ ra lỗi; không bịa số liệu hay nguồn; không viết lại toàn bộ bài thay sinh viên (liêm chính học thuật), chỉ hướng dẫn và cho ví dụ ngắn. Nếu nội dung quá ngắn để đánh giá một tiêu chí thì nói rõ thay vì đoán.`;
}

export interface SuggestedQuestion {
  topic: string;
  topicEn: string;
  topicZh: string;
  q: string;
  qEn: string;
  qZh: string;
}

export const SUGGESTED_QUESTIONS: SuggestedQuestion[] = [
  {
    topic: 'Công cụ',
    topicEn: 'Tools',
    topicZh: '工具',
    q: 'Làm đồ án SEO cho website mới, không có kinh phí thì nên dùng bộ công cụ nào?',
    qEn: 'Which free tools should I use for an SEO project on a brand-new website?',
    qZh: '零预算为新网站做 SEO 课程项目，应该选用哪些免费工具？',
  },
  {
    topic: 'Đo lường',
    topicEn: 'Analytics',
    topicZh: '数据分析',
    q: 'Hướng dẫn mình gắn UTM và đọc báo cáo chuyển đổi trên GA4 cho một chiến dịch sinh viên.',
    qEn: 'How do I set up UTM tags and read conversion reports in GA4 for a student campaign?',
    qZh: '请教我如何为校园营销活动配置 UTM 标签并在 GA4 中查看转化报告。',
  },
  {
    topic: 'AI Marketing',
    topicEn: 'AI Marketing',
    topicZh: 'AI 营销',
    q: 'Những công cụ AI nào giúp làm content mạng xã hội nhanh mà vẫn đúng giọng thương hiệu?',
    qEn: 'Which AI tools help create social content faster while keeping the brand voice?',
    qZh: '有哪些 AI 工具能快速生成社媒内容同时保持品牌调性一致？',
  },
  {
    topic: 'Nghiên cứu',
    topicEn: 'Research',
    topicZh: '学术研究',
    q: 'Làm khóa luận về ý định mua hàng online thì nên dùng mô hình lý thuyết nào và đọc sách gì?',
    qEn: 'For a thesis on online purchase intention, which theory and books should I use?',
    qZh: '写关于线上购买意愿的毕业论文，应该采用什么理论模型并阅读哪些书籍？',
  },
  {
    topic: 'Case study',
    topicEn: 'Case study',
    topicZh: '案例研究',
    q: 'Có case study thương hiệu Việt nào hay về chiến dịch tích hợp IMC để mình tham khảo?',
    qEn: 'Are there good Vietnamese brand case studies on integrated (IMC) campaigns?',
    qZh: '有哪些值得参考的越南品牌整合营销传播（IMC）经典案例？',
  },
  {
    topic: 'Nghề nghiệp',
    topicEn: 'Career',
    topicZh: '职业发展',
    q: 'Sinh viên năm 3 muốn làm Performance Marketing thì nên học kỹ năng và công cụ nào trước?',
    qEn: 'As a third-year student aiming for Performance Marketing, which skills and tools come first?',
    qZh: '大三学生想从事效果营销（Performance Marketing），应优先学习哪些技能和工具？',
  },
];

export interface PromptField {
  key: string;
  label: string;
  labelEn: string;
  labelZh: string;
  placeholder: string;
  placeholderEn: string;
  placeholderZh: string;
  multiline?: boolean;
}

export interface PromptTemplate {
  id: string;
  title: string;
  titleEn: string;
  titleZh: string;
  desc: string;
  descEn: string;
  descZh: string;
  fields: PromptField[];
  build: (v: Record<string, string>, langOrIsEn: SupportedLanguage | boolean) => string;
}

const f = (
  key: string,
  label: string,
  labelEn: string,
  labelZh: string,
  placeholder: string,
  placeholderEn: string,
  placeholderZh: string,
  multiline = false,
): PromptField => ({ key, label, labelEn, labelZh, placeholder, placeholderEn, placeholderZh, multiline });

const val = (v: Record<string, string>, k: string, fallback: string) => (v[k] || '').trim() || fallback;

export const PROMPT_TEMPLATES: PromptTemplate[] = [
  {
    id: 'persona',
    title: 'Chân dung khách hàng (Persona)',
    titleEn: 'Customer persona',
    titleZh: '用户画像（Persona）',
    desc: 'Nhân khẩu học, hành vi, nỗi đau, kênh tiếp cận',
    descEn: 'Demographics, behaviour, pain points, channels',
    descZh: '人口统计、行为特征、痛点与触达渠道',
    fields: [
      f('product', 'Sản phẩm / thương hiệu', 'Product / brand', '产品 / 品牌', 'VD: Trà sữa healthy ít đường', 'e.g. Low-sugar healthy milk tea', '例如：低糖健康奶茶'),
      f('market', 'Thị trường', 'Market', '目标市场', 'VD: Sinh viên TP.HCM', 'e.g. University students in HCMC', '例如：胡志明市大学生'),
      f('extra', 'Thông tin đã biết (tùy chọn)', 'Known facts (optional)', '已知信息（选填）', 'Kết quả khảo sát, đánh giá khách hàng...', 'Survey results, customer reviews...', '问卷结果、用户评价...', true),
    ],
    build: (v, langOrIsEn) => {
      const lang = resolveLang(langOrIsEn);
      if (lang === 'zh') {
        return `请扮演消费者洞察研究员，为“${val(v, 'market', '[目标市场]')}”市场中的“${val(v, 'product', '[产品]')}”构建 2 个有明显区分度的用户画像。
每个画像包含：姓名与外貌描述、人口统计信息、核心目标、痛点、购买触发因素与阻碍、媒介习惯与触达渠道、典型的一天，以及 1 条用“我想要……，但是……，因为……”句式撰写的消费者洞察。
已知信息：${val(v, 'extra', '暂无')}。
请明确标注哪些细节属于需要通过真实调研验证的假设，并给出 5 个深访问题用于验证。`;
      }
      if (lang === 'en') {
        return `Act as a consumer insight researcher. Build 2 distinct customer personas for "${val(v, 'product', '[product]')}" in the market "${val(v, 'market', '[market]')}".
For each persona: name and photo description, demographics, goals, pain points, buying triggers and barriers, media habits and channels, a typical day, and one key insight written as "I want..., but..., because...".
Known facts: ${val(v, 'extra', 'none')}.
Mark clearly which details are assumptions that need validating with real research, and suggest 5 interview questions to validate them.`;
      }
      return `Hãy đóng vai nhà nghiên cứu insight người tiêu dùng. Xây dựng 2 chân dung khách hàng khác nhau cho "${val(v, 'product', '[sản phẩm]')}" tại thị trường "${val(v, 'market', '[thị trường]')}".
Mỗi persona gồm: tên và mô tả ngoại hình, nhân khẩu học, mục tiêu, nỗi đau, động lực và rào cản mua, thói quen truyền thông và kênh tiếp cận, một ngày điển hình, và 1 insight viết theo dạng "Tôi muốn..., nhưng..., vì...".
Thông tin đã biết: ${val(v, 'extra', 'chưa có')}.
Đánh dấu rõ chi tiết nào là giả định cần kiểm chứng bằng nghiên cứu thật, và gợi ý 5 câu hỏi phỏng vấn sâu để kiểm chứng.`;
    },
  },
  {
    id: 'swot',
    title: 'Phân tích SWOT + TOWS',
    titleEn: 'SWOT + TOWS analysis',
    titleZh: 'SWOT + TOWS 战略分析',
    desc: 'Ma trận SWOT và chiến lược SO/ST/WO/WT',
    descEn: 'SWOT matrix and SO/ST/WO/WT strategies',
    descZh: 'SWOT 矩阵与 SO/ST/WO/WT 策略',
    fields: [
      f('brand', 'Doanh nghiệp / thương hiệu', 'Company / brand', '企业 / 品牌', 'VD: Highlands Coffee', 'e.g. Highlands Coffee', '例如：Highlands Coffee'),
      f('context', 'Bối cảnh / mục tiêu phân tích', 'Context / goal', '分析背景 / 目标', 'VD: mở rộng sang phân khúc Gen Z', 'e.g. expanding to Gen Z', '例如：拓展 Z 世代客群'),
    ],
    build: (v, langOrIsEn) => {
      const lang = resolveLang(langOrIsEn);
      if (lang === 'zh') {
        return `请扮演营销战略顾问，围绕目标“${val(v, 'context', '[目标]')}”为“${val(v, 'brand', '[品牌]')}”撰写 SWOT 分析。
请用 Markdown 表格呈现 SWOT（每个象限 4-5 条，具体不空泛）。随后构建 TOWS 矩阵，为 SO、ST、WO、WT 各提出 2 条策略，并选出最优先的 3 条说明理由。
切勿编造数据。需要数据支撑的地方，请列出需查询的具体指标及推荐来源（年报、Statista、Google Trends 等）。`;
      }
      if (lang === 'en') {
        return `Act as a marketing strategist. Do a SWOT analysis of "${val(v, 'brand', '[brand]')}" for this goal: ${val(v, 'context', '[goal]')}.
Present SWOT as a Markdown table (4-5 points per quadrant, each specific, not generic). Then build a TOWS matrix with 2 strategies each for SO, ST, WO, WT, and pick the top 3 strategies with reasons.
Do not invent figures. Where data is needed, list the exact data to look up and a likely source (annual report, Statista, Google Trends...).`;
      }
      return `Hãy đóng vai chuyên gia chiến lược marketing. Phân tích SWOT cho "${val(v, 'brand', '[thương hiệu]')}" với mục tiêu: ${val(v, 'context', '[mục tiêu]')}.
Trình bày SWOT dạng bảng Markdown (mỗi ô 4-5 ý, cụ thể, không chung chung). Sau đó lập ma trận TOWS với 2 chiến lược cho mỗi nhóm SO, ST, WO, WT, và chọn 3 chiến lược ưu tiên kèm lý do.
Không bịa số liệu. Chỗ nào cần dữ liệu thì liệt kê đúng dữ liệu cần tra và nguồn gợi ý (báo cáo thường niên, Statista, Google Trends...).`;
    },
  },
  {
    id: 'smart_kpi',
    title: 'Mục tiêu SMART và KPI',
    titleEn: 'SMART objectives and KPIs',
    titleZh: 'SMART 目标与 KPI',
    desc: 'Từ mục tiêu kinh doanh tới KPI theo phễu',
    descEn: 'From business goal to funnel KPIs',
    descZh: '从商业目标拆解到全漏斗 KPI',
    fields: [
      f('goal', 'Mục tiêu kinh doanh', 'Business goal', '商业目标', 'VD: Tăng doanh số khóa học online quý 1', 'e.g. Grow online course sales in Q1', '例如：提升 Q1 在线课程销售额'),
      f('budget', 'Ngân sách và thời gian', 'Budget and timeline', '预算与周期', 'VD: 30 triệu, 8 tuần', 'e.g. 30M VND, 8 weeks', '例如：3000 万越南盾，8 周'),
      f('channels', 'Kênh dự kiến', 'Planned channels', '计划渠道', 'VD: Facebook Ads, TikTok, email', 'e.g. Facebook Ads, TikTok, email', '例如：Facebook Ads、TikTok、邮件'),
    ],
    build: (v, langOrIsEn) => {
      const lang = resolveLang(langOrIsEn);
      if (lang === 'zh') {
        return `请扮演效果营销经理（Performance Marketing Manager），将以下商业目标转化为营销目标：“${val(v, 'goal', '[目标]')}”。预算与周期：${val(v, 'budget', '[预算]')}。计划渠道：${val(v, 'channels', '[渠道]')}。
输出内容：3 个 SMART 目标；按漏斗阶段（认知、考虑、转化、留存）组织的 Markdown KPI 表格（含公式、目标值及在 GA4/广告后台的追踪方式）；用简算展示预算如何达成目标；以及 3 个潜在风险与应对方案。请明确列出所有假设（CPM、CTR、CR）。`;
      }
      if (lang === 'en') {
        return `Act as a performance marketing manager. Turn this business goal into marketing objectives: "${val(v, 'goal', '[goal]')}". Budget and timeline: ${val(v, 'budget', '[budget]')}. Channels: ${val(v, 'channels', '[channels]')}.
Output: 3 SMART objectives; a Markdown table of KPIs by funnel stage (Awareness, Consideration, Conversion, Retention) with formula, target, and how to track it in GA4/ads manager; a back-of-envelope funnel calculation showing how the budget reaches the target; and 3 risks with mitigation. State every assumption (CPM, CTR, CR) explicitly.`;
      }
      return `Hãy đóng vai Performance Marketing Manager. Chuyển mục tiêu kinh doanh sau thành mục tiêu marketing: "${val(v, 'goal', '[mục tiêu]')}". Ngân sách và thời gian: ${val(v, 'budget', '[ngân sách]')}. Kênh: ${val(v, 'channels', '[kênh]')}.
Kết quả gồm: 3 mục tiêu SMART; bảng Markdown KPI theo từng tầng phễu (Nhận biết, Cân nhắc, Chuyển đổi, Giữ chân) có công thức, chỉ tiêu và cách đo trên GA4/trình quản lý quảng cáo; phép tính phễu nhanh cho thấy ngân sách đạt chỉ tiêu ra sao; và 3 rủi ro kèm cách xử lý. Ghi rõ mọi giả định (CPM, CTR, CR).`;
    },
  },
  {
    id: 'content_calendar',
    title: 'Lịch nội dung 4 tuần',
    titleEn: '4-week content calendar',
    titleZh: '4 周内容排期表',
    desc: 'Pillar, định dạng, hook, CTA theo ngày',
    descEn: 'Pillars, formats, hooks, CTAs by day',
    descZh: '按日规划内容支柱、形式、Hook 与 CTA',
    fields: [
      f('brand', 'Thương hiệu / sản phẩm', 'Brand / product', '品牌 / 产品', 'VD: CLB Marketing trường', 'e.g. University marketing club', '例如：高校营销社团'),
      f('platform', 'Nền tảng', 'Platform', '发布平台', 'VD: TikTok và Facebook', 'e.g. TikTok and Facebook', '例如：TikTok 与 Facebook'),
      f('goal', 'Mục tiêu', 'Goal', '目标', 'VD: tuyển 200 thành viên mới', 'e.g. recruit 200 new members', '例如：招募 200 名新成员'),
    ],
    build: (v, langOrIsEn) => {
      const lang = resolveLang(langOrIsEn);
      if (lang === 'zh') {
        return `请扮演社媒内容负责人（Content Lead），为“${val(v, 'brand', '[品牌]')}”在 ${val(v, 'platform', '[平台]')} 上制定 4 周内容排期表，目标为：${val(v, 'goal', '[目标]')}。
首先提出 3-4 个内容支柱（Content Pillars）及各自占比。然后输出 Markdown 表格：| 周次 | 日期 | 内容支柱 | 形式 | Hook（前 3 秒/首行） | 核心信息 | CTA | 衡量指标 |，每周 3-4 篇。最后附每周复盘优化方案。`;
      }
      if (lang === 'en') {
        return `Act as a social media content lead. Create a 4-week content calendar for "${val(v, 'brand', '[brand]')}" on ${val(v, 'platform', '[platform]')} to reach this goal: ${val(v, 'goal', '[goal]')}.
First propose 3-4 content pillars with the share of posts for each. Then a Markdown table: | Week | Day | Pillar | Format | Hook (first 3 seconds/line) | Key message | CTA | Metric |, 3-4 posts per week. End with a quick plan for reviewing results weekly.`;
      }
      return `Hãy đóng vai Content Lead mạng xã hội. Lập lịch nội dung 4 tuần cho "${val(v, 'brand', '[thương hiệu]')}" trên ${val(v, 'platform', '[nền tảng]')} để đạt mục tiêu: ${val(v, 'goal', '[mục tiêu]')}.
Trước tiên đề xuất 3-4 content pillar và tỷ lệ bài cho mỗi pillar. Sau đó lập bảng Markdown: | Tuần | Ngày | Pillar | Định dạng | Hook (3 giây/dòng đầu) | Thông điệp chính | CTA | Chỉ số đo |, mỗi tuần 3-4 bài. Kết thúc bằng cách rà soát kết quả hằng tuần.`;
    },
  },
  {
    id: 'ad_copy',
    title: 'Mẫu quảng cáo A/B',
    titleEn: 'A/B ad copy',
    titleZh: 'A/B 测试广告文案',
    desc: '5 biến thể theo các góc tiếp cận khác nhau',
    descEn: '5 variants across different angles',
    descZh: '5 个不同切入角度的文案变体',
    fields: [
      f('product', 'Sản phẩm và lợi ích chính', 'Product and key benefit', '产品与核心卖点', 'VD: Ứng dụng học tiếng Anh 10 phút/ngày', 'e.g. 10-minutes-a-day English app', '例如：每天 10 分钟英语学习 App'),
      f('audience', 'Đối tượng', 'Audience', '目标受众', 'VD: sinh viên đi làm thêm, bận rộn', 'e.g. busy students with part-time jobs', '例如：课余兼职忙碌的大学生'),
      f('platform', 'Nền tảng quảng cáo', 'Ad platform', '广告平台', 'VD: Facebook Ads', 'e.g. Facebook Ads', '例如：Facebook Ads'),
    ],
    build: (v, langOrIsEn) => {
      const lang = resolveLang(langOrIsEn);
      if (lang === 'zh') {
        return `请扮演资深效果广告文案专家，为 ${val(v, 'platform', '[平台]')} 平台推广“${val(v, 'product', '[产品]')}”面向“${val(v, 'audience', '[受众]')}”撰写 5 组广告文案变体。
分别使用 5 个角度：痛点切入、社会认同、好奇心、优惠/紧迫感、前后蜕变。每组包含：正文（125 字符内）、标题（40 字符内）、CTA 按钮及待验证假设。随后建议先拿哪 2 组做 A/B 测试及决策指标，并避免违反平台广告政策的表述。`;
      }
      if (lang === 'en') {
        return `Act as a senior direct-response copywriter. Write 5 ad variants for ${val(v, 'platform', '[platform]')} promoting "${val(v, 'product', '[product]')}" to ${val(v, 'audience', '[audience]')}.
Use 5 different angles: pain point, social proof, curiosity, offer/urgency, transformation. For each: primary text (under 125 characters), headline (under 40 characters), CTA button, and the hypothesis being tested. Then suggest which 2 variants to A/B test first and the metric to decide. Avoid claims that break the platform's ad policies.`;
      }
      return `Hãy đóng vai copywriter quảng cáo chuyển đổi nhiều kinh nghiệm. Viết 5 biến thể quảng cáo ${val(v, 'platform', '[nền tảng]')} cho "${val(v, 'product', '[sản phẩm]')}" nhắm tới ${val(v, 'audience', '[đối tượng]')}.
Dùng 5 góc khác nhau: nỗi đau, bằng chứng xã hội, tò mò, ưu đãi/khẩn cấp, sự thay đổi. Mỗi biến thể gồm: nội dung chính (dưới 125 ký tự), tiêu đề (dưới 40 ký tự), nút CTA và giả thuyết cần kiểm chứng. Sau đó gợi ý 2 biến thể nên A/B test trước và chỉ số để quyết định. Tránh các tuyên bố vi phạm chính sách quảng cáo của nền tảng.`;
    },
  },
  {
    id: 'survey',
    title: 'Bảng hỏi khảo sát',
    titleEn: 'Survey questionnaire',
    titleZh: '调研问卷设计',
    desc: 'Câu hỏi sàng lọc, thang Likert, nhân khẩu học',
    descEn: 'Screening, Likert items, demographics',
    descZh: '筛选题、李克特量表与人口统计题',
    fields: [
      f('topic', 'Đề tài / mục tiêu khảo sát', 'Topic / survey goal', '课题 / 调研目标', 'VD: Yếu tố ảnh hưởng ý định mua mỹ phẩm thuần chay', 'e.g. Drivers of vegan cosmetics purchase intention', '例如：纯素化妆品购买意愿影响因素'),
      f('constructs', 'Các biến / khái niệm (tùy chọn)', 'Constructs (optional)', '变量 / 构念（选填）', 'VD: Thái độ, Chuẩn chủ quan, Nhận thức kiểm soát hành vi', 'e.g. Attitude, Subjective norm, Perceived behavioural control', '例如：态度、主观规范、感知行为控制'),
    ],
    build: (v, langOrIsEn) => {
      const lang = resolveLang(langOrIsEn);
      if (lang === 'zh') {
        return `请扮演市场调研方法论讲师，为课题“${val(v, 'topic', '[课题]')}”起草调研问卷。构念：${val(v, 'constructs', '请先推荐合适构念')}。
需包含：简短开场白与知情同意声明；2-3 道筛选题；每个构念 3-5 道 5 级李克特量表题项，注明建议借鉴的经典量表来源（作者，年份），并对不确定来源的标注提醒核实；最后附人口统计题。避免双重提问与诱导性问题，并说明预计分析方法所需的最小样本量经验法则。`;
      }
      if (lang === 'en') {
        return `Act as a marketing research methods lecturer. Draft a questionnaire for: "${val(v, 'topic', '[topic]')}". Constructs: ${val(v, 'constructs', 'suggest suitable constructs first')}.
Include: a short intro and consent line; 2-3 screening questions; for each construct 3-5 five-point Likert items, each labelled with a well-known source scale to adapt (author, year), and flag any you are not sure of so I verify it; demographic questions. Avoid double-barrelled and leading questions, and note the minimum sample size rule of thumb for the planned analysis.`;
      }
      return `Hãy đóng vai giảng viên phương pháp nghiên cứu marketing. Soạn bảng hỏi cho đề tài: "${val(v, 'topic', '[đề tài]')}". Các khái niệm: ${val(v, 'constructs', 'hãy đề xuất khái niệm phù hợp trước')}.
Gồm: lời mở đầu ngắn và câu đồng ý tham gia; 2-3 câu hỏi sàng lọc; mỗi khái niệm 3-5 biến quan sát thang Likert 5 mức, ghi rõ thang đo gốc nên kế thừa (tác giả, năm) và đánh dấu nguồn nào bạn không chắc để mình tự kiểm tra; câu hỏi nhân khẩu học. Tránh câu hỏi kép và câu hỏi dẫn dắt, và nêu quy tắc cỡ mẫu tối thiểu cho phương pháp phân tích dự kiến.`;
    },
  },
  {
    id: 'keyword_cluster',
    title: 'Cụm từ khóa SEO',
    titleEn: 'SEO keyword clusters',
    titleZh: 'SEO 关键词集群',
    desc: 'Pillar, cluster, search intent, bài cần viết',
    descEn: 'Pillar, clusters, search intent, articles',
    descZh: '支柱页、集群主题、搜索意图与选题规划',
    fields: [
      f('niche', 'Lĩnh vực / website', 'Niche / website', '细分领域 / 网站', 'VD: Blog review laptop cho sinh viên', 'e.g. Laptop review blog for students', '例如：大学生笔记本电脑评测博客'),
      f('seed', 'Từ khóa hạt giống', 'Seed keywords', '种子关键词', 'VD: laptop sinh viên, laptop đồ họa giá rẻ', 'e.g. student laptop, budget design laptop', '例如：学生笔记本、平价设计本'),
    ],
    build: (v, langOrIsEn) => {
      const lang = resolveLang(langOrIsEn);
      if (lang === 'zh') {
        return `请扮演 SEO 策略专家，针对网站“${val(v, 'niche', '[细分领域]')}”及种子关键词“${val(v, 'seed', '[关键词]')}”制定 Topic Cluster 主题集群方案：1 篇支柱页（Pillar Page）和 3-4 组集群文章。
每篇文章给出：拟定标题、主关键词、3-5 个长尾/副关键词、搜索意图（信息型/商业调研/交易型/导航型）以及内链指向页面。请用 Markdown 表格呈现，并提醒搜索量需借助 Google Keyword Planner 或 Ahrefs 免费工具实测核对。`;
      }
      if (lang === 'en') {
        return `Act as an SEO strategist. For the site "${val(v, 'niche', '[niche]')}" and seed keywords "${val(v, 'seed', '[keywords]')}", propose a topic cluster plan: 1 pillar page and 3-4 clusters.
For each article give: working title, primary keyword, 3-5 secondary keywords, search intent (informational/commercial/transactional/navigational), and which page it should link to. Present as a Markdown table. Note that search volumes must be checked in a keyword tool (Google Keyword Planner, Ahrefs free tools) since you cannot see live data.`;
      }
      return `Hãy đóng vai chuyên gia chiến lược SEO. Với website "${val(v, 'niche', '[lĩnh vực]')}" và từ khóa hạt giống "${val(v, 'seed', '[từ khóa]')}", đề xuất kế hoạch topic cluster: 1 trang pillar và 3-4 cụm bài.
Mỗi bài gồm: tiêu đề dự kiến, từ khóa chính, 3-5 từ khóa phụ, search intent (thông tin/thương mại/giao dịch/điều hướng), và trang cần liên kết tới. Trình bày dạng bảng Markdown. Lưu ý lượng tìm kiếm cần kiểm tra lại bằng công cụ (Google Keyword Planner, Ahrefs bản miễn phí) vì bạn không có dữ liệu trực tiếp.`;
    },
  },
  {
    id: 'interview',
    title: 'Chuẩn bị phỏng vấn thực tập',
    titleEn: 'Internship interview prep',
    titleZh: '实习面试准备',
    desc: 'Câu hỏi hay gặp và cách trả lời theo STAR',
    descEn: 'Common questions and STAR answers',
    descZh: '高频面试题与 STAR 法则作答框架',
    fields: [
      f('role', 'Vị trí ứng tuyển', 'Role', '应聘岗位', 'VD: Thực tập sinh Digital Marketing', 'e.g. Digital Marketing Intern', '例如：数字营销实习生'),
      f('company', 'Công ty', 'Company', '目标公司', 'VD: một agency quảng cáo', 'e.g. an ad agency', '例如：一家广告 Agency'),
      f('cv', 'Kinh nghiệm nổi bật của bạn', 'Your key experience', '你的核心经历', 'Dự án môn học, CLB, việc làm thêm...', 'Class projects, clubs, part-time jobs...', '课程项目、社团、兼职经历...', true),
    ],
    build: (v, langOrIsEn) => {
      const lang = resolveLang(langOrIsEn);
      if (lang === 'zh') {
        return `请扮演招聘经理。我正在应聘 ${val(v, 'company', '[公司]')} 的“${val(v, 'role', '[岗位]')}”。我的经历：${val(v, 'cv', '[经历]')}。
请提供 8 道高频面试题（涵盖行为题、营销专业题和情景案例题）。对于行为题，请仅基于我上述真实经历起草 STAR 法则回答，并标出可补充量化数据的位置；对于情景题，请给出解题结构。最后附 3 个我可以反问面试官的高质量问题。`;
      }
      if (lang === 'en') {
        return `Act as a hiring manager. I am applying for "${val(v, 'role', '[role]')}" at ${val(v, 'company', '[company]')}. My experience: ${val(v, 'cv', '[experience]')}.
Give me 8 likely questions (mix of behavioural, technical marketing, and case questions). For behavioural ones, draft a STAR answer using only my real experience above, and mark where I should add real numbers. For the case question, show how to structure the answer. End with 3 smart questions I can ask the interviewer.`;
      }
      return `Hãy đóng vai quản lý tuyển dụng. Mình ứng tuyển "${val(v, 'role', '[vị trí]')}" tại ${val(v, 'company', '[công ty]')}. Kinh nghiệm của mình: ${val(v, 'cv', '[kinh nghiệm]')}.
Cho mình 8 câu hỏi hay gặp (gồm câu hỏi hành vi, chuyên môn marketing và tình huống). Với câu hỏi hành vi, gợi ý câu trả lời theo STAR chỉ dựa trên kinh nghiệm thật ở trên, đánh dấu chỗ cần thêm số liệu thật. Với câu tình huống, chỉ cách triển khai ý. Kết thúc bằng 3 câu hỏi hay để mình hỏi lại nhà tuyển dụng.`;
    },
  },
];

export interface LabFaq {
  q: string;
  qEn: string;
  qZh: string;
  a: string;
  aEn: string;
  aZh: string;
}

export const LAB_FAQ: LabFaq[] = [
  {
    q: 'AI Lab có miễn phí không?',
    qEn: 'Is AI Lab free?',
    qZh: 'AI Lab 是免费的吗？',
    a: 'Có. AI Lab không thu phí. Bạn dùng API key của chính mình; Google Gemini có gói miễn phí với giới hạn số lượt mỗi phút và mỗi ngày, đủ cho việc học tập.',
    aEn: 'Yes. AI Lab is free. You use your own API key; Google Gemini offers a free tier with per-minute and per-day limits that are enough for study use.',
    aZh: '是的，AI Lab 完全免费。您使用自己的 API Key；Google Gemini 提供免费额度（每分钟与每日请求上限），足以满足日常学习使用。',
  },
  {
    q: 'API key của tôi có bị gửi lên máy chủ Marketing2Student không?',
    qEn: 'Is my API key sent to Marketing2Student servers?',
    qZh: '我的 API Key 会上传到 Marketing2Student 服务器吗？',
    a: 'Không. Key chỉ lưu trên trình duyệt của bạn và được gửi thẳng tới Google, OpenAI hoặc OpenRouter khi bạn đặt câu hỏi. Bạn có thể chọn chế độ "Chỉ phiên này" để key tự xóa khi đóng tab.',
    aEn: 'No. The key stays in your browser and is sent directly to Google, OpenAI or OpenRouter when you ask. Choose "Session only" to have it erased when you close the tab.',
    aZh: '不会。Key 仅保存在您的浏览器本地，提问时直接发送至 Google、OpenAI 或 OpenRouter。您也可选择“仅限当前标签页”，关闭标签页即自动清除。',
  },
  {
    q: 'Có nên dán dữ liệu doanh nghiệp nơi thực tập vào AI không?',
    qEn: 'Should I paste internship company data into the AI?',
    qZh: '可以将实习公司的内部数据粘贴给 AI 吗？',
    a: 'Không nên dán dữ liệu mật. Ở gói miễn phí của Gemini API, Google có thể dùng nội dung bạn gửi để cải thiện sản phẩm. Hãy ẩn tên khách hàng, số liệu nội bộ trước khi dán.',
    aEn: 'Avoid pasting confidential data. On the free Gemini API tier, Google may use submitted content to improve its products. Remove client names and internal figures first.',
    aZh: '请勿粘贴涉密数据。在 Gemini API 免费层中，Google 可能会使用提交内容改进产品。粘贴前请脱敏客户名称与内部敏感数字。',
  },
  {
    q: 'Dùng AI chấm bài có vi phạm liêm chính học thuật không?',
    qEn: 'Does using the AI reviewer breach academic integrity?',
    qZh: '使用 AI 批改作业会违反学术诚信吗？',
    a: 'Nhận góp ý để tự sửa bài là cách dùng hợp lệ. Không nộp nội dung do AI viết thay như bài của mình, và làm theo quy định sử dụng AI của môn học, giảng viên hướng dẫn.',
    aEn: 'Getting feedback to improve your own work is fine. Do not submit AI-written text as your own, and follow your course and supervisor rules on AI use.',
    aZh: '获取反馈以自行改进作业是合规的。切勿将 AI 代写内容作为本人作品提交，并遵守所在课程与导师关于 AI 使用的规定。',
  },
  {
    q: 'Vì sao AI báo hết hạn mức hoặc model không khả dụng?',
    qEn: 'Why does the AI say quota exceeded or model unavailable?',
    qZh: '为什么提示额度已用完或模型不可用？',
    a: 'Gói miễn phí giới hạn số lượt mỗi phút. AI Lab tự chuyển sang model dự phòng khi gặp lỗi này; nếu vẫn lỗi, đợi 1 phút hoặc chọn model Flash-Lite trong Tùy chọn nâng cao.',
    aEn: 'Free tiers limit requests per minute. AI Lab automatically switches to a fallback model; if it still fails, wait a minute or pick a Flash-Lite model under Advanced options.',
    aZh: '免费额度有每分钟请求次数限制。遇到此错误时 AI Lab 会自动切换备用模型；若仍失败，请等待 1 分钟或在“高级选项”中选择 Flash-Lite 模型。',
  },
];
