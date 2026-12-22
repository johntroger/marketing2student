import type { MarketingTool, ToolListItem } from '../../types';
import { normalizeVietnamese } from '../../utils/search';
import {
  ALPHABET_LETTERS,
  PLATFORM_OPTIONS,
  PlatformKey,
  TrilingualText,
  buildPaginationRange,
  freeRank,
  splitParam,
} from '../tools/toolFacets';

/**
 * Bộ lọc & chỉ mục tìm kiếm nâng cao cho Sàn AI Tools (/ai-tools — 1.000+ công cụ).
 * Kết hợp danh sách curated theo slug (227 công cụ cốt lõi) + nhận diện lai (hybrid rules)
 * cho toàn bộ 1.000+ công cụ theo: Đầu ra (Modality), Nhu cầu sử dụng (ANY/ALL),
 * Kiểu triển khai & độ mở, Đối tượng/Vai trò, Chi phí, Tiếng Việt, Mức độ, Nền tảng & A–Z.
 */

export { ALPHABET_LETTERS, buildPaginationRange, freeRank, splitParam };
export type { PlatformKey, TrilingualText };

export const AI_PRICING_OPTIONS = ['Miễn phí 100%', 'Freemium', 'Mã nguồn mở', 'Dùng thử / Trả phí'] as const;
export const AI_LEVEL_OPTIONS = ['Cơ bản', 'Trung bình', 'Nâng cao'] as const;
export const AI_SORT_OPTIONS = ['featured', 'relevance', 'free_first', 'newest', 'name', 'name_desc'] as const;
export type AiSortKey = (typeof AI_SORT_OPTIONS)[number];
export type AiFlagKey = 'picks' | 'edu' | 'daily' | 'oss';
export type AiViewMode = 'grid' | 'list';
export type AiMatchMode = 'any' | 'all';
export type AiListKey = 'cat' | 'need' | 'mod' | 'deploy' | 'aud' | 'pricing' | 'level' | 'platform' | 'lang';
export type AiGroupKey = AiListKey | AiFlagKey | 'letter';

export type AiNeedKey =
  | 'content'
  | 'social'
  | 'ads'
  | 'seo'
  | 'research'
  | 'data'
  | 'present'
  | 'design'
  | 'coding'
  | 'auto'
  | 'support'
  | 'audio'
  | 'meeting'
  | 'lang';

export type AiModalityKey = 'text' | 'image' | 'video' | 'audio' | 'code' | 'data-slides' | '3d' | 'agent';
export type AiDeployKey = 'cloud' | 'open-source' | 'self-hosted' | 'api' | 'no-code';
export type AiAudienceKey = 'student' | 'researcher' | 'marketer' | 'developer' | 'business' | 'vertical';
export type VnLevel = 'vi' | 'en' | 'none';

const set = (s: string) => new Set(s.trim().split(/\s+/));

/** Danh sách slug được gán thủ công cho các công cụ cốt lõi (giữ tương thích ngược 100%). */
const NEED_SLUGS: Record<AiNeedKey, Set<string>> = {
  content: set(`chatgpt-openai claude-anthropic google-gemini deepseek jasper-ai copy-ai writesonic rytr wordtune anyword
    quillbot koalawriter hyperwrite byword-ai lex-page sudowrite writer-com text-blaze monica-ai originality-ai lovinbot-ai
    aiktp-com predis-ai taplio hypotenuse-ai blaze-ai ai-hay`),
  social: set(`opus-clip vizard-ai captions-ai submagic pictory-ai creatify-ai invideo-ai fliki-ai topview-ai predis-ai taplio
    higgsfield-ai pika-art grok-xai meta-ai rytr microsoft-designer dreamina-capcut pippit-ai heygen hedra-ai descript suno-ai
    elevenlabs vbee-aivoice udio-music soundraw-io`),
  ads: set(`copy-ai anyword adcreative-ai arcads-ai creatify-ai topview-ai photoroom pebblely flair-ai claid-ai pippit-ai
    higgsfield-ai predis-ai hypotenuse-ai jasper-ai recraft-ai freepik-ai-suite magnific-ai kling-ai midjourney leonardo-ai
    google-pomelli dreamina-capcut nano-banana-pro murf-ai suno-ai mureka-ai vidu-ai sora-openai google-veo runway-ml
    luma-dream-machine hailuo-minimax-video`),
  seo: set(`writesonic otterly-ai peec-ai originality-ai koalawriter byword-ai harpa-ai aiktp-com hypotenuse-ai profound-ai athenahq`),
  research: set(`trinka-ai gptzero kimi-ai manus-ai stanford-storm google-scholar-labs paperpal`),
  data: set(`chatgpt-openai google-gemini claude-anthropic deepseek julius-ai wolfram-alpha rtutor-ai formulabot napkin-ai browse-ai
    bardeen-ai mathpix-snip atlasti-ai maxqda-ai dovetail-ai vosviewer`),
  present: set(`gamma-app napkin-ai tome-app slidesai-io beautiful-ai plus-ai-slides presentations-ai prezi-ai mapify-xmind
    whimsical-ai mind-the-graph genspark-ai synthesia d-id-studio`),
  design: set(`midjourney ideogram-ai leonardo-ai flux-black-forest-labs recraft-ai adobe-firefly krea-ai freepik-ai-suite
    playground-design microsoft-designer nano-banana-pro lovart-ai looka-ai google-stitch figma-make v0-vercel meshy-ai
    tripo-3d vizcom-ai magnific-ai clipdrop-jasper`),
  coding: set(`cursor-ai-editor github-copilot lovable-dev bolt-new v0-vercel base44 figma-make google-stitch`),
  auto: set(`dify-ai coze-ai-agent relevance-ai browse-ai bardeen-ai flowise-ai gumloop notebooklm-plus-lindy botcake-io preny-ai
    smax-ai viettel-cyberbot manus-ai genspark-ai perplexity-comet google-opal harpa-ai reclaim-ai`),
  support: set(`botcake-io preny-ai smax-ai viettel-cyberbot`),
  audio: set(`suno-ai udio-music mureka-ai soundraw-io elevenlabs vbee-aivoice murf-ai adobe-podcast-enhance descript`),
  lang: set(`grammarly quillbot wordtune languagetool trinka-ai paperpal writefull ludwig-guru deepl-translator immersive-translate
    elsa-speak prep-ai-edu ejoy-english pi-ai locaai-vn sider-ai monica-ai`),
  meeting: set(`turboscribe-whisper fireflies-ai tldv-meeting fathom-video krisp-ai granola-notes otter-ai notta-ai descript
    dovetail-ai adobe-podcast-enhance viettel-ai fpt-ai`),
};

