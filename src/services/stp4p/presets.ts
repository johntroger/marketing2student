// ============================================================================
// STP & 4P lab: industry presets, segments, competitors, channels and events.
// Prices are 2026 Vietnamese retail ranges; segment sizes, ideal points,
// sensitivities and costs are teaching assumptions, not real company data.
// Volumes are units per quarter, money in VND (đ) or million VND (Tr).
// ============================================================================

export type IndustryId = 'rtd_tea' | 'sunscreen' | 'ebike' | 'earbuds';
export type ChannelId = 'trad' | 'modern' | 'online';
export type MediaId = 'mass' | 'digital' | 'trade';
export type TargetMode = 'focus' | 'dual' | 'mass';

export const CHANNEL_IDS: ChannelId[] = ['trad', 'modern', 'online'];
export const MEDIA_IDS: MediaId[] = ['mass', 'digital', 'trade'];

export const MEDIA: Record<MediaId, { titleVi: string; detailVi: string; color: string }> = {
  mass: { titleVi: 'Đại chúng', detailVi: 'TV, OOH, YouTube masthead: phủ rộng, xây nhận biết', color: '#6366f1' },
  digital: { titleVi: 'Số & KOL', detailVi: 'Social ads, KOL/KOC, search, quảng cáo trong sàn', color: '#0ea5e9' },
  trade: { titleVi: 'Tại điểm bán', detailVi: 'Trưng bày, khuyến mãi tại quầy, tư vấn viên', color: '#f59e0b' },
};

export const TARGET_MODES: Record<TargetMode, { titleVi: string; detailVi: string }> = {
  focus: {
    titleVi: 'Tập trung 1 phân khúc',
    detailVi: 'Truyền thông chỉ nhắm phân khúc chính: hiệu quả 100% ở đó, 35% ở phân khúc khác. Nhận thức dịch chuyển nhanh nhất.',
  },
  dual: {
    titleVi: 'Chuyên môn hóa 2 phân khúc',
    detailVi: 'Một sản phẩm, hai thông điệp: hiệu quả 80% ở mỗi phân khúc chọn, 35% ở phân khúc khác.',
  },
  mass: {
    titleVi: 'Đại trà (không phân biệt)',
    detailVi: 'Một thông điệp cho mọi người: hiệu quả 60% ở mọi phân khúc, định vị mờ nên nhận thức dịch chuyển chậm.',
  },
};

export interface Attribute {
  titleVi: string;
  lowVi: string;
  highVi: string;
  /** Extra unit cost at level 10 (VND); cost grows as (level/10)^1.6. */
  costAt10: number;
  /** Phrase used in the positioning statement when this attribute is the point of difference. */
  podVi: string;
}

export interface Segment {
  id: string;
  titleVi: string;
  profileVi: string;
  needVi: string;
  /** Ideal point on the two attributes, 0..10. */
  ideal: [number, number];
  /** Importance weights of the two attributes. */
  weights: [number, number];
  /** Price sensitivity β in U = −β·ln(P/ref). */
  priceSens: number;
  refPriceVnd: number;
  /** Category units the segment buys per quarter (all brands + outside option). */
  potential: number;
  growthPctYear: number;
  channelHabit: Record<ChannelId, number>;
  mediaHabit: Record<MediaId, number>;
}

export interface Competitor {
  id: string;
  titleVi: string;
  strategyVi: string;
  pos: [number, number];
  priceVnd: number;
  awareness: number;
  dist: Record<ChannelId, number>;
  color: string;
}

export interface ChannelSpec {
  titleVi: string;
  /** Share of retail price kept by distributor/retailer/platform. */
  marginPct: number;
  /** Fixed cost per coverage point per quarter (Tr): sales force, listing fees, store ops. */
  fixedPerPtM: number;
  noteVi: string;
}

export interface LegacyPlan {
  pos: [number, number];
  priceVnd: number;
  cov: Record<ChannelId, number>;
  promoM: number;
  mix: Record<MediaId, number>;
}

export interface IndustryModel {
  id: IndustryId;
  titleVi: string;
  productVi: string;
  brandVi: string;
  storyVi: string;
  insightVi: string;
  attrs: [Attribute, Attribute];
  baseCostVnd: number;
  /** Fixed R&D and quality cost per attribute point per quarter (Tr). */
  rdPerPtM: number;
  /** One-off cost to change the actual product by one map point (Tr). */
  reformPerPtM: number;
  priceMin: number;
  priceMax: number;
  priceStep: number;
  promoMaxM: number;
  promoStepM: number;
  /** Spend (Tr, per quarter, fully targeted) that builds half of max awareness in an average segment. */
  halfAwareM: number;
  channels: Record<ChannelId, ChannelSpec>;
  segments: Segment[];
  competitors: Competitor[];
  legacy: LegacyPlan;
  startAwareness: number;
  unitVi: string;
}

