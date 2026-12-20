import React, { useState } from 'react';
import { Check, Copy, Download } from 'lucide-react';

interface Props {
  text: string;
  fileName: string;
  isEn: boolean;
  isZh?: boolean;
}

/** Nút sao chép và tải câu trả lời về file Markdown. */
export const AnswerActions: React.FC<Props> = ({ text, fileName, isEn, isZh = false }) => {
  const tr = (vi: string, en: string, zh: string) => (isZh ? zh : isEn ? en : vi);
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Trình duyệt chặn clipboard: bỏ qua
    }
  };

  const download = () => {
    const blob = new Blob([text], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${fileName}.md`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const btn =
    'inline-flex items-center gap-1 px-2 py-1 rounded-lg border border-slate-200 bg-white text-[11px] font-bold text-ink-600 hover:border-brand-500 hover:text-brand-700';

  return (
    <div className="flex flex-wrap gap-1.5">
      <button type="button" onClick={copy} className={btn}>
        {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
        <span>{copied ? tr('Đã chép', 'Copied', '已复制') : tr('Sao chép', 'Copy', '复制')}</span>
      </button>
      <button type="button" onClick={download} className={btn}>
        <Download className="w-3.5 h-3.5" />
        <span>{tr('Tải .md', 'Download .md', '下载 .md')}</span>
      </button>
    </div>
  );
};

/** Hiển thị lỗi kèm nút mở cài đặt key khi cần. */
export const ErrorBox: React.FC<{ message: string }> = ({ message }) => (
  <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs sm:text-sm text-amber-900">{message}</div>
);

/** Dòng chờ AI trả lời, có đếm giây để người dùng biết hệ thống vẫn chạy. */
export const ThinkingRow: React.FC<{ isEn: boolean; isZh?: boolean; label?: string }> = ({ isEn, isZh = false, label }) => {
  const [secs, setSecs] = useState(0);
  React.useEffect(() => {
    const t = window.setInterval(() => setSecs((s) => s + 1), 1000);
    return () => window.clearInterval(t);
  }, []);
  return (
    <div className="flex items-center gap-2 text-xs text-ink-500">
      <span className="flex gap-1">
        <span className="w-1.5 h-1.5 rounded-full bg-brand-500 animate-bounce" />
        <span className="w-1.5 h-1.5 rounded-full bg-brand-500 animate-bounce [animation-delay:150ms]" />
        <span className="w-1.5 h-1.5 rounded-full bg-brand-500 animate-bounce [animation-delay:300ms]" />
      </span>
      <span>
        {label || (isZh ? 'AI 正在思考并生成回答' : isEn ? 'AI is thinking' : 'AI đang soạn câu trả lời')} · {secs}s
      </span>
    </div>
  );
};