export interface AiNeedOption {
  key: AiNeedKey;
  vi: string;
  en: string;
  zh: string;
  keywords: string[];
}

export const NEED_OPTIONS: AiNeedOption[] = [
  {
    key: 'content',
    vi: 'Viết content & copy',
    en: 'Content & copywriting',
    zh: '内容写作与文案',
    keywords: ['copywriting', 'blog', 'content', 'viet bai', 'writing', 'article', 'newsletter', 'storytelling', 'paraphrase', 'caption', 'ghostwrit', 'editorial'],
  },
  {
    key: 'social',
    vi: 'Mạng xã hội & video ngắn',
    en: 'Social & short video',
    zh: '社媒与短视频',
    keywords: ['tiktok', 'reels', 'shorts', 'youtube', 'social media', 'video', 'avatar', 'clip', 'ugc', 'lip-sync', 'influencer', 'thumbnail'],
  },
  {
    key: 'ads',
    vi: 'Quảng cáo, Sales & TMĐT',
    en: 'Ads, sales & e-commerce',
    zh: '广告、销售与电商',
    keywords: ['ad creative', 'paid ads', 'e-commerce', 'ecommerce', 'shopify', 'shopee', 'product photo', 'sales', 'outbound', 'cold email', 'conversion', 'merchandising', 'retail'],
  },
  {
    key: 'seo',
    vi: 'SEO & GEO (AI Search)',
    en: 'SEO & GEO (AI search)',
    zh: 'SEO 与 GEO（AI 搜索）',
    keywords: ['seo', 'geo', 'aeo', 'serp', 'keyword', 'backlink', 'ai search', 'visibility', 'schema', 'ranking', 'organic'],
  },
  {
    key: 'research',
    vi: 'Khóa luận & NCKH',
    en: 'Thesis & research',
    zh: '论文与科研',
    keywords: ['academic', 'research', 'citation', 'literature review', 'paper', 'thesis', 'khóa luận', 'khoa luan', 'nckh', 'doi', 'bibtex', 'scopus', 'systematic review', 'latex', 'preprint'],
  },
  {
    key: 'data',
    vi: 'Phân tích dữ liệu & BI',
    en: 'Data, surveys & BI',
    zh: '数据分析与 BI',
    keywords: ['analytics', 'bi', 'sql', 'spreadsheet', 'excel', 'dashboard', 'chart', 'forecast', 'statistics', 'survey', 'data science', 'notebook', 'warehouse', 'etl'],
  },
  {
    key: 'present',
    vi: 'Slide, sơ đồ & báo cáo',
    en: 'Slides, diagrams & reports',
    zh: 'PPT、图表与报告',
    keywords: ['slide', 'presentation', 'pitch deck', 'powerpoint', 'mindmap', 'diagram', 'flowchart', 'infographic', 'whiteboard', 'report', 'deck'],
  },
  {
    key: 'design',
    vi: 'Thiết kế ảnh, UI & 3D',
    en: 'Image, UI & 3D design',
    zh: '图像、UI 与 3D 设计',
    keywords: ['image', 'design', 'logo', 'branding', 'mockup', 'ui/ux', 'wireframe', 'vector', '3d', 'upscale', 'background', 'photo', 'illustration', 'art'],
  },
  {
    key: 'coding',
    vi: 'Vibe Coding, Lập trình & MLOps',
    en: 'Vibe coding, dev & MLOps',
    zh: 'Vibe Coding、编程与 MLOps',
    keywords: ['vibe coding', 'coding', 'code editor', 'code review', 'code generation', 'ide', 'vs code', 'github', 'app builder', 'full-stack', 'mlops', 'inference', 'fine-tuning', 'evals', 'vector db', 'rag', 'sdk', 'terminal'],
  },
  {
    key: 'auto',
    vi: 'Tự động hóa & AI Agent',
    en: 'Automation & AI agents',
    zh: '自动化与 AI Agent',
    keywords: ['automation', 'workflow', 'agent', 'multi-agent', 'rpa', 'scraping', 'no-code', 'zapier', 'n8n', 'webhook', 'orchestration', 'autonomous', 'browser agent'],
  },
  {
    key: 'support',
    vi: 'CSKH, CRM & Chatbot',
    en: 'Support, CRM & chatbots',
    zh: '客服、CRM 与聊天机器人',
    keywords: ['customer support', 'helpdesk', 'crm', 'chatbot', 'live chat', 'ticket', 'call center', 'contact center', 'zalo', 'omnichannel', 'voice agent', 'cskh'],
  },
  {
    key: 'audio',
    vi: 'Tạo nhạc, giọng nói & Podcast',
    en: 'Music, voice & podcasts',
    zh: '音乐、配音与播客',
    keywords: ['music', 'tts', 'text-to-speech', 'voice clone', 'dubbing', 'podcast', 'sfx', 'sound', 'audio', 'song', 'singing', 'voiceover'],
  },
  {
    key: 'meeting',
    vi: 'Họp, phỏng vấn & bóc băng',
    en: 'Meetings, interviews & transcripts',
    zh: '会议、访谈与转写',
    keywords: ['meeting', 'transcript', 'transcription', 'whisper', 'notetaker', 'interview', 'speech-to-text', 'stt', 'boc bang', 'zoom', 'minutes'],
  },
  {
    key: 'lang',
    vi: 'Tiếng Anh & dịch thuật',
    en: 'English & translation',
    zh: '英语学习与翻译',
    keywords: ['translation', 'translate', 'grammar', 'english', 'language learning', 'pronunciation', 'ielts', 'toeic', 'multilingual', 'subtitle', 'localization'],
  },
];

