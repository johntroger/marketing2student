import fs from 'node:fs';
import path from 'node:path';

/**
 * Tầng 3: Script Kiểm toán Đồ thị Liên kết Nội bộ & Cổng Bảo vệ CI/CD.
 * Quét toàn bộ `dist/data/{blog,case-study,tool,ai-tool,agency}/*.json` đối chiếu `public/sitemap.xml`:
 * - 0 broken / 404 internal links
 * - 0 self-links
 * - 0 orphan pages trong 5 kho nội dung (in-degree = 0)
 * - 0 lỗi rò rỉ ngôn ngữ trong HTML đa ngôn ngữ
 */
const DIST_DATA_DIR = path.resolve('dist/data');
const SITEMAP_PATH = path.resolve('public/sitemap.xml');
const BASE_URL = 'https://marketing2student.com';

const VN_DIACRITIC_RE =
  /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđÀÁẠẢÃÂẦẤẬẨẪĂẰẮẶẲẴÈÉẸẺẼÊỀẾỆỂỄÌÍỊỈĨÒÓỌỎÕÔỒỐỘỔỖƠỜỚỢỞỠÙÚỤỦŨƯỪỨỰỬỮỲÝỴỶỸĐ]/;
const CJK_RE = /[\u4e00-\u9fff]/;

function normalizePath(href) {
  const clean = String(href || '').split('#')[0].split('?')[0].trim();
  if (!clean.startsWith('/')) return '';
  let p = clean.replace(/^\/(en|zh)(?=\/|$)/, '') || '/';
  if (p.length > 1 && p.endsWith('/')) p = p.slice(0, -1);
  return p;
}

function loadSitemapPaths() {
  if (!fs.existsSync(SITEMAP_PATH)) {
    throw new Error(`Không tìm thấy ${SITEMAP_PATH}. Hãy chạy npm run build trước.`);
  }
  const xml = fs.readFileSync(SITEMAP_PATH, 'utf8');
  const set = new Set();
  for (const m of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
    const raw = m[1].trim();
    if (raw.startsWith(BASE_URL)) {
      const p = normalizePath(raw.slice(BASE_URL.length) || '/');
      if (p) set.add(p);
    }
  }
  return set;
}

function extractInternalLinksFromHtml(html) {
  if (!html || typeof html !== 'string') return [];
  const results = [];
  for (const m of html.matchAll(/<a\b[^>]*\bhref\s*=\s*(?:"([^"]*)"|'([^']*)')[^>]*>([\s\S]*?)<\/a>/gi)) {
    const href = m[1] ?? m[2] ?? '';
    const anchorText = (m[3] || '').replace(/<[^>]+>/g, '').trim();
    if (href.startsWith('/') && !href.startsWith('//')) {
      results.push({ href, canonical: normalizePath(href), anchorText, isAuto: m[0].includes('data-internal-link="true"') });
    }
  }
  return results;
}

function readJsonDir(kind) {
  const dir = path.join(DIST_DATA_DIR, kind);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith('.json'))
    .map((f) => ({
      slug: f.slice(0, -5),
      data: JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')),
    }));
}

function summarizeDegrees(inDegreeMap) {
  const vals = [...inDegreeMap.values()].sort((a, b) => a - b);
  const total = vals.reduce((acc, v) => acc + v, 0);
  return {
    count: vals.length,
    totalEdges: total,
    min: vals[0] ?? 0,
    median: vals[Math.floor(vals.length / 2)] ?? 0,
    max: vals[vals.length - 1] ?? 0,
    orphans: vals.filter((v) => v === 0).length,
  };
}

