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
  const { isEn, isZh, tx } = useTranslation();
  const [searchParams, setSearchParams] = useSearchParams();

  useSEO({
    title: tx({
      vi: 'AI Lab: Trợ lý AI Marketing miễn phí, Chấm đồ án & Thư viện Prompt | Marketing2Student',
      en: 'AI Lab: Free Marketing AI Assistant, Project Reviewer & Prompt Library | Marketing2Student',
      zh: 'AI Lab：免费营销 AI 助手、方案批改与提示词库 | Marketing2Student',
    }),
    description: tx({
      vi: 'Dùng Gemini API Key miễn phí của bạn để hỏi đáp kho tri thức Marketing2Student, chấm Kế hoạch IMC, content plan, SEO brief, khóa luận theo rubric và chạy thư viện prompt marketing.',
      en: 'Use your own free Gemini key to chat with the Marketing2Student library, get rubric-based feedback on IMC plans, content plans, SEO briefs and theses, and run ready-made marketing prompts.',
      zh: '使用个人免费 Gemini Key 与 Marketing2Student 知识库对话，按评分标准批改 IMC 方案、内容计划、SEO Brief 与论文，并运行精选营销 Prompt。',
    }),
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
        inLanguage: ['vi', 'en', 'zh-CN'],
        isAccessibleForFree: true,
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'VND' },
        audience: { '@type': 'EducationalAudience', educationalRole: 'student' },
        description: tx({
          vi: 'Trợ lý AI dùng key cá nhân cho sinh viên marketing: hỏi đáp kho tri thức có nguồn, chấm đồ án theo rubric và thư viện prompt marketing.',
          en: 'Bring-your-own-key AI assistant for marketing students: library Q&A with sources, rubric-based project review and a marketing prompt library.',
          zh: '面向市场营销学生的自备 Key（BYOK）AI 助手：带来源知识库问答、评分标准批改与提示词库。',
        }),
        featureList: isZh
          ? ['带来源的知识库问答', '7 类营销方案评分标准批改', '营销提示词模板库', 'Key 仅保存在浏览器本地']
          : isEn
            ? ['Library Q&A with cited sources', 'Rubric-based review for 7 project types', 'Marketing prompt library', 'Key stored only in your browser']
            : ['Hỏi đáp kho tri thức có trích nguồn', 'Chấm 7 loại bài theo rubric', 'Thư viện prompt marketing', 'Key chỉ lưu trên trình duyệt của bạn'],
        author: { '@type': 'Person', name: 'ThS. Trần Thanh Tùng', url: 'https://marketing2student.com/gioi-thieu' },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: LAB_FAQ.map((f) => ({
          '@type': 'Question',
          name: tx({ vi: f.q, en: f.qEn, zh: f.qZh }),
          acceptedAnswer: { '@type': 'Answer', text: tx({ vi: f.a, en: f.aEn, zh: f.aZh }) },
        })),
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: tx({ vi: 'Trang chủ', en: 'Home', zh: '首页' }), item: 'https://marketing2student.com/' },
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
      setTestResult({
        ok: false,
        message: tx({
          vi: 'Vui lòng dán API Key trước khi lưu.',
          en: 'Please paste an API Key first.',
          zh: '请先粘贴 API Key。',
        }),
      });
      return;
    }
    saveUserAIConfig(config);
    setTestResult({
      ok: true,
      message: tx({
        vi: `Đã lưu ${config.storageMode === 'session' ? 'cho phiên này (tự xóa khi đóng tab)' : 'trên trình duyệt này'}. Bạn có thể bắt đầu hỏi ngay.`,
        en: `Saved ${config.storageMode === 'session' ? 'for this tab only' : 'in this browser'}. You can start asking now.`,
        zh: `已保存（${config.storageMode === 'session' ? '仅限当前标签页' : '保存在当前浏览器'}），现在即可开始使用。`,
      }),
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
    setTestResult({
      ok: true,
      message: tx({
        vi: 'Đã xóa API Key khỏi trình duyệt.',
        en: 'API Key removed from this browser.',
        zh: '已从当前浏览器移除 API Key。',
      }),
    });
  };

  const focusKey = () => {
    setShowGuide(true);
    keyPanelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.setTimeout(() => keyInputRef.current?.focus(), 400);
  };

  const tabMeta: Record<LabTab, { icon: React.ReactNode; label: string; short: string; hint: string }> = {
    copilot: {
      icon: <BookOpen className="w-4 h-4" />,
      label: tx({ vi: 'Hỏi đáp kho tri thức', en: 'Ask the library', zh: '知识库问答' }),
      short: tx({ vi: 'Hỏi đáp', en: 'Ask', zh: '问答' }),
      hint: tx({ vi: 'Trò chuyện, có trích nguồn', en: 'Chat with cited sources', zh: '带来源引用对话' }),
    },
    review: {
      icon: <GraduationCap className="w-4 h-4" />,
      label: tx({ vi: 'Chấm bài & góp ý', en: 'Project reviewer', zh: '作业批改与点评' }),
      short: tx({ vi: 'Chấm bài', en: 'Review', zh: '批改' }),
      hint: tx({ vi: '7 loại bài, chấm thang 10', en: '7 rubrics, scored /10', zh: '7 类评分标准 /10 分' }),
    },
    prompts: {
      icon: <Library className="w-4 h-4" />,
      label: tx({ vi: 'Thư viện Prompt', en: 'Prompt library', zh: 'Prompt 模板库' }),
      short: 'Prompt',
      hint: tx({ vi: '8 mẫu điền sẵn', en: '8 fill-in templates', zh: '8 套即填模板' }),
    },
  };

  const guideSteps = isZh
    ? [
        { t: '打开 Google AI Studio', d: '使用任意 Google 账号登录（学生邮箱亦可）。' },
        { t: '点击 “Create API key”', d: '选择或创建项目，复制以 AIza 开头的密钥。' },
        { t: '粘贴并点击测试', d: 'AI Lab 将密钥保存在浏览器本地并自动匹配可用模型。' },
      ]
    : isEn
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
              <span>{tx({ vi: 'AI Lab cho sinh viên Marketing', en: 'AI Lab for marketing students', zh: '面向营销学生的 AI 实验室' })}</span>
            </span>
            <h1 className="text-2xl sm:text-4xl font-extrabold leading-tight">
              {tx({ vi: 'Trợ lý AI học Marketing của bạn', en: 'Your marketing AI study partner', zh: '您的专属营销 AI 学习伙伴' })}
            </h1>
            <p className="text-sm sm:text-base text-brand-100">
              {tx({
                vi: 'Hỏi đáp dựa trên kho tri thức Marketing2Student, nhận góp ý kiểu giảng viên cho kế hoạch và khóa luận, chạy các prompt marketing mẫu. Miễn phí với Gemini API Key của chính bạn.',
                en: 'Ask questions grounded in the Marketing2Student library, get lecturer-style feedback on your plans and theses, and run proven marketing prompts. Free with your own Gemini key.',
                zh: '基于 Marketing2Student 知识库提问，获取导师级方案与论文批改反馈，并运行精选营销 Prompt 模板。自备免费 Gemini Key 即可使用。',
              })}
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {[
                { icon: <Zap className="w-3.5 h-3.5" />, text: tx({ vi: 'Miễn phí với Gemini', en: 'Free with Gemini', zh: 'Gemini 免费额度可用' }) },
                { icon: <Lock className="w-3.5 h-3.5" />, text: tx({ vi: 'Key chỉ nằm trên trình duyệt', en: 'Key stays in your browser', zh: 'Key 仅存浏览器本地' }) },
                { icon: <BookOpen className="w-3.5 h-3.5" />, text: tx({ vi: 'Trả lời có trích nguồn', en: 'Answers cite site sources', zh: '回答附站内来源' }) },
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
                  <span>{tx({ vi: 'Kết nối AI', en: 'Connect your AI', zh: '连接 AI' })}</span>
                </h2>
                <span
                  className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10.5px] font-bold ${
                    savedKey ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-slate-100 text-ink-500 border border-slate-200'
                  }`}
                >
                  <span className={`w-1.5 h-1.5 rounded-full ${savedKey ? 'bg-emerald-500' : 'bg-slate-400'}`} />
                  {savedKey ? tx({ vi: 'Đã kết nối', en: 'Connected', zh: '已连接' }) : tx({ vi: 'Chưa kết nối', en: 'Not connected', zh: '未连接' })}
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
                  <span>{tx({ vi: 'Lấy Gemini Key miễn phí trong 3 bước', en: 'Get a free Gemini key in 3 steps', zh: '3 步获取免费 Gemini Key' })}</span>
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
                      <span>{tx({ vi: 'Mở Google AI Studio', en: 'Open Google AI Studio', zh: '打开 Google AI Studio' })}</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                )}
              </div>

              <div className="space-y-1.5">
                <p className="text-xs font-semibold text-ink-600">{tx({ vi: 'Nền tảng AI', en: 'AI provider', zh: 'AI 服务商' })}</p>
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
                      {pv === 'gemini' && <span className="block text-[9.5px] font-semibold text-emerald-600">{tx({ vi: 'có gói free', en: 'free tier', zh: '免费额度' })}</span>}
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
                    <span>{tx({ vi: 'Lấy key', en: 'Get key', zh: '获取 Key' })}</span>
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
                    aria-label={showKey ? tx({ vi: 'Ẩn key', en: 'Hide key', zh: '隐藏 Key' }) : tx({ vi: 'Hiện key', en: 'Show key', zh: '显示 Key' })}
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
                <span>{tx({ vi: 'Tùy chọn nâng cao (model & lưu trữ)', en: 'Advanced options (model & storage)', zh: '高级选项（模型与存储）' })}</span>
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
                          {tx({ vi: m.label, en: m.labelEn, zh: m.labelZh || m.labelEn })}
                        </option>
                      ))}
                      <option value="__custom">{tx({ vi: 'Khác (tự nhập mã model)', en: 'Other (type model id)', zh: '其他（手动输入模型 ID）' })}</option>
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
                          return m ? tx({ vi: m.note, en: m.noteEn, zh: m.noteZh || m.noteEn }) : '';
                        })()}
                      </p>
                    )}
                  </div>
                  <div className="space-y-1">
                    <p className="text-[11px] font-bold text-ink-600">{tx({ vi: 'Ghi nhớ key', en: 'Remember key', zh: '记住 Key' })}</p>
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
                          {mode === 'local'
                            ? tx({ vi: 'Trên máy này', en: 'On this device', zh: '保存在本设备' })
                            : tx({ vi: 'Chỉ phiên này', en: 'This tab only', zh: '仅限当前标签页' })}
                        </button>
                      ))}
                    </div>
                    <p className="text-[10.5px] text-ink-500">
                      {tx({
                        vi: 'Dùng "Chỉ phiên này" khi ở máy tính dùng chung, phòng máy.',
                        en: 'Use "This tab only" on shared or lab computers.',
                        zh: '在公用电脑或机房使用时建议选择“仅限当前标签页”。',
                      })}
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
                  <span>{testing ? tx({ vi: 'Đang kiểm tra...', en: 'Testing...', zh: '正在测试...' }) : tx({ vi: 'Kiểm tra & lưu', en: 'Test & save', zh: '测试并保存' })}</span>
                </button>
                <button
                  type="button"
                  onClick={handleSave}
                  className="py-2.5 px-3 rounded-xl border border-slate-300 hover:border-brand-600 text-xs font-bold"
                >
                  {tx({ vi: 'Lưu', en: 'Save', zh: '保存' })}
                </button>
                <button
                  type="button"
                  onClick={handleClear}
                  className="p-2.5 rounded-xl border border-rose-200 text-rose-600 hover:bg-rose-50"
                  title={tx({ vi: 'Xóa key', en: 'Remove key', zh: '清除 Key' })}
                  aria-label={tx({ vi: 'Xóa key', en: 'Remove key', zh: '清除 Key' })}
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
                  <strong className="text-ink-900">{tx({ vi: 'Quyền riêng tư. ', en: 'Privacy. ', zh: '隐私保护：' })}</strong>
                  {tx({
                    vi: 'Key và câu hỏi đi thẳng từ trình duyệt tới nhà cung cấp AI, không qua máy chủ Marketing2Student. Ở gói miễn phí của Gemini, Google có thể dùng nội dung gửi lên để cải thiện sản phẩm, nên hãy ẩn dữ liệu mật của doanh nghiệp trước khi dán.',
                    en: 'Your key and questions go straight from your browser to the AI provider, never through Marketing2Student. On the free Gemini tier Google may use submitted content to improve its products, so remove confidential company data first.',
                    zh: '您的 Key 与提问直接从浏览器发送至 AI 服务商，不经过 Marketing2Student 服务器。免费版 Gemini 可能使用提交内容改进产品，请先移除企业敏感数据。',
                  })}
                </p>
              </div>
              <div className="flex items-start gap-2">
                <Scale className="w-4 h-4 text-brand-600 shrink-0 mt-0.5" />
                <p>
                  <strong className="text-ink-900">{tx({ vi: 'Liêm chính học thuật. ', en: 'Academic integrity. ', zh: '学术诚信：' })}</strong>
                  {tx({
                    vi: 'Dùng góp ý của AI để tự sửa bài của mình. Tự kiểm tra lại số liệu, nguồn và tuân thủ quy định dùng AI của môn học.',
                    en: 'Use AI feedback to improve your own work. Check facts and sources yourself, and follow your course rules on AI use.',
                    zh: '将 AI 反馈用于改进个人作业。请自行核对数据与来源，并遵守课程关于 AI 使用的规定。',
                  })}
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
              {activeTab === 'copilot' && <CopilotChat isEn={isEn} isZh={isZh} hasKey={savedKey} onNeedKey={focusKey} />}
              {activeTab === 'review' && <ReviewPanel isEn={isEn} isZh={isZh} hasKey={savedKey} onNeedKey={focusKey} />}
              {activeTab === 'prompts' && <PromptLibrary isEn={isEn} isZh={isZh} hasKey={savedKey} onNeedKey={focusKey} />}
            </div>
          </section>
        </div>

        {/* FAQ */}
        <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 sm:p-6 space-y-3">
          <h2 className="text-lg font-extrabold text-ink-900">
            {tx({ vi: 'Câu hỏi thường gặp', en: 'Frequently asked questions', zh: '常见问题' })}
          </h2>
          <div className="divide-y divide-slate-100">
            {LAB_FAQ.map((f) => (
              <details key={f.q} className="group py-3">
                <summary className="flex items-center justify-between gap-3 cursor-pointer list-none text-sm font-bold text-ink-900">
                  <span>{tx({ vi: f.q, en: f.qEn, zh: f.qZh })}</span>
                  <ChevronDown className="w-4 h-4 text-ink-400 shrink-0 transition-transform group-open:rotate-180" />
                </summary>
                <p className="mt-2 text-xs sm:text-sm text-ink-600 leading-relaxed">{tx({ vi: f.a, en: f.aEn, zh: f.aZh })}</p>
              </details>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
