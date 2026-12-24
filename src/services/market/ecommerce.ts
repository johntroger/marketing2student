/**
 * Số liệu thương mại điện tử Việt Nam theo quý, nguồn Metric (metric.vn) qua các bài đã công bố.
 * Cách cập nhật khi có báo cáo quý mới: docs/MARKET_DATA.md. Không điền số chưa có nguồn.
 */
export interface LocalText {
  vi: string;
  en: string;
  zh: string;
}

export interface MarketSource {
  name: LocalText;
  url: string;
  /** YYYY-MM-DD */
  published: string;
}

export const ECOMMERCE_META = {
  period: { quarter: 3, year: 2026 },
  /** Ngày đối chiếu lại số liệu với nguồn. */
  verifiedAt: '2026-12-24',
  nextUpdate: { vi: 'Khoảng cuối tháng 1/2027', en: 'Around late January 2027', zh: '预计 2027 年 1 月下旬' } as LocalText,
};

/** GMV tính bằng nghìn tỷ đồng, gộp 4 sàn Shopee, TikTok Shop, Lazada, Tiki. */
export const GMV_BY_QUARTER: { quarter: number; year: number; gmv: number; forecast?: boolean }[] = [
  { quarter: 1, year: 2026, gmv: 148.58 },
  { quarter: 2, year: 2026, gmv: 143.01 },
  { quarter: 3, year: 2026, gmv: 150.4 },
  { quarter: 4, year: 2026, gmv: 165.5, forecast: true },
];

/** So với cùng kỳ năm trước, đơn vị %. */
export const ECOMMERCE_KPIS = {
  gmv: { value: 150.4, change: 45.16 },
  units: { value: 1089.1, change: 10.13 },
  shops: { value: 470.3, change: -2.47 },
  gapPoints: { before: 15, now: 1 },
  nineMonthGmv: { value: 442, change: 44.47 },
  mall: { shopShare: 3.54, gmvShare: 36.8 },
};

/** Tỷ trọng doanh số theo mức giá, %. Nhóm giữa là phần còn lại của 100%. */
export const PRICE_SEGMENTS: { id: string; label: LocalText; before: number; now: number }[] = [
  { id: 'low', label: { vi: 'Dưới 200.000 đồng', en: 'Under VND 200,000', zh: '20 万越南盾以下' }, before: 50.1, now: 42.2 },
  { id: 'mid', label: { vi: '200.000 đến 1 triệu đồng', en: 'VND 200,000 to 1 million', zh: '20 万至 100 万越南盾' }, before: 35.4, now: 38.8 },
  { id: 'high', label: { vi: 'Trên 1 triệu đồng', en: 'Over VND 1 million', zh: '100 万越南盾以上' }, before: 14.5, now: 19.0 },
];

/** Ba ngành hàng có doanh số lớn nhất quý, nghìn tỷ đồng. */
export const TOP_CATEGORIES: { id: string; label: LocalText; gmv: number }[] = [
  { id: 'beauty', label: { vi: 'Làm đẹp', en: 'Beauty', zh: '美妆' }, gmv: 24.38 },
  { id: 'home', label: { vi: 'Nhà cửa & Đời sống', en: 'Home & Living', zh: '家居生活' }, gmv: 20.04 },
  { id: 'womenswear', label: { vi: 'Thời trang nữ', en: "Women's Fashion", zh: '女装' }, gmv: 17.47 },
];

export const FASTEST_CATEGORY = {
  label: { vi: 'Bách hóa & Thực phẩm', en: 'Grocery & Food', zh: '日用百货与食品' } as LocalText,
  change: 80.6,
};

/** Sàn dẫn đầu ở một số ngành hàng, % doanh số ngành. */
export const CATEGORY_LEADERS: { platform: 'TikTok Shop' | 'Shopee'; label: LocalText; share: number }[] = [
  { platform: 'Shopee', label: { vi: 'Điện thoại & Máy tính bảng', en: 'Phones & Tablets', zh: '手机与平板' }, share: 72.1 },
  { platform: 'TikTok Shop', label: { vi: 'Thời trang nam', en: "Men's Fashion", zh: '男装' }, share: 68.1 },
  { platform: 'TikTok Shop', label: { vi: 'Thời trang nữ', en: "Women's Fashion", zh: '女装' }, share: 64.5 },
  { platform: 'Shopee', label: { vi: 'Điện gia dụng', en: 'Home Appliances', zh: '家用电器' }, share: 61.8 },
  { platform: 'Shopee', label: { vi: 'Nhà cửa & Đời sống', en: 'Home & Living', zh: '家居生活' }, share: 53.1 },
];

export const ECOMMERCE_SOURCES: MarketSource[] = [
  {
    name: {
      vi: 'Metric: Toàn cảnh thị trường sàn bán lẻ trực tuyến quý III/2026 (Brands Vietnam)',
      en: 'Metric: Vietnam online retail platforms, Q3 2026 (Brands Vietnam)',
      zh: 'Metric：2026 年第三季度越南线上零售平台概览（Brands Vietnam）',
    },
    url: 'https://www.brandsvietnam.com/congdong/topic/metric-bao-cao-toan-canh-thi-truong-san-ban-le-truc-tuyen-quy-iii-2026-du-bao-quy-iv-2026',
    published: '2026-10-29',
  },
  {
    name: {
      vi: 'Người Quan Sát: Người Việt mua online hơn 1 tỷ sản phẩm trong 3 tháng (dẫn số liệu Metric)',
      en: 'Nguoi Quan Sat: over 1 billion products bought online in 3 months (citing Metric)',
      zh: 'Nguoi Quan Sat：三个月线上购买逾 10 亿件商品（引用 Metric 数据）',
    },
    url: 'https://nguoiquansat.vn/nguoi-viet-mua-online-hon-1-ty-san-pham-trong-3-thang-327273.html',
    published: '2026-11-10',
  },
];