function main() {
  if (!fs.existsSync(DIST_DATA_DIR)) {
    throw new Error(`Không tìm thấy ${DIST_DATA_DIR}. Hãy chạy npm run build trước khi kiểm toán.`);
  }

  const validPaths = loadSitemapPaths();
  const brokenAutoLinks = [];
  const selfLinks = [];
  const purityErrors = [];
  let totalContextualLinks = 0;
  let totalGraphEdges = 0;

  const kinds = [
    { kind: 'blog', toPath: (s) => `/${s}` },
    { kind: 'case-study', toPath: (s) => `/case-study/${s}` },
    { kind: 'tool', toPath: (s) => `/cong-cu/${s}` },
    { kind: 'ai-tool', toPath: (s) => `/ai-tools/${s}` },
    { kind: 'agency', toPath: (s) => `/san-agency/${s}` },
  ];

  const report = {};

  for (const { kind, toPath } of kinds) {
    const entries = readJsonDir(kind);
    const inDegree = new Map(entries.map((e) => [e.slug, 0]));

    for (const { slug, data } of entries) {
      const selfPath = toPath(slug);

      // 1. Kiểm tra HTML Tầng 1 (nếu có)
      const htmlFields = [];
      if (kind === 'blog' && typeof data.content === 'string') {
        htmlFields.push({ html: data.content, lang: 'vi' });
      }
      if (kind === 'case-study' && data.item) {
        for (const k of ['contextHtml', 'strategyAndExecutionHtml', 'resultsAndImpactHtml', 'criticalReviewHtml']) {
          if (typeof data.item[k] === 'string') htmlFields.push({ html: data.item[k], lang: 'vi' });
        }
        if (data.item.localizedBody?.en) {
          for (const k of ['contextHtml', 'strategyAndExecutionHtml', 'resultsAndImpactHtml', 'criticalReviewHtml']) {
            if (typeof data.item.localizedBody.en[k] === 'string') {
              htmlFields.push({ html: data.item.localizedBody.en[k], lang: 'en' });
            }
          }
        }
        if (data.item.localizedBody?.zh) {
          for (const k of ['contextHtml', 'strategyAndExecutionHtml', 'resultsAndImpactHtml', 'criticalReviewHtml']) {
            if (typeof data.item.localizedBody.zh[k] === 'string') {
              htmlFields.push({ html: data.item.localizedBody.zh[k], lang: 'zh' });
            }
          }
        }
      }

      for (const { html, lang } of htmlFields) {
        for (const link of extractInternalLinksFromHtml(html)) {
          if (!link.isAuto) continue;
          totalContextualLinks += 1;
          if (link.canonical === selfPath) {
            selfLinks.push(`${selfPath} -> ${link.href} (HTML)`);
          }
          if (!validPaths.has(link.canonical)) {
            brokenAutoLinks.push(`${selfPath} -> ${link.href}`);
          }
          if (lang === 'en' && (VN_DIACRITIC_RE.test(link.anchorText) || CJK_RE.test(link.anchorText))) {
            purityErrors.push(`[en] ${selfPath} anchor="${link.anchorText}"`);
          }
          if (lang === 'zh' && VN_DIACRITIC_RE.test(link.anchorText)) {
            purityErrors.push(`[zh] ${selfPath} anchor="${link.anchorText}"`);
          }
        }
      }

      // 2. Kiểm tra đồ thị cùng kho (Tầng 2)
      let sameKindTargets = [];
      if (kind === 'blog') sameKindTargets = data.relatedArticleSlugs || [];
      else if (kind === 'case-study') sameKindTargets = (data.relatedCases || []).map((c) => c.slug);
      else if (kind === 'tool' || kind === 'ai-tool') sameKindTargets = (data.relatedTools || []).map((t) => t.slug);
      else if (kind === 'agency') sameKindTargets = (data.relatedAgencies || []).map((a) => a.slug);

      for (const targetSlug of sameKindTargets) {
        const targetPath = toPath(targetSlug);
        totalGraphEdges += 1;
        if (targetSlug === slug) selfLinks.push(`${selfPath} -> ${targetPath} (related)`);
        if (!validPaths.has(targetPath)) brokenAutoLinks.push(`${selfPath} -> ${targetPath} (related)`);
        if (inDegree.has(targetSlug)) {
          inDegree.set(targetSlug, inDegree.get(targetSlug) + 1);
        }
      }

      // 3. Kiểm tra cầu nối xuyên mảng (Cross-Silo)
      for (const cs of data.relatedCases || []) {
        if (kind === 'case-study') continue;
        const p = `/case-study/${cs.slug}`;
        totalGraphEdges += 1;
        if (!validPaths.has(p)) brokenAutoLinks.push(`${selfPath} -> ${p} (cross-case)`);
      }
      for (const tl of data.relatedTools || []) {
        if (kind === 'tool' || kind === 'ai-tool') continue;
        const p = tl.isAiTool ? `/ai-tools/${tl.slug}` : `/cong-cu/${tl.slug}`;
        totalGraphEdges += 1;
        if (!validPaths.has(p)) brokenAutoLinks.push(`${selfPath} -> ${p} (cross-tool)`);
      }
      for (const art of data.relatedArticles || []) {
        if (kind === 'blog') continue;
        const p = `/${art.slug}`;
        totalGraphEdges += 1;
        if (!validPaths.has(p)) brokenAutoLinks.push(`${selfPath} -> ${p} (cross-article)`);
      }
    }

    report[kind] = summarizeDegrees(inDegree);
  }

  console.log('\n=== INTERNAL LINKING GRAPH AUDIT (Marketing2Student) ===');
  console.log(`Sitemap URLs: ${validPaths.size}`);
  console.log(`Contextual Auto-Links (Layer 1): ${totalContextualLinks}`);
  console.log(`Graph + Cross-Silo Edges (Layer 2): ${totalGraphEdges}`);
  console.table(report);

  const totalOrphans = Object.values(report).reduce((acc, r) => acc + r.orphans, 0);
  console.log(
    `Checks: broken=${brokenAutoLinks.length}, selfLinks=${selfLinks.length}, orphans=${totalOrphans}, purityErrors=${purityErrors.length}`,
  );

  if (brokenAutoLinks.length > 0) {
    console.error('Broken internal links (sample):', brokenAutoLinks.slice(0, 10));
  }
  if (selfLinks.length > 0) {
    console.error('Self-links detected (sample):', selfLinks.slice(0, 10));
  }
  if (purityErrors.length > 0) {
    console.error('Language purity errors (sample):', purityErrors.slice(0, 10));
  }

  if (brokenAutoLinks.length > 0 || selfLinks.length > 0 || totalOrphans > 0 || purityErrors.length > 0) {
    process.exit(1);
  }
  console.log('PASS: 0 broken links, 0 self-links, 0 orphan pages, 100% language purity.');
}

main();
