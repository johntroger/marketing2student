/**
 * Teaching presets for the marketplace Mega Sale & livestream lab.
 * Platform fees follow public 2026 levels (sources in FEE_SOURCES); traffic, conversion and cost
 * figures are plausible Vietnam-market assumptions for classroom use, not data from a real shop.
 */

export type PlatformId = 'shopee' | 'tiktok';
export type CategoryId = 'beauty' | 'fashion' | 'appliance' | 'food';
export type LiveMode = 'none' | 'inhouse' | 'koc' | 'kol';
export type SourceId = 'organic' | 'ads' | 'affiliate' | 'live';

export interface PlatformSpec {
  id: PlatformId;
  titleVi: string;
  shortVi: string;
  insightVi: string;
  /** Payment / transaction processing fee, % of buyer-paid value. */
  transactionPct: number;
  /** Fixed fee per successful order, VND. */
  perOrderVnd: number;
  /** Service fee of the platform's voucher/freeship programme, % of order value. */
  xtraFeePct: number;
  /** Conversion lift from joining that programme. */
  xtraLift: number;
  /** Extra organic traffic from a Flash Sale slot (needs at least FLASH_SLOT_MIN_PCT off). */
  flashSlotLift: number;
  /** Conversion of in-platform ads traffic relative to organic. */
  adsCvrMult: number;
  /** Share of ads orders that would not have happened without the ad. */
  adsIncremental: number;
  /** Affiliate (KOC video) reach multiplier. */
  affiliateMult: number;
  /** Livestream reach multiplier. */
  liveMult: number;
}

export const FLASH_SLOT_MIN_PCT = 15;

export const PLATFORMS: Record<PlatformId, PlatformSpec> = {
  shopee: {
    id: 'shopee',
    titleVi: 'Shopee Mall',
    shortVi: 'Shopee',
    insightVi:
      'Khách vào sàn để tìm và so giá: tìm kiếm tự nhiên và quảng cáo tìm kiếm mạnh, khung Flash Sale kéo nhiều traffic. Livestream và affiliate yếu hơn TikTok.',
    transactionPct: 6,
    perOrderVnd: 0,
    xtraFeePct: 5,
    xtraLift: 0.18,
    flashSlotLift: 0.25,
    adsCvrMult: 0.85,
    adsIncremental: 0.65,
    affiliateMult: 0.55,
    liveMult: 0.6,
  },
  tiktok: {
    id: 'tiktok',
    titleVi: 'TikTok Shop',
    shortVi: 'TikTok',
    insightVi:
      'Mua theo nội dung: video KOC và livestream tạo phần lớn đơn, khách mua bốc đồng hơn nên tỷ lệ hoàn hủy cao hơn. Phí hoa hồng cao hơn Shopee và có thêm 3.000đ mỗi đơn.',
    transactionPct: 6,
    perOrderVnd: 3000,
    xtraFeePct: 4,
    xtraLift: 0.14,
    flashSlotLift: 0.12,
    adsCvrMult: 0.8,
    adsIncremental: 0.8,
    affiliateMult: 2.4,
    liveMult: 1.6,
  },
};

export interface CategorySpec {
  id: CategoryId;
  titleVi: string;
  productVi: string;
  insightVi: string;
  listPriceVnd: number;
  cogsVnd: number;
  /** Fixed/commission fee by platform, % of order value. */
  commissionPct: Record<PlatformId, number>;
  /** Organic product-page sessions in a normal 3-day window. */
  organicSessions: Record<PlatformId, number>;
  /** Conversion of organic sessions at the competitors' price, %. */
  cvrPct: Record<PlatformId, number>;
  unitsPerOrder: number;
  /** Price elasticity of conversion against the competitors' price. */
  elasticity: number;
  /** Returns + failed COD deliveries on ordinary orders, %. */
  baseReturnPct: number;
  /** In-platform ads: max sessions as a multiple of organic sessions, and spend (Tr) for half of it. */
  adsBetaMult: number;
  adsKM: number;
  liveAffinity: number;
  affiliateAffinity: number;
  defaultStock: number;
}

