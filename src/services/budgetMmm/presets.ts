// ============================================================================
// Lab #1 "Ngân sách Đa kênh (MMM)": industry presets, channel response
// parameters, synergy matrix and market events.
//
// All parameters are TEACHING ASSUMPTIONS calibrated against public Vietnam
// benchmarks (see BENCHMARK_SOURCES). They are not real company data.
// Revenue and spend are in million VND (Tr) per month.
// ============================================================================

export type ChannelId = 'sem' | 'paid_social' | 'seo' | 'kol' | 'marketplace' | 'crm';

export const CHANNEL_IDS: ChannelId[] = ['sem', 'paid_social', 'seo', 'kol', 'marketplace', 'crm'];

export interface ChannelMeta {
  id: ChannelId;
  nameVi: string;
  shortVi: string;
  color: string;
  /** Paid media is affected by auction price (CPM) shocks; owned channels are not. */
  paidMedia: boolean;
  roleVi: string;
  descVi: string;
  benchmarkVi: string;
  /** Position propensity used by rule-based attribution: opener / assist / closer. */
  role: { first: number; mid: number; last: number };
  /** How often the channel is in a journey (reach proxy) for rule-based attribution. */
  touchWeight: number;
}

export const CHANNELS: ChannelMeta[] = [
  {
    id: 'sem',
    nameVi: 'Google Search (SEM)',
    shortVi: 'Search',
    color: '#0284c7',
    paidMedia: true,
    roleVi: 'Chốt đơn (bắt nhu cầu có sẵn)',
    descVi:
      'Đón người đã có nhu cầu. Hiệu quả trung bình cao nhưng lượng tìm kiếm có hạn: chi thêm chủ yếu là trả giá cao hơn cho cùng một người.',
    benchmarkVi: 'CPC tìm kiếm phổ biến vài nghìn đến vài chục nghìn đồng tùy ngành (ước tính giảng dạy).',
    role: { first: 0.6, mid: 1.0, last: 1.7 },
    touchWeight: 0.8,
  },
  {
    id: 'paid_social',
    nameVi: 'Meta & TikTok Ads',
    shortVi: 'Paid Social',
    color: '#8b5cf6',
    paidMedia: true,
    roleVi: 'Tạo nhu cầu & mở rộng tệp',
    descVi:
      'Quy mô lớn nhất nhưng cần đủ tần suất mới bắt đầu hiệu quả (đường cong chữ S), quá ngưỡng thì mỏi quảng cáo. Kéo theo tìm kiếm thương hiệu và mua trên sàn.',
    benchmarkVi: 'Facebook Ads VN: CPM khoảng 20.000–100.000đ, CPC khoảng 1.000–5.000đ (Adsplus, 07/2026).',
    role: { first: 1.5, mid: 1.2, last: 0.7 },
    touchWeight: 1.4,
  },
  {
    id: 'seo',
    nameVi: 'SEO & Content Hub',
    shortVi: 'SEO/Content',
    color: '#059669',
    paidMedia: false,
    roleVi: 'Tài sản dài hạn',
    descVi:
      'Chi phí nội dung trả trước, kết quả đến chậm nhưng cộng dồn qua nhiều tháng (adstock λ cao). Tháng đầu gần như lỗ, càng về sau càng lãi.',
    benchmarkVi: 'Hiệu ứng thường thấy sau 3–6 tháng; tác động tồn đọng lâu nhất trong 6 kênh.',
    role: { first: 1.4, mid: 1.1, last: 0.8 },
    touchWeight: 1.0,
  },
  {
    id: 'kol',
    nameVi: 'KOL / KOC & Affiliate',
    shortVi: 'KOL/KOC',
    color: '#f59e0b',
    paidMedia: true,
    roleVi: 'Niềm tin xã hội',
    descVi:
      'Cần đủ số lượng creator mới tạo hiệu ứng lan truyền (ngưỡng kích hoạt cao), có thêm hoa hồng affiliate trên doanh thu. Đẩy mạnh doanh số trên sàn.',
    benchmarkVi: 'Hoa hồng affiliate KOC phổ biến 10–20% doanh thu (giả định giảng dạy, chưa kiểm chứng theo ngành).',
    role: { first: 1.6, mid: 1.0, last: 0.6 },
    touchWeight: 1.0,
  },
  {
    id: 'marketplace',
    nameVi: 'Quảng cáo Sàn TMĐT (Shopee/TikTok Shop)',
    shortVi: 'Sàn TMĐT',
    color: '#ec4899',
    paidMedia: true,
    roleVi: 'Chốt đơn nội sàn',
    descVi:
      'Chuyển đổi nhanh ngay trong sàn nhưng phí sàn ăn mất 20–29% doanh thu. ROAS đẹp chưa chắc có lãi.',
    benchmarkVi:
      'TikTok Shop 2026: hoa hồng 14–19,8% + phí giao dịch 6% + 3.000đ/đơn (Lao Động, 08/2026). Shopee: ngành mỹ phẩm, thời trang ~16,5–17%, Voucher Xtra 4–5,5% (BigSeller, 05/2026).',
    role: { first: 0.5, mid: 0.9, last: 1.8 },
    touchWeight: 0.9,
  },
  {
    id: 'crm',
    nameVi: 'CRM: Email, Zalo OA/ZNS',
    shortVi: 'CRM',
    color: '#0d9488',
    paidMedia: false,
    roleVi: 'Giữ chân & mua lại',
    descVi:
      'Rẻ, hiệu quả rất cao trên tệp khách cũ nhưng bão hòa sớm vì quy mô danh sách có hạn. Gửi quá nhiều chủ yếu "nhận vơ" khách đằng nào cũng mua.',
    benchmarkVi: 'Chi phí chủ yếu là phí tin ZNS/email và nhân sự vận hành; trần quy mô = độ lớn tệp khách.',
    role: { first: 0.3, mid: 0.9, last: 1.6 },
    touchWeight: 0.6,
  },
];

