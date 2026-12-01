import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Loader2, Sparkles } from 'lucide-react';
import { callUserAI } from '../services/userAIService';
import { useTranslation } from '../i18n';

interface ArticleAiCompanionProps {
  title: string;
  excerpt: string;
  contentHtml: string;
}

export const ArticleAiCompanion: React.FC<ArticleAiCompanionProps> = ({
  title,
  excerpt,
  contentHtml,
}) => {
  const { isEn } = useTranslation();
  const [aiBusy, setAiBusy] = useState(false);
  const [aiResult, setAiResult] = useState('');
  const [aiError, setAiError] = useState('');

  const runPrompt = async (instruction: string) => {
    setAiBusy(true);
    setAiError('');
    const plain = contentHtml.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 7500);
    const langConstraint = isEn
      ? 'Respond strictly in clear, concise academic & practical English with zero Vietnamese words.'
      : 'Trả lời bằng tiếng Việt súc tích, dễ áp dụng cho sinh viên Marketing.';
    try {
      const reply = await callUserAI({
        prompt: `${instruction}\n${langConstraint}\n\nTitle: ${title}\nContent:\n${plain || excerpt}`,
      });
      setAiResult(reply);
    } catch (err) {
      setAiError(
        err instanceof Error
          ? err.message
          : isEn
            ? 'Please configure your free personal AI API Key in AI Lab first.'
            : 'Vui lòng cài đặt AI API Key miễn phí tại trang AI Lab.',
      );
    } finally {
      setAiBusy(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-3">
      <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-slate-100">
        <span className="text-xs font-extrabold uppercase tracking-wider text-ink-900 flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-brand-600" />
          <span>{isEn ? 'AI READING COPILOT (BYOK)' : 'TRỢ LÝ AI ĐỌC BÀI (BYOK)'}</span>
        </span>
        <Link to="/ai-lab" className="text-[11px] font-bold text-brand-600 hover:underline">
          {isEn ? 'Set Key →' : 'Cài Key →'}
        </Link>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          disabled={aiBusy}
          onClick={() =>
            runPrompt(
              isEn
                ? 'Summarize the 3 most actionable takeaways from this article as bullet points.'
                : 'Tóm tắt 3 ý cốt lõi quan trọng nhất của bài viết dưới dạng gạch đầu dòng.',
            )
          }
          className="px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:border-brand-500 hover:bg-brand-50 text-xs font-semibold text-ink-800 transition-colors disabled:opacity-50"
        >
          {isEn ? '3 Key Takeaways' : 'Tóm tắt 3 ý chính'}
        </button>
        <button
          type="button"
          disabled={aiBusy}
          onClick={() =>
            runPrompt(
              isEn
                ? 'Explain the core concept of this article simply with a concrete real-world marketing example.'
                : 'Giải thích nội dung chính của bài viết thật đơn giản bằng ví dụ thực tế cho sinh viên năm 2.',
            )
          }
          className="px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:border-brand-500 hover:bg-brand-50 text-xs font-semibold text-ink-800 transition-colors disabled:opacity-50"
        >
          {isEn ? 'Explain Simply' : 'Giải thích dễ hiểu'}
        </button>
        <button
          type="button"
          disabled={aiBusy}
          onClick={() =>
            runPrompt(
              isEn
                ? 'Create 5 multiple-choice review questions with brief answer keys based on this article.'
                : 'Tạo 5 câu hỏi trắc nghiệm ôn tập kèm đáp án ngắn dựa trên bài viết này.',
            )
          }
          className="px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:border-brand-500 hover:bg-brand-50 text-xs font-semibold text-ink-800 transition-colors disabled:opacity-50"
        >
          {isEn ? 'Generate 5 Quiz Qs' : 'Tạo 5 câu ôn tập'}
        </button>
      </div>

      {aiBusy && (
        <div className="flex items-center gap-2 text-xs text-brand-600 font-medium">
          <Loader2 className="w-3.5 h-3.5 animate-spin" />
          <span>{isEn ? 'AI Copilot is analyzing the article...' : 'Trợ lý AI đang phân tích bài viết...'}</span>
        </div>
      )}
      {aiError && (
        <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700 space-y-1">
          <p>{aiError}</p>
          <Link to="/ai-lab" className="font-bold underline inline-block">
            {isEn ? 'Open AI Lab to configure a free Gemini API Key →' : 'Mở AI Lab để dán Gemini Key miễn phí →'}
          </Link>
        </div>
      )}
      {aiResult && (
        <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-ink-800 whitespace-pre-wrap leading-relaxed max-h-80 overflow-y-auto">
          {aiResult}
        </div>
      )}
    </div>
  );
};
