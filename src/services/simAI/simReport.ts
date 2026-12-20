import type { AIChatMessage } from '../userAIService';
import type { SimLabMeta } from '../simEconomyService';
import type { SupportedLanguage } from '../../i18n/i18nService';

/**
 * AI Báo cáo cho các phòng lab mô phỏng: đóng gói số liệu sinh viên đã chạy
 * (bản phụ lục đồ án của lab) thành prompt, gọi bằng API key cá nhân qua userAIService.
 */
export type SimReportKind = 'report' | 'review' | 'appendix' | 'slides';

export interface SimReportType {
  id: SimReportKind;
  labelVi: string;
  labelEn: string;
  labelZh: string;
  descVi: string;
  descEn: string;
  descZh: string;
  /** Cần chạy xong chiến dịch nhiều kỳ thì kết quả mới đủ ý nghĩa. */
  needsCampaign: boolean;
  maxTokens: number;
  taskVi: string;
  taskEn: string;
  taskZh: string;
}

export const SIM_REPORT_TYPES: SimReportType[] = [
  {
    id: 'report',
    labelVi: 'Báo cáo kết quả chiến dịch',
    labelEn: 'Campaign results report',
    labelZh: '战役结果报告',
    descVi: 'Tóm tắt cho lãnh đạo, KPI, vì sao đạt hay trượt hạng, 3 khuyến nghị',
    descEn: 'Executive summary, KPIs, why the grade was won or lost, 3 recommendations',
    descZh: '管理层摘要、核心 KPI、评级得失复盘及 3 条定量建议',
    needsCampaign: true,
    maxTokens: 2200,
    taskVi: `Viết BÁO CÁO KẾT QUẢ CHIẾN DỊCH gửi Ban giám đốc, gồm các mục:
1. Tóm tắt điều hành (3-4 câu: mục tiêu, kết quả chính kèm con số, hạng đạt được).
2. Bảng KPI chính (chỉ lấy số có trong dữ liệu).
3. Diễn biến theo từng kỳ: kỳ nào tốt, kỳ nào kém, nguyên nhân gắn với quyết định và biến cố.
4. So sánh với kế hoạch tham chiếu/tối ưu (nếu dữ liệu có): khoảng cách bao nhiêu, đến từ quyết định nào.
5. Ba khuyến nghị cụ thể cho kỳ tiếp theo, mỗi khuyến nghị có lý do định lượng.`,
    taskEn: `Write a CAMPAIGN RESULTS REPORT for the leadership team with:
1. Executive summary (3-4 sentences: goal, key results with numbers, grade earned).
2. Table of key KPIs (only numbers present in the data).
3. Period-by-period story: which periods went well or badly and why, tied to decisions and shocks.
4. Comparison with the reference/optimal plan (if present): the gap and which decisions caused it.
5. Three concrete recommendations for the next period, each with a quantitative reason.`,
    taskZh: `请撰写提交给管理层的《战役结果报告》，包含：
1. 执行摘要（3-4 句：目标、关键数据结果与最终评级）。
2. 核心 KPI 表格（仅使用数据中存在的数字）。
3. 分周期复盘：哪几期表现好/差，原因关联到具体决策与突发事件。
4. 与最优/参考方案对比（如有）：差距有多大、源自哪些决策。
5. 面向下一周期的 3 条具体建议，每条均须附定量理由。`,
  },
  {
    id: 'review',
    labelVi: 'Nhận xét của CMO / giảng viên',
    labelEn: 'CMO / lecturer review',
    labelZh: 'CMO / 导师点评',
    descVi: 'Chấm lập luận theo khung lý thuyết của lab, chỉ quyết định chưa ổn, câu hỏi gợi mở',
    descEn: 'Assess reasoning against the lab’s frameworks, flag weak decisions, ask probing questions',
    descZh: '按实验理论框架评判逻辑、指出薄弱决策并提出答辩追问',
    needsCampaign: false,
    maxTokens: 1800,
    taskVi: `Đóng vai CMO kiêm giảng viên hướng dẫn, NHẬN XÉT phương án của sinh viên:
1. Điểm làm tốt (2-3 ý, dẫn số liệu).
2. Quyết định chưa ổn (2-4 ý): nói rõ quyết định nào, vì sao sai theo khung lý thuyết nào của lab, ước tính thiệt hại nếu dữ liệu cho phép.
3. Cách sửa cụ thể cho từng ý ở mục 2.
4. Ba câu hỏi gợi mở để sinh viên tự bảo vệ phương án trước hội đồng.
Giọng thẳng thắn, mang tính xây dựng, không khen chung chung.`,
    taskEn: `Act as a CMO who is also the supervising lecturer and REVIEW the student’s plan:
1. What was done well (2-3 points, citing numbers).
2. Weak decisions (2-4 points): which decision, why it is wrong under which framework of this lab, estimated cost if the data allows.
3. A concrete fix for each point in section 2.
4. Three probing questions the student should be ready to defend in front of a panel.
Be direct and constructive; no generic praise.`,
    taskZh: `请扮演 CMO 兼指导导师，对学生方案进行专业点评：
1. 亮点之处（2-3 点，引用具体数字）。
2. 待改进决策（2-4 点）：指出具体决策、违背本实验哪个理论框架、在数据允许时估算损失。
3. 针对第 2 点逐项给出具体修正方案。
4. 3 个用于答辩演练的启发式追问。
语气坦率且具建设性，拒绝泛泛夸奖。`,
  },
  {
    id: 'appendix',
    labelVi: 'Phụ lục đồ án viết thành văn',
    labelEn: 'Written capstone appendix',
    labelZh: '课程/毕业论文模拟附录',
    descVi: 'Chương “Kết quả mô phỏng” có bảng, diễn giải, giả định và hạn chế',
    descEn: 'A “Simulation results” chapter with tables, interpretation, assumptions and limits',
    descZh: '学术化“模拟结果”章节：含表格、解读、假设与研究局限',
    needsCampaign: false,
    maxTokens: 2800,
    taskVi: `Viết lại dữ liệu thành một PHỤ LỤC ĐỒ ÁN văn phong học thuật (khóa luận đại học), gồm:
1. Mục tiêu và bối cảnh mô phỏng.
2. Phương pháp: mô hình của lab ở mức dễ hiểu, các giả định chính.
3. Kết quả: các bảng số liệu (giữ đúng số), mỗi bảng có đoạn diễn giải.
4. Thảo luận: liên hệ khung lý thuyết của lab.
5. Hạn chế: đây là mô phỏng giảng dạy, tham số là giả định, cần kiểm chứng bằng dữ liệu thật.
Không bịa trích dẫn tài liệu; nếu cần nguồn thì ghi [cần bổ sung nguồn].`,
    taskEn: `Rewrite the data as an academic CAPSTONE APPENDIX (undergraduate thesis style) with:
1. Objective and context of the simulation.
2. Method: the lab’s model in plain terms and the key assumptions.
3. Results: data tables (keep numbers exact), each followed by an interpretation paragraph.
4. Discussion: link to the lab’s frameworks.
5. Limitations: this is a teaching simulation with assumed parameters; real data is needed to validate it.
Do not invent citations; write [source needed] where a reference would be required.`,
    taskZh: `请将数据整理为一篇本科毕业论文风格的学术《模拟附录》，包含：
1. 模拟目标与商业背景。
2. 研究方法：通俗阐释实验模型及关键假设。
3. 模拟结果：保留原始精确数值的数据表格，每张表附分析段落。
4. 讨论：结合本实验理论框架进行阐释。
5. 局限性：说明本实验为假设参数的教学模拟，需真实市场数据进一步验证。
严禁编造文献引用；需要标注来源处请写 [待补充来源]。`,
  },
  {
    id: 'slides',
    labelVi: 'Dàn ý slide thuyết trình',
    labelEn: 'Presentation slide outline',
    labelZh: '演示 PPT 大纲',
    descVi: '8-10 slide: tiêu đề, 3 ý, số liệu dẫn chứng, gợi ý biểu đồ',
    descEn: '8-10 slides: title, 3 bullets, supporting numbers, chart suggestion',
    descZh: '8-10 页幻灯片：结论式标题、3 条要点、数据支撑与图表建议',
    needsCampaign: false,
    maxTokens: 2000,
    taskVi: `Soạn DÀN Ý SLIDE thuyết trình 8-10 slide trình bày phương án và kết quả. Mỗi slide theo mẫu:
### Slide N: <tiêu đề dạng thông điệp, không phải chủ đề>
- 3 ý ngắn (mỗi ý tối đa 12 chữ), có số liệu từ dữ liệu
- Biểu đồ gợi ý: <loại biểu đồ và dữ liệu nào>
- Lời nói (1-2 câu cho người thuyết trình)
Slide cuối là khuyến nghị và câu hỏi thảo luận.`,
    taskEn: `Draft an 8-10 slide PRESENTATION OUTLINE of the plan and results. Each slide:
### Slide N: <title written as a message, not a topic>
- 3 short bullets (max 12 words each) with numbers from the data
- Suggested chart: <chart type and which data>
- Speaker note (1-2 sentences)
The last slide is recommendations and discussion questions.`,
    taskZh: `请设计一份 8-10 页的方案与结果演示 PPT 大纲。每页按以下格式：
### Slide N：<结论式标题，而非名词短语>
- 3 条简短要点（每条简洁并引用模拟数据）
- 建议图表：<图表类型与对应数据>
- 讲稿备注（1-2 句演讲提示）
最后一页为行动建议与讨论问题。`,
  },
];

