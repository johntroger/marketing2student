/**
 * Teaching presets for the CRM retention, RFM and A/B testing lab.
 * Message prices follow public 2025–2026 Vietnam price lists (sources in CRM_SOURCES); purchase
 * probabilities, uplift and opt-out rates are plausible classroom assumptions, not data from a real brand.
 */

export type IndustryId = 'beauty' | 'fashion' | 'fnb' | 'mombaby';
export type SegmentId = 'champions' | 'loyal' | 'new' | 'atrisk' | 'hibernating';
export type ChannelId = 'push' | 'email' | 'zns' | 'sms';

export const SEGMENT_IDS: SegmentId[] = ['champions', 'loyal', 'new', 'atrisk', 'hibernating'];
export const CHANNEL_IDS: ChannelId[] = ['push', 'email', 'zns', 'sms'];

export interface SegmentSpec {
  id: SegmentId;
  titleVi: string;
  rfmVi: string;
  descVi: string;
  /** Messages per month a customer in this segment tolerates before fatigue sets in. */
  comfortPerMonth: number;
  color: string;
}

export const SEGMENTS: Record<SegmentId, SegmentSpec> = {
  champions: {
    id: 'champions',
    titleVi: 'Champions',
    rfmVi: 'R cao • F cao • M cao',
    descVi: 'Mua gần đây, mua thường xuyên, chi nhiều. Phần lớn sẽ mua tiếp dù không được nhắc.',
    comfortPerMonth: 4,
    color: '#059669',
  },
  loyal: {
    id: 'loyal',
    titleVi: 'Loyal / tiềm năng trung thành',
    rfmVi: 'R cao • F trung bình',
    descVi: 'Đã mua vài lần, còn gắn bó. Nhắc đúng lúc giúp tăng tần suất và đẩy lên Champions.',
    comfortPerMonth: 3,
    color: '#2563eb',
  },
  new: {
    id: 'new',
    titleVi: 'Khách mới (mua lần 1)',
    rfmVi: 'R cao • F = 1',
    descVi: 'Vừa mua lần đầu. Đơn thứ hai là cửa ải lớn nhất: qua được thì xác suất ở lại tăng mạnh.',
    comfortPerMonth: 3,
    color: '#7c3aed',
  },
  atrisk: {
    id: 'atrisk',
    titleVi: 'At Risk (sắp rời bỏ)',
    rfmVi: 'R thấp • F từng cao',
    descVi: 'Từng mua đều nhưng đã lâu không quay lại. Nhóm "persuadables" điển hình: một ưu đãi đúng lúc kéo được họ về.',
    comfortPerMonth: 2,
    color: '#d97706',
  },
  hibernating: {
    id: 'hibernating',
    titleVi: 'Ngủ đông (Hibernating)',
    rfmVi: 'R rất thấp • F thấp',
    descVi: 'Lâu rồi không mua, tương tác thấp. Gửi dày dễ bị chặn, coi là spam: "sleeping dogs".',
    comfortPerMonth: 1,
    color: '#64748b',
  },
};

export interface ChannelSpec {
  id: ChannelId;
  titleVi: string;
  /** Cost per delivered message, VND. */
  costVnd: number;
  /** Attention a message gets relative to Zalo ZNS (= 1). */
  engagement: number;
  /** Probability one message makes a reached customer opt out / block / disable, before fatigue. */
  optOutPerMsg: number;
  descVi: string;
}

