import React, { useEffect, useRef, useState } from 'react';
import { AlertCircle, FileText, HardDriveDownload, Loader2, RotateCcw } from 'lucide-react';
import { useTranslation } from '../../../i18n';
import { SIM_REPORT_SECTION_ID } from '../SimShared';
import { ReportExporter } from './ReportExporter';
import type { SimReportDoc } from './types';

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
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const previewRef = useRef<HTMLDivElement>(null);

  // Báo cáo cũ không còn khớp khi đổi ngôn ngữ, mở chiến dịch mới hoặc vừa xong chiến dịch.
  useEffect(() => {
    setDoc(null);
    setError('');
  }, [lang, campaignDone, campaignActive]);

  const build = async () => {
    setBusy(true);
    setError('');
    try {
      setDoc(await getReport());
      window.setTimeout(() => previewRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 50);
    } catch {
      setError(
        tx({
          vi: 'Không tạo được báo cáo. Tải lại trang rồi thử lại (bài làm vẫn còn trên trình duyệt này); nếu một định dạng bị lỗi, hãy thử định dạng khác.',
          en: 'The report could not be created. Reload the page and try again (your work is kept in this browser); if one format fails, try another.',
          zh: '报告生成失败。请刷新页面后重试（作业仍保存在此浏览器中）；若某种格式失败，请尝试其他格式。',
        }),
      );
    } finally {
      setBusy(false);
    }
  };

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
        disabled={busy}
        onClick={() => void build()}
        className="px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 disabled:opacity-50 text-white text-xs font-bold inline-flex items-center gap-1.5"
      >
        {busy ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : doc ? <RotateCcw className="w-3.5 h-3.5" /> : <FileText className="w-3.5 h-3.5" />}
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
          <ReportExporter
            doc={doc}
            reflectionHint={tx({ vi: 'Nhận định của bạn: vì sao chọn như vậy, lần sau sẽ làm khác điều gì?', en: 'Your reflection: why these choices, and what would you do differently?', zh: '你的自评：为何如此选择？下次会做哪些改变？' })}
          />
        </div>
      )}
    </section>
  );
};
