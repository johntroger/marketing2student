import type { LocalText } from './ecommerce';

/**
 * Dịp mua sắm và lễ trong năm. Ngày âm lịch đã đổi sang dương lịch, tính tới hết 2028: thêm năm mới vào `dates`.
 * `leadWeeks`: nên bắt đầu làm nội dung trước bao nhiêu tuần, là gợi ý của Marketing2Student.
 */
export interface Season {
  id: string;
  label: LocalText;
  /** MM-DD nếu cố định theo dương lịch, hoặc danh sách ngày đầy đủ. */
  day?: string;
  dates?: string[];
  leadWeeks: number;
  /** Từ khóa tiếng Việt để xem lịch sử tìm kiếm. */
  keywords: string[];
}

export const SEASONS: Season[] = [
  { id: 'tet', label: { vi: 'Tết Nguyên đán', en: 'Lunar New Year (Tet)', zh: '越南春节' }, dates: ['2027-02-06', '2028-01-26'], leadWeeks: 8, keywords: ['quà tết', 'giỏ quà tết'] },
  { id: 'wealth', label: { vi: 'Vía Thần Tài', en: 'God of Wealth Day', zh: '财神日' }, dates: ['2027-02-15', '2028-02-04'], leadWeeks: 3, keywords: ['vía thần tài'] },
  { id: 'valentine', label: { vi: 'Lễ Tình nhân', en: "Valentine's Day", zh: '情人节' }, day: '02-14', leadWeeks: 5, keywords: ['quà valentine'] },
  { id: 'women', label: { vi: 'Quốc tế Phụ nữ 8/3', en: "International Women's Day", zh: '国际妇女节' }, day: '03-08', leadWeeks: 5, keywords: ['quà 8/3'] },
  { id: 'april30', label: { vi: 'Nghỉ lễ 30/4 và 1/5', en: '30 April and 1 May holidays', zh: '4 月 30 日与 5 月 1 日假期' }, day: '04-30', leadWeeks: 8, keywords: ['du lịch 30/4'] },
  { id: 'children', label: { vi: 'Quốc tế Thiếu nhi 1/6', en: "Children's Day", zh: '儿童节' }, day: '06-01', leadWeeks: 4, keywords: ['quà 1/6'] },
  { id: 'school', label: { vi: 'Mùa tựu trường', en: 'Back to school', zh: '开学季' }, day: '09-05', leadWeeks: 8, keywords: ['balo học sinh', 'đồ dùng học tập'] },
  { id: 'vulan', label: { vi: 'Lễ Vu Lan', en: 'Vu Lan Festival', zh: '盂兰节' }, dates: ['2027-08-16', '2028-09-03'], leadWeeks: 4, keywords: ['quà vu lan'] },
  { id: 'midautumn', label: { vi: 'Tết Trung thu', en: 'Mid-Autumn Festival', zh: '中秋节' }, dates: ['2027-09-15', '2028-10-03'], leadWeeks: 8, keywords: ['bánh trung thu'] },
  { id: 'vnwomen', label: { vi: 'Phụ nữ Việt Nam 20/10', en: "Vietnamese Women's Day", zh: '越南妇女节' }, day: '10-20', leadWeeks: 5, keywords: ['quà 20/10'] },
  { id: 'sale1111', label: { vi: 'Ngày hội mua sắm 11.11', en: '11.11 shopping day', zh: '双十一' }, day: '11-11', leadWeeks: 5, keywords: ['sale 11.11'] },
  { id: 'teacher', label: { vi: 'Ngày Nhà giáo 20/11', en: "Teachers' Day", zh: '越南教师节' }, day: '11-20', leadWeeks: 4, keywords: ['quà 20/11'] },
  { id: 'blackfriday', label: { vi: 'Black Friday', en: 'Black Friday', zh: '黑色星期五' }, dates: ['2027-11-26', '2028-11-24'], leadWeeks: 6, keywords: ['black friday'] },
  { id: 'christmas', label: { vi: 'Giáng sinh', en: 'Christmas', zh: '圣诞节' }, day: '12-25', leadWeeks: 7, keywords: ['quà giáng sinh', 'trang trí noel'] },
];

const DAY = 86_400_000;

/** Các dịp sắp tới, gần nhất trước. `today` là YYYY-MM-DD theo giờ Việt Nam. */
export function upcomingSeasons(today: string, limit: number) {
  const year = Number(today.slice(0, 4));
  return SEASONS.flatMap((season) => {
    const dates = season.dates ?? [year, year + 1].map((y) => `${y}-${season.day}`);
    const date = dates.find((d) => d >= today);
    if (!date) return [];
    const start = new Date(Date.parse(date) - season.leadWeeks * 7 * DAY).toISOString().slice(0, 10);
    return [{ season, date, start, daysLeft: Math.round((Date.parse(date) - Date.parse(today)) / DAY), started: start <= today }];
  })
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(0, limit);
}