export const CHANNEL_MAP: Record<ChannelId, ChannelMeta> = Object.fromEntries(
  CHANNELS.map((c) => [c.id, c]),
) as Record<ChannelId, ChannelMeta>;

export interface ChannelParams {
  /** Max monthly incremental revenue (Tr) at SME scale, before price/event effects. */
  beta: number;
  /** Half-saturation: adstocked monthly spend (Tr) where the channel reaches 50% of beta. */
  K: number;
  /** Hill shape: > 1 gives an S-curve with an activation threshold. */
  S: number;
  /** Monthly geometric adstock decay. */
  lambda: number;
  /** Platform / affiliate fee as % of revenue landing on this channel. */
  feePct: number;
  /** Model uncertainty (relative standard deviation) of the response. */
  uncertainty: number;
  /** Share of baseline (organic) buyers the platform also claims when fully active. */
  claimRate: number;
}

export type IndustryId = 'd2c_beauty' | 'edtech' | 'saas_b2b' | 'fb_retail' | 'fintech_re';

export interface IndustryModel {
  id: IndustryId;
  titleVi: string;
  descVi: string;
  insightVi: string;
  unitVi: string;
  aovVnd: number;
  cogsPct: number;
  /** Organic monthly revenue (Tr) at SME scale with no marketing and no voucher. */
  baseRevenueM: number;
  /** Average fee on baseline sales (part of baseline sells on marketplaces). */
  baseFeePct: number;
  /** Price elasticity of new (marketing-driven) demand. Baseline buyers use 40% of it. */
  elasticity: number;
  /** Monthly repeat probability, used for LTV over 12 months. */
  repeatPct: number;
  defaultBudgetM: number;
  defaultVoucherPct: number;
  defaultWeights: Record<ChannelId, number>;
  channels: Record<ChannelId, ChannelParams | null>;
  labelOverrides?: Partial<Record<ChannelId, string>>;
}

const CH = (
  beta: number,
  K: number,
  S: number,
  lambda: number,
  feePct: number,
  uncertainty: number,
  claimRate: number,
): ChannelParams => ({ beta, K, S, lambda, feePct, uncertainty, claimRate });

