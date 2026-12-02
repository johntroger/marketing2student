import { articles } from '../data/articles';
import { allPlatformTools } from '../data/aiTools';
import { caseStudies } from '../data/caseStudies';
import { getStaticMarketingBooks } from './booksCatalogService';
import { getPublishedArticles } from '../utils/blog';
import { normalizeVietnamese } from '../utils/search';

export type AIProvider = 'gemini' | 'openai' | 'openrouter';

export interface UserAIConfig {
  provider: AIProvider;
  model: string;
  apiKey: string;
  storageMode: 'local' | 'session';
}

const KEY_PROVIDER = 'm2s_ai_provider';
const KEY_MODEL = 'm2s_ai_model';
const KEY_API = 'm2s_ai_key';
const KEY_STORAGE_MODE = 'm2s_ai_storage_mode';

export const DEFAULT_MODELS: Record<AIProvider, string> = {
  gemini: 'gemini-2.5-flash',
  openai: 'gpt-4o-mini',
  openrouter: 'google/gemini-2.5-flash',
};

export const AI_UPDATED_EVENT = 'm2s:ai-config-updated';

function getStorage(mode: 'local' | 'session'): Storage | null {
  if (typeof window === 'undefined') return null;
  try {
    return mode === 'session' ? window.sessionStorage : window.localStorage;
  } catch {
    return null;
  }
}

export function getUserAIConfig(): UserAIConfig {
  if (typeof window === 'undefined') {
    return { provider: 'gemini', model: DEFAULT_MODELS.gemini, apiKey: '', storageMode: 'local' };
  }
  try {
    const sessionKey = window.sessionStorage.getItem(KEY_API);
    if (sessionKey) {
      const provider = (window.sessionStorage.getItem(KEY_PROVIDER) as AIProvider) || 'gemini';
      return {
        provider,
        model: window.sessionStorage.getItem(KEY_MODEL) || DEFAULT_MODELS[provider],
        apiKey: sessionKey,
        storageMode: 'session',
      };
    }

    const provider = (window.localStorage.getItem(KEY_PROVIDER) as AIProvider) || 'gemini';
    return {
      provider,
      model: window.localStorage.getItem(KEY_MODEL) || DEFAULT_MODELS[provider],
      apiKey: window.localStorage.getItem(KEY_API) || '',
      storageMode: (window.localStorage.getItem(KEY_STORAGE_MODE) as 'local' | 'session') || 'local',
    };
  } catch {
    return { provider: 'gemini', model: DEFAULT_MODELS.gemini, apiKey: '', storageMode: 'local' };
  }
}

