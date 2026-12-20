import { tx } from '../../../i18n/i18nService';

const nf0 = new Intl.NumberFormat('vi-VN', { maximumFractionDigits: 0 });
const nf1 = new Intl.NumberFormat('vi-VN', { maximumFractionDigits: 1 });
const nf2 = new Intl.NumberFormat('vi-VN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

/** Million VND → "1.234 Tr" (or "1,2 tỷ" from 1.000 Tr). */
export function fmtM(valueM: number, digits: 0 | 1 = 0): string {
  if (!Number.isFinite(valueM)) return '–';
  if (Math.abs(valueM) >= 1000) {
    return `${nf1.format(valueM / 1000)} ${tx({ vi: 'tỷ', en: 'B', zh: '十亿' })}`;
  }
  return `${(digits === 1 ? nf1 : nf0).format(valueM)} ${tx({ vi: 'Tr', en: 'M', zh: '百万' })}`;
}

export function fmtVnd(value: number): string {
  if (!Number.isFinite(value)) return '–';
  if (Math.abs(value) >= 1_000_000) {
    return `${nf1.format(value / 1_000_000)} ${tx({ vi: 'tr đ', en: 'M VND', zh: '百万盾' })}`;
  }
  if (Math.abs(value) >= 1000) {
    return `${nf0.format(value / 1000)}k ${tx({ vi: 'đ', en: 'VND', zh: '盾' })}`;
  }
  return `${nf0.format(value)} ${tx({ vi: 'đ', en: 'VND', zh: '盾' })}`;
}

export function fmtX(value: number): string {
  if (!Number.isFinite(value)) return '–';
  return `${nf2.format(value)}x`;
}

export function fmtPct(value: number, digits: 0 | 1 | 2 = 0): string {
  if (!Number.isFinite(value)) return '–';
  return `${(digits === 2 ? nf2 : digits === 1 ? nf1 : nf0).format(value)}%`;
}

export function fmtNum(value: number): string {
  return nf0.format(value);
}
