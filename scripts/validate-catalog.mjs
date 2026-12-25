import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { build as esbuild } from 'esbuild';

const RESERVED_ROOT_SLUGS = new Set([
  'cong-cu',
  'ai-tools',
  'case-study',
  'blog',
  'tai-nguyen',
  'category',
  'danh-muc',
  'gioi-thieu',
  'tieu-chi',
  'thu-vien-sach',
  'sach',
  'product',
  'tu-sach-cong-cong',
  'tu-sach-cua-toi',
  'admin',
  'luyen-tap',
  'ai-lab',
  'web3',
  'vne-points',
  'mo-phong-marketing',
  'verify',
  'bai-viet',
]);

async function loadDatasets() {
  const tmpFile = path.join(os.tmpdir(), `m2s-validate-${Date.now()}.mjs`);
  const virtualEntry = `
    export { articles } from './src/data/articles.ts';
    export { categories } from './src/data/categories.ts';
    export { marketingTools } from './src/data/tools.ts';
    export { aiTools } from './src/data/aiTools.ts';
    export { caseStudies } from './src/data/caseStudies.ts';
    export { categoryTopicMaps } from './src/data/topicMaps.ts';
  `;

  try {
    const result = await esbuild({
      stdin: {
        contents: virtualEntry,
        resolveDir: process.cwd(),
        loader: 'ts',
      },
      bundle: true,
      write: false,
      format: 'esm',
      platform: 'node',
      logLevel: 'silent',
    });

    fs.writeFileSync(tmpFile, result.outputFiles[0].text, 'utf8');
    const mod = await import(pathToFileURL(tmpFile).href);
    const booksRaw = JSON.parse(
      fs.readFileSync(path.resolve('src/data/booksCatalog.json'), 'utf8'),
    );

    return {
      articles: mod.articles || [],
      categories: mod.categories || [],
      marketingTools: mod.marketingTools || [],
      aiTools: mod.aiTools || [],
      caseStudies: mod.caseStudies || [],
      categoryTopicMaps: mod.categoryTopicMaps || [],
      books: Array.isArray(booksRaw?.books) ? booksRaw.books : [],
    };
  } finally {
    if (fs.existsSync(tmpFile)) {
      fs.unlinkSync(tmpFile);
    }
  }
}

function findDuplicateSlugs(items, label, errors) {
  const seen = new Set();
  for (const item of items) {
    const slug = String(item?.slug || '').trim();
    if (!slug) {
      errors.push(`[${label}] Missing slug on item id=${item?.id ?? 'unknown'}`);
      continue;
    }
    if (seen.has(slug)) {
      errors.push(`[${label}] Duplicate slug: "${slug}"`);
    }
    seen.add(slug);
  }
  return seen;
}

async function main() {
  const data = await loadDatasets();
  const errors = [];
  const warnings = [];

  const articleSlugs = findDuplicateSlugs(data.articles, 'articles', errors);
  const martechSlugs = findDuplicateSlugs(data.marketingTools, 'marketingTools', errors);
  const aiToolSlugs = findDuplicateSlugs(data.aiTools, 'aiTools', errors);
  const caseSlugs = findDuplicateSlugs(data.caseStudies, 'caseStudies', errors);
  const bookSlugs = findDuplicateSlugs(data.books, 'books', errors);

  for (const slug of articleSlugs) {
    if (RESERVED_ROOT_SLUGS.has(slug)) {
      errors.push(`[articles] Slug "${slug}" collides with reserved root route`);
    }
  }

  const allToolSlugs = new Set([...martechSlugs, ...aiToolSlugs]);
  for (const cs of data.caseStudies) {
    for (const slug of cs.relatedArticleSlugs || []) {
      if (!articleSlugs.has(slug)) {
        warnings.push(`[caseStudy:${cs.slug}] relatedArticleSlugs missing "${slug}"`);
      }
    }
    for (const slug of cs.relatedToolSlugs || []) {
      if (!allToolSlugs.has(slug)) {
        warnings.push(`[caseStudy:${cs.slug}] relatedToolSlugs missing "${slug}"`);
      }
    }
    for (const slug of cs.relatedBookSlugs || []) {
      if (!bookSlugs.has(slug)) {
        warnings.push(`[caseStudy:${cs.slug}] relatedBookSlugs missing "${slug}"`);
      }
    }
  }

  // Bản dịch EN/ZH của Thư viện sách: tên, mô tả, tác giả và bài điểm sách.
  const readJson = (file) => JSON.parse(fs.readFileSync(path.resolve(file), 'utf8'));
  const booksEn = readJson('src/data/catalog.en.json').books || {};
  const booksZh = readJson('src/data/booksCatalog.zh.json');
  for (const slug of bookSlugs) {
    const contentFile = `public/books-content/${slug}.json`;
    const content = fs.existsSync(path.resolve(contentFile)) ? readJson(contentFile) : {};
    for (const [code, entry] of [
      ['en', booksEn[slug]],
      ['zh', booksZh[slug]],
    ]) {
      const missing = ['title', 'short_description', 'author'].filter((k) => !entry?.[k]);
      if (!content[`description_html_${code}`]) missing.push(`description_html_${code}`);
      if (missing.length > 0) warnings.push(`[book:${slug}] missing ${code} translation: ${missing.join(', ')}`);
    }
  }

  // Bản đồ chủ đề trang chuyên mục (src/data/topicMaps.ts)
  const categorySlugs = new Set(data.categories.map((c) => c.slug));
  for (const map of data.categoryTopicMaps) {
    if (!categorySlugs.has(map.categorySlug)) {
      errors.push(`[topicMap] Unknown categorySlug "${map.categorySlug}"`);
    }
    const leafIds = new Set();
    for (const branch of map.branches) {
      for (const leaf of branch.leaves) {
        if (leafIds.has(leaf.id)) errors.push(`[topicMap:${map.categorySlug}] Duplicate leaf id "${leaf.id}"`);
        leafIds.add(leaf.id);
        for (const tool of leaf.tools || []) {
          const pool = tool.section === 'ai-tools' ? aiToolSlugs : martechSlugs;
          if (!pool.has(tool.slug)) {
            errors.push(`[topicMap:${leaf.id}] Tool "${tool.slug}" not found on /${tool.section}`);
          }
        }
        for (const slug of leaf.articleSlugs || []) {
          if (!articleSlugs.has(slug)) {
            warnings.push(`[topicMap:${leaf.id}] articleSlugs missing "${slug}"`);
          }
        }
      }
    }
  }

  console.log(
    `Validated: ${articleSlugs.size} articles, ${martechSlugs.size} Martech tools, ${aiToolSlugs.size} AI tools, ${caseSlugs.size} case studies, ${bookSlugs.size} books.`,
  );
  if (warnings.length > 0) {
    console.warn(`Warnings (${warnings.length}):`);
    for (const w of warnings.slice(0, 15)) console.warn(`  - ${w}`);
  }
  if (errors.length > 0) {
    console.error(`Validation FAILED with ${errors.length} error(s):`);
    for (const e of errors) console.error(`  - ${e}`);
    process.exit(1);
  }
  console.log('Catalog validation PASSED.');
}

main().catch((err) => {
  console.error('validate-catalog failed:', err);
  process.exit(1);
});
