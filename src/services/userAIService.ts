import { articles } from '../data/articles';
import { allPlatformTools } from '../data/aiTools';
import { caseStudies } from '../data/caseStudies';
import { getStaticMarketingBooks } from './booksCatalogService';
import { getPublishedArticles } from '../utils/blog';
import { normalizeVietnamese } from '../utils/search';
import { getLanguage, type SupportedLanguage } from '../i18n/i18nService';

export type AIProvider = 'gemini' | 'openai' | 'openrouter';

export interface UserAIConfig {
  provider: AIProvider;
  model: string;
  apiKey: string;
  storageMode: 'local' | 'session';
}

export interface AIChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

export interface AIModelOption {
  id: string;
  label: string;
  labelEn: string;
  labelZh?: string;
  note: string;
  noteEn: string;
  noteZh?: string;
}

const KEY_PROVIDER = 'm2s_ai_provider';
const KEY_MODEL = 'm2s_ai_model';
const KEY_API = 'm2s_ai_key';
const KEY_STORAGE_MODE = 'm2s_ai_storage_mode';

// Mã model kiểm tra trên ai.google.dev/gemini-api/docs/models và developers.openai.com (12/2026).
// Các model 2.5 chỉ còn mở cho tài khoản đã từng dùng, nên key mới cần model 3.x.
export const DEFAULT_MODELS: Record<AIProvider, string> = {
  gemini: 'gemini-3.6-flash',
  openai: 'gpt-6-luna',
  openrouter: 'openrouter/auto',
};

export const MODEL_OPTIONS: Record<AIProvider, AIModelOption[]> = {
  gemini: [
    { id: 'gemini-3.6-flash', label: 'Gemini 3.6 Flash', labelEn: 'Gemini 3.6 Flash', labelZh: 'Gemini 3.6 Flash', note: 'Khuyên dùng, cân bằng chất lượng và tốc độ', noteEn: 'Recommended: balanced quality and speed', noteZh: '推荐：兼顾质量与速度' },
    { id: 'gemini-3.8-flash', label: 'Gemini 3.8 Flash', labelEn: 'Gemini 3.8 Flash', labelZh: 'Gemini 3.8 Flash', note: 'Mạnh nhất dòng Flash, hợp chấm bài dài', noteEn: 'Strongest Flash model, good for long reviews', noteZh: '最强 Flash 模型，适合长篇批改' },
    { id: 'gemini-3.5-flash-lite', label: 'Gemini 3.5 Flash-Lite', labelEn: 'Gemini 3.5 Flash-Lite', labelZh: 'Gemini 3.5 Flash-Lite', note: 'Nhanh, tiết kiệm hạn mức miễn phí', noteEn: 'Fast, saves free-tier quota', noteZh: '响应快，节省免费额度' },
    { id: 'gemini-3.1-flash-lite', label: 'Gemini 3.1 Flash-Lite', labelEn: 'Gemini 3.1 Flash-Lite', labelZh: 'Gemini 3.1 Flash-Lite', note: 'Dự phòng khi model khác hết hạn mức', noteEn: 'Fallback when other models hit quota', noteZh: '其他模型超额时的备用模型' },
  ],
  openai: [
    { id: 'gpt-6-luna', label: 'GPT-6 Luna', labelEn: 'GPT-6 Luna', labelZh: 'GPT-6 Luna', note: 'Khuyên dùng, rẻ nhất ($0,10/$0,50 mỗi 1M token)', noteEn: 'Recommended, lowest cost ($0.10/$0.50 per 1M tokens)', noteZh: '推荐，成本最低（每百万 Token $0.10/$0.50）' },
    { id: 'gpt-5-mini', label: 'GPT-5 mini', labelEn: 'GPT-5 mini', labelZh: 'GPT-5 mini', note: 'Rẻ, đủ tốt cho hỏi đáp và chấm bài', noteEn: 'Low cost, good for Q&A and reviews', noteZh: '经济实惠，适合问答与批改' },
    { id: 'gpt-4o-mini', label: 'GPT-4o mini', labelEn: 'GPT-4o mini', labelZh: 'GPT-4o mini', note: 'Model cũ, phản hồi nhanh', noteEn: 'Older model, fast replies', noteZh: '较旧模型，响应迅速' },
  ],
  openrouter: [
    { id: 'openrouter/auto', label: 'Auto (OpenRouter chọn)', labelEn: 'Auto (OpenRouter picks)', labelZh: 'Auto（OpenRouter 自动路由）', note: 'OpenRouter tự chọn model phù hợp', noteEn: 'OpenRouter routes to a suitable model', noteZh: 'OpenRouter 自动选择合适模型' },
  ],
};

