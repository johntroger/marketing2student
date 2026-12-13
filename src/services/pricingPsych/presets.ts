// ============================================================================
// Psychological pricing lab: industry presets.
// Each industry sells a 3-tier line (good / better / best) and may add a decoy
// tier and a high-priced anchor item. Price points follow 2026 Vietnamese
// retail levels (sources below); segment sizes, sensitivities, behavioural
// coefficients and costs are teaching assumptions, not company data.
// Prices include VAT. Volumes are units per month, money in VND or million VND (Tr).
// ============================================================================

export type IndustryId = 'coffee' | 'edtech' | 'telco' | 'gym';

export interface Tier {
  titleVi: string;
  detailVi: string;
  /** Perceived quality / benefit, 0..10. */
  q: number;
  /** Variable cost per unit (VND, excl. VAT). */
  cost: number;
  minPrice: number;
  maxPrice: number;
}

export interface Segment {
  id: string;
  titleVi: string;
  profileVi: string;
  /** Customers (or purchase occasions) per month in the trade area. */
  size: number;
  /** Base appeal of the category vs not buying. */
  alpha: number;
  /** Utility per quality point. */
  w: number;
  /** Economic price sensitivity: −β·ln(P / R). */
  beta: number;
  /** Reference-dependent weight: −η·L(ln(P / reference)). */
  eta: number;
  /** Loss aversion: price above the reference hurts λ times more than a gain helps. */
  lambda: number;
  /** Price the segment usually pays in the category (VND). */
  refPrice: number;
  /** Quality the segment usually gets at refPrice (for the fair-price survey). */
  refQ: number;
  /** Perceived price cut from a left-digit (charm) ending, e.g. 0.03 = 3%. */
  theta: number;
  /** Quality penalty of a charm ending on premium tiers (q ≥ 7). */
  kappa: number;
  /** Attraction (decoy) effect strength. */
  delta: number;
  /** Compromise effect strength (middle options). */
  mu: number;
  /** Anchor effect: reference rises by ρ·ln(anchor / top tier). */
  rho: number;
  color: string;
}

export interface Rival {
  titleVi: string;
  detailVi: string;
  q: number;
  price: number;
  /** Extra appeal from distribution / brand awareness. */
  alphaAdj: number;
}

export interface IndustryModel {
  id: IndustryId;
  titleVi: string;
  brandVi: string;
  unitVi: string;
  storyVi: string;
  insightVi: string;
  tiers: [Tier, Tier, Tier];
  /** Decoy name when it targets tier 1 (middle) or tier 2 (top). */
  decoyVi: [string, string];
  anchor: { titleVi: string; detailVi: string; q: number; cost: number; minPrice: number; maxPrice: number };
  segments: Segment[];
  rival: Rival;
  fixedCostM: number;
  priceStep: number;
  legacy: { prices: [number, number, number]; promoPct: number };
  vat: number;
}

const COLORS = ['#0ea5e9', '#6366f1', '#f59e0b'];