export const INDUSTRIES: IndustryModel[] = [
  {
    id: 'd2c_beauty',
    titleVi: 'Mỹ phẩm D2C',
    descVi: 'Thương hiệu mỹ phẩm bán qua website, sàn TMĐT và KOC. Biên gộp tốt, khách mua lại theo chu kỳ.',
    insightVi:
      'Sàn và KOC kéo doanh thu mạnh nhưng phí sàn + hoa hồng affiliate có thể ăn gần 1/3 doanh thu. Paid Social tạo nhu cầu cho cả Search và Sàn.',
    unitVi: 'đơn hàng',
    aovVnd: 380_000,
    cogsPct: 35,
    baseRevenueM: 450,
    baseFeePct: 9,
    elasticity: 1.5,
    repeatPct: 25,
    defaultBudgetM: 150,
    defaultVoucherPct: 10,
    defaultWeights: { sem: 15, paid_social: 30, seo: 8, kol: 20, marketplace: 20, crm: 7 },
    channels: {
      sem: CH(168, 27, 1.3, 0.15, 0, 0.15, 0.45),
      paid_social: CH(496, 63, 1.7, 0.35, 0, 0.25, 0.3),
      seo: CH(152, 24, 1.8, 0.85, 0, 0.35, 0.2),
      kol: CH(368, 49, 2.1, 0.5, 12, 0.4, 0.1),
      marketplace: CH(328, 43, 1.3, 0.1, 24, 0.2, 0.35),
      crm: CH(92, 8, 1.1, 0.4, 0, 0.15, 0.5),
    },
  },
  {
    id: 'edtech',
    titleVi: 'EdTech / Khóa học online',
    descVi: 'Khóa học giá trị trung bình, chu kỳ cân nhắc dài, bán qua landing page và tư vấn.',
    insightVi:
      'Search và SEO bắt người đang tìm khóa học; nội dung tích lũy lâu. Giảm giá sâu kích cầu nhưng học viên cũ ít mua lại.',
    unitVi: 'học viên',
    aovVnd: 2_400_000,
    cogsPct: 15,
    baseRevenueM: 300,
    baseFeePct: 2,
    elasticity: 0.9,
    repeatPct: 8,
    defaultBudgetM: 120,
    defaultVoucherPct: 10,
    defaultWeights: { sem: 28, paid_social: 32, seo: 18, kol: 10, marketplace: 2, crm: 10 },
    labelOverrides: { marketplace: 'Sàn khóa học / Affiliate' },
    channels: {
      sem: CH(221, 32, 1.3, 0.2, 0, 0.15, 0.45),
      paid_social: CH(400, 64, 1.6, 0.4, 0, 0.25, 0.3),
      seo: CH(196, 27, 1.8, 0.88, 0, 0.35, 0.2),
      kol: CH(136, 41, 2.0, 0.5, 15, 0.4, 0.1),
      marketplace: CH(47, 19, 1.3, 0.1, 30, 0.2, 0.35),
      crm: CH(68, 8, 1.1, 0.45, 0, 0.15, 0.5),
    },
  },
  {
    id: 'saas_b2b',
    titleVi: 'SaaS B2B',
    descVi: 'Phần mềm thuê bao cho doanh nghiệp. Ít khách nhưng giá trị lớn, giữ chân cao.',
    insightVi:
      'Search và SEO là xương sống vì khách B2B chủ động tìm giải pháp. KOL và Sàn gần như vô dụng. LTV cao nên chấp nhận CAC cao.',
    unitVi: 'hợp đồng',
    aovVnd: 3_000_000,
    cogsPct: 20,
    baseRevenueM: 400,
    baseFeePct: 1,
    elasticity: 0.6,
    repeatPct: 90,
    defaultBudgetM: 100,
    defaultVoucherPct: 0,
    defaultWeights: { sem: 35, paid_social: 18, seo: 30, kol: 2, marketplace: 0, crm: 15 },
    channels: {
      sem: CH(240, 40, 1.25, 0.25, 0, 0.15, 0.45),
      paid_social: CH(165, 70, 1.8, 0.4, 0, 0.3, 0.3),
      seo: CH(220, 32, 1.9, 0.9, 0, 0.35, 0.2),
      kol: CH(45, 40, 2.0, 0.4, 10, 0.45, 0.1),
      marketplace: null,
      crm: CH(75, 10, 1.1, 0.5, 0, 0.15, 0.5),
    },
  },
  {
    id: 'fb_retail',
    titleVi: 'Chuỗi F&B',
    descVi: 'Chuỗi đồ uống/ăn nhanh nhiều cửa hàng, bán tại quầy và qua app giao đồ ăn.',
    insightVi:
      'Doanh thu nền tại cửa hàng rất lớn nên voucher toàn hệ thống dễ "trợ giá" cho khách đằng nào cũng mua. App giao đồ ăn thu phí 25–30%.',
    unitVi: 'đơn hàng',
    aovVnd: 160_000,
    cogsPct: 38,
    baseRevenueM: 900,
    baseFeePct: 6,
    elasticity: 1.6,
    repeatPct: 40,
    defaultBudgetM: 120,
    defaultVoucherPct: 10,
    defaultWeights: { sem: 6, paid_social: 32, seo: 5, kol: 22, marketplace: 23, crm: 12 },
    labelOverrides: { marketplace: 'App giao đồ ăn (Grab/ShopeeFood)' },
    channels: {
      sem: CH(75, 18, 1.3, 0.15, 0, 0.2, 0.45),
      paid_social: CH(560, 85, 1.6, 0.3, 0, 0.25, 0.3),
      seo: CH(70, 20, 1.7, 0.8, 0, 0.35, 0.2),
      kol: CH(400, 65, 2.1, 0.45, 5, 0.4, 0.1),
      marketplace: CH(380, 58, 1.3, 0.1, 27, 0.2, 0.35),
      crm: CH(140, 12, 1.1, 0.4, 0, 0.15, 0.5),
    },
  },
  {
    id: 'fintech_re',
    titleVi: 'Tài chính / BĐS (lead-gen)',
    descVi:
      'Sản phẩm giá trị cao, marketing tạo khách tiềm năng (lead) cho đội tư vấn. Doanh thu = hoa hồng trên hợp đồng chốt.',
    insightVi:
      'Search chiếm ưu thế vì nhu cầu chủ động. Paid Social tạo nhiều lead nhưng chất lượng thấp hơn. Khuyến mãi gần như không kích cầu.',
    unitVi: 'hợp đồng',
    aovVnd: 35_000_000,
    cogsPct: 30,
    baseRevenueM: 500,
    baseFeePct: 0,
    elasticity: 0.4,
    repeatPct: 3,
    defaultBudgetM: 150,
    defaultVoucherPct: 0,
    defaultWeights: { sem: 40, paid_social: 30, seo: 18, kol: 4, marketplace: 0, crm: 8 },
    channels: {
      sem: CH(350, 55, 1.3, 0.2, 0, 0.15, 0.45),
      paid_social: CH(400, 80, 1.7, 0.35, 0, 0.3, 0.3),
      seo: CH(190, 36, 1.9, 0.88, 0, 0.35, 0.2),
      kol: CH(75, 45, 2.0, 0.4, 0, 0.45, 0.1),
      marketplace: null,
      crm: CH(55, 9, 1.1, 0.4, 0, 0.15, 0.5),
    },
  },
];