// Thứ tự thử lại khi model đang chọn không khả dụng hoặc hết hạn mức.
const GEMINI_FALLBACKS = ['gemini-3.6-flash', 'gemini-3.5-flash-lite', 'gemini-3.1-flash-lite'];

// Model cũ người dùng có thể đã lưu: tự nâng lên model mặc định mới.
const LEGACY_MODELS: Record<string, string> = {
  'gemini-2.5-flash': DEFAULT_MODELS.gemini,
  'gemini-2.5-flash-lite': 'gemini-3.5-flash-lite',
  'gemini-2.0-flash': DEFAULT_MODELS.gemini,
  'gemini-1.5-flash': DEFAULT_MODELS.gemini,
  'google/gemini-2.5-flash': DEFAULT_MODELS.openrouter,
};

function upgradeModel(provider: AIProvider, model: string | null): string {
  const m = (model || '').trim();
  if (!m) return DEFAULT_MODELS[provider];
  return LEGACY_MODELS[m] ?? m;
}

export const AI_UPDATED_EVENT = 'm2s:ai-config-updated';

const DEFAULT_SYSTEM_PROMPT =
  'Bạn là Trợ lý AI Marketing2Student chuyên về Digital Marketing, MarTech, Đo lường GA4/A-B Testing, AI Marketing và Nghiên cứu khóa luận sinh viên. Trả lời tiếng Việt súc tích, có cấu trúc rõ ràng, bám sát dữ liệu thực tế.';

function getStorage(mode: 'local' | 'session'): Storage | null {
  if (typeof window === 'undefined') return null;
  try {
    return mode === 'session' ? window.sessionStorage : window.localStorage;
  } catch {
    return null;
  }
}

function isProvider(v: string | null): v is AIProvider {
  return v === 'gemini' || v === 'openai' || v === 'openrouter';
}

export function getUserAIConfig(): UserAIConfig {
  const empty: UserAIConfig = { provider: 'gemini', model: DEFAULT_MODELS.gemini, apiKey: '', storageMode: 'local' };
  if (typeof window === 'undefined') return empty;
  try {
    const sessionKey = window.sessionStorage.getItem(KEY_API);
    if (sessionKey) {
      const raw = window.sessionStorage.getItem(KEY_PROVIDER);
      const provider: AIProvider = isProvider(raw) ? raw : 'gemini';
      return {
        provider,
        model: upgradeModel(provider, window.sessionStorage.getItem(KEY_MODEL)),
        apiKey: sessionKey,
        storageMode: 'session',
      };
    }

    const raw = window.localStorage.getItem(KEY_PROVIDER);
    const provider: AIProvider = isProvider(raw) ? raw : 'gemini';
    return {
      provider,
      model: upgradeModel(provider, window.localStorage.getItem(KEY_MODEL)),
      apiKey: window.localStorage.getItem(KEY_API) || '',
      storageMode: (window.localStorage.getItem(KEY_STORAGE_MODE) as 'local' | 'session') || 'local',
    };
  } catch {
    return empty;
  }
}

export function saveUserAIConfig(config: UserAIConfig): void {
  const cleanKey = config.apiKey.trim();
  const cleanModel = config.model.trim() || DEFAULT_MODELS[config.provider];

  try {
    for (const store of [window.localStorage, window.sessionStorage]) {
      store.removeItem(KEY_API);
      store.removeItem(KEY_PROVIDER);
      store.removeItem(KEY_MODEL);
    }
    window.localStorage.setItem(KEY_STORAGE_MODE, config.storageMode);

    const target = getStorage(config.storageMode);
    if (target) {
      target.setItem(KEY_PROVIDER, config.provider);
      target.setItem(KEY_MODEL, cleanModel);
      target.setItem(KEY_API, cleanKey);
    }
    window.dispatchEvent(new CustomEvent(AI_UPDATED_EVENT));
  } catch {
    // Ignore storage write errors
  }
}

