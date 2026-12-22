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
declare module 'virtual:m2s/content-version' {
  const version: string;
  export default version;
}
