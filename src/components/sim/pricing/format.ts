import { getLanguage, tx } from '../../../i18n/i18nService';

const localeFor = () => {
  const lang = getLanguage();
  return lang === 'zh' ? 'zh-CN' : lang === 'en' ? 'en-US' : 'vi-VN';
};

/** Exact price, e.g. "49.000đ" or "1.490.000đ": charm endings must stay visible. */
export function fmtPrice(value: number): string {
  if (!Number.isFinite(value)) return '–';
  return `${new Intl.NumberFormat(localeFor(), { maximumFractionDigits: 0 }).format(Math.round(value))}${tx({ vi: 'đ', en: ' VND', zh: ' 盾' })}`;
}