export const CHANNELS: Record<ChannelId, ChannelSpec> = {
  push: {
    id: 'push',
    titleVi: 'App push',
    costVnd: 5,
    engagement: 0.5,
    optOutPerMsg: 0.01,
    descVi: 'Gần như miễn phí nhưng chỉ tới khách đã cài app và bật thông báo; gửi dày thì khách tắt thông báo.',
  },
  email: {
    id: 'email',
    titleVi: 'Email',
    costVnd: 60,
    engagement: 0.35,
    optOutPerMsg: 0.003,
    descVi: 'Rẻ, chứa được nhiều nội dung, nhưng tỷ lệ mở ở Việt Nam thấp và một phần rơi vào tab Quảng cáo.',
  },
  zns: {
    id: 'zns',
    titleVi: 'Zalo ZNS',
    costVnd: 350,
    engagement: 1,
    optOutPerMsg: 0.005,
    descVi: 'Tin mẫu qua số điện thoại, tỷ lệ xem cao. 250đ/tin + nút CTA khoảng 100đ. Phải đúng mẫu đã duyệt và gắn với giao dịch, chăm sóc.',
  },
  sms: {
    id: 'sms',
    titleVi: 'SMS brandname',
    costVnd: 850,
    engagement: 0.75,
    optOutPerMsg: 0.004,
    descVi: 'Tới gần như mọi thuê bao, không cần app. Đắt nhất; tin quảng cáo phải có đồng ý trước và gửi trong khung 7h–22h.',
  },
};

export interface IndustryModel {
  id: IndustryId;
  titleVi: string;
  brandVi: string;
  insightVi: string;
  customers: number;
  /** Share of the customer base in each RFM segment at the start. */
  mix: Record<SegmentId, number>;
  aovVnd: number;
  /** Contribution margin after COGS, packing and delivery, % of order value. */
  marginPct: number;
  /** Probability a customer buys in a month with no CRM contact, %. */
  baseBuyPct: Record<SegmentId, number>;
  /** Extra purchase probability (percentage points) a saturating, well-timed contact can add. */
  upliftPp: Record<SegmentId, number>;
  /** How strongly a voucher amplifies the response. */
  voucherSens: number;
  /** Share of customers reachable (opted in, deliverable) per channel. */
  reach: Record<ChannelId, number>;
  /** New first-time buyers joining each month. */
  newPerMonth: number;
  /** Monthly fee of the marketing automation / CDP platform, million VND. */
  automationFeeM: number;
}

