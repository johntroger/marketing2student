/**
 * Số liệu bán lẻ và tiêu dùng Việt Nam theo tháng, nguồn Cục Thống kê (nso.gov.vn).
 * Cách cập nhật mỗi tháng: docs/MARKET_DATA.md. Không điền số chưa có nguồn.
 */
import type { LocalText, MarketSource } from './ecommerce';

export const CONSUMER_META = {
  period: { month: 11, year: 2026 },
  verifiedAt: '2026-12-24',
  nextUpdate: { vi: 'Khoảng đầu tháng 1/2027', en: 'Around early January 2027', zh: '预计 2027 年 1 月上旬' } as LocalText,
};

/**
 * Tổng mức bán lẻ hàng hóa và doanh thu dịch vụ tiêu dùng, nghìn tỷ đồng, giá hiện hành.
 * Là số ước tính công bố trong báo cáo của chính tháng đó; mom và yoy là % do Cục Thống kê công bố.
 */
export const RETAIL_BY_MONTH: { month: number; year: number; value: number; mom: number; yoy: number }[] = [
  { month: 6, year: 2026, value: 665.6, mom: 1.1, yoy: 14.8 },
  { month: 7, year: 2026, value: 669.1, mom: 0.9, yoy: 14.5 },
  { month: 8, year: 2026, value: 679.8, mom: 1.6, yoy: 14.9 },
  { month: 9, year: 2026, value: 690.6, mom: 1.7, yoy: 14.1 },
  { month: 10, year: 2026, value: 695.5, mom: 1.0, yoy: 14.7 },
  { month: 11, year: 2026, value: 718.0, mom: 2.3, yoy: 16.7 },
];

/** Từ đầu năm đến hết tháng của kỳ dữ liệu. realChange đã loại trừ yếu tố giá. */
export const RETAIL_YTD = { value: 7343.0, change: 13.9, realChange: 8.4, realChangeBefore: 6.8 };

/** Từ đầu năm, nghìn tỷ đồng và % so với cùng kỳ. */
export const RETAIL_GROUPS: { id: string; label: LocalText; value: number; change: number }[] = [
  { id: 'goods', label: { vi: 'Bán lẻ hàng hóa', en: 'Retail goods', zh: '商品零售' }, value: 5522.6, change: 13.2 },
  { id: 'catering', label: { vi: 'Lưu trú, ăn uống', en: 'Accommodation & dining', zh: '住宿与餐饮' }, value: 938.0, change: 17.3 },
  { id: 'other', label: { vi: 'Dịch vụ khác', en: 'Other services', zh: '其他服务' }, value: 785.3, change: 14.2 },
  { id: 'travel', label: { vi: 'Du lịch lữ hành', en: 'Travel & tours', zh: '旅行社服务' }, value: 97.1, change: 18.5 },
];

export const CONSUMER_KPIS = {
  /** Chỉ số giá tiêu dùng, %. */
  cpi: { yoy: 3.14, mom: -1.41 },
  /** Khách quốc tế, triệu lượt. */
  visitors: { value: 2.02, yoy: 2.1, ytd: 21.6, ytdChange: 12.6 },
};

export const CONSUMER_SOURCES: MarketSource[] = [
  {
    name: {
      vi: 'Cục Thống kê: Báo cáo tình hình kinh tế - xã hội tháng Mười một và 11 tháng năm 2026',
      en: 'National Statistics Office of Vietnam: socio-economic report, November and first 11 months of 2026',
      zh: '越南国家统计局：2026 年 11 月及前 11 个月社会经济形势报告',
    },
    url: 'https://www.nso.gov.vn/bai-top/2026/12/bao-cao-tinh-hinh-kinh-te-xa-hoi-thang-muoi-mot-va-11-thang-nam-2026/',
    published: '2026-12-03',
  },
  {
    name: {
      vi: 'Việt Báo: Sức mua nội địa tăng tốc (dẫn số liệu Cục Thống kê theo nhóm dịch vụ)',
      en: 'Viet Bao: domestic demand picks up (citing National Statistics Office figures by service group)',
      zh: 'Viet Bao：内需加速增长（引用越南国家统计局分类数据）',
    },
    url: 'https://vietbao.vn/suc-mua-noi-dia-tang-toc-dich-vu-tro-thanh-dong-luc-moi-618157.html',
    published: '2026-12-06',
  },
];
