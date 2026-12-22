import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, KeyRound, RotateCcw, Send, Sparkles } from 'lucide-react';
import { chatUserAI, type AIChatMessage } from '../../services/userAIService';
import type { RagContextItem } from '../../services/platformRagService';
import { AiMarkdown } from './AiMarkdown';
import { AnswerActions, ErrorBox, ThinkingRow } from './AnswerActions';
import { SUGGESTED_QUESTIONS } from './labData';

interface ChatTurn {
  role: 'user' | 'assistant';
  content: string;
  sources?: RagContextItem[];
  model?: string;
  noKey?: boolean;
}

const STORE_KEY = 'm2s_ai_lab_chat';
const MAX_HISTORY_TURNS = 6;

// Kho tri thức nặng khoảng 3 MB nén: chỉ tải khi người dùng bắt đầu gõ hoặc gửi câu hỏi.
const loadRag = () => import('../../services/platformRagService');

const KIND_EN: Record<RagContextItem['kind'], string> = {
  'Bài viết': 'Article',
  'Công cụ AI': 'AI tool',
  'Công cụ MarTech': 'MarTech tool',
  'Case Study': 'Case study',
  'Sách Marketing': 'Book',
};

const KIND_ZH: Record<RagContextItem['kind'], string> = {
  'Bài viết': '文章',
  'Công cụ AI': 'AI 工具',
  'Công cụ MarTech': 'MarTech 工具',
  'Case Study': '案例研究',
  'Sách Marketing': '营销图书',
};

function loadChat(): ChatTurn[] {
  try {
    const raw = window.sessionStorage.getItem(STORE_KEY);
    return raw ? (JSON.parse(raw) as ChatTurn[]) : [];
  } catch {
    return [];
  }
}

interface Props {
  isEn: boolean;
  isZh?: boolean;
  hasKey: boolean;
  onNeedKey: () => void;
}

