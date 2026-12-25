import type {
  ArticleListItem,
  ArticleFormat,
  ArticleFormatInfo,
  CategoryInfo,
  MarketingTool,
  ToolListItem,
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
  author?: string;
  publisher?: string;
  pages?: string;
}

export interface EnglishCatalogBundle {
  generatedAt: string;
  articles: Record<string, EnglishArticleEntry>;
  tools: Record<string, EnglishToolEntry>;
  books: Record<string, EnglishBookEntry>;
}

let cachedCatalogEn: EnglishCatalogBundle | null = null;
let loadingCatalogEnPromise: Promise<void> | null = null;
let cachedBooksZh: Record<string, EnglishBookEntry> | null = null;

const isTranslationReady = (lang: SupportedLanguage) =>
  Boolean(cachedCatalogEn) && (lang !== 'zh' || Boolean(cachedBooksZh));

/** Tải bản dịch EN; ở giao diện tiếng Trung tải thêm bản dịch ZH của Thư viện sách. */
export function ensureEnglishCatalogLoaded(): Promise<void> {
  if (isTranslationReady(getLanguage())) return Promise.resolve();
  if (!loadingCatalogEnPromise) {
    const loadBooksZh =
      getLanguage() === 'zh' && !cachedBooksZh
        ? import('../data/booksCatalog.zh.json')
            .then((mod) => {
              cachedBooksZh = (mod.default || mod) as Record<string, EnglishBookEntry>;
            })
            .catch(() => undefined) // Lỗi thì sách hiển thị bản tiếng Anh.
        : Promise.resolve();
    loadingCatalogEnPromise = Promise.all([import('../data/catalog.en.json'), loadBooksZh])
      .then(([mod]) => {
        cachedCatalogEn = (mod.default || mod) as unknown as EnglishCatalogBundle;
        loadingCatalogEnPromise = null;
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

let catalogEnTried = false;

/**
 * Dùng trong Suspense: trang EN/ZH chờ bản dịch trước khi vẽ, nếu không các useMemo theo `lang`
 * giữ mãi tên tiếng Việt. Tải lỗi thì vẫn cho vẽ bằng tiếng Việt.
 */
export function suspendUntilEnglishCatalog(lang: SupportedLanguage): void {
  if (lang === 'vi' || isTranslationReady(lang) || catalogEnTried) return;
  throw ensureEnglishCatalogLoaded().then(() => {
    catalogEnTried = true;
  });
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
    description: '185+ Make-in-Vietnam tools: Social Listening, CDP, CRM, DMS, Omnichannel POS, OOH/Wi-Fi, Web Hosting, VietQR, Affiliate & Local Reports.',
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
    description: '46+ Vietnamese-built AI platforms: AI Hay, Vbee, FPT.AI, Viettel AI, VNPT AI, VinAI, GreenNode, Filum AI, Base.vn, MISA, Pancake, TopCV, ELSA Speak.',
  },
  'llm-chatbots': {
    name: 'Foundation LLMs & AI Chatbots',
    description: 'ChatGPT, Claude, Gemini, DeepSeek, Grok, and frontier reasoning assistants for study and marketing execution.',
  },
  'ai-research-academic': {
    name: 'AI for Academic Research & SLR',
    description: '105+ Q1/Q2 research & study AI tools: citation graphs, PRISMA SLR, Deep Research, VOSviewer, qualitative coding, STEM tutors, and APA 7 checks.',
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
  'ai-marketing-sales': {
    name: 'AI Marketing, SEO, Ads & Sales',
    description: 'AI content optimization, ad creative generation, social scheduling, B2B outbound prospecting, and revenue intelligence.',
  },
  'ai-automation-workflow': {
    name: 'AI Automation & Workflows',
    description: 'No-code automation platforms, multi-agent orchestration frameworks, intelligent RPA, and browser automation agents.',
  },
  'ai-data-bi': {
    name: 'AI Data, BI & Analytics',
    description: 'Natural-language spreadsheets, Text-to-SQL copilots, BI assistants, predictive ML, and product analytics AI.',
  },
  'ai-ecommerce-retail': {
    name: 'AI E-Commerce & Retail',
    description: 'AI product page optimization, personalized recommendations, dynamic pricing, inventory forecasting, and retail merchandising.',
  },
  'ai-customer-support': {
    name: 'AI Support, CRM & Communication',
    description: 'Automated customer support agents, contact-center copilots, sentiment analysis, and intelligent CRM workflows.',
  },
  'ai-dev-mlops': {
    name: 'AI Coding, MLOps & Infrastructure',
    description: 'AI coding tools, LLM evaluation, vector databases, observability, and scalable model deployment infrastructure.',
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

const BLOG_CATEGORIES_ZH: Record<string, { name: string; shortName: string; description: string }> = {
  'chien-luoc-marketing': {
    name: '市场营销基础与战略',
    shortName: '营销战略',
    description: '目标设定、STP 定位、竞争分析、营销规划与资源配置。',
  },
  'nghien-cuu-thi-truong': {
    name: '市场研究与消费者洞察',
    shortName: '市场洞察',
    description: '收集、分析并解读实证数据，发掘市场需求与可落地的客户洞察。',
  },
  'san-pham-gia-phan-phoi': {
    name: '产品、定价与分销渠道',
    shortName: '产品与定价',
    description: '产品设计、测试验证、发布方案、定价策略及全渠道分销。',
  },
  'thuong-hieu-hanh-vi-khach-hang': {
    name: '品牌资产与消费者行为',
    shortName: '品牌与行为',
    description: '品牌定位、品牌资产、消费心理学、CSR 与声誉管理。',
  },
  'seo-content-marketing': {
    name: 'SEO 与内容营销',
    shortName: 'SEO 与内容',
    description: '搜索意图、主题集群、语义 SEO/GEO、内容编辑流程与效果评估。',
  },
  'social-video-marketing': {
    name: '社交媒体与视频营销',
    shortName: '社媒与视频',
    description: '社交平台、短视频、直播电商、创作者合作与社群运营。',
  },
  'quang-cao-b2b-tang-truong': {
    name: '付费广告与增长营销',
    shortName: '广告与增长',
    description: '付费获客、B2B 线索生成、转化漏斗与促销机制。',
  },
  'crm-trai-nghiem-khach-hang': {
    name: 'CRM 与客户体验',
    shortName: 'CRM 与体验',
    description: '生命周期邮件、客户旅程映射、个性化、忠诚度计划与留存。',
  },
  'do-luong-marketing': {
    name: '营销分析与效果衡量',
    shortName: '分析与 GA4',
    description: 'KPI、GA4 与 UTM 追踪、归因模型、绩效报告与 A/B 测试。',
  },
  'ai-marketing': {
    name: 'AI 营销与自动化',
    shortName: 'AI 营销',
    description: '评估、治理并在营销团队中编排生成式 AI 与自动化工作流。',
  },
};

const ARTICLE_FORMATS_ZH: Record<string, { name: string; description: string }> = {
  'huong-dan-thuc-hanh': {
    name: '实战指南',
    description: '分步执行流程，附带清晰输入、预期产出与核查清单。',
  },
  'phan-tich-nghien-cuu': {
    name: '研究解析',
    description: '拆解同行评审研究问题、实证背景、核心发现与适用边界。',
  },
  'phan-tich-tinh-huong': {
    name: '案例分析',
    description: '基于可靠来源与时间线剖析真实品牌或营销战役决策。',
  },
  'goc-nhin': {
    name: '编辑视角',
    description: '结构化分析框架，与实证证据清晰区分。',
  },
  'cap-nhat': {
    name: '平台更新',
    description: '基于官方公告、带时间戳的平台、政策或行业变化。',
  },
  'Hướng dẫn thực hành': {
    name: '实战指南',
    description: '分步执行流程，附带清晰输入、预期产出与核查清单。',
  },
  'Phân tích nghiên cứu': {
    name: '研究解析',
    description: '拆解同行评审研究问题、实证背景、核心发现与适用边界。',
  },
  'Phân tích tình huống': {
    name: '案例分析',
    description: '基于可靠来源与时间线剖析真实品牌或营销战役决策。',
  },
  'Góc nhìn': {
    name: '编辑视角',
    description: '结构化分析框架，与实证证据清晰区分。',
  },
  'Cập nhật': {
    name: '平台更新',
    description: '基于官方公告、带时间戳的平台、政策或行业变化。',
  },
};

const TOOL_CATEGORIES_ZH: Record<string, { name: string; description: string }> = {
  'vietnam-martech': {
    name: '越南本土营销技术',
    description: '185+ 款越南本土营销工具：社媒聆听、CDP、CRM、DMS、POS、户外广告、支付与本地报告。',
  },
  'seo-keyword-research': {
    name: 'SEO 与关键词研究',
    description: '关键词情报、SERP 追踪、技术审计与竞品搜索分析。',
  },
  'analytics-tracking': {
    name: '网站分析与归因',
    description: '用户行为追踪、转化代码管理、热图与 ROI 看板。',
  },
  'design-video-ai': {
    name: '设计、3D 包装与视频',
    description: '视觉创意套件（Canva、Figma）、3D 包装样机与视频剪辑。',
  },
  'social-ads-research': {
    name: '社交媒体与广告情报',
    description: '多渠道发布、趋势监控与竞品广告创意库。',
  },
  'crm-email-automation': {
    name: '邮件、CRM 与自动化',
    description: '线索获取、自动化培育、邮件送达率与无代码集成。',
  },
  'ecommerce-landing-page': {
    name: '电商与落地页',
    description: 'Shopee、TikTok Shop、Shopify、WooCommerce 与高转化落地页工具。',
  },
  'market-research-academic': {
    name: '市场与学术研究',
    description: 'Statista、Euromonitor、Think with Google、SmartPLS、Zotero 等研究工具。',
  },
  'performance-ads-affiliate': {
    name: '付费广告、本地 SEO 与联盟营销',
    description: 'Meta/Google/TikTok Ads、Google Business Profile、联盟营销与归因工具。',
  },
  'pr-event-influencer': {
    name: 'PR、活动与网红营销',
    description: '活动管理、KOL 真实性审计（HypeAuditor、Modash）与数字 PR。',
  },
  'b2b-cdp-retention': {
    name: 'B2B 拓展、CDP 与留存',
    description: 'B2B 获客、客户数据平台 (CDP)、全渠道会员与流失预防。',
  },
  'vietnam-ai-tools': {
    name: '越南本土 AI 工具',
    description: '收录 46+ 款越南本土 AI 平台：AI Hay、Vbee、FPT.AI、Viettel AI、VNPT AI、VinAI、Base.vn、MISA、Pancake、TopCV 等。',
  },
  'llm-chatbots': {
    name: '基础大模型与 AI 聊天助手',
    description: 'ChatGPT、Claude、Gemini、DeepSeek、Grok 等前沿推理与写作助手。',
  },
  'ai-research-academic': {
    name: '学术研究与文献综述 AI',
    description: '收录 105+ 款科研与学习 AI 工具：引文图谱、PRISMA 系统综述、深度研究、VOSviewer、质性编码与 APA 7 核查。',
  },
  'ai-writing-content': {
    name: 'AI 文案、编辑与翻译',
    description: '品牌语气文案、学术改写、神经翻译与编辑质控。',
  },
  'ai-image-design': {
    name: 'AI 图像、产品摄影与 3D',
    description: '主视觉生成、海报排版、AI 产品图、4K 放大与 3D 资产。',
  },
  'ai-video-avatar': {
    name: 'AI 视频、数字人与短视频',
    description: '文/图生视频、口型同步数字人主播与爆款短视频剪辑。',
  },
  'ai-audio-music': {
    name: 'AI 语音、音乐与会议纪要',
    description: '自然语音合成 (TTS)、免版税配乐、降噪与自动会议转写。',
  },
  'ai-slides-productivity': {
    name: 'AI 演示文稿、图表与效率工具',
    description: '60 秒生成路演演示文稿、文本转流程图/思维导图与智能日程工具。',
  },
  'ai-coding-agents': {
    name: 'AI 编程、GEO 与智能体',
    description: '无代码 AI 建站/应用工具、自主工作流智能体与 GEO 追踪工具。',
  },
  'ai-marketing-sales': {
    name: 'AI 营销、SEO、广告与销售',
    description: 'AI 内容与 SEO/GEO 优化、广告创意生成、社媒自动化、B2B 拓客与销售赋能平台。',
  },
  'ai-automation-workflow': {
    name: 'AI 自动化与工作流',
    description: '无代码应用集成、多智能体编排框架、智能 RPA 与浏览器自动化工具。',
  },
  'ai-data-bi': {
    name: 'AI 数据、BI 与分析',
    description: '自然语言表格分析、Text-to-SQL 助手、BI Copilot、预测性机器学习与产品分析工具。',
  },
  'ai-ecommerce-retail': {
    name: 'AI 电商与零售',
    description: '商品页优化、个性化推荐、动态定价、库存预测与全渠道零售内容生成。',
  },
  'ai-customer-support': {
    name: 'AI 客服、CRM 与沟通',
    description: '自动化客服机器人、呼叫中心助手、情感分析与智能 CRM 工作流。',
  },
  'ai-dev-mlops': {
    name: 'AI 开发、MLOps 与基础设施',
    description: 'AI 编程助手、大模型评测、向量数据库、LLMOps 可观测性与规模化部署设施。',
  },
};

const BOOK_CATEGORIES_ZH: Record<string, { name: string; shortName: string; description: string }> = {
  'marketing-can-ban-chien-luoc': {
    name: '市场营销核心与战略',
    shortName: '战略',
    description: '基础营销管理、STP、定位与战略规划教材。',
  },
  'digital-performance': {
    name: '数字营销与效果广告',
    shortName: '数字与广告',
    description: '搜索、付费媒体、转化优化与数字增长手册。',
  },
  'content-social-thuong-hieu': {
    name: '品牌、内容与社交媒体',
    shortName: '品牌与内容',
    description: '品牌叙事、品牌架构、文案写作与社群建设。',
  },
  'hanh-vi-nghien-cuu': {
    name: '消费者行为与市场研究',
    shortName: '行为与研究',
    description: '行为经济学、说服心理学及定量/定性研究方法。',
  },
  'martech-data-ai': {
    name: 'Martech、数据分析与 AI',
    shortName: '数据与 AI',
    description: '营销分析、数据科学、实验设计与 AI 驱动的营销系统。',
  },
  'ecommerce-ban-le': {
    name: '电子商务与全渠道零售',
    shortName: '电商零售',
    description: '平台运营、零售陈列、定价策略与客户生命周期管理。',
  },
};

export function localizePricingLabel(pricing: MarketingTool['pricing'] | string, lang?: SupportedLanguage): string {
  const active = lang || getLanguage();
  if (active === 'vi') return pricing;
  if (active === 'zh') {
    switch (pricing) {
      case 'Miễn phí 100%':
        return '100% 免费';
      case 'Mã nguồn mở':
        return '开源';
      case 'Freemium':
        return '免费增值';
      case 'Dùng thử / Trả phí':
        return '试用 / 付费';
      default:
        return pricing;
    }
  }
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
  if (active === 'vi') return level;
  if (active === 'zh') {
    switch (level) {
      case 'Cơ bản':
        return '入门';
      case 'Trung bình':
        return '中级';
      case 'Nâng cao':
        return '高级';
      default:
        return level;
    }
  }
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
  if (active === 'vi') return readTime;
  const numMatch = readTime.match(/\d+/);
  if (active === 'zh') {
    return numMatch ? `${numMatch[0]} 分钟阅读` : '4 分钟阅读';
  }
  return numMatch ? `${numMatch[0]} min read` : '4 min read';
}

export function localizeAuthorRole(role: string, lang?: SupportedLanguage): string {
  const active = lang || getLanguage();
  if (active === 'vi') return role;
  if (active === 'zh') {
    if (!role) return 'Marketing2Student 编辑部';
    if (role.toLowerCase().includes('giảng viên')) {
      return '市场营销讲师 (NTTU) • VNEconomics 创始人';
    }
    if (role.toLowerCase().includes('biên tập')) {
      return '学术与应用营销编辑团队';
    }
    return 'Marketing2Student 编辑部';
  }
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
  if (active === 'vi') return format;
  if (active === 'zh') return ARTICLE_FORMATS_ZH[format]?.name || ARTICLE_FORMATS_EN[format]?.name || '应用分析';
  return ARTICLE_FORMATS_EN[format]?.name || 'Applied Analysis';
}

export function localizeCategory(cat: CategoryInfo, lang?: SupportedLanguage): CategoryInfo {
  const active = lang || getLanguage();
  if (active === 'vi') return cat;
  const loc = active === 'zh' ? BLOG_CATEGORIES_ZH[cat.slug] || BLOG_CATEGORIES_EN[cat.slug] : BLOG_CATEGORIES_EN[cat.slug];
  if (!loc) return cat;
  return {
    ...cat,
    name: loc.name,
    shortName: loc.shortName,
    description: loc.description,
  };
}

export function localizeCategoryName(categorySlug: string, fallbackName: string, lang?: SupportedLanguage): string {
  const active = lang || getLanguage();
  if (active === 'vi') return fallbackName;
  if (active === 'zh') {
    return (
      BLOG_CATEGORIES_ZH[categorySlug]?.name ||
      TOOL_CATEGORIES_ZH[categorySlug]?.name ||
      BLOG_CATEGORIES_EN[categorySlug]?.name ||
      TOOL_CATEGORIES_EN[categorySlug]?.name ||
      fallbackName
    );
  }
  return BLOG_CATEGORIES_EN[categorySlug]?.name || TOOL_CATEGORIES_EN[categorySlug]?.name || fallbackName;
}

export function localizeCategoryShortName(categorySlug: string, fallbackName: string, lang?: SupportedLanguage): string {
  const active = lang || getLanguage();
  if (active === 'vi') return fallbackName;
  if (active === 'zh') {
    return (
      BLOG_CATEGORIES_ZH[categorySlug]?.shortName ||
      TOOL_CATEGORIES_ZH[categorySlug]?.name ||
      BLOG_CATEGORIES_EN[categorySlug]?.shortName ||
      TOOL_CATEGORIES_EN[categorySlug]?.name ||
      fallbackName
    );
  }
  return BLOG_CATEGORIES_EN[categorySlug]?.shortName || TOOL_CATEGORIES_EN[categorySlug]?.name || fallbackName;
}

export function localizeArticleFormatInfo(fmt: ArticleFormatInfo, lang?: SupportedLanguage): ArticleFormatInfo {
  const active = lang || getLanguage();
  if (active === 'vi') return fmt;
  const loc =
    active === 'zh'
      ? ARTICLE_FORMATS_ZH[fmt.slug] || ARTICLE_FORMATS_ZH[fmt.name] || ARTICLE_FORMATS_EN[fmt.slug] || ARTICLE_FORMATS_EN[fmt.name]
      : ARTICLE_FORMATS_EN[fmt.slug] || ARTICLE_FORMATS_EN[fmt.name];
  if (!loc) return fmt;
  return {
    ...fmt,
    name: loc.name as ArticleFormat,
    description: loc.description,
  };
}

export function localizeToolCategory(tc: ToolCategoryInfo, lang?: SupportedLanguage): ToolCategoryInfo {
  const active = lang || getLanguage();
  if (active === 'vi') return tc;
  const loc = active === 'zh' ? TOOL_CATEGORIES_ZH[tc.slug] || TOOL_CATEGORIES_EN[tc.slug] : TOOL_CATEGORIES_EN[tc.slug];
  if (!loc) return tc;
  return {
    ...tc,
    name: loc.name,
    description: loc.description,
  };
}

export function localizeBookCategory(bc: BookCategoryInfo, lang?: SupportedLanguage): BookCategoryInfo {
  const active = lang || getLanguage();
  if (active === 'vi') return bc;
  const loc = active === 'zh' ? BOOK_CATEGORIES_ZH[bc.slug] || BOOK_CATEGORIES_EN[bc.slug] : BOOK_CATEGORIES_EN[bc.slug];
  if (!loc) return bc;
  return {
    ...bc,
    name: loc.name,
    shortName: loc.shortName,
    description: loc.description,
  };
}

export function localizeArticle(article: ArticleListItem, lang?: SupportedLanguage): ArticleListItem {
  const active = lang || getLanguage();
  if (active === 'vi') return article;
  if (!cachedCatalogEn) {
    void ensureEnglishCatalogLoaded();
  }
  const enEntry = cachedCatalogEn?.articles?.[article.slug];
  const locCat = active === 'zh' ? BLOG_CATEGORIES_ZH[article.categorySlug] || BLOG_CATEGORIES_EN[article.categorySlug] : BLOG_CATEGORIES_EN[article.categorySlug];
  return {
    ...article,
    title: enEntry?.title || article.title,
    excerpt: enEntry?.excerpt || article.excerpt,
    category: locCat?.name || article.category,
    topic: localizeArticleFormatLabel(article.articleFormat || article.topic, active),
    readTime: localizeReadTime(article.readTime, active),
    author: article.author === 'ThS. Trần Thanh Tùng' ? 'Tung Tran, MBA' : article.author,
    authorRole: localizeAuthorRole(article.authorRole, active),
    coverAlt: enEntry?.title || article.coverAlt || article.title,
  };
}

/** Bản dịch các trường hiện trên thẻ và danh sách công cụ. */
export function localizeToolListItem<T extends ToolListItem>(tool: T, lang?: SupportedLanguage): T {
  const active = lang || getLanguage();
  if (active === 'vi') return tool;
  if (!cachedCatalogEn) {
    void ensureEnglishCatalogLoaded();
  }
  const enEntry = cachedCatalogEn?.tools?.[tool.slug];
  const locCat = active === 'zh' ? TOOL_CATEGORIES_ZH[tool.categorySlug] || TOOL_CATEGORIES_EN[tool.categorySlug] : TOOL_CATEGORIES_EN[tool.categorySlug];
  return {
    ...tool,
    tagline:
      active === 'zh'
        ? tool.taglineZh || enEntry?.tagline || tool.taglineEn || tool.tagline
        : tool.taglineEn || enEntry?.tagline || tool.tagline,
    excerpt:
      active === 'zh'
        ? tool.excerptZh || enEntry?.excerpt || tool.excerptEn || tool.excerpt
        : tool.excerptEn || enEntry?.excerpt || tool.excerpt,
    category: locCat?.name || tool.category,
  };
}

export function localizeTool(tool: MarketingTool, lang?: SupportedLanguage): MarketingTool {
  const active = lang || getLanguage();
  if (active === 'vi') return tool;
  const { tagline, excerpt, category: catName } = localizeToolListItem(tool, active);
  const enEntry = cachedCatalogEn?.tools?.[tool.slug];
  const pricingDetail =
    active === 'zh'
      ? tool.pricingDetailZh || enEntry?.pricingDetail || tool.pricingDetailEn || tool.pricingDetail
      : tool.pricingDetailEn || enEntry?.pricingDetail || tool.pricingDetail;
  const studentTip =
    active === 'zh'
      ? tool.studentTipZh || enEntry?.studentTip || tool.studentTipEn || tool.studentTip
      : tool.studentTipEn || enEntry?.studentTip || tool.studentTip;
  const limitations =
    active === 'zh'
      ? tool.limitationsZh || enEntry?.limitations || tool.limitationsEn || tool.limitations
      : tool.limitationsEn || enEntry?.limitations || tool.limitations;
  const pricingLoc = localizePricingLabel(tool.pricing, active);
  const levelLoc = localizeLevelLabel(tool.level, active);

  if (active === 'zh') {
    return {
      ...tool,
      tagline,
      excerpt,
      category: catName,
      pricingDetail,
      studentTip,
      limitations,
      whatIsIt: `${tool.name} 是一款归类于“${catName}”的工具，采用${pricingLoc}模式（${pricingDetail}），学习难度为“${levelLoc}”。核心定位：${tagline}。${excerpt}`,
      bestFor: `适用于开展“${catName}”学习与实战项目的市场营销学生、研究者与从业者。`,
      vietnameseSupport: tool.categorySlug.startsWith('vietnam-')
        ? '越南本土平台，提供越南语界面及本地市场数据支持。'
        : '国际英文界面，支持中文 / 越南语 / 英文提示词与内容输入。',
      studentPerk: pricingDetail,
      useCases: [
        `核心场景：${tagline}`,
        `课程与实战项目整合：${excerpt}`,
        `学生使用建议：${studentTip}`,
      ],
      pros: [
        `归类于 ${catName}，提供 ${pricingLoc} 模式（${pricingDetail}）。`,
        `难度为“${levelLoc}”，适合高校项目、案例研究与实战活动。`,
        studentTip,
      ],
      quickSteps: [
        `访问 ${tool.name} 官方网站（${tool.officialUrl}）并注册账户（${pricingLoc}）。`,
        `围绕核心目标配置工作区：${tagline}。`,
        `参考学生实战建议：${studentTip}`,
        `导出数据或成果，用于验证课程报告或论文中的 KPI。`,
      ],
      faqs: [
        {
          q: `${tool.name} 是什么？市场营销学生如何使用它？`,
          a: `${tool.name}（${tagline}）帮助学生和营销人员高效完成 ${catName} 相关工作。${excerpt}`,
        },
        {
          q: `${tool.name} 免费吗？有哪些使用限制？`,
          a: `${tool.name} 采用 ${pricingLoc} 模式（${pricingDetail}）。主要限制：${limitations}`,
        },
        {
          q: `在高校项目中使用 ${tool.name} 有什么建议？`,
          a: `${studentTip} 学习难度为“${levelLoc}”，适合实战课程与作品集。`,
        },
      ],
    };
  }

  return {
    ...tool,
    tagline,
    excerpt,
    category: catName,
    pricingDetail,
    studentTip,
    limitations,
    whatIsIt: `${tool.name} is ${tagline.charAt(0).toLowerCase() + tagline.slice(1)}${tagline.endsWith('.') ? '' : '.'} ${excerpt} Categorized under ${catName}, it operates on a ${pricingLoc} model (${pricingDetail}) with an ${levelLoc.toLowerCase()} learning curve.`,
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
      `Verified under ${catName} with ${pricingLoc} access (${pricingDetail}).`,
      `Well-suited for ${levelLoc.toLowerCase()}-level student projects, case studies, and real campaigns.`,
      studentTip,
    ],
    quickSteps: [
      `Visit the official website of ${tool.name} (${tool.officialUrl}) and create an account (${pricingLoc}).`,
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
        a: `${tool.name} follows a ${pricingLoc} model (${pricingDetail}). Key limitation to note: ${limitations}`,
      },
      {
        q: `What is the best tip for using ${tool.name} in university projects?`,
        a: `${studentTip} Its difficulty is rated "${levelLoc}", making it practical for hands-on coursework and portfolios.`,
      },
    ],
  };
}

export function localizeBook(book: MarketingBook, lang?: SupportedLanguage): MarketingBook {
  const active = lang || getLanguage();
  if (active === 'vi') return book;
  if (!cachedCatalogEn) {
    void ensureEnglishCatalogLoaded();
  }
  const enEntry = cachedCatalogEn?.books?.[book.slug];
  const entry = (active === 'zh' && cachedBooksZh?.[book.slug]) || enEntry;
  const locCat = active === 'zh' ? BOOK_CATEGORIES_ZH[book.category_slug] || BOOK_CATEGORIES_EN[book.category_slug] : BOOK_CATEGORIES_EN[book.category_slug];
  return {
    ...book,
    title: entry?.title || book.title,
    short_description: entry?.short_description || book.short_description,
    author: entry?.author || book.author,
    publisher: entry?.publisher || book.publisher,
    pages: entry?.pages || book.pages,
    category_name: locCat?.name || book.category_name,
  };
}
