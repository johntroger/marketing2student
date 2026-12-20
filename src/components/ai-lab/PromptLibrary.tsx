import React, { useMemo, useState } from 'react';
import { Check, Copy, Play } from 'lucide-react';
import { chatUserAI } from '../../services/userAIService';
import { AiMarkdown } from './AiMarkdown';
import { AnswerActions, ErrorBox, ThinkingRow } from './AnswerActions';
import { PROMPT_TEMPLATES } from './labData';

interface Props {
  isEn: boolean;
  isZh?: boolean;
  hasKey: boolean;
  onNeedKey: () => void;
}

export const PromptLibrary: React.FC<Props> = ({ isEn, isZh = false, hasKey, onNeedKey }) => {
  const tr = (vi: string, en: string, zh: string) => (isZh ? zh : isEn ? en : vi);
  const [activeId, setActiveId] = useState(PROMPT_TEMPLATES[0].id);
  const [values, setValues] = useState<Record<string, Record<string, string>>>({});
  const [result, setResult] = useState<{ id: string; text: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const langCode = isZh ? 'zh' : isEn ? 'en' : 'vi';
  const tpl = PROMPT_TEMPLATES.find((t) => t.id === activeId) ?? PROMPT_TEMPLATES[0];
  const v = values[tpl.id] ?? {};
  const prompt = useMemo(() => tpl.build(v, langCode), [tpl, v, langCode]);

  const setField = (key: string, value: string) =>
    setValues((all) => ({ ...all, [tpl.id]: { ...(all[tpl.id] ?? {}), [key]: value } }));

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(prompt);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Bỏ qua
    }
  };

  const runPrompt = async () => {
    if (!hasKey) {
      onNeedKey();
      return;
    }
    setBusy(true);
    setError('');
    try {
      const res = await chatUserAI({
        messages: [{ role: 'user', content: prompt }],
        systemPrompt: isZh
          ? '你是面向大学生的市场营销导师。请使用简体中文（zh-CN）和清晰的 Markdown 格式回答（可保留必要的英文术语，严禁输出越南语）。不要编造统计数据或来源，如有假设请明确标注。'
          : isEn
            ? 'You are a marketing mentor for university students. Answer in English with clean Markdown. Never invent statistics or sources; mark assumptions clearly.'
            : 'Bạn là người hướng dẫn marketing cho sinh viên đại học. Trả lời bằng tiếng Việt, định dạng Markdown gọn gàng. Không bịa số liệu hay nguồn; đánh dấu rõ các giả định.',
        maxTokens: 3000,
        temperature: 0.6,
        isEn,
      });
      setResult({ id: tpl.id, text: res.text });
    } catch (err) {
      setError(err instanceof Error ? err.message : tr('Lỗi gọi AI.', 'AI request failed.', 'AI 请求失败。'));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-4">
      <p className="text-xs sm:text-sm text-ink-600">
        {tr(
          'Điền vài thông tin để có ngay một prompt chuẩn cấu trúc. Chạy ngay tại đây bằng key của bạn, hoặc sao chép sang ChatGPT, Gemini, Claude.',
          'Fill in a few fields and get a well-structured prompt. Run it here with your key, or copy it into ChatGPT, Gemini or Claude.',
          '填写几个字段即可生成结构化 Prompt。可直接使用您的 API Key 在此运行，或复制到 ChatGPT、Gemini、Claude。',
        )}
      </p>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
        {PROMPT_TEMPLATES.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => {
              setActiveId(t.id);
              setError('');
            }}
            className={`text-left p-2.5 rounded-xl border transition-colors ${
              activeId === t.id ? 'border-brand-600 bg-brand-50 ring-1 ring-brand-600' : 'border-slate-200 bg-white hover:border-brand-400'
            }`}
          >
            <span className={`block text-xs font-bold ${activeId === t.id ? 'text-brand-700' : 'text-ink-900'}`}>
              {isZh ? t.titleZh : isEn ? t.titleEn : t.title}
            </span>
            <span className="block text-[10.5px] text-ink-500 mt-0.5 line-clamp-2">{isZh ? t.descZh : isEn ? t.descEn : t.desc}</span>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="space-y-3">
          {tpl.fields.map((fd) => (
            <div key={fd.key} className="space-y-1">
              <label htmlFor={`pl-${tpl.id}-${fd.key}`} className="text-xs font-bold text-ink-700">
                {isZh ? fd.labelZh : isEn ? fd.labelEn : fd.label}
              </label>
              {fd.multiline ? (
                <textarea
                  id={`pl-${tpl.id}-${fd.key}`}
                  rows={3}
                  value={v[fd.key] ?? ''}
                  onChange={(e) => setField(fd.key, e.target.value)}
                  placeholder={isZh ? fd.placeholderZh : isEn ? fd.placeholderEn : fd.placeholder}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm"
                />
              ) : (
                <input
                  id={`pl-${tpl.id}-${fd.key}`}
                  type="text"
                  value={v[fd.key] ?? ''}
                  onChange={(e) => setField(fd.key, e.target.value)}
                  placeholder={isZh ? fd.placeholderZh : isEn ? fd.placeholderEn : fd.placeholder}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm"
                />
              )}
            </div>
          ))}
          <div className="flex flex-wrap gap-2 pt-1">
            <button
              type="button"
              disabled={busy}
              onClick={() => void runPrompt()}
              className="px-4 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold inline-flex items-center gap-1.5 disabled:opacity-40"
            >
              <Play className="w-4 h-4" />
              <span>{hasKey ? tr('Chạy với AI', 'Run with AI', '使用 AI 运行') : tr('Thêm key để chạy', 'Add key to run', '添加 Key 后运行')}</span>
            </button>
            <button
              type="button"
              onClick={() => void copy()}
              className="px-4 py-2.5 rounded-xl border border-slate-300 hover:border-brand-500 text-xs font-bold inline-flex items-center gap-1.5 text-ink-700"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? tr('Đã chép', 'Copied', '已复制') : tr('Sao chép prompt', 'Copy prompt', '复制 Prompt')}</span>
            </button>
          </div>
        </div>
        <div className="space-y-1">
          <p className="text-[11px] font-extrabold uppercase tracking-wider text-ink-500">
            {tr('Xem trước prompt', 'Prompt preview', 'Prompt 预览')}
          </p>
          <pre className="p-3.5 rounded-xl bg-ink-900 text-slate-100 text-[11.5px] leading-relaxed font-mono whitespace-pre-wrap max-h-80 overflow-y-auto">
            {prompt}
          </pre>
        </div>
      </div>

      {busy && <ThinkingRow isEn={isEn} isZh={isZh} />}
      {error && <ErrorBox message={error} />}
      {result && result.id === tpl.id && !busy && (
        <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-ink-800 space-y-3">
          <AiMarkdown text={result.text} />
          <div className="flex justify-end pt-2 border-t border-slate-200">
            <AnswerActions text={result.text} fileName={`prompt-${tpl.id}`} isEn={isEn} isZh={isZh} />
          </div>
        </div>
      )}
    </div>
  );
};
