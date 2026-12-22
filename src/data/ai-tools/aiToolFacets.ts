import type { MarketingTool } from '../../types';
import { PLATFORM_OPTIONS, getToolPlatforms } from '../tools/toolFacets';

/**
 * Bộ lọc nâng cao cho Sàn AI Tools (/ai-tools).
 * Facet nền tảng dùng chung với /cong-cu (toolFacets.ts). Các facet riêng của AI
 * (nhu cầu sử dụng, ưu đãi sinh viên, credits làm mới mỗi ngày, mức hỗ trợ tiếng Việt)
 * được gán thủ công theo slug sau khi rà soát pricingDetail, studentPerk, vietnameseSupport (2026-12-11).
 * Khi thêm công cụ AI mới: thêm slug vào các danh sách phù hợp bên dưới.
 */

export type AiNeedKey =
  | 'content'
  | 'social'
  | 'ads'
  | 'seo'
  | 'research'
  | 'data'
  | 'present'
  | 'design'
  | 'auto'
  | 'lang'
  | 'meeting';

const set = (s: string) => new Set(s.trim().split(/\s+/));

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
  auto: set(`dify-ai coze-ai-agent relevance-ai browse-ai bardeen-ai flowise-ai gumloop notebooklm-plus-lindy botcake-io preny-ai
    smax-ai viettel-cyberbot manus-ai genspark-ai perplexity-comet google-opal harpa-ai reclaim-ai`),
  lang: set(`grammarly quillbot wordtune languagetool trinka-ai paperpal writefull ludwig-guru deepl-translator immersive-translate
    elsa-speak prep-ai-edu ejoy-english pi-ai locaai-vn sider-ai monica-ai`),
  meeting: set(`turboscribe-whisper fireflies-ai tldv-meeting fathom-video krisp-ai granola-notes otter-ai notta-ai descript
    dovetail-ai adobe-podcast-enhance viettel-ai fpt-ai`),
};

export const NEED_OPTIONS: { key: AiNeedKey; vi: string; en: string }[] = [
  { key: 'content', vi: 'Viết content & copy', en: 'Content & copywriting' },
  { key: 'social', vi: 'Mạng xã hội & video ngắn', en: 'Social & short video' },
  { key: 'ads', vi: 'Quảng cáo & TMĐT', en: 'Ads & e-commerce' },
  { key: 'seo', vi: 'SEO & GEO (AI Search)', en: 'SEO & GEO (AI search)' },
  { key: 'research', vi: 'Khóa luận & NCKH', en: 'Thesis & research' },
  { key: 'data', vi: 'Phân tích dữ liệu & khảo sát', en: 'Data & survey analysis' },
  { key: 'present', vi: 'Slide, sơ đồ & báo cáo', en: 'Slides, diagrams & reports' },
  { key: 'design', vi: 'Thiết kế & thương hiệu', en: 'Design & branding' },
  { key: 'auto', vi: 'Tự động hóa & AI Agent', en: 'Automation & AI agents' },
  { key: 'lang', vi: 'Tiếng Anh & dịch thuật', en: 'English & translation' },
  { key: 'meeting', vi: 'Họp, phỏng vấn & bóc băng', en: 'Meetings, interviews & transcripts' },
];

/** Ưu đãi chính thức cho sinh viên/giáo dục: gói Student/Education, giảm giá khi xác minh email trường, Pro miễn phí. */
export const AI_EDU_PERK_SLUGS = set(`perplexity-ai le-chat-mistral julius-ai humata-ai google-veo nano-banana-pro beautiful-ai
  cursor-ai-editor github-copilot ai-hay elsa-speak dimensions-ai paperguide-ai logically-afforai mathpix-snip thesify-ai
  jenni-ai ludwig-guru prezi-ai base44 notta-ai figma-make`);

/** Bản miễn phí có hạn mức/credits làm mới mỗi ngày (theo pricingDetail đã ghi). */
export const AI_DAILY_FREE_SLUGS = set(`perplexity-ai poe-quora wordtune monica-ai leonardo-ai suno-ai lovable-dev bolt-new jenni-ai
  scholarcy chatpdf liner-ai recraft-ai krea-ai clipdrop-jasper freepik-ai-suite hailuo-minimax-video udio-music
  adobe-podcast-enhance turboscribe-whisper krisp-ai sider-ai coze-ai-agent relevance-ai vbee-aivoice elsa-speak maika-ai
  paperguide-ai ludwig-guru manus-ai genspark-ai nano-banana-pro dreamina-capcut vidu-ai pippit-ai google-stitch mureka-ai`);

export type VnLevel = 'vi' | 'en' | 'none';

