import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { build as esbuild } from 'esbuild';

/**
 * Generates two lightweight build-time JSON artifacts:
 * 1. `src/data/catalogStats.json` (~250 bytes) for Navbar / Footer / HomePage counts.
 * 2. `src/data/homeHighlights.json` containing ONLY the homepage showcase items
 *    (8 featured tools per hub and 8 featured agencies, up to 4 items per category as light list items,
 *    a pool of case studies the homepage rotates by day, tool categories, and
 *    published article metadata without full HTML body) so HomePage does not
 *    eagerly load the full catalog datasets.
 */
const TOOL_LIST_FIELDS = [
  'id', 'slug', 'name', 'tagline', 'excerpt', 'category', 'categorySlug', 'pricing', 'level',
  'officialUrl', 'tags', 'featured', 'isAiTool', 'taglineEn', 'taglineZh', 'excerptEn', 'excerptZh',
];

/** Chỉ giữ các trường ToolCard cần (kiểu ToolListItem). */
function toToolListItem(tool) {
  const out = {};
  for (const key of TOOL_LIST_FIELDS) if (tool[key] !== undefined) out[key] = tool[key];
  return out;
}

const AGENCY_LIST_FIELDS = [
  'id', 'slug', 'name', 'excerpt', 'category', 'categorySlug', 'secondaryCategories', 'agencyType',
  'cities', 'companySize', 'foundedYear', 'officialUrl', 'services', 'hiringInterns', 'featured',
  'excerptEn', 'excerptZh', 'categoryEn', 'categoryZh', 'servicesEn', 'servicesZh',
];

/** Chỉ giữ các trường AgencyCard cần (kiểu AgencyListItem). */
function toAgencyListItem(agency) {
  const out = {};
  for (const key of AGENCY_LIST_FIELDS) if (agency[key] !== undefined) out[key] = agency[key];
  return out;
}

/** Mỗi nhóm công cụ: tối đa `perCategory` công cụ, ưu tiên công cụ khuyên dùng, giữ thứ tự gốc. */
function pickToolsByCategory(list, categories, perCategory, toItem = toToolListItem) {
  const byCat = {};
  for (const cat of categories) {
    const inCat = list.filter((t) => t.categorySlug === cat.slug);
    const ordered = [...inCat.filter((t) => t.featured), ...inCat.filter((t) => !t.featured)];
    byCat[cat.slug] = ordered.slice(0, perCategory).map(toItem);
  }
  return byCat;
}

/**
 * Bộ case study để trang chủ xoay vòng theo ngày: mỗi lượt chọn một case mới nhất chưa dùng
 * cho từng nhóm học thuật, xen kẽ Việt Nam/châu Á và quốc tế, đến khi đủ `count`.
 */
function pickCaseStudyPool(list, getYear, getCategory, count) {
  const sorted = [...list].sort((a, b) => getYear(b) - getYear(a));
  const pool = [];
  const used = new Set();
  while (pool.length < count && used.size < sorted.length) {
    const round = pickShowcaseCaseStudies(
      sorted.filter((c) => !used.has(c.slug)),
      getYear,
      getCategory,
      Math.min(4, count - pool.length),
    );
    if (!round.length) break;
    for (const item of round) used.add(item.slug);
    pool.push(...round);
  }
  return pool;
}

function pickShowcaseCaseStudies(list, getYear, getCategory, count) {
  const sorted = [...list].sort((a, b) => getYear(b) - getYear(a));
  const picked = [];
  const usedCategories = new Set();
  let wantScope = 'vietnam-asia';
  for (let pass = 0; pass < 2 && picked.length < count; pass++) {
    for (const item of sorted) {
      if (picked.length >= count) break;
      if (picked.includes(item)) continue;
      if (pass === 0 && (usedCategories.has(item.academicCategorySlug) || item.scope !== wantScope)) continue;
      picked.push(item);
      usedCategories.add(item.academicCategorySlug);
      wantScope = wantScope === 'vietnam-asia' ? 'global' : 'vietnam-asia';
    }
  }
  return picked.map((item) => {
    const cat = getCategory(item.academicCategorySlug);
    return {
      slug: item.slug,
      brand: item.brand,
      industry: item.industry,
      academicCategorySlug: item.academicCategorySlug,
      categoryShortName: cat ? cat.shortName : item.industry,
      categoryShortNameEn: cat ? cat.shortNameEn : item.industry,
      eraOrYear: item.eraOrYear,
      scope: item.scope,
      title: item.title,
      titleEn: item.titleEn || '',
      headlineMetric: item.headlineMetric,
      headlineMetricEn: item.headlineMetricEn || '',
    };
  });
}