export function clearUserAIConfig(): void {
  try {
    for (const store of [window.localStorage, window.sessionStorage]) {
      store.removeItem(KEY_PROVIDER);
      store.removeItem(KEY_MODEL);
      store.removeItem(KEY_API);
      store.removeItem(KEY_STORAGE_MODE);
    }
    window.dispatchEvent(new CustomEvent(AI_UPDATED_EVENT));
  } catch {
    // Ignore
  }
}

export type AIErrorKind = 'no_key' | 'invalid_key' | 'quota' | 'model' | 'network' | 'blocked' | 'empty' | 'other';

/** Lỗi gọi AI đã phân loại, kèm thông điệp dễ hiểu cho sinh viên. */
export class UserAIError extends Error {
  kind: AIErrorKind;
  detail: string;
  constructor(kind: AIErrorKind, message: string, detail = '') {
    super(message);
    this.name = 'UserAIError';
    this.kind = kind;
    this.detail = detail;
  }
}

function friendlyMessage(kind: AIErrorKind, provider: AIProvider, model: string, isEn: boolean): string {
  const activeLang: SupportedLanguage = getLanguage();
  const isZh = activeLang === 'zh';
  const vi: Record<AIErrorKind, string> = {
    no_key: 'Bạn chưa nhập AI API Key cá nhân. Vui lòng cài đặt tại trang AI Lab (/ai-lab).',
    invalid_key: 'API Key không hợp lệ hoặc đã bị thu hồi. Hãy sao chép lại key (không thừa dấu cách) hoặc tạo key mới.',
    quota: 'Đã chạm hạn mức của key (giới hạn số lượt mỗi phút/ngày ở gói miễn phí). Hãy đợi 1 phút rồi thử lại, hoặc chọn model Flash-Lite.',
    model: `Model "${model}" không khả dụng với key này. Hãy chọn model khác trong mục Tùy chọn nâng cao.`,
    network: 'Không kết nối được tới máy chủ AI. Kiểm tra mạng, tắt trình chặn quảng cáo/VPN rồi thử lại.',
    blocked: 'AI từ chối trả lời nội dung này theo chính sách an toàn. Hãy diễn đạt lại yêu cầu.',
    empty: 'AI không trả về nội dung. Hãy thử lại hoặc rút ngắn yêu cầu.',
    other: `Lỗi khi gọi ${provider.toUpperCase()}.`,
  };
  const en: Record<AIErrorKind, string> = {
    no_key: 'You have not added a personal AI API Key yet. Set it up in AI Lab (/ai-lab).',
    invalid_key: 'The API Key is invalid or revoked. Copy it again (no extra spaces) or create a new key.',
    quota: 'Your key hit its rate limit (free tiers cap requests per minute/day). Wait a minute and retry, or pick a Flash-Lite model.',
    model: `Model "${model}" is not available for this key. Pick another model under Advanced options.`,
    network: 'Could not reach the AI server. Check your connection, disable ad blockers/VPN and retry.',
    blocked: 'The AI declined this request under its safety policy. Please rephrase.',
    empty: 'The AI returned no content. Retry or shorten your request.',
    other: `Error calling ${provider.toUpperCase()}.`,
  };
  const zh: Record<AIErrorKind, string> = {
    no_key: '您尚未配置个人 AI API Key，请前往 AI Lab (/ai-lab) 添加。',
    invalid_key: 'API Key 无效或已失效，请重新复制（注意勿含多余空格）或创建新密钥。',
    quota: '已触及 Key 的速率限制（免费额度限制每分钟/每日请求数）。请等待 1 分钟后重试，或切换为 Flash-Lite 模型。',
    model: `当前 Key 无法使用模型“${model}”，请在“高级选项”中选择其他模型。`,
    network: '无法连接到 AI 服务器。请检查网络、关闭广告拦截或 VPN 后重试。',
    blocked: 'AI 根据安全策略拒绝了此请求，请调整表述后重试。',
    empty: 'AI 未返回内容，请重试或精简提示词。',
    other: `调用 ${provider.toUpperCase()} 出错。`,
  };
  return (isZh ? zh : isEn ? en : vi)[kind];
}

