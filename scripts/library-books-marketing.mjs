#!/usr/bin/env node
/**
 * PIPELINE THƯ VIỆN SÁCH MARKETING — MARKETING2STUDENT.COM
 * Kế thừa kiến trúc MARC21 + Gemini Vision/Editorial từ VNEconomics, chuyên biệt hóa cho 6 chuyên đề Sách Marketing.
 *
 * Cách chạy:
 *   node scripts/library-books-marketing.mjs --stage=ping
 *   node scripts/library-books-marketing.mjs --stage=ingest   --work-dir="<scratch>"
 *   node scripts/library-books-marketing.mjs --stage=images   --work-dir="<scratch>"
 *   node scripts/library-books-marketing.mjs --stage=enrich   --work-dir="<scratch>"
 *   node scripts/library-books-marketing.mjs --stage=apply    --work-dir="<scratch>"
 *   node scripts/library-books-marketing.mjs --stage=all      --work-dir="<scratch>"
 */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const BASE = 'https://phucvu.thuvientphcm.gov.vn';
const UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36';
const DELAY_MS = 650;
const POINTS_COST = 10;

export const BOOK_CATEGORIES = [
  {
    slug: 'marketing-can-ban-chien-luoc',
    name: 'Marketing Căn bản & Chiến lược',
    shortName: 'Chiến lược & Căn bản',
    description: 'Nguyên lý tiếp thị nền tảng, quản trị chiến lược STP, 4Ps/7Ps, định vị và tăng trưởng thị phần.',
  },
  {
    slug: 'digital-performance',
    name: 'Digital & Performance',
    shortName: 'Digital & Performance',
    description: 'Tiếp thị số đa kênh, SEO/SEM, quảng cáo chuyển đổi, tối ưu phễu và đo lường hiệu suất thực chiến.',
  },
  {
    slug: 'content-social-thuong-hieu',
    name: 'Content, Social & Thương hiệu',
    shortName: 'Content & Thương hiệu',
    description: 'Quản trị tài sản thương hiệu, kể chuyện thương hiệu (Storytelling), PR, truyền thông mạng xã hội và sáng tạo.',
  },
  {
    slug: 'hanh-vi-nghien-cuu',
    name: 'Hành vi Khách hàng & Nghiên cứu',
    shortName: 'Hành vi & Nghiên cứu',
    description: 'Tâm lý học tiêu dùng, thấu cảm Insight, thiết kế bảng hỏi, phân tích dữ liệu định lượng và định tính.',
  },
  {
    slug: 'martech-data-ai',
    name: 'MarTech, Data & AI Marketing',
    shortName: 'MarTech & AI',
    description: 'Ứng dụng trí tuệ nhân tạo tạo sinh, tự động hóa tiếp thị, CRM/CDP và phân tích dữ liệu lớn trong Marketing.',
  },
  {
    slug: 'ecommerce-ban-le',
    name: 'E-commerce & Bán lẻ',
    shortName: 'E-commerce & Bán lẻ',
    description: 'Thương mại điện tử, Omnichannel, Social Commerce, Livestream, quản trị kênh phân phối và trải nghiệm mua sắm.',
  },
];

const CATEGORY_MAP = new Map(BOOK_CATEGORIES.map((c) => [c.slug, c.name]));

const arg = (name, def = '') => {
  const hit = process.argv.find((a) => a.startsWith(`--${name}=`));
  return hit ? hit.slice(name.length + 3) : def;
};

const stage = arg('stage', 'all');
const WORK_DIR = path.resolve(arg('work-dir', path.join(ROOT, 'exports', 'marketing-books')));
const BOOKS_JSON = path.join(WORK_DIR, 'marketing-books.json');
const CONCURRENCY = Math.max(1, Number(arg('concurrency', '5')) || 5);
const LIMIT = Number(arg('limit', '0')) || 0;
const TARGET_TOTAL = Number(arg('target', '68')) || 68;

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function mapPool(items, limit, fn) {
  let idx = 0;
  const workers = Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (idx < items.length) {
      const i = idx++;
      await fn(items[i], i);
    }
  });
  await Promise.all(workers);
}

function loadGeminiKey() {
  if (process.env.GEMINI_BOOKS_API_KEY) return process.env.GEMINI_BOOKS_API_KEY.trim();
  const candidates = [
    path.join(ROOT, '.env.local'),
    'C:/Projects/VNEconomics/.env.local',
  ];
  for (const envFile of candidates) {
    if (fs.existsSync(envFile)) {
      const content = fs.readFileSync(envFile, 'utf8');
      const m = content.match(/^GEMINI_BOOKS_API_KEY\s*=\s*(.+)$/m) || content.match(/^VITE_GEMINI_API_KEY\s*=\s*(.+)$/m);
      if (m) return m[1].trim().replace(/^["']|["']$/g, '');
    }
  }
  return '';
}

function decodeHtml(s) {
  return String(s || '')
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'");
}

function slugify(s) {
  return String(s || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 96)
    .replace(/-+$/, '');
}

async function getText(url) {
  let lastErr;
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const r = await fetch(url, {
        headers: { 'User-Agent': UA },
        signal: AbortSignal.timeout(18000),
      });
      if (!r.ok) throw new Error(`HTTP ${r.status} ${url}`);
      return await r.text();
    } catch (e) {
      lastErr = e;
      await sleep(1500 * attempt);
    }
  }
  throw lastErr;
}

async function getBuf(url) {
  let lastErr;
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const r = await fetch(url, {
        headers: { 'User-Agent': UA },
        signal: AbortSignal.timeout(18000),
      });
      if (!r.ok) throw new Error(`HTTP ${r.status} ${url}`);
      return Buffer.from(await r.arrayBuffer());
    } catch (e) {
      lastErr = e;
      await sleep(1500 * attempt);
    }
  }
  throw lastErr;
}

function imgDims(buf) {
  if (!buf || buf.length < 32) return null;
  if (buf[0] === 0x89 && buf[1] === 0x50) {
    return { w: buf.readUInt32BE(16), h: buf.readUInt32BE(20), ext: 'png' };
  }
  if (buf[0] === 0xff && buf[1] === 0xd8) {
    let i = 2;
    while (i + 9 < buf.length) {
      if (buf[i] !== 0xff) {
        i++;
        continue;
      }
      const m = buf[i + 1];
      if (m >= 0xc0 && m <= 0xc3) {
        return { w: buf.readUInt16BE(i + 7), h: buf.readUInt16BE(i + 5), ext: 'jpg' };
      }
      if (i + 3 >= buf.length) break;
      const segLen = buf.readUInt16BE(i + 2);
      if (segLen < 2) break;
      i += 2 + segLen;
    }
    return { w: 400, h: 600, ext: 'jpg' };
  }
  if (buf.slice(0, 4).toString() === 'RIFF' && buf.slice(8, 12).toString() === 'WEBP') {
    return { w: 450, h: 650, ext: 'webp' };
  }
  return null;
}