const INDUSTRY_LIST: IndustryModel[] = [
  {
    id: 'coffee',
    titleVi: 'Chuỗi cà phê mang đi',
    brandVi: 'Mộc Café',
    unitVi: 'ly',
    storyVi:
      'Mộc Café có 30 cửa hàng, bán ly cà phê muối theo 3 size. Giá đặt theo kiểu giá vốn × 3 rồi làm tròn, và app giảm 20% gần như mỗi ngày nên khách đã quen trả giá giảm. Biên lợi nhuận mỏng dần khi chuỗi trung cao cấp mở rộng.',
    insightVi: 'Ly cà phê chuỗi 2026 phổ biến ở mức 35.000–75.000đ; khách so size theo giá chênh, không theo ml.',
    tiers: [
      { titleVi: 'Size Nhỏ', detailVi: '360 ml, 1 shot', q: 4, cost: 12000, minPrice: 25000, maxPrice: 60000 },
      { titleVi: 'Size Vừa', detailVi: '480 ml, 2 shot', q: 6, cost: 15000, minPrice: 30000, maxPrice: 75000 },
      { titleVi: 'Size Lớn', detailVi: '600 ml, 2 shot + kem muối', q: 8, cost: 18500, minPrice: 35000, maxPrice: 90000 },
    ],
    decoyVi: ['Nhỏ thêm kem (420 ml)', 'Vừa thêm shot (540 ml)'],
    anchor: { titleVi: 'Reserve cold brew ủ 24 giờ', detailVi: 'Hạt specialty, ly sứ, số lượng giới hạn', q: 10, cost: 34000, minPrice: 60000, maxPrice: 180000 },
    segments: [
      { id: 'student', titleVi: 'Sinh viên', profileVi: 'Mua gần trường, so giá từng nghìn, hay dùng mã giảm giá', size: 90000, alpha: 0.2, w: 0.2, beta: 2.4, eta: 1.3, lambda: 2.4, refPrice: 36000, refQ: 4.5, theta: 0.035, kappa: 0, delta: 0.45, mu: 0.3, rho: 0.06, color: COLORS[0] },
      { id: 'office', titleVi: 'Dân văn phòng', profileVi: 'Mua buổi sáng và đầu giờ chiều, cần nhanh và ổn định', size: 70000, alpha: 0.35, w: 0.3, beta: 1.7, eta: 1.1, lambda: 2.1, refPrice: 48000, refQ: 6, theta: 0.025, kappa: 0.05, delta: 0.55, mu: 0.35, rho: 0.09, color: COLORS[1] },
      { id: 'premium', titleVi: 'Khách trải nghiệm', profileVi: 'Ngồi lại làm việc, gặp khách, sẵn sàng trả cho ly ngon', size: 30000, alpha: 0.4, w: 0.45, beta: 1.0, eta: 0.8, lambda: 1.7, refPrice: 62000, refQ: 7.5, theta: 0.01, kappa: 0.35, delta: 0.4, mu: 0.2, rho: 0.12, color: COLORS[2] },
    ],
    rival: { titleVi: 'Phố Brew', detailVi: 'Chuỗi lớn, size vừa 49.000đ, phủ dày', q: 6, price: 49000, alphaAdj: 1.3 },
    fixedCostM: 1500,
    priceStep: 1000,
    legacy: { prices: [36000, 45000, 56000], promoPct: 20 },
    vat: 0.08,
  },
  {
    id: 'edtech',
    titleVi: 'App học tiếng Anh (gói thuê bao)',
    brandVi: 'LinguaUp',
    unitVi: 'tài khoản trả phí',
    storyVi:
      'LinguaUp bán 3 gói thuê bao tháng. Đội ngũ đặt giá tròn 100k/200k/400k và chạy mã giảm 30% liên tục để kéo người dùng nâng cấp. Tỷ lệ trả phí tăng nhưng doanh thu mỗi người thấp, gói Pro gần như không ai mua.',
    insightVi: 'App học ngoại ngữ 2026 thường bán 3 gói; AI chấm phát âm, chấm bài viết là lý do chính để khách trả thêm.',
    tiers: [
      { titleVi: 'Basic', detailVi: 'Bài học + luyện từ vựng', q: 4, cost: 9000, minPrice: 49000, maxPrice: 199000 },
      { titleVi: 'Plus', detailVi: '+ AI chấm phát âm, không giới hạn', q: 6.5, cost: 22000, minPrice: 89000, maxPrice: 349000 },
      { titleVi: 'Pro', detailVi: '+ AI chấm Writing/Speaking IELTS, 2 buổi gia sư', q: 8.5, cost: 85000, minPrice: 199000, maxPrice: 699000 },
    ],
    decoyVi: ['Basic+ (thêm 30 lượt chấm)', 'Plus+ (thêm 1 buổi gia sư)'],
    anchor: { titleVi: 'Elite 1 kèm 1', detailVi: 'Gia sư bản ngữ mỗi tuần, cam kết đầu ra', q: 10, cost: 420000, minPrice: 590000, maxPrice: 1990000 },
    segments: [
      { id: 'student', titleVi: 'Học sinh, sinh viên', profileVi: 'Học để qua môn, phụ huynh hoặc tự trả, rất nhạy giá', size: 42000, alpha: -0.6, w: 0.2, beta: 2.3, eta: 1.2, lambda: 2.3, refPrice: 95000, refQ: 4.5, theta: 0.035, kappa: 0, delta: 0.45, mu: 0.3, rho: 0.06, color: COLORS[0] },
      { id: 'worker', titleVi: 'Người đi làm', profileVi: 'Cần giao tiếp cho công việc, học lúc rảnh trên điện thoại', size: 26000, alpha: -0.5, w: 0.32, beta: 1.6, eta: 1.0, lambda: 2.0, refPrice: 180000, refQ: 6.5, theta: 0.025, kappa: 0.05, delta: 0.55, mu: 0.35, rho: 0.09, color: COLORS[1] },
      { id: 'ielts', titleVi: 'Luyện thi IELTS', profileVi: 'Có hạn thi, cần chấm bài chi tiết, so với giá trung tâm', size: 9000, alpha: -0.3, w: 0.45, beta: 1.0, eta: 0.8, lambda: 1.6, refPrice: 380000, refQ: 8, theta: 0.01, kappa: 0.3, delta: 0.45, mu: 0.2, rho: 0.12, color: COLORS[2] },
    ],
    rival: { titleVi: 'SpeakPro', detailVi: 'App đối thủ, gói chính 179.000đ/tháng', q: 6.5, price: 179000, alphaAdj: 1.2 },
    fixedCostM: 1100,
    priceStep: 1000,
    legacy: { prices: [100000, 200000, 400000], promoPct: 30 },
    vat: 0.08,
  },
  {
    id: 'telco',
    titleVi: 'Gói data 5G nhà mạng',
    brandVi: 'VNet 5G',
    unitVi: 'thuê bao',
    storyVi:
      'VNet là nhà mạng nhỏ trong một vùng thị trường. Ba gói tháng (2, 6 và 10 GB/ngày) đặt giá bám theo nhà mạng lớn, kèm khuyến mãi nạp thẻ 20% thường xuyên. Phần lớn khách dồn vào gói rẻ nhất nên doanh thu trên thuê bao (ARPU) thấp.',
    insightVi: 'Bảng giá 5G 2026 phổ biến: 100.000đ (2 GB/ngày), 160.000đ (6 GB/ngày), 280.000đ (10 GB/ngày), gói cao nhất 480.000đ.',
    tiers: [
      { titleVi: 'Data 2GB', detailVi: '2 GB/ngày tốc độ cao', q: 4, cost: 30000, minPrice: 59000, maxPrice: 199000 },
      { titleVi: 'Data 6GB', detailVi: '6 GB/ngày + TV360', q: 6.5, cost: 48000, minPrice: 99000, maxPrice: 299000 },
      { titleVi: 'Data 10GB + gọi', detailVi: '10 GB/ngày + 200 phút gọi ngoại mạng', q: 8.5, cost: 82000, minPrice: 159000, maxPrice: 449000 },
    ],
    decoyVi: ['Data 4GB', 'Data 8GB + gọi 100 phút'],
    anchor: { titleVi: 'Max 20GB + giải trí', detailVi: '20 GB/ngày, gọi không giới hạn, gói giải trí', q: 10, cost: 150000, minPrice: 299000, maxPrice: 899000 },
    segments: [
      { id: 'saver', titleVi: 'Người dùng tiết kiệm', profileVi: 'Lướt mạng xã hội, nhắn tin; chọn gói rẻ nhất đủ dùng', size: 380000, alpha: 0.3, w: 0.18, beta: 2.4, eta: 1.3, lambda: 2.4, refPrice: 100000, refQ: 4, theta: 0.035, kappa: 0, delta: 0.45, mu: 0.3, rho: 0.06, color: COLORS[0] },
      { id: 'video', titleVi: 'Xem video, chơi game', profileVi: 'Dùng TikTok, YouTube, game di động nhiều giờ mỗi ngày', size: 260000, alpha: 0.4, w: 0.3, beta: 1.7, eta: 1.1, lambda: 2.1, refPrice: 160000, refQ: 6.5, theta: 0.025, kappa: 0.05, delta: 0.55, mu: 0.35, rho: 0.09, color: COLORS[1] },
      { id: 'pro', titleVi: 'Làm việc di động', profileVi: 'Phát wifi cho laptop, họp online, cần gọi nhiều', size: 90000, alpha: 0.45, w: 0.42, beta: 1.0, eta: 0.8, lambda: 1.7, refPrice: 270000, refQ: 8.5, theta: 0.01, kappa: 0.3, delta: 0.45, mu: 0.2, rho: 0.12, color: COLORS[2] },
    ],
    rival: { titleVi: 'Nhà mạng lớn', detailVi: 'Gói 6 GB/ngày giá 160.000đ, phủ sóng rộng', q: 6.5, price: 160000, alphaAdj: 1.6 },
    fixedCostM: 9000,
    priceStep: 1000,
    legacy: { prices: [100000, 160000, 280000], promoPct: 20 },
    vat: 0.08,
  },
  {
    id: 'gym',
    titleVi: 'Phòng tập gym (thẻ hội viên)',
    brandVi: 'FitHub',
    unitVi: 'hội viên',
    storyVi:
      'FitHub có 6 câu lạc bộ, bán thẻ tháng 3 hạng. Giá tròn 500k/800k/1,5 triệu, quanh năm treo băng rôn giảm 25%. Khách mới đến vì khuyến mãi nhưng hết đợt thì không gia hạn, còn hạng Premium bị chê đắt.',
    insightVi: 'Thẻ gym tháng 2026 phổ biến 400.000–1.500.000đ tùy tiện ích; lớp nhóm và PT là phần khách sẵn sàng trả thêm.',
    tiers: [
      { titleVi: 'Basic', detailVi: 'Khu máy tập, giờ thấp điểm và cao điểm', q: 4, cost: 110000, minPrice: 290000, maxPrice: 990000 },
      { titleVi: 'Standard', detailVi: '+ lớp nhóm yoga, GX không giới hạn', q: 6.5, cost: 190000, minPrice: 490000, maxPrice: 1490000 },
      { titleVi: 'Premium', detailVi: '+ 4 buổi PT, xông hơi, khăn và nước', q: 8.5, cost: 620000, minPrice: 990000, maxPrice: 2990000 },
    ],
    decoyVi: ['Basic+ (thêm 2 lớp/tháng)', 'Standard+ (thêm 2 buổi PT)'],
    anchor: { titleVi: 'Signature 1 kèm 1', detailVi: '12 buổi PT, thực đơn dinh dưỡng, đo InBody hằng tuần', q: 10, cost: 2100000, minPrice: 2490000, maxPrice: 6990000 },
    segments: [
      { id: 'student', titleVi: 'Sinh viên, người mới tập', profileVi: 'Tập máy là chính, so giá với phòng tập bình dân', size: 9000, alpha: -0.4, w: 0.2, beta: 2.4, eta: 1.3, lambda: 2.4, refPrice: 420000, refQ: 4, theta: 0.035, kappa: 0, delta: 0.45, mu: 0.3, rho: 0.06, color: COLORS[0] },
      { id: 'office', titleVi: 'Dân văn phòng', profileVi: 'Thích lớp nhóm sau giờ làm, quan tâm tiện nghi', size: 6500, alpha: -0.3, w: 0.32, beta: 1.6, eta: 1.0, lambda: 2.0, refPrice: 780000, refQ: 6.5, theta: 0.025, kappa: 0.05, delta: 0.55, mu: 0.35, rho: 0.09, color: COLORS[1] },
      { id: 'premium', titleVi: 'Khách cao cấp', profileVi: 'Cần PT và dịch vụ riêng, ít để ý giá', size: 2200, alpha: -0.1, w: 0.45, beta: 1.0, eta: 0.8, lambda: 1.6, refPrice: 1500000, refQ: 8.5, theta: 0.01, kappa: 0.35, delta: 0.4, mu: 0.2, rho: 0.12, color: COLORS[2] },
    ],
    rival: { titleVi: 'GymX', detailVi: 'Chuỗi gym lớn, thẻ tháng tiêu chuẩn 690.000đ', q: 6, price: 690000, alphaAdj: 1.3 },
    fixedCostM: 2600,
    priceStep: 10000,
    legacy: { prices: [500000, 800000, 1500000], promoPct: 25 },
    vat: 0.08,
  },
];

