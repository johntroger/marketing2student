import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { build as esbuild } from 'esbuild';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import sharp from 'sharp';

const BASE_URL = 'https://marketing2student.com';
const DIST_DIR = path.resolve('dist');
const PUBLIC_DIR = path.resolve('public');
const OG_CACHE_DIR = path.resolve('.cache/og');
// Tăng số này khi đổi bố cục ảnh trong buildOgElement hoặc cách nén, để ảnh cũ trong cache không bị dùng lại.
const OG_CACHE_VERSION = 2;
const usedCacheFiles = new Set();

function truncateText(str, maxLen) {
  const clean = String(str || '').replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLen) return clean;
  return `${clean.slice(0, maxLen - 1).trimEnd()}…`;
}

function loadFonts() {
  const fontDir = path.resolve('node_modules/@fontsource/plus-jakarta-sans/files');
  const readFont = (file) => fs.readFileSync(path.join(fontDir, file));

  return [
    {
      name: 'Plus Jakarta Sans',
      data: readFont('plus-jakarta-sans-vietnamese-500-normal.woff'),
      weight: 500,
      style: 'normal',
    },
    {
      name: 'Plus Jakarta Sans',
      data: readFont('plus-jakarta-sans-vietnamese-800-normal.woff'),
      weight: 800,
      style: 'normal',
    },
    {
      name: 'Plus Jakarta Sans Latin',
      data: readFont('plus-jakarta-sans-latin-500-normal.woff'),
      weight: 500,
      style: 'normal',
    },
    {
      name: 'Plus Jakarta Sans Latin',
      data: readFont('plus-jakarta-sans-latin-800-normal.woff'),
      weight: 800,
      style: 'normal',
    },
  ];
}

