import type {
  Article,
  ArticleFormat,
  ArticleFormatInfo,
  CategoryInfo,
  MarketingTool,
  ToolCategoryInfo,
} from '../types';
import type { BookCategoryInfo, MarketingBook } from '../services/booksCatalogService';
import { getLanguage, type SupportedLanguage } from './i18nService';

export const CATALOG_EN_LOADED_EVENT = 'm2s:catalog-en-loaded';

export interface EnglishArticleEntry {
  title: string;
  excerpt: string;
}

export interface EnglishToolEntry {
  tagline: string;
  excerpt: string;
  pricingDetail?: string;
  studentTip?: string;
  limitations?: string;
}

export interface EnglishBookEntry {
  title?: string;
  short_description: string;
}

export interface EnglishCatalogBundle {
  generatedAt: string;
  articles: Record<string, EnglishArticleEntry>;
  tools: Record<string, EnglishToolEntry>;
  books: Record<string, EnglishBookEntry>;
}

let cachedCatalogEn: EnglishCatalogBundle | null = null;
let loadingCatalogEnPromise: Promise<void> | null = null;

export function ensureEnglishCatalogLoaded(): Promise<void> {
  if (cachedCatalogEn) return Promise.resolve();
  if (!loadingCatalogEnPromise) {
    loadingCatalogEnPromise = import('../data/catalog.en.json')
      .then((mod) => {
        cachedCatalogEn = (mod.default || mod) as unknown as EnglishCatalogBundle;
        if (typeof window !== 'undefined') {
          window.dispatchEvent(new CustomEvent(CATALOG_EN_LOADED_EVENT));
        }
      })
      .catch(() => {
        loadingCatalogEnPromise = null;
      });
  }
  return loadingCatalogEnPromise;
}

const BLOG_CATEGORIES_EN: Record<string, { name: string; shortName: string; description: string }> = {
  'chien-luoc-marketing': {
    name: 'Marketing Foundations & Strategy',
    shortName: 'Marketing Strategy',
    description: 'Objectives, Segmentation–Targeting–Positioning (STP), competitive analysis, planning, and resource allocation.',
  },
  'nghien-cuu-thi-truong': {
    name: 'Market Research & Consumer Insight',
    shortName: 'Research & Insight',
    description: 'Collecting, analyzing, and interpreting empirical data to uncover market demand and actionable customer insights.',
  },
  'san-pham-gia-phan-phoi': {
    name: 'Product, Pricing & Distribution',
    shortName: 'Product & Pricing',
    description: 'Product design, testing, launch playbooks, pricing architecture, and omnichannel distribution.',
  },
  'thuong-hieu-hanh-vi-khach-hang': {
    name: 'Brand Equity & Consumer Behavior',
    shortName: 'Brand & Behavior',
    description: 'Brand positioning, brand equity, consumer psychology, CSR, and reputation management.',
  },
  'seo-content-marketing': {
    name: 'SEO & Content Marketing',
    shortName: 'SEO & Content',
    description: 'Search intent, Topic Clusters, Semantic SEO/GEO, editorial workflows, and content performance.',
  },
  'social-video-marketing': {
    name: 'Social Media & Video Marketing',
    shortName: 'Social & Video',
    description: 'Social platforms, short-form video, livestream commerce, creator partnerships, and community engagement.',
  },
  'quang-cao-b2b-tang-truong': {
    name: 'Paid Media & Growth Marketing',
    shortName: 'Ads & Growth',
    description: 'Paid acquisition, B2B lead generation, conversion funnels, and promotional mechanics.',
  },
  'crm-trai-nghiem-khach-hang': {
    name: 'CRM & Customer Experience',
    shortName: 'CRM & CX',
    description: 'Lifecycle email, customer journey mapping, personalization, loyalty programs, and retention.',
  },
  'do-luong-marketing': {
    name: 'Marketing Analytics & Measurement',
    shortName: 'Analytics & GA4',
    description: 'KPIs, GA4 & UTM tracking, attribution modeling, performance reporting, and A/B experimentation.',
  },
  'ai-marketing': {
    name: 'AI Marketing & Automation',
    shortName: 'AI Marketing',
    description: 'Evaluating, governing, and orchestrating generative AI and workflow automation across marketing teams.',
  },
};