export const AI_MODALITY_OPTIONS: { key: AiModalityKey; label: TrilingualText; test: RegExp }[] = [
  {
    key: 'text',
    label: { vi: 'Text & Chat (LLM)', en: 'Text & Chat (LLM)', zh: '文本与对话 (LLM)' },
    test: /\bllm\b|chatbot|writing|copywriting|blog|paraphrase|summary|translation|grammar|research|document|pdf|chat\b/i,
  },
  {
    key: 'image',
    label: { vi: 'Hình ảnh & Thiết kế', en: 'Image & Design', zh: '图像与设计' },
    test: /image|photo|illustration|logo|design|upscal|background remov|inpaint|ui\/ux|mockup|poster|banner|brand kit|diffusion|flux|midjourney/i,
  },
  {
    key: 'video',
    label: { vi: 'Video & Avatar AI', en: 'Video & AI Avatars', zh: '视频与数字人' },
    test: /video|avatar|lip-sync|clip|animation|cinema|film|shorts|reels|dubbing|ugc video|storyboard/i,
  },
  {
    key: 'audio',
    label: { vi: 'Giọng nói, Nhạc & Audio', en: 'Voice, Music & Audio', zh: '语音、音乐与音频' },
    test: /audio|voice|music|song|podcast|tts|text-to-speech|speech-to-text|transcript|whisper|sfx|sound|mastering/i,
  },
  {
    key: 'code',
    label: { vi: 'Code, Web & App', en: 'Code, Web & Apps', zh: '代码、网页与应用' },
    test: /\bcoding\b|\bcode editor\b|\bcode review\b|\bcode generation\b|\bide\b|vs code|github|app builder|web app|full-stack|frontend|backend|\bsql\b|\bpython\b|javascript|typescript|\bmlops\b|\bsdk\b/i,
  },
  {
    key: 'data-slides',
    label: { vi: 'Dữ liệu, BI & Slide', en: 'Data, BI & Slides', zh: '数据、BI 与 PPT' },
    test: /\bslides?\b|presentation|\bdeck\b|\bcharts?\b|dashboard|\bbi\b|spreadsheet|\bexcel\b|analytics|forecast|mindmap|diagram|infographic|survey|statistics/i,
  },
  {
    key: '3d',
    label: { vi: '3D, CAD & Không gian', en: '3D, CAD & Spatial', zh: '3D、CAD 与空间' },
    test: /\b3d\b|\bmesh\b|\bcad\b|spatial|interior design|architecture|ar\/vr|game asset|blender|\bunity\b|unreal/i,
  },
  {
    key: 'agent',
    label: { vi: 'AI Agent & Workflow', en: 'AI Agents & Workflows', zh: 'AI Agent 与工作流' },
    test: /\bagents?\b|workflow|automation|\brpa\b|orchestrat|autonomous|browser use|computer use|\bmcp\b|\bchatbot\b/i,
  },
];