export const INDUSTRIES: IndustryModel[] = [
  {
    id: 'beauty',
    titleVi: 'Mỹ phẩm D2C',
    brandVi: 'Thương hiệu chăm sóc da bán qua website, app và Zalo OA',
    insightVi: 'Biên dày, chu kỳ mua lại 1–2 tháng theo lúc dùng hết sản phẩm. Khách quen ít cần voucher; nhóm sắp rời bỏ phản hồi mạnh với nhắc mua lại.',
    customers: 20000,
    mix: { champions: 0.08, loyal: 0.17, new: 0.15, atrisk: 0.25, hibernating: 0.35 },
    aovVnd: 450_000,
    marginPct: 45,
    baseBuyPct: { champions: 35, loyal: 18, new: 10, atrisk: 6, hibernating: 1.5 },
    upliftPp: { champions: 3, loyal: 5, new: 6, atrisk: 6, hibernating: 2 },
    voucherSens: 1.2,
    reach: { push: 0.25, email: 0.65, zns: 0.85, sms: 0.95 },
    newPerMonth: 900,
    automationFeeM: 8,
  },
  {
    id: 'fashion',
    titleVi: 'Thời trang online',
    brandVi: 'Local brand thời trang bán website, sàn và cửa hàng',
    insightVi: 'Khách rất nhạy voucher và quen chờ sale. Giảm giá kéo đơn tốt nhưng dễ tạo thói quen "không có mã thì không mua", biên lại mỏng hơn mỹ phẩm.',
    customers: 30000,
    mix: { champions: 0.07, loyal: 0.15, new: 0.18, atrisk: 0.25, hibernating: 0.35 },
    aovVnd: 520_000,
    marginPct: 38,
    baseBuyPct: { champions: 30, loyal: 14, new: 8, atrisk: 4, hibernating: 1 },
    upliftPp: { champions: 3, loyal: 5, new: 6, atrisk: 7, hibernating: 2.5 },
    voucherSens: 1.6,
    reach: { push: 0.3, email: 0.7, zns: 0.8, sms: 0.95 },
    newPerMonth: 1500,
    automationFeeM: 10,
  },
  {
    id: 'fnb',
    titleVi: 'Chuỗi F&B có app thành viên',
    brandVi: 'Chuỗi cà phê, trà sữa có app tích điểm',
    insightVi: 'Đơn nhỏ nhưng mua rất thường xuyên, phần lớn thành viên đã cài app nên push gần như miễn phí. Mỗi tin ZNS, SMS ăn một phần đáng kể biên của một ly.',
    customers: 50000,
    mix: { champions: 0.12, loyal: 0.2, new: 0.2, atrisk: 0.2, hibernating: 0.28 },
    aovVnd: 85_000,
    marginPct: 55,
    baseBuyPct: { champions: 75, loyal: 45, new: 25, atrisk: 12, hibernating: 3 },
    upliftPp: { champions: 4, loyal: 7, new: 8, atrisk: 8, hibernating: 3 },
    voucherSens: 1,
    reach: { push: 0.7, email: 0.35, zns: 0.85, sms: 0.95 },
    newPerMonth: 4000,
    automationFeeM: 12,
  },
  {
    id: 'mombaby',
    titleVi: 'Mẹ & bé (sữa, bỉm)',
    brandVi: 'Chuỗi cửa hàng mẹ và bé có bán online',
    insightVi: 'Hàng tiêu dùng định kỳ: khách mua lại đều theo tháng, giá trị đơn cao nhưng biên rất mỏng (sữa, bỉm). Voucher vài phần trăm đã có thể ăn hết lợi nhuận.',
    customers: 15000,
    mix: { champions: 0.1, loyal: 0.2, new: 0.15, atrisk: 0.25, hibernating: 0.3 },
    aovVnd: 780_000,
    marginPct: 22,
    baseBuyPct: { champions: 55, loyal: 35, new: 20, atrisk: 10, hibernating: 3 },
    upliftPp: { champions: 3, loyal: 5, new: 7, atrisk: 8, hibernating: 3 },
    voucherSens: 1.4,
    reach: { push: 0.3, email: 0.55, zns: 0.9, sms: 0.95 },
    newPerMonth: 700,
    automationFeeM: 6,
  },
];

export const INDUSTRY_MAP = Object.fromEntries(INDUSTRIES.map((i) => [i.id, i])) as Record<IndustryId, IndustryModel>;

/** Where customers go next month, depending on whether they bought this month. */
export const TRANSITIONS: Record<SegmentId, { buy: Partial<Record<SegmentId | 'lost', number>>; noBuy: Partial<Record<SegmentId | 'lost', number>> }> = {
  champions: { buy: { champions: 1 }, noBuy: { champions: 0.65, atrisk: 0.35 } },
  loyal: { buy: { champions: 0.35, loyal: 0.65 }, noBuy: { loyal: 0.55, atrisk: 0.45 } },
  new: { buy: { loyal: 1 }, noBuy: { new: 0.5, atrisk: 0.5 } },
  atrisk: { buy: { loyal: 1 }, noBuy: { atrisk: 0.55, hibernating: 0.45 } },
  hibernating: { buy: { new: 1 }, noBuy: { hibernating: 0.88, lost: 0.12 } },
};

/** Share of vouchers that buyers actually redeem. */
export const REDEMPTION = 0.85;
/** Contacts needed to reach ~63% of the maximum response (saturation scale). */
export const SATURATION_TOUCHES = 1.5;
/** Monthly discount rate for CLV / customer equity. */
export const MONTHLY_DISCOUNT = 0.01;
/** Automation (triggered flows) multiplies attention and cuts opt-outs. */
export const AUTOMATION_ENGAGEMENT = 1.45;
export const AUTOMATION_OPTOUT = 0.8;

