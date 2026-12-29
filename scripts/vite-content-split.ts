import crypto from 'node:crypto';
import path from 'node:path';
import { build as esbuild } from 'esbuild';
import type { Plugin } from 'vite';

/**
 * Tách kho Blog, Case Study, công cụ và agency khi build (và khi chạy `npm run dev`),
 * đồng thời chạy Two-Layer Hybrid Internal Linking Engine:
 * - Tầng 1: Auto-link ngữ cảnh trong HTML thân bài (Trie + HTML AST Safe Scanner + Link Budget).
 * - Tầng 2: Đồ thị gợi ý đa tín hiệu + phạt bậc vào mềm + Zero-Orphan Rescue + cầu nối xuyên mảng.
 */
const LIST_FIELDS = [
  'id', 'slug', 'brand', 'scope', 'outcome', 'academicCategorySlug', 'title', 'executiveSummary',
  'industry', 'countryOrRegion', 'eraOrYear', 'milestoneYear', 'frameworksUsed', 'headlineMetric',
];
const TRANSLATED_FIELDS = ['title', 'executiveSummary', 'industry', 'countryOrRegion', 'headlineMetric'].flatMap(
  (f) => [`${f}En`, `${f}Zh`],
);
const TOOL_FIELDS = [
  'id', 'slug', 'name', 'tagline', 'excerpt', 'category', 'categorySlug',
  'pricing', 'level', 'officialUrl', 'tags', 'featured', 'isAiTool',
];
const TOOL_CARD_TRANSLATIONS = ['taglineEn', 'taglineZh', 'excerptEn', 'excerptZh'];
const TOOL_EXTRA_FIELDS = [...TOOL_CARD_TRANSLATIONS, 'pricingDetail', 'studentTip', 'platforms'];
const AGENCY_FIELDS = [
  'id', 'slug', 'name', 'excerpt', 'category', 'categorySlug', 'secondaryCategories',
  'agencyType', 'cities', 'companySize', 'foundedYear', 'officialUrl', 'services', 'hiringInterns', 'featured',
];
const AGENCY_CARD_TRANSLATIONS = ['excerptEn', 'excerptZh', 'categoryEn', 'categoryZh', 'servicesEn', 'servicesZh'];
const AGENCY_EXTRA_FIELDS = [
  ...AGENCY_CARD_TRANSLATIONS, 'tagline', 'taglineEn', 'headquarters', 'headquartersEn',
  'notableClients', 'parentGroup', 'tags',
];
const DETAIL_KINDS = ['blog', 'case-study', 'tool', 'ai-tool', 'agency'];

const TOOL_TO_BLOG_GROUP: Record<string, string> = {
  'vietnam-martech': 'quang-cao-b2b-tang-truong',
  'seo-keyword-research': 'seo-content-marketing',
  'analytics-tracking': 'do-luong-marketing',
  'design-video-ai': 'social-video-marketing',
  'social-ads-research': 'quang-cao-b2b-tang-truong',
  'crm-email-automation': 'crm-trai-nghiem-khach-hang',
  'ecommerce-landing-page': 'san-pham-gia-phan-phoi',
  'market-research-academic': 'nghien-cuu-thi-truong',
  'performance-ads-affiliate': 'quang-cao-b2b-tang-truong',
  'pr-event-influencer': 'social-video-marketing',
  'b2b-cdp-retention': 'crm-trai-nghiem-khach-hang',
  'vietnam-ai-tools': 'ai-marketing',
  'llm-chatbots': 'ai-marketing',
  'ai-research-academic': 'nghien-cuu-thi-truong',
  'ai-writing-content': 'seo-content-marketing',
  'ai-image-design': 'social-video-marketing',
  'ai-video-avatar': 'social-video-marketing',
  'ai-audio-music': 'social-video-marketing',
  'ai-slides-productivity': 'ai-marketing',
  'ai-coding-agents': 'ai-marketing',
};

