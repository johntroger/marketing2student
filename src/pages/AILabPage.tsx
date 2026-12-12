import React, { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ExternalLink,
  Eye,
  EyeOff,
  GraduationCap,
  KeyRound,
  Library,
  Loader2,
  Lock,
  Scale,
  Shield,
  Sparkles,
  Trash2,
  Zap,
} from 'lucide-react';
import { useSEO } from '../utils/useSEO';
import { useTranslation } from '../i18n';
import {
  AI_UPDATED_EVENT,
  clearUserAIConfig,
  DEFAULT_MODELS,
  getUserAIConfig,
  MODEL_OPTIONS,
  saveUserAIConfig,
  testUserAIKey,
  type AIProvider,
  type UserAIConfig,
} from '../services/userAIService';
import { CopilotChat } from '../components/ai-lab/CopilotChat';
import { ReviewPanel } from '../components/ai-lab/ReviewPanel';
import { PromptLibrary } from '../components/ai-lab/PromptLibrary';
import { LAB_FAQ } from '../components/ai-lab/labData';

type LabTab = 'copilot' | 'review' | 'prompts';
const TABS: LabTab[] = ['copilot', 'review', 'prompts'];
const CANONICAL = 'https://marketing2student.com/ai-lab';

const PROVIDER_LABEL: Record<AIProvider, string> = {
  gemini: 'Gemini',
  openai: 'OpenAI',
  openrouter: 'OpenRouter',
};

const KEY_LINKS: Record<AIProvider, string> = {
  gemini: 'https://aistudio.google.com/apikey',
  openai: 'https://platform.openai.com/api-keys',
  openrouter: 'https://openrouter.ai/keys',
};

