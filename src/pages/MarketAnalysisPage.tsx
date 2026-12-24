import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AlertCircle, Calculator, HardDriveDownload, Loader2, RotateCcw } from 'lucide-react';
import { useTranslation } from '../i18n';
import { MarketShell } from '../components/market/MarketShell';
import { AnalysisForm } from '../components/market/analysis/AnalysisForm';
import { MarketAiPanel, type AiAnswer } from '../components/market/analysis/MarketAiPanel';
import { withAi } from '../components/market/analysis/aiReport';
import { ISSUE_LABEL } from '../components/market/analysis/labels';
import { ReportExporter } from '../components/sim/report/ReportExporter';
import type { SimReportDoc } from '../components/sim/report/types';
import { analyze, DEFAULT_INPUT, validate, type AnalysisInput } from '../services/market/analysis/model';
import { clearDraft, loadDraft, saveDraft } from '../services/market/analysis/draft';
import { useSearchTrends } from '../services/market/searchTrends';

const KEYWORDS = ['công cụ phân tích thị trường', 'tính TAM SAM SOM', 'mẫu báo cáo phân tích thị trường', 'market analysis tool vietnam'];

export const MarketAnalysisPage: React.FC = () => {
  const { lang, tx } = useTranslation();
  const trends = useSearchTrends();
  const [input, setInput] = useState<AnalysisInput>(loadDraft);
  const [submitted, setSubmitted] = useState<AnalysisInput | null>(null);
  const [showIssues, setShowIssues] = useState(false);
  const [doc, setDoc] = useState<SimReportDoc | null>(null);
  const [failed, setFailed] = useState(false);
  const [answer, setAnswer] = useState<AiAnswer | null>(null);
  const [included, setIncluded] = useState(true);
  const resultRef = useRef<HTMLDivElement>(null);
  const scrollNext = useRef(false);

  const issues = useMemo(() => validate(input), [input]);
  const trendData = trends.status === 'ready' ? trends.data : null;
  const latestTrends = useRef(trendData);
  latestTrends.current = trendData;

  // Dựng lại khi bấm phân tích hoặc đổi ngôn ngữ; phần AI cũ không còn khớp nên bỏ.
  useEffect(() => {
    setDoc(null);
    setAnswer(null);
    setFailed(false);
    if (!submitted) return;
    let active = true;
    import('../components/market/analysis/buildMarketReport')
      .then(({ buildMarketReport }) => {
        if (active) setDoc(buildMarketReport(analyze(submitted, latestTrends.current)));
      })
      .catch(() => {
        if (active) setFailed(true);
      });
    return () => {
      active = false;
    };
  }, [submitted, lang]);

  useEffect(() => {
    if (doc && scrollNext.current) {
      scrollNext.current = false;
      resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [doc]);

  const finalDoc = useMemo(() => (doc && answer && included ? withAi(doc, answer.text, answer.model) : doc), [doc, answer, included]);
  const change = (next: AnalysisInput) => {
    setInput(next);
    saveDraft(next);
  };
  const reset = () => {
    clearDraft();
    setInput(DEFAULT_INPUT);
    setSubmitted(null);
    setShowIssues(false);
  };
  const submit = () => {
    setShowIssues(true);
    if (issues.length) return;
    scrollNext.current = true;
    setSubmitted({ ...input });
  };
  const waiting = submitted !== null && !doc && !failed;
  const stale = doc !== null && JSON.stringify(input) !== JSON.stringify(submitted);

  return (
    <MarketShell
      page="analysis"
      title={tx({ vi: 'Công cụ phân tích thị trường', en: 'Market analysis tool', zh: '市场分析工具' })}
      intro={tx({
        vi: 'Nhập thông tin sản phẩm. Thuật toán ghép với số liệu thị trường Việt Nam để tính quy mô, khả năng có lãi, kênh nên chọn, rồi tạo báo cáo lưu về máy. Không cần key AI.',
        en: 'Enter your product details. The algorithm combines them with Vietnam market data to estimate size, profit odds and channels, then builds a report you save to your device. No AI key needed.',
        zh: '输入产品信息，算法结合越南市场数据测算规模、盈利概率与推荐渠道，并生成可保存到设备的报告。无需 AI 密钥。',
      })}
      seoTitle={tx({ vi: 'Công cụ phân tích thị trường miễn phí: TAM, SAM, SOM và báo cáo', en: 'Free Vietnam Market Analysis Tool: TAM, SAM, SOM', zh: '免费越南市场分析工具：TAM、SAM、SOM' })}
      seoDescription={tx({
        vi: 'Tính quy mô thị trường, điểm hòa vốn, khả năng có lãi và kênh marketing cho sản phẩm tại Việt Nam. Xuất báo cáo Word, PDF, Excel về máy, không cần đăng ký.',
        en: 'Estimate market size, break-even, profit odds and marketing channels for a product in Vietnam. Export to Word, PDF or Excel on your device, no sign-up.',
        zh: '测算产品在越南的市场规模、盈亏平衡、盈利概率与营销渠道。可导出 Word、PDF、Excel 至本地设备，无需注册。',
      })}
      keywords={KEYWORDS}
    >
      <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900 leading-relaxed max-w-4xl">
        {tx({
          vi: 'Form đang điền sẵn số ví dụ để bạn thấy cách dùng. Hãy thay bằng số của bạn, vì kết quả chỉ đúng khi giả định đúng.',
          en: 'The form starts with example numbers to show how it works. Replace them with yours, because results are only as good as the assumptions.',
          zh: '表单预填了示例数字供参考。请替换为您的数据，结果是否准确取决于假设。',
        })}
      </div>

      <AnalysisForm value={input} onChange={change} issues={showIssues ? issues : []} />

      <div className="space-y-3">
        {showIssues && issues.length > 0 && (
          <div role="alert" className="max-w-4xl p-3 rounded-xl bg-rose-50 border border-rose-200 text-sm text-rose-700 flex items-start gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <ul className="space-y-0.5">{issues.map((id) => <li key={id}>{tx(ISSUE_LABEL[id])}</li>)}</ul>
          </div>
        )}
        <div className="flex flex-wrap items-center gap-3">
          <button type="button" onClick={submit} disabled={waiting} className="px-6 py-3 rounded-xl bg-brand-600 hover:bg-brand-700 disabled:opacity-50 text-white text-sm font-bold inline-flex items-center gap-2">
            {waiting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Calculator className="w-4 h-4" />}
            {tx({ vi: 'Phân tích thị trường', en: 'Analyse the market', zh: '分析市场' })}
          </button>
          <button type="button" onClick={reset} className="px-4 py-3 rounded-xl border border-slate-300 text-sm font-bold text-ink-700 inline-flex items-center gap-2 hover:border-brand-500">
            <RotateCcw className="w-4 h-4" />
            {tx({ vi: 'Về số ví dụ', en: 'Reset to example', zh: '恢复示例' })}
          </button>
        </div>
        <p className="text-xs text-ink-600 max-w-4xl leading-relaxed">
          {tx({
            vi: 'Mọi phép tính chạy trên trình duyệt của bạn. File báo cáo lưu về máy bạn; website không nhận và không lưu số liệu hay báo cáo.',
            en: 'All calculations run in your browser. Reports are saved to your device; the website neither receives nor stores your numbers or reports.',
            zh: '所有计算均在您的浏览器中进行。报告保存到您的设备，网站不接收也不存储您的数据或报告。',
          })}
        </p>
        {failed && (
          <p role="alert" className="text-sm font-semibold text-rose-700">
            {tx({ vi: 'Không tạo được báo cáo. Hãy tải lại trang rồi thử lại, số bạn nhập vẫn còn.', en: 'The report could not be created. Reload and try again; your inputs are kept.', zh: '报告生成失败，请刷新页面重试，您的输入会保留。' })}
          </p>
        )}
      </div>

      {finalDoc && (
        <section ref={resultRef} className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
          <div className="space-y-1">
            <h2 className="text-base font-extrabold text-ink-900 flex items-center gap-2">
              <HardDriveDownload className="w-5 h-5 text-brand-600 shrink-0" />
              {tx({ vi: 'Báo cáo của bạn', en: 'Your report', zh: '您的报告' })}
            </h2>
            {stale && (
              <p role="status" className="text-xs font-semibold text-amber-800">
                {tx({ vi: 'Bạn đã đổi số liệu. Bấm “Phân tích thị trường” để cập nhật báo cáo.', en: 'Your inputs changed. Press “Analyse the market” to update the report.', zh: '您已修改数据，请点击“分析市场”更新报告。' })}
              </p>
            )}
          </div>
          <ReportExporter
            doc={finalDoc}
            reflectionHint={tx({ vi: 'Nhận định của bạn: điều gì thuật toán chưa thấy về đội ngũ, thương hiệu, nguồn hàng?', en: 'Your view: what does the algorithm miss about your team, brand or supply?', zh: '您的看法：算法未考虑到哪些团队、品牌或供应链因素？' })}
          />
        </section>
      )}

      <MarketAiPanel doc={doc} answer={answer} onAnswer={setAnswer} included={included} onIncluded={setIncluded} />
    </MarketShell>
  );
};
