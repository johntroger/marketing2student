import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { CATALOG_EN_LOADED_EVENT, ensureEnglishCatalogLoaded } from './catalogEnService';
import {
  getLanguage,
  setLanguage as setLangService,
  subscribeLanguage,
  t as translate,
  tx as translateInline,
  toggleLanguage as toggleLangService,
  type SupportedLanguage,
} from './i18nService';

interface LanguageContextValue {
  lang: SupportedLanguage;
  isVi: boolean;
  isEn: boolean;
  isZh: boolean;
  setLanguage: (lang: SupportedLanguage) => void;
  toggleLanguage: () => void;
  t: (key: string, params?: Record<string, string | number>, fallback?: string) => string;
  tx: <T>(variants: { vi: T; en: T; zh?: T }) => T;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<SupportedLanguage>(() => getLanguage());
  const [catalogRev, setCatalogRev] = useState(0);

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = lang === 'zh' ? 'zh-CN' : lang;
    }
    if (lang !== 'vi') {
      void ensureEnglishCatalogLoaded();
    }
    const onEnLoaded = () => setCatalogRev((r) => r + 1);
    window.addEventListener(CATALOG_EN_LOADED_EVENT, onEnLoaded);
    const unsub = subscribeLanguage((next) => setLangState(next));
    return () => {
      window.removeEventListener(CATALOG_EN_LOADED_EVENT, onEnLoaded);
      unsub();
    };
  }, [lang]);

  const value = useMemo<LanguageContextValue>(
    () => ({
      lang,
      isVi: lang === 'vi',
      // True for non-Vietnamese editions (en and zh) so 2-branch `isEn ? EN : VI` expressions
      // render English rather than leaking Vietnamese; use `lang === 'en'` for strict EN checks.
      isEn: lang !== 'vi',
      isZh: lang === 'zh',
      setLanguage: (next) => {
        if (next !== 'vi') void ensureEnglishCatalogLoaded();
        setLangState(setLangService(next));
      },
      toggleLanguage: () => {
        const next = toggleLangService();
        if (next !== 'vi') void ensureEnglishCatalogLoaded();
        setLangState(next);
      },
      t: (key, params, fallback) => translate(key, params, fallback),
      tx: (variants) => translateInline(variants),
    }),
    [lang, catalogRev],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export function useTranslation(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  const [standaloneLang, setStandaloneLang] = useState<SupportedLanguage>(() => getLanguage());

  useEffect(() => {
    if (ctx) return;
    return subscribeLanguage((next) => setStandaloneLang(next));
  }, [ctx]);

  if (ctx) return ctx;

  return {
    lang: standaloneLang,
    isVi: standaloneLang === 'vi',
    isEn: standaloneLang !== 'vi',
    isZh: standaloneLang === 'zh',
    setLanguage: (next) => {
      if (next !== 'vi') void ensureEnglishCatalogLoaded();
      setStandaloneLang(setLangService(next));
    },
    toggleLanguage: () => {
      const next = toggleLangService();
      if (next !== 'vi') void ensureEnglishCatalogLoaded();
      setStandaloneLang(next);
    },
    t: (key, params, fallback) => translate(key, params, fallback),
    tx: (variants) => translateInline(variants),
  };
}