const INDUSTRY_LIST: IndustryModel[] = [
  {
    id: 'rtd_tea',
    titleVi: 'Trà đóng chai (FMCG)',
    productVi: 'trà đóng chai',
    brandVi: 'Trà Mộc',
    storyVi:
      'Trà Mộc là nhãn trà xanh đóng chai lâu năm, vị hơi ngọt, giá 11.000đ, bán khắp nơi nhưng không nổi bật ở đâu: thua Trà xanh Quốc dân ở kênh tạp hóa, thua hàng nhập khẩu ở nhóm chuộng sức khỏe.',
    insightVi: 'Tạp hóa vẫn là kênh lớn nhất của đồ uống; nhóm ít đường và vị mới tăng nhanh ở thành thị.',
    attrs: [
      { titleVi: 'Lành mạnh', lowVi: 'Ngọt đậm', highVi: 'Không đường, thảo mộc', costAt10: 2600, podVi: 'không đường mà vẫn ngon' },
      { titleVi: 'Hương vị mới lạ', lowVi: 'Vị truyền thống', highVi: 'Vị trái cây, kết hợp lạ', costAt10: 1300, podVi: 'vị mới lạ, đổi mùi mỗi mùa' },
    ],
    baseCostVnd: 3800,
    rdPerPtM: 25,
    reformPerPtM: 280,
    priceMin: 7000,
    priceMax: 25000,
    priceStep: 500,
    promoMaxM: 12000,
    promoStepM: 100,
    halfAwareM: 1500,
    unitVi: 'chai',
    channels: {
      trad: { titleVi: 'Tạp hóa (GT)', marginPct: 22, fixedPerPtM: 6, noteVi: 'Nhà phân phối + tạp hóa giữ ~22%; cần đội bán hàng phủ điểm.' },
      modern: { titleVi: 'Siêu thị & tiện lợi (MT)', marginPct: 30, fixedPerPtM: 4, noteVi: 'Chiết khấu ~30%, phí niêm yết và trưng bày.' },
      online: { titleVi: 'Sàn TMĐT & giao nhanh', marginPct: 25, fixedPerPtM: 1.5, noteVi: 'Phí sàn và giao hàng ~25% giá bán.' },
    },
    segments: [
      {
        id: 'genz',
        titleVi: 'Gen Z học sinh, sinh viên',
        profileVi: '16–24 tuổi, thành thị, chi tiêu ít nhưng mua thường xuyên',
        needVi: 'muốn vị lạ để khám phá và khoe lên mạng',
        ideal: [4, 8],
        weights: [0.6, 1.4],
        priceSens: 3.8,
        refPriceVnd: 10000,
        potential: 16_000_000,
        growthPctYear: 6,
        channelHabit: { trad: 0.4, modern: 0.4, online: 0.2 },
        mediaHabit: { mass: 0.2, digital: 0.65, trade: 0.15 },
      },
      {
        id: 'office',
        titleVi: 'Dân văn phòng thành thị',
        profileVi: '25–35 tuổi, thu nhập khá, mua ở cửa hàng tiện lợi gần công ty',
        needVi: 'cần đồ uống ít đường mà vẫn dễ uống trong giờ làm',
        ideal: [7.5, 5.5],
        weights: [1.2, 0.8],
        priceSens: 2.6,
        refPriceVnd: 14000,
        potential: 10_000_000,
        growthPctYear: 9,
        channelHabit: { trad: 0.2, modern: 0.55, online: 0.25 },
        mediaHabit: { mass: 0.3, digital: 0.5, trade: 0.2 },
      },
      {
        id: 'family',
        titleVi: 'Gia đình đại chúng',
        profileVi: 'Hộ gia đình ở tỉnh và ven đô, mua ở tạp hóa gần nhà',
        needVi: 'muốn vị quen thuộc, giá rẻ, mua đâu cũng có',
        ideal: [3.5, 2.5],
        weights: [0.8, 1],
        priceSens: 4.5,
        refPriceVnd: 9000,
        potential: 26_000_000,
        growthPctYear: 1,
        channelHabit: { trad: 0.7, modern: 0.25, online: 0.05 },
        mediaHabit: { mass: 0.6, digital: 0.15, trade: 0.25 },
      },
      {
        id: 'health',
        titleVi: 'Người chăm sóc sức khỏe 30+',
        profileVi: '30–50 tuổi, lo đường huyết, cân nặng, chịu chi cho sức khỏe',
        needVi: 'muốn không đường, thành phần thảo mộc rõ ràng',
        ideal: [9.2, 3.5],
        weights: [1.6, 0.6],
        priceSens: 2.0,
        refPriceVnd: 17000,
        potential: 6_000_000,
        growthPctYear: 14,
        channelHabit: { trad: 0.2, modern: 0.5, online: 0.3 },
        mediaHabit: { mass: 0.35, digital: 0.45, trade: 0.2 },
      },
    ],
    competitors: [
      {
        id: 'leader',
        titleVi: 'Trà xanh Quốc dân',
        strategyVi: 'Dẫn đầu thị trường, vị truyền thống, phủ mọi tạp hóa',
        pos: [4, 2.5],
        priceVnd: 10000,
        awareness: 0.92,
        dist: { trad: 0.95, modern: 0.95, online: 0.7 },
        color: '#64748b',
      },
      {
        id: 'sweet',
        titleVi: 'Trà sữa Ngọt Mát',
        strategyVi: 'Ngọt, vị béo, nhắm giới trẻ',
        pos: [1.5, 7],
        priceVnd: 12000,
        awareness: 0.7,
        dist: { trad: 0.8, modern: 0.85, online: 0.6 },
        color: '#ec4899',
      },
      {
        id: 'import',
        titleVi: 'Thảo mộc Nhập khẩu',
        strategyVi: 'Không đường, cao cấp, chủ yếu ở siêu thị và online',
        pos: [8.8, 4.5],
        priceVnd: 22000,
        awareness: 0.3,
        dist: { trad: 0.1, modern: 0.55, online: 0.7 },
        color: '#10b981',
      },
    ],
    legacy: {
      pos: [5, 4],
      priceVnd: 11000,
      cov: { trad: 60, modern: 60, online: 30 },
      promoM: 3000,
      mix: { mass: 50, digital: 30, trade: 20 },
    },
    startAwareness: 0.35,
  },
  {
    id: 'sunscreen',
    titleVi: 'Kem chống nắng (mỹ phẩm)',
    productVi: 'kem chống nắng',
    brandVi: 'Lumi Sun',
    storyVi:
      'Lumi Sun là kem chống nắng nội địa, kết cấu trung bình, giá 250.000đ. Khách không nhớ nó khác gì hàng Hàn bình dân hay hàng Nhật, nên doanh số chững lại.',
    insightVi: 'Mỹ phẩm bán mạnh qua sàn TMĐT và livestream; nhóm da nhạy cảm tin lời dược sĩ và chịu trả giá cao.',
    attrs: [
      { titleVi: 'Dịu nhẹ cho da nhạy cảm', lowVi: 'Công thức thông thường', highVi: 'Phổ dược, không cồn, không hương liệu', costAt10: 30000, podVi: 'dịu nhẹ đến mức mẹ bầu và da kích ứng dùng được' },
      { titleVi: 'Kết cấu & thẩm mỹ', lowVi: 'Đặc, dễ bết', highVi: 'Mỏng nhẹ, nâng tông, lót trang điểm', costAt10: 22000, podVi: 'mỏng nhẹ, nâng tông, thay được kem lót' },
    ],
    baseCostVnd: 35000,
    rdPerPtM: 30,
    reformPerPtM: 220,
    priceMin: 100000,
    priceMax: 700000,
    priceStep: 10000,
    promoMaxM: 6000,
    promoStepM: 50,
    halfAwareM: 800,
    unitVi: 'tuýp',
    channels: {
      trad: { titleVi: 'Chuỗi mỹ phẩm & nhà thuốc', marginPct: 28, fixedPerPtM: 3, noteVi: 'Chiết khấu ~28%, phí quầy và tư vấn viên.' },
      modern: { titleVi: 'Siêu thị & tiện lợi', marginPct: 30, fixedPerPtM: 2.5, noteVi: 'Chiết khấu ~30%, phí niêm yết.' },
      online: { titleVi: 'Sàn TMĐT & livestream', marginPct: 26, fixedPerPtM: 1, noteVi: 'Phí sàn Mall 2026 khoảng 20–29% giá trị đơn.' },
    },
    segments: [
      {
        id: 'student',
        titleVi: 'Sinh viên da dầu, ngân sách hạn chế',
        profileVi: '18–24 tuổi, mua qua sàn, so giá kỹ, theo review KOC',
        needVi: 'muốn kem không bết, giá vừa túi tiền',
        ideal: [4, 7],
        weights: [0.7, 1.3],
        priceSens: 3.6,
        refPriceVnd: 180000,
        potential: 900_000,
        growthPctYear: 8,
        channelHabit: { trad: 0.25, modern: 0.15, online: 0.6 },
        mediaHabit: { mass: 0.1, digital: 0.8, trade: 0.1 },
      },
      {
        id: 'office',
        titleVi: 'Nữ văn phòng trang điểm hằng ngày',
        profileVi: '24–35 tuổi, thu nhập khá, dùng kem chống nắng thay kem lót',
        needVi: 'muốn mỏng nhẹ, nâng tông, giữ lớp trang điểm cả ngày',
        ideal: [5.5, 9],
        weights: [0.8, 1.4],
        priceSens: 2.2,
        refPriceVnd: 330000,
        potential: 600_000,
        growthPctYear: 7,
        channelHabit: { trad: 0.45, modern: 0.1, online: 0.45 },
        mediaHabit: { mass: 0.2, digital: 0.65, trade: 0.15 },
      },
      {
        id: 'sensitive',
        titleVi: 'Da nhạy cảm & mẹ bầu',
        profileVi: '25–40 tuổi, từng bị kích ứng, hỏi dược sĩ trước khi mua',
        needVi: 'cần an toàn tuyệt đối, thành phần tối giản',
        ideal: [9.3, 5],
        weights: [1.8, 0.5],
        priceSens: 1.6,
        refPriceVnd: 420000,
        potential: 450_000,
        growthPctYear: 12,
        channelHabit: { trad: 0.6, modern: 0.05, online: 0.35 },
        mediaHabit: { mass: 0.25, digital: 0.45, trade: 0.3 },
      },
      {
        id: 'basic',
        titleVi: 'Nam giới & người mua cơ bản',
        profileVi: 'Nam 20–45 tuổi và người mới dùng, mua tiện tay ở siêu thị',
        needVi: 'chỉ cần chống nắng đủ dùng, rẻ, dễ mua',
        ideal: [3, 3],
        weights: [0.8, 0.8],
        priceSens: 4.0,
        refPriceVnd: 130000,
        potential: 800_000,
        growthPctYear: 10,
        channelHabit: { trad: 0.3, modern: 0.5, online: 0.2 },
        mediaHabit: { mass: 0.55, digital: 0.25, trade: 0.2 },
      },
    ],
    competitors: [
      {
        id: 'korea',
        titleVi: 'Hàn Quốc Bình dân',
        strategyVi: 'Kết cấu nhẹ, giá mềm, bán mạnh trên sàn',
        pos: [3.5, 6],
        priceVnd: 160000,
        awareness: 0.75,
        dist: { trad: 0.7, modern: 0.6, online: 0.9 },
        color: '#ec4899',
      },
      {
        id: 'japan',
        titleVi: 'Nhật Cao cấp',
        strategyVi: 'Mỏng nhẹ, nâng tông, giá cao, phủ chuỗi mỹ phẩm',
        pos: [5.5, 8.8],
        priceVnd: 380000,
        awareness: 0.85,
        dist: { trad: 0.85, modern: 0.3, online: 0.8 },
        color: '#f59e0b',
      },
      {
        id: 'derma',
        titleVi: 'Dược mỹ phẩm Pháp',
        strategyVi: 'Cho da nhạy cảm, bán qua nhà thuốc và dược sĩ',
        pos: [9, 4],
        priceVnd: 520000,
        awareness: 0.55,
        dist: { trad: 0.8, modern: 0.05, online: 0.6 },
        color: '#10b981',
      },
    ],
    legacy: {
      pos: [5.5, 5.5],
      priceVnd: 250000,
      cov: { trad: 50, modern: 40, online: 50 },
      promoM: 1200,
      mix: { mass: 30, digital: 50, trade: 20 },
    },
    startAwareness: 0.25,
  },
  {
    id: 'ebike',
    titleVi: 'Xe máy điện',
    productVi: 'xe máy điện',
    brandVi: 'Voltra',
    storyVi:
      'Voltra bán xe máy điện tầm trung giá 25 triệu, đi 110 km/lần sạc. Thị trường tăng nhanh (xe điện chiếm gần 28% doanh số xe hai bánh 7 tháng đầu 2026) nhưng Voltra kẹt giữa hãng Việt dẫn đầu và xe Trung Quốc giá rẻ.',
    insightVi: 'Xe điện tăng gần gấp đôi năm 2026; Hà Nội thí điểm vùng phát thải thấp trong Vành đai 1 từ 1/7/2026. Tài xế giao hàng cần quãng đường dài và xe bền.',
    attrs: [
      { titleVi: 'Quãng đường & hiệu năng', lowVi: '~60 km/lần sạc', highVi: '200 km+, pin đổi nhanh', costAt10: 10_000_000, podVi: 'đi xa nhất phân khúc, chạy cả ngày không lo hết pin' },
      { titleVi: 'Thiết kế & kết nối', lowVi: 'Cơ bản', highVi: 'Thời trang, app, chống trộm thông minh', costAt10: 3_000_000, podVi: 'thiết kế thời trang, kết nối app thông minh' },
    ],
    baseCostVnd: 12_000_000,
    rdPerPtM: 250,
    reformPerPtM: 2500,
    priceMin: 12_000_000,
    priceMax: 60_000_000,
    priceStep: 500_000,
    promoMaxM: 40000,
    promoStepM: 500,
    halfAwareM: 6000,
    unitVi: 'xe',
    channels: {
      trad: { titleVi: 'Đại lý đa thương hiệu', marginPct: 9, fixedPerPtM: 8, noteVi: 'Đại lý giữ ~9%, cần hỗ trợ trưng bày và bảo hành.' },
      modern: { titleVi: 'Showroom 3S chính hãng', marginPct: 5, fixedPerPtM: 20, noteVi: 'Chi phí cố định cao (mặt bằng, kỹ thuật viên), biên kênh thấp.' },
      online: { titleVi: 'Đặt cọc online, giao tận nhà', marginPct: 3, fixedPerPtM: 3, noteVi: 'Website, app, đội giao xe; phí thanh toán ~3%.' },
    },
    segments: [
      {
        id: 'student',
        titleVi: 'Học sinh THPT (phụ huynh mua)',
        profileVi: '15–18 tuổi chưa có bằng lái, phụ huynh quyết định, mua gần nhà',
        needVi: 'cần xe an toàn, giá phải chăng, kiểu dáng hợp tuổi teen',
        ideal: [3, 6],
        weights: [0.7, 1.2],
        priceSens: 4.0,
        refPriceVnd: 18_000_000,
        potential: 60_000,
        growthPctYear: 15,
        channelHabit: { trad: 0.65, modern: 0.25, online: 0.1 },
        mediaHabit: { mass: 0.35, digital: 0.5, trade: 0.15 },
      },
      {
        id: 'urban',
        titleVi: 'Người đi làm nội đô',
        profileVi: '25–40 tuổi ở Hà Nội và TP.HCM, đổi từ xe xăng sang xe điện',
        needVi: 'muốn xe đẹp, thông minh, đủ đi làm cả tuần',
        ideal: [6, 8],
        weights: [1, 1.2],
        priceSens: 2.4,
        refPriceVnd: 35_000_000,
        potential: 45_000,
        growthPctYear: 30,
        channelHabit: { trad: 0.3, modern: 0.5, online: 0.2 },
        mediaHabit: { mass: 0.3, digital: 0.55, trade: 0.15 },
      },
      {
        id: 'rider',
        titleVi: 'Tài xế giao hàng & xe ôm công nghệ',
        profileVi: 'Chạy 100–150 km/ngày, tính chi phí trên mỗi km',
        needVi: 'cần đi xa, bền, sạc hoặc đổi pin nhanh',
        ideal: [9, 3],
        weights: [1.8, 0.4],
        priceSens: 2.8,
        refPriceVnd: 28_000_000,
        potential: 65_000,
        growthPctYear: 25,
        channelHabit: { trad: 0.55, modern: 0.35, online: 0.1 },
        mediaHabit: { mass: 0.2, digital: 0.5, trade: 0.3 },
      },
      {
        id: 'family',
        titleVi: 'Gia đình mua xe thứ hai',
        profileVi: 'Hộ gia đình ngoại thành, xe đi chợ, đưa đón con',
        needVi: 'muốn xe rẻ, bền, dễ sửa gần nhà',
        ideal: [4, 3],
        weights: [1, 0.8],
        priceSens: 3.8,
        refPriceVnd: 20_000_000,
        potential: 45_000,
        growthPctYear: 10,
        channelHabit: { trad: 0.6, modern: 0.35, online: 0.05 },
        mediaHabit: { mass: 0.6, digital: 0.2, trade: 0.2 },
      },
    ],
    competitors: [
      {
        id: 'leader',
        titleVi: 'Hãng Việt dẫn đầu',
        strategyVi: 'Phủ showroom toàn quốc, nhiều mẫu tầm trung',
        pos: [5, 6.5],
        priceVnd: 26_000_000,
        awareness: 0.95,
        dist: { trad: 0.5, modern: 0.95, online: 0.7 },
        color: '#64748b',
      },
      {
        id: 'china',
        titleVi: 'Xe Trung Quốc giá rẻ',
        strategyVi: 'Giá thấp, bán qua đại lý đa thương hiệu',
        pos: [3.5, 3.5],
        priceVnd: 17_000_000,
        awareness: 0.7,
        dist: { trad: 0.85, modern: 0.4, online: 0.3 },
        color: '#ef4444',
      },
      {
        id: 'startup',
        titleVi: 'Startup hiệu năng cao',
        strategyVi: 'Xe mạnh, đi xa, thiết kế đẹp, giá cao',
        pos: [8.5, 7.5],
        priceVnd: 45_000_000,
        awareness: 0.4,
        dist: { trad: 0.1, modern: 0.4, online: 0.6 },
        color: '#10b981',
      },
    ],
    legacy: {
      pos: [5, 5],
      priceVnd: 25_000_000,
      cov: { trad: 50, modern: 30, online: 30 },
      promoM: 8000,
      mix: { mass: 50, digital: 35, trade: 15 },
    },
    startAwareness: 0.25,
  },
  {
    id: 'earbuds',
    titleVi: 'Tai nghe không dây',
    productVi: 'tai nghe không dây',
    brandVi: 'Sona',
    storyVi:
      'Sona bán tai nghe không dây giá 700.000đ, âm thanh khá, pin trung bình. Khách thấy nó đắt hơn hàng Trung Quốc mà không bằng hàng Hàn, nên chỉ bán được khi giảm giá.',
    insightVi: 'Tai nghe bán chủ yếu trên sàn và chuỗi di động; nhóm tập thể thao cần pin trâu, chống nước nhưng ít hãng phục vụ riêng.',
    attrs: [
      { titleVi: 'Chất âm & chống ồn', lowVi: 'Âm cơ bản', highVi: 'Hi-res, ANC mạnh', costAt10: 450000, podVi: 'chống ồn và chất âm ngang hàng cao cấp' },
      { titleVi: 'Pin & độ bền', lowVi: 'Pin 4 giờ', highVi: 'Pin 12 giờ, chống nước IP67', costAt10: 200000, podVi: 'pin trâu, chống nước, chịu được mồ hôi' },
    ],
    baseCostVnd: 120000,
    rdPerPtM: 20,
    reformPerPtM: 180,
    priceMin: 200000,
    priceMax: 3_000_000,
    priceStep: 50000,
    promoMaxM: 8000,
    promoStepM: 50,
    halfAwareM: 1000,
    unitVi: 'bộ',
    channels: {
      trad: { titleVi: 'Cửa hàng điện thoại nhỏ lẻ', marginPct: 20, fixedPerPtM: 2, noteVi: 'Đại lý giữ ~20%, cần đội sales đi tuyến.' },
      modern: { titleVi: 'Chuỗi điện máy & di động', marginPct: 15, fixedPerPtM: 6, noteVi: 'Chiết khấu ~15%, phí quầy trải nghiệm cao.' },
      online: { titleVi: 'Sàn TMĐT & livestream', marginPct: 24, fixedPerPtM: 1, noteVi: 'Phí sàn Mall điện tử 2026 khoảng 20–25%.' },
    },
    segments: [
      {
        id: 'student',
        titleVi: 'Học sinh – sinh viên',
        profileVi: '15–24 tuổi, mua trên sàn, nhạy với giảm giá',
        needVi: 'muốn tai nghe đủ tốt, đẹp, giá rẻ',
        ideal: [4, 5],
        weights: [1, 0.8],
        priceSens: 4.0,
        refPriceVnd: 450000,
        potential: 600_000,
        growthPctYear: 5,
        channelHabit: { trad: 0.3, modern: 0.2, online: 0.5 },
        mediaHabit: { mass: 0.1, digital: 0.8, trade: 0.1 },
      },
      {
        id: 'office',
        titleVi: 'Dân văn phòng hay họp online',
        profileVi: '25–40 tuổi, làm việc hybrid, gọi điện nhiều',
        needVi: 'cần chống ồn, mic rõ, đeo lâu không mỏi',
        ideal: [8, 5],
        weights: [1.5, 0.6],
        priceSens: 2.4,
        refPriceVnd: 1_400_000,
        potential: 260_000,
        growthPctYear: 8,
        channelHabit: { trad: 0.1, modern: 0.5, online: 0.4 },
        mediaHabit: { mass: 0.25, digital: 0.55, trade: 0.2 },
      },
      {
        id: 'sport',
        titleVi: 'Người tập thể thao',
        profileVi: 'Chạy bộ, gym, đạp xe; 20–40 tuổi',
        needVi: 'cần pin trâu, chống nước, không rơi khi vận động',
        ideal: [4.5, 9],
        weights: [0.6, 1.6],
        priceSens: 2.8,
        refPriceVnd: 800000,
        potential: 330_000,
        growthPctYear: 15,
        channelHabit: { trad: 0.2, modern: 0.35, online: 0.45 },
        mediaHabit: { mass: 0.2, digital: 0.6, trade: 0.2 },
      },
      {
        id: 'audiophile',
        titleVi: 'Người mê âm thanh',
        profileVi: 'Nghe nhạc lossless, đọc review kỹ, ít nhạy giá',
        needVi: 'muốn chất âm tốt nhất trong tầm tiền',
        ideal: [9.5, 6],
        weights: [2, 0.4],
        priceSens: 1.6,
        refPriceVnd: 2_400_000,
        potential: 80_000,
        growthPctYear: 6,
        channelHabit: { trad: 0.05, modern: 0.45, online: 0.5 },
        mediaHabit: { mass: 0.15, digital: 0.7, trade: 0.15 },
      },
    ],
    competitors: [
      {
        id: 'premium',
        titleVi: 'Thương hiệu Mỹ cao cấp',
        strategyVi: 'Biểu tượng cao cấp, hệ sinh thái điện thoại',
        pos: [8, 6],
        priceVnd: 2_900_000,
        awareness: 0.95,
        dist: { trad: 0.3, modern: 0.9, online: 0.7 },
        color: '#64748b',
      },
      {
        id: 'cheap',
        titleVi: 'Hàng Trung Quốc giá rẻ',
        strategyVi: 'Giá rẻ, bán khắp sàn và cửa hàng nhỏ',
        pos: [4, 4.5],
        priceVnd: 350000,
        awareness: 0.7,
        dist: { trad: 0.8, modern: 0.4, online: 0.95 },
        color: '#ef4444',
      },
      {
        id: 'korea',
        titleVi: 'Hàn Quốc tầm trung',
        strategyVi: 'Âm thanh tốt, giá tầm trung, phủ chuỗi di động',
        pos: [7.5, 5],
        priceVnd: 1_300_000,
        awareness: 0.6,
        dist: { trad: 0.2, modern: 0.8, online: 0.6 },
        color: '#f59e0b',
      },
    ],
    legacy: {
      pos: [5.5, 5],
      priceVnd: 700000,
      cov: { trad: 40, modern: 40, online: 60 },
      promoM: 1500,
      mix: { mass: 20, digital: 65, trade: 15 },
    },
    startAwareness: 0.25,
  },
];