export const VN_OPTIONS: { key: VnLevel; vi: string; en: string; hint: [string, string] }[] = [
  {
    key: 'vi',
    vi: 'Dùng tốt bằng tiếng Việt',
    en: 'Works well in Vietnamese',
    hint: ['Gõ lệnh, đọc hiểu hoặc xuất nội dung tiếng Việt ổn', 'Vietnamese prompts, reading or output work well'],
  },
  {
    key: 'en',
    vi: 'Nên dùng tiếng Anh',
    en: 'Best in English',
    hint: ['Câu lệnh hoặc dữ liệu tiếng Anh cho kết quả tốt hơn rõ rệt', 'English prompts or sources give clearly better results'],
  },
  {
    key: 'none',
    vi: 'Không cần gõ chữ',
    en: 'No typing needed',
    hint: ['Thao tác kéo thả, bấm nút, không phụ thuộc ngôn ngữ', 'Drag-and-drop or button-based, language-independent'],
  },
];

/** Câu lệnh/kho dữ liệu tiếng Anh cho kết quả tốt hơn rõ rệt (theo vietnameseSupport). */
const EN_FIRST_SLUGS = set(`grammarly quillbot consensus-ai elicit-ai scite-ai wordtune anyword midjourney ideogram-ai leonardo-ai
  runway-ml kling-ai semantic-scholar scholarcy litmaps wolfram-alpha languagetool gptzero originality-ai sudowrite trinka-ai
  flux-black-forest-labs recraft-ai krea-ai magnific-ai freepik-ai-suite meshy-ai vizcom-ai sora-openai hailuo-minimax-video
  luma-dream-machine udio-music murf-ai jenni-ai undermind-ai ai2-asta dimensions-ai inciteful-xyz keenious covidence
  lateral-io answerthis-io writefull thesify-ai elsevier-journal-finder google-scholar-labs stanford-storm google-pomelli
  higgsfield-ai arcads-ai otter-ai profound-ai vidu-ai claid-ai athenahq mureka-ai pi-ai ludwig-guru`);

/** Thao tác trực quan, không phụ thuộc ngôn ngữ. */
const NO_TEXT_SLUGS = set(`clipdrop-jasper pebblely flair-ai tripo-3d upscayl pika-art soundraw-io krisp-ai vosviewer`);

export const AI_PLATFORM_OPTIONS = PLATFORM_OPTIONS;

export interface AiToolFacet {
  tool: MarketingTool;
  platforms: string[];
  needs: AiNeedKey[];
  vn: VnLevel;
  edu: boolean;
  daily: boolean;
}

const CATEGORY_DEFAULT_NEEDS: Record<string, AiNeedKey[]> = {
  'vietnam-ai-tools': ['content'],
  'llm-chatbots': ['content'],
  'ai-research-academic': ['research'],
  'ai-writing-content': ['content'],
  'ai-image-design': ['design'],
  'ai-video-avatar': ['social'],
  'ai-audio-music': ['meeting'],
  'ai-slides-productivity': ['present'],
  'ai-coding-agents': ['auto'],
  'ai-marketing-sales': ['content', 'ads', 'seo'],
  'ai-automation-workflow': ['auto'],
  'ai-data-bi': ['data'],
  'ai-ecommerce-retail': ['ads'],
  'ai-customer-support': ['auto'],
  'ai-dev-mlops': ['auto'],
};

export function getAiToolFacet(tool: MarketingTool): AiToolFacet {
  const explicitNeeds = NEED_OPTIONS.map((n) => n.key).filter(
    (k) => NEED_SLUGS[k].has(tool.slug) || (k === 'research' && tool.categorySlug === 'ai-research-academic'),
  );
  const needs =
    explicitNeeds.length > 0
      ? explicitNeeds
      : CATEGORY_DEFAULT_NEEDS[tool.categorySlug] || [];
  const vn: VnLevel = NO_TEXT_SLUGS.has(tool.slug) ? 'none' : EN_FIRST_SLUGS.has(tool.slug) ? 'en' : 'vi';
  return {
    tool,
    platforms: getToolPlatforms(tool),
    needs,
    vn,
    edu: AI_EDU_PERK_SLUGS.has(tool.slug),
    daily: AI_DAILY_FREE_SLUGS.has(tool.slug),
  };
}

/** Dùng cho kiểm tra dữ liệu: mọi slug trong các danh sách phải tồn tại. */
export const ALL_CURATED_AI_SLUGS: string[] = [
  ...Object.values(NEED_SLUGS).flatMap((s) => [...s]),
  ...AI_EDU_PERK_SLUGS,
  ...AI_DAILY_FREE_SLUGS,
  ...EN_FIRST_SLUGS,
  ...NO_TEXT_SLUGS,
];
