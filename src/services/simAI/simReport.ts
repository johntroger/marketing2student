import type { AIChatMessage } from '../userAIService';
import type { SimLabMeta } from '../simEconomyService';

/**
 * AI Báo cáo cho các phòng lab mô phỏng: đóng gói số liệu sinh viên đã chạy
 * (bản phụ lục đồ án của lab) thành prompt, gọi bằng API key cá nhân qua userAIService.
 */
export type SimReportKind = 'report' | 'review' | 'appendix' | 'slides';

export interface SimReportType {
  id: SimReportKind;
  labelVi: string;
  labelEn: string;
  descVi: string;
  descEn: string;
  /** Cần chạy xong chiến dịch nhiều kỳ thì kết quả mới đủ ý nghĩa. */
  needsCampaign: boolean;
  maxTokens: number;
  taskVi: string;
  taskEn: string;
}

export const SIM_REPORT_TYPES: SimReportType[] = [
  {
    id: 'report',
    labelVi: 'Báo cáo kết quả chiến dịch',
    labelEn: 'Campaign results report',
    descVi: 'Tóm tắt cho lãnh đạo, KPI, vì sao đạt hay trượt hạng, 3 khuyến nghị',
    descEn: 'Executive summary, KPIs, why the grade was won or lost, 3 recommendations',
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
  },
  {
    id: 'review',
    labelVi: 'Nhận xét của CMO / giảng viên',
    labelEn: 'CMO / lecturer review',
    descVi: 'Chấm lập luận theo khung lý thuyết của lab, chỉ quyết định chưa ổn, câu hỏi gợi mở',
    descEn: 'Assess reasoning against the lab’s frameworks, flag weak decisions, ask probing questions',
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
  },
  {
    id: 'appendix',
    labelVi: 'Phụ lục đồ án viết thành văn',
    labelEn: 'Written capstone appendix',
    descVi: 'Chương “Kết quả mô phỏng” có bảng, diễn giải, giả định và hạn chế',
    descEn: 'A “Simulation results” chapter with tables, interpretation, assumptions and limits',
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
  },
  {
    id: 'slides',
    labelVi: 'Dàn ý slide thuyết trình',
    labelEn: 'Presentation slide outline',
    descVi: '8-10 slide: tiêu đề, 3 ý, số liệu dẫn chứng, gợi ý biểu đồ',
    descEn: '8-10 slides: title, 3 bullets, supporting numbers, chart suggestion',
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
  },
];

export function buildSimSystemPrompt(lab: SimLabMeta, isEn: boolean): string {
  const frameworks = lab.frameworks.join(', ');
  return isEn
    ? `You are a senior marketing lecturer and former CMO helping a university student on Marketing2Student. The student just ran the teaching simulation "${lab.titleEn}" (frameworks: ${frameworks}).
Rules:
- Use ONLY numbers that appear in the simulation data. Never invent figures, sources or market facts. If something is missing, say what is missing.
- When you derive a number (difference, percentage), show the calculation briefly.
- Name the framework behind each judgement.
- Read the "Quá trình làm bài" (work process) section: if the Quant Optimizer set the plan or Market Research revealed hidden information, do not credit the student for that part; say so plainly and judge only the student's own decisions.
- Remind the reader once that results come from a teaching simulation with assumed parameters.
- The simulation data is written in Vietnamese: translate its labels into English (Tr = million VND, tỷ = billion VND) and keep every number unchanged.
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

export function buildSimFirstMessage(snapshotMd: string, type: SimReportType, isEn: boolean, extra?: string): string {
  const note = extra?.trim()
    ? isEn
      ? `\n\nAdditional instructions from the student/lecturer:\n${extra.trim()}`
      : `\n\nYêu cầu thêm của sinh viên/giảng viên:\n${extra.trim()}`
    : '';
  return isEn
    ? `SIMULATION DATA (exported from the lab, may be written in Vietnamese):\n<<<\n${snapshotMd}\n>>>\n\nTASK:\n${type.taskEn}${note}`
    : `DỮ LIỆU MÔ PHỎNG (xuất từ lab):\n<<<\n${snapshotMd}\n>>>\n\nNHIỆM VỤ:\n${type.taskVi}${note}`;
}

/** Ước lượng thô số token (tiếng Việt có dấu ~3 ký tự/token). */
export function estimateTokens(text: string): number {
  return Math.ceil(text.length / 3);
}

export type { AIChatMessage };