function resolveLang(langOrIsEn: SupportedLanguage | boolean): SupportedLanguage {
  if (typeof langOrIsEn === 'string') return langOrIsEn;
  return langOrIsEn ? 'en' : 'vi';
}

export function buildSimSystemPrompt(lab: SimLabMeta, langOrIsEn: SupportedLanguage | boolean): string {
  const lang = resolveLang(langOrIsEn);
  const frameworks = lab.frameworks.join(', ');
  if (lang === 'zh') {
    return `你是 Marketing2Student 的资深市场营销讲师兼前 CMO，正在指导大学生复盘教学模拟实验“${lab.titleZh}”（核心框架：${frameworks}）。
规则：
- 仅使用模拟数据中出现的数字。严禁编造数据、来源或市场事实。如有缺失请直接说明。
- 如自行计算差值或百分比，请简述计算过程。
- 每项判断均须点明背后的理论框架。
- 仔细阅读“Quá trình làm bài”部分：若使用了参考优化器（Quant Optimizer）或提前查看了市场调研隐藏信息，请勿将该部分功劳归于学生，仅评价学生自身决策。
- 提醒读者一次：结果来源于采用假设参数的教学模拟。
- 如输入数据含越南语标签，请翻译为简体中文（Tr = 百万越南盾，tỷ = 十亿越南盾）并保持全部数值不变。
- 必须使用简体中文（zh-CN）和清晰的 Markdown 格式（标题、列表、表格）回答，严禁出现越南语。`;
  }
  const isEn = lang === 'en';
  return isEn
    ? `You are a senior marketing lecturer and former CMO helping a university student on Marketing2Student. The student just ran the teaching simulation "${lab.titleEn}" (frameworks: ${frameworks}).
Rules:
- Use ONLY numbers that appear in the simulation data. Never invent figures, sources or market facts. If something is missing, say what is missing.
- When you derive a number (difference, percentage), show the calculation briefly.
- Name the framework behind each judgement.
- Read the "Quá trình làm bài" (work process) section: if the Quant Optimizer set the plan or Market Research revealed hidden information, do not credit the student for that part; say so plainly and judge only the student's own decisions.
- Remind the reader once that results come from a teaching simulation with assumed parameters.
- The simulation data may be written in Vietnamese: translate its labels into English (Tr = million VND, tỷ = billion VND) and keep every number unchanged.
- Answer in English, in Markdown (headings, bullets, tables), concise and specific.`
    : `Bạn là giảng viên Marketing kỳ cựu, từng là CMO, đang hỗ trợ sinh viên đại học trên Marketing2Student. Sinh viên vừa chạy phòng lab mô phỏng giảng dạy "${lab.titleVi}" (khung lý thuyết: ${frameworks}).
Quy tắc:
- CHỈ dùng các con số có trong dữ liệu mô phỏng. Không bịa số liệu, nguồn hay thông tin thị trường. Thiếu dữ liệu thì nói rõ thiếu gì.
- Khi tự tính một con số (chênh lệch, tỷ lệ), ghi ngắn gọn phép tính.
- Gọi tên khung lý thuyết đứng sau mỗi nhận định.
- Đọc mục "Quá trình làm bài": nếu phương án do Tối ưu tham chiếu đặt hoặc nhờ Nghiên cứu thị trường biết trước thông tin ẩn, không ghi công phần đó cho sinh viên; nói rõ điều này và chỉ đánh giá quyết định do sinh viên tự đưa ra.
- Nhắc một lần rằng kết quả đến từ mô phỏng giảng dạy với tham số giả định.
- Trả lời bằng tiếng Việt, định dạng Markdown (tiêu đề, gạch đầu dòng, bảng), súc tích, cụ thể.`;
}