export const AI_DEPLOY_OPTIONS: { key: AiDeployKey; label: TrilingualText; test: RegExp }[] = [
  {
    key: 'cloud',
    label: { vi: 'Web / Cloud SaaS', en: 'Web / Cloud SaaS', zh: 'Web / 云端 SaaS' },
    test: /\bweb\b|\bcloud\b|browser|\bsaas\b|online|portal/i,
  },
  {
    key: 'open-source',
    label: { vi: 'Open Source / Open Weights', en: 'Open Source / Open Weights', zh: '开源 / 开放权重' },
    test: /open source|open-source|open weights|mã nguồn mở|apache 2|mit license/i,
  },
  {
    key: 'self-hosted',
    label: { vi: 'Self-hosted / Chạy Local', en: 'Self-hosted / Local', zh: '自托管 / 本地运行' },
    test: /self-host|local llm|chạy local|run local|\bollama\b|\bgguf\b|\bdocker\b|on-prem|private cloud|offline/i,
  },
  {
    key: 'api',
    label: { vi: 'Có API / SDK / BYOK', en: 'API / SDK / BYOK', zh: '支持 API / SDK / BYOK' },
    test: /\bapi\b|\bsdk\b|\bbyok\b|webhook|rest api|graphql|openrouter|inference|endpoint/i,
  },
  {
    key: 'no-code',
    label: { vi: 'No-Code / Kéo thả', en: 'No-Code / Visual Builder', zh: '无代码 / 可视化搭建' },
    test: /no-code|nocode|low-code|drag-and-drop|kéo thả|visual builder|workflow builder/i,
  },
];

export const AI_AUDIENCE_OPTIONS: { key: AiAudienceKey; label: TrilingualText; test: RegExp }[] = [
  {
    key: 'student',
    label: { vi: 'Sinh viên & Học tập', en: 'Students & Learning', zh: '大学生与学习' },
    test: /sinh viên|\bstudents?\b|học tập|\bstudy\b|flashcard|\bquiz\b|\bexam\b|\bielts\b|\btoeic\b|\btutor\b|education|đồ án|classroom|campus/i,
  },
  {
    key: 'researcher',
    label: { vi: 'NCKH & Khóa luận', en: 'Academic & Thesis', zh: '科研与毕业论文' },
    test: /\bnckh\b|khóa luận|luận văn|\bresearch\b|academic|citation|scopus|\bpaper\b|\bthesis\b|systematic review|literature|\bdoi\b|\blatex\b|journal/i,
  },
  {
    key: 'marketer',
    label: { vi: 'Marketer & Creator', en: 'Marketers & Creators', zh: '营销与内容创作者' },
    test: /marketing|marketer|\bseo\b|\bgeo\b|\bads\b|content|copywriting|\bsocial\b|tiktok|youtube|creator|\bbrand\b|campaign|newsletter|influencer/i,
  },
  {
    key: 'developer',
    label: { vi: 'Lập trình, Vibe Coding & MLOps', en: 'Developers & MLOps', zh: '开发者与 MLOps' },
    test: /developer|\bdev\b|\bcoding\b|code editor|code review|engineer|\bmlops\b|github|vs code|\bpython\b|\bapi\b|\bsdk\b|devops|vibe coding|\brag\b|vector db|deployment/i,
  },
  {
    key: 'business',
    label: { vi: 'SME, TMĐT & Sales', en: 'SMEs, E-com & Sales', zh: '中小企业、电商与销售' },
    test: /\bsme\b|\bsmb\b|e-commerce|ecommerce|shopify|shopee|sales|crm|support|helpdesk|retail|store|b2b|startup|agency/i,
  },
  {
    key: 'vertical',
    label: { vi: 'Chuyên ngành (Luật, Y tế, Tài chính)', en: 'Vertical (Legal, Health, Finance)', zh: '垂直行业（法律、医疗、金融）' },
    test: /legal|law|contract|medical|health|clinical|healthcare|finance|fintech|accounting|hr\b|recruiting|real estate|architecture|security|cyber/i,
  },
];

/** Ưu đãi chính thức cho sinh viên/giáo dục (curated). */
export const AI_EDU_PERK_SLUGS = set(`perplexity-ai le-chat-mistral julius-ai humata-ai google-veo nano-banana-pro beautiful-ai
  cursor-ai-editor github-copilot ai-hay elsa-speak dimensions-ai paperguide-ai logically-afforai mathpix-snip thesify-ai
  jenni-ai ludwig-guru prezi-ai base44 notta-ai figma-make`);