function classifyHttp(status: number, msg: string): AIErrorKind {
  const m = msg.toLowerCase();
  if (status === 429 || m.includes('quota') || m.includes('rate limit') || m.includes('resource_exhausted')) return 'quota';
  if (m.includes('api key not valid') || m.includes('api_key_invalid') || m.includes('incorrect api key') || status === 401) {
    return 'invalid_key';
  }
  if (status === 404 || m.includes('not found') || m.includes('does not exist') || m.includes('not supported') || m.includes('no longer available')) {
    return 'model';
  }
  if (status === 403) return m.includes('model') ? 'model' : 'invalid_key';
  return 'other';
}

const isOpenAIReasoningModel = (model: string) => /^(gpt-([5-9]|\d{2})|o\d)/i.test(model);

async function requestOnce(
  cfg: UserAIConfig,
  model: string,
  systemText: string,
  messages: AIChatMessage[],
  maxTokens: number,
  temperature: number,
  isEn: boolean,
): Promise<string> {
  const apiKey = cfg.apiKey.trim();
  let res: Response;
  let json: any;

  try {
    if (cfg.provider === 'gemini') {
      res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemText }] },
          contents: messages.map((m) => ({ role: m.role === 'assistant' ? 'model' : 'user', parts: [{ text: m.content }] })),
          // Model 3.x tính cả token suy luận vào maxOutputTokens nên cần chừa thêm.
          generationConfig: { temperature, maxOutputTokens: Math.max(maxTokens, 1024) + 2048 },
        }),
      });
    } else {
      const endpoint =
        cfg.provider === 'openrouter' ? 'https://openrouter.ai/api/v1/chat/completions' : 'https://api.openai.com/v1/chat/completions';
      const headers: Record<string, string> = { 'Content-Type': 'application/json', Authorization: `Bearer ${apiKey}` };
      if (cfg.provider === 'openrouter') {
        headers['HTTP-Referer'] = 'https://marketing2student.com';
        headers['X-Title'] = 'Marketing2Student BYOK AI';
      }
      const reasoning = cfg.provider === 'openai' && isOpenAIReasoningModel(model);
      const body: Record<string, unknown> = {
        model,
        messages: [{ role: 'system', content: systemText }, ...messages],
      };
      if (reasoning) {
        body.max_completion_tokens = maxTokens + 4096;
      } else {
        body.max_tokens = maxTokens;
        body.temperature = temperature;
      }
      res = await fetch(endpoint, { method: 'POST', headers, body: JSON.stringify(body) });
    }
    json = await res.json().catch(() => ({}));
  } catch (err) {
    throw new UserAIError('network', friendlyMessage('network', cfg.provider, model, isEn), String(err));
  }

  if (!res.ok) {
    const raw = String(json?.error?.message || `HTTP ${res.status}`);
    const kind = classifyHttp(res.status, raw);
    throw new UserAIError(kind, friendlyMessage(kind, cfg.provider, model, isEn), raw);
  }

  let text = '';
  if (cfg.provider === 'gemini') {
    const cand = json?.candidates?.[0];
    const parts: Array<{ text?: string; thought?: boolean }> = cand?.content?.parts ?? [];
    text = parts
      .filter((p) => !p.thought && typeof p.text === 'string')
      .map((p) => p.text)
      .join('');
    if (!text && (json?.promptFeedback?.blockReason || cand?.finishReason === 'SAFETY')) {
      throw new UserAIError('blocked', friendlyMessage('blocked', cfg.provider, model, isEn));
    }
  } else {
    text = json?.choices?.[0]?.message?.content ?? '';
  }
  if (!text) throw new UserAIError('empty', friendlyMessage('empty', cfg.provider, model, isEn));
  return String(text);
}

/**
 * Gọi AI theo dạng hội thoại nhiều lượt. Với Gemini, nếu model đang chọn không khả dụng
 * hoặc hết hạn mức thì tự thử các model dự phòng.
 */