const CASE_TO_BLOG_GROUP: Record<string, string> = {
  'brand-positioning': 'thuong-hieu-hanh-vi-khach-hang',
  'consumer-behavior': 'thuong-hieu-hanh-vi-khach-hang',
  'imc-digital': 'social-video-marketing',
  'pricing-product': 'san-pham-gia-phan-phoi',
  'ecommerce-growth': 'quang-cao-b2b-tang-truong',
  'crisis-reputation': 'thuong-hieu-hanh-vi-khach-hang',
  'global-expansion': 'chien-luoc-marketing',
  'b2b-martech': 'ai-marketing',
};

const AGENCY_TO_BLOG_GROUP: Record<string, string> = {
  'creative-branding': 'thuong-hieu-hanh-vi-khach-hang',
  'digital-performance': 'quang-cao-b2b-tang-truong',
  'media-buying': 'quang-cao-b2b-tang-truong',
  'pr-communications': 'thuong-hieu-hanh-vi-khach-hang',
  'social-influencer': 'social-video-marketing',
  'seo-content': 'seo-content-marketing',
  'ecommerce-enabler': 'san-pham-gia-phan-phoi',
  'event-activation': 'social-video-marketing',
  'research-consulting': 'nghien-cuu-thi-truong',
  'martech-crm': 'crm-trai-nghiem-khach-hang',
};

const ENTRY = `
  export { articles } from './src/data/articles.ts';
  export { categories } from './src/data/categories.ts';
  export { caseStudies } from './src/data/caseStudies.ts';
  export { marketingTools } from './src/data/tools.ts';
  export { aiTools } from './src/data/aiTools.ts';
  export { agencies } from './src/data/agencies.ts';
  export { classifyTool } from './src/data/tools/toolFacets.ts';
  export { classifyAiTool } from './src/data/ai-tools/aiToolFacets.ts';
  export { classifyAgency } from './src/utils/agencyFilters.ts';
  export { getPublishedArticles } from './src/utils/blog.ts';
  export { classifyRegion, classifyIndustries, classifyFrameworks } from './src/utils/caseStudyFilters.ts';
  export {
    buildEntityLexicon,
    buildEntityTrie,
    linkifyHtml,
    buildBalancedRelatedGraph,
    buildCrossSiloLinks,
  } from './src/utils/internalLinkEngine.ts';
`;

type Row = Record<string, any>;
interface Content {
  modules: Record<string, string>;
  files: Map<string, string>;
}

function pick(row: Row, fields: string[]): Row {
  return Object.fromEntries(fields.filter((f) => row[f] !== undefined).map((f) => [f, row[f]]));
}