/** Bản miễn phí có hạn mức/credits làm mới mỗi ngày (curated). */
export const AI_DAILY_FREE_SLUGS = set(`perplexity-ai poe-quora wordtune monica-ai leonardo-ai suno-ai lovable-dev bolt-new jenni-ai
  scholarcy chatpdf liner-ai recraft-ai krea-ai clipdrop-jasper freepik-ai-suite hailuo-minimax-video udio-music
  adobe-podcast-enhance turboscribe-whisper krisp-ai sider-ai coze-ai-agent relevance-ai vbee-aivoice elsa-speak maika-ai
  paperguide-ai ludwig-guru manus-ai genspark-ai nano-banana-pro dreamina-capcut vidu-ai pippit-ai google-stitch mureka-ai`);

export const VN_OPTIONS: { key: VnLevel; vi: string; en: string; zh: string; hint: TrilingualText }[] = [
  {
    key: 'vi',
    vi: 'Dùng tốt bằng tiếng Việt',
    en: 'Works well in Vietnamese',
    zh: '越南语体验良好',
    hint: {
      vi: 'Gõ lệnh, đọc hiểu hoặc xuất nội dung tiếng Việt ổn',
      en: 'Vietnamese prompts, reading or output work well',
      zh: '越南语提示词、阅读理解或输出效果良好',
    },
  },
  {
    key: 'en',
    vi: 'Nên dùng tiếng Anh',
    en: 'Best in English',
    zh: '建议配合英语使用',
    hint: {
      vi: 'Câu lệnh hoặc dữ liệu tiếng Anh cho kết quả tốt hơn rõ rệt',
      en: 'English prompts or sources give clearly better results',
      zh: '使用英语提示词或素材时效果明显更佳',
    },
  },
  {
    key: 'none',
    vi: 'Không cần gõ chữ',
    en: 'No typing needed',
    zh: '无需输入文字',
    hint: {
      vi: 'Thao tác kéo thả, bấm nút, không phụ thuộc ngôn ngữ',
      en: 'Drag-and-drop or button-based, language-independent',
      zh: '拖拽或点击操作，不依赖输入语言',
    },
  },
];

/** Câu lệnh/kho dữ liệu tiếng Anh cho kết quả tốt hơn rõ rệt (curated). */
const EN_FIRST_SLUGS = set(`grammarly quillbot consensus-ai elicit-ai scite-ai wordtune anyword midjourney ideogram-ai leonardo-ai
  runway-ml kling-ai semantic-scholar scholarcy litmaps wolfram-alpha languagetool gptzero originality-ai sudowrite trinka-ai
  flux-black-forest-labs recraft-ai krea-ai magnific-ai freepik-ai-suite meshy-ai vizcom-ai sora-openai hailuo-minimax-video
  luma-dream-machine udio-music murf-ai jenni-ai undermind-ai ai2-asta dimensions-ai inciteful-xyz keenious covidence
  lateral-io answerthis-io writefull thesify-ai elsevier-journal-finder google-scholar-labs stanford-storm google-pomelli
  higgsfield-ai arcads-ai otter-ai profound-ai vidu-ai claid-ai athenahq mureka-ai pi-ai ludwig-guru`);

/** Thao tác trực quan, không phụ thuộc ngôn ngữ (curated). */
const NO_TEXT_SLUGS = set(`clipdrop-jasper pebblely flair-ai tripo-3d upscayl pika-art soundraw-io krisp-ai vosviewer`);

export const AI_PLATFORM_OPTIONS = PLATFORM_OPTIONS;

export interface SmartAiPreset {
  id: string;
  label: TrilingualText;
  params: Record<string, string>;
  accent?: 'brand' | 'emerald' | 'rose' | 'indigo' | 'amber';
}

export const SMART_AI_PRESETS: SmartAiPreset[] = [
  {
    id: 'free-oss',
    label: { vi: '0đ (Free & Open Source)', en: '0-Cost (Free & OSS)', zh: '零成本（免费与开源）' },
    params: { pricing: 'Miễn phí 100%,Mã nguồn mở' },
    accent: 'emerald',
  },
  {
    id: 'research-ai',
    label: { vi: 'AI NCKH & Khóa luận', en: 'Research & Thesis AI', zh: '科研与论文 AI' },
    params: { cat: 'ai-research-academic' },
    accent: 'indigo',
  },
  {
    id: 'vibe-coding',
    label: { vi: 'Vibe Coding & Agents', en: 'Vibe Coding & Agents', zh: 'Vibe Coding 与 Agent' },
    params: { need: 'coding' },
    accent: 'brand',
  },
  {
    id: 'video-shorts',
    label: { vi: 'Làm Video & TikTok AI', en: 'AI Video & Shorts', zh: 'AI 视频与短视频' },
    params: { mod: 'video' },
    accent: 'brand',
  },
  {
    id: 'marketing-geo',
    label: { vi: 'Marketing, SEO & GEO', en: 'Marketing, SEO & GEO', zh: '营销、SEO 与 GEO' },
    params: { cat: 'ai-marketing-sales' },
    accent: 'brand',
  },
  {
    id: 'oss-local',
    label: { vi: 'Open Source & Local AI', en: 'Open Source & Local', zh: '开源与本地运行' },
    params: { deploy: 'open-source,self-hosted' },
    accent: 'emerald',
  },
  {
    id: 'vn-ai',
    label: { vi: 'AI Việt Nam', en: 'Vietnam AI', zh: '越南本土 AI' },
    params: { cat: 'vietnam-ai-tools' },
    accent: 'rose',
  },
  {
    id: 'edu-perks',
    label: { vi: 'Ưu đãi .edu / SV', en: 'Student Perks', zh: '学生优惠' },
    params: { edu: '1' },
    accent: 'amber',
  },
  {
    id: 'daily-free',
    label: { vi: 'Credits Free/ngày', en: 'Daily Free Credits', zh: '每日免费额度' },
    params: { daily: '1' },
    accent: 'amber',
  },
];

