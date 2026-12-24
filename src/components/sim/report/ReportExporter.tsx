import React, { useEffect, useState } from 'react';
import { AlertCircle, ChevronDown, FileSpreadsheet, FileText, Globe, Loader2, Printer } from 'lucide-react';
import { useTranslation } from '../../../i18n';
import type { ExportFormat } from './exportFile';
import type { ReportAuthor, SimReportDoc } from './types';

const EMPTY: ReportAuthor = { name: '', studentId: '', className: '', reflection: '' };
const inputCls = 'w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-xs';

/** Xem trước báo cáo và lưu về máy người dùng. Không gửi hay lưu gì trên website. */
export const ReportExporter: React.FC<{ doc: SimReportDoc; reflectionHint: string }> = ({ doc, reflectionHint }) => {
  const { tx } = useTranslation();
  const [html, setHtml] = useState('');
  const [busy, setBusy] = useState<'print' | ExportFormat | null>(null);
  const [error, setError] = useState('');
  const [saved, setSaved] = useState('');
  const [author, setAuthor] = useState<ReportAuthor>(EMPTY);
  const [showAuthor, setShowAuthor] = useState(false);

  useEffect(() => {
    let active = true;
    setSaved('');
    setError('');
    void import('./html').then((view) => {
      if (active) setHtml(`<style>${view.REPORT_CSS}</style><div class="simrep">${view.reportBodyHtml(doc)}</div>`);
    });
    return () => {
      active = false;
    };
  }, [doc]);

  const run = async (kind: NonNullable<typeof busy>, job: () => Promise<void>) => {
    setBusy(kind);
    setError('');
    setSaved('');
    try {
      await job();
    } catch {
      setError(
        tx({
          vi: 'Không tạo được file. Hãy thử lại hoặc chọn định dạng khác.',
          en: 'The file could not be created. Try again or choose another format.',
          zh: '文件生成失败，请重试或选择其他格式。',
        }),
      );
    } finally {
      setBusy(null);
    }
  };

  const finalDoc = async (d: SimReportDoc) => (await import('./html')).withAuthor(d, author);
  const download = (format: ExportFormat) =>
    run(format, async () => {
      const { downloadReport } = await import('./exportFile');
      setSaved(await downloadReport(await finalDoc(doc), format));
    });
  const print = () =>
    run('print', async () => {
      const { printReport } = await import('./exportFile');
      printReport(await finalDoc(doc));
    });

  const formats: { id: ExportFormat | 'print'; label: string; hint: string; icon: React.ReactNode; onClick: () => void }[] = [
    { id: 'docx', label: 'Word', hint: tx({ vi: 'sửa tiếp, nộp bài', en: 'edit, submit', zh: '可编辑、可提交' }), icon: <FileText className="w-4 h-4 text-sky-700" />, onClick: () => void download('docx') },
    { id: 'print', label: 'PDF', hint: tx({ vi: 'chọn “Lưu dưới dạng PDF”', en: 'choose “Save as PDF”', zh: '选择“另存为 PDF”' }), icon: <Printer className="w-4 h-4 text-rose-600" />, onClick: () => void print() },
    { id: 'xlsx', label: 'Excel', hint: tx({ vi: 'bảng số liệu', en: 'data tables', zh: '数据表格' }), icon: <FileSpreadsheet className="w-4 h-4 text-emerald-700" />, onClick: () => void download('xlsx') },
    { id: 'html', label: 'HTML', hint: tx({ vi: 'mở bằng trình duyệt', en: 'open in a browser', zh: '浏览器打开' }), icon: <Globe className="w-4 h-4 text-amber-600" />, onClick: () => void download('html') },
  ];

  return (
    <>
      {error && (
        <div role="alert" className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs font-semibold text-rose-700 flex items-start gap-2">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}
      <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3">
        <button type="button" aria-expanded={showAuthor} onClick={() => setShowAuthor((v) => !v)} className="text-xs font-bold text-ink-700 inline-flex items-center gap-1">
          <ChevronDown className={`w-3.5 h-3.5 transition-transform ${showAuthor ? 'rotate-180' : ''}`} />
          {tx({ vi: 'Thêm tên, lớp và nhận định của bạn (tùy chọn)', en: 'Add your name, class and own reflection (optional)', zh: '添加姓名、班级与自评（选填）' })}
        </button>
        {showAuthor && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            <input className={inputCls} maxLength={120} value={author.name} onChange={(e) => setAuthor({ ...author, name: e.target.value })} placeholder={tx({ vi: 'Họ tên hoặc tên nhóm', en: 'Name or team', zh: '姓名或小组' })} aria-label={tx({ vi: 'Họ tên hoặc tên nhóm', en: 'Name or team', zh: '姓名或小组' })} />
            <input className={inputCls} maxLength={60} value={author.studentId} onChange={(e) => setAuthor({ ...author, studentId: e.target.value })} placeholder={tx({ vi: 'Mã số sinh viên', en: 'Student ID', zh: '学号' })} aria-label={tx({ vi: 'Mã số sinh viên', en: 'Student ID', zh: '学号' })} />
            <input className={inputCls} maxLength={120} value={author.className} onChange={(e) => setAuthor({ ...author, className: e.target.value })} placeholder={tx({ vi: 'Lớp, học phần', en: 'Class, course', zh: '班级、课程' })} aria-label={tx({ vi: 'Lớp, học phần', en: 'Class, course', zh: '班级、课程' })} />
            <textarea
              className={`${inputCls} sm:col-span-3`}
              rows={3}
              maxLength={5000}
              value={author.reflection}
              onChange={(e) => setAuthor({ ...author, reflection: e.target.value })}
              placeholder={reflectionHint}
              aria-label={tx({ vi: 'Nhận định của bạn', en: 'Your reflection', zh: '你的自评' })}
            />
            <p className="sm:col-span-3 text-[11px] text-ink-500">
              {tx({ vi: 'Phần này chỉ đi vào file bạn tải về và mất khi đóng trang.', en: 'This only goes into the files you download and is gone when you close the page.', zh: '此内容仅写入你下载的文件，关闭页面后即清除。' })}
            </p>
          </div>
        )}
        <div className="space-y-1.5">
          <div className="text-xs font-extrabold text-ink-900">{tx({ vi: 'Lưu về máy', en: 'Save to your device', zh: '保存到设备' })}</div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
            {formats.map((f) => (
              <button
                key={f.id}
                type="button"
                disabled={busy !== null}
                onClick={f.onClick}
                className="px-3 py-2.5 rounded-xl border border-slate-200 bg-white hover:border-brand-500 disabled:opacity-50 text-left flex items-center gap-2"
              >
                {busy === f.id ? <Loader2 className="w-4 h-4 animate-spin shrink-0" /> : <span className="shrink-0">{f.icon}</span>}
                <span className="min-w-0">
                  <span className="block text-xs font-bold text-ink-900">{f.label}</span>
                  <span className="block text-[10.5px] text-ink-500 leading-snug">{f.hint}</span>
                </span>
              </button>
            ))}
          </div>
          <p role="status" className="text-[11.5px] font-semibold text-emerald-700 break-all">
            {saved && `${tx({ vi: 'Đã gửi vào thư mục tải xuống của bạn:', en: 'Sent to your downloads folder:', zh: '已保存到下载文件夹：' })} ${saved}`}
          </p>
        </div>
      </div>

      {/* Nội dung do buildReport sinh ra, mọi chuỗi đã qua esc(). */}
      <div
        tabIndex={0}
        role="region"
        aria-label={tx({ vi: 'Xem trước báo cáo', en: 'Report preview', zh: '报告预览' })}
        className="max-h-[75vh] overflow-y-auto rounded-xl border border-slate-200 p-4 sm:p-6"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </>
  );
};