const ARTICLE_FORMATS_EN: Record<string, { name: string; description: string }> = {
  'huong-dan-thuc-hanh': {
    name: 'Practical Guide',
    description: 'Step-by-step execution workflows with clear inputs, expected outputs, and verification checklists.',
  },
  'phan-tich-nghien-cuu': {
    name: 'Research Breakdown',
    description: 'Translates peer-reviewed questions, empirical contexts, core findings, and boundary conditions.',
  },
  'phan-tich-tinh-huong': {
    name: 'Case Study',
    description: 'Examines real-world brand or campaign decisions anchored to documented sources and timelines.',
  },
  'goc-nhin': {
    name: 'Editorial Perspective',
    description: 'Structured analytical frameworks clearly distinguished from empirical evidence.',
  },
  'cap-nhat': {
    name: 'Platform Update',
    description: 'Time-stamped platform, policy, or industry changes backed by official primary announcements.',
  },
  'Hướng dẫn thực hành': {
    name: 'Practical Guide',
    description: 'Step-by-step execution workflows with clear inputs, expected outputs, and verification checklists.',
  },
  'Phân tích nghiên cứu': {
    name: 'Research Breakdown',
    description: 'Translates peer-reviewed questions, empirical contexts, core findings, and boundary conditions.',
  },
  'Phân tích tình huống': {
    name: 'Case Study',
    description: 'Examines real-world brand or campaign decisions anchored to documented sources and timelines.',
  },
  'Góc nhìn': {
    name: 'Editorial Perspective',
    description: 'Structured analytical frameworks clearly distinguished from empirical evidence.',
  },
  'Cập nhật': {
    name: 'Platform Update',
    description: 'Time-stamped platform, policy, or industry changes backed by official primary announcements.',
  },
};

const TOOL_CATEGORIES_EN: Record<string, { name: string; description: string }> = {
  'vietnam-martech': {
    name: 'Vietnam Martech (Make-in-VN)',
    description: '139+ Make-in-Vietnam tools: Social Listening, CDP, CRM, DMS, Omnichannel POS, OOH/Wi-Fi, Web Hosting, VietQR, Affiliate & Local Reports.',
  },
  'seo-keyword-research': {
    name: 'SEO & Keyword Research',
    description: 'Keyword intelligence, SERP tracking, technical site audits, and competitive search analysis.',
  },
  'analytics-tracking': {
    name: 'Web Analytics & Attribution',
    description: 'User behavior tracking, conversion tag management, heatmaps, session replay, and ROI dashboards.',
  },
  'design-video-ai': {
    name: 'Design, 3D Packaging & Video',
    description: 'Visual creative suites (Canva, Figma), 3D packaging mockups (Pacdora), booth POSM (SketchUp), and video editing.',
  },
  'social-ads-research': {
    name: 'Social Media & Ad Intelligence',
    description: 'Multi-channel publishing, trend monitoring, and competitive ad creative libraries.',
  },
  'crm-email-automation': {
    name: 'Email, CRM & Workflow Automation',
    description: 'Lead capture, automated lifecycle nurturing, email deliverability, and no-code integrations.',
  },
  'ecommerce-landing-page': {
    name: 'E-Commerce & Landing Pages',
    description: 'Shopee, TikTok Shop, Shopify, WooCommerce, Webflow operations, and high-converting landing page builders.',
  },
  'market-research-academic': {
    name: 'Market & Academic Research',
    description: 'Statista, Euromonitor, Think with Google, SmartPLS, Zotero, and Google Scholar research tools.',
  },
  'performance-ads-affiliate': {
    name: 'Paid Ads, Local SEO & Affiliate',
    description: 'Meta/Google/TikTok Ads, Google Business Profile (Maps), Shopee/TikTok Affiliate, and mobile attribution (MMP).',
  },
  'pr-event-influencer': {
    name: 'PR, Events & Influencer Marketing',
    description: 'Event management (Luma, Slido, Mentimeter), KOL authenticity auditing (HypeAuditor, Modash), and Digital PR.',
  },
  'b2b-cdp-retention': {
    name: 'B2B Outreach, CDP & Retention',
    description: 'B2B prospecting, Customer Data Platforms (CDP), omnichannel loyalty, and churn prevention.',
  },
  // AI Tool Categories
  'vietnam-ai-tools': {
    name: 'Vietnam AI Tools (Make-in-VN)',
    description: '26+ Vietnamese-built AI platforms: AI Hay, Vbee, FPT.AI, Viettel AI, VNPT AI, GreenNode, Filum AI, PREP AI, eJOY, AIKTP, ELSA Speak.',
  },
  'llm-chatbots': {
    name: 'Foundation LLMs & AI Chatbots',
    description: 'ChatGPT, Claude, Gemini, DeepSeek, Grok, and frontier reasoning assistants for study and marketing execution.',
  },
  'ai-research-academic': {
    name: 'AI for Academic Research & SLR',
    description: '46+ Q1/Q2 research AI tools: citation mapping, PRISMA SLR (Rayyan, ASReview), VOSviewer, qualitative coding, and APA 7 checks.',
  },
  'ai-writing-content': {
    name: 'AI Copywriting, Editing & Translation',
    description: 'Brand-voice copywriting, academic paraphrasing, neural translation, and editorial quality control.',
  },
  'ai-image-design': {
    name: 'AI Image, Product Studio & 3D',
    description: 'Key visual generation, typography-accurate posters, AI product photography, 4K upscaling, and 3D assets.',
  },
  'ai-video-avatar': {
    name: 'AI Video, Avatars & Short Clips',
    description: 'Text/image-to-video generation, lip-synced AI presenters, and automated viral short-clip repurposing.',
  },
  'ai-audio-music': {
    name: 'AI Voice, Music & Meeting Notes',
    description: 'Natural text-to-speech (TTS), royalty-free jingles, studio noise removal, and automated meeting transcription.',
  },
  'ai-slides-productivity': {
    name: 'AI Slide Decks, Diagrams & Productivity',
    description: '60-second pitch decks, text-to-flowchart/mindmap generators, and smart workspace scheduling.',
  },
  'ai-coding-agents': {
    name: 'Vibe Coding, GEO & AI Agents',
    description: 'No-code AI web/app builders, autonomous workflow agents, and Generative Engine Optimization (GEO) trackers.',
  },
};