export interface AiFilters {
  q: string;
  cat: string[];
  need: string[];
  needMode: AiMatchMode;
  mod: string[];
  deploy: string[];
  aud: string[];
  pricing: string[];
  level: string[];
  platform: string[];
  lang: string[];
  picks: boolean;
  edu: boolean;
  daily: boolean;
  oss: boolean;
  letter: string;
}

/** Nhóm lọc tính sẵn khi build (scripts/vite-content-split.ts), vì phép phân nhóm cần toàn bộ dữ liệu công cụ. */
export interface AiToolFacets {
  platforms: PlatformKey[];
  needs: AiNeedKey[];
  modalities: AiModalityKey[];
  deployments: AiDeployKey[];
  audiences: AiAudienceKey[];
  vn: VnLevel;
  edu: boolean;
  daily: boolean;
  oss: boolean;
}

export type AiToolListItem = ToolListItem & { facets: AiToolFacets };

export interface AiToolFacet extends AiToolFacets {
  tool: AiToolListItem;
  letter: string;
  normName: string;
  normSlug: string;
  normTags: string;
  normText: string;
}

const CATEGORY_DEFAULT_NEEDS: Record<string, AiNeedKey[]> = {
  'vietnam-ai-tools': ['content'],
  'llm-chatbots': ['content'],
  'ai-research-academic': ['research'],
  'ai-writing-content': ['content'],
  'ai-image-design': ['design'],
  'ai-video-avatar': ['social'],
  'ai-audio-music': ['audio'],
  'ai-slides-productivity': ['present'],
  'ai-coding-agents': ['coding', 'auto'],
  'ai-marketing-sales': ['content', 'ads', 'seo'],
  'ai-automation-workflow': ['auto'],
  'ai-data-bi': ['data'],
  'ai-ecommerce-retail': ['ads'],
  'ai-customer-support': ['support'],
  'ai-dev-mlops': ['coding'],
};

const CATEGORY_DEFAULT_MODALITIES: Record<string, AiModalityKey[]> = {
  'vietnam-ai-tools': ['text'],
  'llm-chatbots': ['text'],
  'ai-research-academic': ['text'],
  'ai-writing-content': ['text'],
  'ai-image-design': ['image'],
  'ai-video-avatar': ['video'],
  'ai-audio-music': ['audio'],
  'ai-slides-productivity': ['data-slides'],
  'ai-coding-agents': ['code', 'agent'],
  'ai-marketing-sales': ['text'],
  'ai-automation-workflow': ['agent'],
  'ai-data-bi': ['data-slides'],
  'ai-ecommerce-retail': ['image', 'text'],
  'ai-customer-support': ['agent', 'text'],
  'ai-dev-mlops': ['code'],
};

const CATEGORY_DEFAULT_AUDIENCES: Record<string, AiAudienceKey[]> = {
  'vietnam-ai-tools': ['student', 'business'],
  'llm-chatbots': ['student', 'marketer'],
  'ai-research-academic': ['researcher', 'student'],
  'ai-writing-content': ['marketer', 'student'],
  'ai-image-design': ['marketer', 'student'],
  'ai-video-avatar': ['marketer'],
  'ai-audio-music': ['marketer'],
  'ai-slides-productivity': ['student', 'business'],
  'ai-coding-agents': ['developer'],
  'ai-marketing-sales': ['marketer', 'business'],
  'ai-automation-workflow': ['business', 'developer'],
  'ai-data-bi': ['business', 'researcher'],
  'ai-ecommerce-retail': ['business', 'marketer'],
  'ai-customer-support': ['business'],
  'ai-dev-mlops': ['developer'],
};

const EDU_REGEX =
  /\.edu\b|github student|student pack|education plan|academic plan|gói giáo dục|gói sinh viên|student discount|free for students|miễn phí cho sinh viên|ưu đãi sinh viên|email trường|campus license|academic discount/i;

const DAILY_REGEX = /mỗi ngày|hàng ngày|\/ngày|\bdaily\b|per day|every day|reset.*day/i;

const OSS_REGEX = /open source|open-source|open weights|mã nguồn mở|apache 2\.0|mit license/i;