export const INDUSTRIES = INDUSTRY_LIST;
export const INDUSTRY_MAP = Object.fromEntries(INDUSTRY_LIST.map((i) => [i.id, i])) as Record<IndustryId, IndustryModel>;

// ----------------------------------------------------------------------------
// Market events for the multi-month campaign
// ----------------------------------------------------------------------------

export interface MarketEvent {
  id: string;
  titleVi: string;
  descVi: string;
  lessonVi: string;
  persistent: boolean;
  demandMult?: number;
  betaMult?: number;
  costMult?: number;
  vat?: number;
  /** Rival list price change applied once when the event starts. */
  rivalCut?: number;
  /** Rival runs a temporary discount this month only. */
  rivalPromo?: number;
}

export const EVENTS: MarketEvent[] = [
  { id: 'normal', titleVi: 'Tháng bình thường', descVi: 'Không có biến động lớn.', lessonVi: 'Tháng tốt để chỉnh cơ cấu giá: khách ít bị phân tâm bởi khuyến mãi.', persistent: false },
  {
    id: 'peak',
    titleVi: 'Mùa cao điểm',
    descVi: 'Tết, mùa thi hoặc mùa hè: nhu cầu cả ngành tăng 25%, khách bớt nhạy giá 10%.',
    lessonVi: 'Cầu cao là lúc nên giữ giá, không phải lúc giảm giá: khách đằng nào cũng mua.',
    persistent: false,
    demandMult: 1.25,
    betaMult: 0.9,
  },
  {
    id: 'megasale',
    titleVi: 'Mega sale 12.12',
    descVi: 'Mùa săn sale: khách nhạy giá hơn 20%, đối thủ giảm 15% trong tháng, nhu cầu tăng 10%.',
    lessonVi: 'Khuyến mãi theo đợt ngắn, có lý do rõ ràng ít làm hỏng giá tham chiếu hơn giảm giá triền miên.',
    persistent: false,
    demandMult: 1.1,
    betaMult: 1.2,
    rivalPromo: 0.15,
  },
  {
    id: 'cost',
    titleVi: 'Chi phí đầu vào tăng 12%',
    descVi: 'Nguyên liệu, nhân công hoặc chi phí hạ tầng tăng 12% và giữ nguyên tới cuối chiến dịch.',
    lessonVi: 'Tăng giá vượt giá tham chiếu bị khách cảm nhận như một khoản mất (λ > 1): tăng từng bước nhỏ, tăng ở gói ít nhạy giá trước.',
    persistent: true,
    costMult: 1.12,
  },
  {
    id: 'rivalcut',
    titleVi: 'Đối thủ giảm giá 10%',
    descVi: 'Đối thủ hạ giá niêm yết 10% để giành khách và giữ mức đó.',
    lessonVi: 'Đáp trả bằng giảm giá dễ dẫn tới chiến tranh giá. Cân nhắc giữ giá và làm rõ giá trị, hoặc chỉ đáp trả ở gói phổ thông.',
    persistent: true,
    rivalCut: 0.9,
  },
  {
    id: 'vat',
    titleVi: 'Thuế GTGT trở lại 10%',
    descVi: 'Giả định chính sách giảm thuế GTGT xuống 8% hết hiệu lực: giá đã gồm thuế không đổi thì doanh thu thuần giảm khoảng 1,8%.',
    lessonVi: 'Thuế tăng nhưng khách nhìn giá cuối cùng: chuyển hết thuế vào giá là tăng giá trong mắt khách.',
    persistent: true,
    vat: 0.1,
  },
  {
    id: 'slump',
    titleVi: 'Sức mua yếu',
    descVi: 'Thu nhập chững lại: nhu cầu giảm 15%, khách nhạy giá hơn 10%.',
    lessonVi: 'Khi sức mua yếu, gói phổ thông và giá lẻ đúng chỗ giữ khách tốt hơn giảm giá đồng loạt.',
    persistent: false,
    demandMult: 0.85,
    betaMult: 1.1,
  },
];

