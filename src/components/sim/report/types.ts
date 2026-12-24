/**
 * Báo cáo phân tích của các phòng lab, tính hoàn toàn trong trình duyệt (không gọi AI, không gửi
 * dữ liệu về máy chủ). Lab cung cấp dữ liệu qua adapter, `analyze.ts` tính toán, `buildReport.ts`
 * soạn thành các khối nội dung, rồi mỗi định dạng file tự vẽ lại các khối đó.
 */
export type Tone = 'good' | 'warn' | 'bad' | 'plain';

/** Ô có số thật thì khai báo `n` để file Excel giữ được giá trị số. */
export type Cell = string | { n: number; s: string };

export interface ReportTable {
  title: string;
  cols: { label: string; num?: boolean }[];
  rows: Cell[][];
  /** Độ đậm nền từng ô, −1..1 (dương = đang bỏ lỡ giá trị, âm = làm tốt hơn tham chiếu). */
  shade?: (number | null)[][];
  note?: string;
}

export interface Finding {
  tone: Tone;
  title: string;
  /** Con số trong bài làm dẫn tới nhận định này. */
  evidence: string;
  action?: string;
  theory?: string;
}

export interface Kpi {
  label: string;
  value: string;
  note?: string;
  tone?: Tone;
}

export type Block =
  | { t: 'h'; text: string }
  | { t: 'p'; text: string; muted?: boolean }
  | { t: 'list'; items: string[]; ordered?: boolean }
  | { t: 'kpis'; items: Kpi[] }
  | { t: 'table'; table: ReportTable }
  | { t: 'chart'; title: string; svg: string; w: number; h: number; alt: string }
  | { t: 'finding'; finding: Finding };

export interface SimReportDoc {
  title: string;
  subtitle: string;
  meta: [string, string][];
  /** Tên file không dấu, không có đuôi. */
  fileBase: string;
  lang: string;
  /** Dòng ghi chú đơn vị dưới tên mỗi bảng Excel; bỏ trống thì dùng câu mặc định của các lab. */
  sheetNote?: string;
  blocks: Block[];
}

/** Thông tin người làm tự nhập, chỉ đi vào file tải về. */
export interface ReportAuthor {
  name: string;
  studentId: string;
  className: string;
  reflection: string;
}

/** Một nhóm quyết định có thể tráo giữa bài của sinh viên và kế hoạch tham chiếu. */
export interface Lever<D> {
  id: string;
  label: string;
  /** Trả về quyết định `mine` với riêng nhóm này lấy từ `ref`. Tráo hết mọi nhóm phải ra đúng `ref`. */
  swap: (mine: D, ref: D) => D;
  describe: (d: D) => string;
  /** Khi nhóm gồm nhiều thành phần: chỉ nêu những thành phần khác nhau nhiều nhất, [bạn, tham chiếu]. */
  compare?: (mine: D, ref: D) => [string, string];
  advice: string;
  theory: string;
}

export interface CampaignInput<D> {
  scope: string;
  periodWord: string;
  valueLabel: string;
  baseLabel: string;
  tailLabel: string;
  periods: { label: string; event: string; lesson: string; mineM: number; refM: number }[];
  mine: D[];
  ref: D[];
  levers: Lever<D>[];
  simulate: (decisions: D[]) => number;
  /** Chạy lại bài của sinh viên với một chuỗi biến động ngẫu nhiên khác. */
  simulateNoisy: (seed: number) => number;
  /** Kết quả thực tế (có biến động) và kỳ vọng của cùng bài làm đó. */
  realizedM: number;
  expectedM: number;
  baseM: number;
  grade: string;
  score: number;
  gradeFn: (mineM: number, refM: number, baseM: number) => { grade: string; score: number };
}

export interface Knob {
  label: string;
  current: string;
  options: { label: string; valueM: number }[];
}

export interface PlanInput {
  context: [string, string][];
  objectiveLabel: string;
  objectiveM: number;
  kpis: Kpi[];
  tables: ReportTable[];
  findings: Finding[];
  /** null khi đang trong chiến dịch: không gợi ý hướng chỉnh để giữ công bằng khi chấm hạng. */
  knobs: Knob[] | null;
}

export interface ProcessInfo {
  optimizer: boolean;
  research: boolean;
  campaignFlags: { optimizer: boolean; research: boolean } | null;
  missionsDone: number;
  missionsTotal: number;
  quizSolved?: boolean;
}

export interface LabReportInput<D> {
  fileBase: string;
  plan: PlanInput;
  /** 'unavailable': có kết quả chiến dịch nhưng không đủ dữ liệu để phân tích (bài lưu từ bản cũ). */
  campaign: CampaignInput<D> | 'unavailable' | null;
  process: ProcessInfo;
  method: string;
}