async function generate(root: string): Promise<Content> {
  const result = await esbuild({
    stdin: { contents: ENTRY, resolveDir: root, loader: 'ts' },
    bundle: true,
    write: false,
    format: 'esm',
    platform: 'node',
    logLevel: 'silent',
  });
  const mod = await import(`data:text/javascript;base64,${Buffer.from(result.outputFiles[0].text).toString('base64')}`);

  const articles: Row[] = mod.getPublishedArticles(mod.articles);
  const categories: Row[] = mod.categories;
  const cases: Row[] = mod.caseStudies;
  const martechTools: Row[] = mod.marketingTools;
  const aiTools: Row[] = mod.aiTools;
  const allTools: Row[] = [...martechTools, ...aiTools];
  const agencies: Row[] = mod.agencies;

  const files = new Map<string, string>();
  const addFile = (kind: string, slug: string, data: unknown) => {
    const name = `data/${kind}/${slug}.json`;
    if (!/^[a-z0-9_-]+$/i.test(slug)) throw new Error(`Slug không dùng làm tên tệp được: "${slug}"`);
    if (files.has(name)) throw new Error(`Trùng slug: ${name}`);
    files.set(name, JSON.stringify(data));
  };

  // -------------------------------------------------------------------------
  // TẦNG 1: Xây Entity Lexicon + Trie cho 3 ngôn ngữ VI / EN / ZH
  // -------------------------------------------------------------------------
  const lexiconSources = {
    categories: categories.map((c) => ({ slug: c.slug, name: c.name })),
    tools: allTools.map((t) => ({ slug: t.slug, name: t.name, isAiTool: Boolean(t.isAiTool), featured: Boolean(t.featured) })),
    caseStudies: cases.map((c) => ({ slug: c.slug, brand: c.brand, outcome: c.outcome })),
    agencies: agencies.map((a) => ({ slug: a.slug, name: a.name, featured: Boolean(a.featured) })),
  };
  const trieVi = mod.buildEntityTrie(mod.buildEntityLexicon(lexiconSources, 'vi'));
  const trieEn = mod.buildEntityTrie(mod.buildEntityLexicon(lexiconSources, 'en'));
  const trieZh = mod.buildEntityTrie(mod.buildEntityLexicon(lexiconSources, 'zh'));

  // -------------------------------------------------------------------------
  // TẦNG 2: Đồ thị cân bằng bậc vào (Zero-Orphan) cho từng kho nội dung
  // -------------------------------------------------------------------------
  const articleList = articles.map(({ content: _content, ...rest }) => rest);
  const articleBySlug = new Map(articleList.map((a) => [a.slug, a]));
  const caseBySlug = new Map(cases.map((c) => [c.slug, c]));
  const martechBySlug = new Map(martechTools.map((t) => [t.slug, t]));
  const aiToolBySlug = new Map(aiTools.map((t) => [t.slug, t]));
  const allToolByKey = new Map<string, Row>([
    ...martechTools.map((t) => [`tool:${t.slug}`, t] as [string, Row]),
    ...aiTools.map((t) => [`ai:${t.slug}`, t] as [string, Row]),
  ]);
  const agencyBySlug = new Map(agencies.map((a) => [a.slug, a]));

  // 2.1 Blog <-> Blog (k = 6, minInDegree = 2)
  const blogGraph = mod.buildBalancedRelatedGraph(
    articleList.map((a) => ({
      id: a.slug,
      group: a.categorySlug || '',
      facets: [...(a.tags || []), a.articleFormat || '', a.topic || ''],
      quality: (a.hasPracticalExercise ? 0.5 : 0) + (a.hasAcademicCitation ? 0.5 : 0),
      fields: [
        { text: a.title || '', weight: 3.0 },
        { text: `${(a.tags || []).join(' ')} ${a.topic || ''} ${a.category || ''}`, weight: 2.5 },
        { text: a.excerpt || '', weight: 1.6 },
      ],
    })),
    { k: 6, minInDegree: 2, lambda: 2.0 },
  );

  // 2.2 Case Study <-> Case Study (k = 3, minInDegree = 2)
  const caseGraph = mod.buildBalancedRelatedGraph(
    cases.map((c) => ({
      id: c.slug,
      group: c.academicCategorySlug || '',
      facets: [c.scope || '', c.outcome || '', c.industry || '', ...(c.frameworksUsed || [])],
      quality: c.outcome === 'iconic_success' ? 0.6 : 0.4,
      fields: [
        { text: `${c.brand || ''} ${c.title || ''}`, weight: 3.0 },
        { text: `${(c.frameworksUsed || []).join(' ')} ${c.industry || ''} ${c.countryOrRegion || ''}`, weight: 2.5 },
        { text: `${c.executiveSummary || ''} ${c.headlineMetric || ''}`, weight: 1.6 },
      ],
    })),
    { k: 3, minInDegree: 2, lambda: 2.2 },
  );

  // 2.3 Martech Tools <-> Martech Tools (k = 4, minInDegree = 2)
  const martechGraph = mod.buildBalancedRelatedGraph(
    martechTools.map((t) => ({
      id: t.slug,
      group: t.categorySlug || '',
      facets: [...(t.tags || []), t.pricing || '', t.level || ''],
      quality: t.featured ? 0.7 : 0.3,
      fields: [
        { text: `${t.name || ''} ${t.tagline || ''}`, weight: 3.0 },
        { text: `${(t.tags || []).join(' ')} ${t.category || ''}`, weight: 2.5 },
        { text: `${t.excerpt || ''} ${t.whatIsIt || ''}`, weight: 1.6 },
      ],
    })),
    { k: 4, minInDegree: 2, lambda: 2.4 },
  );

  // 2.4 AI Tools <-> AI Tools (k = 4, minInDegree = 2)
  const aiToolGraph = mod.buildBalancedRelatedGraph(
    aiTools.map((t) => ({
      id: t.slug,
      group: t.categorySlug || '',
      facets: [...(t.tags || []), t.pricing || '', t.level || ''],
      quality: t.featured ? 0.7 : 0.3,
      fields: [
        { text: `${t.name || ''} ${t.tagline || ''}`, weight: 3.0 },
        { text: `${(t.tags || []).join(' ')} ${t.category || ''}`, weight: 2.5 },
        { text: `${t.excerpt || ''} ${t.whatIsIt || ''}`, weight: 1.6 },
      ],
    })),
    { k: 4, minInDegree: 2, lambda: 2.4 },
  );

  // 2.5 Agencies <-> Agencies (k = 4, minInDegree = 2)
  const agencyGraph = mod.buildBalancedRelatedGraph(
    agencies.map((a) => ({
      id: a.slug,
      group: a.categorySlug || '',
      facets: [...(a.secondaryCategories || []), ...(a.cities || []), ...(a.services || []), a.agencyType || ''],
      quality: (a.featured ? 0.6 : 0.2) + (a.hiringInterns ? 0.3 : 0),
      fields: [
        { text: `${a.name || ''} ${a.tagline || ''}`, weight: 3.0 },
        { text: `${(a.services || []).join(' ')} ${(a.tags || []).join(' ')} ${a.category || ''}`, weight: 2.5 },
        { text: `${a.excerpt || ''} ${(a.notableClients || []).join(' ')}`, weight: 1.6 },
      ],
    })),
    { k: 4, minInDegree: 2, lambda: 2.4 },
  );

  // -------------------------------------------------------------------------
  // TẦNG 2.5: Bắc cầu xuyên mảng nội dung (Cross-Silo Bridges)
  // -------------------------------------------------------------------------
  const blogSiloItems = articleList.map((a) => ({
    id: a.slug,
    mappedGroup: a.categorySlug || '',
    quality: (a.hasPracticalExercise ? 0.5 : 0) + (a.hasAcademicCitation ? 0.5 : 0),
    fields: [
      { text: a.title || '', weight: 3.0 },
      { text: `${(a.tags || []).join(' ')} ${a.topic || ''} ${a.category || ''}`, weight: 2.5 },
      { text: a.excerpt || '', weight: 1.6 },
    ],
  }));

  const caseSiloItems = cases.map((c) => ({
    id: c.slug,
    shortName: c.brand,
    mappedGroup: CASE_TO_BLOG_GROUP[c.academicCategorySlug] || 'chien-luoc-marketing',
    quality: c.outcome === 'iconic_success' ? 0.7 : 0.4,
    fields: [
      { text: `${c.brand || ''} ${c.title || ''}`, weight: 3.0 },
      { text: `${(c.frameworksUsed || []).join(' ')} ${c.industry || ''}`, weight: 2.5 },
      { text: c.executiveSummary || '', weight: 1.6 },
    ],
  }));

  const allToolSiloItems = [
    ...martechTools.map((t) => ({
      id: `tool:${t.slug}`,
      shortName: t.name,
      mappedGroup: TOOL_TO_BLOG_GROUP[t.categorySlug] || 'ai-marketing',
      quality: t.featured ? 0.8 : 0.3,
      fields: [
        { text: `${t.name || ''} ${t.tagline || ''}`, weight: 3.0 },
        { text: `${(t.tags || []).join(' ')} ${t.category || ''}`, weight: 2.5 },
        { text: t.excerpt || '', weight: 1.6 },
      ],
    })),
    ...aiTools.map((t) => ({
      id: `ai:${t.slug}`,
      shortName: t.name,
      mappedGroup: TOOL_TO_BLOG_GROUP[t.categorySlug] || 'ai-marketing',
      quality: t.featured ? 0.8 : 0.3,
      fields: [
        { text: `${t.name || ''} ${t.tagline || ''}`, weight: 3.0 },
        { text: `${(t.tags || []).join(' ')} ${t.category || ''}`, weight: 2.5 },
        { text: t.excerpt || '', weight: 1.6 },
      ],
    })),
  ];

  const agencySiloItems = agencies.map((a) => ({
    id: a.slug,
    shortName: a.name,
    mappedGroup: AGENCY_TO_BLOG_GROUP[a.categorySlug] || 'thuong-hieu-hanh-vi-khach-hang',
    quality: a.featured ? 0.7 : 0.3,
    fields: [
      { text: `${a.name || ''} ${a.tagline || ''}`, weight: 3.0 },
      { text: `${(a.services || []).join(' ')} ${(a.tags || []).join(' ')} ${a.category || ''}`, weight: 2.5 },
      { text: a.excerpt || '', weight: 1.6 },
    ],
  }));

  // Map slug -> composite key (ưu tiên martech khi trùng slug ở 2 sàn)
  const toolSlugToKey = new Map<string, string>([
    ...aiTools.map((t) => [t.slug, `ai:${t.slug}`] as [string, string]),
    ...martechTools.map((t) => [t.slug, `tool:${t.slug}`] as [string, string]),
  ]);

  const blogToCases = mod.buildCrossSiloLinks(blogSiloItems, caseSiloItems, { k: 3, lambda: 1.4 });
  const blogToTools = mod.buildCrossSiloLinks(blogSiloItems, allToolSiloItems, { k: 4, lambda: 1.4 });

  const caseToArticles = mod.buildCrossSiloLinks(caseSiloItems, blogSiloItems, {
    k: 3,
    lambda: 1.4,
    manualIds: (slug: string) => caseBySlug.get(slug)?.relatedArticleSlugs,
  });
  const caseToTools = mod.buildCrossSiloLinks(caseSiloItems, allToolSiloItems, {
    k: 3,
    lambda: 1.4,
    manualIds: (slug: string) =>
      (caseBySlug.get(slug)?.relatedToolSlugs || [])
        .map((s: string) => toolSlugToKey.get(s))
        .filter(Boolean),
  });

  const toolToArticles = mod.buildCrossSiloLinks(allToolSiloItems, blogSiloItems, {
    k: 4,
    lambda: 1.5,
    manualIds: (key: string) => allToolByKey.get(key)?.relatedArticleSlugs,
  });

  const agencyToArticles = mod.buildCrossSiloLinks(agencySiloItems, blogSiloItems, { k: 3, lambda: 1.5 });
  const agencyToCases = mod.buildCrossSiloLinks(agencySiloItems, caseSiloItems, { k: 2, lambda: 1.5 });

  // -------------------------------------------------------------------------
  // XUẤT FILE JSON THEO TRANG
  // -------------------------------------------------------------------------
  const CASE_LINK_CARD_FIELDS = ['id', 'slug', 'brand', 'title', 'titleEn', 'titleZh', 'outcome', 'eraOrYear', 'headlineMetric', 'headlineMetricEn', 'headlineMetricZh'];
  const TOOL_LINK_CARD_FIELDS = ['id', 'slug', 'name', 'tagline', 'taglineEn', 'taglineZh', 'isAiTool', 'pricing'];
  const ARTICLE_LINK_CARD_FIELDS = ['id', 'slug', 'title', 'categorySlug', 'readTime'];

  // 1. Blog Detail JSON
  for (const article of articles) {
    const linked = mod.linkifyHtml(article.content || '', trieVi, {
      selfPath: `/${article.slug}`,
      lang: 'vi',
      maxLinksPerDoc: 4,
      maxLinksPerBlock: 2,
    });
    addFile('blog', article.slug, {
      content: linked.html,
      relatedArticleSlugs: blogGraph.links.get(article.slug) ?? [],
      relatedCases: (blogToCases.get(article.slug) ?? [])
        .map((slug: string) => caseBySlug.get(slug))
        .filter(Boolean)
        .map((c: Row) => pick(c, CASE_LINK_CARD_FIELDS)),
      relatedTools: (blogToTools.get(article.slug) ?? [])
        .map((key: string) => allToolByKey.get(key))
        .filter(Boolean)
        .map((t: Row) => pick(t, TOOL_LINK_CARD_FIELDS)),
    });
  }

  // 2. Case Study Detail JSON
  const linkifyCaseFields = (obj: Row, selfPath: string, trie: unknown, lang: 'vi' | 'en' | 'zh') => {
    const seen = new Set<string>();
    const htmlKeys = ['contextHtml', 'strategyAndExecutionHtml', 'resultsAndImpactHtml', 'criticalReviewHtml'];
    let remaining = 5;
    const patched: Row = { ...obj };
    for (const key of htmlKeys) {
      if (typeof patched[key] !== 'string' || !patched[key] || remaining <= 0) continue;
      const cap = Math.min(2, remaining);
      const res = mod.linkifyHtml(patched[key], trie, {
        selfPath,
        lang,
        maxLinksPerDoc: cap,
        maxLinksPerBlock: 2,
        seenTargets: seen,
      });
      patched[key] = res.html;
      remaining -= res.linksAdded;
    }
    return patched;
  };

  for (const item of cases) {
    const selfPath = `/case-study/${item.slug}`;
    const linkedItem = linkifyCaseFields(item, selfPath, trieVi, 'vi');
    if (linkedItem.localizedBody) {
      linkedItem.localizedBody = { ...linkedItem.localizedBody };
      if (linkedItem.localizedBody.en) {
        linkedItem.localizedBody.en = linkifyCaseFields(linkedItem.localizedBody.en, selfPath, trieEn, 'en');
      }
      if (linkedItem.localizedBody.zh) {
        linkedItem.localizedBody.zh = linkifyCaseFields(linkedItem.localizedBody.zh, selfPath, trieZh, 'zh');
      }
    }

    addFile('case-study', item.slug, {
      item: linkedItem,
      relatedCases: (caseGraph.links.get(item.slug) ?? [])
        .map((slug: string) => caseBySlug.get(slug))
        .filter(Boolean)
        .map((c: Row) => pick(c, [...LIST_FIELDS, ...TRANSLATED_FIELDS])),
      relatedArticles: (caseToArticles.get(item.slug) ?? [])
        .map((slug: string) => articleBySlug.get(slug))
        .filter(Boolean)
        .map((a: Row) => pick(a, ARTICLE_LINK_CARD_FIELDS)),
      relatedTools: (caseToTools.get(item.slug) ?? [])
        .map((key: string) => allToolByKey.get(key))
        .filter(Boolean)
        .map((t: Row) => pick(t, TOOL_LINK_CARD_FIELDS)),
    });
  }

  // 3. Martech Tools & AI Tools Detail JSON (giữ nguyên schema tương thích với ToolDetailPage của Claude Code)
  const toolPaths = new Map<string, string>(
    [...allTools].reverse().map((t) => [t.slug, `/${t.isAiTool ? 'ai-tools' : 'cong-cu'}/${t.slug}`]),
  );
  for (const [kind, keyPrefix, hubTools, hubBySlug, hubGraph] of [
    ['tool', 'tool', martechTools, martechBySlug, martechGraph],
    ['ai-tool', 'ai', aiTools, aiToolBySlug, aiToolGraph],
  ] as [string, string, Row[], Map<string, Row>, any][]) {
    for (const item of hubTools) {
      addFile(kind, item.slug, {
        item,
        relatedTools: (hubGraph.links.get(item.slug) ?? [])
          .map((slug: string) => hubBySlug.get(slug))
          .filter(Boolean)
          .map((t: Row) => pick(t, [...TOOL_FIELDS, ...TOOL_CARD_TRANSLATIONS])),
        relatedArticles: (toolToArticles.get(`${keyPrefix}:${item.slug}`) ?? [])
          .map((slug: string) => articleBySlug.get(slug))
          .filter(Boolean),
        alternativeLinks: Object.fromEntries(
          (item.alternatives || [])
            .filter((alt: Row) => toolPaths.has(alt.slug))
            .map((alt: Row) => [alt.slug, toolPaths.get(alt.slug)]),
        ),
      });
    }
  }

  // 4. Agency Detail JSON
  for (const item of agencies) {
    addFile('agency', item.slug, {
      item,
      relatedAgencies: (agencyGraph.links.get(item.slug) ?? [])
        .map((slug: string) => agencyBySlug.get(slug))
        .filter(Boolean)
        .map((a: Row) => pick(a, [...AGENCY_FIELDS, ...AGENCY_CARD_TRANSLATIONS])),
      relatedArticles: (agencyToArticles.get(item.slug) ?? [])
        .map((slug: string) => articleBySlug.get(slug))
        .filter(Boolean)
        .map((a: Row) => pick(a, ARTICLE_LINK_CARD_FIELDS)),
      relatedCases: (agencyToCases.get(item.slug) ?? [])
        .map((slug: string) => caseBySlug.get(slug))
        .filter(Boolean)
        .map((c: Row) => pick(c, CASE_LINK_CARD_FIELDS)),
    });
  }

  const hash = crypto.createHash('sha256');
  for (const [name, text] of files) hash.update(name).update(text);

  const asModule = (data: unknown) => `export default JSON.parse(${JSON.stringify(JSON.stringify(data))});`;
  const listModule = (rows: Row[], fields: string[], classify: (row: Row) => unknown) =>
    asModule(rows.map((row) => ({ ...pick(row, fields), facets: classify(row) })));
  const extraModule = (rows: Row[], fields: string[]) =>
    asModule(Object.fromEntries(rows.map((row) => [row.slug, pick(row, fields)])));
  return {
    files,
    modules: {
      'virtual:m2s/article-list': asModule(articleList),
      'virtual:m2s/case-list': listModule(cases, LIST_FIELDS, (c) => ({
        region: mod.classifyRegion(c),
        industries: [...mod.classifyIndustries(c)],
        frameworks: [...mod.classifyFrameworks(c)],
      })),
      'virtual:m2s/case-translations': extraModule(cases, TRANSLATED_FIELDS),
      'virtual:m2s/martech-list': listModule(martechTools, TOOL_FIELDS, mod.classifyTool),
      'virtual:m2s/martech-extra': extraModule(martechTools, TOOL_EXTRA_FIELDS),
      'virtual:m2s/ai-tool-list': listModule(aiTools, TOOL_FIELDS, mod.classifyAiTool),
      'virtual:m2s/ai-tool-extra': extraModule(aiTools, [...TOOL_EXTRA_FIELDS, 'studentPerk']),
      'virtual:m2s/tool-rag': asModule(allTools.map((t) => pick(t, ['studentTip', 'whatIsIt']))),
      'virtual:m2s/agency-list': listModule(agencies, AGENCY_FIELDS, mod.classifyAgency),
      'virtual:m2s/agency-extra': extraModule(agencies, AGENCY_EXTRA_FIELDS),
      'virtual:m2s/content-version': `export default ${JSON.stringify(hash.digest('hex').slice(0, 10))};`,
    },
  };
}

