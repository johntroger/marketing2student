#!/usr/bin/env node
/**
 * SINH CÂU HỎI TRẮC NGHIỆM 4 ĐÁP ÁN TÓM TẮT BÀI VIẾT CHO MARKETING2STUDENT
 * Đọc toàn bộ bài viết đã xuất bản từ src/data/articles.ts (qua esbuild)
 * và gọi Gemini API để sinh public/data/article-quizzes.json.
 *
 * Cách dùng:
 *   node scripts/generate-article-quizzes.mjs [--limit=300] [--concurrency=4] [--force]
 */

import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'esbuild';

const ROOT = path.resolve(import.meta.dirname, '..');
const OUT_JSON_PATH = path.join(ROOT, 'public', 'data', 'article-quizzes.json');

const argVal = (k) => process.argv.find((a) => a.startsWith(`--${k}=`))?.split('=')[1];
const hasFlag = (k) => process.argv.includes(`--${k}`);

const limit = Math.max(1, Number(argVal('limit') || 500));
const concurrency = Math.max(1, Math.min(8, Number(argVal('concurrency') || 4)));
const force = hasFlag('force');

function resolveGeminiConfig() {
  let apiKey = (process.env.GEMINI_API_KEY || '').trim();
  let model = (process.env.GEMINI_MODEL || '').trim();

  if (!apiKey) {
    const vneCfgPath = path.resolve(ROOT, '..', 'VNEconomics', 'api', 'config.php');
    if (fs.existsSync(vneCfgPath)) {
      const raw = fs.readFileSync(vneCfgPath, 'utf8');
      const keyMatch = raw.match(/'api_key'\s*=>\s*'([^']+)'/);
      if (keyMatch && !keyMatch[1].startsWith('YOUR_')) {
        apiKey = keyMatch[1].trim();
      }
      const modelMatch = raw.match(/'model'\s*=>\s*'([^']+)'/);
      if (!model && modelMatch) {
        model = modelMatch[1].trim();
      }
    }
  }

  return {
    apiKey,
    models: Array.from(
      new Set([model || 'gemini-2.5-flash', 'gemini-2.5-flash', 'gemini-2.0-flash'].filter(Boolean)),
    ),
  };
}