export const AILabPage: React.FC = () => {
  const { isEn } = useTranslation();
  const [searchParams, setSearchParams] = useSearchParams();

  useSEO({
    title: isEn
      ? 'AI Lab: Free Marketing AI Assistant, Project Reviewer & Prompt Library | Marketing2Student'
      : 'AI Lab: Trợ lý AI Marketing miễn phí, Chấm đồ án & Thư viện Prompt | Marketing2Student',
    description: isEn
      ? 'Use your own free Gemini key to chat with the Marketing2Student library, get rubric-based feedback on IMC plans, content plans, SEO briefs and theses, and run ready-made marketing prompts.'
      : 'Dùng Gemini API Key miễn phí của bạn để hỏi đáp kho tri thức Marketing2Student, chấm Kế hoạch IMC, content plan, SEO brief, khóa luận theo rubric và chạy thư viện prompt marketing.',
    canonicalUrl: CANONICAL,
    keywords: ['AI Lab', 'trợ lý AI marketing', 'chấm khóa luận AI', 'prompt marketing', 'Gemini API miễn phí', 'BYOK', 'marketing2student'],
    jsonLdSchemas: [
      {
        '@context': 'https://schema.org',
        '@type': 'WebApplication',
        name: 'Marketing2Student AI Lab',
        url: CANONICAL,
        applicationCategory: 'EducationalApplication',
        operatingSystem: 'Web browser',
        inLanguage: ['vi', 'en'],
        isAccessibleForFree: true,
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'VND' },
        audience: { '@type': 'EducationalAudience', educationalRole: 'student' },
        description: isEn
          ? 'Bring-your-own-key AI assistant for marketing students: library Q&A with sources, rubric-based project review and a marketing prompt library.'
          : 'Trợ lý AI dùng key cá nhân cho sinh viên marketing: hỏi đáp kho tri thức có nguồn, chấm đồ án theo rubric và thư viện prompt marketing.',
        featureList: isEn
          ? ['Library Q&A with cited sources', 'Rubric-based review for 7 project types', 'Marketing prompt library', 'Key stored only in your browser']
          : ['Hỏi đáp kho tri thức có trích nguồn', 'Chấm 7 loại bài theo rubric', 'Thư viện prompt marketing', 'Key chỉ lưu trên trình duyệt của bạn'],
        author: { '@type': 'Person', name: 'ThS. Trần Thanh Tùng', url: 'https://marketing2student.com/gioi-thieu' },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: LAB_FAQ.map((f) => ({
          '@type': 'Question',
          name: isEn ? f.qEn : f.q,
          acceptedAnswer: { '@type': 'Answer', text: isEn ? f.aEn : f.a },
        })),
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: isEn ? 'Home' : 'Trang chủ', item: 'https://marketing2student.com/' },
          { '@type': 'ListItem', position: 2, name: 'AI Lab', item: CANONICAL },
        ],
      },
    ],
  });

  const [config, setConfig] = useState<UserAIConfig>(() => getUserAIConfig());
  const [savedKey, setSavedKey] = useState(() => Boolean(getUserAIConfig().apiKey.trim()));
  const [testResult, setTestResult] = useState<{ ok: boolean; message: string } | null>(null);
  const [testing, setTesting] = useState(false);
  const [showKey, setShowKey] = useState(false);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [showGuide, setShowGuide] = useState(() => !getUserAIConfig().apiKey.trim());
  const keyPanelRef = useRef<HTMLElement>(null);
  const keyInputRef = useRef<HTMLInputElement>(null);

  const tabParam = searchParams.get('tab') as LabTab | null;
  const activeTab: LabTab = tabParam && TABS.includes(tabParam) ? tabParam : 'copilot';
  const setTab = (t: LabTab) => {
    const next = new URLSearchParams(searchParams);
    if (t === 'copilot') next.delete('tab');
    else next.set('tab', t);
    setSearchParams(next, { replace: true });
  };

  useEffect(() => {
    const sync = () => setSavedKey(Boolean(getUserAIConfig().apiKey.trim()));
    window.addEventListener(AI_UPDATED_EVENT, sync);
    return () => window.removeEventListener(AI_UPDATED_EVENT, sync);
  }, []);

  const modelOptions = MODEL_OPTIONS[config.provider];
  const isCustomModel = !modelOptions.some((m) => m.id === config.model);

  const handleProviderChange = (provider: AIProvider) => {
    setConfig({ ...config, provider, model: DEFAULT_MODELS[provider] });
    setTestResult(null);
  };

  const handleSave = () => {
    if (!config.apiKey.trim()) {
      setTestResult({ ok: false, message: isEn ? 'Please paste an API Key first.' : 'Vui lòng dán API Key trước khi lưu.' });
      return;
    }
    saveUserAIConfig(config);
    setTestResult({
      ok: true,
      message: isEn
        ? `Saved ${config.storageMode === 'session' ? 'for this tab only' : 'in this browser'}. You can start asking now.`
        : `Đã lưu ${config.storageMode === 'session' ? 'cho phiên này (tự xóa khi đóng tab)' : 'trên trình duyệt này'}. Bạn có thể bắt đầu hỏi ngay.`,
    });
  };

  const handleTest = async () => {
    setTesting(true);
    setTestResult(null);
    const res = await testUserAIKey(config, isEn);
    // Lưu lại model chạy được (có thể là model dự phòng) để các lần sau không lỗi.
    const next = res.ok && res.model ? { ...config, model: res.model } : config;
    if (res.ok) {
      setShowGuide(false);
      setConfig(next);
      saveUserAIConfig(next);
    }
    setTestResult(res);
    setTesting(false);
  };

  const handleClear = () => {
    clearUserAIConfig();
    setConfig({ provider: 'gemini', model: DEFAULT_MODELS.gemini, apiKey: '', storageMode: 'local' });
    setTestResult({ ok: true, message: isEn ? 'API Key removed from this browser.' : 'Đã xóa API Key khỏi trình duyệt.' });
  };

  const focusKey = () => {
    setShowGuide(true);
    keyPanelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.setTimeout(() => keyInputRef.current?.focus(), 400);
  };

  const tabMeta: Record<LabTab, { icon: React.ReactNode; label: string; short: string; hint: string }> = {
    copilot: {
      icon: <BookOpen className="w-4 h-4" />,
      label: isEn ? 'Ask the library' : 'Hỏi đáp kho tri thức',
      short: isEn ? 'Ask' : 'Hỏi đáp',
      hint: isEn ? 'Chat with cited sources' : 'Trò chuyện, có trích nguồn',
    },
    review: {
      icon: <GraduationCap className="w-4 h-4" />,
      label: isEn ? 'Project reviewer' : 'Chấm bài & góp ý',
      short: isEn ? 'Review' : 'Chấm bài',
      hint: isEn ? '7 rubrics, scored /10' : '7 loại bài, chấm thang 10',
    },
    prompts: {
      icon: <Library className="w-4 h-4" />,
      label: isEn ? 'Prompt library' : 'Thư viện Prompt',
      short: 'Prompt',
      hint: isEn ? '8 fill-in templates' : '8 mẫu điền sẵn',
    },
  };

  const guideSteps = isEn
    ? [
        { t: 'Open Google AI Studio', d: 'Sign in with any Google account (your student email works).' },
        { t: 'Click "Create API key"', d: 'Choose or create a project, then copy the key starting with AIza.' },
        { t: 'Paste it here and press Test', d: 'AI Lab saves the key in your browser and picks a working model.' },
      ]
    : [
        { t: 'Mở Google AI Studio', d: 'Đăng nhập bằng tài khoản Google bất kỳ (email sinh viên cũng được).' },
        { t: 'Bấm "Create API key"', d: 'Chọn hoặc tạo project, rồi sao chép mã key bắt đầu bằng AIza.' },
        { t: 'Dán vào đây và bấm Kiểm tra', d: 'AI Lab lưu key trên trình duyệt và tự chọn model chạy được.' },
      ];

  return (
    <div className="bg-surface-100 min-h-screen py-6 sm:py-8 text-ink-900">
      <div className="w-full px-4 sm:px-6 lg:px-10 space-y-6">
        {/* Hero */}
        <header className="relative overflow-hidden rounded-2xl border border-brand-200 bg-gradient-to-br from-brand-900 via-brand-800 to-brand-600 p-6 sm:p-8 text-white shadow-soft">
          <div className="absolute -right-16 -top-16 w-64 h-64 rounded-full bg-white/5" aria-hidden="true" />
          <div className="absolute right-24 bottom-[-5rem] w-48 h-48 rounded-full bg-white/5" aria-hidden="true" />
          <div className="relative space-y-3 max-w-3xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-[11px] font-bold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{isEn ? 'AI Lab for marketing students' : 'AI Lab cho sinh viên Marketing'}</span>
            </span>
            <h1 className="text-2xl sm:text-4xl font-extrabold leading-tight">
              {isEn ? 'Your marketing AI study partner' : 'Trợ lý AI học Marketing của bạn'}
            </h1>
            <p className="text-sm sm:text-base text-brand-100">
              {isEn
                ? 'Ask questions grounded in the Marketing2Student library, get lecturer-style feedback on your plans and theses, and run proven marketing prompts. Free with your own Gemini key.'
                : 'Hỏi đáp dựa trên kho tri thức Marketing2Student, nhận góp ý kiểu giảng viên cho kế hoạch và khóa luận, chạy các prompt marketing mẫu. Miễn phí với Gemini API Key của chính bạn.'}
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {[
                { icon: <Zap className="w-3.5 h-3.5" />, text: isEn ? 'Free with Gemini' : 'Miễn phí với Gemini' },
                { icon: <Lock className="w-3.5 h-3.5" />, text: isEn ? 'Key stays in your browser' : 'Key chỉ nằm trên trình duyệt' },
                { icon: <BookOpen className="w-3.5 h-3.5" />, text: isEn ? 'Answers cite site sources' : 'Trả lời có trích nguồn' },
              ].map((c) => (
                <span key={c.text} className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/10 text-[11px] sm:text-xs font-semibold">
                  {c.icon}
                  {c.text}
                </span>
              ))}
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: key setup */}
          <aside ref={keyPanelRef} className={`${savedKey ? 'order-2 lg:order-none' : ''} lg:col-span-4 xl:col-span-3 space-y-4 lg:sticky lg:top-20 scroll-mt-20`}>
            <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h2 className="flex items-center gap-2 font-extrabold text-sm text-ink-900">
                  <KeyRound className="w-4 h-4 text-brand-600" />
                  <span>{isEn ? 'Connect your AI' : 'Kết nối AI'}</span>
                </h2>
                <span
                  className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10.5px] font-bold ${
                    savedKey ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-slate-100 text-ink-500 border border-slate-200'
                  }`}
                >
                  <span className={`w-1.5 h-1.5 rounded-full ${savedKey ? 'bg-emerald-500' : 'bg-slate-400'}`} />
                  {savedKey ? (isEn ? 'Connected' : 'Đã kết nối') : isEn ? 'Not connected' : 'Chưa kết nối'}
                </span>
              </div>

              {/* Guide */}
              <div className="rounded-xl border border-brand-100 bg-brand-50/60">
                <button
                  type="button"
                  onClick={() => setShowGuide((v) => !v)}
                  className="w-full flex items-center justify-between gap-2 px-3.5 py-2.5 text-xs font-bold text-brand-800"
                  aria-expanded={showGuide}
                >
                  <span>{isEn ? 'Get a free Gemini key in 3 steps' : 'Lấy Gemini Key miễn phí trong 3 bước'}</span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${showGuide ? 'rotate-180' : ''}`} />
                </button>
                {showGuide && (
                  <div className="px-3.5 pb-3.5 space-y-2.5">
                    <ol className="space-y-2">
                      {guideSteps.map((s, i) => (
                        <li key={s.t} className="flex gap-2.5">
                          <span className="shrink-0 w-5 h-5 rounded-full bg-brand-600 text-white text-[11px] font-extrabold flex items-center justify-center">
                            {i + 1}
                          </span>
                          <span className="text-[11.5px] text-ink-700">
                            <strong className="text-ink-900">{s.t}.</strong> {s.d}
                          </span>
                        </li>
                      ))}
                    </ol>
                    <a
                      href={KEY_LINKS.gemini}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-brand-600 hover:bg-brand-700 text-white text-[11px] font-bold"
                    >
                      <span>{isEn ? 'Open Google AI Studio' : 'Mở Google AI Studio'}</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                )}
              </div>

              <div className="space-y-1.5">
                <p className="text-xs font-semibold text-ink-600">{isEn ? 'AI provider' : 'Nền tảng AI'}</p>
                <div className="grid grid-cols-3 gap-1.5" role="radiogroup">
                  {(['gemini', 'openai', 'openrouter'] as AIProvider[]).map((pv) => (
                    <button
                      key={pv}
                      type="button"
                      role="radio"
                      aria-checked={config.provider === pv}
                      onClick={() => handleProviderChange(pv)}
                      className={`py-2 px-1 rounded-xl text-[11px] font-bold border transition-colors ${
                        config.provider === pv ? 'border-brand-600 bg-brand-50 text-brand-700' : 'border-slate-200 text-ink-700 hover:border-brand-300'
                      }`}
                    >
                      {PROVIDER_LABEL[pv]}
                      {pv === 'gemini' && <span className="block text-[9.5px] font-semibold text-emerald-600">{isEn ? 'free tier' : 'có gói free'}</span>}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label htmlFor="m2s-ai-key" className="text-xs font-semibold text-ink-600">
                    API Key
                  </label>
                  <a
                    href={KEY_LINKS[config.provider]}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] font-bold text-brand-600 hover:underline"
                  >
                    <span>{isEn ? 'Get key' : 'Lấy key'}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
                <div className="relative">
                  <input
                    ref={keyInputRef}
                    id="m2s-ai-key"
                    type={showKey ? 'text' : 'password'}
                    autoComplete="off"
                    spellCheck={false}
                    placeholder={config.provider === 'gemini' ? 'AIza...' : 'sk-...'}
                    value={config.apiKey}
                    onChange={(e) => setConfig({ ...config, apiKey: e.target.value })}
                    className="w-full pl-3 pr-9 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-mono focus:bg-white"
                  />
                  <button
                    type="button"
                    onClick={() => setShowKey((v) => !v)}
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-ink-400 hover:text-ink-800"
                    aria-label={showKey ? (isEn ? 'Hide key' : 'Ẩn key') : isEn ? 'Show key' : 'Hiện key'}
                  >
                    {showKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setShowAdvanced((v) => !v)}
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-ink-500 hover:text-ink-900"
                aria-expanded={showAdvanced}
              >
                <span>{isEn ? 'Advanced options (model & storage)' : 'Tùy chọn nâng cao (model & lưu trữ)'}</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${showAdvanced ? 'rotate-180' : ''}`} />
              </button>

              {showAdvanced && (
                <div className="space-y-3 p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="space-y-1">
                    <label htmlFor="m2s-ai-model" className="text-[11px] font-bold text-ink-600">
                      Model
                    </label>
                    <select
                      id="m2s-ai-model"
                      value={isCustomModel ? '__custom' : config.model}
                      onChange={(e) =>
                        setConfig({ ...config, model: e.target.value === '__custom' ? '' : e.target.value })
                      }
                      className="w-full px-2.5 py-2 rounded-lg border border-slate-200 bg-white text-xs"
                    >
                      {modelOptions.map((m) => (
                        <option key={m.id} value={m.id}>
                          {isEn ? m.labelEn : m.label}
                        </option>
                      ))}
                      <option value="__custom">{isEn ? 'Other (type model id)' : 'Khác (tự nhập mã model)'}</option>
                    </select>
                    {isCustomModel ? (
                      <input
                        type="text"
                        value={config.model}
                        onChange={(e) => setConfig({ ...config, model: e.target.value })}
                        placeholder={DEFAULT_MODELS[config.provider]}
                        className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-mono"
                      />
                    ) : (
                      <p className="text-[10.5px] text-ink-500">
                        {(() => {
                          const m = modelOptions.find((o) => o.id === config.model);
                          return m ? (isEn ? m.noteEn : m.note) : '';
                        })()}
                      </p>
                    )}
                  </div>
                  <div className="space-y-1">
                    <p className="text-[11px] font-bold text-ink-600">{isEn ? 'Remember key' : 'Ghi nhớ key'}</p>
                    <div className="grid grid-cols-2 gap-1.5">
                      {(['local', 'session'] as const).map((mode) => (
                        <button
                          key={mode}
                          type="button"
                          onClick={() => setConfig({ ...config, storageMode: mode })}
                          className={`py-1.5 rounded-lg text-[11px] font-bold border ${
                            config.storageMode === mode ? 'border-brand-600 bg-brand-50 text-brand-700' : 'border-slate-200 bg-white'
                          }`}
                        >
                          {mode === 'local' ? (isEn ? 'On this device' : 'Trên máy này') : isEn ? 'This tab only' : 'Chỉ phiên này'}
                        </button>
                      ))}
                    </div>
                    <p className="text-[10.5px] text-ink-500">
                      {isEn ? 'Use "This tab only" on shared or lab computers.' : 'Dùng "Chỉ phiên này" khi ở máy tính dùng chung, phòng máy.'}
                    </p>
                  </div>
                </div>
              )}

              <div className="flex gap-2">
                <button
                  type="button"
                  disabled={testing}
                  onClick={() => void handleTest()}
                  className="flex-1 py-2.5 px-3 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 disabled:opacity-60"
                >
                  {testing && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  <span>{testing ? (isEn ? 'Testing...' : 'Đang kiểm tra...') : isEn ? 'Test & save' : 'Kiểm tra & lưu'}</span>
                </button>
                <button
                  type="button"
                  onClick={handleSave}
                  className="py-2.5 px-3 rounded-xl border border-slate-300 hover:border-brand-600 text-xs font-bold"
                >
                  {isEn ? 'Save' : 'Lưu'}
                </button>
                <button
                  type="button"
                  onClick={handleClear}
                  className="p-2.5 rounded-xl border border-rose-200 text-rose-600 hover:bg-rose-50"
                  title={isEn ? 'Remove key' : 'Xóa key'}
                  aria-label={isEn ? 'Remove key' : 'Xóa key'}
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              {testResult && (
                <div
                  role="status"
                  className={`p-3 rounded-xl text-xs font-medium flex items-start gap-2 ${
                    testResult.ok ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' : 'bg-rose-50 text-rose-800 border border-rose-200'
                  }`}
                >
                  {testResult.ok ? <CheckCircle2 className="w-4 h-4 shrink-0" /> : <AlertCircle className="w-4 h-4 shrink-0" />}
                  <span>{testResult.message}</span>
                </div>
              )}
            </section>

            <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-4 space-y-3 text-[11.5px] text-ink-600">
              <div className="flex items-start gap-2">
                <Shield className="w-4 h-4 text-brand-600 shrink-0 mt-0.5" />
                <p>
                  <strong className="text-ink-900">{isEn ? 'Privacy. ' : 'Quyền riêng tư. '}</strong>
                  {isEn
                    ? 'Your key and questions go straight from your browser to the AI provider, never through Marketing2Student. On the free Gemini tier Google may use submitted content to improve its products, so remove confidential company data first.'
                    : 'Key và câu hỏi đi thẳng từ trình duyệt tới nhà cung cấp AI, không qua máy chủ Marketing2Student. Ở gói miễn phí của Gemini, Google có thể dùng nội dung gửi lên để cải thiện sản phẩm, nên hãy ẩn dữ liệu mật của doanh nghiệp trước khi dán.'}
                </p>
              </div>
              <div className="flex items-start gap-2">
                <Scale className="w-4 h-4 text-brand-600 shrink-0 mt-0.5" />
                <p>
                  <strong className="text-ink-900">{isEn ? 'Academic integrity. ' : 'Liêm chính học thuật. '}</strong>
                  {isEn
                    ? 'Use AI feedback to improve your own work. Check facts and sources yourself, and follow your course rules on AI use.'
                    : 'Dùng góp ý của AI để tự sửa bài của mình. Tự kiểm tra lại số liệu, nguồn và tuân thủ quy định dùng AI của môn học.'}
                </p>
              </div>
            </section>
          </aside>

          {/* Right: workspace */}
          <section className="lg:col-span-8 xl:col-span-9 bg-white rounded-2xl shadow-soft border border-slate-200 p-4 sm:p-6 space-y-5 min-w-0">
            <div className="grid grid-cols-3 gap-2" role="tablist">
              {TABS.map((t) => (
                <button
                  key={t}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === t}
                  onClick={() => setTab(t)}
                  className={`p-2.5 sm:px-4 sm:py-3 rounded-xl text-left border transition-colors ${
                    activeTab === t ? 'bg-brand-600 text-white border-brand-600 shadow-soft' : 'border-slate-200 text-ink-700 hover:border-brand-400'
                  }`}
                >
                  <span className="flex items-center gap-2 text-xs sm:text-sm font-bold">
                    {tabMeta[t].icon}
                    <span className="sm:hidden">{tabMeta[t].short}</span>
                    <span className="hidden sm:inline truncate">{tabMeta[t].label}</span>
                  </span>
                  <span className={`hidden sm:block text-[11px] mt-0.5 ${activeTab === t ? 'text-brand-100' : 'text-ink-500'}`}>
                    {tabMeta[t].hint}
                  </span>
                </button>
              ))}
            </div>

            <div role="tabpanel">
              {activeTab === 'copilot' && <CopilotChat isEn={isEn} hasKey={savedKey} onNeedKey={focusKey} />}
              {activeTab === 'review' && <ReviewPanel isEn={isEn} hasKey={savedKey} onNeedKey={focusKey} />}
              {activeTab === 'prompts' && <PromptLibrary isEn={isEn} hasKey={savedKey} onNeedKey={focusKey} />}
            </div>
          </section>
        </div>

        {/* FAQ */}
        <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 sm:p-6 space-y-3">
          <h2 className="text-lg font-extrabold text-ink-900">{isEn ? 'Frequently asked questions' : 'Câu hỏi thường gặp'}</h2>
          <div className="divide-y divide-slate-100">
            {LAB_FAQ.map((f) => (
              <details key={f.q} className="group py-3">
                <summary className="flex items-center justify-between gap-3 cursor-pointer list-none text-sm font-bold text-ink-900">
                  <span>{isEn ? f.qEn : f.q}</span>
                  <ChevronDown className="w-4 h-4 text-ink-400 shrink-0 transition-transform group-open:rotate-180" />
                </summary>
                <p className="mt-2 text-xs sm:text-sm text-ink-600 leading-relaxed">{isEn ? f.aEn : f.a}</p>
              </details>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