function getInitialLetter(name: string): string {
  const clean = normalizeVietnamese(name).replace(/[^a-z0-9]/g, '');
  const first = clean[0]?.toUpperCase() || '#';
  return /^[A-Z]$/.test(first) ? first : '#';
}

function detectAiPlatforms(tool: MarketingTool, combinedRaw: string): PlatformKey[] {
  const src = `${tool.platforms || ''} ${tool.tags.join(' ')} ${tool.pricingDetail || ''}`;
  const found = PLATFORM_OPTIONS.filter((p) => p.test.test(src)).map((p) => p.key);
  if (found.length === 0 && /web|cloud|browser|saas/i.test(combinedRaw)) {
    found.push('web');
  }
  return found.length > 0 ? found : ['web'];
}

function detectVnLevel(tool: MarketingTool): VnLevel {
  if (NO_TEXT_SLUGS.has(tool.slug)) return 'none';
  if (EN_FIRST_SLUGS.has(tool.slug)) return 'en';
  if (tool.categorySlug === 'vietnam-ai-tools') return 'vi';
  const vs = (tool.vietnameseSupport || '').toLowerCase();
  if (/không cần gõ|kéo thả|drag-and-drop|không phụ thuộc ngôn ngữ/.test(vs)) return 'none';
  if (/chỉ.*tiếng anh|english[- ]only|tiếng anh tốt hơn rõ rệt|ưu tiên tiếng anh|tối ưu.*tiếng anh/.test(vs)) return 'en';
  return 'vi';
}