export const CATEGORIES: CategorySpec[] = [
  {
    id: 'beauty',
    titleVi: 'Mỹ phẩm, skincare',
    productVi: 'Serum vitamin C 30ml',
    insightVi:
      'Biên gộp cao (giá vốn 30%) nên chịu được giảm giá sâu, nhưng phí sàn ngành làm đẹp thuộc nhóm cao nhất. Livestream và KOC review rất hợp ngành này.',
    listPriceVnd: 350_000,
    cogsVnd: 105_000,
    commissionPct: { shopee: 17, tiktok: 18.8 },
    organicSessions: { shopee: 45_000, tiktok: 30_000 },
    cvrPct: { shopee: 2.6, tiktok: 1.8 },
    unitsPerOrder: 1.3,
    elasticity: 2.2,
    baseReturnPct: 5,
    adsBetaMult: 2.2,
    adsKM: 60,
    liveAffinity: 1.2,
    affiliateAffinity: 1.2,
    defaultStock: 5000,
  },
  {
    id: 'fashion',
    titleVi: 'Thời trang',
    productVi: 'Áo sơ mi linen',
    insightVi:
      'Tỷ lệ hoàn cao vì sai size, không giống ảnh (14%). Mỗi đơn hoàn mất phí ship hai chiều, nên đẩy đơn bốc đồng bằng livestream có thể lỗ dù GMV đẹp.',
    listPriceVnd: 320_000,
    cogsVnd: 125_000,
    commissionPct: { shopee: 16.5, tiktok: 17.8 },
    organicSessions: { shopee: 60_000, tiktok: 45_000 },
    cvrPct: { shopee: 1.8, tiktok: 1.4 },
    unitsPerOrder: 1.4,
    elasticity: 2.6,
    baseReturnPct: 14,
    adsBetaMult: 3,
    adsKM: 90,
    liveAffinity: 1.3,
    affiliateAffinity: 1.1,
    defaultStock: 4000,
  },
  {
    id: 'appliance',
    titleVi: 'Đồ gia dụng điện',
    productVi: 'Nồi chiên không dầu 6L',
    insightVi:
      'Giá vốn 64% nên biên rất mỏng: chỉ cần giảm thêm 10% là lỗ. Khách so giá kỹ (độ co giãn cao), ít hoàn hàng. Phí sàn ngành điện tử thấp hơn.',
    listPriceVnd: 1_290_000,
    cogsVnd: 820_000,
    commissionPct: { shopee: 11, tiktok: 12.5 },
    organicSessions: { shopee: 25_000, tiktok: 12_000 },
    cvrPct: { shopee: 1.5, tiktok: 1 },
    unitsPerOrder: 1.02,
    elasticity: 3,
    baseReturnPct: 4,
    adsBetaMult: 3.5,
    adsKM: 60,
    liveAffinity: 1,
    affiliateAffinity: 0.8,
    defaultStock: 600,
  },
  {
    id: 'food',
    titleVi: 'Thực phẩm, FMCG',
    productVi: 'Granola hạt 500g',
    insightVi:
      'Đơn nhỏ, khách mua nhiều gói mỗi đơn, gần như không hoàn. Phí cố định nhóm thực phẩm vừa được Shopee giảm 1 điểm % (5/2026) nhưng phí 3.000đ/đơn của TikTok ăn đáng kể vào đơn giá thấp.',
    listPriceVnd: 189_000,
    cogsVnd: 90_000,
    commissionPct: { shopee: 13.7, tiktok: 14 },
    organicSessions: { shopee: 35_000, tiktok: 28_000 },
    cvrPct: { shopee: 3.2, tiktok: 2.2 },
    unitsPerOrder: 1.8,
    elasticity: 1.8,
    baseReturnPct: 2.5,
    adsBetaMult: 3,
    adsKM: 60,
    liveAffinity: 1.1,
    affiliateAffinity: 1,
    defaultStock: 4500,
  },
];

export const CATEGORY_MAP: Record<CategoryId, CategorySpec> = Object.fromEntries(
  CATEGORIES.map((c) => [c.id, c]),
) as Record<CategoryId, CategorySpec>;

export interface LiveSpec {
  id: LiveMode;
  titleVi: string;
  descVi: string;
  /** Booking fee per wave, Tr. In-house uses setup + hourly cost instead. */
  fixedM: number;
  /** Commission on live revenue, %. */
  commissionPct: number;
  /** Viewer pool as a multiple of organic sessions (in-house: at the saturation of hours). */
  reachMult: number;
  /** Conversion of a live viewer relative to an organic product-page session. */
  cvrMult: number;
  /** Minimum total discount the host requires; below it conversion halves. */
  minDiscountPct: number;
  /** Extra return/cancel points on live orders. */
  returnAddPct: number;
  incremental: number;
}