export interface MonthEvent {
  id: string;
  titleVi: string;
  descVi: string;
  lessonVi?: string;
  baseMult: number;
  voucherSensMult: number;
  engagementMult: number;
  optOutMult: number;
  costMult: Partial<Record<ChannelId, number>>;
  reachMult: Partial<Record<ChannelId, number>>;
  /** Multiplies the no-contact purchase rate of loyal and at-risk customers (competitor pressure). */
  churnPressure: number;
}

const ev = (e: Partial<MonthEvent> & Pick<MonthEvent, 'id' | 'titleVi' | 'descVi'>): MonthEvent => ({
  baseMult: 1,
  voucherSensMult: 1,
  engagementMult: 1,
  optOutMult: 1,
  costMult: {},
  reachMult: {},
  churnPressure: 1,
  ...e,
});

export const EVENTS: MonthEvent[] = [
  ev({ id: 'normal', titleVi: 'Tháng bình thường', descVi: 'Không có biến động lớn về nhu cầu hay chi phí gửi tin.' }),
  ev({
    id: 'tet',
    titleVi: 'Mùa mua sắm Tết',
    descVi: 'Nhu cầu tăng khoảng 30%, khách nhạy ưu đãi hơn.',
    lessonVi: 'Khách đằng nào cũng mua nhiều hơn: voucher cho khách quen càng trợ giá nhiều.',
    baseMult: 1.3,
    voucherSensMult: 1.2,
  }),
  ev({
    id: 'mega_sale',
    titleVi: 'Mega Sale 11.11 trên các sàn',
    descVi: 'Hộp thư khách ngập tin khuyến mãi, mỗi tin được chú ý ít hơn 20%; khách rất nhạy voucher.',
    lessonVi: 'Khi ai cũng gửi, tin thứ năm trong ngày gần như vô hình. Ưu đãi riêng cho nhóm dễ bị đối thủ lôi kéo đáng giá hơn.',
    baseMult: 1.1,
    voucherSensMult: 1.4,
    engagementMult: 0.8,
  }),
  ev({
    id: 'zns_price',
    titleVi: 'Giá ZNS và SMS tăng 40%',
    descVi: 'Nhà cung cấp tăng đơn giá tin ZNS và SMS brandname khoảng 40% từ tháng này.',
    lessonVi: 'Kênh đắt hơn thì hiệu quả biên mỗi tin phải cao hơn. Dời nhóm biên mỏng sang email hoặc push.',
    costMult: { zns: 1.4, sms: 1.4 },
  }),
  ev({
    id: 'competitor',
    titleVi: 'Đối thủ tung chương trình thành viên',
    descVi: 'Đối thủ ra hạng thành viên và hoàn tiền: khách Loyal và At Risk tự quay lại ít hơn 20%.',
    lessonVi: 'Áp lực cạnh tranh làm giá trị của giữ chân tăng: chủ động chăm nhóm Loyal trước khi họ trượt xuống At Risk.',
    churnPressure: 0.8,
  }),
  ev({
    id: 'spam_crackdown',
    titleVi: 'Siết tin rác, khiếu nại tăng',
    descVi: 'Đợt kiểm tra tin nhắn quảng cáo không đồng ý trước theo quy định chống tin rác: tỷ lệ chặn, hủy đăng ký gấp đôi.',
    lessonVi: 'Tần suất và sự đồng ý của khách là tài sản: mất quyền liên hệ là mất cả kênh cho những tháng sau.',
    optOutMult: 2,
  }),
  ev({
    id: 'email_deliverability',
    titleVi: 'Gmail siết xác thực người gửi',
    descVi: 'Domain chưa cấu hình đủ SPF, DKIM, DMARC: 30% email vào thư rác.',
    lessonVi: 'Chất lượng danh sách và xác thực domain quyết định email có tới được hộp thư hay không.',
    reachMult: { email: 0.7 },
  }),
  ev({
    id: 'low_season',
    titleVi: 'Mùa thấp điểm',
    descVi: 'Nhu cầu chung giảm 15%.',
    lessonVi: 'Mùa thấp điểm là lúc nuôi quan hệ (nội dung, chăm sóc) hơn là đốt voucher.',
    baseMult: 0.85,
  }),
];

