/**
 * Dữ liệu tĩnh của AI Lab: chế độ chấm bài, câu hỏi gợi ý, thư viện prompt và FAQ.
 * Mỗi mục có bản tiếng Việt và tiếng Anh.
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
  desc: string;
  descEn: string;
  role: string;
  roleEn: string;
  criteria: string[];
  criteriaEn: string[];
  placeholder: string;
  placeholderEn: string;
}

export const REVIEW_MODES: ReviewMode[] = [
  {
    id: 'imc_plan',
    label: 'Kế hoạch IMC / Digital',
    labelEn: 'IMC / Digital Plan',
    desc: 'Mục tiêu, insight, big idea, kênh, ngân sách, KPI',
    descEn: 'Objectives, insight, big idea, channels, budget, KPIs',
    role: 'Giảng viên kiêm Giám đốc Chiến lược Digital Marketing',
    roleEn: 'Lecturer and Digital Marketing Strategy Director',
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
    placeholder: 'Dán tóm tắt kế hoạch: bối cảnh, mục tiêu, khách hàng mục tiêu, big idea, kênh, ngân sách, KPI...',
    placeholderEn: 'Paste your plan summary: context, objectives, target audience, big idea, channels, budget, KPIs...',
  },
  {
    id: 'content_social',
    label: 'Content plan / Social',
    labelEn: 'Content plan / Social',
    desc: 'Content pillar, lịch đăng, định dạng, tương tác',
    descEn: 'Content pillars, calendar, formats, engagement',
    role: 'Content Lead nhiều năm kinh nghiệm vận hành fanpage, TikTok và cộng đồng',
    roleEn: 'Content Lead experienced in running fanpages, TikTok and communities',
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
    placeholder: 'Dán content plan hoặc lịch đăng: mục tiêu, pillar, ví dụ bài đăng, tần suất, kênh...',
    placeholderEn: 'Paste your content plan or calendar: goals, pillars, sample posts, cadence, channels...',
  },
  {
    id: 'seo_brief',
    label: 'SEO brief / Bài chuẩn SEO',
    labelEn: 'SEO brief / SEO article',
    desc: 'Search intent, từ khóa, cấu trúc, E-E-A-T',
    descEn: 'Search intent, keywords, structure, E-E-A-T',
    role: 'SEO Manager am hiểu Google Search, E-E-A-T và AI Overviews',
    roleEn: 'SEO Manager versed in Google Search, E-E-A-T and AI Overviews',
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
    placeholder: 'Dán SEO brief hoặc bài viết (kèm từ khóa mục tiêu nếu có)...',
    placeholderEn: 'Paste your SEO brief or article (include the target keyword if any)...',
  },
  {
    id: 'brand_positioning',
    label: 'Định vị thương hiệu',
    labelEn: 'Brand positioning',
    desc: 'STP, tuyên bố định vị, điểm khác biệt',
    descEn: 'STP, positioning statement, differentiation',
    role: 'Chuyên gia Chiến lược Thương hiệu',
    roleEn: 'Brand Strategy expert',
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
    placeholder: 'Dán phần phân tích STP, tuyên bố định vị, đối thủ và điểm khác biệt...',
    placeholderEn: 'Paste your STP analysis, positioning statement, competitors and differentiation...',
  },
  {
    id: 'thesis_research',
    label: 'Khóa luận hướng nghiên cứu',
    labelEn: 'Research thesis',
    desc: 'Khoảng trống, mô hình, giả thuyết, thang đo',
    descEn: 'Gap, model, hypotheses, measures',
    role: 'Giảng viên hướng dẫn khóa luận tốt nghiệp ngành Marketing, chuẩn đánh giá trình độ đại học',
    roleEn: 'Marketing thesis supervisor, judging at undergraduate level',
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
    placeholder: 'Dán đề cương hoặc một chương: tên đề tài, mục tiêu, mô hình, giả thuyết, thang đo...',
    placeholderEn: 'Paste your proposal or a chapter: title, objectives, model, hypotheses, measures...',
  },
  {
    id: 'thesis_applied',
    label: 'Khóa luận ứng dụng / Báo cáo thực tập',
    labelEn: 'Applied thesis / Internship report',
    desc: 'Thực trạng doanh nghiệp và giải pháp',
    descEn: 'Company situation analysis and solutions',
    role: 'Giảng viên hướng dẫn khóa luận ứng dụng ngành Marketing, từng làm quản lý marketing doanh nghiệp',
    roleEn: 'Applied marketing thesis supervisor with in-house marketing management experience',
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
    placeholder: 'Dán phần thực trạng và giải pháp (hoặc mục lục kèm tóm tắt từng chương)...',
    placeholderEn: 'Paste your situation analysis and solutions (or the outline with chapter summaries)...',
  },
  {
    id: 'prompt_copy',
    label: 'Prompt / Ad copy',
    labelEn: 'Prompt / Ad copy',
    desc: 'Độ rõ, đối tượng, hook, CTA và bản viết lại',
    descEn: 'Clarity, audience, hook, CTA and a rewrite',
    role: 'Chuyên gia AI Marketing và Copywriting',
    roleEn: 'AI Marketing and Copywriting expert',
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
    placeholder: 'Dán prompt hoặc mẫu quảng cáo bạn muốn tối ưu...',
    placeholderEn: 'Paste the prompt or ad copy you want to improve...',
  },
];

export function buildReviewSystemPrompt(mode: ReviewMode, isEn: boolean): string {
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
  q: string;
  qEn: string;
}

export const SUGGESTED_QUESTIONS: SuggestedQuestion[] = [
  {
    topic: 'Công cụ',
    topicEn: 'Tools',
    q: 'Làm đồ án SEO cho website mới, không có kinh phí thì nên dùng bộ công cụ nào?',
    qEn: 'Which free tools should I use for an SEO project on a brand-new website?',
  },
  {
    topic: 'Đo lường',
    topicEn: 'Analytics',
    q: 'Hướng dẫn mình gắn UTM và đọc báo cáo chuyển đổi trên GA4 cho một chiến dịch sinh viên.',
    qEn: 'How do I set up UTM tags and read conversion reports in GA4 for a student campaign?',
  },
  {
    topic: 'AI Marketing',
    topicEn: 'AI Marketing',
    q: 'Những công cụ AI nào giúp làm content mạng xã hội nhanh mà vẫn đúng giọng thương hiệu?',
    qEn: 'Which AI tools help create social content faster while keeping the brand voice?',
  },
  {
    topic: 'Nghiên cứu',
    topicEn: 'Research',
    q: 'Làm khóa luận về ý định mua hàng online thì nên dùng mô hình lý thuyết nào và đọc sách gì?',
    qEn: 'For a thesis on online purchase intention, which theory and books should I use?',
  },
  {
    topic: 'Case study',
    topicEn: 'Case study',
    q: 'Có case study thương hiệu Việt nào hay về chiến dịch tích hợp IMC để mình tham khảo?',
    qEn: 'Are there good Vietnamese brand case studies on integrated (IMC) campaigns?',
  },
  {
    topic: 'Nghề nghiệp',
    topicEn: 'Career',
    q: 'Sinh viên năm 3 muốn làm Performance Marketing thì nên học kỹ năng và công cụ nào trước?',
    qEn: 'As a third-year student aiming for Performance Marketing, which skills and tools come first?',
  },
];

export interface PromptField {
  key: string;
  label: string;
  labelEn: string;
  placeholder: string;
  placeholderEn: string;
  multiline?: boolean;
}

export interface PromptTemplate {
  id: string;
  title: string;
  titleEn: string;
  desc: string;
  descEn: string;
  fields: PromptField[];
  build: (v: Record<string, string>, isEn: boolean) => string;
}

const f = (
  key: string,
  label: string,
  labelEn: string,
  placeholder: string,
  placeholderEn: string,
  multiline = false,
): PromptField => ({ key, label, labelEn, placeholder, placeholderEn, multiline });

const val = (v: Record<string, string>, k: string, fallback: string) => (v[k] || '').trim() || fallback;

export const PROMPT_TEMPLATES: PromptTemplate[] = [
  {
    id: 'persona',
    title: 'Chân dung khách hàng (Persona)',
    titleEn: 'Customer persona',
    desc: 'Nhân khẩu học, hành vi, nỗi đau, kênh tiếp cận',
    descEn: 'Demographics, behaviour, pain points, channels',
    fields: [
      f('product', 'Sản phẩm / thương hiệu', 'Product / brand', 'VD: Trà sữa healthy ít đường', 'e.g. Low-sugar healthy milk tea'),
      f('market', 'Thị trường', 'Market', 'VD: Sinh viên TP.HCM', 'e.g. University students in HCMC'),
      f('extra', 'Thông tin đã biết (tùy chọn)', 'Known facts (optional)', 'Kết quả khảo sát, đánh giá khách hàng...', 'Survey results, customer reviews...', true),
    ],
    build: (v, isEn) =>
      isEn
        ? `Act as a consumer insight researcher. Build 2 distinct customer personas for "${val(v, 'product', '[product]')}" in the market "${val(v, 'market', '[market]')}".
For each persona: name and photo description, demographics, goals, pain points, buying triggers and barriers, media habits and channels, a typical day, and one key insight written as "I want..., but..., because...".
Known facts: ${val(v, 'extra', 'none')}.
Mark clearly which details are assumptions that need validating with real research, and suggest 5 interview questions to validate them.`
        : `Hãy đóng vai nhà nghiên cứu insight người tiêu dùng. Xây dựng 2 chân dung khách hàng khác nhau cho "${val(v, 'product', '[sản phẩm]')}" tại thị trường "${val(v, 'market', '[thị trường]')}".
Mỗi persona gồm: tên và mô tả ngoại hình, nhân khẩu học, mục tiêu, nỗi đau, động lực và rào cản mua, thói quen truyền thông và kênh tiếp cận, một ngày điển hình, và 1 insight viết theo dạng "Tôi muốn..., nhưng..., vì...".
Thông tin đã biết: ${val(v, 'extra', 'chưa có')}.
Đánh dấu rõ chi tiết nào là giả định cần kiểm chứng bằng nghiên cứu thật, và gợi ý 5 câu hỏi phỏng vấn sâu để kiểm chứng.`,
  },
  {
    id: 'swot',
    title: 'Phân tích SWOT + TOWS',
    titleEn: 'SWOT + TOWS analysis',
    desc: 'Ma trận SWOT và chiến lược SO/ST/WO/WT',
    descEn: 'SWOT matrix and SO/ST/WO/WT strategies',
    fields: [
      f('brand', 'Doanh nghiệp / thương hiệu', 'Company / brand', 'VD: Highlands Coffee', 'e.g. Highlands Coffee'),
      f('context', 'Bối cảnh / mục tiêu phân tích', 'Context / goal', 'VD: mở rộng sang phân khúc Gen Z', 'e.g. expanding to Gen Z'),
    ],
    build: (v, isEn) =>
      isEn
        ? `Act as a marketing strategist. Do a SWOT analysis of "${val(v, 'brand', '[brand]')}" for this goal: ${val(v, 'context', '[goal]')}.
Present SWOT as a Markdown table (4-5 points per quadrant, each specific, not generic). Then build a TOWS matrix with 2 strategies each for SO, ST, WO, WT, and pick the top 3 strategies with reasons.
Do not invent figures. Where data is needed, list the exact data to look up and a likely source (annual report, Statista, Google Trends...).`
        : `Hãy đóng vai chuyên gia chiến lược marketing. Phân tích SWOT cho "${val(v, 'brand', '[thương hiệu]')}" với mục tiêu: ${val(v, 'context', '[mục tiêu]')}.
Trình bày SWOT dạng bảng Markdown (mỗi ô 4-5 ý, cụ thể, không chung chung). Sau đó lập ma trận TOWS với 2 chiến lược cho mỗi nhóm SO, ST, WO, WT, và chọn 3 chiến lược ưu tiên kèm lý do.
Không bịa số liệu. Chỗ nào cần dữ liệu thì liệt kê đúng dữ liệu cần tra và nguồn gợi ý (báo cáo thường niên, Statista, Google Trends...).`,
  },
  {
    id: 'smart_kpi',
    title: 'Mục tiêu SMART và KPI',
    titleEn: 'SMART objectives and KPIs',
    desc: 'Từ mục tiêu kinh doanh tới KPI theo phễu',
    descEn: 'From business goal to funnel KPIs',
    fields: [
      f('goal', 'Mục tiêu kinh doanh', 'Business goal', 'VD: Tăng doanh số khóa học online quý 1', 'e.g. Grow online course sales in Q1'),
      f('budget', 'Ngân sách và thời gian', 'Budget and timeline', 'VD: 30 triệu, 8 tuần', 'e.g. 30M VND, 8 weeks'),
      f('channels', 'Kênh dự kiến', 'Planned channels', 'VD: Facebook Ads, TikTok, email', 'e.g. Facebook Ads, TikTok, email'),
    ],
    build: (v, isEn) =>
      isEn
        ? `Act as a performance marketing manager. Turn this business goal into marketing objectives: "${val(v, 'goal', '[goal]')}". Budget and timeline: ${val(v, 'budget', '[budget]')}. Channels: ${val(v, 'channels', '[channels]')}.
Output: 3 SMART objectives; a Markdown table of KPIs by funnel stage (Awareness, Consideration, Conversion, Retention) with formula, target, and how to track it in GA4/ads manager; a back-of-envelope funnel calculation showing how the budget reaches the target; and 3 risks with mitigation. State every assumption (CPM, CTR, CR) explicitly.`
        : `Hãy đóng vai Performance Marketing Manager. Chuyển mục tiêu kinh doanh sau thành mục tiêu marketing: "${val(v, 'goal', '[mục tiêu]')}". Ngân sách và thời gian: ${val(v, 'budget', '[ngân sách]')}. Kênh: ${val(v, 'channels', '[kênh]')}.
Kết quả gồm: 3 mục tiêu SMART; bảng Markdown KPI theo từng tầng phễu (Nhận biết, Cân nhắc, Chuyển đổi, Giữ chân) có công thức, chỉ tiêu và cách đo trên GA4/trình quản lý quảng cáo; phép tính phễu nhanh cho thấy ngân sách đạt chỉ tiêu ra sao; và 3 rủi ro kèm cách xử lý. Ghi rõ mọi giả định (CPM, CTR, CR).`,
  },
  {
    id: 'content_calendar',
    title: 'Lịch nội dung 4 tuần',
    titleEn: '4-week content calendar',
    desc: 'Pillar, định dạng, hook, CTA theo ngày',
    descEn: 'Pillars, formats, hooks, CTAs by day',
    fields: [
      f('brand', 'Thương hiệu / sản phẩm', 'Brand / product', 'VD: CLB Marketing trường', 'e.g. University marketing club'),
      f('platform', 'Nền tảng', 'Platform', 'VD: TikTok và Facebook', 'e.g. TikTok and Facebook'),
      f('goal', 'Mục tiêu', 'Goal', 'VD: tuyển 200 thành viên mới', 'e.g. recruit 200 new members'),
    ],
    build: (v, isEn) =>
      isEn
        ? `Act as a social media content lead. Create a 4-week content calendar for "${val(v, 'brand', '[brand]')}" on ${val(v, 'platform', '[platform]')} to reach this goal: ${val(v, 'goal', '[goal]')}.
First propose 3-4 content pillars with the share of posts for each. Then a Markdown table: | Week | Day | Pillar | Format | Hook (first 3 seconds/line) | Key message | CTA | Metric |, 3-4 posts per week. End with a quick plan for reviewing results weekly.`
        : `Hãy đóng vai Content Lead mạng xã hội. Lập lịch nội dung 4 tuần cho "${val(v, 'brand', '[thương hiệu]')}" trên ${val(v, 'platform', '[nền tảng]')} để đạt mục tiêu: ${val(v, 'goal', '[mục tiêu]')}.
Trước tiên đề xuất 3-4 content pillar và tỷ lệ bài cho mỗi pillar. Sau đó lập bảng Markdown: | Tuần | Ngày | Pillar | Định dạng | Hook (3 giây/dòng đầu) | Thông điệp chính | CTA | Chỉ số đo |, mỗi tuần 3-4 bài. Kết thúc bằng cách rà soát kết quả hằng tuần.`,
  },
  {
    id: 'ad_copy',
    title: 'Mẫu quảng cáo A/B',
    titleEn: 'A/B ad copy',
    desc: '5 biến thể theo các góc tiếp cận khác nhau',
    descEn: '5 variants across different angles',
    fields: [
      f('product', 'Sản phẩm và lợi ích chính', 'Product and key benefit', 'VD: Ứng dụng học tiếng Anh 10 phút/ngày', 'e.g. 10-minutes-a-day English app'),
      f('audience', 'Đối tượng', 'Audience', 'VD: sinh viên đi làm thêm, bận rộn', 'e.g. busy students with part-time jobs'),
      f('platform', 'Nền tảng quảng cáo', 'Ad platform', 'VD: Facebook Ads', 'e.g. Facebook Ads'),
    ],
    build: (v, isEn) =>
      isEn
        ? `Act as a senior direct-response copywriter. Write 5 ad variants for ${val(v, 'platform', '[platform]')} promoting "${val(v, 'product', '[product]')}" to ${val(v, 'audience', '[audience]')}.
Use 5 different angles: pain point, social proof, curiosity, offer/urgency, transformation. For each: primary text (under 125 characters), headline (under 40 characters), CTA button, and the hypothesis being tested. Then suggest which 2 variants to A/B test first and the metric to decide. Avoid claims that break the platform's ad policies.`
        : `Hãy đóng vai copywriter quảng cáo chuyển đổi nhiều kinh nghiệm. Viết 5 biến thể quảng cáo ${val(v, 'platform', '[nền tảng]')} cho "${val(v, 'product', '[sản phẩm]')}" nhắm tới ${val(v, 'audience', '[đối tượng]')}.
Dùng 5 góc khác nhau: nỗi đau, bằng chứng xã hội, tò mò, ưu đãi/khẩn cấp, sự thay đổi. Mỗi biến thể gồm: nội dung chính (dưới 125 ký tự), tiêu đề (dưới 40 ký tự), nút CTA và giả thuyết cần kiểm chứng. Sau đó gợi ý 2 biến thể nên A/B test trước và chỉ số để quyết định. Tránh các tuyên bố vi phạm chính sách quảng cáo của nền tảng.`,
  },
  {
    id: 'survey',
    title: 'Bảng hỏi khảo sát',
    titleEn: 'Survey questionnaire',
    desc: 'Câu hỏi sàng lọc, thang Likert, nhân khẩu học',
    descEn: 'Screening, Likert items, demographics',
    fields: [
      f('topic', 'Đề tài / mục tiêu khảo sát', 'Topic / survey goal', 'VD: Yếu tố ảnh hưởng ý định mua mỹ phẩm thuần chay', 'e.g. Drivers of vegan cosmetics purchase intention'),
      f('constructs', 'Các biến / khái niệm (tùy chọn)', 'Constructs (optional)', 'VD: Thái độ, Chuẩn chủ quan, Nhận thức kiểm soát hành vi', 'e.g. Attitude, Subjective norm, Perceived behavioural control'),
    ],
    build: (v, isEn) =>
      isEn
        ? `Act as a marketing research methods lecturer. Draft a questionnaire for: "${val(v, 'topic', '[topic]')}". Constructs: ${val(v, 'constructs', 'suggest suitable constructs first')}.
Include: a short intro and consent line; 2-3 screening questions; for each construct 3-5 five-point Likert items, each labelled with a well-known source scale to adapt (author, year), and flag any you are not sure of so I verify it; demographic questions. Avoid double-barrelled and leading questions, and note the minimum sample size rule of thumb for the planned analysis.`
        : `Hãy đóng vai giảng viên phương pháp nghiên cứu marketing. Soạn bảng hỏi cho đề tài: "${val(v, 'topic', '[đề tài]')}". Các khái niệm: ${val(v, 'constructs', 'hãy đề xuất khái niệm phù hợp trước')}.
Gồm: lời mở đầu ngắn và câu đồng ý tham gia; 2-3 câu hỏi sàng lọc; mỗi khái niệm 3-5 biến quan sát thang Likert 5 mức, ghi rõ thang đo gốc nên kế thừa (tác giả, năm) và đánh dấu nguồn nào bạn không chắc để mình tự kiểm tra; câu hỏi nhân khẩu học. Tránh câu hỏi kép và câu hỏi dẫn dắt, và nêu quy tắc cỡ mẫu tối thiểu cho phương pháp phân tích dự kiến.`,
  },
  {
    id: 'keyword_cluster',
    title: 'Cụm từ khóa SEO',
    titleEn: 'SEO keyword clusters',
    desc: 'Pillar, cluster, search intent, bài cần viết',
    descEn: 'Pillar, clusters, search intent, articles',
    fields: [
      f('niche', 'Lĩnh vực / website', 'Niche / website', 'VD: Blog review laptop cho sinh viên', 'e.g. Laptop review blog for students'),
      f('seed', 'Từ khóa hạt giống', 'Seed keywords', 'VD: laptop sinh viên, laptop đồ họa giá rẻ', 'e.g. student laptop, budget design laptop'),
    ],
    build: (v, isEn) =>
      isEn
        ? `Act as an SEO strategist. For the site "${val(v, 'niche', '[niche]')}" and seed keywords "${val(v, 'seed', '[keywords]')}", propose a topic cluster plan: 1 pillar page and 3-4 clusters.
For each article give: working title, primary keyword, 3-5 secondary keywords, search intent (informational/commercial/transactional/navigational), and which page it should link to. Present as a Markdown table. Note that search volumes must be checked in a keyword tool (Google Keyword Planner, Ahrefs free tools) since you cannot see live data.`
        : `Hãy đóng vai chuyên gia chiến lược SEO. Với website "${val(v, 'niche', '[lĩnh vực]')}" và từ khóa hạt giống "${val(v, 'seed', '[từ khóa]')}", đề xuất kế hoạch topic cluster: 1 trang pillar và 3-4 cụm bài.
Mỗi bài gồm: tiêu đề dự kiến, từ khóa chính, 3-5 từ khóa phụ, search intent (thông tin/thương mại/giao dịch/điều hướng), và trang cần liên kết tới. Trình bày dạng bảng Markdown. Lưu ý lượng tìm kiếm cần kiểm tra lại bằng công cụ (Google Keyword Planner, Ahrefs bản miễn phí) vì bạn không có dữ liệu trực tiếp.`,
  },
  {
    id: 'interview',
    title: 'Chuẩn bị phỏng vấn thực tập',
    titleEn: 'Internship interview prep',
    desc: 'Câu hỏi hay gặp và cách trả lời theo STAR',
    descEn: 'Common questions and STAR answers',
    fields: [
      f('role', 'Vị trí ứng tuyển', 'Role', 'VD: Thực tập sinh Digital Marketing', 'e.g. Digital Marketing Intern'),
      f('company', 'Công ty', 'Company', 'VD: một agency quảng cáo', 'e.g. an ad agency'),
      f('cv', 'Kinh nghiệm nổi bật của bạn', 'Your key experience', 'Dự án môn học, CLB, việc làm thêm...', 'Class projects, clubs, part-time jobs...', true),
    ],
    build: (v, isEn) =>
      isEn
        ? `Act as a hiring manager. I am applying for "${val(v, 'role', '[role]')}" at ${val(v, 'company', '[company]')}. My experience: ${val(v, 'cv', '[experience]')}.
Give me 8 likely questions (mix of behavioural, technical marketing, and case questions). For behavioural ones, draft a STAR answer using only my real experience above, and mark where I should add real numbers. For the case question, show how to structure the answer. End with 3 smart questions I can ask the interviewer.`
        : `Hãy đóng vai quản lý tuyển dụng. Mình ứng tuyển "${val(v, 'role', '[vị trí]')}" tại ${val(v, 'company', '[công ty]')}. Kinh nghiệm của mình: ${val(v, 'cv', '[kinh nghiệm]')}.
Cho mình 8 câu hỏi hay gặp (gồm câu hỏi hành vi, chuyên môn marketing và tình huống). Với câu hỏi hành vi, gợi ý câu trả lời theo STAR chỉ dựa trên kinh nghiệm thật ở trên, đánh dấu chỗ cần thêm số liệu thật. Với câu tình huống, chỉ cách triển khai ý. Kết thúc bằng 3 câu hỏi hay để mình hỏi lại nhà tuyển dụng.`,
  },
];

export interface LabFaq {
  q: string;
  qEn: string;
  a: string;
  aEn: string;
}

export const LAB_FAQ: LabFaq[] = [
  {
    q: 'AI Lab có miễn phí không?',
    qEn: 'Is AI Lab free?',
    a: 'Có. AI Lab không thu phí. Bạn dùng API key của chính mình; Google Gemini có gói miễn phí với giới hạn số lượt mỗi phút và mỗi ngày, đủ cho việc học tập.',
    aEn: 'Yes. AI Lab is free. You use your own API key; Google Gemini offers a free tier with per-minute and per-day limits that are enough for study use.',
  },
  {
    q: 'API key của tôi có bị gửi lên máy chủ Marketing2Student không?',
    qEn: 'Is my API key sent to Marketing2Student servers?',
    a: 'Không. Key chỉ lưu trên trình duyệt của bạn và được gửi thẳng tới Google, OpenAI hoặc OpenRouter khi bạn đặt câu hỏi. Bạn có thể chọn chế độ "Chỉ phiên này" để key tự xóa khi đóng tab.',
    aEn: 'No. The key stays in your browser and is sent directly to Google, OpenAI or OpenRouter when you ask. Choose "Session only" to have it erased when you close the tab.',
  },
  {
    q: 'Có nên dán dữ liệu doanh nghiệp nơi thực tập vào AI không?',
    qEn: 'Should I paste internship company data into the AI?',
    a: 'Không nên dán dữ liệu mật. Ở gói miễn phí của Gemini API, Google có thể dùng nội dung bạn gửi để cải thiện sản phẩm. Hãy ẩn tên khách hàng, số liệu nội bộ trước khi dán.',
    aEn: 'Avoid pasting confidential data. On the free Gemini API tier, Google may use submitted content to improve its products. Remove client names and internal figures first.',
  },
  {
    q: 'Dùng AI chấm bài có vi phạm liêm chính học thuật không?',
    qEn: 'Does using the AI reviewer breach academic integrity?',
    a: 'Nhận góp ý để tự sửa bài là cách dùng hợp lệ. Không nộp nội dung do AI viết thay như bài của mình, và làm theo quy định sử dụng AI của môn học, giảng viên hướng dẫn.',
    aEn: 'Getting feedback to improve your own work is fine. Do not submit AI-written text as your own, and follow your course and supervisor rules on AI use.',
  },
  {
    q: 'Vì sao AI báo hết hạn mức hoặc model không khả dụng?',
    qEn: 'Why does the AI say quota exceeded or model unavailable?',
    a: 'Gói miễn phí giới hạn số lượt mỗi phút. AI Lab tự chuyển sang model dự phòng khi gặp lỗi này; nếu vẫn lỗi, đợi 1 phút hoặc chọn model Flash-Lite trong Tùy chọn nâng cao.',
    aEn: 'Free tiers limit requests per minute. AI Lab automatically switches to a fallback model; if it still fails, wait a minute or pick a Flash-Lite model under Advanced options.',
  },
];