export const EVENT_MAP = Object.fromEntries(EVENTS.map((e) => [e.id, e])) as Record<string, MarketEvent>;

export const PRICING_SOURCES: { label: string; url: string; noteVi: string }[] = [
  {
    label: 'Huber, Payne & Puto (1982), Journal of Consumer Research 9(1)',
    url: 'https://doi.org/10.1086/208899',
    noteVi: 'Hiệu ứng chim mồi (asymmetric dominance): thêm phương án bị lấn át làm tăng tỷ lệ chọn phương án mục tiêu.',
  },
  {
    label: 'Simonson (1989), Journal of Consumer Research 16(2)',
    url: 'https://doi.org/10.1086/209205',
    noteVi: 'Hiệu ứng thỏa hiệp: khách ngại hai cực, chọn phương án ở giữa nhiều hơn.',
  },
  {
    label: 'Thomas & Morwitz (2005), Journal of Consumer Research 32(1)',
    url: 'https://doi.org/10.1086/429600',
    noteVi: 'Hiệu ứng chữ số bên trái: 2,99 được cảm nhận rẻ hơn 3,00 nhiều hơn mức chênh thật, chỉ khi chữ số đầu thay đổi.',
  },
  {
    label: 'Tversky & Kahneman (1991), Quarterly Journal of Economics 106(4)',
    url: 'https://doi.org/10.2307/2937956',
    noteVi: 'Lý thuyết triển vọng và ngại mất mát: mất được cảm nhận mạnh khoảng gấp đôi được (λ ≈ 2).',
  },
  {
    label: 'Kalyanaram & Winer (1995), Marketing Science 14(3)',
    url: 'https://doi.org/10.1287/mksc.14.3.G161',
    noteVi: 'Tổng quan thực nghiệm về giá tham chiếu: khách so giá với giá đã trả trước đó; khuyến mãi thường xuyên kéo giá tham chiếu xuống.',
  },
  {
    label: 'Van Westendorp (1976), ESOMAR Congress: Price Sensitivity Meter',
    url: 'https://en.wikipedia.org/wiki/Van_Westendorp%27s_Price_Sensitivity_Meter',
    noteVi: 'Bốn câu hỏi rẻ quá / rẻ / đắt / đắt quá và các giao điểm PMC, OPP, IPP, PME.',
  },
  {
    label: 'Luatvietnam: Điểm mới về xúc tiến thương mại tại Nghị định 239/2026/NĐ-CP',
    url: 'https://luatvietnam.vn/doanh-nghiep/diem-moi-ve-xuc-tien-thuong-mai-tai-nghi-dinh-239-2026-nd-cp-561-111132-article.html',
    noteVi: 'Nghị định 239/2026 (hiệu lực 26/6/2026) bãi bỏ mức giảm giá tối đa và giới hạn tổng thời gian khuyến mại giảm giá của Nghị định 81/2018. Giảm giá sâu, kéo dài giờ là quyết định kinh doanh, không còn bị luật chặn.',
  },
  {
    label: 'PwC Việt Nam: Gia hạn giảm 2% thuế GTGT đến hết năm 2026',
    url: 'https://www.pwc.com/vn/vn/publications/news-brief/250618-approval-for-extending-vat-cut.html',
    noteVi: 'Căn cứ cho mức thuế 8% trong lab và biến cố giả định thuế trở lại 10%.',
  },
  {
    label: 'ViettelStore: Gói cước 5G Viettel tháng (19/11/2026)',
    url: 'https://viettelstore.vn/tin-tuc/goi-cuoc-5g-viettel-thang-re-nhat',
    noteVi: 'Mốc giá ngành viễn thông: SD100 100.000đ (2 GB/ngày), 5G160 160.000đ (6 GB/ngày), 5G280B 280.000đ (10 GB/ngày), 5G480B 480.000đ.',
  },
  {
    label: 'Tuổi Trẻ: Starbucks chạm mốc 150 cửa hàng, chuỗi cà phê trung cao cấp nở rộ (01/01/2026)',
    url: 'https://tuoitre.vn/starbucks-cham-moc-150-cua-hang-thi-truong-ghi-nhan-chuoi-ca-phe-trung-cao-cap-no-ro-20260101192014398.htm',
    noteVi: 'Bối cảnh cạnh tranh của ngành chuỗi cà phê trong lab.',
  },
];
