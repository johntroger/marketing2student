import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { build as esbuild } from 'esbuild';

/**
 * Generates a lightweight `src/data/catalogStats.json` (~250 bytes) so shared chrome
 * (Navbar, Footer) can display accurate catalog counts without eagerly bundling ~6 MB
 * of articles, tools, case studies, and agencies into the initial JS chunk.
 */
async function main() {
  const tmpFile = path.join(os.tmpdir(), `m2s-stats-${Date.now()}.mjs`);
  const virtualEntry = `
    export { articles } from './src/data/articles.ts';
    export { categories } from './src/data/categories.ts';
    export { marketingTools } from './src/data/tools.ts';
    export { aiTools } from './src/data/aiTools.ts';
    export { caseStudies } from './src/data/caseStudies.ts';
    export { agencies } from './src/data/agencies.ts';
    export { getPublishedArticles } from './src/utils/blog.ts';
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
    const newsCatalogPath = path.resolve('src/data/marketingNewsCatalog.json');
    const newsRaw = fs.existsSync(newsCatalogPath)
      ? JSON.parse(fs.readFileSync(newsCatalogPath, 'utf8'))
      : { items: [] };

    const stats = {
      publishedArticles: mod.getPublishedArticles(mod.articles || []).length,
      categories: (mod.categories || []).length,
      marketingTools: (mod.marketingTools || []).length,
      aiTools: (mod.aiTools || []).length,
      caseStudies: (mod.caseStudies || []).length,
      agencies: (mod.agencies || []).length,
      books: Array.isArray(booksRaw?.books) ? booksRaw.books.length : 0,
      marketingNews: Array.isArray(newsRaw?.items) ? newsRaw.items.length : 0,
    };

    const outPath = path.resolve('src/data/catalogStats.json');
    fs.writeFileSync(outPath, `${JSON.stringify(stats, null, 2)}\n`, 'utf8');
    console.log('Generated src/data/catalogStats.json:', JSON.stringify(stats));
  } finally {
    if (fs.existsSync(tmpFile)) {
      fs.unlinkSync(tmpFile);
    }
  }
}

main().catch((err) => {
  console.error('Failed to generate catalogStats.json:', err);
  process.exit(1);
});
