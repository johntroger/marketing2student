import React from 'react';
import { useTranslation } from '../i18n';

/** Khung chờ hoặc báo lỗi trong lúc tải nội dung của một mục. */
export const ContentDetailStatus: React.FC<{ onRetry?: () => void }> = ({ onRetry }) => {
  const { tx } = useTranslation();
  if (!onRetry) {
    return (
      <div className="space-y-3 animate-pulse" role="status" aria-label={tx({ vi: 'Đang tải nội dung', en: 'Loading content', zh: '正在加载内容' })}>
        {['w-3/4', 'w-full', 'w-11/12', 'w-full', 'w-5/6', 'w-full', 'w-2/3'].map((w, i) => (
          <div key={i} className={`h-4 rounded bg-slate-200 ${w}`} />
        ))}
      </div>
    );
  }
  return (
    <div role="alert" className="rounded-xl border border-rose-200 bg-rose-50 p-5 space-y-3 text-sm text-rose-800">
      <p>
        {tx({
          vi: 'Chưa tải được nội dung. Hãy kiểm tra kết nối mạng rồi thử lại.',
          en: 'Could not load the content. Check your connection and try again.',
          zh: '未能加载内容，请检查网络后重试。',
        })}
      </p>
      <button
        type="button"
        onClick={onRetry}
        className="px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold cursor-pointer"
      >
        {tx({ vi: 'Thử lại', en: 'Try again', zh: '重试' })}
      </button>
    </div>
  );
};
