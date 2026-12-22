/**
 * Kiểm tra web đang chạy có phục vụ đúng không. Chạy tự động qua .github/workflows/site-health.yml.
 * Thử tại máy: SITE_URL=http://localhost:4173 node scripts/check-live-health.mjs
 */
import tls from 'node:tls';

const SITE_URL = (process.env.SITE_URL || 'https://marketing2student.com').replace(/\/+$/, '');
const RETRY_WAIT_MS = Number(process.env.RETRY_WAIT_MS || 60_000); // chờ qua lúc đang triển khai bản mới
const ATTEMPTS = 3;
const MIN_CERT_DAYS = 14;

async function get(pathname, headers = {}) {
  const started = Date.now();
  const res = await fetch(new URL(pathname, SITE_URL), {
    headers: { 'user-agent': 'site-health-check', ...headers },
    signal: AbortSignal.timeout(20_000),
  });
  const body = Buffer.from(await res.arrayBuffer());
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return { res, body, text: () => body.toString('utf8'), ms: Date.now() - started };
}

function expect(condition, message) {
  if (!condition) throw new Error(message);
}

let sitemapSlug;
async function sampleToolSlug() {
  if (!sitemapSlug) {
    const { text } = await get('/sitemap.xml');
    sitemapSlug = text().match(/<loc>[^<]*\/cong-cu\/([a-z0-9-]+)<\/loc>/)?.[1];
    expect(sitemapSlug, 'sitemap.xml không có trang công cụ nào');
  }
  return sitemapSlug;
}

const checks = {
  'Trang chủ và tệp JS chính': async () => {
    const { text, ms } = await get('/');
    const script = text().match(/<script[^>]+src="(\/assets\/[^"]+\.js)"/)?.[1];
    expect(text().includes('id="root"') && script, 'HTML trang chủ không đúng');
    const js = await get(script);
    expect(/javascript/.test(js.res.headers.get('content-type') || ''), `${script} không phải JavaScript`);
    const encoding = js.res.headers.get('content-encoding');
    if (!encoding) console.log('::warning::Máy chủ chưa nén tệp JS (gzip/Brotli). Bật nén trong Plesk để trang tải nhanh hơn.');
    return `${ms} ms, nén JS: ${encoding || 'không'}, cache: ${js.res.headers.get('cache-control') || 'không đặt'}`;
  },
  'Trang danh sách công cụ': async () => {
    const { text, ms } = await get('/cong-cu');
    expect(text().includes('id="root"'), 'HTML không đúng');
    return `${ms} ms`;
  },
  'Dữ liệu từng công cụ': async () => {
    const slug = await sampleToolSlug();
    const { text, ms } = await get(`/data/tool/${slug}.json`);
    expect(JSON.parse(text()).item?.slug === slug, `/data/tool/${slug}.json sai nội dung`);
    return `${slug}, ${ms} ms`;
  },
  'Ảnh chia sẻ': async () => {
    const slug = await sampleToolSlug();
    const { res, body } = await get(`/og/tools/${slug}.png`);
    expect(/^image\//.test(res.headers.get('content-type') || ''), 'Không phải ảnh');
    return `${Math.round(body.length / 1024)} KB`;
  },
  'Chứng chỉ HTTPS': async () => {
    const { protocol, hostname, port } = new URL(SITE_URL);
    if (protocol !== 'https:') return 'bỏ qua (không phải HTTPS)';
    const days = await new Promise((resolve, reject) => {
      const socket = tls.connect({ host: hostname, port: Number(port) || 443, servername: hostname, timeout: 20_000 }, () => {
        const validTo = new Date(socket.getPeerCertificate().valid_to).getTime();
        socket.end();
        resolve(Math.floor((validTo - Date.now()) / 86_400_000));
      });
      socket.on('error', reject);
      socket.on('timeout', () => socket.destroy(new Error('Quá thời gian chờ')));
    });
    expect(days >= MIN_CERT_DAYS, `Còn ${days} ngày là hết hạn`);
    return `còn ${days} ngày`;
  },
};

let pending = Object.keys(checks);
for (let attempt = 1; attempt <= ATTEMPTS && pending.length > 0; attempt++) {
  if (attempt > 1) await new Promise((r) => setTimeout(r, RETRY_WAIT_MS));
  const failed = [];
  for (const name of pending) {
    try {
      console.log(`✓ ${name}: ${await checks[name]()}`);
    } catch (error) {
      failed.push(name);
      const reason = error.cause?.message || error.message;
      console.log(attempt === ATTEMPTS ? `::error::${name}: ${reason}` : `✗ ${name}: ${reason} (lần ${attempt}/${ATTEMPTS})`);
    }
  }
  pending = failed;
}
process.exit(pending.length > 0 ? 1 : 0);
