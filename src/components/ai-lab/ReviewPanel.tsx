import React, { useRef, useState } from 'react';
import { ClipboardCheck, FileUp, KeyRound, MessageCircle, Send } from 'lucide-react';
import { chatUserAI, type AIChatMessage } from '../../services/userAIService';
import { AiMarkdown } from './AiMarkdown';
import { AnswerActions, ErrorBox, ThinkingRow } from './AnswerActions';
import { REVIEW_MODES, buildReviewSystemPrompt, type ReviewModeId } from './labData';

const MAX_CHARS = 20000;

interface Props {
  isEn: boolean;
  isZh?: boolean;
  hasKey: boolean;
  onNeedKey: () => void;
}

export const ReviewPanel: React.FC<Props> = ({ isEn, isZh = false, hasKey, onNeedKey }) => {
  const tr = (vi: string, en: string, zh: string) => (isZh ? zh : isEn ? en : vi);
  const [modeId, setModeId] = useState<ReviewModeId>('imc_plan');
  const [brief, setBrief] = useState('');
  const [draft, setDraft] = useState('');
  const [thread, setThread] = useState<AIChatMessage[]>([]);
  const [followUp, setFollowUp] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const fileRef = useRef<HTMLInputElement>(null);

  const mode = REVIEW_MODES.find((m) => m.id === modeId) ?? REVIEW_MODES[0];
  const over = draft.length > MAX_CHARS;

  const onFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    if (!/\.(txt|md|markdown|csv)$/i.test(file.name)) {
      setError(
        tr(
          'Chỉ nạp được file .txt hoặc .md. Với Word/PDF, hãy sao chép nội dung rồi dán vào ô bên dưới.',
          'Only .txt or .md files can be loaded. For Word/PDF, copy the text and paste it here.',
          '仅支持导入 .txt 或 .md 文件。Word/PDF 请复制正文后粘贴至下方文本框。',
        ),
      );
      return;
    }
    setError('');
    setDraft((await file.text()).slice(0, MAX_CHARS * 2));
  };

  const run = async (messages: AIChatMessage[]) => {
    setBusy(true);
    setError('');
    try {
      const langCode = isZh ? 'zh' : isEn ? 'en' : 'vi';
      const systemPrompt = buildReviewSystemPrompt(mode, langCode);
      const res = await chatUserAI({
        messages,
        systemPrompt,
        maxTokens: 3000,
        temperature: 0.3,
        isEn,
      });
      setThread([...messages, { role: 'assistant', content: res.text }]);
    } catch (err) {
      setError(err instanceof Error ? err.message : tr('Lỗi gọi AI.', 'AI request failed.', 'AI 请求失败。'));
    } finally {
      setBusy(false);
    }
  };

  const onReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.trim() || busy) return;
    if (!hasKey) {
      onNeedKey();
      return;
    }
    const briefLine = brief.trim()
      ? tr(
          `Đề bài / yêu cầu của môn học: ${brief.trim()}\n\n`,
          `Assignment brief / requirements: ${brief.trim()}\n\n`,
          `作业题目 / 课程要求：${brief.trim()}\n\n`,
        )
      : '';
    const content = `${briefLine}${tr('Bài của sinh viên cần nhận xét:', 'Student work to review:', '待批改的学生作品：')}\n\n${draft.slice(0, MAX_CHARS)}`;
    setThread([]);
    void run([{ role: 'user', content }]);
  };

  const onFollowUp = (e: React.FormEvent) => {
    e.preventDefault();
    const q = followUp.trim();
    if (!q || busy) return;
    setFollowUp('');
    void run([...thread, { role: 'user', content: q }]);
  };

  const replies = thread.filter((m) => m.role === 'assistant');
  const followQuestions = thread.filter((m, i) => m.role === 'user' && i > 0);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
        {REVIEW_MODES.map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => {
              setModeId(m.id);
              setThread([]);
            }}
            className={`text-left p-2.5 rounded-xl border transition-colors ${
              modeId === m.id ? 'border-brand-600 bg-brand-50 ring-1 ring-brand-600' : 'border-slate-200 bg-white hover:border-brand-400'
            }`}
          >
            <span className={`block text-xs font-bold ${modeId === m.id ? 'text-brand-700' : 'text-ink-900'}`}>
              {isZh ? m.labelZh : isEn ? m.labelEn : m.label}
            </span>
            <span className="block text-[10.5px] text-ink-500 mt-0.5 line-clamp-2">{isZh ? m.descZh : isEn ? m.descEn : m.desc}</span>
          </button>
        ))}
      </div>

      <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
        <p className="text-[11px] font-extrabold uppercase tracking-wider text-ink-500 mb-1.5">
          {tr('Tiêu chí chấm (thang 10)', 'Rubric (scored out of 10)', '评分标准（满分 10 分）')}
        </p>
        <ol className="list-decimal pl-5 text-xs text-ink-700 space-y-0.5 marker:text-brand-600 marker:font-bold">
          {(isZh ? mode.criteriaZh : isEn ? mode.criteriaEn : mode.criteria).map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ol>
      </div>

      <form onSubmit={onReview} className="space-y-3">
        <input
          type="text"
          value={brief}
          onChange={(e) => setBrief(e.target.value)}
          placeholder={tr(
            'Đề bài hoặc yêu cầu của giảng viên (tùy chọn)',
            'Assignment brief or lecturer requirements (optional)',
            '作业题目或教师要求（选填）',
          )}
          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm"
        />
        <div className="relative">
          <textarea
            rows={9}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            aria-label={tr('Bài của bạn', 'Your work', '您的作业内容')}
            placeholder={isZh ? mode.placeholderZh : isEn ? mode.placeholderEn : mode.placeholder}
            className={`w-full p-3.5 pb-8 rounded-xl border bg-white text-xs sm:text-sm ${over ? 'border-amber-400' : 'border-slate-200'}`}
          />
          <span className={`absolute right-3 bottom-3 text-[10.5px] font-mono ${over ? 'text-amber-700 font-bold' : 'text-ink-400'}`}>
            {draft.length.toLocaleString()} / {MAX_CHARS.toLocaleString()}
          </span>
        </div>
        {over && (
          <p className="text-[11px] text-amber-800">
            {tr(
              `Chỉ ${MAX_CHARS.toLocaleString()} ký tự đầu được chấm. Nên chấm từng chương để nhận xét sâu hơn.`,
              `Only the first ${MAX_CHARS.toLocaleString()} characters will be reviewed. Review one chapter at a time for better feedback.`,
              `仅批改前 ${MAX_CHARS.toLocaleString()} 个字符。建议按章节分段提交以获得更深入的点评。`,
            )}
          </p>
        )}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="submit"
            disabled={busy || !draft.trim()}
            className="px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold inline-flex items-center gap-2 disabled:opacity-40"
          >
            {hasKey ? <ClipboardCheck className="w-4 h-4" /> : <KeyRound className="w-4 h-4" />}
            <span>{hasKey ? tr('Chấm & góp ý', 'Score & review', '评分并点评') : tr('Thêm API Key để chấm', 'Add API key to review', '添加 API Key 后评分')}</span>
          </button>
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="px-4 py-2.5 rounded-xl border border-slate-300 hover:border-brand-500 text-xs font-bold inline-flex items-center gap-1.5 text-ink-700"
          >
            <FileUp className="w-4 h-4" />
            <span>{tr('Nạp file .txt / .md', 'Load .txt / .md', '导入 .txt / .md')}</span>
          </button>
          <input ref={fileRef} type="file" accept=".txt,.md,.markdown,.csv,text/plain,text/markdown" onChange={onFile} className="hidden" />
        </div>
      </form>

      {replies.map((r, i) => (
        <div key={i} className="space-y-2">
          {i > 0 && followQuestions[i - 1] && (
            <div className="flex justify-end">
              <div className="max-w-[85%] px-4 py-2.5 rounded-2xl rounded-br-md bg-brand-600 text-white text-xs sm:text-sm whitespace-pre-wrap">
                {followQuestions[i - 1].content}
              </div>
            </div>
          )}
          <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-ink-800 space-y-3">
            <AiMarkdown text={r.content} />
            <div className="flex justify-end pt-2 border-t border-slate-200">
              <AnswerActions text={r.content} fileName={`nhan-xet-${mode.id}-${i + 1}`} isEn={isEn} isZh={isZh} />
            </div>
          </div>
        </div>
      ))}

      {busy && <ThinkingRow isEn={isEn} isZh={isZh} label={tr('AI đang đọc và chấm bài', 'Reviewing your work', 'AI 正在阅读并批改')} />}
      {error && <ErrorBox message={error} />}

      {replies.length > 0 && !busy && (
        <form onSubmit={onFollowUp} className="flex items-center gap-2">
          <MessageCircle className="w-4 h-4 text-brand-600 shrink-0" />
          <input
            type="text"
            value={followUp}
            onChange={(e) => setFollowUp(e.target.value)}
            placeholder={tr(
              'Hỏi thêm về nhận xét, VD: "Sửa lỗi nghiêm trọng số 1 thế nào?"',
              'Ask about the feedback, e.g. "How do I fix the critical issue #1?"',
              '追问批改建议，例如：“如何修复第 1 个严重问题？”',
            )}
            className="flex-1 px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm"
          />
          <button
            type="submit"
            disabled={!followUp.trim()}
            className="p-2.5 rounded-xl bg-brand-600 text-white disabled:opacity-40"
            aria-label={tr('Gửi', 'Send', '发送')}
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      )}
    </div>
  );
};
