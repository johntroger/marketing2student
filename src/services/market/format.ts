import type { SupportedLanguage as Language } from '../../i18n';

const LOCALE: Record<Language, string> = { vi: 'vi-VN', en: 'en-GB', zh: 'zh-CN' };
const VN_TIME = 'Asia/Ho_Chi_Minh';

export function formatNumber(value: number, lang: Language, digits = 1, minDigits = 0): string {
  return new Intl.NumberFormat(LOCALE[lang], { minimumFractionDigits: minDigits, maximumFractionDigits: digits }).format(value);
}

export function formatChange(value: number, lang: Language, digits = 1): string {
  return `${value > 0 ? '+' : value < 0 ? '−' : ''}${formatNumber(Math.abs(value), lang, digits)}%`;
}

/** Nhận YYYY-MM-DD. */
export function formatDay(date: string, lang: Language, withYear = true): string {
  // Trình duyệt viết ngày/tháng tiếng Việt là 24-12; giữ 24/12 cho thống nhất.
  if (lang === 'vi' && !withYear) return `${date.slice(8, 10)}/${date.slice(5, 7)}`;
  return new Intl.DateTimeFormat(LOCALE[lang], {
    day: '2-digit',
    month: '2-digit',
    ...(withYear ? { year: 'numeric' } : {}),
    timeZone: 'UTC',
  }).format(new Date(`${date}T00:00:00Z`));
}

/** Giờ Việt Nam. */
export function formatClock(iso: string, lang: Language): string {
  return new Intl.DateTimeFormat(LOCALE[lang], { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: VN_TIME }).format(new Date(iso));
}

export function formatVnDate(iso: string, lang: Language): string {
  return new Intl.DateTimeFormat(LOCALE[lang], { day: '2-digit', month: '2-digit', year: 'numeric', timeZone: VN_TIME }).format(new Date(iso));
}

export function formatQuarter(quarter: number, year: number, lang: Language): string {
  if (lang === 'vi') return `Quý ${['I', 'II', 'III', 'IV'][quarter - 1]}/${year}`;
  if (lang === 'zh') return `${year} 年第${['一', '二', '三', '四'][quarter - 1]}季度`;
  return `Q${quarter} ${year}`;
}

export function formatMonth(month: number, year: number, lang: Language): string {
  if (lang === 'vi') return `Tháng ${month}/${year}`;
  if (lang === 'zh') return `${year} 年 ${month} 月`;
  return new Intl.DateTimeFormat('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(Date.UTC(year, month - 1, 1)));
}

/** Nhận số tính bằng triệu; tiếng Trung đổi sang 万. */
export function formatMillions(value: number, lang: Language, digits = 1): string {
  if (lang === 'zh') return `${formatNumber(value * 100, lang, 0)} 万`;
  return `${formatNumber(value, lang, digits)} ${lang === 'vi' ? 'triệu' : 'million'}`;
}
