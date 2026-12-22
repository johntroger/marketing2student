// Sinh bởi scripts/vite-content-split.ts từ dữ liệu trong src/data.
declare module 'virtual:m2s/article-list' {
  const articles: import('./types').ArticleListItem[];
  export default articles;
}
declare module 'virtual:m2s/case-list' {
  const cases: import('./types').CaseStudyListItem[];
  export default cases;
}
declare module 'virtual:m2s/case-translations' {
  const translations: Record<string, Partial<import('./types').CaseStudyListItem>>;
  export default translations;
}
declare module 'virtual:m2s/martech-list' {
  const tools: import('./data/tools/toolFacets').MartechListItem[];
  export default tools;
}
declare module 'virtual:m2s/martech-extra' {
  const extras: Record<string, Partial<import('./data/tools/toolFacets').MartechListItem>>;
  export default extras;
}
declare module 'virtual:m2s/ai-tool-list' {
  const tools: import('./data/ai-tools/aiToolFacets').AiToolListItem[];
  export default tools;
}
declare module 'virtual:m2s/ai-tool-extra' {
  const extras: Record<string, Partial<import('./data/ai-tools/aiToolFacets').AiToolListItem>>;
  export default extras;
}
declare module 'virtual:m2s/tool-rag' {
  const rows: Pick<import('./types').MarketingTool, 'studentTip' | 'whatIsIt'>[];
  export default rows;
}
declare module 'virtual:m2s/agency-list' {
  const agencies: import('./utils/agencyFilters').AgencyCatalogItem[];
  export default agencies;
}
declare module 'virtual:m2s/agency-extra' {
  const extras: Record<string, Partial<import('./utils/agencyFilters').AgencyCatalogItem>>;
  export default extras;
}
declare module 'virtual:m2s/content-version' {
  const version: string;
  export default version;
}