const BOOK_CATEGORIES_EN: Record<string, { name: string; shortName: string; description: string }> = {
  'marketing-can-ban-chien-luoc': {
    name: 'Core Marketing & Strategy',
    shortName: 'Strategy',
    description: 'Foundational marketing management, STP, positioning, and strategic planning textbooks.',
  },
  'digital-performance': {
    name: 'Digital & Performance Marketing',
    shortName: 'Digital & Ads',
    description: 'Search, paid media, conversion optimization, and digital growth handbooks.',
  },
  'content-social-thuong-hieu': {
    name: 'Brand, Content & Social Media',
    shortName: 'Brand & Content',
    description: 'Storytelling, brand architecture, copywriting, and social community building.',
  },
  'hanh-vi-nghien-cuu': {
    name: 'Consumer Behavior & Research',
    shortName: 'Behavior & Research',
    description: 'Behavioral economics, psychology of persuasion, and quantitative/qualitative research methods.',
  },
  'martech-data-ai': {
    name: 'Martech, Analytics & AI',
    shortName: 'Data & AI',
    description: 'Marketing analytics, data science, experimentation, and AI-driven marketing systems.',
  },
  'ecommerce-ban-le': {
    name: 'E-Commerce & Omnichannel Retail',
    shortName: 'E-Commerce',
    description: 'Marketplace operations, retail merchandising, pricing, and customer lifecycle management.',
  },
};

export function localizePricingLabel(pricing: MarketingTool['pricing'] | string, lang?: SupportedLanguage): string {
  const active = lang || getLanguage();
  if (active !== 'en') return pricing;
  switch (pricing) {
    case 'Miễn phí 100%':
      return '100% Free';
    case 'Mã nguồn mở':
      return 'Open Source';
    case 'Freemium':
      return 'Freemium';
    case 'Dùng thử / Trả phí':
      return 'Trial / Paid';
    default:
      return pricing;
  }
}

export function localizeLevelLabel(level: MarketingTool['level'] | string, lang?: SupportedLanguage): string {
  const active = lang || getLanguage();
  if (active !== 'en') return level;
  switch (level) {
    case 'Cơ bản':
      return 'Beginner';
    case 'Trung bình':
      return 'Intermediate';
    case 'Nâng cao':
      return 'Advanced';
    default:
      return level;
  }
}

