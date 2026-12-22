// Tải về mọi ảnh /wp-content/ mà mã nguồn đang trỏ tới. Dùng: node scripts/backup-wp-images.mjs <thư-mục> [--list]
import fs from 'node:fs';
import path from 'node:path';

const ORIGIN = 'https://marketing2student.com';
const outDir = process.argv[2];
if (!outDir) {
  console.error('Thiếu thư mục đích.');
  process.exit(1);
}

const SKIP = new Set(['node_modules', 'dist', '.git']);
const TEXT = /\.(ts|tsx|json|html|css|mjs)$/;
const PATTERN = /(https?:\/\/[a-z0-9.-]+)?(\/wp-content\/[^\s"'`\\<>(),?#]+\.(?:jpe?g|png|gif|webp|avif|svg|ico))/gi;

function* walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (SKIP.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(full);
    else if (TEXT.test(entry.name)) yield full;
  }
}

const found = new Set();
for (const root of ['src', 'public', 'index.html']) {
  const files = fs.statSync(root).isDirectory() ? walk(root) : [root];
  for (const file of files) {
    for (const [, host, rel] of fs.readFileSync(file, 'utf8').matchAll(PATTERN)) {
      if (host && !/^https?:\/\/(www\.)?marketing2student\.com$/i.test(host)) continue;
      let clean = rel;
      try {
        clean = decodeURI(rel);
      } catch {
        // Giữ nguyên đường dẫn mã hóa hỏng
      }
      if (!clean.split('/').includes('..')) found.add(clean);
    }
  }
}
const urls = [...found].sort();
console.log(`Tìm thấy ${urls.length} ảnh.`);
if (process.argv.includes('--list')) {
  console.log(urls.join('\n'));
  process.exit(0);
}

const failed = [];
let bytes = 0;
const queue = [...urls];

async function download(rel) {
  let error = '';
  for (let attempt = 0; attempt < 3; attempt += 1) {
    if (attempt > 0) await new Promise((r) => setTimeout(r, 2000 * attempt));
    try {
      const res = await fetch(ORIGIN + encodeURI(rel), { signal: AbortSignal.timeout(30_000) });
      const type = res.headers.get('content-type') || '';
      // SPA trả index.html cho đường dẫn không tồn tại, nên phải kiểm tra đúng là ảnh.
      if (res.ok && type.startsWith('image/')) {
        const data = Buffer.from(await res.arrayBuffer());
        const target = path.join(outDir, rel);
        fs.mkdirSync(path.dirname(target), { recursive: true });
        fs.writeFileSync(target, data);
        bytes += data.length;
        return;
      }
      error = `${res.status} ${type}`;
      if (res.status === 404 || res.ok) break;
    } catch (e) {
      error = String(e);
    }
  }
  failed.push({ path: rel, error });
}

fs.mkdirSync(outDir, { recursive: true });
await Promise.all(
  Array.from({ length: 4 }, async () => {
    while (queue.length > 0) await download(queue.shift());
  }),
);

const saved = urls.length - failed.length;
fs.writeFileSync(path.join(outDir, 'report.json'), JSON.stringify({ total: urls.length, saved, bytes, failed }, null, 2));
console.log(`Đã lưu ${saved}/${urls.length} ảnh (${(bytes / 1048576).toFixed(1)} MB), lỗi ${failed.length}.`);
if (saved === 0) process.exit(1);
