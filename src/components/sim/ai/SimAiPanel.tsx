import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  Bot,
  ChevronDown,
  Loader2,
  RotateCcw,
  Send,
  Sparkles,
} from 'lucide-react';
import { useTranslation } from '../../../i18n';
import {
  AI_UPDATED_EVENT,
  chatUserAI,
  getUserAIConfig,
  type AIChatMessage,
} from '../../../services/userAIService';
import type { SimLabMeta } from '../../../services/simEconomyService';
import {
  buildSimFirstMessage,
  buildSimSystemPrompt,
  estimateTokens,
  SIM_REPORT_TYPES,
  type SimReportKind,
} from '../../../services/simAI/simReport';
import { AiKeyForm } from '../../ai-lab/AiKeyForm';
import { AiMarkdown } from '../../ai-lab/AiMarkdown';
import { SIM_AI_PRESET_EVENT } from '../SimShared';
import { AnswerActions } from '../../ai-lab/AnswerActions';

/**
 * Mục "AI Báo cáo" gắn cuối mỗi phòng lab: gửi bản phụ lục số liệu của lab cho AI
 * bằng key cá nhân của sinh viên để viết báo cáo, nhận xét, phụ lục văn hoặc dàn ý slide.
 */
export const SimAiPanel: React.FC<{
  lab: SimLabMeta;
  getSnapshot: () => string;
  campaignDone: boolean;
}> = ({ lab, getSnapshot, campaignDone }) => {
  const { isEn, isZh, tx, lang } = useTranslation();
  const [config, setConfig] = useState(() => getUserAIConfig());
  const [editingKey, setEditingKey] = useState(false);
  const [kind, setKind] = useState<SimReportKind>('review');
  const [extra, setExtra] = useState('');
  const [preview, setPreview] = useState<string | null>(null);
  const [messages, setMessages] = useState<AIChatMessage[]>([]);
  const [usedModel, setUsedModel] = useState('');
  const [pending, setPending] = useState<'gen' | 'ask' | null>(null);
  const busy = pending !== null;
  const [error, setError] = useState('');
  const [followUp, setFollowUp] = useState('');
  const resultRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sync = () => setConfig(getUserAIConfig());
    window.addEventListener(AI_UPDATED_EVENT, sync);
    return () => window.removeEventListener(AI_UPDATED_EVENT, sync);
  }, []);

  useEffect(() => {
    if (!campaignDone && kind === 'report') setKind('review');
  }, [campaignDone, kind]);

  useEffect(() => {
    const onPreset = (e: Event) => {
      const k = (e as CustomEvent<SimReportKind>).detail;
      if (SIM_REPORT_TYPES.some((t) => t.id === k)) setKind(k);
    };
    window.addEventListener(SIM_AI_PRESET_EVENT, onPreset);
    return () => window.removeEventListener(SIM_AI_PRESET_EVENT, onPreset);
  }, []);

  const hasKey = Boolean(config.apiKey.trim());
  const type = SIM_REPORT_TYPES.find((t) => t.id === kind) ?? SIM_REPORT_TYPES[1];
  const assistantTurns = messages.filter((m) => m.role === 'assistant');

  const run = async (next: AIChatMessage[], maxTokens: number, mode: 'gen' | 'ask') => {
    setPending(mode);
    setError('');
    try {
      const systemPrompt = buildSimSystemPrompt(lab, lang);
      const { text, model } = await chatUserAI({
        messages: next,
        systemPrompt,
        maxTokens,
        temperature: 0.3,
        isEn,
      });
      setMessages([...next, { role: 'assistant', content: text }]);
      setUsedModel(model);
      window.setTimeout(() => resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50);
    } catch (err) {
      setMessages(next.length > 1 ? next.slice(0, -1) : []);
      setError(err instanceof Error ? err.message : tx({ vi: 'Gọi AI thất bại.', en: 'AI request failed.', zh: 'AI 请求失败。' }));
    } finally {
      setPending(null);
    }
  };

  const generate = () => {
    const snapshot = getSnapshot();
    setPreview(snapshot);
    setFollowUp('');
    void run([{ role: 'user', content: buildSimFirstMessage(snapshot, type, lang, extra) }], type.maxTokens, 'gen');
  };

  const ask = () => {
    const q = followUp.trim();
    if (!q || busy || messages.length === 0) return;
    setFollowUp('');
    void run([...messages, { role: 'user', content: q }], 1400, 'ask');
  };

  const togglePreview = () => setPreview(preview === null ? getSnapshot() : null);
  const shownModel = usedModel || config.model;

  return (
    <section
      id="ai-bao-cao"
      className="scroll-mt-24 bg-white rounded-2xl shadow-soft border border-violet-200 p-5 sm:p-6 space-y-4"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1">
          <h2 className="text-base sm:text-lg font-extrabold text-ink-900 flex items-center gap-2">
            <Bot className="w-5 h-5 text-violet-600" />
            {tx({ vi: 'AI Báo cáo từ số liệu của bạn', en: 'AI Report from your numbers', zh: '基于模拟数据的 AI 报告' })}
          </h2>
          <p className="text-xs text-ink-600 max-w-3xl">
            {tx({
              vi: 'AI đọc đúng dữ liệu trong Phụ lục đồ án của bạn (phương án hiện tại, kết quả và chiến dịch nếu đã chạy xong) rồi viết loại tài liệu bạn chọn. AI chạy bằng API key của chính bạn.',
              en: 'AI reads exactly the data in your capstone appendix (current plan, results and, once finished, your campaign) and writes the output you pick. It runs on your own API key.',
              zh: 'AI 直接读取您课程附录中的真实模拟数据（当前方案、运行结果及已完成的战役记录），生成您所需的报告。使用您自备的 API Key 运行。',
            })}
          </p>
        </div>
        {hasKey && !editingKey && (
          <div className="flex items-center gap-2 text-[11px]">
            <span className="px-2.5 py-1 rounded-lg bg-violet-50 border border-violet-200 font-bold text-violet-800">
              {config.provider.toUpperCase()} · {shownModel}
            </span>
            <button type="button" onClick={() => setEditingKey(true)} className="font-bold text-ink-600 hover:text-violet-700 underline">
              {tx({ vi: 'Đổi key', en: 'Change key', zh: '更换密钥' })}
            </button>
          </div>
        )}
      </div>

      {(!hasKey || editingKey) && (
        <AiKeyForm isEn={isEn} isZh={isZh} onDone={() => setEditingKey(false)} />
      )}
      {editingKey && hasKey && (
        <button type="button" onClick={() => setEditingKey(false)} className="text-[11px] font-bold text-ink-500 underline">
          {tx({ vi: 'Hủy đổi key', en: 'Cancel', zh: '取消更换' })}
        </button>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-2.5">
        {SIM_REPORT_TYPES.map((t) => {
          const locked = t.needsCampaign && !campaignDone;
          const active = t.id === kind;
          return (
            <button
              key={t.id}
              type="button"
              disabled={locked}
              onClick={() => setKind(t.id)}
              className={`text-left p-3 rounded-xl border transition-colors ${
                active
                  ? 'border-violet-500 bg-violet-50 ring-1 ring-violet-300'
                  : locked
                    ? 'border-slate-200 bg-slate-50 opacity-60 cursor-not-allowed'
                    : 'border-slate-200 bg-white hover:border-violet-300'
              }`}
            >
              <div className="text-xs font-extrabold text-ink-900">{tx({ vi: t.labelVi, en: t.labelEn, zh: t.labelZh })}</div>
              <div className="text-[11px] text-ink-600 mt-0.5">{tx({ vi: t.descVi, en: t.descEn, zh: t.descZh })}</div>
              {locked && (
                <div className="text-[10.5px] font-bold text-amber-700 mt-1">
                  {tx({ vi: 'Chạy xong Chiến dịch CMO trước', en: 'Finish the CMO campaign first', zh: '请先完成 CMO 战役' })}
                </div>
              )}
            </button>
          );
        })}
      </div>

      <textarea
        value={extra}
        onChange={(e) => setExtra(e.target.value)}
        rows={2}
        maxLength={1500}
        placeholder={tx({
          vi: 'Yêu cầu thêm (tùy chọn): ví dụ dán rubric của giảng viên, đối tượng người đọc, giới hạn số chữ…',
          en: 'Extra instructions (optional): e.g. paste your lecturer’s rubric, target audience, word limit…',
          zh: '补充要求（选填）：例如粘贴教师评分标准、目标读者、字数限制…',
        })}
        className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
      />

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          disabled={!hasKey || busy}
          onClick={generate}
          className="px-5 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 disabled:opacity-50 text-white text-xs font-bold inline-flex items-center gap-1.5"
        >
          {pending === 'gen' ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5" />}
          {assistantTurns.length > 0
            ? tx({ vi: 'Tạo lại', en: 'Generate again', zh: '重新生成' })
            : tx({ vi: `Tạo: ${type.labelVi}`, en: `Generate: ${type.labelEn}`, zh: `生成：${type.labelEn}` })}
        </button>
        <button
          type="button"
          onClick={togglePreview}
          className="text-[11.5px] font-bold text-ink-600 hover:text-violet-700 inline-flex items-center gap-1"
        >
          <ChevronDown className={`w-3.5 h-3.5 transition-transform ${preview !== null ? 'rotate-180' : ''}`} />
          {tx({ vi: 'Xem dữ liệu sẽ gửi cho AI', en: 'Data sent to AI', zh: '查看发送给 AI 的数据' })}
        </button>
        {!hasKey && (
          <span className="text-[11px] text-ink-500">
            {tx({ vi: 'Kết nối key ở trên để bắt đầu.', en: 'Connect a key above to start.', zh: '请在上方连接密钥后开始。' })}
          </span>
        )}
      </div>

      {preview !== null && (
        <div className="space-y-1">
          <p className="text-[11px] text-ink-500">
            {tx({
              vi: `Khoảng ${estimateTokens(preview).toLocaleString('vi-VN')} token. Không chứa dữ liệu cá nhân.`,
              en: `About ${estimateTokens(preview).toLocaleString('en-US')} tokens. No personal data is included.`,
              zh: `约 ${estimateTokens(preview).toLocaleString(lang === 'zh' ? 'zh-CN' : 'en-US')} tokens，不包含任何个人隐私数据。`,
            })}
          </p>
          <pre className="max-h-64 overflow-auto whitespace-pre-wrap text-[11px] leading-relaxed bg-slate-50 border border-slate-200 rounded-xl p-3 text-ink-700">
            {preview}
          </pre>
        </div>
      )}

      {error && (
        <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs font-semibold text-rose-700 flex items-start gap-2">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      {assistantTurns.length > 0 && (
        <div ref={resultRef} className="scroll-mt-24 space-y-4">
          {messages.slice(1).map((m, i) =>
            m.role === 'user' ? (
              <div key={i} className="ml-auto max-w-2xl px-3 py-2 rounded-xl bg-violet-50 border border-violet-100 text-xs text-ink-800">
                {m.content}
              </div>
            ) : (
              <div key={i} className="rounded-xl border border-slate-200 p-4 space-y-3">
                <AiMarkdown text={m.content} />
                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100">
                  <span className="text-[10.5px] text-ink-400">
                    {tx({
                      vi: 'Do AI viết từ số liệu mô phỏng; hãy kiểm tra lại từng con số trước khi dùng.',
                      en: 'AI-generated from simulation data; check every number before using it.',
                      zh: '由 AI 基于模拟数据生成，使用前请核对每项数字。',
                    })}
                  </span>
                  <AnswerActions text={m.content} fileName={`ai-${kind}-${lab.slug}`} isEn={isEn} isZh={isZh} />
                </div>
              </div>
            ),
          )}
          <div className="flex gap-2">
            <input
              value={followUp}
              onChange={(e) => setFollowUp(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') ask();
              }}
              placeholder={tx({
                vi: 'Hỏi tiếp về số liệu, ví dụ “Vì sao tháng 3 lợi nhuận giảm?”',
                en: 'Ask a follow-up about your numbers, e.g. “Why did month 3 drop?”',
                zh: '继续追问数据，例如：“为什么第 3 个月利润下降？”',
              })}
              className="flex-1 px-3 py-2 rounded-xl border border-slate-200 text-xs"
            />
            <button
              type="button"
              disabled={busy || !followUp.trim()}
              onClick={ask}
              className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 disabled:opacity-50 text-white text-xs font-bold inline-flex items-center gap-1.5"
            >
              {pending === 'ask' ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Send className="w-3.5 h-3.5" />}
              {tx({ vi: 'Hỏi', en: 'Ask', zh: '提问' })}
            </button>
            <button
              type="button"
              onClick={() => {
                setMessages([]);
                setError('');
              }}
              className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold text-ink-600 inline-flex items-center gap-1"
              title={tx({ vi: 'Xóa kết quả', en: 'Clear', zh: '清空结果' })}
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      <p className="text-[10.5px] text-ink-400">
        {tx({
          vi: <>Gói miễn phí của Gemini có thể dùng nội dung gửi lên để cải thiện sản phẩm của Google; số liệu mô phỏng không chứa dữ liệu cá nhân. Quản lý key tại <Link to="/ai-lab" className="underline">AI Lab</Link>.</>,
          en: <>Gemini’s free tier may use requests to improve Google products; simulation numbers contain no personal data. Manage your key in <Link to="/ai-lab" className="underline">AI Lab</Link>.</>,
          zh: <>免费版 Gemini 可能使用提交内容改进 Google 产品；模拟数据不含个人隐私。请在 <Link to="/ai-lab" className="underline">AI Lab</Link> 管理您的密钥。</>,
        })}
      </p>
    </section>
  );
};