export function saveUserAIConfig(config: UserAIConfig): void {
  const cleanKey = config.apiKey.trim();
  const cleanModel = config.model.trim() || DEFAULT_MODELS[config.provider];

  try {
    window.localStorage.removeItem(KEY_API);
    window.sessionStorage.removeItem(KEY_API);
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

export async function callUserAI(params: {
  prompt: string;
  systemPrompt?: string;
  configOverride?: UserAIConfig;
  maxTokens?: number;
}): Promise<string> {
  const cfg = params.configOverride ?? getUserAIConfig();
  const apiKey = cfg.apiKey.trim();
  if (!apiKey) {
    throw new Error('Bạn chưa nhập AI API Key cá nhân. Vui lòng cài đặt tại trang AI Lab (/ai-lab).');
  }

  const model = cfg.model.trim() || DEFAULT_MODELS[cfg.provider];
  const systemText =
    params.systemPrompt ||
    'Bạn là Trợ lý AI Marketing2Student chuyên về Digital Marketing, MarTech, Đo lường GA4/A-B Testing, AI Marketing và Nghiên cứu khóa luận sinh viên. Trả lời tiếng Việt súc tích, có cấu trúc rõ ràng, bám sát dữ liệu thực tế.';

  if (cfg.provider === 'gemini') {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: systemText }] },
        contents: [{ parts: [{ text: params.prompt }] }],
        generationConfig: {
          temperature: 0.4,
          maxOutputTokens: params.maxTokens ?? 1400,
        },
      }),
    });

    const json = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(json?.error?.message || `Gemini HTTP ${res.status}`);
    }
    const text = json?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!text) throw new Error('Gemini không trả về nội dung.');
    return String(text);
  }

  const endpoint =
    cfg.provider === 'openrouter'
      ? 'https://openrouter.ai/api/v1/chat/completions'
      : 'https://api.openai.com/v1/chat/completions';

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${apiKey}`,
  };
  if (cfg.provider === 'openrouter') {
    headers['HTTP-Referer'] = 'https://marketing2student.com';
    headers['X-Title'] = 'Marketing2Student BYOK AI';
  }

  const res = await fetch(endpoint, {
    method: 'POST',
    headers,
    body: JSON.stringify({
      model,
      messages: [
        { role: 'system', content: systemText },
        { role: 'user', content: params.prompt },
      ],
      temperature: 0.4,
      max_tokens: params.maxTokens ?? 1400,
    }),
  });

  const json = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(json?.error?.message || `${cfg.provider.toUpperCase()} HTTP ${res.status}`);
  }
  const text = json?.choices?.[0]?.message?.content;
  if (!text) throw new Error('Mô hình AI không trả về nội dung.');
  return String(text);
}

export async function testUserAIKey(config: UserAIConfig): Promise<{ ok: boolean; message: string }> {
  if (!config.apiKey.trim()) {
    return { ok: false, message: 'Vui lòng nhập API Key trước khi kiểm tra.' };
  }
  try {
    const reply = await callUserAI({
      prompt: 'Reply with exactly 2 characters: OK',
      systemPrompt: 'Respond with OK only.',
      configOverride: config,
      maxTokens: 16,
    });
    return {
      ok: true,
      message: `Kết nối ${config.provider.toUpperCase()} (${config.model}) thành công! Phản hồi: ${reply.slice(0, 30)}`,
    };
  } catch (err) {
    return {
      ok: false,
      message: err instanceof Error ? err.message : 'Không thể kết nối tới API.',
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

export function searchPlatformContext(query: string, limit = 8): RagContextItem[] {
  const normQuery = normalizeVietnamese(query);
  const tokens = normQuery
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .split(/\s+/)
    .filter((t) => t.length >= 2);
  if (tokens.length === 0) return [];

  const results: RagContextItem[] = [];

  for (const art of getPublishedArticles(articles)) {
    const titleNorm = normalizeVietnamese(art.title);
    const hay = normalizeVietnamese(`${art.title} ${art.excerpt} ${art.category} ${art.topic} ${art.tags.join(' ')}`);
    let score = 0;
    for (const tk of tokens) {
      if (titleNorm.includes(tk)) score += 3;
      else if (hay.includes(tk)) score += 1;
    }
    if (score > 0) {
      results.push({
        kind: 'Bài viết',
        title: art.title,
        url: `/${art.slug}`,
        snippet: art.excerpt,
        score,
      });
    }
  }

  for (const tool of allPlatformTools) {
    const nameNorm = normalizeVietnamese(tool.name);
    const hay = normalizeVietnamese(
      `${tool.name} ${tool.tagline} ${tool.excerpt} ${tool.category} ${tool.tags.join(' ')} ${tool.whatIsIt || ''}`,
    );
    let score = 0;
    for (const tk of tokens) {
      if (nameNorm.includes(tk)) score += 3;
      else if (hay.includes(tk)) score += 1;
    }
    if (score > 0) {
      results.push({
        kind: tool.isAiTool ? 'Công cụ AI' : 'Công cụ MarTech',
        title: `${tool.name} (${tool.pricing})`,
        url: tool.isAiTool ? `/ai-tools/${tool.slug}` : `/cong-cu/${tool.slug}`,
        snippet: `${tool.tagline}. ${tool.studentTip}`,
        score,
      });
    }
  }

  for (const cs of caseStudies) {
    const titleNorm = normalizeVietnamese(`${cs.brand} ${cs.title}`);
    const hay = normalizeVietnamese(
      `${cs.brand} ${cs.title} ${cs.industry} ${cs.executiveSummary} ${cs.frameworksUsed.join(' ')}`,
    );
    let score = 0;
    for (const tk of tokens) {
      if (titleNorm.includes(tk)) score += 3;
      else if (hay.includes(tk)) score += 1;
    }
    if (score > 0) {
      results.push({
        kind: 'Case Study',
        title: `${cs.brand} — ${cs.title}`,
        url: `/case-study/${cs.slug}`,
        snippet: cs.executiveSummary,
        score,
      });
    }
  }

  for (const book of getStaticMarketingBooks()) {
    const titleNorm = normalizeVietnamese(`${book.title} ${book.author}`);
    const hay = normalizeVietnamese(`${book.title} ${book.author} ${book.category_name} ${book.short_description}`);
    let score = 0;
    for (const tk of tokens) {
      if (titleNorm.includes(tk)) score += 3;
      else if (hay.includes(tk)) score += 1;
    }
    if (score > 0) {
      results.push({
        kind: 'Sách Marketing',
        title: `${book.title} (${book.author})`,
        url: `/sach/${book.slug}`,
        snippet: book.short_description,
        score,
      });
    }
  }

  return results.sort((a, b) => b.score - a.score).slice(0, limit);
}