async function main() {
  const tmpFile = path.join(os.tmpdir(), `m2s-stats-${Date.now()}.mjs`);
  const virtualEntry = `
    export { articles } from './src/data/articles.ts';
    export { categories } from './src/data/categories.ts';
    export { marketingTools, toolCategories } from './src/data/tools.ts';
    export { aiTools, aiToolCategories } from './src/data/aiTools.ts';
    export { caseStudies, getCaseStudyCategoryById, getCaseStudyMilestoneYear } from './src/data/caseStudies.ts';
    export { agencies, agencyCategories } from './src/data/agencies.ts';
    export { getPublishedArticles, sortArticles } from './src/utils/blog.ts';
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

    const publishedSorted = mod.sortArticles(mod.getPublishedArticles(mod.articles || []), 'latest');
    const martechList = mod.marketingTools || [];
    const aiList = mod.aiTools || [];
    const caseList = mod.caseStudies || [];
    const agencyList = mod.agencies || [];

    const stats = {
      publishedArticles: publishedSorted.length,
      categories: (mod.categories || []).length,
      marketingTools: martechList.length,
      aiTools: aiList.length,
      caseStudies: caseList.length,
      agencies: agencyList.length,
      books: Array.isArray(booksRaw?.books) ? booksRaw.books.length : 0,
      marketingNews: Array.isArray(newsRaw?.items) ? newsRaw.items.length : 0,
    };

    const statsPath = path.resolve('src/data/catalogStats.json');
    fs.writeFileSync(statsPath, `${JSON.stringify(stats, null, 2)}\n`, 'utf8');

    const martechCategories = mod.toolCategories || [];
    const aiCategories = mod.aiToolCategories || [];
    const martechByCategory = pickToolsByCategory(martechList, martechCategories, 4);
    const aiByCategory = pickToolsByCategory(aiList, aiCategories, 4);
    const agencyCategories = mod.agencyCategories || [];
    const agencyByCategory = pickToolsByCategory(agencyList, agencyCategories, 4, toAgencyListItem);
    const stripArticleBody = (article) => ({ ...article, content: '' });

    const homeHighlights = {
      featuredMartechTools: martechList.filter((t) => t.featured).slice(0, 8).map(toToolListItem),
      featuredAiTools: aiList.filter((t) => t.featured).slice(0, 8).map(toToolListItem),
      martechCategories: martechCategories.filter((c) => martechByCategory[c.slug]?.length),
      aiCategories: aiCategories.filter((c) => aiByCategory[c.slug]?.length),
      martechToolsByCategory: martechByCategory,
      aiToolsByCategory: aiByCategory,
      featuredAgencies: agencyList.filter((a) => a.featured).slice(0, 8).map(toAgencyListItem),
      agencyCategories: agencyCategories.filter((c) => agencyByCategory[c.slug]?.length),
      agenciesByCategory: agencyByCategory,
      showcaseCaseStudies: pickCaseStudyPool(
        caseList,
        mod.getCaseStudyMilestoneYear,
        mod.getCaseStudyCategoryById,
        28,
      ),
      caseStudyVnCount: caseList.filter((c) => c.scope === 'vietnam-asia').length,
      latestArticles: publishedSorted.map(stripArticleBody),
    };

    const highlightsPath = path.resolve('src/data/homeHighlights.json');
    fs.writeFileSync(highlightsPath, `${JSON.stringify(homeHighlights)}\n`, 'utf8');

    const hlKb = (fs.statSync(highlightsPath).size / 1024).toFixed(1);
    console.log('Generated src/data/catalogStats.json:', JSON.stringify(stats));
    console.log(`Generated src/data/homeHighlights.json (${hlKb} KB)`);
  } finally {
    if (fs.existsSync(tmpFile)) {
      fs.unlinkSync(tmpFile);
    }
  }
}

main().catch((err) => {
  console.error('Failed to generate catalogStats & homeHighlights:', err);
  process.exit(1);
});