export const CopilotChat: React.FC<Props> = ({ isEn, isZh = false, hasKey, onNeedKey }) => {
  const tr = (vi: string, en: string, zh: string) => (isZh ? zh : isEn ? en : vi);
  const [turns, setTurns] = useState<ChatTurn[]>(() => loadChat());
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      window.sessionStorage.setItem(STORE_KEY, JSON.stringify(turns.slice(-20)));
    } catch {
      // Bỏ qua lỗi bộ nhớ
    }
  }, [turns]);

  useEffect(() => {
    if (turns.length) endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [turns.length, busy]);

  const ask = async (raw: string) => {
    const question = raw.trim();
    if (!question || busy) return;
    setInput('');
    setError('');

    const history = turns.filter((t) => !t.noKey && t.content);
    setTurns((t) => [...t, { role: 'user', content: question }]);
    setBusy(true);

    let sources: RagContextItem[];
    try {
      const { searchPlatformContext } = await loadRag();
      sources = searchPlatformContext(question, 6);
    } catch {
      setError(
        tr(
          'Không tải được kho tri thức. Hãy kiểm tra mạng rồi hỏi lại.',
          'Could not load the library. Check your connection and ask again.',
          '知识库加载失败，请检查网络后重试。',
        ),
      );
      setBusy(false);
      return;
    }

    if (!hasKey) {
      setTurns((t) => [...t, { role: 'assistant', content: '', sources, noKey: true }]);
      setBusy(false);
      return;
    }

    const contextBlock = sources.length
      ? sources.map((s, i) => `[${i + 1}] (${s.kind}) ${s.title} — ${s.url}\n${s.snippet}`).join('\n\n')
      : tr(
          'Không có mục khớp trực tiếp trong kho Marketing2Student.',
          'No direct match in the Marketing2Student library.',
          'Marketing2Student 知识库中暂无直接匹配内容。',
        );

    const systemPrompt = isZh
      ? '你是 Marketing2Student 面向大学营销专业学生的 AI 学习助手，精通 Digital Marketing、MarTech、GA4 数据分析、AI 营销与论文研究。必须使用简体中文（zh-CN）回答（可保留必要的英文营销术语，严禁出现越南语）。使用清晰的 Markdown 格式（小标题、列表、对比表格）。优先基于带编号的知识库来源回答，并在句中标注 [1]、[2]。如来源未涵盖请如实说明并给出通用最佳实践，不得编造工具、价格或数据。结尾给出 1 条具体可执行的下一步建议。'
      : isEn
        ? 'You are the Marketing2Student study assistant for marketing students in Vietnam, expert in digital marketing, MarTech, GA4 analytics, AI marketing and thesis research. Answer in clear English with Markdown (short headings, bullet points, tables when comparing). Ground the answer in the numbered library sources provided and cite them inline as [1], [2]. If the sources do not cover something, say so and answer from general best practice without inventing tools, prices or statistics. End with one practical next step.'
        : 'Bạn là trợ lý học tập Marketing2Student dành cho sinh viên Marketing Việt Nam, am hiểu Digital Marketing, MarTech, đo lường GA4, AI Marketing và nghiên cứu khóa luận. Trả lời bằng tiếng Việt, định dạng Markdown (tiêu đề ngắn, gạch đầu dòng, bảng khi so sánh). Bám vào các nguồn đánh số từ kho Marketing2Student và trích dẫn ngay trong câu theo dạng [1], [2]. Nếu nguồn không đề cập thì nói rõ và trả lời theo thực hành tốt chung, không bịa tên công cụ, giá hay số liệu. Kết thúc bằng 1 bước hành động cụ thể.';

    const apiMessages: AIChatMessage[] = [
      ...history.slice(-MAX_HISTORY_TURNS * 2).map((t) => ({ role: t.role, content: t.content })),
      {
        role: 'user',
        content: isZh
          ? `问题：${question}\n\nMarketing2Student 知识库来源：\n${contextBlock}`
          : isEn
            ? `Question: ${question}\n\nMarketing2Student library sources:\n${contextBlock}`
            : `Câu hỏi: ${question}\n\nNguồn từ kho Marketing2Student:\n${contextBlock}`,
      },
    ];

    try {
      const res = await chatUserAI({ messages: apiMessages, systemPrompt, maxTokens: 1800, isEn });
      setTurns((t) => [...t, { role: 'assistant', content: res.text, sources, model: res.model }]);
    } catch (err) {
      setError(err instanceof Error ? err.message : tr('Lỗi gọi AI.', 'AI request failed.', 'AI 请求失败。'));
    } finally {
      setBusy(false);
    }
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void ask(input);
  };

  const reset = () => {
    setTurns([]);
    setError('');
  };

  return (
    <div className="space-y-4">
      {turns.length === 0 ? (
        <div className="space-y-3">
          <div className="flex items-start gap-3 p-4 rounded-xl bg-brand-50/70 border border-brand-100">
            <BookOpen className="w-5 h-5 text-brand-600 shrink-0 mt-0.5" />
            <p className="text-xs sm:text-sm text-ink-700">
              {tr(
                'Hỏi bất cứ điều gì về chiến lược marketing, SEO, GA4, công cụ AI hay khóa luận. Trợ lý tìm trong kho bài viết, công cụ, case study và sách của Marketing2Student trước, rồi trả lời kèm nguồn đánh số để bạn mở xem.',
                'Ask anything about marketing strategy, SEO, GA4, AI tools or your thesis. The assistant first searches Marketing2Student articles, tools, case studies and books, then answers with numbered sources you can open.',
                '可咨询营销战略、SEO、GA4、AI 工具或毕业论文相关问题。助手会优先检索 Marketing2Student 的文章、工具、案例与图书，再结合编号来源作答。',
              )}
            </p>
          </div>
          <p className="text-[11px] font-extrabold uppercase tracking-wider text-ink-500">
            {tr('Thử một câu hỏi', 'Try a question', '试试这些问题')}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {SUGGESTED_QUESTIONS.map((s) => {
              const qText = isZh ? s.qZh : isEn ? s.qEn : s.q;
              const topicText = isZh ? s.topicZh : isEn ? s.topicEn : s.topic;
              return (
                <button
                  key={s.q}
                  type="button"
                  onClick={() => void ask(qText)}
                  className="text-left p-3 rounded-xl border border-slate-200 bg-white hover:border-brand-500 hover:bg-brand-50/40 transition-colors"
                >
                  <span className="text-[10px] font-bold uppercase text-brand-600">{topicText}</span>
                  <span className="block text-xs text-ink-800 mt-0.5">{qText}</span>
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {turns.map((t, idx) =>
            t.role === 'user' ? (
              <div key={idx} className="flex justify-end">
                <div className="max-w-[85%] px-4 py-2.5 rounded-2xl rounded-br-md bg-brand-600 text-white text-xs sm:text-sm whitespace-pre-wrap">
                  {t.content}
                </div>
              </div>
            ) : (
              <div key={idx} className="space-y-3">
                {t.noKey ? (
                  <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-xs sm:text-sm text-amber-900 space-y-2">
                    <p>
                      {t.sources?.length
                        ? tr(
                            'Dưới đây là các mục khớp nhất trong kho. Thêm Gemini API Key miễn phí để AI viết câu trả lời đầy đủ.',
                            'Here are the best matches from the library. Add a free Gemini API key to get a full written answer.',
                            '以下是知识库中最相关的条目。添加免费的 Gemini API Key 即可生成完整解答。',
                          )
                        : tr(
                            'Chưa tìm thấy mục khớp trong kho. Thêm Gemini API Key miễn phí để AI trả lời.',
                            'No library match yet. Add a free Gemini API key so the AI can answer.',
                            '知识库中暂未匹配到条目。添加免费的 Gemini API Key 即可让 AI 直接解答。',
                          )}
                    </p>
                    <button
                      type="button"
                      onClick={onNeedKey}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-brand-600 text-white text-xs font-bold"
                    >
                      <KeyRound className="w-3.5 h-3.5" />
                      <span>{tr('Thêm API Key', 'Add API key', '添加 API Key')}</span>
                    </button>
                  </div>
                ) : (
                  <div className="p-4 sm:p-5 rounded-2xl rounded-tl-md bg-slate-50 border border-slate-200 text-xs sm:text-sm text-ink-800 space-y-3">
                    <AiMarkdown text={t.content} sources={t.sources} />
                    <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-200">
                      <span className="text-[10px] text-ink-400 font-mono">{t.model}</span>
                      <AnswerActions text={t.content} fileName={`ai-lab-tra-loi-${idx}`} isEn={isEn} isZh={isZh} />
                    </div>
                  </div>
                )}
                {t.sources && t.sources.length > 0 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                    {t.sources.map((c, i) => (
                      <Link
                        key={c.url}
                        to={c.url}
                        className="p-2.5 rounded-xl border border-slate-200 hover:border-brand-500 bg-white space-y-0.5 transition-colors"
                      >
                        <span className="flex items-center gap-1.5 text-[10px] font-bold uppercase text-brand-600">
                          <span className="inline-flex items-center justify-center w-4 h-4 rounded bg-brand-100 text-brand-700">{i + 1}</span>
                          {isZh ? KIND_ZH[c.kind] : isEn ? KIND_EN[c.kind] : c.kind}
                        </span>
                        <span className="block text-xs font-bold text-ink-900 line-clamp-1">{c.title}</span>
                        <span className="block text-[11px] text-ink-500 line-clamp-2">{c.snippet}</span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ),
          )}
          {busy && <ThinkingRow isEn={isEn} isZh={isZh} />}
          <div ref={endRef} />
        </div>
      )}

      {error && <ErrorBox message={error} />}

      <form onSubmit={onSubmit} className="space-y-2">
        <div className="flex items-end gap-2 p-2 rounded-2xl border border-slate-200 bg-white focus-within:border-brand-500 focus-within:ring-2 focus-within:ring-brand-100">
          <textarea
            rows={2}
            value={input}
            onChange={(e) => {
              if (!input) loadRag().catch(() => {});
              setInput(e.target.value);
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
                e.preventDefault();
                void ask(input);
              }
            }}
            aria-label={tr('Câu hỏi của bạn', 'Your question', '您的提问')}
            placeholder={
              turns.length
                ? tr('Hỏi tiếp...', 'Ask a follow-up question...', '继续追问...')
                : tr(
                    'VD: Làm đồ án SEO không có kinh phí thì dùng công cụ nào?',
                    'e.g. Which free tools should I use for an SEO project?',
                    '例如：零预算做 SEO 项目应该用哪些免费工具？',
                  )
            }
            className="flex-1 resize-none px-2 py-1.5 bg-transparent text-xs sm:text-sm outline-none"
          />
          <button
            type="submit"
            disabled={busy || !input.trim()}
            className="px-4 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold inline-flex items-center gap-1.5 shrink-0 disabled:opacity-40"
          >
            {hasKey ? <Send className="w-4 h-4" /> : <Sparkles className="w-4 h-4" />}
            <span>{hasKey ? tr('Gửi', 'Send', '发送') : tr('Tìm', 'Search', '搜索')}</span>
          </button>
        </div>
        <div className="flex items-center justify-between text-[11px] text-ink-400">
          <span>{tr('Enter để gửi, Shift+Enter để xuống dòng', 'Enter to send, Shift+Enter for a new line', '按 Enter 发送，Shift+Enter 换行')}</span>
          {turns.length > 0 && (
            <button type="button" onClick={reset} className="inline-flex items-center gap-1 font-bold text-ink-500 hover:text-rose-600">
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{tr('Cuộc trò chuyện mới', 'New conversation', '新建对话')}</span>
            </button>
          )}
        </div>
      </form>
    </div>
  );
};
