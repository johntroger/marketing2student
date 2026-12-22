import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useTranslation } from '../../i18n';

/** Trang đầu, trang cuối và các trang quanh trang hiện tại; từ 7 trang trở xuống thì hiện đủ. */
export function buildPaginationRange(current: number, total: number): (number | '…')[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const pages: (number | '…')[] = [1];
  const left = Math.max(2, current - 1);
  const right = Math.min(total - 1, current + 1);
  if (left > 2) pages.push('…');
  for (let p = left; p <= right; p += 1) pages.push(p);
  if (right < total - 1) pages.push('…');
  pages.push(total);
  return pages;
}

const ARROW_CLASS = 'p-2 border border-slate-300 bg-white text-ink-600 rounded hover:bg-slate-50 disabled:opacity-40';

export const CatalogPagination: React.FC<{
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
}> = ({ page, totalPages, onChange }) => {
  const { tx } = useTranslation();
  if (totalPages <= 1) return null;
  return (
    <nav
      className="py-6 flex items-center justify-center gap-2 flex-wrap"
      aria-label={tx({ vi: 'Phân trang', en: 'Pagination', zh: '分页' })}
    >
      <button
        type="button"
        disabled={page <= 1}
        onClick={() => onChange(page - 1)}
        aria-label={tx({ vi: 'Trang trước', en: 'Previous page', zh: '上一页' })}
        className={ARROW_CLASS}
      >
        <ChevronLeft className="w-4 h-4" />
      </button>
      {buildPaginationRange(page, totalPages).map((item, i) =>
        item === '…' ? (
          <span key={`gap-${i}`} className="px-1 text-ink-400">
            …
          </span>
        ) : (
          <button
            key={item}
            type="button"
            onClick={() => onChange(item)}
            aria-current={page === item ? 'page' : undefined}
            className={`w-9 h-9 text-xs font-bold rounded transition-all ${
              page === item
                ? 'bg-brand-600 text-white shadow-xs'
                : 'bg-white border border-slate-300 text-ink-700 hover:bg-slate-50'
            }`}
          >
            {item}
          </button>
        ),
      )}
      <button
        type="button"
        disabled={page >= totalPages}
        onClick={() => onChange(page + 1)}
        aria-label={tx({ vi: 'Trang sau', en: 'Next page', zh: '下一页' })}
        className={ARROW_CLASS}
      >
        <ChevronRight className="w-4 h-4" />
      </button>
    </nav>
  );
};