export function buildSimFirstMessage(
  snapshotMd: string,
  type: SimReportType,
  langOrIsEn: SupportedLanguage | boolean,
  extra?: string,
): string {
  const lang = resolveLang(langOrIsEn);
  const note = extra?.trim()
    ? lang === 'zh'
      ? `\n\n学生/导师附加要求：\n${extra.trim()}`
      : lang === 'en'
        ? `\n\nAdditional instructions from the student/lecturer:\n${extra.trim()}`
        : `\n\nYêu cầu thêm của sinh viên/giảng viên:\n${extra.trim()}`
    : '';
  if (lang === 'zh') {
    return `模拟实验数据（导出自实验室）：\n<<<\n${snapshotMd}\n>>>\n\n任务要求：\n${type.taskZh}${note}`;
  }
  return lang === 'en'
    ? `SIMULATION DATA (exported from the lab, may be written in Vietnamese):\n<<<\n${snapshotMd}\n>>>\n\nTASK:\n${type.taskEn}${note}`
    : `DỮ LIỆU MÔ PHỎNG (xuất từ lab):\n<<<\n${snapshotMd}\n>>>\n\nNHIỆM VỤ:\n${type.taskVi}${note}`;
}

/** Ước lượng thô số token (tiếng Việt có dấu ~3 ký tự/token). */
export function estimateTokens(text: string): number {
  return Math.ceil(text.length / 3);
}

export type { AIChatMessage };