export const INDUSTRY_MAP: Record<IndustryId, IndustryModel> = Object.fromEntries(
  INDUSTRIES.map((i) => [i.id, i]),
) as Record<IndustryId, IndustryModel>;

export type BrandScaleId = 'startup' | 'sme' | 'enterprise';

export interface BrandScale {
  id: BrandScaleId;
  titleVi: string;
  mult: number;
  maxBudgetM: number;
}

export const BRAND_SCALES: BrandScale[] = [
  { id: 'startup', titleVi: 'Startup (quy mô ×0,35)', mult: 0.35, maxBudgetM: 200 },
  { id: 'sme', titleVi: 'Doanh nghiệp vừa (×1)', mult: 1, maxBudgetM: 500 },
  { id: 'enterprise', titleVi: 'Thương hiệu lớn (×4)', mult: 4, maxBudgetM: 2000 },
];

/**
 * Cross-channel halo: SYNERGY[from][to] = extra % revenue that `to` gains when
 * `from` is fully saturated (scaled by from's saturation level h ∈ [0,1]).
 */
export const SYNERGY: Partial<Record<ChannelId, Partial<Record<ChannelId, number>>>> = {
  paid_social: { sem: 0.25, marketplace: 0.15, crm: 0.1 },
  kol: { marketplace: 0.3, paid_social: 0.1, sem: 0.1 },
  seo: { sem: 0.1, crm: 0.08 },
  sem: { crm: 0.05 },
};