export async function chatUserAI(params: {
  messages: AIChatMessage[];
  systemPrompt?: string;
  configOverride?: UserAIConfig;
  maxTokens?: number;
  temperature?: number;
  isEn?: boolean;
}): Promise<{ text: string; model: string }> {
  const cfg = params.configOverride ?? getUserAIConfig();
  const isEn = Boolean(params.isEn);
  const model = cfg.model.trim() || DEFAULT_MODELS[cfg.provider];
  if (!cfg.apiKey.trim()) {
    throw new UserAIError('no_key', friendlyMessage('no_key', cfg.provider, model, isEn));
  }

  const systemText = params.systemPrompt || DEFAULT_SYSTEM_PROMPT;
  const maxTokens = params.maxTokens ?? 1400;
  const temperature = params.temperature ?? 0.4;
  const candidates =
    cfg.provider === 'gemini' ? [model, ...GEMINI_FALLBACKS.filter((m) => m !== model)] : [model];

  let lastErr: unknown;
  for (const m of candidates) {
    try {
      const text = await requestOnce(cfg, m, systemText, params.messages, maxTokens, temperature, isEn);
      return { text, model: m };
    } catch (err) {
      lastErr = err;
      if (!(err instanceof UserAIError) || (err.kind !== 'model' && err.kind !== 'quota')) break;
    }
  }
  throw lastErr;
}

/** Gọi AI một lượt (giữ nguyên chữ ký cũ cho các trang khác đang dùng). */
export async function callUserAI(params: {
  prompt: string;
  systemPrompt?: string;
  configOverride?: UserAIConfig;
  maxTokens?: number;
}): Promise<string> {
  const { text } = await chatUserAI({
    messages: [{ role: 'user', content: params.prompt }],
    systemPrompt: params.systemPrompt,
    configOverride: params.configOverride,
    maxTokens: params.maxTokens,
  });
  return text;
}

export async function testUserAIKey(
  config: UserAIConfig,
  isEn = false,
): Promise<{ ok: boolean; message: string; model?: string }> {
  const isZh = getLanguage() === 'zh';
  if (!config.apiKey.trim()) {
    return {
      ok: false,
      message: isZh
        ? '请先粘贴 API Key 后再测试。'
        : isEn
          ? 'Please paste an API Key first.'
          : 'Vui lòng nhập API Key trước khi kiểm tra.',
    };
  }
  try {
    const { model } = await chatUserAI({
      messages: [{ role: 'user', content: 'Reply with exactly 2 characters: OK' }],
      systemPrompt: 'Respond with OK only.',
      configOverride: config,
      maxTokens: 16,
      isEn,
    });
    const switched = model !== (config.model.trim() || DEFAULT_MODELS[config.provider]);
    return {
      ok: true,
      model,
      message: isZh
        ? `已成功连接 ${config.provider.toUpperCase()}（${model}）。${switched ? ' 所选模型不可用，已自动切换为备用模型。' : ''}`
        : isEn
          ? `Connected to ${config.provider.toUpperCase()} (${model}).${switched ? ' Your chosen model was unavailable, so the fallback model answered.' : ''}`
          : `Kết nối ${config.provider.toUpperCase()} (${model}) thành công!${switched ? ' Model bạn chọn không khả dụng nên hệ thống đã dùng model dự phòng.' : ''}`,
    };
  } catch (err) {
    return {
      ok: false,
      message:
        err instanceof Error
          ? err.message
          : isZh
            ? '无法连接到 API。'
            : isEn
              ? 'Could not reach the API.'
              : 'Không thể kết nối tới API.',
    };
  }
}

export interface RagContextItem {
  kind: 'Bài viết' | 'Công cụ AI' | 'Công cụ MarTech' | 'Case Study' | 'Sách Marketing';
  title: string;
  url: string;
  snippet: string;
  score: number;
}

// Từ phổ biến (đã bỏ dấu) không mang nghĩa tìm kiếm, tránh kéo theo kết quả lạc đề.
const STOPWORDS = new Set(
  (
    'va voi cho cua la thi ma nhu nao nhung cac mot hay hoac de duoc khong co toi minh ban em anh chi ' +
    'nen dung lam gi sao the nay kia do khi neu vi tai tu trong ngoai len xuong ra vao rat qua da dang se ' +
    'can muon biet hoi giup ve theo nhieu it moi tung cung con chua bao gio the nao o nhat hon ' +
    'what which how why who the a an and or for to of in on with is are do does i my me you your should can about'
  ).split(' '),
);

const padded = (s: string) => ` ${s.replace(/[^\p{L}\p{N}]+/gu, ' ')} `;

interface IndexedItem {
  item: Omit<RagContextItem, 'score'>;
  title: string;
  hay: string;
}

let corpusCache: IndexedItem[] | null = null;