export function contentSplit(): Plugin {
  let root = process.cwd();
  let cache: Promise<Content> | null = null;
  const content = () => (cache ??= generate(root));

  return {
    name: 'm2s-content-split',
    configResolved(config) {
      root = config.root;
    },
    resolveId(id) {
      return id.startsWith('virtual:m2s/') ? `\0${id}` : undefined;
    },
    async load(id) {
      if (!id.startsWith('\0virtual:m2s/')) return undefined;
      const code = (await content()).modules[id.slice(1)];
      if (!code) throw new Error(`Không có module ${id.slice(1)}`);
      return code;
    },
    async generateBundle() {
      for (const [fileName, source] of (await content()).files) {
        this.emitFile({ type: 'asset', fileName, source });
      }
    },
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const name = decodeURIComponent((req.url || '').split('?')[0]).slice(1);
        if (!DETAIL_KINDS.some((kind) => name.startsWith(`data/${kind}/`))) return next();
        try {
          const text = (await content()).files.get(name);
          res.statusCode = text ? 200 : 404;
          res.setHeader('Content-Type', 'application/json; charset=utf-8');
          res.end(text ?? 'null');
        } catch (err) {
          next(err);
        }
      });
    },
    handleHotUpdate({ file, server }) {
      const rel = path.relative(root, file).replace(/\\/g, '/');
      if (!rel.startsWith('src/data/') && rel !== 'src/utils/internalLinkEngine.ts') return;
      cache = null;
      for (const mod of server.moduleGraph.idToModuleMap.values()) {
        if (mod.id?.startsWith('\0virtual:m2s/')) server.moduleGraph.invalidateModule(mod);
      }
      server.ws.send({ type: 'full-reload' });
      return [];
    },
  };
}