export const INDUSTRIES = INDUSTRY_LIST;
export const INDUSTRY_MAP = Object.fromEntries(INDUSTRY_LIST.map((i) => [i.id, i])) as Record<IndustryId, IndustryModel>;

// ---------------------------------------------------------------------------
// Quarterly market events
// ---------------------------------------------------------------------------
export interface MarketEvent {
  id: string;
  titleVi: string;
  /** {A1} and {A2} are replaced with the attribute names of the industry. */
  descVi: string;
  lessonVi: string;
  /** Persistent events keep their effect for the rest of the campaign. */
  persistent: boolean;
  potentialMult?: number;
  /** Extra multiplier on one segment's potential (by segment id). */
  segmentMult?: Record<string, number>;
  priceSensMult?: number;
  costMult?: number;
  marginAdd?: Partial<Record<ChannelId, number>>;
  idealShift?: [number, number];
  /** Price multiplier on the competitor with the highest awareness. */
  leaderPriceMult?: number;
  mediaCostMult?: number;
  entrant?: boolean;
  industries?: IndustryId[];
}

export const EVENTS: MarketEvent[] = [
  { id: 'normal', titleVi: 'Thị trường ổn định', descVi: 'Không có biến động lớn.', lessonVi: 'Quý tốt để tái định vị: chi phí truyền thông bình thường.', persistent: false },
  {
    id: 'peak',
    titleVi: 'Mùa cao điểm',
    descVi: 'Mùa Tết hoặc mùa hè: nhu cầu của cả ngành tăng 25% trong quý.',
    lessonVi: 'Cầu cao làm mọi lựa chọn đều đẹp số; nhận biết xây trước mùa mới là thứ quyết định thị phần.',
    persistent: false,
    potentialMult: 1.25,
  },
  {
    id: 'downturn',
    titleVi: 'Sức mua giảm',
    descVi: 'Người tiêu dùng thắt chặt chi tiêu: nhu cầu giảm 10%, độ nhạy giá tăng 30% trong quý.',
    lessonVi: 'Khi khách nhạy giá hơn, định vị dựa trên lợi ích rõ ràng giữ khách tốt hơn là chạy theo giảm giá.',
    persistent: false,
    potentialMult: 0.9,
    priceSensMult: 1.3,
  },
  {
    id: 'price_war',
    titleVi: 'Đối thủ dẫn đầu giảm giá 12%',
    descVi: 'Thương hiệu có độ nhận biết cao nhất hạ giá bán lẻ 12% và giữ mức này.',
    lessonVi: 'Thương hiệu đứng xa đối thủ trên bản đồ nhận thức ít bị ảnh hưởng; đứng sát thì phải giảm giá theo.',
    persistent: true,
    leaderPriceMult: 0.88,
  },
  {
    id: 'entrant',
    titleVi: 'Thương hiệu mới bắt chước bạn',
    descVi: 'Một thương hiệu mới ra mắt đúng vị trí khách đang nhận thức về bạn, giá rẻ hơn 10%.',
    lessonVi: 'Điểm khác biệt dễ sao chép thì không bền; nhận biết cao và kênh phủ rộng là hàng rào bảo vệ.',
    persistent: true,
    entrant: true,
  },
  {
    id: 'cost_up',
    titleVi: 'Giá nguyên liệu tăng 10%',
    descVi: 'Giá vốn mỗi đơn vị tăng 10% và giữ nguyên các quý sau.',
    lessonVi: 'Thương hiệu định vị bằng giá trị có thể chuyển phần tăng chi phí sang giá; thương hiệu cạnh tranh bằng giá rẻ thì không.',
    persistent: true,
    costMult: 1.1,
  },
  {
    id: 'trend',
    titleVi: 'Xu hướng tiêu dùng dịch chuyển',
    descVi: 'Khách ở mọi phân khúc đòi hỏi cao hơn về “{A1}”: điểm lý tưởng dịch lên 0,8 điểm.',
    lessonVi: 'Định vị không đứng yên: theo dõi điểm lý tưởng và tái định vị trước đối thủ.',
    persistent: true,
    idealShift: [0.8, 0],
  },
  {
    id: 'channel_fee',
    titleVi: 'Kênh hiện đại và sàn tăng phí',
    descVi: 'Chuỗi hiện đại tăng chiết khấu 3 điểm %, sàn TMĐT tăng phí 4 điểm % (như các đợt tăng phí sàn năm 2026).',
    lessonVi: 'Biên kênh là một phần của Place: tính lại cơ cấu kênh khi phí thay đổi.',
    persistent: true,
    marginAdd: { modern: 3, online: 4 },
  },
  {
    id: 'media_cost',
    titleVi: 'Giá quảng cáo tăng 25%',
    descVi: 'Mùa cao điểm quảng cáo: cùng một khoản tiền chỉ mua được 80% lượng hiển thị.',
    lessonVi: 'Nhận biết có tính tích lũy: giảm chi một quý không mất hết, nhưng cắt dài hạn sẽ trôi.',
    persistent: false,
    mediaCostMult: 0.8,
  },
  {
    id: 'low_emission',
    titleVi: 'Vùng phát thải thấp ở nội đô',
    descVi: 'Hà Nội thí điểm hạn chế xe máy xăng theo khung giờ trong Vành đai 1 từ 1/7/2026: nhu cầu xe điện của người đi làm nội đô tăng 35%, các nhóm khác tăng 10%.',
    lessonVi: 'Chính sách có thể làm một phân khúc lớn lên rất nhanh; định vị sẵn ở đó trước khi chính sách có hiệu lực là lợi thế.',
    persistent: true,
    potentialMult: 1.1,
    segmentMult: { urban: 1.23 },
    industries: ['ebike'],
  },
];