export const INHOUSE_SETUP_M = 2.5;
export const INHOUSE_HOURLY_M = 0.5;
export const INHOUSE_HALF_HOURS = 14;

export const LIVE_MODES: Record<LiveMode, LiveSpec> = {
  none: {
    id: 'none',
    titleVi: 'Không livestream',
    descVi: 'Chỉ bán qua trang sản phẩm.',
    fixedM: 0,
    commissionPct: 0,
    reachMult: 0,
    cvrMult: 0,
    minDiscountPct: 0,
    returnAddPct: 0,
    incremental: 0,
  },
  inhouse: {
    id: 'inhouse',
    titleVi: 'Live in-house',
    descVi: `Nhân viên tự live: ${INHOUSE_SETUP_M} Tr dựng phòng live + ${INHOUSE_HOURLY_M} Tr/giờ (host, vận hành). Reach nhỏ nhưng tích lũy người theo dõi.`,
    fixedM: 0,
    commissionPct: 0,
    reachMult: 0.5,
    cvrMult: 0.9,
    minDiscountPct: 0,
    returnAddPct: 3,
    incremental: 0.85,
  },
  koc: {
    id: 'koc',
    titleVi: 'KOC tầm trung',
    descVi: 'Booking 15 Tr + hoa hồng 12% doanh thu phiên live. Yêu cầu tổng giảm giá từ 20%.',
    fixedM: 15,
    commissionPct: 12,
    reachMult: 1.6,
    cvrMult: 0.8,
    minDiscountPct: 20,
    returnAddPct: 6,
    incremental: 0.85,
  },
  kol: {
    id: 'kol',
    titleVi: 'KOL Mega Live',
    descVi: 'Booking 80 Tr + hoa hồng 15%. Đòi giá độc quyền: tổng giảm giá từ 35%. Reach rất lớn, khách săn deal, hoàn cao.',
    fixedM: 80,
    commissionPct: 15,
    reachMult: 3.5,
    cvrMult: 0.7,
    minDiscountPct: 35,
    returnAddPct: 10,
    incremental: 0.8,
  },
};

export const LIVE_ORDER: LiveMode[] = ['none', 'inhouse', 'koc', 'kol'];

export const SOURCE_LABEL: Record<SourceId, { vi: string; color: string }> = {
  organic: { vi: 'Tự nhiên (tìm kiếm, gợi ý)', color: '#64748b' },
  ads: { vi: 'Quảng cáo nội sàn', color: '#2563eb' },
  affiliate: { vi: 'Affiliate KOC', color: '#f59e0b' },
  live: { vi: 'Livestream', color: '#ec4899' },
};

/** Share of affiliate orders that would not have happened anyway. */
export const AFFILIATE_INCREMENTAL = 0.6;
export const AFFILIATE_RETURN_ADD = 3;
export const AFFILIATE_HALF_PCT = 12;

/** Operating assumptions (VND per order / unit). */
export const PACKING_VND = 8000;
export const OPS_VND_PER_LEVEL = 1000;
export const RETURN_SHIP_VND = 30_000;
export const RETURN_DAMAGED_SHARE = 0.25;
export const HOLDING_PCT = 3;
export const CLEARANCE_RECOVERY = 0.5;

export interface MarketEvent {
  id: string;
  titleVi: string;
  descVi: string;
  lessonVi: string;
  traffic: number;
  elasticityMult: number;
  cpcMult: number;
  /** Average discount competitors run, %. */
  rivalDiscountPct: number;
  /** Minimum total discount to register for the platform's campaign page (and get its traffic). */
  campaignMinPct: number;
  liveMult: number;
  affiliateMult: number;
  returnAddPct: number;
}

