import React, { useEffect, useRef, useState } from 'react';
import { AlertCircle, ChevronDown, FileSpreadsheet, FileText, Globe, HardDriveDownload, Loader2, Printer, RotateCcw } from 'lucide-react';
import { useTranslation } from '../../../i18n';
import { SIM_REPORT_SECTION_ID } from '../SimShared';
import type { ExportFormat } from './exportFile';
import type { ReportAuthor, SimReportDoc } from './types';

const EMPTY: ReportAuthor = { name: '', studentId: '', className: '', reflection: '' };
const inputCls = 'w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-xs';

/**
 * Báo cáo phân tích bằng thuật toán, không cần AI key. Toàn bộ chạy trong trình duyệt: báo cáo và phần
 * thông tin người làm chỉ nằm trong bộ nhớ của trang, không gửi hay lưu ở đâu ngoài file người dùng tải về.
 */
export const SimReportPanel: React.FC<{
  /** Dựng báo cáo; mỗi lab tự import động adapter của mình. */
  getReport: () => Promise<SimReportDoc>;
  campaignDone: boolean;
  campaignActive: boolean;
}> = ({ getReport, campaignDone, campaignActive }) => {
  const { tx, lang } = useTranslation();
  const [doc, setDoc] = useState<SimReportDoc | null>(null);
  const [html, setHtml] = useState('');
  const [busy, setBusy] = useState<'build' | 'print' | ExportFormat | null>(null);
  const [error, setError] = useState('');
  const [saved, setSaved] = useState('');
  const [author, setAuthor] = useState<ReportAuthor>(EMPTY);
  const [showAuthor, setShowAuthor] = useState(false);
  const previewRef = useRef<HTMLDivElement>(null);

  // Báo cáo cũ không còn khớp khi đổi ngôn ngữ, mở chiến dịch mới hoặc vừa xong chiến dịch.
  useEffect(() => {
    setDoc(null);
    setSaved('');
    setError('');
  }, [lang, campaignDone, campaignActive]);

  const run = async (kind: NonNullable<typeof busy>, job: () => Promise<void>) => {
    setBusy(kind);
    setError('');
    setSaved('');
    try {
      await job();
    } catch {
      setError(
        tx({
          vi: 'Không tạo được báo cáo. Tải lại trang rồi thử lại (bài làm vẫn còn trên trình duyệt này); nếu một định dạng bị lỗi, hãy thử định dạng khác.',
          en: 'The report could not be created. Reload the page and try again (your work is kept in this browser); if one format fails, try another.',
          zh: '报告生成失败。请刷新页面后重试（作业仍保存在此浏览器中）；若某种格式失败，请尝试其他格式。',
        }),
      );
    } finally {
      setBusy(null);
    }
  };

  const build = () =>
    run('build', async () => {
      const [next, view] = await Promise.all([getReport(), import('./html')]);
      setHtml(`<style>${view.REPORT_CSS}</style><div class="simrep">${view.reportBodyHtml(next)}</div>`);
      setDoc(next);
      window.setTimeout(() => previewRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 50);
    });

  const finalDoc = async (d: SimReportDoc) => (await import('./html')).withAuthor(d, author);
  const download = (format: ExportFormat) =>
    run(format, async () => {
      if (!doc) return;
      const { downloadReport } = await import('./exportFile');
      setSaved(await downloadReport(await finalDoc(doc), format));
    });
  const print = () =>
    run('print', async () => {
      if (!doc) return;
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
    <section id={SIM_REPORT_SECTION_ID} className="scroll-mt-24 bg-white rounded-2xl shadow-soft border border-slate-200 p-5 sm:p-6 space-y-4">
      <div className="space-y-1">
        <h2 className="text-base font-extrabold text-ink-900 flex items-center gap-2">
          <HardDriveDownload className="w-5 h-5 text-brand-600 shrink-0" />
          {tx({ vi: 'Báo cáo phân tích (không cần AI key)', en: 'Analysis report (no AI key needed)', zh: '分析报告（无需 AI Key）' })}
        </h2>
        <p className="text-xs text-ink-600 max-w-3xl">
          {campaignDone
            ? tx({
                vi: 'Thuật toán chạy lại chiến dịch của bạn nhiều lần để chỉ ra: mất điểm ở nhóm quyết định nào, quyết định nào đắt giá nhất, may rủi ảnh hưởng bao nhiêu và cần sửa gì để lên hạng.',
                en: 'The algorithm re-runs your campaign many times to show which decision group cost you points, which single decisions were most expensive, how much luck mattered and what to fix to reach the next grade.',
                zh: '算法会多次重跑你的战役，指出哪类决策失分、哪些决策代价最高、运气影响多大，以及如何升级。',
              })
            : campaignActive
              ? tx({
                  vi: 'Đang trong chiến dịch: báo cáo chỉ mô tả và chẩn đoán phương án hiện tại, không gợi ý hướng chỉnh. Chốt xong kỳ cuối để có phân tích đầy đủ.',
                  en: 'Campaign in progress: the report describes and diagnoses the current plan without tuning hints. Finish the last period for the full analysis.',
                  zh: '战役进行中：报告仅描述并诊断当前方案，不提供调整提示。完成最后一期可获得完整分析。',
                })
              : tx({
                  vi: 'Thuật toán chẩn đoán phương án đang thiết lập và đo xem yếu tố nào đáng chỉnh trước. Chạy xong Chiến dịch CMO thì báo cáo có thêm phần phân tích điểm số.',
                  en: 'The algorithm diagnoses your current plan and measures which lever to adjust first. After a CMO campaign the report also explains your score.',
                  zh: '算法会诊断当前方案并衡量应优先调整的因素。完成 CMO 战役后，报告还会解析你的得分。',
                })}
        </p>
        <p className="text-[11.5px] font-semibold text-emerald-700">
          {tx({
            vi: 'File được tạo và lưu ngay trên máy của bạn. Website không nhận và không lưu báo cáo.',
            en: 'Files are created and saved on your own device. The website neither receives nor stores the report.',
            zh: '文件在你的设备上生成并保存，网站不接收也不存储报告。',
          })}
        </p>
      </div>

      <button
        type="button"
        disabled={busy !== null}
        onClick={() => void build()}
        className="px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 disabled:opacity-50 text-white text-xs font-bold inline-flex items-center gap-1.5"
      >
        {busy === 'build' ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : doc ? <RotateCcw className="w-3.5 h-3.5" /> : <FileText className="w-3.5 h-3.5" />}
        {doc
          ? tx({ vi: 'Phân tích lại với số liệu mới nhất', en: 'Re-analyse with the latest numbers', zh: '用最新数据重新分析' })
          : tx({ vi: 'Phân tích và tạo báo cáo', en: 'Analyse and build report', zh: '分析并生成报告' })}
      </button>

      {error && (
        <div role="alert" className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs font-semibold text-rose-700 flex items-start gap-2">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      {doc && (
        <div ref={previewRef} className="scroll-mt-24 space-y-4">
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
                  placeholder={tx({ vi: 'Nhận định của bạn: vì sao chọn như vậy, lần sau sẽ làm khác điều gì?', en: 'Your reflection: why these choices, and what would you do differently?', zh: '你的自评：为何如此选择？下次会做哪些改变？' })}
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
        </div>
      )}
    </section>
  );
};
