import React, { useState } from 'react';
import { ExternalLink, Eye, EyeOff, KeyRound, Loader2, Lock } from 'lucide-react';
import { DEFAULT_MODELS, getUserAIConfig, saveUserAIConfig, testUserAIKey, type AIProvider, type UserAIConfig } from '../../services/userAIService';

const PROVIDERS: { id: AIProvider; label: string; keyUrl: string }[] = [
  { id: 'gemini', label: 'Gemini (có gói miễn phí)', keyUrl: 'https://aistudio.google.com/apikey' },
  { id: 'openai', label: 'OpenAI', keyUrl: 'https://platform.openai.com/api-keys' },
  { id: 'openrouter', label: 'OpenRouter', keyUrl: 'https://openrouter.ai/keys' },
];

/** Form nhập key rút gọn, dùng chung cấu hình với AI Lab (/ai-lab). */
export const AiKeyForm: React.FC<{ isEn: boolean; isZh: boolean; onDone: () => void }> = ({ isEn, isZh, onDone }) => {
  const tr = (vi: string, en: string, zh: string) => (isZh ? zh : isEn ? en : vi);
  const current = getUserAIConfig();
  const [provider, setProvider] = useState<AIProvider>(current.provider);
  const [apiKey, setApiKey] = useState(current.apiKey);
  const [storageMode, setStorageMode] = useState<'local' | 'session'>(current.storageMode);
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const keyUrl = PROVIDERS.find((p) => p.id === provider)?.keyUrl ?? PROVIDERS[0].keyUrl;

  const submit = async () => {
    const model = provider === current.provider && current.model ? current.model : DEFAULT_MODELS[provider];
    const cfg: UserAIConfig = { provider, model, apiKey: apiKey.trim(), storageMode };
    setBusy(true);
    setMsg(null);
    const res = await testUserAIKey(cfg, isEn);
    setBusy(false);
    setMsg({ ok: res.ok, text: res.message });
    if (res.ok) {
      saveUserAIConfig({ ...cfg, model: res.model || model });
      onDone();
    }
  };

  return (
    <div className="rounded-xl border border-violet-200 bg-violet-50/50 p-4 space-y-3">
      <div className="flex items-center gap-2 text-xs font-extrabold text-ink-900">
        <KeyRound className="w-4 h-4 text-violet-600" />
        {tr('Kết nối AI key của bạn (2 phút)', 'Connect your AI key (2 minutes)', '连接个人 AI Key（2 分钟）')}
      </div>
      <ol className="text-[11.5px] text-ink-600 space-y-1 list-decimal pl-4">
        <li>
          {tr('Mở ', 'Open ', '打开 ')}
          <a href={keyUrl} target="_blank" rel="noreferrer" className="font-bold text-violet-700 hover:underline inline-flex items-center gap-0.5">
            {tr('trang tạo key', 'the key page', '密钥创建页')} <ExternalLink className="w-3 h-3" />
          </a>
          {provider === 'gemini'
            ? tr(
                ', đăng nhập Google, bấm “Create API key” (gói miễn phí, không cần thẻ).',
                ', sign in with Google and press “Create API key” (free tier, no card needed).',
                '，登录 Google 并点击 “Create API key”（免费额度，无需绑卡）。',
              )
            : tr(
                ' và tạo key. Nhà cung cấp này tính phí theo lượt dùng.',
                ' and create a key. This provider bills per use.',
                ' 并创建密钥。该服务商按用量计费。',
              )}
        </li>
        <li>
          {tr(
            'Dán key vào ô dưới rồi bấm Kiểm tra & lưu.',
            'Paste the key below and press Test & save.',
            '粘贴密钥至下方并点击测试与保存。',
          )}
        </li>
      </ol>
      <div className="grid grid-cols-1 sm:grid-cols-[180px_1fr] gap-2">
        <select
          value={provider}
          onChange={(e) => setProvider(e.target.value as AIProvider)}
          className="px-3 py-2 rounded-lg border border-slate-200 bg-white text-xs font-semibold"
          aria-label={tr('Nhà cung cấp AI', 'AI provider', 'AI 服务商')}
        >
          {PROVIDERS.map((p) => (
            <option key={p.id} value={p.id}>
              {isZh
                ? p.label.replace(' (có gói miễn phí)', '（提供免费额度）')
                : isEn
                  ? p.label.replace(' (có gói miễn phí)', ' (free tier)')
                  : p.label}
            </option>
          ))}
        </select>
        <div className="relative">
          <input
            type={show ? 'text' : 'password'}
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
            placeholder={provider === 'gemini' ? 'AIza...' : 'sk-...'}
            autoComplete="off"
            spellCheck={false}
            className="w-full px-3 py-2 pr-9 rounded-lg border border-slate-200 bg-white text-xs font-mono"
            aria-label="API key"
          />
          <button
            type="button"
            onClick={() => setShow(!show)}
            className="absolute right-2 top-1/2 -translate-y-1/2 text-ink-400 hover:text-ink-700"
            aria-label={show ? tr('Ẩn key', 'Hide key', '隐藏密钥') : tr('Hiện key', 'Show key', '显示密钥')}
          >
            {show ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-3 text-[11.5px] text-ink-700">
        <label className="inline-flex items-center gap-1.5 cursor-pointer">
          <input type="radio" checked={storageMode === 'local'} onChange={() => setStorageMode('local')} />
          {tr('Nhớ trên máy này', 'Remember on this device', '在此设备记住')}
        </label>
        <label className="inline-flex items-center gap-1.5 cursor-pointer">
          <input type="radio" checked={storageMode === 'session'} onChange={() => setStorageMode('session')} />
          {tr('Chỉ phiên này (máy dùng chung)', 'This tab only (shared computer)', '仅当前标签页（公用电脑）')}
        </label>
        <button
          type="button"
          disabled={busy || !apiKey.trim()}
          onClick={submit}
          className="ml-auto px-4 py-2 rounded-lg bg-violet-600 hover:bg-violet-700 disabled:opacity-50 text-white text-xs font-bold inline-flex items-center gap-1.5"
        >
          {busy ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <KeyRound className="w-3.5 h-3.5" />}
          {tr('Kiểm tra & lưu', 'Test & save', '测试并保存')}
        </button>
      </div>
      {msg && (
        <p className={`text-[11.5px] font-semibold ${msg.ok ? 'text-emerald-700' : 'text-rose-700'}`}>{msg.text}</p>
      )}
      <p className="text-[11px] text-ink-500 flex items-start gap-1.5">
        <Lock className="w-3.5 h-3.5 mt-0.5 shrink-0" />
        {tr(
          'Key chỉ nằm trong trình duyệt này và chỉ gửi tới nhà cung cấp AI, không gửi về Marketing2Student, không nằm trong link chia sẻ hay file xuất. Key này dùng chung với AI Lab.',
          'Your key stays in this browser and is sent only to the AI provider, never to Marketing2Student. It is never put in share links or exported files. The same key works in AI Lab.',
          '您的密钥仅保存在当前浏览器，直连 AI 服务商，不会发送给 Marketing2Student，也不会写入分享链接或导出文件。与 AI Lab 共用同一密钥。',
        )}
      </p>
    </div>
  );
};