// ---------------------------------------------------------------- GEMINI CALLER (Interactions + generateContent fallback)
async function callGeminiJson(key, promptParts, schema) {
  const modelsToTry = ['gemini-4-hydrogen', 'gemini-3.8-flash', 'gemini-2.5-flash'];

  // 1. Try modern v1beta/interactions first with gemini-4-hydrogen
  for (const model of modelsToTry.slice(0, 2)) {
    try {
      const body = {
        model,
        input: typeof promptParts === 'string' ? promptParts : promptParts,
      };
      if (schema) {
        body.response_format = { type: 'text', mime_type: 'application/json', schema };
      }
      const r = await fetch('https://generativelanguage.googleapis.com/v1beta/interactions', {
        method: 'POST',
        headers: {
          'x-goog-api-key': key,
          'Content-Type': 'application/json',
          'Api-Revision': '2026-05-20',
        },
        body: JSON.stringify(body),
        signal: AbortSignal.timeout(45000),
      });
      if (r.ok) {
        const data = await r.json();
        if (typeof data.output_text === 'string' && data.output_text.trim()) {
          return JSON.parse(data.output_text);
        }
        const texts = [];
        for (const step of data.steps || []) {
          if (step.type !== 'model_output') continue;
          for (const c of step.content || []) {
            if (c.type === 'text' && c.text) texts.push(c.text);
          }
        }
        if (texts.length > 0) return JSON.parse(texts.join(''));
      } else if (r.status === 429 || r.status === 503) {
        await sleep(5000);
      }
    } catch {
      // Try next fallback
    }
  }

  // 2. Fallback to generateContent (supports gemini-2.5-flash / gemini-2.0-flash)
  const contentsParts =
    typeof promptParts === 'string'
      ? [{ text: promptParts }]
      : promptParts.map((p) =>
          p.type === 'image'
            ? { inlineData: { mimeType: p.mime_type, data: p.data } }
            : { text: p.text },
        );

  for (const fallbackModel of ['gemini-2.5-flash', 'gemini-2.0-flash']) {
    const r = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${fallbackModel}:generateContent?key=${encodeURIComponent(key)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: contentsParts }],
          generationConfig: {
            responseMimeType: 'application/json',
            ...(schema ? { responseSchema: schema } : {}),
          },
        }),
        signal: AbortSignal.timeout(45000),
      },
    );
    if (r.ok) {
      const data = await r.json();
      const txt = data?.candidates?.[0]?.content?.parts?.map((p) => p.text || '').join('') || '';
      if (txt.trim()) return JSON.parse(txt);
    }
  }

  throw new Error('All Gemini endpoints failed');
}

async function ping() {
  const key = loadGeminiKey();
  console.log('Loaded key:', Boolean(key));
  if (!key) return;
  const res = await callGeminiJson(
    key,
    'Trả về JSON {"status":"ok"}',
    { type: 'object', properties: { status: { type: 'string' } }, required: ['status'] },
  );
  console.log('Gemini ping result:', res);
}

// ---------------------------------------------------------------- MARC21 PARSER
function parseMarc(html) {
  const rows = [...html.matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/g)].map((m) =>
    decodeHtml(m[1].replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim(),
  );
  const marc = {};
  for (const row of rows) {
    const m = row.match(/^(\d{3}) (.*)$/);
    if (!m) continue;
    (marc[m[1]] ||= []).push(m[2]);
  }
  const sub = (field, code) => {
    const out = [];
    for (const line of marc[field] || []) {
      for (const part of line.split('$').slice(1)) {
        if (part[0] === code) out.push(part.slice(1).trim());
      }
    }
    return out;
  };
  const clean = (s) => (s || '').replace(/\s*[\/:;,.]+\s*$/, '').trim();
  const title = clean(sub('245', 'a')[0]);
  const subtitle = clean(sub('245', 'b')[0]);
  return {
    isbn: (sub('020', 'a')[0] || '').replace(/[^0-9Xx]/g, ''),
    title,
    subtitle,
    responsibility: clean(sub('245', 'c')[0]),
    author: clean(sub('100', 'a')[0]),
    publisher: clean(sub('260', 'b')[0] || sub('264', 'b')[0]),
    publishPlace: clean(sub('260', 'a')[0] || sub('264', 'a')[0]),
    year: (sub('260', 'c')[0] || sub('264', 'c')[0] || '').replace(/[^0-9]/g, '').slice(0, 4),
    pages: clean(sub('300', 'a')[0] || ''),
    ddc: clean(sub('082', 'a')[0]),
    summary: sub('520', 'a').join(' '),
    contents: sub('505', 'a').join(' '),
    subjects: [...new Set(sub('650', 'a').map(clean))],
    callNumbers: sub('852', 'j'),
  };
}

function isRelevantMarketingBook(marc) {
  const hay = `${marc.title} ${marc.subtitle} ${marc.subjects.join(' ')} ${marc.summary}`.toLowerCase();
  const positive =
    /marketing|tiếp thị|thương hiệu|branding|quảng cáo|content|khách hàng|người tiêu dùng|nghiên cứu thị trường|thương mại điện tử|bán lẻ|bán hàng|truyền thông|mạng xã hội|seo|digital|livestream|kol|influencer|crm|trải nghiệm khách hàng|copywriting|pr |quan hệ công chúng/i;
  const negative =
    /nổ mìn|lộ thiên|chăm sóc sức khỏe|y khoa|khí tượng|lũ sông|hình sự|tố tụng|vật lý hạt nhân|hóa hữu cơ|thú y|trồng trọt|chăn nuôi lợn/i;
  return positive.test(hay) && !negative.test(hay);
}