export const MEGA_EVENTS: MarketEvent[] = [
  {
    id: 'normal',
    titleVi: 'Ngày thường (3 ngày)',
    descVi: 'Traffic nền, đối thủ giảm giá trung bình 8%.',
    lessonVi: 'Mốc để so sánh: đợt sale chỉ đáng làm nếu lợi nhuận cao hơn ngày thường.',
    traffic: 1,
    elasticityMult: 1,
    cpcMult: 1,
    rivalDiscountPct: 8,
    campaignMinPct: 0,
    liveMult: 1,
    affiliateMult: 1,
    returnAddPct: 0,
  },
  {
    id: 'd99',
    titleVi: 'Sale 9.9',
    descVi: 'Traffic ×1,8, CPC ×1,4, đối thủ giảm 18%. Đăng ký trang campaign cần giảm từ 10%.',
    lessonVi: 'Đợt khởi động mùa sale: thử nghiệm giá và kênh, chưa cần dồn hết ngân sách.',
    traffic: 1.8,
    elasticityMult: 1.2,
    cpcMult: 1.4,
    rivalDiscountPct: 18,
    campaignMinPct: 10,
    liveMult: 1.3,
    affiliateMult: 1.2,
    returnAddPct: 0,
  },
  {
    id: 'd1010',
    titleVi: 'Sale 10.10',
    descVi: 'Traffic ×2, CPC ×1,5, đối thủ giảm 20%. Đăng ký trang campaign cần giảm từ 10%.',
    lessonVi: 'Dùng dữ liệu 9.9 để chỉnh tồn kho: hết hàng giữa đợt là mất đơn, thừa hàng là đọng vốn.',
    traffic: 2,
    elasticityMult: 1.2,
    cpcMult: 1.5,
    rivalDiscountPct: 20,
    campaignMinPct: 10,
    liveMult: 1.3,
    affiliateMult: 1.25,
    returnAddPct: 0,
  },
  {
    id: 'd1111',
    titleVi: 'Siêu sale 11.11',
    descVi: 'Đợt lớn nhất năm: traffic ×3, CPC ×2, đối thủ giảm 28%, khách rất nhạy giá. Đăng ký campaign cần giảm từ 15%.',
    lessonVi: 'Cầu cao nhất nhưng giá thầu và mức giảm của đối thủ cũng cao nhất: GMV kỷ lục chưa chắc là lợi nhuận kỷ lục.',
    traffic: 3,
    elasticityMult: 1.35,
    cpcMult: 2,
    rivalDiscountPct: 28,
    campaignMinPct: 15,
    liveMult: 1.6,
    affiliateMult: 1.4,
    returnAddPct: 1,
  },
  {
    id: 'd1212',
    titleVi: 'Sale 12.12',
    descVi: 'Traffic ×2,4, CPC ×1,7, đối thủ giảm 25%, đăng ký campaign cần giảm từ 15%. Vận chuyển cuối năm quá tải.',
    lessonVi: 'Đợt cuối năm: tồn kho còn lại sau đợt này phải xả với giá bằng 50% giá vốn.',
    traffic: 2.4,
    elasticityMult: 1.3,
    cpcMult: 1.7,
    rivalDiscountPct: 25,
    campaignMinPct: 15,
    liveMult: 1.4,
    affiliateMult: 1.3,
    returnAddPct: 1.5,
  },
];

export const EVENT_MAP: Record<string, MarketEvent> = Object.fromEntries(MEGA_EVENTS.map((e) => [e.id, e]));

export interface MarketShock {
  id: string;
  titleVi: string;
  descVi: string;
  lessonVi: string;
  feeAddPct?: number;
  rivalAddPct?: number;
  liveMult?: number;
  kolMult?: number;
  kolReturnAddPct?: number;
  returnAddPct?: number;
  cpcMult?: number;
  affiliateMult?: number;
}

