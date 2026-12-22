import React from 'react';
import { Check, ChevronDown } from 'lucide-react';

const CheckBox: React.FC<{ on: boolean }> = ({ on }) => (
  <span
    className={`w-3.5 h-3.5 border rounded flex items-center justify-center shrink-0 transition-colors ${
      on ? 'border-brand-600 bg-brand-600 text-white' : 'border-slate-300 bg-white'
    }`}
  >
    {on && <Check className="w-2.5 h-2.5 stroke-[3]" />}
  </span>
);

/** Một dòng lựa chọn trong bộ lọc, kèm số mục khớp. */
export const OptionRow: React.FC<{
  on: boolean;
  label: React.ReactNode;
  count: number;
  onClick: () => void;
  title?: string;
}> = ({ on, label, count, onClick, title }) => {
  const disabled = !on && count === 0;
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={on}
      disabled={disabled}
      title={title}
      onClick={onClick}
      className={`w-full flex items-center gap-2 py-1 px-1.5 rounded-md text-left transition-colors ${
        on
          ? 'text-brand-700 font-bold bg-brand-50'
          : disabled
            ? 'text-slate-400 cursor-not-allowed'
            : 'text-ink-600 hover:bg-slate-50 hover:text-brand-600'
      }`}
    >
      <CheckBox on={on} />
      <span className="flex-1 min-w-0 truncate">{label}</span>
      <span
        className={`text-[10px] tabular-nums px-1.5 rounded-full ${
          on ? 'bg-brand-100 text-brand-700 font-bold' : 'text-ink-400'
        }`}
      >
        {count}
      </span>
    </button>
  );
};

/** Nhóm lọc mở/đóng được, có nút bỏ chọn cả nhóm. */
export const CollapsibleGroup: React.FC<{
  vi: string;
  en: string;
  zh: string;
  open: boolean;
  onToggle: () => void;
  selected?: number;
  onClear?: () => void;
  tx: <T,>(v: { vi: T; en: T; zh?: T }) => T;
  children: React.ReactNode;
  topBorder?: boolean;
}> = ({ vi, en, zh, open, onToggle, selected, onClear, tx, children, topBorder = true }) => (
  <div className={topBorder ? 'pt-3 border-t border-slate-200/80' : ''}>
    <div className="flex items-center justify-between gap-1 mb-1.5">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="flex items-center gap-1.5 text-left group flex-1 min-w-0"
      >
        <ChevronDown
          className={`w-3.5 h-3.5 text-ink-400 group-hover:text-brand-600 transition-transform shrink-0 ${
            open ? '' : '-rotate-90'
          }`}
        />
        <h4 className="text-[11px] font-extrabold uppercase tracking-wide text-ink-900 group-hover:text-brand-600 truncate">
          {tx({ vi, en, zh })}
        </h4>
        {selected ? (
          <span className="px-1.5 rounded-full bg-brand-600 text-white text-[9px] font-bold tabular-nums shrink-0">
            {selected}
          </span>
        ) : null}
      </button>
      {selected && onClear ? (
        <button
          type="button"
          onClick={onClear}
          className="text-[10px] font-semibold text-ink-500 hover:text-rose-600 shrink-0"
        >
          {tx({ vi: 'Bỏ chọn', en: 'Clear', zh: '清除' })}
        </button>
      ) : null}
    </div>
    {open && <div className="space-y-1 text-xs pt-0.5">{children}</div>}
  </div>
);