export const EVENT_MAP = Object.fromEntries(EVENTS.map((e) => [e.id, e])) as Record<string, MarketEvent>;

export const eventsFor = (id: IndustryId) => EVENTS.filter((e) => !e.industries || e.industries.includes(id));

export const eventText = (ind: IndustryModel, text: string) =>
  text.replace('{A1}', ind.attrs[0].titleVi).replace('{A2}', ind.attrs[1].titleVi);

export const STP_SOURCES: { label: string; url: string; noteVi: string }[] = [
  {
    label: 'VOV: Xe máy điện chiếm gần 28% doanh số (29/08/2026)',
    url: 'https://vov.vn/o-to-xe-may/xe-may-dien-chiem-gan-28-doanh-so-thi-truong-viet-phan-chia-lai-thi-phan-post1327209.vov',
    noteVi: '7 tháng đầu 2026: 513.742 xe điện hai bánh, tăng 97,2%, chiếm 27,7% tổng doanh số (theo MotorcyclesData).',
  },
  {
    label: 'Báo Quốc tế: Hà Nội thí điểm cấm xe máy xăng theo khung giờ từ 1/7/2026',
    url: 'https://baoquocte.vn/ha-noi-thi-diem-cam-xe-may-xang-vao-9-phuong-phat-thai-thap-theo-khung-gio-tu-ngay-172026-335795.html',
    noteVi: 'Thí điểm vùng phát thải thấp ở 9 phường trong Vành đai 1, mở rộng ra Vành đai 2 từ 2028 và Vành đai 3 đến 2030.',
  },
  {
    label: 'BigSeller: Cập nhật phí Shopee 2026 (21/05/2026)',
    url: 'https://www.bigseller.com/blog/articleDetails/4575/phi-shopee-2026-thay-doi-nhu-the-nao.htm',
    noteVi: 'Căn cứ cho biên kênh sàn TMĐT 20–29% giá trị đơn và sự kiện tăng phí sàn.',
  },
  {
    label: 'Ehrenberg-Bass Institute: Open-access reports',
    url: 'https://marketingscience.info/open-access-knowledge/open-access-reports',
    noteVi: 'Cơ sở cho việc nhân độ nhận biết (mental) với độ phủ kênh (physical) trong mô hình lựa chọn.',
  },
  {
    label: 'Kotler & Keller, Marketing Management (16th ed., Global Edition, Pearson)',
    url: 'https://www.pearson.com/en-gb/subject-catalog/p/marketing-management-global-edition/P200000004662',
    noteVi: 'Khung STP, POP/POD, tuyên bố định vị và tính nhất quán của phối thức 4P.',
  },
];
