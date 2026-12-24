import React, { useEffect, useRef, useState } from 'react';
import { AlertCircle, Bot, ChevronDown, Loader2, Sparkles } from 'lucide-react';
import { useTranslation } from '../../../i18n';
import { AI_UPDATED_EVENT, chatUserAI, getUserAIConfig } from '../../../services/userAIService';
import { AiKeyForm } from '../../ai-lab/AiKeyForm';
import { AiMarkdown } from '../../ai-lab/AiMarkdown';
import { AnswerActions } from '../../ai-lab/AnswerActions';
import type { SimReportDoc } from '../../sim/report/types';
import { AI_TASKS, aiSystemPrompt, docToMarkdown, type AiTaskId } from './aiReport';

export interface AiAnswer {
  text: string;
  model: string;
}

/** Lựa chọn viết thêm bằng AI, chạy bằng key của người dùng, dựa trên báo cáo của thuật toán. */
export const MarketAiPanel: React.FC<{
  doc: SimReportDoc | null;
  answer: AiAnswer | null;
  onAnswer: (a: AiAnswer | null) => void;
  included: boolean;
  onIncluded: (v: boolean) => void;
}> = ({ doc, answer, onAnswer, included, onIncluded }) => {
  const { isEn, isZh, tx } = useTranslation();
  const [config, setConfig] = useState(getUserAIConfig);
  const [editingKey, setEditingKey] = useState(false);
  const [task, setTask] = useState<AiTaskId>('strategy');
  const [extra, setExtra] = useState('');
  const [preview, setPreview] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const latestDoc = useRef(doc);
  latestDoc.current = doc;

  useEffect(() => {
    const sync = () => setConfig(getUserAIConfig());
    window.addEventListener(AI_UPDATED_EVENT, sync);
    return () => window.removeEventListener(AI_UPDATED_EVENT, sync);
  }, []);

  const hasKey = Boolean(config.apiKey.trim());
  const chosen = AI_TASKS.find((t) => t.id === task) ?? AI_TASKS[0];
  const context = doc ? docToMarkdown(doc) : '';

  const run = async () => {
    if (!doc) return;
    setBusy(true);
    setError('');
    try {
      const ask = [
        tx(chosen.task),
        extra.trim() && `${tx({ vi: 'Yêu cầu thêm', en: 'Extra instructions', zh: '补充要求' })}: ${extra.trim()}`,
        `<bao_cao>\n${context}\n</bao_cao>`,
      ];
      const res = await chatUserAI({
        messages: [{ role: 'user', content: ask.filter(Boolean).join('\n\n') }],
        systemPrompt: aiSystemPrompt(),
        maxTokens: chosen.maxTokens,
        temperature: 0.3,
        isEn,
      });
      // Người dùng đã phân tích lại hoặc đổi ngôn ngữ trong lúc chờ: câu trả lời không còn khớp báo cáo.
      if (latestDoc.current === doc) onAnswer(res);
    } catch (err) {
      setError(!isZh && err instanceof Error ? err.message : tx({ vi: 'Gọi AI thất bại.', en: 'AI request failed.', zh: 'AI 请求失败，请检查密钥、额度或网络后重试。' }));
    } finally {
      setBusy(false);
    }
  };

  return (
    <section id="ai" className="scroll-mt-24 rounded-2xl border border-violet-200 bg-white p-5 space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1">
          <h2 className="text-base font-extrabold text-ink-900 flex items-center gap-2">
            <Bot className="w-5 h-5 text-violet-600 shrink-0" />
            {tx({ vi: 'Viết thêm bằng AI (tùy chọn, dùng key của bạn)', en: 'Add AI writing (optional, your own key)', zh: '用 AI 补充撰写（选填，使用您的密钥）' })}
          </h2>
          <p className="text-xs text-ink-600 max-w-3xl leading-relaxed">
            {tx({
              vi: 'AI đọc báo cáo của thuật toán rồi viết phần bạn chọn. Có thể gộp phần này vào file lưu về máy.',
              en: 'AI reads the algorithm’s report and writes the part you choose. You can include it in the file you save.',
              zh: 'AI 读取算法报告并撰写您选择的部分，可合并到保存的文件中。',
            })}
          </p>
        </div>
        {hasKey && (
          <div className="flex flex-wrap items-center gap-2 text-[11px]">
            <span className="px-2.5 py-1 rounded-lg bg-violet-50 border border-violet-200 font-bold text-violet-800">
              {config.provider.toUpperCase()} · {config.model}
            </span>
            <button type="button" onClick={() => setEditingKey((v) => !v)} className="font-bold text-ink-600 hover:text-violet-700 underline">
              {editingKey ? tx({ vi: 'Hủy đổi key', en: 'Cancel', zh: '取消更换' }) : tx({ vi: 'Đổi key', en: 'Change key', zh: '更换密钥' })}
            </button>
          </div>
        )}
      </div>

      {(!hasKey || editingKey) && <AiKeyForm isEn={isEn} isZh={isZh} onDone={() => setEditingKey(false)} />}

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        {AI_TASKS.map((t) => (
          <button
            key={t.id}
            type="button"
            aria-pressed={t.id === task}
            onClick={() => setTask(t.id)}
            className={`text-left p-3 rounded-xl border transition-colors ${t.id === task ? 'border-violet-500 bg-violet-50 ring-1 ring-violet-300' : 'border-slate-200 hover:border-violet-300'}`}
          >
            <span className="block text-xs font-extrabold text-ink-900">{tx(t.label)}</span>
            <span className="block text-[11px] text-ink-600 mt-0.5">{tx(t.desc)}</span>
          </button>
        ))}
      </div>
      <textarea
        value={extra}
        onChange={(e) => setExtra(e.target.value)}
        rows={2}
        maxLength={1500}
        aria-label={tx({ vi: 'Yêu cầu thêm cho AI', en: 'Extra instructions for AI', zh: '给 AI 的补充要求' })}
        placeholder={tx({
          vi: 'Yêu cầu thêm (tùy chọn): tiêu chí chấm của giảng viên, người đọc, giới hạn số chữ',
          en: 'Extra instructions (optional): grading criteria, audience, word limit',
          zh: '补充要求（选填）：评分标准、目标读者、字数限制',
        })}
        className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
      />

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          disabled={!doc || !hasKey || busy}
          onClick={() => void run()}
          className="px-5 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 disabled:opacity-50 text-white text-xs font-bold inline-flex items-center gap-1.5"
        >
          {busy ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5" />}
          {busy ? tx({ vi: 'AI đang viết', en: 'AI is writing', zh: 'AI 撰写中' }) : answer ? tx({ vi: 'Viết lại', en: 'Write again', zh: '重新撰写' }) : tx({ vi: 'Viết bằng AI', en: 'Write with AI', zh: '用 AI 撰写' })}
        </button>
        {doc ? (
          <button type="button" aria-expanded={preview} onClick={() => setPreview((v) => !v)} className="text-[11.5px] font-bold text-ink-600 hover:text-violet-700 inline-flex items-center gap-1">
            <ChevronDown className={`w-3.5 h-3.5 transition-transform ${preview ? 'rotate-180' : ''}`} />
            {tx({ vi: 'Xem dữ liệu sẽ gửi cho AI', en: 'See the data sent to AI', zh: '查看发送给 AI 的数据' })}
          </button>
        ) : (
          <span className="text-[11.5px] text-ink-600">{tx({ vi: 'Bấm “Phân tích thị trường” ở trên trước.', en: 'Press “Analyse the market” above first.', zh: '请先点击上方“分析市场”。' })}</span>
        )}
      </div>
      {preview && doc && (
        <pre className="max-h-64 overflow-auto whitespace-pre-wrap text-[11px] leading-relaxed bg-slate-50 border border-slate-200 rounded-xl p-3 text-ink-700">{context}</pre>
      )}
      {error && (
        <div role="alert" className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs font-semibold text-rose-700 flex items-start gap-2">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}
      {answer && (
        <div className="rounded-xl border border-slate-200 p-4 space-y-3">
          <AiMarkdown text={answer.text} />
          <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100">
            <label className="inline-flex items-center gap-2 text-xs font-bold text-ink-900 cursor-pointer">
              <input type="checkbox" checked={included} onChange={(e) => onIncluded(e.target.checked)} />
              {tx({ vi: 'Gộp phần này vào báo cáo lưu về máy', en: 'Include this in the saved report', zh: '合并到保存的报告中' })}
            </label>
            <AnswerActions text={answer.text} fileName={`ai-${task}`} isEn={isEn} isZh={isZh} />
          </div>
          <p className="text-[11px] text-ink-500">{tx({ vi: 'AI có thể viết sai. Hãy đối chiếu từng con số với báo cáo ở trên.', en: 'AI can be wrong. Check every number against the report above.', zh: 'AI 可能出错，请与上方报告逐项核对。' })}</p>
        </div>
      )}
      <p className="text-[11px] text-ink-500 leading-relaxed">
        {tx({
          vi: 'Khi dùng AI, số liệu bạn nhập được gửi thẳng tới nhà cung cấp AI bạn chọn. Gói miễn phí của Gemini có thể dùng nội dung này để cải thiện sản phẩm, nên đừng nhập số liệu mật của công ty.',
          en: 'When you use AI, your inputs go straight to the AI provider you chose. Gemini’s free tier may use them to improve its products, so do not enter confidential company figures.',
          zh: '使用 AI 时，您输入的数据会直接发送给所选服务商。Gemini 免费版可能将其用于改进产品，请勿输入公司机密数据。',
        })}
      </p>
    </section>
  );
};
