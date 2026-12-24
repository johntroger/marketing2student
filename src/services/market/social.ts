/**
 * Số liệu mạng xã hội Việt Nam theo năm, nguồn DataReportal (báo cáo Digital 2027: Vietnam).
 * Cách cập nhật khi có báo cáo năm mới: docs/MARKET_DATA.md. Không điền số chưa có nguồn.
 */
import type { LocalText, MarketSource } from './ecommerce';

export const SOCIAL_META = {
  period: { month: 10, year: 2026 },
  verifiedAt: '2026-12-24',
  nextUpdate: { vi: 'Khoảng cuối năm 2027', en: 'Around late 2027', zh: '预计 2027 年底' } as LocalText,
};

/** Đơn vị triệu; share là % dân số. */
export const DIGITAL_KPIS = {
  internet: { value: 89.1, share: 87.1 },
  social: { value: 99.7, share: 97.5 },
  mobile: { value: 138, share: 135 },
};

/** GWI, quý II/2026: % người dùng internet từ 16 tuổi nói có dùng nền tảng trong tháng qua. */
export const PLATFORM_USE: { name: string; share: number }[] = [
  { name: 'Facebook', share: 83.2 },
  { name: 'Zalo', share: 80.8 },
  { name: 'TikTok', share: 77.6 },
  { name: 'YouTube', share: 72.4 },
  { name: 'Messenger', share: 70.0 },
  { name: 'Instagram', share: 45.4 },
  { name: 'Telegram', share: 25.8 },
  { name: 'X', share: 25.5 },
  { name: 'Threads', share: 22.1 },
  { name: 'Pinterest', share: 19.3 },
  { name: 'LinkedIn', share: 10.3 },
];

const AD_REACH: LocalText = { vi: 'Tệp quảng cáo', en: 'Ad reach', zh: '广告覆盖' };

/** Đơn vị triệu; change là % so với một năm trước, theo báo cáo. */
export const PLATFORM_REACH: { name: string; value: number; change: number; measure: LocalText }[] = [
  { name: 'TikTok', value: 99.7, change: 31.1, measure: { vi: 'Tệp quảng cáo, từ 18 tuổi', en: 'Ad reach, aged 18+', zh: '广告覆盖，18 岁以上' } },
  { name: 'Zalo', value: 81.3, change: 3.8, measure: { vi: 'Người dùng hằng tháng', en: 'Monthly active users', zh: '月活跃用户' } },
  { name: 'Facebook', value: 77.6, change: -1.8, measure: AD_REACH },
  { name: 'YouTube', value: 63.9, change: 2.9, measure: AD_REACH },
  { name: 'LinkedIn', value: 13.0, change: 30.0, measure: { vi: 'Thành viên đã đăng ký', en: 'Registered members', zh: '注册会员' } },
  { name: 'Instagram', value: 12.2, change: 4.7, measure: AD_REACH },
  { name: 'Threads', value: 7.2, change: 54.8, measure: AD_REACH },
];

export const SOCIAL_SOURCES: MarketSource[] = [
  {
    name: {
      vi: 'DataReportal, Digital 2027: Vietnam (cùng Meltwater và We Are Social)',
      en: 'DataReportal, Digital 2027: Vietnam (with Meltwater and We Are Social)',
      zh: 'DataReportal，Digital 2027: Vietnam（与 Meltwater、We Are Social 合作）',
    },
    url: 'https://datareportal.com/reports/digital-2027-vietnam',
    published: '2026-11-05',
  },
];

/** Dân số Việt Nam tháng 10/2026, triệu người, và tỷ trọng theo tuổi, giới tính (%). Nguồn: Liên Hợp Quốc qua DataReportal. */
export const POPULATION = {
  total: 102,
  ages: { '13-17': 8.1, '18-24': 9.4, '25-34': 13.8, '35-44': 16.6, '45-54': 12.8, '55-64': 10.6, '65+': 9.9 },
  gender: { all: 100, female: 51, male: 49 },
};
