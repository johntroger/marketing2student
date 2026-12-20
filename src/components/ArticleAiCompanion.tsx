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
  const { isEn, isZh, tx } = useTranslation();
  const [aiBusy, setAiBusy] = useState(false);
  const [aiResult, setAiResult] = useState('');
  const [aiError, setAiError] = useState('');

  const runPrompt = async (instruction: string) => {
    setAiBusy(true);
    setAiError('');
    const plain = contentHtml.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 7500);
    const langConstraint = isZh
      ? '请使用简洁清晰的简体中文回答（允许保留 GA4、SEO、STP、CAC、ROAS、AI 等必要专业英文术语），严禁输出任何越南语词汇。'
      : isEn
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
          : tx({
              vi: 'Vui lòng cài đặt AI API Key miễn phí tại trang AI Lab.',
              en: 'Please configure your free personal AI API Key in AI Lab first.',
              zh: '请先前往 AI Lab 配置您的免费个人 AI API Key。',
            }),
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
          <span>{tx({ vi: 'TRỢ LÝ AI ĐỌC BÀI (BYOK)', en: 'AI READING COPILOT (BYOK)', zh: 'AI 阅读助手 (BYOK)' })}</span>
        </span>
        <Link to="/ai-lab" className="text-[11px] font-bold text-brand-600 hover:underline">
          {tx({ vi: 'Cài Key →', en: 'Set Key →', zh: '配置 Key →' })}
        </Link>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          disabled={aiBusy}
          onClick={() =>
            runPrompt(
              tx({
                vi: 'Tóm tắt 3 ý cốt lõi quan trọng nhất của bài viết dưới dạng gạch đầu dòng.',
                en: 'Summarize the 3 most actionable takeaways from this article as bullet points.',
                zh: '请用要点列表总结本文最核心、可落地的 3 个要点。',
              }),
            )
          }
          className="px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:border-brand-500 hover:bg-brand-50 text-xs font-semibold text-ink-800 transition-colors disabled:opacity-50"
        >
          {tx({ vi: 'Tóm tắt 3 ý chính', en: '3 Key Takeaways', zh: '总结 3 个要点' })}
        </button>
        <button
          type="button"
          disabled={aiBusy}
          onClick={() =>
            runPrompt(
              tx({
                vi: 'Giải thích nội dung chính của bài viết thật đơn giản bằng ví dụ thực tế cho sinh viên năm 2.',
                en: 'Explain the core concept of this article simply with a concrete real-world marketing example.',
                zh: '请用通俗易懂的语言结合一个真实营销案例解释本文核心概念。',
              }),
            )
          }
          className="px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:border-brand-500 hover:bg-brand-50 text-xs font-semibold text-ink-800 transition-colors disabled:opacity-50"
        >
          {tx({ vi: 'Giải thích dễ hiểu', en: 'Explain Simply', zh: '通俗解释' })}
        </button>
        <button
          type="button"
          disabled={aiBusy}
          onClick={() =>
            runPrompt(
              tx({
                vi: 'Tạo 5 câu hỏi trắc nghiệm ôn tập kèm đáp án ngắn dựa trên bài viết này.',
                en: 'Create 5 multiple-choice review questions with brief answer keys based on this article.',
                zh: '请基于本文生成 5 道选择题复习题及简短答案解析。',
              }),
            )
          }
          className="px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:border-brand-500 hover:bg-brand-50 text-xs font-semibold text-ink-800 transition-colors disabled:opacity-50"
        >
          {tx({ vi: 'Tạo 5 câu ôn tập', en: 'Generate 5 Quiz Qs', zh: '生成 5 道复习题' })}
        </button>
      </div>

      {aiBusy && (
        <div className="flex items-center gap-2 text-xs text-brand-600 font-medium">
          <Loader2 className="w-3.5 h-3.5 animate-spin" />
          <span>{tx({ vi: 'Trợ lý AI đang phân tích bài viết...', en: 'AI Copilot is analyzing the article...', zh: 'AI 助手正在分析文章...' })}</span>
        </div>
      )}
      {aiError && (
        <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700 space-y-1">
          <p>{aiError}</p>
          <Link to="/ai-lab" className="font-bold underline inline-block">
            {tx({
              vi: 'Mở AI Lab để dán Gemini Key miễn phí →',
              en: 'Open AI Lab to configure a free Gemini API Key →',
              zh: '前往 AI Lab 配置免费 Gemini API Key →',
            })}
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
