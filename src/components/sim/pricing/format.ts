import { tx } from '../../../i18n/i18nService';

const nf0 = new Intl.NumberFormat('vi-VN', { maximumFractionDigits: 0 });

/** Exact price, e.g. "49.000đ" or "1.490.000đ": charm endings must stay visible. */
export function fmtPrice(value: number): string {
  if (!Number.isFinite(value)) return '–';
  return `${nf0.format(Math.round(value))}${tx({ vi: 'đ', en: ' VND', zh: ' 盾' })}`;
}