export interface MarketEvent {
  id: string;
  titleVi: string;
  descVi: string;
  lessonVi: string;
  /** Multiplies baseline demand and every channel's beta. */
  demand: number;
  /** Auction price multiplier for paid media (1.5 = media 50% more expensive). */
  cpm: number;
  channel: Partial<Record<ChannelId, number>>;
  /** Extra fee percentage points on marketplace revenue. */
  feeAdd: number;
  /** Price sensitivity multiplier: shoppers hunt deals in sale seasons. */
  elasticityMult?: number;
}

export const MARKET_EVENTS: MarketEvent[] = [
  {
    id: 'normal',
    titleVi: 'Tháng bình thường',
    descVi: 'Giá thầu và sức mua ổn định.',
    lessonVi: 'Tháng nền để đo hiệu quả thật của từng kênh.',
    demand: 1,
    cpm: 1,
    channel: {},
    feeAdd: 0,
  },
  {
    id: 'double_day',
    titleVi: 'Sale ngày đôi (9.9 / 10.10 / 12.12)',
    descVi: 'Sức mua tăng 15%, giá thầu tăng 20%, sàn TMĐT hút traffic mạnh.',
    lessonVi: 'Sức mua tăng nhanh hơn giá thầu thì nên dồn thêm ngân sách.',
    demand: 1.15,
    cpm: 1.2,
    channel: { marketplace: 1.2, kol: 1.1 },
    feeAdd: 0,
    elasticityMult: 1.2,
  },
  {
    id: 'mega_1111',
    titleVi: 'Siêu sale 11.11',
    descVi: 'Sức mua +45%, giá thầu +60%, sàn +35%, phí sàn cộng thêm 1,5 điểm % cho gói khuyến mãi.',
    lessonVi:
      'Cầu tăng nhưng giá thầu tăng mạnh hơn. Ngành hưởng lợi từ sàn và khuyến mãi nên dồn tiền; ngành khác có thể chi ít lại và chờ tháng rẻ hơn.',
    demand: 1.45,
    cpm: 1.6,
    channel: { marketplace: 1.35, paid_social: 1.1 },
    feeAdd: 1.5,
    elasticityMult: 1.25,
  },
  {
    id: 'tet',
    titleVi: 'Mùa Tết',
    descVi: 'Sức mua quà tặng +35%, giá thầu +45%. Đối thủ đồng loạt tăng ngân sách.',
    lessonVi: 'Cao điểm cuối năm: giữ ngân sách dự phòng cho tháng này thay vì tiêu hết sớm.',
    demand: 1.35,
    cpm: 1.45,
    channel: { kol: 1.1, crm: 1.15 },
    feeAdd: 0,
    elasticityMult: 1.15,
  },
  {
    id: 'signal_loss',
    titleVi: 'Mất tín hiệu đo lường (iOS, cookie)',
    descVi: 'Paid Social giảm 25% hiệu quả vì nhắm mục tiêu kém chính xác. CRM và SEO lên ngôi.',
    lessonVi: 'Kênh sở hữu (owned) chống chịu tốt hơn kênh thuê (paid) khi nền tảng thay đổi.',
    demand: 1,
    cpm: 1.05,
    channel: { paid_social: 0.75, crm: 1.15, seo: 1.05 },
    feeAdd: 0,
  },
  {
    id: 'fee_hike',
    titleVi: 'Sàn tăng phí',
    descVi: 'Phí sàn tăng thêm 4 điểm % (tương tự đợt tăng phí giao dịch 2026). Doanh thu không đổi nhưng lãi mỏng đi.',
    lessonVi: 'Quyết định theo POAS (lợi nhuận/chi phí), không theo ROAS.',
    demand: 1,
    cpm: 1,
    channel: { marketplace: 0.95 },
    feeAdd: 4,
  },
  {
    id: 'kol_crisis',
    titleVi: 'Khủng hoảng niềm tin KOL',
    descVi: 'Một vụ KOL quảng cáo sai sự thật khiến khán giả nghi ngại: KOL/KOC giảm 45% hiệu quả.',
    lessonVi: 'Đa dạng kênh để giảm rủi ro tập trung.',
    demand: 1,
    cpm: 1,
    channel: { kol: 0.55, paid_social: 0.92, seo: 1.08 },
    feeAdd: 0,
  },
  {
    id: 'ai_creative',
    titleVi: 'AI tăng tốc sản xuất creative',
    descVi: 'Thử nhiều biến thể quảng cáo hơn với chi phí thấp: Paid Social +20%, Search +8%.',
    lessonVi: 'Hiệu quả creative làm cả đường cong dịch lên, không chỉ là chi thêm tiền.',
    demand: 1,
    cpm: 0.95,
    channel: { paid_social: 1.2, sem: 1.08 },
    feeAdd: 0,
  },
  {
    id: 'consumer_tight',
    titleVi: 'Người tiêu dùng thắt chặt chi tiêu',
    descVi: 'Sức mua giảm 15%, khách cân nhắc lâu hơn.',
    lessonVi: 'Khi cầu giảm, đường cong dịch xuống: điểm tối ưu nằm ở mức chi thấp hơn.',
    demand: 0.85,
    cpm: 0.95,
    channel: { kol: 0.9 },
    feeAdd: 0,
    elasticityMult: 1.2,
  },
  {
    id: 'competitor_war',
    titleVi: 'Đối thủ đốt tiền giành thị phần',
    descVi: 'Đối thủ lớn đẩy giá thầu lên 25% và chiếm từ khóa thương hiệu.',
    lessonVi: 'Không phải lúc nào cũng nên "đấu" giá: dời ngân sách sang kênh đối thủ không chạm tới.',
    demand: 0.97,
    cpm: 1.25,
    channel: { sem: 0.9 },
    feeAdd: 0,
  },
  {
    id: 'algo_update',
    titleVi: 'Google cập nhật thuật toán',
    descVi: 'Thứ hạng tự nhiên biến động: SEO giảm 30% trong tháng này.',
    lessonVi: 'Kênh tích lũy vẫn có rủi ro ngắn hạn; nhìn hiệu quả theo nhiều tháng.',
    demand: 1,
    cpm: 1,
    channel: { seo: 0.7 },
    feeAdd: 0,
  },
];

