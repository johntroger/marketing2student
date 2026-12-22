import crypto from 'node:crypto';
import path from 'node:path';
import { build as esbuild } from 'esbuild';
import type { Plugin } from 'vite';

/**
 * Tách kho Blog, Case Study, công cụ và agency khi build (và khi chạy `npm run dev`).
 *
 * Người viết nội dung vẫn chỉ sửa các tệp trong `src/data/`. Từ đó plugin tạo:
 * - `virtual:m2s/*-list`: danh sách nhẹ, không có nội dung đầy đủ.
 * - `virtual:m2s/case-translations`, `virtual:m2s/*-extra`: bản dịch và nội dung để tìm kiếm, chỉ tải khi cần.
 * - `virtual:m2s/tool-rag`: phần mô tả công cụ mà trợ lý AI dùng để tra cứu.
 * - `/data/<loại>/<slug>.json`: nội dung đầy đủ của từng mục.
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

const ENTRY = `
  export { articles } from './src/data/articles.ts';
  export { caseStudies } from './src/data/caseStudies.ts';
  export { marketingTools } from './src/data/tools.ts';
  export { aiTools } from './src/data/aiTools.ts';
  export { agencies } from './src/data/agencies.ts';
  export { classifyTool } from './src/data/tools/toolFacets.ts';
  export { classifyAiTool } from './src/data/ai-tools/aiToolFacets.ts';
  export { classifyAgency } from './src/utils/agencyFilters.ts';
  export { createToolArticleMatcher, relatedToolsFor } from './src/utils/toolRelations.ts';
  export { getPublishedArticles } from './src/utils/blog.ts';
  export { classifyRegion, classifyIndustries, classifyFrameworks } from './src/utils/caseStudyFilters.ts';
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
  const cases: Row[] = mod.caseStudies;
  const allTools: Row[] = [...mod.marketingTools, ...mod.aiTools];
  const agencies: Row[] = mod.agencies;
  const files = new Map<string, string>();
  const addFile = (kind: string, slug: string, data: unknown) => {
    const name = `data/${kind}/${slug}.json`;
    if (!/^[a-z0-9_-]+$/i.test(slug)) throw new Error(`Slug không dùng làm tên tệp được: "${slug}"`);
    if (files.has(name)) throw new Error(`Trùng slug: ${name}`);
    files.set(name, JSON.stringify(data));
  };

  for (const article of articles) addFile('blog', article.slug, { content: article.content });

  for (const item of cases) {
    const score = (c: Row) =>
      (c.academicCategorySlug === item.academicCategorySlug ? 2 : 0) + (c.scope === item.scope ? 1 : 0);
    addFile('case-study', item.slug, {
      item,
      relatedCases: cases
        .filter((c) => c.slug !== item.slug)
        .sort((a, b) => score(b) - score(a))
        .slice(0, 3)
        .map((c) => pick(c, [...LIST_FIELDS, ...TRANSLATED_FIELDS])),
      relatedArticles: articles
        .filter((a) => item.relatedArticleSlugs?.includes(a.slug))
        .slice(0, 3)
        .map((a) => pick(a, ['id', 'slug', 'title'])),
      relatedTools: allTools
        .filter((t) => item.relatedToolSlugs?.includes(t.slug))
        .slice(0, 3)
        .map((t) => pick(t, ['id', 'slug', 'name', 'tagline', 'isAiTool'])),
    });
  }

  const articleList = articles.map(({ content: _content, ...rest }) => rest);
  const relatedArticlesFor = mod.createToolArticleMatcher(articleList);
  // Slug trùng ở hai sàn: ưu tiên sàn Martech.
  const toolPaths = new Map<string, string>(
    [...allTools].reverse().map((t) => [t.slug, `/${t.isAiTool ? 'ai-tools' : 'cong-cu'}/${t.slug}`]),
  );
  for (const [kind, hubTools] of [['tool', mod.marketingTools], ['ai-tool', mod.aiTools]] as [string, Row[]][]) {
    for (const item of hubTools) {
      addFile(kind, item.slug, {
        item,
        relatedTools: mod.relatedToolsFor(item, hubTools).map((t: Row) => pick(t, [...TOOL_FIELDS, ...TOOL_CARD_TRANSLATIONS])),
        relatedArticles: relatedArticlesFor(item),
        alternativeLinks: Object.fromEntries(
          (item.alternatives || [])
            .filter((alt: Row) => toolPaths.has(alt.slug))
            .map((alt: Row) => [alt.slug, toolPaths.get(alt.slug)]),
        ),
      });
    }
  }

  for (const item of agencies) {
    const others = agencies.filter((a) => a.slug !== item.slug);
    addFile('agency', item.slug, {
      item,
      relatedAgencies: [
        ...others.filter((a) => a.categorySlug === item.categorySlug),
        ...others.filter(
          (a) => a.categorySlug !== item.categorySlug && a.secondaryCategories?.includes(item.categorySlug),
        ),
      ]
        .slice(0, 4)
        .map((a) => pick(a, [...AGENCY_FIELDS, ...AGENCY_CARD_TRANSLATIONS])),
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
      'virtual:m2s/martech-list': listModule(mod.marketingTools, TOOL_FIELDS, mod.classifyTool),
      'virtual:m2s/martech-extra': extraModule(mod.marketingTools, TOOL_EXTRA_FIELDS),
      'virtual:m2s/ai-tool-list': listModule(mod.aiTools, TOOL_FIELDS, mod.classifyAiTool),
      'virtual:m2s/ai-tool-extra': extraModule(mod.aiTools, [...TOOL_EXTRA_FIELDS, 'studentPerk']),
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
      if (!path.relative(root, file).replace(/\\/g, '/').startsWith('src/data/')) return;
      cache = null;
      for (const mod of server.moduleGraph.idToModuleMap.values()) {
        if (mod.id?.startsWith('\0virtual:m2s/')) server.moduleGraph.invalidateModule(mod);
      }
      server.ws.send({ type: 'full-reload' });
      return [];
    },
  };
}