export const EVENT_MAP = Object.fromEntries(EVENTS.map((e) => [e.id, e])) as Record<string, MonthEvent>;

/** Message-variant ideas tested in the campaign's A/B months. */
export const AB_VARIANTS: { id: string; titleVi: string; detailVi: string }[] = [
  { id: 'personal', titleVi: 'Cá nhân hóa tên và sản phẩm đã mua', detailVi: 'Tiêu đề chứa tên khách và gợi ý mua lại đúng sản phẩm lần trước.' },
  { id: 'cta', titleVi: 'Nút "Mua lại 1 chạm"', detailVi: 'Thay nút "Xem ưu đãi" bằng nút đặt lại đơn cũ ngay trong tin.' },
  { id: 'time', titleVi: 'Gửi lúc 20h thay vì 10h sáng', detailVi: 'Dời giờ gửi sang buổi tối, lúc khách rảnh lướt điện thoại.' },
  { id: 'freeship', titleVi: 'Freeship thay cho giảm %', detailVi: 'Cùng chi phí, đổi mã giảm 10% thành mã miễn phí giao hàng.' },
  { id: 'urgency', titleVi: 'Đếm ngược "còn 24 giờ"', detailVi: 'Thêm thời hạn gấp vào tiêu đề để tạo cảm giác khan hiếm.' },
];

/** Hidden true relative effects of a variant on response (some ideas hurt, some do nothing). */
export const AB_TRUE_LIFTS = [-0.12, 0, 0.06, 0.15, 0.25];

export const CRM_SOURCES: { label: string; url: string; noteVi: string }[] = [
  {
    label: 'Nhanh.vn: Các loại tin của Zalo OA và bảng giá ZNS',
    url: 'https://pos.manual.nhanh.vn/pos/cai-dat/gui-zalo-zns/cac-loai-tin-cua-oa',
    noteVi: 'ZNS 250đ/tin thường (360đ tin OTP), nút CTA 100–700đ, áp dụng từ 24/03/2025.',
  },
  {
    label: 'Omnisend: Email marketing benchmarks 2026 (dữ liệu 2025)',
    url: 'https://www.omnisend.com/blog/email-marketing-benchmarks/',
    noteVi: 'Email chiến dịch: mở 30%, chuyển đổi 0,08%, hủy đăng ký 0,2%. Email tự động: chuyển đổi 1,49%, cao gần 19 lần.',
  },
  {
    label: 'Advertising Vietnam: Định hướng giải pháp doanh nghiệp trên Zalo 2026',
    url: 'https://advertisingvietnam.com/article/cong-bo-nhung-dinh-huong-dang-chu-y-ve-giai-phap-cho-doanh-nghiep-tren-zalo-trong-2026-p27988',
    noteVi: 'Zalo 79 triệu người dùng; tin mẫu ZBS gộp gửi theo UID và số điện thoại; hộp Business Box cho tin sau bán.',
  },
  {
    label: 'Nghị định 91/2020/NĐ-CP về chống tin nhắn rác, thư điện tử rác',
    url: 'https://vcci.com.vn/legal-document/nghi-dinh-912020nd-cp-ve-chong-tin-nhan-rac-thu-dien-tu-rac-cuoc-goi-rac',
    noteVi: 'Tin quảng cáo cần người nhận đồng ý trước, có cách từ chối nhận và giới hạn tần suất, khung giờ gửi. Bộ Công an đang lấy ý kiến dự thảo nghị định thay thế (9/2026).',
  },
];