export const EVENT_MAP: Record<string, MarketEvent> = Object.fromEntries(
  MARKET_EVENTS.map((e) => [e.id, e]),
);

export const RANDOM_SHOCK_POOL = [
  'signal_loss',
  'fee_hike',
  'kol_crisis',
  'ai_creative',
  'consumer_tight',
  'competitor_war',
  'algo_update',
];

export const BENCHMARK_SOURCES: { label: string; url: string; noteVi: string }[] = [
  {
    label: 'BigSeller: Cập nhật phí Shopee 2026 (21/05/2026)',
    url: 'https://www.bigseller.com/blog/articleDetails/4575/phi-shopee-2026-thay-doi-nhu-the-nao.htm',
    noteVi: 'Phí cố định ngành mỹ phẩm, thời trang ~16,5–17%; Voucher Xtra 4–5,5%.',
  },
  {
    label: 'Báo Lao Động (qua Stockbiz): TikTok Shop tăng phí (04/08/2026)',
    url: 'https://stockbiz.vn/tin-tuc/tiktok-shop-tang-phi-tu-hom-nay-co-nganh-hang-chiu-phi-gan-20/41270060',
    noteVi: 'Hoa hồng 14–19,8%, phí giao dịch 6%, 3.000đ/đơn; tổng phí ~23–29% giá trị đơn.',
  },
  {
    label: 'Adsplus qua 24hmoney: Chi phí quảng cáo Facebook (07/2026)',
    url: 'https://24hmoney.vn/news/chi-phi-quang-cao-tren-facebook-cach-tinh-toi-uu-hieu-qua-c53a2802920.html',
    noteVi: 'CPM 20.000–100.000đ, CPC 1.000–5.000đ, CPA 20.000–200.000đ.',
  },
  {
    label: 'Google Meridian (MMM mã nguồn mở)',
    url: 'https://developers.google.com/meridian',
    noteVi: 'Khung lý thuyết: adstock hình học + đường cong Hill + ROI biên.',
  },
  {
    label: 'Meta Robyn (MMM mã nguồn mở)',
    url: 'https://facebookexperimental.github.io/Robyn/',
    noteVi: 'Phân rã doanh thu nền và doanh thu tăng thêm, tối ưu phân bổ ngân sách.',
  },
];
