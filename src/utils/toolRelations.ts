import type { ArticleListItem, MarketingTool } from '../types';
import { normalizeVietnamese } from './search';

const TOOL_TO_ARTICLE_CATEGORY: Record<string, string> = {
  'vietnam-martech': 'quang-cao-b2b-tang-truong',
  'seo-keyword-research': 'seo-content-marketing',
  'analytics-tracking': 'do-luong-marketing',
  'design-video-ai': 'social-video-marketing',
  'social-ads-research': 'quang-cao-b2b-tang-truong',
  'crm-email-automation': 'ai-marketing',
  'ecommerce-landing-page': 'quang-cao-b2b-tang-truong',
  'market-research-academic': 'thuong-hieu-hanh-vi-khach-hang',
  'performance-ads-affiliate': 'quang-cao-b2b-tang-truong',
  'pr-event-influencer': 'social-video-marketing',
  'b2b-cdp-retention': 'quang-cao-b2b-tang-truong',
  'vietnam-ai-tools': 'ai-marketing',
  'llm-chatbots': 'ai-marketing',
  'ai-research-academic': 'do-luong-marketing',
  'ai-writing-content': 'seo-content-marketing',
  'ai-image-design': 'social-video-marketing',
  'ai-video-avatar': 'social-video-marketing',
  'ai-audio-music': 'social-video-marketing',
  'ai-slides-productivity': 'ai-marketing',
  'ai-coding-agents': 'ai-marketing',
};

/** Chuẩn bị một lần cho toàn bộ bài viết rồi chọn 4 bài liên quan cho từng công cụ. */
export function createToolArticleMatcher(articles: ArticleListItem[]) {
  const hays = articles.map((art) =>
    normalizeVietnamese(`${art.title} ${art.excerpt} ${art.topic} ${art.tags.join(' ')}`),
  );

  return (tool: MarketingTool): ArticleListItem[] => {
    if (tool.relatedArticleSlugs && tool.relatedArticleSlugs.length > 0) {
      const explicit = articles.filter((a) => tool.relatedArticleSlugs?.includes(a.slug));
      if (explicit.length >= 4) return explicit.slice(0, 4);
    }

    const articleCategory = TOOL_TO_ARTICLE_CATEGORY[tool.categorySlug] || 'ai-marketing';
    const normTokens = tool.tags.map((t) => normalizeVietnamese(t)).filter((t) => t.length >= 2);
    return articles
      .map((art, i) => {
        let score = 0;
        for (const tk of normTokens) {
          if (hays[i].includes(tk)) score += 3;
        }
        if (art.categorySlug === articleCategory) score += 2;
        if (art.hasPracticalExercise) score += 1;
        return { art, score };
      })
      .sort((a, b) => b.score - a.score)
      .slice(0, 4)
      .map((s) => s.art);
  };
}

export function relatedToolsFor(tool: MarketingTool, hubTools: MarketingTool[]): MarketingTool[] {
  return hubTools.filter((t) => t.categorySlug === tool.categorySlug && t.id !== tool.id).slice(0, 4);
}
