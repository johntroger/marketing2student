import crypto from 'node:crypto';
import path from 'node:path';
import { build as esbuild } from 'esbuild';
import type { Plugin } from 'vite';

/**
 * Tách kho Case Study và Blog khi build (và khi chạy `npm run dev`).
 *
 * Người viết nội dung vẫn chỉ sửa `src/data/articles.ts`, `src/data/blog/`, `src/data/case-studies/`.
 * Từ đó plugin tạo:
 * - `virtual:m2s/article-list`, `virtual:m2s/case-list`: danh sách nhẹ, không có nội dung đầy đủ.
 * - `virtual:m2s/case-translations`: tên, tóm tắt Anh/Trung của case study, chỉ tải khi cần.
 * - `/data/blog/<slug>.json`, `/data/case-study/<slug>.json`: nội dung đầy đủ của từng mục.
 */
const LIST_FIELDS = [
  'id', 'slug', 'brand', 'scope', 'outcome', 'academicCategorySlug', 'title', 'executiveSummary',
  'industry', 'countryOrRegion', 'eraOrYear', 'milestoneYear', 'frameworksUsed', 'headlineMetric',
];
const TRANSLATED_FIELDS = ['title', 'executiveSummary', 'industry', 'countryOrRegion', 'headlineMetric'].flatMap(
  (f) => [`${f}En`, `${f}Zh`],
);

const ENTRY = `
  export { articles } from './src/data/articles.ts';
  export { caseStudies } from './src/data/caseStudies.ts';
  export { allPlatformTools } from './src/services/platformTools.ts';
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
      relatedTools: mod.allPlatformTools
        .filter((t: Row) => item.relatedToolSlugs?.includes(t.slug))
        .slice(0, 3)
        .map((t: Row) => pick(t, ['id', 'slug', 'name', 'tagline', 'isAiTool'])),
    });
  }

  const hash = crypto.createHash('sha256');
  for (const [name, text] of files) hash.update(name).update(text);

  const asModule = (data: unknown) => `export default JSON.parse(${JSON.stringify(JSON.stringify(data))});`;
  return {
    files,
    modules: {
      'virtual:m2s/article-list': asModule(articles.map(({ content: _content, ...rest }) => rest)),
      'virtual:m2s/case-list': asModule(
        cases.map((c) => ({
          ...pick(c, LIST_FIELDS),
          facets: {
            region: mod.classifyRegion(c),
            industries: [...mod.classifyIndustries(c)],
            frameworks: [...mod.classifyFrameworks(c)],
          },
        })),
      ),
      'virtual:m2s/case-translations': asModule(
        Object.fromEntries(cases.map((c) => [c.slug, pick(c, TRANSLATED_FIELDS)])),
      ),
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
        if (!/^data\/(blog|case-study)\//.test(name)) return next();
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
