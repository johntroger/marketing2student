import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ExternalLink,
  GraduationCap,
  KeyRound,
  Loader2,
  Send,
  Shield,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { useSEO } from '../utils/useSEO';
import { useTranslation } from '../i18n';
import {
  callUserAI,
  clearUserAIConfig,
  DEFAULT_MODELS,
  getUserAIConfig,
  saveUserAIConfig,
  searchPlatformContext,
  testUserAIKey,
  type AIProvider,
  type RagContextItem,
  type UserAIConfig,
} from '../services/userAIService';

type LabTab = 'copilot' | 'review';
type ReviewMode = 'imc_plan' | 'thesis' | 'prompt_copy';

export const AILabPage: React.FC = () => {
  const { isEn } = useTranslation();
  useSEO({
    title: isEn
      ? 'Personal AI Copilot (BYOK) & Marketing Project Reviewer | Marketing2Student'
      : 'Trợ lý AI Cá nhân (BYOK) & Chấm Đồ án Marketing | Marketing2Student',
    description: isEn
      ? 'Connect your personal API Key (free Gemini, OpenAI, OpenRouter) directly in your browser to query Marketing2Student knowledge and review IMC Plans / Theses.'
      : 'Kết nối API Key cá nhân (Gemini miễn phí, OpenAI, OpenRouter) ngay trên trình duyệt để hỏi đáp kho tri thức Marketing2Student và nhận xét Đồ án / Khóa luận.',
    canonicalUrl: 'https://marketing2student.com/ai-lab',
  });

  const [config, setConfig] = useState<UserAIConfig>(() => getUserAIConfig());
  const [testResult, setTestResult] = useState<{ ok: boolean; message: string } | null>(null);
  const [testing, setTesting] = useState(false);
  const [showAdvanced, setShowAdvanced] = useState(false);

  const [activeTab, setActiveTab] = useState<LabTab>('copilot');
  const [question, setQuestion] = useState('');
  const [contexts, setContexts] = useState<RagContextItem[]>([]);
  const [answer, setAnswer] = useState('');
  const [loadingAi, setLoadingAi] = useState(false);
  const [aiError, setAiError] = useState('');

  const [reviewMode, setReviewMode] = useState<ReviewMode>('imc_plan');
  const [draftText, setDraftText] = useState('');

  const handleProviderChange = (provider: AIProvider) => {
    setConfig({ ...config, provider, model: DEFAULT_MODELS[provider] });
    setTestResult(null);
  };

  const handleSave = () => {
    saveUserAIConfig(config);
    setTestResult({
      ok: true,
      message: `Đã lưu cấu hình vào ${
        config.storageMode === 'session' ? 'Session Storage (tự xóa khi đóng tab)' : 'trình duyệt cục bộ'
      }.`,
    });
  };

  const handleTest = async () => {
    setTesting(true);
    saveUserAIConfig(config);
    const res = await testUserAIKey(config);
    setTestResult(res);
    setTesting(false);
  };

  const handleClear = () => {
    clearUserAIConfig();
    setConfig({ provider: 'gemini', model: DEFAULT_MODELS.gemini, apiKey: '', storageMode: 'local' });
    setTestResult({ ok: true, message: 'Đã xóa API Key khỏi trình duyệt.' });
  };

  const handleAskCopilot = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim()) return;
    setLoadingAi(true);
    setAiError('');
    setAnswer('');

    const matched = searchPlatformContext(question, 6);
    setContexts(matched);

    if (!config.apiKey.trim()) {
      setLoadingAi(false);
      setAiError(
        'Đã lọc sẵn các bài viết & công cụ khớp nhất ở bên dưới. Hãy dán 1 mã Gemini API Key miễn phí ở khung bên trái để AI tổng hợp câu trả lời chi tiết!',
      );
      return;
    }

    const contextBlock =
      matched.length > 0
        ? matched
            .map((m, i) => `[${i + 1}] (${m.kind}) ${m.title} — ${m.url}\nTóm tắt: ${m.snippet}`)
            .join('\n\n')
        : 'Không tìm thấy mục trùng khớp trực tiếp; hãy trả lời theo kiến thức Digital Marketing & MarTech chuẩn xác.';

    try {
      const reply = await callUserAI({
        prompt: `Câu hỏi của sinh viên: "${question}"\n\nNgữ cảnh trích xuất từ Marketing2Student:\n${contextBlock}\n\nYêu cầu: Trả lời rõ ràng bằng tiếng Việt, có cấu trúc gạch đầu dòng, đề xuất cụ thể tên công cụ hoặc bài viết phù hợp từ ngữ cảnh trên.`,
      });
      setAnswer(reply);
    } catch (err) {
      setAiError(err instanceof Error ? err.message : 'Lỗi gọi AI');
    } finally {
      setLoadingAi(false);
    }
  };

  const handleReviewDraft = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!draftText.trim()) return;
    setLoadingAi(true);
    setAiError('');
    setAnswer('');

    const rubrics: Record<ReviewMode, string> = {
      imc_plan:
        'Bạn là Giảng viên & Giám đốc Chiến lược Digital Marketing. Hãy chấm bản Kế hoạch IMC / Digital Marketing Plan của sinh viên theo 4 tiêu chí: (1) Mục tiêu SMART & Chân dung Khách hàng/Insight, (2) Big Idea & Thông điệp chủ đạo, (3) Phân bổ kênh & Ngân sách (POAS/CAC/Funnel), (4) Kế hoạch đo lường KPI/GA4/UTM. Phân loại lỗi Nghiêm trọng / Trung bình / Nhẹ và gợi ý cách sửa cụ thể.',
      thesis:
        'Bạn là Giảng viên hướng dẫn Khóa luận tốt nghiệp ngành Marketing. Hãy nhận xét bản thảo theo chuẩn đại học: (1) Khoảng trống & Câu hỏi nghiên cứu, (2) Logic mô hình & Giả thuyết / Thực trạng doanh nghiệp, (3) Thang đo & Phương pháp kiểm định (SPSS/PLS-SEM) hoặc tính khả thi của giải pháp, (4) Văn phong học thuật. Chỉ ra điểm cần sửa cụ thể.',
      prompt_copy:
        'Bạn là Chuyên gia AI Marketing & Copywriting. Hãy đánh giá Prompt hoặc nội dung quảng cáo sau: (1) Độ rõ ngữ cảnh, vai trò & đối tượng mục tiêu, (2) Điểm yếu dễ gây ảo giác hoặc chung chung, (3) Viết lại 1 phiên bản tối ưu hơn hẳn để sinh viên dùng ngay.',
    };

    try {
      const reply = await callUserAI({
        systemPrompt: rubrics[reviewMode],
        prompt: `Hãy nhận xét chi tiết nội dung sau:\n\n${draftText.slice(0, 12000)}`,
        maxTokens: 1600,
      });
      setAnswer(reply);
    } catch (err) {
      setAiError(err instanceof Error ? err.message : 'Lỗi gọi AI');
    } finally {
      setLoadingAi(false);
    }
  };

  return (
    <div className="bg-surface-100 min-h-screen py-8 text-ink-900">
      <div className="w-full px-4 sm:px-6 lg:px-10 space-y-6">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-soft border border-slate-200 p-6 space-y-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-50 text-brand-700 border border-brand-200 text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{isEn ? 'Personal AI Copilot (BYOK) • 100% Browser-Local' : 'Trợ lý AI Cá nhân (BYOK) • 100% Riêng tư'}</span>
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-ink-900">
            {isEn
              ? 'AI Lab: Knowledge Copilot & Marketing Project Reviewer'
              : 'AI Lab: Hỏi đáp Kho Tri thức & Chấm Đồ án Marketing'}
          </h1>
          <p className="text-xs sm:text-sm text-ink-600 max-w-3xl">
            {isEn
              ? 'Paste your free Google Gemini (or OpenAI / OpenRouter) API Key once. Your key stays 100% in your local browser and is never transmitted through intermediary servers.'
              : 'Dán API Key miễn phí từ Google Gemini (hoặc OpenAI / OpenRouter) một lần. Key được giữ 100% trên trình duyệt của bạn, không gửi qua máy chủ trung gian.'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Key Setup */}
          <section className="lg:col-span-4 bg-white rounded-2xl shadow-soft border border-slate-200 p-6 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 font-extrabold text-sm text-ink-900">
                <KeyRound className="w-4 h-4 text-brand-600" />
                <span>{isEn ? 'Connect AI in 30 seconds' : 'Kết nối AI trong 30 giây'}</span>
              </div>
              <a
                href="https://aistudio.google.com/apikey"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[11px] font-bold text-brand-600 hover:underline"
              >
                <span>{isEn ? 'Get free Gemini Key' : 'Lấy Gemini Key miễn phí'}</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-ink-600">
                {isEn ? '1. Select AI Provider' : '1. Chọn nền tảng AI'}
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(['gemini', 'openai', 'openrouter'] as AIProvider[]).map((pv) => (
                  <button
                    key={pv}
                    type="button"
                    onClick={() => handleProviderChange(pv)}
                    className={`py-2 px-2 rounded-xl text-xs font-bold border transition-colors ${
                      config.provider === pv
                        ? 'border-brand-600 bg-brand-50 text-brand-700'
                        : 'border-slate-200 text-ink-700'
                    }`}
                  >
                    {pv === 'gemini' ? 'Gemini Free' : pv === 'openai' ? 'OpenAI' : 'OpenRouter'}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="m2s-ai-key" className="text-xs font-semibold text-ink-600">
                {isEn ? '2. Paste your API Key' : '2. Dán mã API Key của bạn'}
              </label>
              <input
                id="m2s-ai-key"
                type="password"
                placeholder={isEn ? 'Paste AIza... or sk-... here' : 'Dán AIza... hoặc sk-... vào đây'}
                value={config.apiKey}
                onChange={(e) => setConfig({ ...config, apiKey: e.target.value })}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-mono"
              />
            </div>

            <button
              type="button"
              onClick={() => setShowAdvanced((v) => !v)}
              className="inline-flex items-center gap-1 text-[11px] font-semibold text-ink-500 hover:text-ink-900"
            >
              <span>{isEn ? 'Advanced options (Model & Storage)' : 'Tùy chọn nâng cao (Model & Lưu trữ)'}</span>
              <ChevronDown className={`w-3.5 h-3.5 transition-transform ${showAdvanced ? 'rotate-180' : ''}`} />
            </button>

            {showAdvanced && (
              <div className="space-y-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-ink-600">Model AI</label>
                  <input
                    type="text"
                    value={config.model}
                    onChange={(e) => setConfig({ ...config, model: e.target.value })}
                    className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-mono"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-ink-600">
                    {isEn ? 'Storage Mode' : 'Chế độ lưu Key'}
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setConfig({ ...config, storageMode: 'local' })}
                      className={`py-1.5 rounded-lg text-[11px] font-bold border ${
                        config.storageMode === 'local' ? 'border-brand-600 bg-brand-50 text-brand-700' : 'border-slate-200 bg-white'
                      }`}
                    >
                      {isEn ? 'Remember locally' : 'Nhớ trên máy'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfig({ ...config, storageMode: 'session' })}
                      className={`py-1.5 rounded-lg text-[11px] font-bold border ${
                        config.storageMode === 'session' ? 'border-brand-600 bg-brand-50 text-brand-700' : 'border-slate-200 bg-white'
                      }`}
                    >
                      {isEn ? 'Session only' : 'Chỉ phiên này'}
                    </button>
                  </div>
                </div>
              </div>
            )}

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={handleSave}
                className="flex-1 py-2 px-3 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold"
              >
                {isEn ? 'Save Key' : 'Lưu Key'}
              </button>
              <button
                type="button"
                disabled={testing}
                onClick={handleTest}
                className="flex-1 py-2 px-3 rounded-xl border border-slate-300 hover:border-brand-600 text-xs font-bold"
              >
                {testing ? (isEn ? 'Testing...' : 'Đang thử...') : isEn ? 'Test Key' : 'Kiểm tra Key'}
              </button>
              <button
                type="button"
                onClick={handleClear}
                className="p-2 rounded-xl border border-rose-200 text-rose-600 hover:bg-rose-50"
                title={isEn ? 'Clear Key' : 'Xóa Key'}
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>

            {testResult && (
              <div
                className={`p-3 rounded-xl text-xs font-medium flex items-start gap-2 ${
                  testResult.ok ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' : 'bg-rose-50 text-rose-800 border border-rose-200'
                }`}
              >
                {testResult.ok ? <CheckCircle2 className="w-4 h-4 shrink-0" /> : <AlertCircle className="w-4 h-4 shrink-0" />}
                <span>{testResult.message}</span>
              </div>
            )}

            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-[11px] text-ink-600 flex items-start gap-2">
              <Shield className="w-4 h-4 text-brand-600 shrink-0 mt-0.5" />
              <span>
                {isEn
                  ? 'Requests are sent directly from your browser to Google/OpenAI with zero intermediary storage.'
                  : 'Mã khóa gọi trực tiếp từ trình duyệt của bạn tới Google/OpenAI, bảo mật tuyệt đối.'}
              </span>
            </div>
          </section>

          {/* Right: Copilot & Reviewer */}
          <section className="lg:col-span-8 bg-white rounded-2xl shadow-soft border border-slate-200 p-6 space-y-5">
            <div className="flex flex-wrap gap-2 border-b border-slate-100 pb-4">
              <button
                type="button"
                onClick={() => {
                  setActiveTab('copilot');
                  setAnswer('');
                  setAiError('');
                }}
                className={`px-4 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-2 border ${
                  activeTab === 'copilot' ? 'bg-brand-600 text-white border-brand-600' : 'border-slate-200 text-ink-700'
                }`}
              >
                <BookOpen className="w-4 h-4" />
                <span>{isEn ? 'Knowledge & Tool Copilot' : 'Hỏi đáp Kho Tri thức & Công cụ'}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveTab('review');
                  setAnswer('');
                  setAiError('');
                }}
                className={`px-4 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-2 border ${
                  activeTab === 'review' ? 'bg-brand-600 text-white border-brand-600' : 'border-slate-200 text-ink-700'
                }`}
              >
                <GraduationCap className="w-4 h-4" />
                <span>{isEn ? 'IMC Plan / Thesis Reviewer' : 'Chấm Kế hoạch IMC / Khóa luận'}</span>
              </button>
            </div>

            {activeTab === 'copilot' ? (
              <form onSubmit={handleAskCopilot} className="space-y-3">
                <label className="text-xs font-bold text-ink-800 block">
                  {isEn
                    ? 'Ask about Marketing Strategy, SEO, GA4, or selecting tools for your project:'
                    : 'Đặt câu hỏi về Chiến lược Marketing, SEO, GA4 hoặc chọn Công cụ cho đồ án:'}
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                    placeholder={
                      isEn
                        ? 'Example: Which $0 SEO & analytics stack should I use for a new student project site?'
                        : 'Ví dụ: Làm đồ án SEO web mới lập không có kinh phí thì dùng bộ công cụ nào?'
                    }
                    className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs sm:text-sm"
                  />
                  <button
                    type="submit"
                    disabled={loadingAi}
                    className="px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold inline-flex items-center gap-1.5 shrink-0 disabled:opacity-50"
                  >
                    {loadingAi ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                    <span>{isEn ? 'Ask AI' : 'Hỏi AI'}</span>
                  </button>
                </div>
              </form>
            ) : (
              <form onSubmit={handleReviewDraft} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {(
                    [
                      { id: 'imc_plan', label: isEn ? 'IMC / Digital Plan' : 'Kế hoạch IMC / Digital Plan' },
                      { id: 'thesis', label: isEn ? 'Thesis / Research Proposal' : 'Khóa luận / Nghiên cứu' },
                      { id: 'prompt_copy', label: isEn ? 'Prompt / Ad Copy Polish' : 'Tối ưu Prompt / Ad Copy' },
                    ] as const
                  ).map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setReviewMode(m.id)}
                      className={`py-2 px-3 rounded-xl text-xs font-bold border ${
                        reviewMode === m.id ? 'border-brand-600 bg-brand-50 text-brand-700' : 'border-slate-200 text-ink-700'
                      }`}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>
                <textarea
                  rows={7}
                  value={draftText}
                  onChange={(e) => setDraftText(e.target.value)}
                  placeholder={
                    isEn
                      ? 'Paste your Marketing Plan summary, thesis outline, or prompt for structured instructor-style feedback...'
                      : 'Dán đoạn tóm tắt Kế hoạch Marketing, Đề cương khóa luận hoặc Prompt bạn muốn AI nhận xét theo chuẩn giảng viên...'
                  }
                  className="w-full p-3.5 rounded-xl border border-slate-200 bg-slate-50 text-xs sm:text-sm"
                />
                <button
                  type="submit"
                  disabled={loadingAi}
                  className="px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold inline-flex items-center gap-2 disabled:opacity-50"
                >
                  {loadingAi ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                  <span>{isEn ? 'Review & Critique Draft' : 'Chấm & Góp ý chi tiết'}</span>
                </button>
              </form>
            )}

            {aiError && (
              <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900">
                {aiError}
              </div>
            )}

            {answer && (
              <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-ink-800 whitespace-pre-wrap leading-relaxed">
                {answer}
              </div>
            )}

            {contexts.length > 0 && activeTab === 'copilot' && (
              <div className="space-y-2.5 pt-2 border-t border-slate-100">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-500">
                  Nguồn khớp từ Marketing2Student ({contexts.length})
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {contexts.map((c, idx) => (
                    <Link
                      key={idx}
                      to={c.url}
                      className="p-3 rounded-xl border border-slate-200 hover:border-brand-500 bg-slate-50/70 space-y-1 transition-colors"
                    >
                      <span className="text-[10px] font-bold uppercase text-brand-600">{c.kind}</span>
                      <div className="text-xs font-bold text-ink-900 line-clamp-1">{c.title}</div>
                      <p className="text-[11px] text-ink-500 line-clamp-2">{c.snippet}</p>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
};
