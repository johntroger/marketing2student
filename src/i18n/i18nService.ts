import { en } from './locales/en';
import { vi, type LocaleDictionary } from './locales/vi';
import { zh } from './locales/zh';

export type SupportedLanguage = 'vi' | 'en' | 'zh';

export const LANGUAGE_STORAGE_KEY = 'm2s_language_preference';
export const DEFAULT_LANGUAGE: SupportedLanguage = 'vi';

const dictionaries: Record<SupportedLanguage, LocaleDictionary> = {
  vi,
  en,
  zh,
};

let currentLanguage: SupportedLanguage = DEFAULT_LANGUAGE;
const listeners = new Set<(lang: SupportedLanguage) => void>();

export function getLanguage(): SupportedLanguage {
  if (typeof window !== 'undefined') {
    try {
      const urlParams = new URLSearchParams(window.location.search);
      const queryLang = urlParams.get('lang');
      if (queryLang === 'en' || queryLang === 'vi' || queryLang === 'zh') {
        localStorage.setItem(LANGUAGE_STORAGE_KEY, queryLang);
        currentLanguage = queryLang;
        return queryLang;
      }
      const saved = localStorage.getItem(LANGUAGE_STORAGE_KEY);
      if (saved === 'vi' || saved === 'en' || saved === 'zh') {
        currentLanguage = saved;
        return saved;
      }
    } catch {
      // Ignore storage access restriction
    }
  }
  return currentLanguage;
}

export function setLanguage(lang: SupportedLanguage): SupportedLanguage {
  const target: SupportedLanguage = lang === 'en' ? 'en' : lang === 'zh' ? 'zh' : 'vi';
  currentLanguage = target;

  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem(LANGUAGE_STORAGE_KEY, target);
    } catch {
      // Ignore
    }
    if (document.documentElement) {
      document.documentElement.lang = target === 'zh' ? 'zh-CN' : target;
    }
  }

  listeners.forEach((fn) => {
    try {
      fn(target);
    } catch {
      // Ignore subscriber errors
    }
  });
  return target;
}

export function toggleLanguage(): SupportedLanguage {
  const cur = getLanguage();
  const next: SupportedLanguage = cur === 'vi' ? 'en' : cur === 'en' ? 'zh' : 'vi';
  return setLanguage(next);
}

export function subscribeLanguage(listener: (lang: SupportedLanguage) => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function resolvePath(obj: unknown, path: string): unknown {
  if (!obj || !path) return undefined;
  let cur: unknown = obj;
  for (const part of path.split('.')) {
    if (cur && typeof cur === 'object' && part in (cur as Record<string, unknown>)) {
      cur = (cur as Record<string, unknown>)[part];
    } else {
      return undefined;
    }
  }
  return cur;
}

export function t(
  key: string,
  params?: Record<string, string | number>,
  fallback?: string,
): string {
  const active = getLanguage();
  let raw = resolvePath(dictionaries[active], key);
  if (raw === undefined && active === 'zh') {
    raw = resolvePath(dictionaries.en, key);
  }
  if (raw === undefined && active !== DEFAULT_LANGUAGE) {
    raw = resolvePath(dictionaries[DEFAULT_LANGUAGE], key);
  }
  let text = typeof raw === 'string' ? raw : fallback || key;

  if (params) {
    text = text.replace(/\{(\w+)\}/g, (match, k) => (k in params ? String(params[k]) : match));
  }
  return text;
}

/**
 * Trilingual inline helper for UI components.
 * Uses active language with clean fallback (zh -> en -> vi) so Chinese never leaks Vietnamese.
 */
export function tx<T>(variants: { vi: T; en: T; zh?: T }): T {
  const active = getLanguage();
  if (active === 'zh') return variants.zh ?? variants.en ?? variants.vi;
  if (active === 'en') return variants.en ?? variants.vi;
  return variants.vi;
}