// ---------------------------------------------------------------- OPEN ACCESS INTERNATIONAL TEXTBOOKS
const OPEN_ACCESS_TEXTBOOKS = [
  {
    slug: 'principles-of-marketing-openstax-2023',
    title: 'Principles of Marketing (Giáo trình Mở Quốc tế OpenStax)',
    subtitle: 'Nền tảng Chiến lược Marketing, Hành vi Khách hàng & Tiếp thị Hiện đại',
    author: 'OpenStax — Đại học Rice (Hoa Kỳ)',
    responsibility: 'OpenStax, Rice University (CC BY 4.0)',
    publisher: 'OpenStax Rice University',
    year: '2023',
    pages: '758 trang (Bản PDF màu chuẩn đại học)',
    isbn: '9781951693886',
    ddc: '658.8',
    callNumbers: ['OPENSTAX-MKT-2023'],
    category_slug: 'marketing-can-ban-chien-luoc',
    points_cost: 0,
    is_open_access: true,
    libraryUrl: 'https://openstax.org/details/books/principles-of-marketing',
    libraryCover: 'https://assets.openstax.org/oscms-prodcms/media/documents/principles_of_marketing_web_card.svg',
    summary:
      'Giáo trình đại học mở chuẩn quốc tế của OpenStax (Đại học Rice) bao quát trọn vẹn 19 chương từ phân tích môi trường marketing, nghiên cứu thị trường, phân khúc STP, hành vi người tiêu dùng, định vị thương hiệu đến quản trị 4Ps và tiếp thị số có đạo đức.',
  },
  {
    slug: 'digital-marketing-va-su-dich-chuyen-sang-ai-marketing',
    title: 'Digital Marketing và sự dịch chuyển sang AI Marketing',
    subtitle: 'Tài liệu học thuật mở dành cho sinh viên & người làm nghề tiếp thị số',
    author: 'ThS. Trần Thanh Tùng',
    responsibility: 'ThS. Trần Thanh Tùng (Giảng viên Marketing NTTU) — Open Access CC BY 4.0',
    publisher: 'Hệ sinh thái VNEconomics & Marketing2Student',
    year: '2026',
    pages: 'Tài liệu chuyên khảo PDF mở',
    isbn: '',
    ddc: '658.872',
    callNumbers: ['M2S-OA-2026'],
    category_slug: 'martech-data-ai',
    points_cost: 0,
    is_open_access: true,
    libraryUrl:
      'https://vneconomics.com/wp-content/uploads/2026/08/TLTK-Digital-Marketing-va-su-dich-chuyen-sang-AI-Marketing-ThS-Tran-Thanh-Tung.pdf',
    libraryCover:
      'https://vneconomics.com/wp-content/uploads/2026/08/digital_marketing_ai_front_cover_vi_1785403597742.jpg',
    summary:
      'Tài liệu chuyên khảo mở do ThS. Trần Thanh Tùng biên soạn, hệ thống hóa lộ trình chuyển dịch từ Digital Marketing truyền thống sang AI-First Marketing, quản trị dữ liệu khách hàng, tự động hóa sáng tạo nội dung và đo lường hiệu suất chiến dịch.',
  },
  {
    slug: 'emarketing-the-essential-guide-to-marketing-in-a-digital-world',
    title: 'eMarketing: Cẩm nang Thiết yếu về Tiếp thị trong Thế giới Số',
    subtitle: 'The Essential Guide to Marketing in a Digital World (Open Access Edition)',
    author: 'Rob Stokes & Red and Yellow Creative School of Business',
    responsibility: 'Rob Stokes (CC BY-NC-SA)',
    publisher: 'Red & Yellow School of Business',
    year: '2022',
    pages: '580 trang (E-book mở)',
    isbn: '9780620565158',
    ddc: '658.872',
    callNumbers: ['OPEN-EMKT-7E'],
    category_slug: 'digital-performance',
    points_cost: 0,
    is_open_access: true,
    libraryUrl: 'https://open.umn.edu/opentextbooks/textbooks/52',
    libraryCover: 'https://vneconomics.com/wp-content/uploads/2021/03/E-Marketing-Cam-nang-cho-nha-tiep-thi-buoc-vao-the-gioi-so.png',
    summary:
      'Giáo trình tiếp thị số mã nguồn mở kinh điển của Rob Stokes, đi sâu vào UX/UI website, Search Marketing (SEO & Google Ads), Social Media, Email Automation, Content Strategy, Video Marketing và phân tích dữ liệu chuyển đổi.',
  },
  {
    slug: 'launch-advertising-and-promotion-in-real-time-open-textbook',
    title: 'Launch! Quảng cáo và Truyền thông Tích hợp Thời gian thực',
    subtitle: 'Advertising and Promotion in Real Time (Open Textbook Library)',
    author: 'Michael Solomon, Lisa Duke Cornell & Amit Nizan',
    responsibility: 'Michael Solomon, Lisa Duke Cornell, Amit Nizan (CC BY-NC-SA)',
    publisher: 'Saylor Foundation / Open Textbook Library',
    year: '2021',
    pages: '462 trang',
    isbn: '9781453329269',
    ddc: '659.1',
    callNumbers: ['OPEN-ADV-LAUNCH'],
    category_slug: 'content-social-thuong-hieu',
    points_cost: 0,
    is_open_access: true,
    libraryUrl: 'https://open.umn.edu/opentextbooks/textbooks/29',
    libraryCover: '',
    summary:
      'Giáo trình mở của giáo sư Michael Solomon về truyền thông marketing tích hợp (IMC), từ xây dựng thông điệp sáng tạo, lập kế hoạch media, PR đến đo lường hiệu quả chiến dịch thông qua một case study xuyên suốt.',
  },
];

// Keyword queries mapped to the 6 Marketing categories
const KEYWORD_BATCHES = [
  { cat: 'hanh-vi-nghien-cuu', keyword: 'hành vi người tiêu dùng', pages: 2 },
  { cat: 'hanh-vi-nghien-cuu', keyword: 'hành vi khách hàng', pages: 2 },
  { cat: 'hanh-vi-nghien-cuu', keyword: 'nghiên cứu marketing', pages: 2 },
  { cat: 'hanh-vi-nghien-cuu', keyword: 'nghiên cứu thị trường', pages: 2 },
  { cat: 'ecommerce-ban-le', keyword: 'thương mại điện tử', pages: 2 },
  { cat: 'ecommerce-ban-le', keyword: 'quản trị bán lẻ', pages: 2 },
  { cat: 'ecommerce-ban-le', keyword: 'bán hàng trực tuyến', pages: 2 },
  { cat: 'martech-data-ai', keyword: 'marketing 5.0', pages: 2 },
  { cat: 'martech-data-ai', keyword: 'quản trị quan hệ khách hàng', pages: 2 },
  { cat: 'content-social-thuong-hieu', keyword: 'content marketing', pages: 2 },
  { cat: 'content-social-thuong-hieu', keyword: 'xây dựng thương hiệu', pages: 2 },
  { cat: 'digital-performance', keyword: 'digital marketing', pages: 2 },
  { cat: 'digital-performance', keyword: 'tiếp thị số', pages: 2 },
  { cat: 'marketing-can-ban-chien-luoc', keyword: 'chiến lược marketing', pages: 2 },
  { cat: 'marketing-can-ban-chien-luoc', keyword: 'quản trị marketing', pages: 1 },
];