async function loadPlatformDatasets() {
  const tmpFile = path.join(os.tmpdir(), `m2s-og-data-${Date.now()}.mjs`);
  const virtualEntry = `
    export { articles } from './src/data/articles.ts';
    export { categories } from './src/data/categories.ts';
    export { marketingTools } from './src/data/tools.ts';
    export { aiTools } from './src/data/aiTools.ts';
    export { caseStudies } from './src/data/caseStudies.ts';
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
      fs.readFileSync(path.resolve('src/data/booksCatalog.json'), 'utf8')
    );
    const newsCatalogPath = path.resolve('src/data/marketingNewsCatalog.json');
    const newsRaw = fs.existsSync(newsCatalogPath)
      ? JSON.parse(fs.readFileSync(newsCatalogPath, 'utf8'))
      : { items: [] };

    return {
      articles: mod.articles || [],
      categories: mod.categories || [],
      marketingTools: mod.marketingTools || [],
      aiTools: mod.aiTools || [],
      caseStudies: mod.caseStudies || [],
      books: Array.isArray(booksRaw?.books) ? booksRaw.books : [],
      marketingNews: Array.isArray(newsRaw?.items) ? newsRaw.items : [],
    };
  } finally {
    if (fs.existsSync(tmpFile)) {
      fs.unlinkSync(tmpFile);
    }
  }
}

const THEME_PALETTES = {
  brand: {
    bg: 'linear-gradient(135deg, #0B2545 0%, #144272 52%, #146EBE 100%)',
    badgeBg: 'rgba(255, 255, 255, 0.16)',
    badgeBorder: 'rgba(255, 255, 255, 0.28)',
    badgeText: '#FDE68A',
    accent: '#38BDF8',
  },
  ai: {
    bg: 'linear-gradient(135deg, #0F172A 0%, #1E1B4B 55%, #312E81 100%)',
    badgeBg: 'rgba(167, 139, 250, 0.18)',
    badgeBorder: 'rgba(167, 139, 250, 0.35)',
    badgeText: '#DDD6FE',
    accent: '#A78BFA',
  },
  caseStudy: {
    bg: 'linear-gradient(135deg, #0F2942 0%, #144272 55%, #0D9488 100%)',
    badgeBg: 'rgba(251, 191, 36, 0.18)',
    badgeBorder: 'rgba(251, 191, 36, 0.38)',
    badgeText: '#FDE68A',
    accent: '#FBBF24',
  },
  book: {
    bg: 'linear-gradient(135deg, #1E293B 0%, #0F3460 55%, #146EBE 100%)',
    badgeBg: 'rgba(52, 211, 153, 0.16)',
    badgeBorder: 'rgba(52, 211, 153, 0.35)',
    badgeText: '#A7F3D0',
    accent: '#34D399',
  },
};

function buildOgElement({ badge, title, subtitle, footerTag, theme = 'brand' }) {
  const palette = THEME_PALETTES[theme] || THEME_PALETTES.brand;
  const safeTitle = truncateText(title, 95);
  const safeSub = truncateText(subtitle, 155);
  const titleFontSize = safeTitle.length > 68 ? 42 : safeTitle.length > 44 ? 48 : 54;

  return {
    type: 'div',
    props: {
      style: {
        width: '1200px',
        height: '630px',
        boxSizing: 'border-box',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '48px 56px',
        backgroundImage: palette.bg,
        color: '#FFFFFF',
        fontFamily: 'Plus Jakarta Sans, Plus Jakarta Sans Latin',
      },
      children: [
        // Top header: brand + section badge
        {
          type: 'div',
          props: {
            style: {
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              width: '1088px',
            },
            children: [
              {
                type: 'div',
                props: {
                  style: { display: 'flex', alignItems: 'center', gap: '16px' },
                  children: [
                    {
                      type: 'div',
                      props: {
                        style: {
                          width: '54px',
                          height: '54px',
                          borderRadius: '14px',
                          backgroundColor: '#FFFFFF',
                          color: '#146EBE',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '20px',
                          fontWeight: 800,
                          letterSpacing: '-0.04em',
                        },
                        children: 'M2S',
                      },
                    },
                    {
                      type: 'div',
                      props: {
                        style: { display: 'flex', flexDirection: 'column' },
                        children: [
                          {
                            type: 'div',
                            props: {
                              style: {
                                fontSize: '26px',
                                fontWeight: 800,
                                letterSpacing: '-0.02em',
                                color: '#FFFFFF',
                              },
                              children: 'Marketing2Student',
                            },
                          },
                          {
                            type: 'div',
                            props: {
                              style: {
                                fontSize: '15px',
                                fontWeight: 500,
                                color: 'rgba(255,255,255,0.78)',
                              },
                              children: 'marketing2student.com',
                            },
                          },
                        ],
                      },
                    },
                  ],
                },
              },
              {
                type: 'div',
                props: {
                  style: {
                    display: 'flex',
                    alignItems: 'center',
                    padding: '10px 22px',
                    borderRadius: '9999px',
                    backgroundColor: palette.badgeBg,
                    border: `1.5px solid ${palette.badgeBorder}`,
                    color: palette.badgeText,
                    fontSize: '18px',
                    fontWeight: 800,
                    letterSpacing: '0.02em',
                  },
                  children: truncateText(badge, 42),
                },
              },
            ],
          },
        },

        // Middle: Title + Subtitle
        {
          type: 'div',
          props: {
            style: {
              display: 'flex',
              flexDirection: 'column',
              gap: '18px',
              width: '1088px',
            },
            children: [
              {
                type: 'div',
                props: {
                  style: {
                    width: '1088px',
                    fontSize: `${titleFontSize}px`,
                    fontWeight: 800,
                    lineHeight: 1.18,
                    letterSpacing: '-0.02em',
                    color: '#FFFFFF',
                  },
                  children: safeTitle,
                },
              },
              ...(safeSub
                ? [
                    {
                      type: 'div',
                      props: {
                        style: {
                          width: '1088px',
                          fontSize: '24px',
                          fontWeight: 500,
                          lineHeight: 1.42,
                          color: 'rgba(241, 245, 249, 0.88)',
                        },
                        children: safeSub,
                      },
                    },
                  ]
                : []),
            ],
          },
        },

        // Bottom bar
        {
          type: 'div',
          props: {
            style: {
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              width: '1088px',
              paddingTop: '20px',
              borderTop: '1px solid rgba(255,255,255,0.2)',
              fontSize: '18px',
              fontWeight: 800,
              color: 'rgba(255,255,255,0.9)',
            },
            children: [
              {
                type: 'div',
                props: {
                  style: { display: 'flex', alignItems: 'center', gap: '10px' },
                  children: [
                    {
                      type: 'div',
                      props: {
                        style: {
                          width: '10px',
                          height: '10px',
                          borderRadius: '9999px',
                          backgroundColor: palette.accent,
                        },
                      },
                    },
                    {
                      type: 'span',
                      props: { children: truncateText(footerTag || 'ThS. Trần Thanh Tùng • Marketing Academy', 65) },
                    },
                  ],
                },
              },
              {
                type: 'div',
                props: {
                  style: { color: palette.badgeText, fontSize: '17px', fontWeight: 800 },
                  children: 'Học Marketing Thực Chiến & AI',
                },
              },
            ],
          },
        },
      ],
    },
  };
}

async function renderOgPng(outputPath, cardConfig, fonts) {
  fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  fs.mkdirSync(OG_CACHE_DIR, { recursive: true });
  const cacheKey = crypto
    .createHash('sha256')
    .update(JSON.stringify([OG_CACHE_VERSION, cardConfig]))
    .digest('hex')
    .slice(0, 24);
  const cacheFile = `${cacheKey}.png`;
  const cachedPath = path.join(OG_CACHE_DIR, cacheFile);
  usedCacheFiles.add(cacheFile);
  if (fs.existsSync(cachedPath)) {
    fs.copyFileSync(cachedPath, outputPath);
    return true;
  }
  const svg = await satori(buildOgElement(cardConfig), {
    width: 1200,
    height: 630,
    fonts,
  });
  const resvg = new Resvg(svg, {
    fitTo: { mode: 'width', value: 1200 },
    font: { loadSystemFonts: false },
  });
  // Bảng màu 256 màu: nhẹ hơn khoảng 5 lần mà mắt thường không thấy khác, vẫn giữ đuôi .png nên link cũ không hỏng.
  const pngBuffer = await sharp(resvg.render().asPng())
    .png({ palette: true, colours: 256, dither: 1, effort: 7 })
    .toBuffer();
  fs.writeFileSync(cachedPath, pngBuffer);
  fs.writeFileSync(outputPath, pngBuffer);
  return false;
}

/** Xóa ảnh trong cache không còn trang nào dùng, để cache không phình dần qua mỗi lần build. */
function pruneOgCache() {
  if (!fs.existsSync(OG_CACHE_DIR)) return 0;
  const stale = fs.readdirSync(OG_CACHE_DIR).filter((f) => f.endsWith('.png') && !usedCacheFiles.has(f));
  for (const file of stale) fs.rmSync(path.join(OG_CACHE_DIR, file));
  return stale.length;
}

function hasLocalPublicImage(imageUrl) {
  if (!imageUrl || typeof imageUrl !== 'string') return false;
  if (imageUrl.startsWith(BASE_URL)) {
    const rel = imageUrl.slice(BASE_URL.length).replace(/^\/+/, '');
    return fs.existsSync(path.join(PUBLIC_DIR, rel));
  }
  if (imageUrl.startsWith('/')) {
    return fs.existsSync(path.join(PUBLIC_DIR, imageUrl.replace(/^\/+/, '')));
  }
  return false;
}

function toAbsoluteUrl(imageUrl) {
  if (!imageUrl) return `${BASE_URL}/og-cover.png`;
  if (imageUrl.startsWith('http://') || imageUrl.startsWith('https://')) return imageUrl;
  return `${BASE_URL}/${imageUrl.replace(/^\/+/, '')}`;
}

async function main() {
  const indexHtmlPath = path.join(DIST_DIR, 'index.html');
  if (!fs.existsSync(indexHtmlPath)) {
    throw new Error('dist/index.html not found. Run vite build before generate-og-pages.mjs.');
  }

  const startedAt = Date.now();
  const fonts = loadFonts();
  const data = await loadPlatformDatasets();

  const tasks = [];

  // 1. Static Hub Pages
  const hubPages = [
    {
      route: '/blog',
      ogFile: 'og/pages/blog.png',
      title: 'Thư viện Bài viết Marketing Thực chiến',
      description: 'Tổng hợp kiến thức Digital Marketing, SEO, Content, GA4 và AI Marketing có trích dẫn học thuật & bài tập thực hành.',
      badge: 'BLOG KIẾN THỨC',
      footerTag: `${data.articles.length}+ Bài viết chuyên sâu`,
      theme: 'brand',
    },
    {
      route: '/case-study',
      ogFile: 'og/pages/case-study.png',
      title: 'Thư viện Case Study Marketing Kinh điển',
      description: 'Giải phẫu các chiến dịch kinh điển Việt Nam, Châu Á & Quốc tế từ 1985 đến nay kèm Ghế nóng CMO.',
      badge: 'CASE STUDY LAB',
      footerTag: `${data.caseStudies.length}+ Hồ sơ Case Study kiểm chứng`,
      theme: 'caseStudy',
    },
    {
      route: '/cong-cu',
      ogFile: 'og/pages/cong-cu.png',
      title: 'Sàn Công cụ Martech cho Sinh viên Marketing',
      description: 'Danh bạ 325+ công cụ SEO, Analytics, Social, Email, CRM và Thiết kế dành cho sinh viên & Marketer.',
      badge: 'MARTECH DIRECTORY',
      footerTag: `${data.marketingTools.length}+ Công cụ Marketing`,
      theme: 'brand',
    },
    {
      route: '/ai-tools',
      ogFile: 'og/pages/ai-tools.png',
      title: 'Sàn AI Tools Marketing & Tự động hóa',
      description: 'Khám phá 191+ công cụ AI Marketing chọn lọc theo quy trình Research, Content, Video, Ads và Analytics.',
      badge: 'AI TOOLS HUB',
      footerTag: `${data.aiTools.length}+ Công cụ AI thực chiến`,
      theme: 'ai',
    },
    {
      route: '/thu-vien-sach',
      ogFile: 'og/pages/thu-vien-sach.png',
      title: 'Thư viện Sách Marketing Thực chiến',
      description: '74+ đầu sách Marketing kinh điển & hiện đại mở khóa 0đ bằng VNE Points và đúc NFT Sách Độc bản 1/1.',
      badge: 'THƯ VIỆN SÁCH',
      footerTag: `${data.books.length}+ Đầu sách Marketing & NFT 1/1`,
      theme: 'book',
    },
    {
      route: '/tu-sach-cong-cong',
      ogFile: 'og/pages/tu-sach-cong-cong.png',
      title: 'Tủ sách Công cộng NFT 1/1',
      description: 'Sổ cái minh bạch các đầu sách Marketing phiên bản Độc bản 1-of-1 đã được sinh viên sở hữu trên hệ thống.',
      badge: 'NFT 1/1 REGISTRY',
      footerTag: 'On-Chain Book Registry',
      theme: 'book',
    },
    {
      route: '/luyen-tap',
      ogFile: 'og/pages/luyen-tap.png',
      title: 'Phòng Luyện tập Trắc nghiệm & Case Marketing',
      description: 'Thực hành bài tập tình huống Marketing, kiểm tra kiến thức chuyên môn và tích lũy VNE Points.',
      badge: 'PRACTICE ARENA',
      footerTag: 'Luyện tập & Tích lũy VNE Points',
      theme: 'brand',
    },
    {
      route: '/ai-lab',
      ogFile: 'og/pages/ai-lab.png',
      title: 'AI Marketing Lab & Trợ lý Học tập Cá nhân',
      description: 'Kết nối API Key cá nhân (Gemini / OpenAI) để thực hành phân tích Insight, viết Prompt và kiểm tra bài.',
      badge: 'AI MARKETING LAB',
      footerTag: 'BYOK Personal AI Workspace',
      theme: 'ai',
    },
    {
      route: '/mo-phong-marketing',
      ogFile: 'og/pages/mo-phong-marketing.png',
      title: 'Lab Mô phỏng Ngân sách & Chiến dịch Marketing',
      description: 'Thử nghiệm phân bổ ngân sách đa kênh, dự báo CAC, ROAS và hiệu quả phễu chuyển đổi.',
      badge: 'MARKETING SIMULATOR',
      footerTag: 'Mô phỏng Ngân sách & ROI',
      theme: 'caseStudy',
    },
    {
      route: '/mo-phong-marketing/ngan-sach-da-kenh',
      ogFile: 'og/pages/sim-ngan-sach-da-kenh.png',
      title: 'Lab 1: Phân bổ Ngân sách Đa kênh (ROAS & CAC)',
      description: 'Mô phỏng tối ưu hóa ngân sách Meta, Google Search, TikTok và Retention theo CAC/ROAS mục tiêu.',
      badge: 'SIM LAB 01',
      footerTag: 'Marketing Simulator • Lab Ngân sách',
      theme: 'caseStudy',
    },
    {
      route: '/mo-phong-marketing/dau-thau-tim-kiem-seo',
      ogFile: 'og/pages/sim-dau-thau-seo.png',
      title: 'Lab 2: Đấu thầu Google Search & Content SEO',
      description: 'Thực hành cân bằng CPC bidding, Quality Score và tăng trưởng organic traffic dài hạn.',
      badge: 'SIM LAB 02',
      footerTag: 'Marketing Simulator • Search & SEO',
      theme: 'caseStudy',
    },
    {
      route: '/mo-phong-marketing/san-tmdt-livestream',
      ogFile: 'og/pages/sim-san-tmdt.png',
      title: 'Lab 3: Vận hành Sàn TMĐT & Livestream Commerce',
      description: 'Mô phỏng phễu chuyển đổi Shopee/TikTok Shop, voucher, flash sale và biên lợi nhuận gộp.',
      badge: 'SIM LAB 03',
      footerTag: 'Marketing Simulator • E-Commerce',
      theme: 'caseStudy',
    },
    {
      route: '/mo-phong-marketing/crm-giu-chan-ab-test',
      ogFile: 'og/pages/sim-crm-ab.png',
      title: 'Lab 4: CRM Giữ chân Khách hàng & A/B Testing',
      description: 'Thực nghiệm phân khúc RFM, kịch bản Email/Zalo retention và kiểm định A/B Test.',
      badge: 'SIM LAB 04',
      footerTag: 'Marketing Simulator • CRM & A/B',
      theme: 'caseStudy',
    },
    {
      route: '/mo-phong-marketing/chien-luoc-stp-4p',
      ogFile: 'og/pages/sim-stp-4p.png',
      title: 'Lab 5: Chiến lược STP & Phối thức Marketing 4Ps',
      description: 'Lựa chọn phân khúc mục tiêu, định vị và phối hợp Product–Price–Place–Promotion.',
      badge: 'SIM LAB 05',
      footerTag: 'Marketing Simulator • STP & 4Ps',
      theme: 'caseStudy',
    },
    {
      route: '/mo-phong-marketing/dinh-gia-tam-ly',
      ogFile: 'og/pages/sim-dinh-gia.png',
      title: 'Lab 6: Định giá Tâm lý & Độ co giãn Cầu',
      description: 'Thử nghiệm neo giá (Price Anchoring), combo bundling và bảo vệ biên lợi nhuận.',
      badge: 'SIM LAB 06',
      footerTag: 'Marketing Simulator • Pricing Lab',
      theme: 'caseStudy',
    },
    {
      route: '/web3',
      ogFile: 'og/pages/web3.png',
      title: 'Web3 Hub & Ví VNE Points Testnet',
      description: 'Kết nối ví Testnet 0đ (EVM & Cardano), theo dõi VNE Points và chứng chỉ học thuật.',
      badge: 'WEB3 & VNE POINTS',
      footerTag: '0-Cost Testnet Learning Hub',
      theme: 'ai',
    },
    {
      route: '/gioi-thieu',
      ogFile: 'og/pages/gioi-thieu.png',
      title: 'Giới thiệu ThS. Trần Thanh Tùng & Chuẩn EEAT',
      description: 'Thông tin giảng viên chủ biên, tiêu chuẩn biên tập học thuật và hệ sinh thái VNEconomics.',
      badge: 'CHUẨN EEAT 2026',
      footerTag: 'ThS. Trần Thanh Tùng • NTTU',
      theme: 'brand',
    },
    {
      route: '/tin-tuc-marketing',
      ogFile: 'og/hub/tin-tuc-marketing.png',
      title: 'Tin tức Marketing — Tổng hợp Ngày, Tuần, Tháng, Năm',
      description: 'Hệ thống bản tin tổng hợp thị trường Marketing, Paid Media, Social Commerce và AI MarTech kèm biểu đồ tương tác.',
      badge: 'TIN TỨC MARKETING • 4 CHU KỲ',
      footerTag: 'Dữ liệu chuẩn hóa • Biểu đồ tương tác',
      theme: 'brand',
    },
    {
      route: '/tin-tuc-marketing/theo-ngay',
      ogFile: 'og/hub/tin-tuc-marketing-theo-ngay.png',
      title: 'Tin tức Marketing Theo Ngày — Daily Briefs',
      description: 'Bản tin tổng hợp nhanh diễn biến thị trường Marketing và MarTech hàng ngày kèm KPI nổi bật.',
      badge: 'TIN TỨC MARKETING • THEO NGÀY',
      footerTag: 'Daily Marketing Briefings',
      theme: 'brand',
    },
    {
      route: '/tin-tuc-marketing/theo-tuan',
      ogFile: 'og/hub/tin-tuc-marketing-theo-tuan.png',
      title: 'Tin tức Marketing Theo Tuần — Weekly Digests',
      description: 'Tổng hợp chuyên sâu các xu hướng Paid Media, Social Commerce và Thương hiệu nổi bật hàng tuần.',
      badge: 'TIN TỨC MARKETING • THEO TUẦN',
      footerTag: 'Weekly Marketing Digests',
      theme: 'brand',
    },
    {
      route: '/tin-tuc-marketing/theo-thang',
      ogFile: 'og/hub/tin-tuc-marketing-theo-thang.png',
      title: 'Tin tức Marketing Theo Tháng — Monthly Reports',
      description: 'Báo cáo tổng hợp số liệu và chuyển động ngành Marketing theo từng tháng kèm biểu đồ tương tác.',
      badge: 'TIN TỨC MARKETING • THEO THÁNG',
      footerTag: 'Monthly Marketing Reports',
      theme: 'brand',
    },
    {
      route: '/tin-tuc-marketing/theo-nam',
      ogFile: 'og/hub/tin-tuc-marketing-theo-nam.png',
      title: 'Tin tức Marketing Theo Năm — Annual Yearbooks',
      description: 'Toàn cảnh thị trường Marketing, hành vi tiêu dùng và công nghệ MarTech theo từng năm.',
      badge: 'TIN TỨC MARKETING • THEO NĂM',
      footerTag: 'Annual Marketing Yearbooks',
      theme: 'brand',
    },
    {
      route: '/thi-truong',
      ogFile: 'og/hub/thi-truong.png',
      title: 'Số liệu thị trường marketing Việt Nam',
      description: 'Tìm kiếm và ứng dụng mỗi ngày, bán lẻ theo tháng, thương mại điện tử theo quý, mạng xã hội theo năm.',
      badge: 'THỊ TRƯỜNG MARKETING',
      footerTag: 'Ngày • Tuần • Tháng • Quý • Năm',
      theme: 'brand',
    },
    {
      route: '/thi-truong/xu-huong-tim-kiem',
      ogFile: 'og/hub/thi-truong-xu-huong-tim-kiem.png',
      title: 'Xu hướng tìm kiếm Việt Nam hôm nay và trong tuần',
      description: 'Từ khóa đang tăng trên Google tại Việt Nam theo ngày và tuần, kèm cách dùng để lên ý tưởng nội dung.',
      badge: 'THỊ TRƯỜNG • TÌM KIẾM',
      footerTag: 'Nguồn: Google Trends',
      theme: 'brand',
    },
    {
      route: '/thi-truong/thuong-mai-dien-tu',
      ogFile: 'og/hub/thi-truong-thuong-mai-dien-tu.png',
      title: 'Thương mại điện tử Việt Nam theo quý',
      description: 'Doanh số, ngành hàng, mức giá và cạnh tranh giữa Shopee, TikTok Shop, Lazada, Tiki.',
      badge: 'THỊ TRƯỜNG • THƯƠNG MẠI ĐIỆN TỬ',
      footerTag: 'Nguồn: metric.vn',
      theme: 'brand',
    },
    {
      route: '/thi-truong/mang-xa-hoi',
      ogFile: 'og/hub/thi-truong-mang-xa-hoi.png',
      title: 'Mạng xã hội & ứng dụng tại Việt Nam',
      description: 'Top ứng dụng iPhone mỗi ngày và quy mô người dùng Facebook, Zalo, TikTok, YouTube theo năm.',
      badge: 'THỊ TRƯỜNG • MẠNG XÃ HỘI',
      footerTag: 'Nguồn: App Store, DataReportal',
      theme: 'brand',
    },
    {
      route: '/thi-truong/nguoi-tieu-dung',
      ogFile: 'og/hub/thi-truong-nguoi-tieu-dung.png',
      title: 'Sức mua người tiêu dùng Việt Nam theo tháng',
      description: 'Bán lẻ, ăn uống, du lịch, giá tiêu dùng và khách quốc tế, cập nhật mỗi tháng.',
      badge: 'THỊ TRƯỜNG • NGƯỜI TIÊU DÙNG',
      footerTag: 'Nguồn: Cục Thống kê',
      theme: 'brand',
    },
    {
      route: '/thi-truong/phan-tich',
      ogFile: 'og/hub/thi-truong-phan-tich.png',
      title: 'Công cụ phân tích thị trường miễn phí',
      description: 'Tính TAM, SAM, SOM, hòa vốn, khả năng có lãi và kênh nên chọn. Xuất Word, PDF, Excel về máy.',
      badge: 'THỊ TRƯỜNG • CÔNG CỤ PHÂN TÍCH',
      footerTag: 'Không cần key AI, không cần đăng ký',
      theme: 'brand',
    },
  ];

  for (const page of hubPages) {
    tasks.push({
      route: page.route,
      ogFile: page.ogFile,
      meta: {
        title: page.title,
        description: page.description,
        canonicalUrl: `${BASE_URL}${page.route}`,
        ogImage: `${BASE_URL}/${page.ogFile}`,
        ogType: 'website',
      },
      card: {
        badge: page.badge,
        title: page.title,
        subtitle: page.description,
        footerTag: page.footerTag,
        theme: page.theme,
      },
    });
  }

  // 2. Blog Categories
  for (const cat of data.categories) {
    if (!cat?.slug) continue;
    const ogFile = `og/categories/${cat.slug}.png`;
    tasks.push({
      route: `/category/${cat.slug}`,
      ogFile,
      meta: {
        title: `${cat.name} — Chuyên mục Marketing`,
        description: cat.description || `Tổng hợp bài viết chuyên sâu về ${cat.name} tại Marketing2Student.`,
        canonicalUrl: `${BASE_URL}/category/${cat.slug}`,
        ogImage: `${BASE_URL}/${ogFile}`,
        ogType: 'website',
      },
      card: {
        badge: 'CHUYÊN MỤC BLOG',
        title: cat.name,
        subtitle: cat.description,
        footerTag: 'Thư viện Kiến thức Marketing2Student',
        theme: 'brand',
      },
    });
  }

  // 3. Published Blog Articles (reuse existing local featuredImage if available, otherwise generate OG PNG)
  for (const article of data.articles) {
    if (!article?.slug || article.publicationStatus === 'draft' || article.publicationStatus === 'archived') {
      continue;
    }
    const usesExistingBanner = hasLocalPublicImage(article.featuredImage);
    const ogFile = usesExistingBanner ? null : `og/blog/${article.slug}.png`;
    const ogImage = usesExistingBanner ? toAbsoluteUrl(article.featuredImage) : `${BASE_URL}/${ogFile}`;

    tasks.push({
      route: `/${article.slug}`,
      ogFile,
      meta: {
        title: article.title,
        description: article.excerpt || article.title,
        canonicalUrl: `${BASE_URL}/${article.slug}`,
        ogImage,
        ogType: 'article',
      },
      card: ogFile
        ? {
            badge: article.category || 'BÀI VIẾT MARKETING',
            title: article.title,
            subtitle: article.excerpt,
            footerTag: `${article.readTime || '5 phút đọc'} • ${article.author || 'Marketing2Student'}`,
            theme: 'brand',
          }
        : null,
    });
  }

  // 4. Case Studies
  for (const cs of data.caseStudies) {
    if (!cs?.slug) continue;
    const ogFile = `og/case-study/${cs.slug}.png`;
    const summary = cs.executiveSummary || cs.headlineMetric || cs.title;
    const eraLabel = cs.eraOrYear || 'CLASSIC';
    tasks.push({
      route: `/case-study/${cs.slug}`,
      ogFile,
      meta: {
        title: `${cs.brand}: ${cs.title} — Case Study`,
        description: summary,
        canonicalUrl: `${BASE_URL}/case-study/${cs.slug}`,
        ogImage: `${BASE_URL}/${ogFile}`,
        ogType: 'article',
      },
      card: {
        badge: `CASE STUDY • ${eraLabel}`,
        title: `${cs.brand} — ${cs.title}`,
        subtitle: summary,
        footerTag: `${cs.industry || 'Marketing'} • ${cs.countryOrRegion || 'Ghế nóng CMO'}`,
        theme: 'caseStudy',
      },
    });
  }

  // 5. Martech Tools
  for (const tool of data.marketingTools) {
    if (!tool?.slug) continue;
    const ogFile = `og/tools/${tool.slug}.png`;
    tasks.push({
      route: `/cong-cu/${tool.slug}`,
      ogFile,
      meta: {
        title: `${tool.name} — Đánh giá & Hướng dẫn Công cụ`,
        description: tool.excerpt || tool.tagline || tool.name,
        canonicalUrl: `${BASE_URL}/cong-cu/${tool.slug}`,
        ogImage: `${BASE_URL}/${ogFile}`,
        ogType: 'article',
      },
      card: {
        badge: `MARTECH TOOL • ${tool.category || 'MARKETING'}`,
        title: tool.name,
        subtitle: tool.tagline || tool.excerpt,
        footerTag: `${tool.pricing || 'Freemium'} • Sàn Công cụ Marketing2Student`,
        theme: 'brand',
      },
    });
  }

  // 6. AI Tools
  for (const tool of data.aiTools) {
    if (!tool?.slug) continue;
    const ogFile = `og/ai-tools/${tool.slug}.png`;
    tasks.push({
      route: `/ai-tools/${tool.slug}`,
      ogFile,
      meta: {
        title: `${tool.name} — Công cụ AI Marketing`,
        description: tool.excerpt || tool.tagline || tool.name,
        canonicalUrl: `${BASE_URL}/ai-tools/${tool.slug}`,
        ogImage: `${BASE_URL}/${ogFile}`,
        ogType: 'article',
      },
      card: {
        badge: `AI TOOL • ${tool.category || 'AI MARKETING'}`,
        title: tool.name,
        subtitle: tool.tagline || tool.excerpt,
        footerTag: `${tool.pricing || 'Freemium'} • Sàn AI Tools Marketing2Student`,
        theme: 'ai',
      },
    });
  }

  // 7. Marketing Books
  for (const book of data.books) {
    if (!book?.slug || book.status === 'draft') continue;
    const ogFile = `og/books/${book.slug}.png`;
    tasks.push({
      route: `/sach/${book.slug}`,
      ogFile,
      meta: {
        title: `${book.title} — Sách Marketing`,
        description: book.short_description || `${book.title} (${book.author || 'Marketing2Student'})`,
        canonicalUrl: `${BASE_URL}/sach/${book.slug}`,
        ogImage: `${BASE_URL}/${ogFile}`,
        ogType: 'article',
      },
      card: {
        badge: `SÁCH MARKETING • ${book.category_name || 'THƯ VIỆN'}`,
        title: book.title,
        subtitle: book.short_description,
        footerTag: `${book.author || 'Tác giả'} • ${book.points_cost === 0 ? 'Mở khóa 0đ' : `${book.points_cost} VNE`}`,
        theme: 'book',
      },
    });
  }

  // 8. Marketing News Briefings
  for (const item of data.marketingNews || []) {
    if (!item?.slug) continue;
    const vi = item.vi || {};
    const ogFile = `og/news/${item.slug}.png`;
    tasks.push({
      route: `/tin-tuc-marketing/${item.slug}`,
      ogFile,
      meta: {
        title: vi.seo_title || vi.title || item.slug,
        description: vi.seo_description || vi.excerpt || vi.tldr || vi.title,
        canonicalUrl: `${BASE_URL}/tin-tuc-marketing/${item.slug}`,
        ogImage: `${BASE_URL}/${ogFile}`,
        ogType: 'article',
      },
      card: {
        badge: `TIN TỨC MARKETING • ${(item.cadence || 'daily').toUpperCase()} ${item.period_key || ''}`.trim(),
        title: vi.title || item.slug,
        subtitle: vi.excerpt || vi.tldr || '',
        footerTag: `${item.chart_count || 0} biểu đồ tương tác • Marketing2Student`,
        theme: 'brand',
      },
    });
  }

  let generatedImages = 0;
  let cachedImages = 0;
  let reusedImages = 0;
  const ogRoutes = {};

  const BATCH_SIZE = 12;
  for (let i = 0; i < tasks.length; i += BATCH_SIZE) {
    const batch = tasks.slice(i, i + BATCH_SIZE);
    await Promise.all(
      batch.map(async (task) => {
        if (task.ogFile && task.card) {
          const outImgPath = path.join(DIST_DIR, task.ogFile);
          const hit = await renderOgPng(outImgPath, task.card, fonts);
          if (hit) cachedImages++;
          else generatedImages++;
        } else {
          reusedImages++;
        }

        const cleanRoute = task.route.replace(/^\/+|\/+$/g, '');
        if (cleanRoute) {
          ogRoutes[`/${cleanRoute}`] = {
            title: String(task.meta.title || ''),
            description: truncateText(task.meta.description, 200),
            canonicalUrl: String(task.meta.canonicalUrl || ''),
            ogImage: String(task.meta.ogImage || ''),
            ogType: String(task.meta.ogType || 'website'),
          };
        }
      })
    );
  }

  const sortedRoutes = Object.fromEntries(
    Object.keys(ogRoutes)
      .sort()
      .map((key) => [key, ogRoutes[key]])
  );
  fs.writeFileSync(
    path.join(DIST_DIR, 'og-routes.json'),
    JSON.stringify(sortedRoutes),
    'utf8'
  );

  const prunedImages = pruneOgCache();
  const elapsedSec = ((Date.now() - startedAt) / 1000).toFixed(2);
  console.log(
    `OG metadata & thumbnails complete in ${elapsedSec}s: ${Object.keys(sortedRoutes).length} routes in og-routes.json, ${generatedImages} rendered + ${cachedImages} cached 1200x630 PNGs, ${reusedImages} reused existing blog banners, ${prunedImages} stale cache files removed.`
  );
}

main().catch((err) => {
  console.error('Failed to generate OG pages:', err);
  process.exit(1);
});