export const SHOCKS: MarketShock[] = [
  {
    id: 'none',
    titleVi: 'Không có biến cố',
    descVi: 'Thị trường diễn ra như dự kiến.',
    lessonVi: '',
  },
  {
    id: 'fee_hike',
    titleVi: 'Sàn tăng phí',
    descVi: 'Phí cố định tăng thêm 2 điểm % (như đợt tăng phí tháng 5/2026).',
    lessonVi: 'Mức giảm giá hòa vốn bị kéo xuống: tính lại trước khi chồng voucher.',
    feeAddPct: 2,
  },
  {
    id: 'price_war',
    titleVi: 'Đối thủ phá giá',
    descVi: 'Một đối thủ lớn xả kho, mức giảm trung bình của thị trường tăng thêm 10 điểm %.',
    lessonVi: 'Không phải lúc nào cũng nên theo giá: so lợi nhuận khi theo và khi giữ giá.',
    rivalAddPct: 10,
  },
  {
    id: 'kol_scandal',
    titleVi: 'Khủng hoảng niềm tin KOL',
    descVi: 'Một KOL bị phạt vì quảng cáo sai sự thật: reach của KOL/KOC giảm 50%, đơn live hoàn nhiều hơn.',
    lessonVi: 'Phụ thuộc một kênh mượn uy tín là rủi ro tập trung.',
    kolMult: 0.5,
    kolReturnAddPct: 4,
    affiliateMult: 0.8,
  },
  {
    id: 'live_boost',
    titleVi: 'Thuật toán ưu tiên LIVE',
    descVi: 'Sàn đẩy traffic cho phiên live: reach livestream +35%.',
    lessonVi: 'Khi nền tảng trợ traffic cho một định dạng, chi phí biên cho mỗi người xem giảm.',
    liveMult: 1.35,
  },
  {
    id: 'logistics',
    titleVi: 'Nghẽn vận chuyển',
    descVi: 'Giao hàng chậm, khách từ chối nhận COD: tỷ lệ hoàn hủy +4 điểm %.',
    lessonVi: 'Đầu tư vận hành (xác nhận đơn, đóng gói, CSKH) có giá trị nhất khi hoàn hủy cao.',
    returnAddPct: 4,
  },
  {
    id: 'ads_cheap',
    titleVi: 'Đối thủ rút ngân sách quảng cáo',
    descVi: 'CPC nội sàn giảm 25%.',
    lessonVi: 'Giá thầu rẻ thì điểm tối ưu của ngân sách quảng cáo dịch sang phải.',
    cpcMult: 0.75,
  },
];

export const SHOCK_MAP: Record<string, MarketShock> = Object.fromEntries(SHOCKS.map((s) => [s.id, s]));

export const FEE_SOURCES: { label: string; url: string; noteVi: string }[] = [
  {
    label: 'BigSeller: Shopee Mall tăng phí xử lý giao dịch lên 6% (27/04/2026)',
    url: 'https://www.bigseller.com/blog/articleDetails/4509/shopee-mall-tang-phi-giao-dich-6-phan-tram.htm',
    noteVi: 'Phí xử lý giao dịch 4,91% → 6% từ 08/05/2026; phí cố định nhóm thực phẩm, hàng thiết yếu giảm 1 điểm (14,7% → 13,7%).',
  },
  {
    label: 'BigSeller: Cập nhật phí Shopee 2026 (21/05/2026)',
    url: 'https://www.bigseller.com/blog/articleDetails/4575/phi-shopee-2026-thay-doi-nhu-the-nao.htm',
    noteVi: 'Phí cố định ngành mỹ phẩm, thời trang ~16,5–17%; Voucher Xtra 4–5,5%.',
  },
  {
    label: 'Tuoi Tre News: Các sàn TMĐT đua tăng phí (22/05/2026)',
    url: 'https://news.tuoitre.vn/in-vietnam-e-commerce-platforms-race-to-raise-fees-leaving-sellers-in-distress-10326052116130748.htm',
    noteVi: 'Shopee, TikTok Shop, Lazada cùng tăng phí; người bán đồng tài trợ tới 40% giá trị voucher; Lazada thêm 3.000đ/đơn.',
  },
  {
    label: 'Báo Lao Động (qua Stockbiz): TikTok Shop tăng phí (04/08/2026)',
    url: 'https://stockbiz.vn/tin-tuc/tiktok-shop-tang-phi-tu-hom-nay-co-nganh-hang-chiu-phi-gan-20/41270060',
    noteVi: 'Hoa hồng 14–19,8%, phí giao dịch 6%, 3.000đ/đơn; tổng phí ~23–29% giá trị đơn.',
  },
  {
    label: 'VnEconomy: 67% chi tiêu online đổ vào livestream (05/05/2026, khảo sát Q&Me)',
    url: 'https://vneconomy.vn/67-chi-tieu-online-do-vao-livestream.htm',
    noteVi: '82% người mua quyết định vì giá và khuyến mãi; 43% vì voucher độc quyền có thời hạn; ~50% thích kênh chính hãng hơn KOL.',
  },
  {
    label: 'Tiền Phong: Góc khuất sau những phiên livestream triệu view (11/04/2026)',
    url: 'https://tienphong.vn/post-1834619.html',
    noteVi: 'Đơn hoàn tăng theo các đợt bùng đơn livestream; một thương hiệu thời trang lỗ hơn 60 triệu đồng/tháng vì hàng hoàn.',
  },
];