function stripHtml(html) {
  return String(html || '')
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

const VALID_TAGS = new Set([
  'nham-lan-khai-niem',
  'sai-lech-do-luong',
  'toi-uu-kenh-ngan-sach',
  'ao-giac-ai-prompt',
]);

function validateQuizObj(q) {
  const vi = q?.vi;
  if (!vi || typeof vi !== 'object') return false;
  if (typeof vi.prompt !== 'string' || vi.prompt.trim().length < 12) return false;
  if (!Array.isArray(vi.options) || vi.options.length !== 4) return false;
  if (vi.options.some((o) => typeof o !== 'string' || o.trim().length < 2)) return false;
  if (!Number.isInteger(vi.correctIndex) || vi.correctIndex < 0 || vi.correctIndex > 3) return false;
  if (typeof vi.explanation !== 'string' || vi.explanation.trim().length < 12) return false;
  if (!VALID_TAGS.has(vi.diagnosticTag)) {
    vi.diagnosticTag = 'nham-lan-khai-niem';
  }
  return true;
}

async function loadArticlesViaEsbuild() {
  const tmpOut = path.join(ROOT, '.tmp-articles-bundle.mjs');
  try {
    await build({
      entryPoints: [path.join(ROOT, 'src', 'data', 'articles.ts')],
      bundle: true,
      format: 'esm',
      platform: 'node',
      outfile: tmpOut,
      logLevel: 'silent',
    });
    const mod = await import(pathToFileURL(tmpOut).href);
    const list = Array.isArray(mod.articles) ? mod.articles : [];
    return list.filter((a) => !a.publicationStatus || a.publicationStatus === 'published');
  } finally {
    if (fs.existsSync(tmpOut)) {
      fs.unlinkSync(tmpOut);
    }
  }
}

async function generateQuizForArticle(article, geminiCfg) {
  const plainText = stripHtml(article.content);
  const prompt = `Bạn là Giảng viên & Biên tập viên Digital Marketing của Marketing2Student.
Dựa trên bài viết sau, hãy tạo 1 câu hỏi trắc nghiệm tóm tắt ý cốt lõi nhất của bài viết (bằng tiếng Việt) để sinh viên trả lời xác nhận đã đọc hiểu và nhận +10 VNE Points.

Quy tắc bắt buộc:
- Trả về JSON đúng schema:
{
  "vi": {
    "prompt": "Câu hỏi tiếng Việt ngắn gọn, rõ ràng, sát nội dung bài",
    "options": ["Đáp án A", "Đáp án B", "Đáp án C", "Đáp án D"],
    "correctIndex": 0,
    "explanation": "Giải thích ngắn 1-2 câu vì sao đáp án đúng dựa trên bài viết",
    "diagnosticTag": "nham-lan-khai-niem"
  }
}
- diagnosticTag chỉ được chọn 1 trong 4 giá trị: "nham-lan-khai-niem", "sai-lech-do-luong", "toi-uu-kenh-ngan-sach", "ao-giac-ai-prompt".
- Đáp án đúng nằm ở vị trí correctIndex (0..3), 3 đáp án sai phải hợp lý và có tính phân loại, không quá lộ liễu.

Tiêu đề: ${article.title}
Chuyên mục: ${article.category}
Tóm tắt: ${article.excerpt}
Nội dung tham khảo:
${plainText.slice(0, 4200)}`;

  let lastErr = '';
  for (const model of geminiCfg.models) {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(geminiCfg.apiKey)}`;
    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { responseMimeType: 'application/json', temperature: 0.3 },
        }),
      });
      if (!res.ok) {
        lastErr = `${model}: HTTP ${res.status}`;
        continue;
      }
      const data = await res.json();
      const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
      const parsed = JSON.parse(rawText);
      if (validateQuizObj(parsed)) {
        return parsed;
      }
      lastErr = `${model}: invalid quiz schema`;
    } catch (e) {
      lastErr = `${model}: ${e.message}`;
    }
  }
  throw new Error(lastErr || 'Gemini generation failed');
}

async function main() {
  const geminiCfg = resolveGeminiConfig();
  if (!geminiCfg.apiKey) {
    throw new Error('Không tìm thấy GEMINI_API_KEY trong biến môi trường hoặc ../VNEconomics/api/config.php');
  }

  const articles = await loadArticlesViaEsbuild();
  console.log(`Loaded ${articles.length} published articles from src/data/articles.ts`);

  const existingBank = fs.existsSync(OUT_JSON_PATH)
    ? JSON.parse(fs.readFileSync(OUT_JSON_PATH, 'utf8'))
    : { items: [] };
  const existingMap = new Map((existingBank.items || []).map((i) => [i.slug, i]));

  const targets = articles
    .filter((a) => force || !existingMap.has(a.slug))
    .slice(0, limit);

  console.log(`Generating quizzes for ${targets.length} articles (concurrency=${concurrency})...`);

  let idx = 0;
  let done = 0;
  let failed = 0;

  async function worker() {
    while (idx < targets.length) {
      const current = targets[idx++];
      try {
        const quiz = await generateQuizForArticle(current, geminiCfg);
        existingMap.set(current.slug, {
          slug: current.slug,
          categorySlug: current.categorySlug,
          title: current.title,
          quiz,
        });
        done++;
        if (done % 5 === 0 || done === targets.length) {
          console.log(`Progress: ${done}/${targets.length} (failed: ${failed})`);
        }
      } catch (err) {
        failed++;
        console.warn(`Failed [${current.slug}]: ${err.message}`);
      }
    }
  }

  await Promise.all(Array.from({ length: concurrency }, () => worker()));

  const finalItems = articles
    .map((a) => existingMap.get(a.slug))
    .filter(Boolean);

  fs.mkdirSync(path.dirname(OUT_JSON_PATH), { recursive: true });
  fs.writeFileSync(
    OUT_JSON_PATH,
    JSON.stringify({ generatedAt: new Date().toISOString(), count: finalItems.length, items: finalItems }, null, 2),
    'utf8',
  );
  console.log(`Saved ${finalItems.length} article quizzes to ${OUT_JSON_PATH}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
