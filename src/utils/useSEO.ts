import { useEffect } from 'react';
import { getLanguage, stripLocalePrefix, withLocalePrefix } from '../i18n/i18nService';

export interface SEOProps {
  title: string;
  description: string;
  keywords?: string[];
  canonicalUrl?: string;
  ogImage?: string;
  ogType?: 'website' | 'article';
  publishedTime?: string;
  modifiedTime?: string;
  jsonLdSchemas?: Record<string, any>[];
}

let lastTrackedPath = '';

function localizeCanonicalUrl(rawUrl: string, lang: 'vi' | 'en' | 'zh'): { canonical: string; vi: string; en: string; zh: string } {
  try {
    const parsed = new URL(rawUrl, 'https://marketing2student.com');
    const basePath = stripLocalePrefix(parsed.pathname);
    const makeUrl = (l: 'vi' | 'en' | 'zh') => `${parsed.origin}${withLocalePrefix(basePath, l)}`;
    return {
      canonical: makeUrl(lang),
      vi: makeUrl('vi'),
      en: makeUrl('en'),
      zh: makeUrl('zh'),
    };
  } catch {
    return { canonical: rawUrl, vi: rawUrl, en: rawUrl, zh: rawUrl };
  }
}

export function useSEO({
  title,
  description,
  keywords,
  canonicalUrl = typeof window !== 'undefined' ? window.location.href : 'https://marketing2student.com/',
  ogImage = 'https://marketing2student.com/og-cover.png',
  ogType = 'website',
  publishedTime,
  modifiedTime,
  jsonLdSchemas = [],
}: SEOProps) {
  useEffect(() => {
    const lang = getLanguage();
    const localizedUrls = localizeCanonicalUrl(canonicalUrl, lang);
    const finalTitle = title.includes('Marketing2Student') ? title : `${title} | Marketing2Student`;
    document.title = finalTitle;

    if (typeof window !== 'undefined') {
      const currentPath = window.location.pathname + window.location.search;
      const gtagFn = (window as unknown as { gtag?: Function }).gtag;
      if (typeof gtagFn === 'function' && lastTrackedPath !== currentPath) {
        lastTrackedPath = currentPath;
        gtagFn('event', 'page_view', {
          page_path: currentPath,
          page_location: window.location.href,
          page_title: finalTitle,
        });
      }
    }

    const setMetaTag = (attrName: string, attrVal: string, content: string) => {
      let element = document.querySelector(`meta[${attrName}="${attrVal}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attrName, attrVal);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    const setLinkTag = (rel: string, href: string, hreflang?: string) => {
      const selector = hreflang
        ? `link[rel="${rel}"][hreflang="${hreflang}"]`
        : `link[rel="${rel}"]:not([hreflang])`;
      let link = document.querySelector(selector);
      if (!link) {
        link = document.createElement('link');
        link.setAttribute('rel', rel);
        if (hreflang) link.setAttribute('hreflang', hreflang);
        document.head.appendChild(link);
      }
      link.setAttribute('href', href);
    };

    setMetaTag('name', 'description', description);
    if (keywords && keywords.length > 0) {
      setMetaTag('name', 'keywords', keywords.join(', '));
    }

    setLinkTag('canonical', localizedUrls.canonical);
    setLinkTag('alternate', localizedUrls.vi, 'vi');
    setLinkTag('alternate', localizedUrls.en, 'en');
    setLinkTag('alternate', localizedUrls.zh, 'zh-Hans');
    setLinkTag('alternate', localizedUrls.vi, 'x-default');

    setMetaTag('property', 'og:title', title);
    setMetaTag('property', 'og:description', description);
    setMetaTag('property', 'og:url', localizedUrls.canonical);
    setMetaTag('property', 'og:image', ogImage);
    setMetaTag('property', 'og:type', ogType);
    setMetaTag(
      'property',
      'og:site_name',
      lang === 'zh'
        ? 'Marketing2Student — Tran Thanh Tung (MBA)'
        : lang === 'en'
          ? 'Marketing2Student — Tung Tran, MBA'
          : 'Marketing2Student — ThS. Trần Thanh Tùng',
    );
    setMetaTag('property', 'og:locale', lang === 'zh' ? 'zh_CN' : lang === 'en' ? 'en_US' : 'vi_VN');

    if (ogType === 'article') {
      if (publishedTime) setMetaTag('property', 'article:published_time', publishedTime);
      if (modifiedTime) setMetaTag('property', 'article:modified_time', modifiedTime);
      setMetaTag('property', 'article:publisher', 'https://marketing2student.com');
    }

    setMetaTag('name', 'twitter:card', 'summary_large_image');
    setMetaTag('name', 'twitter:title', title);
    setMetaTag('name', 'twitter:description', description);
    setMetaTag('name', 'twitter:image', ogImage);

    const injectedScriptIds: string[] = [];
    document.querySelectorAll('script[data-dynamic-seo="true"]').forEach((el) => el.remove());

    jsonLdSchemas.forEach((schema, idx) => {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-dynamic-seo', 'true');
      script.id = `dynamic-jsonld-${idx}`;
      script.text = JSON.stringify(schema);
      document.head.appendChild(script);
      injectedScriptIds.push(script.id);
    });

    return () => {
      injectedScriptIds.forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.remove();
      });
    };
  }, [title, description, canonicalUrl, ogImage, ogType, publishedTime, modifiedTime, keywords, jsonLdSchemas]);
}