function escapeRegExp(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

const NEED_REGEX_MAP: Record<AiNeedKey, RegExp> = Object.fromEntries(
  NEED_OPTIONS.map((n) => [
    n.key,
    new RegExp(
      n.keywords
        .map((kw) => `(?:^|[^a-z0-9])${escapeRegExp(normalizeVietnamese(kw))}(?:$|[^a-z0-9])`)
        .join('|'),
    ),
  ]),
) as Record<AiNeedKey, RegExp>;

function aiToolSearchText(tool: ToolListItem): string {
  return [
    tool.name,
    tool.tagline,
    tool.taglineEn || '',
    tool.taglineZh || '',
    tool.excerpt,
    tool.excerptEn || '',
    tool.excerptZh || '',
    tool.category,
    tool.pricing,
    tool.pricingDetail || '',
    tool.studentPerk || '',
    tool.studentTip || '',
    tool.platforms || '',
    tool.tags.join(' '),
  ].join(' ');
}

export function classifyAiTool(tool: MarketingTool): AiToolFacets {
  const combinedRaw = aiToolSearchText(tool);
  const tagAndMetaNorm = normalizeVietnamese(
    `${tool.name} ${tool.tagline} ${tool.taglineEn || ''} ${tool.excerpt} ${tool.excerptEn || ''} ${tool.tags.join(' ')}`,
  );

  // 1. Needs: curated slugs + word-boundary keyword rules + category fallback
  const needSet = new Set<AiNeedKey>();
  for (const n of NEED_OPTIONS) {
    if (NEED_SLUGS[n.key].has(tool.slug)) needSet.add(n.key);
    else if (n.key === 'research' && tool.categorySlug === 'ai-research-academic') needSet.add('research');
    else if (NEED_REGEX_MAP[n.key].test(tagAndMetaNorm)) needSet.add(n.key);
  }
  if (needSet.size === 0) {
    (CATEGORY_DEFAULT_NEEDS[tool.categorySlug] || ['content']).forEach((k) => needSet.add(k));
  }

  // 2. Modalities
  const modSet = new Set<AiModalityKey>(
    AI_MODALITY_OPTIONS.filter((m) => m.test.test(combinedRaw)).map((m) => m.key),
  );
  if (modSet.size === 0) {
    (CATEGORY_DEFAULT_MODALITIES[tool.categorySlug] || ['text']).forEach((k) => modSet.add(k));
  }

  // 3. Deployment & Openness
  const deploySet = new Set<AiDeployKey>(
    AI_DEPLOY_OPTIONS.filter((d) => d.test.test(combinedRaw)).map((d) => d.key),
  );
  if (tool.pricing === 'Mã nguồn mở') deploySet.add('open-source');
  if (deploySet.size === 0) deploySet.add('cloud');

  // 4. Audiences
  const audSet = new Set<AiAudienceKey>(
    AI_AUDIENCE_OPTIONS.filter((a) => a.test.test(combinedRaw)).map((a) => a.key),
  );
  if (audSet.size === 0) {
    (CATEGORY_DEFAULT_AUDIENCES[tool.categorySlug] || ['student']).forEach((k) => audSet.add(k));
  }

  // 5. Flags
  const eduText = `${tool.studentPerk || ''} ${tool.pricingDetail || ''} ${tool.tags.join(' ')}`;
  const edu = AI_EDU_PERK_SLUGS.has(tool.slug) || EDU_REGEX.test(eduText);
  const daily = AI_DAILY_FREE_SLUGS.has(tool.slug) || DAILY_REGEX.test(`${tool.pricingDetail || ''} ${tool.studentPerk || ''}`);
  const oss = tool.pricing === 'Mã nguồn mở' || OSS_REGEX.test(`${tool.tags.join(' ')} ${tool.pricingDetail || ''}`);

  return {
    platforms: detectAiPlatforms(tool, combinedRaw),
    needs: [...needSet],
    modalities: [...modSet],
    deployments: [...deploySet],
    audiences: [...audSet],
    vn: detectVnLevel(tool),
    edu,
    daily,
    oss,
  };
}

export function buildAiToolIndex(tools: AiToolListItem[]): AiToolFacet[] {
  return tools.map((tool) => ({
    ...tool.facets,
    tool,
    letter: getInitialLetter(tool.name),
    normName: normalizeVietnamese(tool.name),
    normSlug: normalizeVietnamese(tool.slug.replace(/-/g, ' ')),
    normTags: normalizeVietnamese(tool.tags.join(' ')),
    normText: normalizeVietnamese(aiToolSearchText(tool)),
  }));
}

/** Chấm điểm độ khớp tìm kiếm (0 = không khớp), hỗ trợ tiếng Việt không dấu, tiếng Anh & tiếng Trung (CJK). */
export function scoreAiToolQuery(idx: AiToolFacet, rawQuery: string): number {
  const trimmed = rawQuery.trim();
  if (!trimmed) return 1;

  const qLower = trimmed.toLowerCase();
  const normQ = normalizeVietnamese(trimmed);
  const tokens = normQ.split(/\s+/).filter(Boolean);

  if (/[\u4e00-\u9fff]/.test(trimmed)) {
    const zhHay = `${idx.tool.name} ${idx.tool.taglineZh || ''} ${idx.tool.excerptZh || ''} ${idx.tool.tags.join(' ')}`.toLowerCase();
    return zhHay.includes(qLower) ? 80 : 0;
  }

  let score = 0;
  if (idx.normName === normQ) score += 140;
  else if (idx.normName.startsWith(normQ)) score += 95;
  else if (idx.normName.includes(normQ)) score += 65;

  if (idx.normSlug.includes(normQ)) score += 40;
  if (idx.normTags.includes(normQ)) score += 35;
  if (idx.normText.includes(normQ)) score += 20;

  if (score === 0 && tokens.length > 1) {
    if (tokens.every((tk) => idx.normText.includes(tk))) {
      score = 25;
      if (tokens.every((tk) => idx.normName.includes(tk) || idx.normTags.includes(tk))) {
        score = 55;
      }
    }
  }

  return score;
}

/** Kiểm tra một công cụ AI có khớp bộ lọc hay không; `skip` bỏ qua một nhóm để tính faceted count. */
export function matchesAiFilters(
  f: AiToolFacet,
  filters: AiFilters,
  searchOk: boolean,
  skip?: AiGroupKey,
): boolean {
  const t = f.tool;
  if (!searchOk) return false;
  if (skip !== 'cat' && filters.cat.length && !filters.cat.includes(t.categorySlug)) return false;
  if (skip !== 'need' && filters.need.length) {
    const ok =
      filters.needMode === 'all'
        ? filters.need.every((n) => (f.needs as string[]).includes(n))
        : filters.need.some((n) => (f.needs as string[]).includes(n));
    if (!ok) return false;
  }
  if (skip !== 'mod' && filters.mod.length && !filters.mod.some((m) => (f.modalities as string[]).includes(m))) return false;
  if (skip !== 'deploy' && filters.deploy.length && !filters.deploy.some((d) => (f.deployments as string[]).includes(d))) return false;
  if (skip !== 'aud' && filters.aud.length && !filters.aud.some((a) => (f.audiences as string[]).includes(a))) return false;
  if (skip !== 'pricing' && filters.pricing.length && !filters.pricing.includes(t.pricing)) return false;
  if (skip !== 'level' && filters.level.length && !filters.level.includes(t.level)) return false;
  if (skip !== 'platform' && filters.platform.length && !filters.platform.some((p) => (f.platforms as string[]).includes(p))) return false;
  if (skip !== 'lang' && filters.lang.length && !filters.lang.includes(f.vn)) return false;
  if (skip !== 'picks' && filters.picks && !t.featured) return false;
  if (skip !== 'edu' && filters.edu && !f.edu) return false;
  if (skip !== 'daily' && filters.daily && !f.daily) return false;
  if (skip !== 'oss' && filters.oss && !f.oss) return false;
  if (skip !== 'letter' && filters.letter && f.letter !== filters.letter) return false;
  return true;
}

/** Dùng cho kiểm tra dữ liệu: mọi slug trong các danh sách curated phải tồn tại. */
export const ALL_CURATED_AI_SLUGS: string[] = [
  ...Object.values(NEED_SLUGS).flatMap((s) => [...s]),
  ...AI_EDU_PERK_SLUGS,
  ...AI_DAILY_FREE_SLUGS,
  ...EN_FIRST_SLUGS,
  ...NO_TEXT_SLUGS,
];