export function localizeReadTime(readTime: string, lang?: SupportedLanguage): string {
  const active = lang || getLanguage();
  if (active !== 'en') return readTime;
  const numMatch = readTime.match(/\d+/);
  return numMatch ? `${numMatch[0]} min read` : '4 min read';
}

export function localizeAuthorRole(role: string, lang?: SupportedLanguage): string {
  const active = lang || getLanguage();
  if (active !== 'en') return role;
  if (!role) return 'Marketing2Student Editorial';
  if (role.toLowerCase().includes('giảng viên')) {
    return 'Marketing Lecturer (NTTU) • Founder of VNEconomics';
  }
  if (role.toLowerCase().includes('biên tập')) {
    return 'Academic & Applied Marketing Editorial Team';
  }
  return 'Marketing2Student Editorial';
}

export function localizeArticleFormatLabel(format?: ArticleFormat | string, lang?: SupportedLanguage): string {
  if (!format) return '';
  const active = lang || getLanguage();
  if (active !== 'en') return format;
  return ARTICLE_FORMATS_EN[format]?.name || 'Applied Analysis';
}

export function localizeCategory(cat: CategoryInfo, lang?: SupportedLanguage): CategoryInfo {
  const active = lang || getLanguage();
  if (active !== 'en') return cat;
  const en = BLOG_CATEGORIES_EN[cat.slug];
  if (!en) return cat;
  return {
    ...cat,
    name: en.name,
    shortName: en.shortName,
    description: en.description,
  };
}

export function localizeCategoryName(categorySlug: string, fallbackName: string, lang?: SupportedLanguage): string {
  const active = lang || getLanguage();
  if (active !== 'en') return fallbackName;
  return BLOG_CATEGORIES_EN[categorySlug]?.name || TOOL_CATEGORIES_EN[categorySlug]?.name || fallbackName;
}

export function localizeCategoryShortName(categorySlug: string, fallbackName: string, lang?: SupportedLanguage): string {
  const active = lang || getLanguage();
  if (active !== 'en') return fallbackName;
  return BLOG_CATEGORIES_EN[categorySlug]?.shortName || TOOL_CATEGORIES_EN[categorySlug]?.name || fallbackName;
}

export function localizeArticleFormatInfo(fmt: ArticleFormatInfo, lang?: SupportedLanguage): ArticleFormatInfo {
  const active = lang || getLanguage();
  if (active !== 'en') return fmt;
  const en = ARTICLE_FORMATS_EN[fmt.slug] || ARTICLE_FORMATS_EN[fmt.name];
  if (!en) return fmt;
  return {
    ...fmt,
    name: en.name as ArticleFormat,
    description: en.description,
  };
}

export function localizeToolCategory(tc: ToolCategoryInfo, lang?: SupportedLanguage): ToolCategoryInfo {
  const active = lang || getLanguage();
  if (active !== 'en') return tc;
  const en = TOOL_CATEGORIES_EN[tc.slug];
  if (!en) return tc;
  return {
    ...tc,
    name: en.name,
    description: en.description,
  };
}

export function localizeBookCategory(bc: BookCategoryInfo, lang?: SupportedLanguage): BookCategoryInfo {
  const active = lang || getLanguage();
  if (active !== 'en') return bc;
  const en = BOOK_CATEGORIES_EN[bc.slug];
  if (!en) return bc;
  return {
    ...bc,
    name: en.name,
    shortName: en.shortName,
    description: en.description,
  };
}

export function localizeArticle(article: Article, lang?: SupportedLanguage): Article {
  const active = lang || getLanguage();
  if (active !== 'en') return article;
  if (!cachedCatalogEn) {
    void ensureEnglishCatalogLoaded();
  }
  const enEntry = cachedCatalogEn?.articles?.[article.slug];
  const enCat = BLOG_CATEGORIES_EN[article.categorySlug];
  return {
    ...article,
    title: enEntry?.title || article.title,
    excerpt: enEntry?.excerpt || article.excerpt,
    category: enCat?.name || article.category,
    topic: localizeArticleFormatLabel(article.articleFormat || article.topic, 'en'),
    readTime: localizeReadTime(article.readTime, 'en'),
    author: article.author === 'ThS. Trần Thanh Tùng' ? 'Tung Tran, MBA' : article.author,
    authorRole: localizeAuthorRole(article.authorRole, 'en'),
    coverAlt: enEntry?.title || article.coverAlt || article.title,
  };
}