async function ingest() {
  fs.mkdirSync(WORK_DIR, { recursive: true });
  const byKey = new Map();
  const seenUrls = new Set();
  const catCounts = new Map(BOOK_CATEGORIES.map((c) => [c.slug, 0]));
  const MAX_PER_CAT = 14;

  const bumpCat = (cat) => catCounts.set(cat, (catCounts.get(cat) || 0) + 1);

  // Reuse already-enriched modern Marketing books if BOOKS_JSON exists
  if (fs.existsSync(BOOKS_JSON)) {
    const prev = JSON.parse(fs.readFileSync(BOOKS_JSON, 'utf8'));
    for (const b of prev) {
      const yr = Number(b.year) || 2020;
      const isOldReprint = yr < 2012 && /^quản trị marketing/i.test(b.title);
      const isOffTopic = /bác sĩ chuyên nghiệp|không biết ăn nói|xuất khẩu gạo/i.test(b.title);
      if (isOldReprint || isOffTopic) continue;
      const effCat = b.enriched?.category_slug || b.category_slug;
      if ((catCounts.get(effCat) || 0) >= MAX_PER_CAT && !b.is_open_access) continue;
      byKey.set(b.slug, b);
      if (b.libraryUrl) seenUrls.add(b.libraryUrl);
      bumpCat(effCat);
    }
    console.log(`Giữ lại ${byKey.size} sách chất lượng cao từ lô trước:`, Object.fromEntries(catCounts));
  }

  // 1. Seed Open-Access textbooks first
  for (const oa of OPEN_ACCESS_TEXTBOOKS) {
    if (!byKey.has(oa.slug)) {
      byKey.set(oa.slug, { ...oa, duplicateIds: [] });
      bumpCat(oa.category_slug);
    }
    if (oa.libraryUrl) seenUrls.add(oa.libraryUrl);
  }

  // 2. Import curated Marketing books from VNEconomics catalog if available locally
  const vneCatalogPath = 'C:/Projects/VNEconomics/src/data/catalog.json';
  if (fs.existsSync(vneCatalogPath)) {
    const vne = JSON.parse(fs.readFileSync(vneCatalogPath, 'utf8'));
    const vneMarketingSlugs = new Map([
      ['quan-tri-marketing-philip-kotler-15th-edition', 'marketing-can-ban-chien-luoc'],
      ['kotler-ban-ve-tiep-thi', 'marketing-can-ban-chien-luoc'],
      ['10-sai-lam-chet-nguoi-trong-tiep-thi-cac-dau-hieu-va-giai-phap', 'marketing-can-ban-chien-luoc'],
      ['phieu-luu-trong-the-gioi-marketing', 'marketing-can-ban-chien-luoc'],
      ['thau-hieu-tiep-thi-tu-a-den-z-80-khai-niem-nha-quan-ly-can-biet', 'marketing-can-ban-chien-luoc'],
      ['marketing-de-canh-tranh-tu-chau-a-vuon-ra-the-gioi-trong-ky-nguyen-tieu-dung-so', 'marketing-can-ban-chien-luoc'],
      ['digital-marketing-the-gioi-ao-tao-dong-tien-that-suc-manh-cua-viec-xay-dung-tuong-tac-tren-cac-nen-tang-so-philip-kotler-marc-oliver-opresnik-svend-hollensen-hanh-phan-dich', 'digital-performance'],
      ['digital-marketing-tu-chien-luoc-den-thuc-thi-nen-tang-thanh-cong-cho-chien-dich-marketing-thoi-dai-so-ha-anh-tuan-va-nh-ng-khac', 'digital-performance'],
      ['digital-marketing-cho-doanh-nghiep-nho-avery-swartz-phi-mai-dich', 'digital-performance'],
      ['tiep-thi-4-0', 'digital-performance'],
      ['branding-4-0', 'content-social-thuong-hieu'],
      ['cuon-marketing-research-cua-alvin-burns-500-trang-ban-mau-dep', 'hanh-vi-nghien-cuu'],
      ['tri-tue-nhan-tao-trong-marketing-katie-king-le-tuong-van-dich', 'martech-data-ai'],
      ['ai-trong-marketing-tri-tue-nhan-tao-da-thay-doi-nganh-quang-cao-dich-vu-va-ban-hang-nhu-the-nao-peter-gentsch-le-dung-dich', 'martech-data-ai'],
      ['chien-luoc-digital-marketing-trong-ky-nguyen-tri-tue-nhan-tao-frederick-vallaeys-vu-thu-hien-dich', 'martech-data-ai'],
      ['marketing-trong-cuoc-cach-mang-cong-nghe-4-0', 'martech-data-ai'],
      ['metaverse-tai-dinh-hinh-khong-gian-marketing-zhao-guang-yi-van-khanh-dich', 'martech-data-ai'],
    ]);

    for (const p of vne.products || []) {
      const mappedCat = vneMarketingSlugs.get(p.slug);
      if (!mappedCat || byKey.has(p.slug)) continue;
      const coverUrl = p.cover_image
        ? p.cover_image.startsWith('http')
          ? p.cover_image
          : `https://vneconomics.com${p.cover_image}`
        : '';
      if (p.external_url) seenUrls.add(p.external_url);
      byKey.set(p.slug, {
        slug: p.slug,
        title: p.title.split(' / ')[0].trim(),
        subtitle: '',
        responsibility: p.title.includes(' / ') ? p.title.split(' / ').slice(1).join(' / ').trim() : '',
        author: '',
        publisher: '',
        year: '',
        pages: '',
        isbn: '',
        ddc: '658.8',
        summary: p.short_description || '',
        contents: '',
        subjects: ['Marketing'],
        callNumbers: [],
        category_slug: mappedCat,
        points_cost: POINTS_COST,
        is_open_access: false,
        libraryUrl: p.external_url || '',
        libraryCover: coverUrl,
        duplicateIds: [],
      });
    }
    console.log(`Đã nạp ${byKey.size} đầu sách nền tảng (Open Access + VNEconomics Marketing).`);
  }

  // 3. Crawl MARC21 records from Thư viện KHTH TP.HCM across the 6 Marketing categories
  const candidateQueue = [];
  const seenItemIds = new Set();

  for (const batchCfg of KEYWORD_BATCHES) {
    for (let page = 1; page <= batchCfg.pages; page++) {
      const searchUrl = `${BASE}/Item/SearchAdvanced?SearchText=${encodeURIComponent(`FULLTEXT:%${batchCfg.keyword}%:`)}&ItemTypeIds=1&pagenumber=${page}`;
      try {
        const html = await getText(searchUrl);
        const found = [...new Set([...html.matchAll(/\/Item\/ItemDetail\/(\d+)/g)].map((m) => m[1]))];
        let added = 0;
        for (const id of found) {
          const itemUrl = `${BASE}/Item/ItemDetail/${id}`;
          if (seenItemIds.has(id) || seenUrls.has(itemUrl)) continue;
          seenItemIds.add(id);
          candidateQueue.push({ id, cat: batchCfg.cat });
          added++;
          if (added >= 8) break; // keep evenly distributed per keyword page
        }
        console.log(`Quét "${batchCfg.keyword}" (trang ${page}): +${added} ứng viên`);
      } catch (e) {
        console.warn(`Lỗi quét "${batchCfg.keyword}": ${e.message}`);
      }
      await sleep(450);
    }
  }

  console.log(`Tổng ứng viên MARC21 cần đọc chi tiết: ${candidateQueue.length}`);

  for (const item of candidateQueue) {
    if (byKey.size >= TARGET_TOTAL) break;
    if ((catCounts.get(item.cat) || 0) >= MAX_PER_CAT) continue;
    const url = `${BASE}/Item/ItemDetail/${item.id}`;
    try {
      const html = await getText(url);
      const marc = parseMarc(html);
      const yr = Number(marc.year) || 2020;
      if (!marc.title || yr < 2012 || !isRelevantMarketingBook(marc)) {
        continue;
      }
      const mainSection = html.split('Thông tin xếp giá')[0];
      const cover = (mainSection.match(/https:\/\/phucvu\.thuvientphcm\.gov\.vn\/Upload\/ImageCover\/[^"'\s]+/) || [''])[0];
      const dedupeKey = marc.isbn || slugify(`${marc.title}-${marc.author || marc.responsibility}`);
      const existingSlugs = new Set([...byKey.values()].map((x) => x.slug));
      let slug = slugify(marc.title + (marc.year ? `-${marc.year}` : ''));
      if (byKey.has(dedupeKey) || existingSlugs.has(slug)) continue;

      byKey.set(dedupeKey, {
        libraryId: item.id,
        libraryUrl: url,
        libraryCover: cover,
        slug,
        ...marc,
        category_slug: item.cat,
        points_cost: POINTS_COST,
        is_open_access: false,
        duplicateIds: [],
      });
      bumpCat(item.cat);
      console.log(`  + [${byKey.size}/${TARGET_TOTAL}] (${item.cat}) ${marc.title}`);
    } catch (e) {
      console.warn(`  ! Bỏ qua ${item.id}: ${e.message}`);
    }
    await sleep(DELAY_MS);
  }

  const books = [...byKey.values()];
  fs.writeFileSync(BOOKS_JSON, JSON.stringify(books, null, 2), 'utf8');
  console.log(`Hoàn tất ingest: ${books.length} đầu sách Marketing -> ${BOOKS_JSON}`);
}

// ---------------------------------------------------------------- IMAGES & COVERS
async function bingImageUrls(q) {
  try {
    const html = await getText(`https://www.bing.com/images/search?q=${encodeURIComponent(q)}&form=HDRSC2`);
    return [...html.matchAll(/murl&quot;:&quot;(https?:\/\/[^&]+?)&quot;/g)]
      .map((m) => m[1])
      .map((u) => u.replace(/\/cache\/\d+x\d+\//, '/'));
  } catch {
    return [];
  }
}

async function images() {
  const books = JSON.parse(fs.readFileSync(BOOKS_JSON, 'utf8'));
  const key = loadGeminiKey();
  const coversWorkDir = path.join(WORK_DIR, 'covers');
  fs.mkdirSync(coversWorkDir, { recursive: true });

  const list = LIMIT > 0 ? books.slice(0, LIMIT) : books;
  await mapPool(list, CONCURRENCY, async (b) => {
    if (b.finalCoverFile && fs.existsSync(path.join(coversWorkDir, b.slug, b.finalCoverFile))) {
      return;
    }
    const bdir = path.join(coversWorkDir, b.slug);
    fs.mkdirSync(bdir, { recursive: true });

    let refBuf = null;
    let refInfo = null;

    if (b.libraryCover && !b.libraryCover.endsWith('.svg')) {
      try {
        refBuf = await getBuf(b.libraryCover);
        refInfo = imgDims(refBuf);
        if (refInfo) {
          const refName = `library-ref.${refInfo.ext}`;
          fs.writeFileSync(path.join(bdir, refName), refBuf);
          // If reference cover is already crisp enough (e.g. from VNEconomics or high-res HCMC upload), use it directly!
          if (refBuf.length >= 28000 && (!refInfo.h || refInfo.h >= 380)) {
            b.finalCoverFile = refName;
            console.log(`  [Cover OK] ${b.slug} (${Math.round(refBuf.length / 1024)}KB)`);
            return;
          }
        }
      } catch {
        // Ignore broken ref cover and search candidates
      }
    }

    // Search high-res cover candidates on Bing
    const queries = [
      `${b.title} ${b.author || b.responsibility || ''} bìa sách`.trim(),
      ...(b.isbn ? [`${b.isbn} sách`] : []),
    ];
    const urls = [];
    for (const q of queries) {
      const found = await bingImageUrls(q);
      for (const u of found) {
        if (!urls.includes(u)) urls.push(u);
      }
    }

    const candidates = [];
    for (const u of urls.slice(0, 10)) {
      try {
        const r = await fetch(u, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(6000) });
        if (!r.ok) continue;
        const buf = Buffer.from(await r.arrayBuffer());
        const info = imgDims(buf);
        if (!info || buf.length < 18000 || (info.h && info.h < 360)) continue;
        if (info.w && info.h && info.w > info.h * 1.08) continue; // Portrait book cover
        const file = `cand-${candidates.length + 1}.${info.ext}`;
        fs.writeFileSync(path.join(bdir, file), buf);
        candidates.push({ file, w: info.w, h: info.h, kb: Math.round(buf.length / 1024) });
        if (candidates.length >= 4) break;
      } catch {
        // Skip broken candidate
      }
    }

    if (key && refBuf && refInfo && candidates.length > 0) {
      try {
        const promptParts = [
          {
            type: 'text',
            text: `Ảnh đầu tiên là bìa gốc của cuốn sách "${b.title}" (${b.author || b.responsibility || ''}). Các ảnh tiếp theo đánh số 1..${candidates.length}. Chọn ảnh có thiết kế bìa TRÙNG KHỚP sách gốc, chụp thẳng mặt trước, một cuốn duy nhất, không watermark lớn, rõ nét nhất. Nếu không có ảnh nào khớp đúng cuốn sách, trả best_index = 0.`,
          },
          {
            type: 'image',
            data: refBuf.toString('base64'),
            mime_type: refInfo.ext === 'png' ? 'image/png' : refInfo.ext === 'webp' ? 'image/webp' : 'image/jpeg',
          },
          ...candidates.flatMap((c, idx) => {
            const cbuf = fs.readFileSync(path.join(bdir, c.file));
            return [
              { type: 'text', text: `Ảnh ${idx + 1}:` },
              {
                type: 'image',
                data: cbuf.toString('base64'),
                mime_type: c.file.endsWith('png') ? 'image/png' : c.file.endsWith('webp') ? 'image/webp' : 'image/jpeg',
              },
            ];
          }),
        ];
        const schema = {
          type: 'object',
          properties: { best_index: { type: 'integer' }, reason: { type: 'string' } },
          required: ['best_index', 'reason'],
        };
        const verdict = await callGeminiJson(key, promptParts, schema);
        if (verdict?.best_index >= 1 && verdict.best_index <= candidates.length) {
          b.finalCoverFile = candidates[verdict.best_index - 1].file;
          console.log(`  [Vision Pick #${verdict.best_index}] ${b.slug}`);
          return;
        }
      } catch {
        // Fallback to library-ref if available
      }
    }

    // Safe fallback: authentic library cover if present, else best portrait candidate for open-access books
    if (refInfo) {
      b.finalCoverFile = `library-ref.${refInfo.ext}`;
      console.log(`  [Ref Cover] ${b.slug}`);
    } else if (candidates.length > 0 && b.is_open_access) {
      b.finalCoverFile = candidates[0].file;
      console.log(`  [OA Cover] ${b.slug}`);
    } else {
      b.finalCoverFile = null;
      console.log(`  [Logo Fallback] ${b.slug}`);
    }
  });

  fs.writeFileSync(BOOKS_JSON, JSON.stringify(books, null, 2), 'utf8');
}

// ---------------------------------------------------------------- EDITORIAL ENRICHMENT
const ENRICH_SCHEMA = {
  type: 'object',
  properties: {
    clean_title: { type: 'string' },
    clean_author: { type: 'string' },
    category_slug: {
      type: 'string',
      enum: BOOK_CATEGORIES.map((c) => c.slug),
    },
    short_description: { type: 'string' },
    review_vi: { type: 'string' },
    key_takeaways: { type: 'array', items: { type: 'string' } },
    audience_vi: { type: 'string' },
    discussion_questions_vi: { type: 'array', items: { type: 'string' } },
  },
  required: [
    'clean_title',
    'clean_author',
    'category_slug',
    'short_description',
    'review_vi',
    'key_takeaways',
    'audience_vi',
    'discussion_questions_vi',
  ],
};

function buildFallbackEnriched(b) {
  const cleanTitle = b.title + (b.subtitle ? `: ${b.subtitle}` : '');
  const cleanAuthor = b.author || b.responsibility || 'Nhiều tác giả';
  const shortDesc =
    (b.summary || '').slice(0, 210).trim() ||
    `Tài liệu chuyên ngành ${CATEGORY_MAP.get(b.category_slug) || 'Marketing'} dành cho sinh viên và người làm tiếp thị thực chiến.`;
  return {
    clean_title: cleanTitle,
    clean_author: cleanAuthor,
    category_slug: CATEGORY_MAP.has(b.category_slug) ? b.category_slug : 'marketing-can-ban-chien-luoc',
    short_description: shortDesc,
    review_vi:
      b.summary && b.summary.length > 80
        ? b.summary
        : `Ấn phẩm "${cleanTitle}" (${cleanAuthor}) cung cấp hệ thống khung lý thuyết và góc nhìn thực tiễn trong lĩnh vực ${CATEGORY_MAP.get(b.category_slug) || 'Marketing'}. Tài liệu giúp người đọc nắm vững các nguyên tắc cốt lõi để phân tích thị trường, thấu hiểu khách hàng và triển khai kế hoạch tiếp thị bài bản.`,
    key_takeaways: [
      'Hệ thống hóa các khái niệm nền tảng và khung phân tích trọng tâm của chủ đề sách.',
      'Kết nối lý thuyết học thuật với quy trình lập kế hoạch và triển khai chiến dịch thực tế.',
      'Gợi mở phương pháp đo lường, đánh giá hiệu quả và tối ưu hóa nguồn lực tiếp thị.',
    ],
    audience_vi:
      'Phù hợp với sinh viên chuyên ngành Marketing, Quản trị kinh doanh, Thương mại điện tử và các marketer đang củng cố nền tảng chuyên môn.',
    discussion_questions_vi: [
      'Khung lý thuyết hoặc nguyên tắc nào trong cuốn sách có thể áp dụng trực tiếp cho doanh nghiệp vừa và nhỏ tại Việt Nam?',
      'Sự thay đổi hành vi người tiêu dùng trên môi trường số tác động thế nào đến các luận điểm chính của tác giả?',
      'Nếu triển khai một dự án thực hành từ cuốn sách này, bạn sẽ chọn chỉ số (KPI) nào để đo lường mức độ thành công?',
    ],
  };
}

async function enrich() {
  const key = loadGeminiKey();
  const books = JSON.parse(fs.readFileSync(BOOKS_JSON, 'utf8'));
  const list = LIMIT > 0 ? books.slice(0, LIMIT) : books;

  await mapPool(list, CONCURRENCY, async (b) => {
    if (b.enriched && !process.argv.includes('--force')) return;
    if (!key) {
      b.enriched = buildFallbackEnriched(b);
      return;
    }

    const record = {
      isbn: b.isbn,
      title: b.title,
      subtitle: b.subtitle,
      author: b.author,
      responsibility: b.responsibility,
      publisher: b.publisher,
      year: b.year,
      pages: b.pages,
      ddc: b.ddc,
      summary: b.summary,
      contents: b.contents,
      subjects: b.subjects,
      suggested_category: b.category_slug,
    };

    const prompt = `Bạn là biên tập viên học thuật của chuyên trang Marketing2Student.com (do ThS. Trần Thanh Tùng sáng lập). Hãy biên tập hồ sơ giới thiệu sách tiếng Việt chuẩn mực từ dữ liệu thư viện bên dưới.
QUY TẮC BẮT BUỘC:
- Chỉ dựa trên thông tin có trong HỒ SƠ SÁCH và kiến thức xác thực về đúng tác phẩm/tác giả này. Tuyệt đối KHÔNG bịa số chương, số liệu thống kê hay giải thưởng không có thật.
- clean_title: Chuẩn hóa tên sách tiếng Việt (hoặc tên gốc nếu sách tiếng Anh) gọn đẹp, bỏ dấu gạch chéo MARC21 thừa ở cuối.
- clean_author: Tên tác giả chính (kèm người dịch nếu có trong hồ sơ), ngắn gọn lịch sự.
- category_slug: Phân loại chính xác vào 1 trong 6 chuyên đề:
  1. "marketing-can-ban-chien-luoc" (Marketing Căn bản & Chiến lược)
  2. "digital-performance" (Digital & Performance)
  3. "content-social-thuong-hieu" (Content, Social & Thương hiệu)
  4. "hanh-vi-nghien-cuu" (Hành vi Khách hàng & Nghiên cứu)
  5. "martech-data-ai" (MarTech, Data & AI Marketing)
  6. "ecommerce-ban-le" (E-commerce & Bán lẻ)
- short_description: 150-220 ký tự, nêu súc tích giá trị cốt lõi của cuốn sách.
- review_vi: 140-190 từ, văn phong biên tập học thuật kết hợp thực chiến, nêu rõ cuốn sách giải quyết bài toán gì trong Marketing.
- key_takeaways: Đúng 3 gạch đầu dòng ngắn gọn về bài học ứng dụng cho sinh viên Marketing & người làm nghề.
- audience_vi: 1-2 câu chỉ rõ nhóm độc giả phù hợp nhất.
- discussion_questions_vi: Đúng 3 câu hỏi thảo luận sâu sắc để sinh viên suy ngẫm hoặc viết cảm nhận vào Tủ sách cá nhân.

HỒ SƠ SÁCH:
${JSON.stringify(record, null, 2)}`;

    try {
      b.enriched = await callGeminiJson(key, prompt, ENRICH_SCHEMA);
      console.log(`  [Enriched] ${b.slug} -> ${b.enriched.category_slug}`);
    } catch (e) {
      console.warn(`  [Fallback Enrich] ${b.slug}: ${e.message}`);
      b.enriched = buildFallbackEnriched(b);
    }
  });

  fs.writeFileSync(BOOKS_JSON, JSON.stringify(books, null, 2), 'utf8');
}

// ---------------------------------------------------------------- APPLY TO PROJECT
function escHtml(s) {
  return String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
}

function buildBookDescriptionHtml(b) {
  const e = b.enriched || buildFallbackEnriched(b);
  const metaRows = [
    ['Tác giả / Biên soạn', e.clean_author || b.responsibility || b.author],
    ['Nhà xuất bản', b.publisher],
    ['Năm xuất bản', b.year],
    ['Mô tả vật lý / Số trang', b.pages],
    ['Mã ISBN', b.isbn],
    ['Phân loại DDC', b.ddc],
    ['Ký hiệu xếp giá Thư viện', (b.callNumbers || []).join(', ')],
  ].filter(([, v]) => Boolean(v && String(v).trim()));

  const metaHtml = metaRows
    .map(([k, v]) => `<li><strong>${escHtml(k)}:</strong> ${escHtml(v)}</li>`)
    .join('\n');

  const sourceLabel = b.is_open_access
    ? 'Liên kết Đọc / Tải Giáo trình Mở (Open Access)'
    : 'Liên kết tra cứu biểu ghi gốc (Thư viện KHTH TP.HCM)';

  const takeaways = Array.isArray(e.key_takeaways) ? e.key_takeaways : [];
  const questions = Array.isArray(e.discussion_questions_vi) ? e.discussion_questions_vi : [];

  return [
    `<h3>${b.is_open_access ? 'Hồ sơ Xuất bản & Giấy phép Học liệu Mở' : 'Hồ sơ Xuất bản & Lưu chiểu Thư viện'}</h3>`,
    `<ul>\n${metaHtml}${
      b.libraryUrl
        ? `\n<li><strong>${sourceLabel}:</strong> <a href="${escHtml(b.libraryUrl)}" target="_blank" rel="noopener noreferrer">${escHtml(b.libraryUrl)}</a></li>`
        : ''
    }\n</ul>`,
    e.review_vi ? `<h3>Điểm sách Học thuật & Giá trị Thực chiến</h3>\n<p>${escHtml(e.review_vi)}</p>` : '',
    takeaways.length
      ? `<h3>3 Trọng tâm Kiến thức Sinh viên Marketing Cần Nắm</h3>\n<ul>\n${takeaways.map((t) => `<li>${escHtml(t)}</li>`).join('\n')}\n</ul>`
      : '',
    e.audience_vi ? `<h3>Độc giả Phù hợp</h3>\n<p>${escHtml(e.audience_vi)}</p>` : '',
    questions.length
      ? `<h3>Câu hỏi Thảo luận & Gợi ý Ghi chú Tủ sách Cá nhân</h3>\n<ul>\n${questions.map((q) => `<li>${escHtml(q)}</li>`).join('\n')}\n</ul>`
      : '',
  ]
    .filter(Boolean)
    .join('\n');
}

function apply() {
  const books = JSON.parse(fs.readFileSync(BOOKS_JSON, 'utf8'));
  const coversDestDir = path.join(ROOT, 'public', 'book-covers');
  const contentDestDir = path.join(ROOT, 'public', 'books-content');
  const catalogDestPath = path.join(ROOT, 'src', 'data', 'booksCatalog.json');

  fs.mkdirSync(coversDestDir, { recursive: true });
  fs.mkdirSync(contentDestDir, { recursive: true });
  fs.mkdirSync(path.dirname(catalogDestPath), { recursive: true });

  const catalogItems = [];
  let nextId = 1001;

  for (const b of books) {
    const e = b.enriched || buildFallbackEnriched(b);
    let coverPublicUrl = null;

    if (b.finalCoverFile) {
      const srcCover = path.join(WORK_DIR, 'covers', b.slug, b.finalCoverFile);
      if (fs.existsSync(srcCover)) {
        const ext = path.extname(b.finalCoverFile).toLowerCase() || '.jpg';
        const destFile = `${b.slug}${ext}`;
        fs.copyFileSync(srcCover, path.join(coversDestDir, destFile));
        coverPublicUrl = `/book-covers/${destFile}`;
      }
    }

    const descHtml = buildBookDescriptionHtml(b);
    // Giữ bản dịch description_html_en / description_html_zh đã có.
    const contentFile = path.join(contentDestDir, `${b.slug}.json`);
    const existing = fs.existsSync(contentFile) ? JSON.parse(fs.readFileSync(contentFile, 'utf8')) : {};
    fs.writeFileSync(
      contentFile,
      JSON.stringify({ ...existing, slug: b.slug, description_html: descHtml }),
      'utf8',
    );

    const catSlug = CATEGORY_MAP.has(e.category_slug) ? e.category_slug : b.category_slug;
    const catName = CATEGORY_MAP.get(catSlug) || 'Marketing Căn bản & Chiến lược';
    const cost = b.is_open_access ? 0 : Number(b.points_cost ?? POINTS_COST);

    catalogItems.push({
      id: nextId++,
      slug: b.slug,
      title: e.clean_title || b.title,
      author: e.clean_author || b.author || b.responsibility || 'Nhiều tác giả',
      publisher: b.publisher || '',
      year: b.year || '',
      pages: b.pages || '',
      isbn: b.isbn || '',
      ddc: b.ddc || '',
      call_numbers: b.callNumbers || [],
      category_slug: catSlug,
      category_name: catName,
      unlock_type: cost > 0 ? 'points' : 'free',
      points_cost: cost,
      cover_image: coverPublicUrl,
      external_url: b.libraryUrl || null,
      is_open_access: Boolean(b.is_open_access),
      short_description: e.short_description || b.summary || b.title,
      status: 'published',
    });
  }

  const payload = {
    generated_at: new Date().toISOString(),
    stats: {
      total_books: catalogItems.length,
      open_access_books: catalogItems.filter((x) => x.points_cost === 0).length,
      categories: BOOK_CATEGORIES.length,
    },
    categories: BOOK_CATEGORIES,
    books: catalogItems,
  };

  fs.writeFileSync(catalogDestPath, JSON.stringify(payload, null, 2), 'utf8');
  console.log(`Đã xuất ${catalogItems.length} đầu sách Marketing ra ${catalogDestPath}`);
}

async function fillMissingCovers() {
  const key = loadGeminiKey();
  if (!key) throw new Error('Thiếu GEMINI_BOOKS_API_KEY.');
  const catalogDestPath = path.join(ROOT, 'src', 'data', 'booksCatalog.json');
  const coversDestDir = path.join(ROOT, 'public', 'book-covers');
  fs.mkdirSync(coversDestDir, { recursive: true });
  fs.mkdirSync(WORK_DIR, { recursive: true });

  const catalog = JSON.parse(fs.readFileSync(catalogDestPath, 'utf8'));
  const missing = catalog.books.filter((b) => !b.cover_image);
  console.log(`Đang tìm & xác thực ảnh bìa cho ${missing.length} sách chưa có bìa bằng Gemini key mới...`);

  await mapPool(missing, CONCURRENCY, async (b) => {
    const bdir = path.join(WORK_DIR, 'missing-covers', b.slug);
    fs.mkdirSync(bdir, { recursive: true });

    const queries = [
      `${b.title} ${b.author} bìa sách`,
      ...(b.isbn ? [`${b.isbn} sách`] : []),
      `"${b.title.split(':')[0].trim()}" sách`,
    ];
    const urls = [];
    for (const q of queries) {
      const found = await bingImageUrls(q);
      for (const u of found) {
        if (!urls.includes(u)) urls.push(u);
      }
    }

    const candidates = [];
    for (const u of urls.slice(0, 12)) {
      try {
        const r = await fetch(u, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(6000) });
        if (!r.ok) continue;
        const buf = Buffer.from(await r.arrayBuffer());
        const info = imgDims(buf);
        if (!info || buf.length < 15000 || (info.h && info.h < 320)) continue;
        if (info.w && info.h && info.w > info.h * 1.1) continue;
        const file = `cand-${candidates.length + 1}.${info.ext}`;
        fs.writeFileSync(path.join(bdir, file), buf);
        candidates.push({ file, ext: info.ext });
        if (candidates.length >= 5) break;
      } catch {
        // Ignore broken candidate
      }
    }

    if (candidates.length > 0) {
      try {
        const promptParts = [
          {
            type: 'text',
            text: `Đánh giá các ảnh ứng viên đánh số 1..${candidates.length} để tìm đúng bìa cuốn sách: "${b.title}" — Tác giả: "${b.author}". Chọn ảnh bìa ĐÚNG TÊN SÁCH NÀY (chữ trên bìa khớp nhan đề sách), rõ nét, chỉ một cuốn sách, ưu tiên ảnh phẳng mặt trước. Nếu KHÔNG có ảnh nào đúng tên cuốn sách này, bắt buộc trả best_index = 0.`,
          },
          ...candidates.flatMap((c, idx) => {
            const cbuf = fs.readFileSync(path.join(bdir, c.file));
            return [
              { type: 'text', text: `Ảnh ${idx + 1}:` },
              {
                type: 'image',
                data: cbuf.toString('base64'),
                mime_type: c.ext === 'png' ? 'image/png' : c.ext === 'webp' ? 'image/webp' : 'image/jpeg',
              },
            ];
          }),
        ];
        const schema = {
          type: 'object',
          properties: { best_index: { type: 'integer' }, reason: { type: 'string' } },
          required: ['best_index', 'reason'],
        };
        const verdict = await callGeminiJson(key, promptParts, schema);
        if (verdict?.best_index >= 1 && verdict.best_index <= candidates.length) {
          const picked = candidates[verdict.best_index - 1];
          const destFile = `${b.slug}.${picked.ext}`;
          fs.copyFileSync(path.join(bdir, picked.file), path.join(coversDestDir, destFile));
          b.cover_image = `/book-covers/${destFile}`;
          console.log(`  + [Vision Matched #${verdict.best_index}] ${b.slug}`);
          return;
        }
      } catch (e) {
        console.warn(`  ! Vision check error ${b.slug}: ${e.message}`);
      }
    }

    // Generate clean academic editorial cover via gemini-nano-banana-2.1 if no authentic web photo matched
    try {
      const genPrompt = `Thiết kế bìa sách học thuật phẳng mặt trước (2D flat book cover, tỉ lệ dọc 2:3, không mockup 3D, không nền ngoài, không bóng đổ) chuẩn nhà xuất bản đại học hiện đại cho cuốn sách Marketing:
Nhan đề chính: "${b.title}"
Tác giả: "${b.author}"
Chuyên đề: "${b.category_name}"
Phong cách tối giản học thuật sang trọng tông xanh navy đậm (#1C244B), xanh hoàng gia (#046BD2) và điểm nhấn vàng đồng, chữ tiếng Việt chuẩn xác rõ nét dễ đọc.`;

      const r = await fetch('https://generativelanguage.googleapis.com/v1beta/interactions', {
        method: 'POST',
        headers: {
          'x-goog-api-key': key,
          'Content-Type': 'application/json',
          'Api-Revision': '2026-05-20',
        },
        body: JSON.stringify({
          model: 'gemini-nano-banana-2.1',
          input: [{ type: 'text', text: genPrompt }],
        }),
        signal: AbortSignal.timeout(45000),
      });
      if (r.ok) {
        const data = await r.json();
        let img = null;
        for (const step of data.steps || []) {
          for (const c of step.content || []) {
            if (c.type === 'image' && c.data) img = c;
          }
        }
        if (img) {
          const buf = Buffer.from(img.data, 'base64');
          const info = imgDims(buf);
          const ext = info?.ext || 'png';
          const destFile = `${b.slug}.${ext}`;
          fs.writeFileSync(path.join(coversDestDir, destFile), buf);
          b.cover_image = `/book-covers/${destFile}`;
          console.log(`  + [AI Cover Generated] ${b.slug}`);
        }
      }
    } catch {
      // Keep clean logo fallback if image model unavailable
    }
  });

  fs.writeFileSync(catalogDestPath, JSON.stringify(catalog, null, 2), 'utf8');
  console.log(
    `Hoàn tất cập nhật bìa! Số sách có ảnh bìa riêng: ${catalog.books.filter((x) => x.cover_image).length}/${catalog.books.length}`,
  );
}

async function runAll() {
  await ingest();
  await images();
  await enrich();
  apply();
}

const stages = { ping, ingest, images, enrich, apply, 'fill-missing-covers': fillMissingCovers, all: runAll };
if (!stages[stage]) {
  console.error(`Giai đoạn không hợp lệ: ${stage}`);
  process.exit(1);
}
Promise.resolve(stages[stage]()).catch((e) => {
  console.error(e);
  process.exit(1);
});