/** Gom bài viết, công cụ, case study và sách thành một chỉ mục (tạo một lần). */
function getCorpus(): IndexedItem[] {
  if (corpusCache) return corpusCache;
  const rows: IndexedItem[] = [];
  const add = (item: Omit<RagContextItem, 'score'>, titleRaw: string, hayRaw: string) =>
    rows.push({ item, title: padded(normalizeVietnamese(titleRaw)), hay: padded(normalizeVietnamese(hayRaw)) });

  for (const art of getPublishedArticles(articles)) {
    add(
      { kind: 'Bài viết', title: art.title, url: `/${art.slug}`, snippet: art.excerpt },
      art.title,
      `${art.title} ${art.excerpt} ${art.category} ${art.topic} ${art.tags.join(' ')}`,
    );
  }
  for (const tool of allPlatformTools) {
    add(
      {
        kind: tool.isAiTool ? 'Công cụ AI' : 'Công cụ MarTech',
        title: `${tool.name} (${tool.pricing})`,
        url: tool.isAiTool ? `/ai-tools/${tool.slug}` : `/cong-cu/${tool.slug}`,
        snippet: `${tool.tagline}. ${tool.studentTip}`,
      },
      tool.name,
      `${tool.name} ${tool.tagline} ${tool.excerpt} ${tool.category} ${tool.tags.join(' ')} ${tool.whatIsIt || ''}`,
    );
  }
  for (const cs of caseStudies) {
    add(
      { kind: 'Case Study', title: `${cs.brand} — ${cs.title}`, url: `/case-study/${cs.slug}`, snippet: cs.executiveSummary },
      `${cs.brand} ${cs.title}`,
      `${cs.brand} ${cs.title} ${cs.industry} ${cs.executiveSummary} ${cs.frameworksUsed.join(' ')}`,
    );
  }
  for (const book of getStaticMarketingBooks()) {
    add(
      { kind: 'Sách Marketing', title: `${book.title} (${book.author})`, url: `/sach/${book.slug}`, snippet: book.short_description },
      `${book.title} ${book.author}`,
      `${book.title} ${book.author} ${book.category_name} ${book.short_description}`,
    );
  }
  corpusCache = rows;
  return rows;
}

/**
 * Tìm các mục liên quan nhất trong kho Marketing2Student cho câu hỏi.
 * Bỏ từ dừng, ưu tiên cụm 2 âm tiết và cho từ hiếm trọng số cao hơn (IDF),
 * để các từ quá phổ biến như "công cụ", "chiến dịch" không lấn át từ khóa chính.
 */
export function searchPlatformContext(query: string, limit = 8): RagContextItem[] {
  const words = normalizeVietnamese(query)
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .split(/\s+/)
    .filter(Boolean);
  const unigrams = Array.from(new Set(words.filter((t) => t.length >= 2 && !STOPWORDS.has(t))));
  if (unigrams.length === 0) return [];
  const bigrams = Array.from(
    new Set(
      words
        .slice(0, -1)
        .map((w, i) => [w, words[i + 1]])
        .filter(([a, b]) => !STOPWORDS.has(a) && !STOPWORDS.has(b))
        .map(([a, b]) => `${a} ${b}`),
    ),
  );

  const corpus = getCorpus();
  const n = corpus.length;
  const terms = [
    ...bigrams.map((t) => ({ t, boost: 1.6 })),
    ...unigrams.map((t) => ({ t, boost: 1 })),
  ]
    .map(({ t, boost }) => {
      const needle = ` ${t} `;
      const df = corpus.reduce((c, row) => (row.hay.includes(needle) ? c + 1 : c), 0);
      return { needle, weight: df === 0 ? 0 : boost * Math.log(1 + n / df) };
    })
    .filter((x) => x.weight > 0);
  if (terms.length === 0) return [];

  const scored: RagContextItem[] = [];
  for (const row of corpus) {
    let score = 0;
    for (const { needle, weight } of terms) {
      if (row.title.includes(needle)) score += weight * 2;
      else if (row.hay.includes(needle)) score += weight;
    }
    if (score > 0) scored.push({ ...row.item, score });
  }
  scored.sort((a, b) => b.score - a.score);
  const top = scored[0]?.score ?? 0;
  return scored.filter((r) => r.score >= top * 0.35).slice(0, limit);
}