export function localizeTool(tool: MarketingTool, lang?: SupportedLanguage): MarketingTool {
  const active = lang || getLanguage();
  if (active !== 'en') return tool;
  if (!cachedCatalogEn) {
    void ensureEnglishCatalogLoaded();
  }
  const enEntry = cachedCatalogEn?.tools?.[tool.slug];
  const enCat = TOOL_CATEGORIES_EN[tool.categorySlug];
  const tagline = enEntry?.tagline || tool.tagline;
  const excerpt = enEntry?.excerpt || tool.excerpt;
  const pricingDetail = enEntry?.pricingDetail || tool.pricingDetail;
  const studentTip = enEntry?.studentTip || tool.studentTip;
  const limitations = enEntry?.limitations || tool.limitations;
  const catName = enCat?.name || tool.category;
  const pricingEn = localizePricingLabel(tool.pricing, 'en');
  const levelEn = localizeLevelLabel(tool.level, 'en');

  return {
    ...tool,
    tagline,
    excerpt,
    category: catName,
    pricingDetail,
    studentTip,
    limitations,
    whatIsIt: `${tool.name} is ${tagline.charAt(0).toLowerCase() + tagline.slice(1)}${tagline.endsWith('.') ? '' : '.'} ${excerpt} Categorized under ${catName}, it operates on a ${pricingEn} model (${pricingDetail}) with an ${levelEn.toLowerCase()} learning curve.`,
    bestFor: `Marketing students, academic researchers, and growth practitioners working on ${catName.toLowerCase()} workflows.`,
    vietnameseSupport: tool.categorySlug.startsWith('vietnam-')
      ? 'Full native Vietnamese UI, local documentation, and Vietnam market data support.'
      : 'Global English interface; supports Vietnamese UTF-8 prompts, content, and data inputs.',
    studentPerk: pricingDetail,
    useCases: [
      `Core workflow execution: ${tagline}`,
      `Applied project & coursework integration: ${excerpt}`,
      `Student optimization tip: ${studentTip}`,
    ],
    pros: [
      `Verified under ${catName} with ${pricingEn} access (${pricingDetail}).`,
      `Well-suited for ${levelEn.toLowerCase()}-level student projects, case studies, and real campaigns.`,
      studentTip,
    ],
    quickSteps: [
      `Visit the official website of ${tool.name} (${tool.officialUrl}) and create an account (${pricingEn}).`,
      `Configure your workspace around your primary objective: ${tagline}.`,
      `Apply the student pro-tip: ${studentTip}`,
      `Export metrics or deliverables to validate KPIs in your marketing report or thesis.`,
    ],
    faqs: [
      {
        q: `What is ${tool.name} and how do Marketing students use it?`,
        a: `${tool.name} (${tagline}) helps students and marketers execute ${catName.toLowerCase()} tasks efficiently. ${excerpt}`,
      },
      {
        q: `Is ${tool.name} free? What are the pricing limits?`,
        a: `${tool.name} follows a ${pricingEn} model (${pricingDetail}). Key limitation to note: ${limitations}`,
      },
      {
        q: `What is the best tip for using ${tool.name} in university projects?`,
        a: `${studentTip} Its difficulty is rated "${levelEn}", making it practical for hands-on coursework and portfolios.`,
      },
    ],
  };
}

export function localizeBook(book: MarketingBook, lang?: SupportedLanguage): MarketingBook {
  const active = lang || getLanguage();
  if (active !== 'en') return book;
  if (!cachedCatalogEn) {
    void ensureEnglishCatalogLoaded();
  }
  const enEntry = cachedCatalogEn?.books?.[book.slug];
  const enCat = BOOK_CATEGORIES_EN[book.category_slug];
  return {
    ...book,
    title: enEntry?.title || book.title,
    short_description: enEntry?.short_description || book.short_description,
    category_name: enCat?.name || book.category_name,
  };
}
