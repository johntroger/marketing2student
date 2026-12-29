import { normalizeVietnamese } from './search';

export type LinkLang = 'vi' | 'en' | 'zh';

export interface EntityLexiconEntry {
  term: string;
  /** Đường dẫn chuẩn không kèm tiền tố ngôn ngữ, bắt đầu bằng `/` (VD: `/category/seo-content-marketing`). */
  canonicalPath: string;
  priority: number;
  caseSensitive: boolean;
}

export interface LinkifyOptions {
  /** Đường dẫn chuẩn của chính trang hiện tại (VD: `/bai-viet-a` hoặc `/case-study/vinamilk`), để chặn self-link. */
  selfPath: string;
  lang: LinkLang;
  maxLinksPerDoc?: number;
  maxLinksPerBlock?: number;
  /** Các đường dẫn chuẩn đã xuất hiện sẵn (nếu muốn dùng chung ngân sách qua nhiều block HTML của cùng 1 trang). */
  seenTargets?: Set<string>;
}

export interface LinkifyResult {
  html: string;
  linksAdded: number;
  targets: string[];
}

export interface LexiconSourceData {
  categories: Array<{ slug: string; name: string; nameEn?: string; nameZh?: string }>;
  tools: Array<{ slug: string; name: string; isAiTool?: boolean; featured?: boolean }>;
  caseStudies: Array<{ slug: string; brand: string; outcome?: string }>;
  agencies: Array<{ slug: string; name: string; featured?: boolean }>;
}

const VN_DIACRITIC_RE =
  /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđÀÁẠẢÃÂẦẤẬẨẪĂẰẮẶẲẴÈÉẸẺẼÊỀẾỆỂỄÌÍỊỈĨÒÓỌỎÕÔỒỐỘỔỖƠỜỚỢỞỠÙÚỤỦŨƯỪỨỰỬỮỲÝỴỶỸĐ]/;
const CJK_RE = /[\u4e00-\u9fff]/;

/**
 * Danh sách từ đơn đa nghĩa / từ tiếng Anh hoặc tiếng Việt quá phổ thông,
 * tuyệt đối không tự động gắn link để tránh false-positive.
 */
export const AMBIGUOUS_STOPLIST = new Set<string>([
  'act', 'age', 'aim', 'air', 'all', 'amp', 'app', 'arc', 'art', 'ask', 'auto',
  'base', 'beam', 'beat', 'beta', 'bing', 'bit', 'blog', 'bold', 'bolt', 'book', 'boost', 'box', 'brand', 'brief', 'buzz',
  'call', 'camp', 'card', 'care', 'cart', 'case', 'cast', 'chat', 'check', 'chip', 'clear', 'click', 'clip', 'clock', 'close', 'cloud', 'club', 'code', 'coin', 'color', 'com', 'come', 'connect', 'content', 'continue', 'copy', 'core', 'cost', 'count', 'craft', 'create', 'crew', 'crop', 'cross', 'crowd', 'cube', 'cue', 'curve',
  'dash', 'data', 'date', 'deal', 'deck', 'deep', 'demo', 'desk', 'dev', 'dial', 'digital', 'direct', 'doc', 'docs', 'done', 'dot', 'draft', 'draw', 'drip', 'drive', 'drop', 'dual', 'duck',
  'echo', 'edge', 'edit', 'email', 'end', 'engage', 'epic', 'era', 'eval', 'event', 'ever', 'excel', 'exit', 'expo', 'eye',
  'face', 'fact', 'fair', 'fast', 'feed', 'feel', 'file', 'fill', 'film', 'find', 'fine', 'fire', 'firm', 'first', 'fit', 'fix', 'flag', 'flare', 'flash', 'flat', 'flex', 'flip', 'float', 'flow', 'flux', 'fly', 'focus', 'fold', 'font', 'form', 'frame', 'free', 'fresh', 'front', 'fuel', 'full', 'fun', 'fund', 'funnel', 'fuse', 'future',
  'gain', 'game', 'gate', 'gear', 'gem', 'gen', 'get', 'gift', 'gist', 'give', 'glide', 'global', 'glow', 'glue', 'goal', 'gold', 'good', 'grab', 'grade', 'grain', 'graph', 'grid', 'grip', 'group', 'grow', 'growth', 'guard', 'guide', 'guru',
  'hack', 'halo', 'hand', 'hash', 'have', 'head', 'heal', 'hear', 'heat', 'help', 'hero', 'hive', 'hold', 'home', 'hook', 'hop', 'hope', 'host', 'hot', 'hour', 'house', 'hub', 'hue', 'human', 'hunt', 'hype',
  'icon', 'idea', 'idle', 'image', 'impact', 'inbox', 'index', 'info', 'ink', 'input', 'insight', 'instant', 'intel', 'into', 'item',
  'jam', 'jan', 'jet', 'join', 'joy', 'jump', 'just',
  'keep', 'key', 'kick', 'kind', 'king', 'kit', 'kite', 'know',
  'lab', 'labs', 'label', 'land', 'lane', 'last', 'launch', 'layer', 'lead', 'leads', 'leaf', 'lean', 'leap', 'learn', 'lens', 'level', 'life', 'lift', 'light', 'like', 'line', 'link', 'links', 'list', 'lite', 'live', 'load', 'local', 'lock', 'log', 'logic', 'logo', 'look', 'loop', 'loud', 'love', 'luck', 'lumen', 'luna',
  'made', 'magic', 'mail', 'main', 'make', 'maker', 'map', 'maps', 'mark', 'market', 'marketing', 'mass', 'match', 'mate', 'max', 'maze', 'mean', 'media', 'meet', 'mega', 'meme', 'memo', 'menu', 'merge', 'mesh', 'meta', 'meter', 'metric', 'micro', 'mind', 'mine', 'mini', 'mint', 'mirror', 'miss', 'mix', 'mobile', 'mock', 'mode', 'model', 'modern', 'mojo', 'mono', 'mood', 'moon', 'more', 'most', 'motion', 'move', 'multi', 'muse', 'music',
  'name', 'nano', 'native', 'near', 'neat', 'need', 'neon', 'nest', 'net', 'network', 'new', 'news', 'next', 'nice', 'niche', 'node', 'noise', 'none', 'noon', 'norm', 'north', 'note', 'notes', 'nova', 'now',
  'oasis', 'ocean', 'offer', 'office', 'omni', 'once', 'one', 'online', 'only', 'open', 'ops', 'opt', 'orbit', 'order', 'origin', 'other', 'out', 'outline', 'output', 'over', 'owl',
  'pace', 'pack', 'pad', 'page', 'pages', 'paid', 'pair', 'palm', 'panel', 'paper', 'para', 'park', 'part', 'party', 'pass', 'past', 'patch', 'path', 'pause', 'pay', 'peak', 'pearl', 'peek', 'peer', 'pen', 'people', 'perk', 'phase', 'phone', 'photo', 'pick', 'piece', 'pilot', 'pin', 'pine', 'ping', 'pipe', 'pitch', 'pixel', 'place', 'plain', 'plan', 'plane', 'plant', 'plate', 'play', 'plot', 'plug', 'plus', 'pocket', 'pod', 'point', 'poll', 'poly', 'pond', 'pool', 'pop', 'port', 'portal', 'pose', 'post', 'posts', 'power', 'press', 'price', 'prime', 'print', 'prism', 'pro', 'probe', 'prod', 'product', 'profit', 'project', 'promo', 'prompt', 'proof', 'prop', 'proto', 'prove', 'proxy', 'public', 'pull', 'pulse', 'pump', 'punch', 'pure', 'push',
  'quad', 'quant', 'query', 'quest', 'queue', 'quick', 'quiet', 'quill', 'quip', 'quiz', 'quote',
  'race', 'radar', 'radio', 'rail', 'rain', 'raise', 'rally', 'ramp', 'range', 'rank', 'rapid', 'rare', 'rate', 'ratio', 'raw', 'ray', 'reach', 'react', 'read', 'ready', 'real', 'realm', 'reap', 'recall', 'record', 'red', 'reel', 'refer', 'relay', 'remix', 'render', 'rent', 'reply', 'report', 'reset', 'rest', 'retail', 'retro', 'rev', 'review', 'reward', 'rich', 'ride', 'rift', 'right', 'ring', 'ripple', 'rise', 'risk', 'river', 'road', 'roam', 'roast', 'rocket', 'role', 'roll', 'room', 'root', 'rope', 'rose', 'round', 'route', 'row', 'royal', 'ruby', 'rule', 'run', 'rush',
  'safe', 'sage', 'sail', 'sale', 'sales', 'salt', 'same', 'sample', 'sand', 'save', 'scale', 'scan', 'scene', 'scope', 'score', 'scout', 'scrap', 'screen', 'scribe', 'script', 'scroll', 'sea', 'seal', 'search', 'seat', 'second', 'secret', 'sector', 'seed', 'seek', 'seem', 'segment', 'select', 'self', 'sell', 'send', 'sense', 'seo', 'series', 'serve', 'server', 'service', 'set', 'setup', 'seven', 'shade', 'shadow', 'shape', 'share', 'shark', 'sharp', 'sheet', 'shelf', 'shell', 'shield', 'shift', 'shine', 'ship', 'shock', 'shop', 'short', 'shot', 'show', 'side', 'sight', 'sign', 'signal', 'silk', 'silver', 'simple', 'since', 'single', 'site', 'sites', 'size', 'sketch', 'skill', 'skim', 'skin', 'skip', 'sky', 'slack', 'slate', 'slice', 'slide', 'slides', 'slim', 'sling', 'slip', 'slot', 'slow', 'small', 'smart', 'smash', 'smile', 'smith', 'smoke', 'smooth', 'snap', 'snip', 'snow', 'soar', 'social', 'soft', 'soil', 'solar', 'solid', 'solo', 'solve', 'some', 'sonar', 'song', 'soon', 'sort', 'soul', 'sound', 'source', 'south', 'space', 'span', 'spare', 'spark', 'speak', 'spec', 'speed', 'spell', 'spend', 'sphere', 'spice', 'spike', 'spin', 'spirit', 'split', 'spoke', 'spot', 'spray', 'spread', 'spring', 'sprint', 'sprout', 'spur', 'squad', 'square', 'stack', 'staff', 'stage', 'stamp', 'stand', 'star', 'stars', 'start', 'stat', 'state', 'static', 'stats', 'status', 'stay', 'steady', 'steam', 'steel', 'steer', 'stem', 'step', 'steps', 'stick', 'still', 'stitch', 'stock', 'stone', 'stop', 'store', 'storm', 'story', 'strap', 'straw', 'stream', 'street', 'stride', 'strike', 'string', 'strip', 'stripe', 'stroke', 'strong', 'studio', 'study', 'stuff', 'style', 'sub', 'suite', 'sum', 'summit', 'sun', 'super', 'supply', 'sure', 'surf', 'surge', 'survey', 'swap', 'swarm', 'sway', 'sweep', 'sweet', 'swell', 'swift', 'swim', 'swing', 'swipe', 'switch', 'sync', 'system',
  'tab', 'table', 'tabs', 'tack', 'tact', 'tag', 'tags', 'tail', 'take', 'tale', 'talk', 'tall', 'tame', 'tap', 'tape', 'target', 'task', 'tasks', 'taste', 'tax', 'teach', 'team', 'teams', 'tear', 'tech', 'tell', 'temp', 'tempo', 'ten', 'tend', 'tent', 'term', 'terms', 'terra', 'test', 'tests', 'text', 'thank', 'that', 'theme', 'then', 'there', 'they', 'thick', 'thin', 'thing', 'think', 'third', 'this', 'thread', 'three', 'thrive', 'throw', 'thumb', 'tick', 'ticket', 'tide', 'tidy', 'tier', 'tiger', 'tight', 'tile', 'tilt', 'time', 'timer', 'tiny', 'tip', 'tips', 'title', 'toast', 'today', 'toggle', 'token', 'told', 'toll', 'tone', 'tool', 'tools', 'top', 'topic', 'torch', 'total', 'touch', 'tough', 'tour', 'tower', 'town', 'trace', 'track', 'trade', 'traffic', 'trail', 'train', 'trait', 'trap', 'trash', 'travel', 'tray', 'tread', 'treat', 'tree', 'trek', 'trend', 'trends', 'trial', 'tribe', 'trick', 'trim', 'trio', 'trip', 'true', 'trust', 'truth', 'try', 'tube', 'tuck', 'tune', 'turbo', 'turn', 'tutor', 'tweak', 'tweet', 'twice', 'twig', 'twin', 'twist', 'two', 'type',
  'ultra', 'under', 'undo', 'unify', 'union', 'unit', 'unite', 'unity', 'up', 'update', 'upload', 'upper', 'upside', 'urban', 'urge', 'url', 'use', 'user', 'users', 'util',
  'vague', 'valid', 'valley', 'valor', 'value', 'valve', 'van', 'vapor', 'vary', 'vast', 'vault', 'vector', 'veil', 'vein', 'velvet', 'vendor', 'vent', 'venue', 'verb', 'verge', 'verify', 'verse', 'version', 'very', 'vest', 'vet', 'vibe', 'video', 'view', 'views', 'vigor', 'villa', 'vine', 'vinyl', 'viral', 'virtue', 'vision', 'visit', 'vista', 'visual', 'vital', 'vivid', 'vocal', 'voice', 'void', 'volt', 'volume', 'vote', 'vouch', 'vow', 'voyage',
  'wade', 'wage', 'wagon', 'waist', 'wait', 'wake', 'walk', 'wall', 'wallet', 'wand', 'want', 'ward', 'warm', 'warn', 'warp', 'wash', 'waste', 'watch', 'water', 'watt', 'wave', 'waves', 'wax', 'way', 'ways', 'weak', 'wealth', 'wear', 'weave', 'web', 'wedge', 'week', 'weigh', 'weight', 'weird', 'well', 'west', 'wet', 'whale', 'what', 'wheat', 'wheel', 'when', 'where', 'which', 'while', 'whip', 'whirl', 'whisper', 'white', 'whole', 'why', 'wick', 'wide', 'width', 'wife', 'wild', 'will', 'win', 'wind', 'window', 'wine', 'wing', 'wink', 'winner', 'winter', 'wipe', 'wire', 'wise', 'wish', 'wit', 'with', 'witty', 'wolf', 'woman', 'wonder', 'wood', 'wool', 'word', 'words', 'work', 'works', 'world', 'worm', 'worry', 'worse', 'worst', 'worth', 'would', 'wound', 'wrap', 'wrath', 'wreck', 'wrist', 'write', 'writer', 'wrong',
  'yard', 'yarn', 'year', 'years', 'yeast', 'yell', 'yellow', 'yes', 'yet', 'yield', 'yoga', 'yoke', 'young', 'your', 'youth',
  'zeal', 'zebra', 'zen', 'zenith', 'zero', 'zest', 'zig', 'zinc', 'zing', 'zip', 'zone', 'zoom',
  // Vietnamese generic terms
  'cong cu', 'bai viet', 'thuong hieu', 'thi truong', 'khach hang', 'noi dung', 'chien luoc', 'quang cao', 'du lieu', 'doanh nghiep',
]);

/**
 * Các khái niệm trụ cột (Strategic Pillar Concepts) trỏ về các trang Hub / Lab / Chuyên mục cốt lõi.
 * Đảm bảo đủ 3 phiên bản thuần ngôn ngữ: vi, en, zh.
 */
const STRATEGIC_CONCEPTS: Record<LinkLang, EntityLexiconEntry[]> = {
  vi: [
    { term: 'Semantic SEO', canonicalPath: '/category/seo-content-marketing', priority: 100, caseSensitive: false },
    { term: 'Topic Cluster', canonicalPath: '/category/seo-content-marketing', priority: 100, caseSensitive: false },
    { term: 'Content Marketing', canonicalPath: '/category/seo-content-marketing', priority: 95, caseSensitive: false },
    { term: 'Google Analytics 4', canonicalPath: '/category/do-luong-marketing', priority: 100, caseSensitive: false },
    { term: 'đo lường marketing', canonicalPath: '/category/do-luong-marketing', priority: 95, caseSensitive: false },
    { term: 'phân tích dữ liệu marketing', canonicalPath: '/category/do-luong-marketing', priority: 95, caseSensitive: false },
    { term: 'AI Marketing', canonicalPath: '/category/ai-marketing', priority: 95, caseSensitive: false },
    { term: 'tự động hóa marketing', canonicalPath: '/category/ai-marketing', priority: 95, caseSensitive: false },
    { term: 'Marketing Automation', canonicalPath: '/category/ai-marketing', priority: 95, caseSensitive: false },
    { term: 'Consumer Insight', canonicalPath: '/category/nghien-cuu-thi-truong', priority: 95, caseSensitive: false },
    { term: 'nghiên cứu thị trường', canonicalPath: '/category/nghien-cuu-thi-truong', priority: 95, caseSensitive: false },
    { term: 'hành vi khách hàng', canonicalPath: '/category/thuong-hieu-hanh-vi-khach-hang', priority: 95, caseSensitive: false },
    { term: 'tài sản thương hiệu', canonicalPath: '/category/thuong-hieu-hanh-vi-khach-hang', priority: 95, caseSensitive: false },
    { term: 'định vị thương hiệu', canonicalPath: '/category/thuong-hieu-hanh-vi-khach-hang', priority: 95, caseSensitive: false },
    { term: 'chiến lược STP', canonicalPath: '/mo-phong-marketing/chien-luoc-stp-4p', priority: 98, caseSensitive: false },
    { term: 'mô hình STP', canonicalPath: '/mo-phong-marketing/chien-luoc-stp-4p', priority: 98, caseSensitive: false },
    { term: 'định giá tâm lý', canonicalPath: '/mo-phong-marketing/dinh-gia-tam-ly', priority: 98, caseSensitive: false },
    { term: 'Price Anchoring', canonicalPath: '/mo-phong-marketing/dinh-gia-tam-ly', priority: 98, caseSensitive: false },
    { term: 'phân bổ ngân sách', canonicalPath: '/mo-phong-marketing/ngan-sach-da-kenh', priority: 96, caseSensitive: false },
    { term: 'A/B Testing', canonicalPath: '/mo-phong-marketing/crm-giu-chan-ab-test', priority: 96, caseSensitive: false },
    { term: 'thử nghiệm A/B', canonicalPath: '/mo-phong-marketing/crm-giu-chan-ab-test', priority: 96, caseSensitive: false },
    { term: 'giữ chân khách hàng', canonicalPath: '/category/crm-trai-nghiem-khach-hang', priority: 94, caseSensitive: false },
    { term: 'trải nghiệm khách hàng', canonicalPath: '/category/crm-trai-nghiem-khach-hang', priority: 94, caseSensitive: false },
    { term: 'Social Media Marketing', canonicalPath: '/category/social-video-marketing', priority: 94, caseSensitive: false },
    { term: 'Video Marketing', canonicalPath: '/category/social-video-marketing', priority: 94, caseSensitive: false },
    { term: 'Livestream Commerce', canonicalPath: '/mo-phong-marketing/san-tmdt-livestream', priority: 96, caseSensitive: false },
    { term: 'thương mại điện tử', canonicalPath: '/thi-truong/thuong-mai-dien-tu', priority: 92, caseSensitive: false },
    { term: 'xu hướng tìm kiếm', canonicalPath: '/thi-truong/xu-huong-tim-kiem', priority: 92, caseSensitive: false },
    { term: 'Case Study Marketing', canonicalPath: '/case-study', priority: 92, caseSensitive: false },
    { term: 'Sàn Công cụ Martech', canonicalPath: '/cong-cu', priority: 92, caseSensitive: false },
    { term: 'Sàn AI Tools', canonicalPath: '/ai-tools', priority: 92, caseSensitive: false },
    { term: 'Sàn Agency', canonicalPath: '/san-agency', priority: 92, caseSensitive: false },
    { term: 'Thư viện Sách Marketing', canonicalPath: '/thu-vien-sach', priority: 92, caseSensitive: false },
  ],
  en: [
    { term: 'Semantic SEO', canonicalPath: '/category/seo-content-marketing', priority: 100, caseSensitive: false },
    { term: 'Topic Cluster', canonicalPath: '/category/seo-content-marketing', priority: 100, caseSensitive: false },
    { term: 'Content Marketing', canonicalPath: '/category/seo-content-marketing', priority: 95, caseSensitive: false },
    { term: 'Google Analytics 4', canonicalPath: '/category/do-luong-marketing', priority: 100, caseSensitive: false },
    { term: 'Marketing Analytics', canonicalPath: '/category/do-luong-marketing', priority: 95, caseSensitive: false },
    { term: 'AI Marketing', canonicalPath: '/category/ai-marketing', priority: 95, caseSensitive: false },
    { term: 'Marketing Automation', canonicalPath: '/category/ai-marketing', priority: 95, caseSensitive: false },
    { term: 'Consumer Insight', canonicalPath: '/category/nghien-cuu-thi-truong', priority: 95, caseSensitive: false },
    { term: 'Market Research', canonicalPath: '/category/nghien-cuu-thi-truong', priority: 95, caseSensitive: false },
    { term: 'Brand Positioning', canonicalPath: '/category/thuong-hieu-hanh-vi-khach-hang', priority: 95, caseSensitive: false },
    { term: 'Brand Equity', canonicalPath: '/category/thuong-hieu-hanh-vi-khach-hang', priority: 95, caseSensitive: false },
    { term: 'Consumer Behavior', canonicalPath: '/category/thuong-hieu-hanh-vi-khach-hang', priority: 95, caseSensitive: false },
    { term: 'STP Framework', canonicalPath: '/mo-phong-marketing/chien-luoc-stp-4p', priority: 98, caseSensitive: false },
    { term: 'Psychological Pricing', canonicalPath: '/mo-phong-marketing/dinh-gia-tam-ly', priority: 98, caseSensitive: false },
    { term: 'Price Anchoring', canonicalPath: '/mo-phong-marketing/dinh-gia-tam-ly', priority: 98, caseSensitive: false },
    { term: 'Budget Allocation', canonicalPath: '/mo-phong-marketing/ngan-sach-da-kenh', priority: 96, caseSensitive: false },
    { term: 'A/B Testing', canonicalPath: '/mo-phong-marketing/crm-giu-chan-ab-test', priority: 96, caseSensitive: false },
    { term: 'Customer Retention', canonicalPath: '/category/crm-trai-nghiem-khach-hang', priority: 94, caseSensitive: false },
    { term: 'Customer Experience', canonicalPath: '/category/crm-trai-nghiem-khach-hang', priority: 94, caseSensitive: false },
    { term: 'Social Media Marketing', canonicalPath: '/category/social-video-marketing', priority: 94, caseSensitive: false },
    { term: 'Video Marketing', canonicalPath: '/category/social-video-marketing', priority: 94, caseSensitive: false },
    { term: 'Livestream Commerce', canonicalPath: '/mo-phong-marketing/san-tmdt-livestream', priority: 96, caseSensitive: false },
    { term: 'Paid Advertising', canonicalPath: '/category/quang-cao-b2b-tang-truong', priority: 94, caseSensitive: false },
    { term: 'Search Trends', canonicalPath: '/thi-truong/xu-huong-tim-kiem', priority: 92, caseSensitive: false },
    { term: 'Marketing Simulator', canonicalPath: '/mo-phong-marketing', priority: 92, caseSensitive: false },
  ],
  zh: [
    { term: 'Semantic SEO', canonicalPath: '/category/seo-content-marketing', priority: 100, caseSensitive: false },
    { term: 'Topic Cluster', canonicalPath: '/category/seo-content-marketing', priority: 100, caseSensitive: false },
    { term: '内容营销', canonicalPath: '/category/seo-content-marketing', priority: 95, caseSensitive: false },
    { term: 'Google Analytics 4', canonicalPath: '/category/do-luong-marketing', priority: 100, caseSensitive: false },
    { term: '营销数据分析', canonicalPath: '/category/do-luong-marketing', priority: 95, caseSensitive: false },
    { term: 'AI 营销', canonicalPath: '/category/ai-marketing', priority: 95, caseSensitive: false },
    { term: '营销自动化', canonicalPath: '/category/ai-marketing', priority: 95, caseSensitive: false },
    { term: '消费者洞察', canonicalPath: '/category/nghien-cuu-thi-truong', priority: 95, caseSensitive: false },
    { term: '市场调研', canonicalPath: '/category/nghien-cuu-thi-truong', priority: 95, caseSensitive: false },
    { term: '品牌定位', canonicalPath: '/category/thuong-hieu-hanh-vi-khach-hang', priority: 95, caseSensitive: false },
    { term: '品牌资产', canonicalPath: '/category/thuong-hieu-hanh-vi-khach-hang', priority: 95, caseSensitive: false },
    { term: '消费者行为', canonicalPath: '/category/thuong-hieu-hanh-vi-khach-hang', priority: 95, caseSensitive: false },
    { term: 'STP 战略', canonicalPath: '/mo-phong-marketing/chien-luoc-stp-4p', priority: 98, caseSensitive: false },
    { term: '心理定价', canonicalPath: '/mo-phong-marketing/dinh-gia-tam-ly', priority: 98, caseSensitive: false },
    { term: '预算分配', canonicalPath: '/mo-phong-marketing/ngan-sach-da-kenh', priority: 96, caseSensitive: false },
    { term: 'A/B 测试', canonicalPath: '/mo-phong-marketing/crm-giu-chan-ab-test', priority: 96, caseSensitive: false },
    { term: '客户留存', canonicalPath: '/category/crm-trai-nghiem-khach-hang', priority: 94, caseSensitive: false },
    { term: '客户体验', canonicalPath: '/category/crm-trai-nghiem-khach-hang', priority: 94, caseSensitive: false },
    { term: '社交媒体营销', canonicalPath: '/category/social-video-marketing', priority: 94, caseSensitive: false },
    { term: '直播电商', canonicalPath: '/mo-phong-marketing/san-tmdt-livestream', priority: 96, caseSensitive: false },
  ],
};

export function normalizeCanonicalPath(href: string): string {
  const withoutHash = href.split('#')[0];
  const withoutQuery = withoutHash.split('?')[0].trim();
  if (!withoutQuery.startsWith('/')) return '';
  let p = withoutQuery.replace(/^\/(en|zh)(?=\/|$)/, '') || '/';
  if (p.length > 1 && p.endsWith('/')) p = p.slice(0, -1);
  return p;
}

export function localizeInternalPath(canonicalPath: string, lang: LinkLang): string {
  const clean = normalizeCanonicalPath(canonicalPath);
  if (!clean) return '/';
  if (lang === 'en') return clean === '/' ? '/en' : `/en${clean}`;
  if (lang === 'zh') return clean === '/' ? '/zh' : `/zh${clean}`;
  return clean;
}

/** Kiểm tra độ thuần ngôn ngữ của 1 term trước khi nạp vào từ điển ngôn ngữ đó. */
export function isTermPureForLang(term: string, lang: LinkLang): boolean {
  if (!term) return false;
  if (lang === 'en') {
    return !VN_DIACRITIC_RE.test(term) && !CJK_RE.test(term);
  }
  if (lang === 'zh') {
    return !VN_DIACRITIC_RE.test(term);
  }
  // vi: không chứa ký tự Hán
  return !CJK_RE.test(term);
}

/** Tách tên ngắn sạch cho công cụ / thương hiệu trước dấu `:`, `(`, `—`, ` - `. */
function extractShortEntityName(raw: string): string {
  const trimmed = raw
    .split(/\s*(?:[:—–|]|\s-\s|\()\s*/)[0]
    .replace(/\s+/g, ' ')
    .trim();
  return trimmed;
}

function isValidEntityTerm(term: string, minLen: number, lang: LinkLang): boolean {
  if (!term) return false;
  const hasCjk = CJK_RE.test(term);
  if (hasCjk) {
    if (term.length < 3) return false;
  } else if (term.length < minLen) {
    return false;
  }
  if (!isTermPureForLang(term, lang)) return false;
  if (/^\d[\d.,\s%+-]*$/.test(term)) return false;
  const norm = normalizeVietnamese(term).trim();
  if (!norm || AMBIGUOUS_STOPLIST.has(norm)) return false;
  return true;
}

function shouldBeCaseSensitive(term: string): boolean {
  if (CJK_RE.test(term)) return false;
  const words = term.trim().split(/\s+/);
  if (words.length > 1) return false;
  // 1 từ ngắn <= 5 ký tự hoặc có chữ hoa giữa (VD: GA4, GTM, n8n, HubSpot, Semrush, ChatGPT, vLLM, Dify)
  if (term.length <= 5) return true;
  if (/[a-z][A-Z]|[A-Z]{2,}/.test(term)) return true;
  return false;
}

/**
 * Bước 2.1: Xây dựng Từ điển Thực thể (Entity Lexicon) cho ngôn ngữ đích.
 * Tự động mở rộng khi có thêm bài viết, công cụ, case study hoặc agency mới.
 */
export function buildEntityLexicon(sources: LexiconSourceData, lang: LinkLang): EntityLexiconEntry[] {
  const bestByKey = new Map<string, EntityLexiconEntry>();

  const register = (entry: EntityLexiconEntry) => {
    const key = entry.term.toLowerCase();
    const existing = bestByKey.get(key);
    if (!existing || entry.priority > existing.priority) {
      bestByKey.set(key, entry);
    }
  };

  // 1. Strategic Concepts
  for (const item of STRATEGIC_CONCEPTS[lang]) {
    if (isTermPureForLang(item.term, lang)) {
      register(item);
    }
  }

  // 2. Taxonomy Hubs (Categories >= 6 chars)
  for (const cat of sources.categories) {
    const rawName = lang === 'zh' ? cat.nameZh || cat.nameEn : lang === 'en' ? cat.nameEn : cat.name;
    if (!rawName) continue;
    const clean = rawName.trim();
    if (isValidEntityTerm(clean, 6, lang)) {
      register({
        term: clean,
        canonicalPath: `/category/${cat.slug}`,
        priority: 85,
        caseSensitive: false,
      });
    }
  }

  // 3. Tools & AI Tools (ưu tiên công cụ featured và tên riêng rõ ràng)
  // Sắp xếp ổn định để Martech tool ưu tiên khi trùng tên ngắn với AI tool hoặc theo featured.
  const orderedTools = [...sources.tools].sort((a, b) => {
    if (Boolean(b.featured) !== Boolean(a.featured)) return b.featured ? 1 : -1;
    if (Boolean(a.isAiTool) !== Boolean(b.isAiTool)) return a.isAiTool ? 1 : -1;
    return a.slug.localeCompare(b.slug);
  });
  for (const tool of orderedTools) {
    const shortName = extractShortEntityName(tool.name);
    if (!isValidEntityTerm(shortName, 3, lang)) continue;
    const href = tool.isAiTool ? `/ai-tools/${tool.slug}` : `/cong-cu/${tool.slug}`;
    register({
      term: shortName,
      canonicalPath: href,
      priority: tool.featured ? 78 : 70,
      caseSensitive: shouldBeCaseSensitive(shortName),
    });
  }

  // 4. Flagship Case Studies (brand names >= 4 chars)
  for (const cs of sources.caseStudies) {
    const brand = extractShortEntityName(cs.brand);
    if (!isValidEntityTerm(brand, 4, lang)) continue;
    register({
      term: brand,
      canonicalPath: `/case-study/${cs.slug}`,
      priority: cs.outcome === 'iconic_success' ? 66 : 60,
      caseSensitive: shouldBeCaseSensitive(brand),
    });
  }

  // 5. Featured Agencies (name >= 4 chars)
  for (const ag of sources.agencies) {
    if (!ag.featured) continue;
    const shortName = extractShortEntityName(ag.name);
    if (!isValidEntityTerm(shortName, 4, lang)) continue;
    register({
      term: shortName,
      canonicalPath: `/san-agency/${ag.slug}`,
      priority: 55,
      caseSensitive: shouldBeCaseSensitive(shortName),
    });
  }

  return [...bestByKey.values()];
}

export interface TrieNode {
  children: Map<string, TrieNode>;
  entry?: EntityLexiconEntry;
}

/** Bước 2.2: Xây dựng Cây tiền tố (Longest-Match-First Trie). */
export function buildEntityTrie(entries: EntityLexiconEntry[]): TrieNode {
  const root: TrieNode = { children: new Map() };
  for (const entry of entries) {
    const lower = entry.term.toLowerCase();
    let node = root;
    for (let i = 0; i < lower.length; i++) {
      const ch = lower[i];
      let next = node.children.get(ch);
      if (!next) {
        next = { children: new Map() };
        node.children.set(ch, next);
      }
      node = next;
    }
    if (!node.entry || entry.priority > node.entry.priority) {
      node.entry = entry;
    }
  }
  return root;
}

function isWordChar(ch: string | undefined): boolean {
  if (!ch) return false;
  return /[\p{L}\p{N}_]/u.test(ch) && !CJK_RE.test(ch);
}

function hasValidBoundaries(text: string, start: number, end: number, matched: string): boolean {
  const isCjkTerm = CJK_RE.test(matched);
  const prev = start > 0 ? text[start - 1] : undefined;
  const next = end < text.length ? text[end] : undefined;

  // Chặn URL, email, cờ lệnh CLI, tiền tố gạch nối
  if (prev === '/' || prev === '@' || prev === '-' || prev === '.') return false;
  if (!isCjkTerm && isWordChar(prev)) return false;

  if (next === '/' || next === '@' || next === '-') return false;
  if (!isCjkTerm && isWordChar(next)) return false;

  // Dấu chấm sau từ: cho phép kết thúc câu ("cài đặt GA4."), chặn tên miền/file ("canva.com", "script.py")
  if (next === '.') {
    const afterDot = end + 1 < text.length ? text[end + 1] : undefined;
    if (afterDot && /[\p{L}\p{N}]/u.test(afterDot)) return false;
  }

  return true;
}

const ALLOWED_CONTAINER_TAGS = new Set(['p', 'li', 'dd']);
const FORBIDDEN_TAGS = new Set([
  'a', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
  'code', 'pre', 'kbd', 'script', 'style', 'button',
  'strong', 'b', 'th', 'dt', 'figcaption', 'textarea', 'svg',
]);
const VOID_TAGS = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'param', 'source', 'track', 'wbr']);
const HTML_TOKEN_RE = /<!--[\s\S]*?-->|<\/?[a-zA-Z][^>]*>|[^<]+/g;
const HREF_ATTR_RE = /\bhref\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i;

function escapeAttr(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

/**
 * Bước 2.3: Bộ phân tích HTML an toàn & Ngân sách Liên kết (AST-Safe Scanner + Anti-Spam Budget).
 * Không bao giờ phá vỡ thẻ HTML, không gắn vào heading/code/strong/anchor, không self-link, không lặp đích.
 */
export function linkifyHtml(html: string, trie: TrieNode, options: LinkifyOptions): LinkifyResult {
  if (!html || trie.children.size === 0) {
    return { html, linksAdded: 0, targets: [] };
  }

  const maxLinksPerDoc = options.maxLinksPerDoc ?? 4;
  const maxLinksPerBlock = options.maxLinksPerBlock ?? 2;
  const selfCanonical = normalizeCanonicalPath(options.selfPath);

  const seenTargets = options.seenTargets ?? new Set<string>();
  if (selfCanonical) seenTargets.add(selfCanonical);

  const tokens = html.match(HTML_TOKEN_RE);
  if (!tokens) return { html, linksAdded: 0, targets: [] };

  // Quét trước mọi <a href="/..."> đã có sẵn trong HTML để tránh gắn trùng đích.
  for (const tok of tokens) {
    if (tok.startsWith('<a') || tok.startsWith('<A')) {
      const m = tok.match(HREF_ATTR_RE);
      const rawHref = m?.[1] ?? m?.[2] ?? m?.[3] ?? '';
      const norm = normalizeCanonicalPath(rawHref);
      if (norm) seenTargets.add(norm);
    }
  }

  let allowedDepth = 0;
  let forbiddenDepth = 0;
  let docLinks = 0;
  let blockLinks = 0;
  const addedTargets: string[] = [];
  const out: string[] = [];

  for (const token of tokens) {
    if (token.startsWith('<!--')) {
      out.push(token);
      continue;
    }

    if (token.startsWith('<')) {
      const isClosing = token.startsWith('</');
      const isSelfClosing = token.endsWith('/>');
      const tagMatch = token.match(/^<\/?\s*([a-zA-Z0-9-]+)/);
      const tagName = tagMatch ? tagMatch[1].toLowerCase() : '';

      if (!isSelfClosing && !VOID_TAGS.has(tagName)) {
        if (isClosing) {
          if (ALLOWED_CONTAINER_TAGS.has(tagName)) {
            allowedDepth = Math.max(0, allowedDepth - 1);
            if (allowedDepth === 0) blockLinks = 0;
          }
          if (FORBIDDEN_TAGS.has(tagName)) {
            forbiddenDepth = Math.max(0, forbiddenDepth - 1);
          }
        } else {
          if (ALLOWED_CONTAINER_TAGS.has(tagName)) {
            if (allowedDepth === 0) blockLinks = 0;
            allowedDepth += 1;
          }
          if (FORBIDDEN_TAGS.has(tagName)) {
            forbiddenDepth += 1;
          }
        }
      }
      out.push(token);
      continue;
    }

    // Text node
    if (allowedDepth <= 0 || forbiddenDepth > 0 || docLinks >= maxLinksPerDoc || blockLinks >= maxLinksPerBlock) {
      out.push(token);
      continue;
    }

    const lower = token.toLowerCase();
    let result = '';
    let cursor = 0;
    let i = 0;

    while (i < token.length && docLinks < maxLinksPerDoc && blockLinks < maxLinksPerBlock) {
      // Bỏ qua HTML entities (&amp;, &quot;, &#39;, ...)
      if (token[i] === '&') {
        const semi = token.indexOf(';', i + 1);
        if (semi !== -1 && semi - i <= 12 && /^&[a-zA-Z0-9#]+;$/.test(token.slice(i, semi + 1))) {
          i = semi + 1;
          continue;
        }
      }

      const firstNode = trie.children.get(lower[i]);
      if (!firstNode) {
        i += 1;
        continue;
      }

      // Đi sâu nhất có thể trong Trie (Longest-Match-First)
      let node: TrieNode | undefined = firstNode;
      let j = i;
      let bestMatch: { end: number; entry: EntityLexiconEntry } | null = null;

      while (node && j < token.length) {
        if (node.entry) {
          const end = j + 1;
          const rawSlice = token.slice(i, end);
          const caseOk = !node.entry.caseSensitive || rawSlice === node.entry.term;
          if (
            caseOk &&
            !seenTargets.has(node.entry.canonicalPath) &&
            hasValidBoundaries(token, i, end, rawSlice)
          ) {
            bestMatch = { end, entry: node.entry };
          }
        }
        j += 1;
        node = j < token.length ? node.children.get(lower[j]) : undefined;
      }

      if (bestMatch) {
        const { end, entry } = bestMatch;
        const rawSlice = token.slice(i, end);
        const localizedHref = localizeInternalPath(entry.canonicalPath, options.lang);
        result += token.slice(cursor, i);
        result += `<a href="${escapeAttr(localizedHref)}" data-internal-link="true" class="m2s-internal-link">${rawSlice}</a>`;
        seenTargets.add(entry.canonicalPath);
        addedTargets.push(entry.canonicalPath);
        docLinks += 1;
        blockLinks += 1;
        cursor = end;
        i = end;
      } else {
        i += 1;
      }
    }

    result += token.slice(cursor);
    out.push(result);
  }

  return {
    html: out.join(''),
    linksAdded: docLinks,
    targets: addedTargets,
  };
}

// ============================================================================
// TẦNG 2: TF-IDF SPARSE VECTORS + SOFT IN-DEGREE BALANCING + ZERO-ORPHAN RESCUE
// ============================================================================

const TFIDF_STOPWORDS = new Set<string>([
  // English stopwords
  'a', 'an', 'and', 'are', 'as', 'at', 'be', 'by', 'for', 'from', 'has', 'have', 'in', 'is', 'it', 'its',
  'of', 'on', 'or', 'that', 'the', 'their', 'this', 'to', 'was', 'were', 'will', 'with', 'you', 'your',
  'can', 'how', 'what', 'when', 'where', 'why', 'who', 'which', 'into', 'more', 'most', 'using', 'used',
  // Vietnamese stopwords (normalized)
  'va', 'cua', 'cho', 'voi', 'trong', 'tren', 'tai', 'tu', 'den', 've', 'la', 'cac', 'nhung', 'mot', 'nhu',
  'khi', 'de', 'co', 'khong', 'duoc', 'theo', 'qua', 'ra', 'vao', 'ban', 'ban', 'giup', 'cach', 'huong', 'dan',
  'bai', 'viet', 'chi', 'tiet', 'tong', 'hop', 'hien', 'nay', 'moi', 'nhat', 'hay', 'hon', 'rat', 'nhieu',
  'nguoi', 'dung', 'sinh', 'vien', 'hoc', 'lam', 'sao', 'nao', 'day', 'nay', 'do', 'se', 'da', 'dang',
]);

/** Băm FNV-1a 32-bit tất định trả về giá trị trong [0, 1). */
export function detHash01(a: string, b: string): number {
  const str = `${a}\0${b}`;
  let h = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0) / 0x100000000;
}

export function tokenizeForTfIdf(text: string): string[] {
  if (!text) return [];
  const norm = normalizeVietnamese(text);
  const rawTokens = norm.split(/[^a-z0-9]+/);
  const result: string[] = [];
  for (const tk of rawTokens) {
    if (tk.length < 2 || tk.length > 32) continue;
    if (/^\d+$/.test(tk)) continue;
    if (TFIDF_STOPWORDS.has(tk)) continue;
    result.push(tk);
  }
  return result;
}

export interface WeightedField {
  text: string;
  weight: number;
}

export interface TfIdfDocument {
  id: string;
  fields: WeightedField[];
}

export interface TfIdfIndex {
  vectors: Map<string, Array<[string, number]>>;
  invertedIndex: Map<string, Array<[string, number]>>;
}

/**
 * Xây vector thưa TF-IDF (top 32 đặc trưng chuẩn hóa L2) + Inverted Index.
 * Lọc từ xuất hiện ở > 60% tài liệu để loại bỏ nhiễu chung.
 */
export function buildTfIdfIndex(docs: TfIdfDocument[], maxFeatures = 32): TfIdfIndex {
  const N = docs.length;
  const tfByDoc = new Map<string, Map<string, number>>();
  const df = new Map<string, number>();

  for (const doc of docs) {
    const tf = new Map<string, number>();
    for (const field of doc.fields) {
      if (!field.text || field.weight <= 0) continue;
      const tokens = tokenizeForTfIdf(field.text);
      for (const tk of tokens) {
        tf.set(tk, (tf.get(tk) ?? 0) + field.weight);
      }
    }
    tfByDoc.set(doc.id, tf);
    for (const term of tf.keys()) {
      df.set(term, (df.get(term) ?? 0) + 1);
    }
  }

  const maxDf = N >= 10 ? Math.floor(N * 0.6) : N;
  const vectors = new Map<string, Array<[string, number]>>();
  const invertedIndex = new Map<string, Array<[string, number]>>();

  for (const doc of docs) {
    const tf = tfByDoc.get(doc.id)!;
    const weighted: Array<[string, number]> = [];
    for (const [term, count] of tf.entries()) {
      const docFreq = df.get(term) ?? 1;
      if (docFreq > maxDf) continue;
      const idf = Math.log((N + 1) / (docFreq + 1)) + 1;
      weighted.push([term, Math.log1p(count) * idf]);
    }

    weighted.sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
    const top = weighted.slice(0, maxFeatures);
    let normSq = 0;
    for (const [, w] of top) normSq += w * w;
    const norm = Math.sqrt(normSq) || 1;
    const normalized: Array<[string, number]> = top.map(([term, w]) => [term, w / norm]);
    vectors.set(doc.id, normalized);

    for (const [term, w] of normalized) {
      let posting = invertedIndex.get(term);
      if (!posting) {
        posting = [];
        invertedIndex.set(term, posting);
      }
      posting.push([doc.id, w]);
    }
  }

  return { vectors, invertedIndex };
}

export interface GraphNode {
  id: string;
  group: string;
  facets: string[];
  /** Điểm chất lượng [0, 1] (nhỏ hơn nhiều so với tương đồng ngữ nghĩa để không phá ngữ nghĩa). */
  quality?: number;
  fields: WeightedField[];
}

export interface BalancedGraphOptions {
  k: number;
  minInDegree?: number;
  lambda?: number;
  topCandidates?: number;
  weights?: {
    tfidf: number;
    facet: number;
    sameGroup: number;
    quality: number;
  };
}

export interface GraphStats {
  nodeCount: number;
  totalEdges: number;
  minInDegree: number;
  medianInDegree: number;
  maxInDegree: number;
  zeroInDegreeCount: number;
}

export interface BalancedGraphResult {
  links: Map<string, string[]>;
  inDegree: Map<string, number>;
  stats: GraphStats;
}

function jaccardOverlap(a: Set<string>, b: Set<string>): number {
  if (a.size === 0 || b.size === 0) return 0;
  let inter = 0;
  for (const item of a) {
    if (b.has(item)) inter += 1;
  }
  const union = a.size + b.size - inter;
  return union > 0 ? inter / union : 0;
}

/**
 * Bước 3.1 + 3.2: Đồ thị gợi ý đa tín hiệu + Phạt bậc vào mềm + Pha cứu trợ Zero-Orphan.
 * 100% tất định, tốc độ tuyến tính theo Inverted Index.
 */
export function buildBalancedRelatedGraph(
  nodes: GraphNode[],
  options: BalancedGraphOptions,
): BalancedGraphResult {
  const n = nodes.length;
  const k = Math.min(options.k, Math.max(0, n - 1));
  const minInDegree = Math.min(options.minInDegree ?? 2, k);
  const lambda = options.lambda ?? 2.0;
  const topCandidates = Math.max(options.topCandidates ?? 48, k * 4);
  const w = options.weights ?? { tfidf: 4.5, facet: 2.0, sameGroup: 1.4, quality: 0.35 };

  const links = new Map<string, string[]>();
  const inDegree = new Map<string, number>();
  for (const node of nodes) {
    links.set(node.id, []);
    inDegree.set(node.id, 0);
  }

  if (n <= 1 || k === 0) {
    return {
      links,
      inDegree,
      stats: {
        nodeCount: n,
        totalEdges: 0,
        minInDegree: 0,
        medianInDegree: 0,
        maxInDegree: 0,
        zeroInDegreeCount: n,
      },
    };
  }

  const index = buildTfIdfIndex(nodes.map((nd) => ({ id: nd.id, fields: nd.fields })));
  const nodeById = new Map<string, GraphNode>();
  const facetSets = new Map<string, Set<string>>();
  const byGroup = new Map<string, string[]>();

  for (const node of nodes) {
    nodeById.set(node.id, node);
    facetSets.set(node.id, new Set(node.facets.map((f) => normalizeVietnamese(f)).filter(Boolean)));
    let grp = byGroup.get(node.group);
    if (!grp) {
      grp = [];
      byGroup.set(node.group, grp);
    }
    grp.push(node.id);
  }

  // Tính danh sách ứng viên top-C cho từng nút dựa trên Inverted Index + sameGroup fallback
  const candidatesByNode = new Map<string, Array<{ id: string; rawScore: number }>>();
  const rawScoreLookup = new Map<string, Map<string, number>>();
  // Lưu danh sách ngược (target -> sources có target trong top-C) để Pha 2 chạy cực nhanh
  const reverseCandidates = new Map<string, Array<{ sourceId: string; rawScore: number }>>();
  for (const node of nodes) reverseCandidates.set(node.id, []);

  for (const node of nodes) {
    const vec = index.vectors.get(node.id) ?? [];
    const cosineAcc = new Map<string, number>();
    for (const [term, weight] of vec) {
      const postings = index.invertedIndex.get(term);
      if (!postings) continue;
      for (const [otherId, otherWeight] of postings) {
        if (otherId === node.id) continue;
        cosineAcc.set(otherId, (cosineAcc.get(otherId) ?? 0) + weight * otherWeight);
      }
    }

    // Bổ sung các nút cùng group nếu tập ứng viên từ TF-IDF chưa đủ dày
    const sameGroupIds = byGroup.get(node.group) ?? [];
    if (cosineAcc.size < topCandidates) {
      for (const otherId of sameGroupIds) {
        if (otherId !== node.id && !cosineAcc.has(otherId)) {
          cosineAcc.set(otherId, 0);
        }
      }
    }
    // Fallback cuối cùng nếu đồ thị rất nhỏ hoặc nút cô lập hoàn toàn về từ vựng
    if (cosineAcc.size < Math.max(k * 2, 12)) {
      for (const other of nodes) {
        if (other.id !== node.id && !cosineAcc.has(other.id)) {
          cosineAcc.set(other.id, 0);
          if (cosineAcc.size >= Math.max(k * 3, 24)) break;
        }
      }
    }

    const uFacets = facetSets.get(node.id)!;
    const scored: Array<{ id: string; rawScore: number }> = [];
    for (const [otherId, cos] of cosineAcc.entries()) {
      const other = nodeById.get(otherId)!;
      const facetSim = jaccardOverlap(uFacets, facetSets.get(otherId)!);
      const sameGrp = node.group && node.group === other.group ? 1 : 0;
      const qual = other.quality ?? 0;
      const rawScore = w.tfidf * cos + w.facet * facetSim + w.sameGroup * sameGrp + w.quality * qual;
      scored.push({ id: otherId, rawScore });
    }

    scored.sort((a, b) => b.rawScore - a.rawScore || detHash01(node.id, b.id) - detHash01(node.id, a.id));
    const trimmed = scored.slice(0, topCandidates);
    candidatesByNode.set(node.id, trimmed);

    const scoreMap = new Map<string, number>();
    for (const cand of trimmed) {
      scoreMap.set(cand.id, cand.rawScore);
      reverseCandidates.get(cand.id)!.push({ sourceId: node.id, rawScore: cand.rawScore });
    }
    rawScoreLookup.set(node.id, scoreMap);
  }

  // Sắp xếp thứ tự duyệt: ưu tiên đỉnh ngách (tổng điểm top-5 ứng viên thấp nhất chọn trước)
  const visitOrder = [...nodes].sort((a, b) => {
    const sumTop5 = (id: string) =>
      (candidatesByNode.get(id) ?? []).slice(0, 5).reduce((acc, c) => acc + c.rawScore, 0);
    const diff = sumTop5(a.id) - sumTop5(b.id);
    if (Math.abs(diff) > 1e-9) return diff;
    return a.id.localeCompare(b.id);
  });

  // Pha 1: Tham lam có phạt bậc vào mềm
  for (const node of visitOrder) {
    const cands = candidatesByNode.get(node.id) ?? [];
    const chosen: string[] = [];
    const chosenSet = new Set<string>();

    for (let slot = 0; slot < k; slot++) {
      let bestId: string | null = null;
      let bestEff = -Infinity;

      for (const cand of cands) {
        if (chosenSet.has(cand.id)) continue;
        const deg = inDegree.get(cand.id) ?? 0;
        const eff = cand.rawScore - lambda * Math.log(1 + deg) + 1e-4 * detHash01(node.id, cand.id);
        if (eff > bestEff) {
          bestEff = eff;
          bestId = cand.id;
        }
      }

      if (!bestId) break;
      chosen.push(bestId);
      chosenSet.add(bestId);
      inDegree.set(bestId, (inDegree.get(bestId) ?? 0) + 1);
    }

    links.set(node.id, chosen);
  }

  // Pha 2: Cứu trợ Zero-Orphan (đảm bảo mọi nút có inDegree >= minInDegree)
  if (minInDegree > 0) {
    const underLinked = nodes
      .map((nd) => nd.id)
      .filter((id) => (inDegree.get(id) ?? 0) < minInDegree)
      .sort((a, b) => (inDegree.get(a) ?? 0) - (inDegree.get(b) ?? 0) || a.localeCompare(b));

    for (const targetId of underLinked) {
      let needed = minInDegree - (inDegree.get(targetId) ?? 0);
      if (needed <= 0) continue;

      // Ưu tiên các nguồn coi targetId là hàng xóm gần nhất
      const rev = [...(reverseCandidates.get(targetId) ?? [])].sort(
        (a, b) => b.rawScore - a.rawScore || detHash01(b.sourceId, targetId) - detHash01(a.sourceId, targetId),
      );

      // Nếu danh sách đảo ngược chưa đủ, bổ sung hàng xóm của chính targetId (đối xứng gần đúng)
      const seenSources = new Set(rev.map((r) => r.sourceId));
      for (const cand of candidatesByNode.get(targetId) ?? []) {
        if (!seenSources.has(cand.id)) {
          rev.push({ sourceId: cand.id, rawScore: cand.rawScore * 0.9 });
          seenSources.add(cand.id);
        }
      }

      const tryRescueFrom = (sourceIds: string[]) => {
        for (const sourceId of sourceIds) {
          if (needed <= 0) break;
          if (sourceId === targetId) continue;
          const currentTargets = links.get(sourceId)!;
          if (currentTargets.includes(targetId)) continue;

          // Tìm đích đang dư bậc vào ở cuối danh sách của sourceId để hoán đổi
          let dropIdx = -1;
          for (let idx = currentTargets.length - 1; idx >= 0; idx--) {
            if ((inDegree.get(currentTargets[idx]) ?? 0) > minInDegree) {
              dropIdx = idx;
              break;
            }
          }
          if (dropIdx === -1) continue;

          const droppedId = currentTargets[dropIdx];
          currentTargets[dropIdx] = targetId;
          inDegree.set(droppedId, (inDegree.get(droppedId) ?? 1) - 1);
          inDegree.set(targetId, (inDegree.get(targetId) ?? 0) + 1);
          needed -= 1;
        }
      };

      tryRescueFrom(rev.map((r) => r.sourceId));

      // Fallback cuối nếu đồ thị có cụm cô lập: duyệt các nút có nguồn dư bậc vào theo thứ tự tất định
      if (needed > 0) {
        const fallbackSources = nodes
          .map((nd) => nd.id)
          .filter((id) => id !== targetId && !seenSources.has(id))
          .sort((a, b) => detHash01(b, targetId) - detHash01(a, targetId));
        tryRescueFrom(fallbackSources);
      }
    }
  }

  // Sắp xếp lại danh sách gợi ý của từng trang theo rawScore giảm dần cho UX tự nhiên
  for (const [sourceId, targetIds] of links.entries()) {
    const scoreMap = rawScoreLookup.get(sourceId);
    targetIds.sort(
      (a, b) => (scoreMap?.get(b) ?? 0) - (scoreMap?.get(a) ?? 0) || detHash01(sourceId, b) - detHash01(sourceId, a),
    );
  }

  const degValues = [...inDegree.values()].sort((a, b) => a - b);
  const totalEdges = degValues.reduce((acc, v) => acc + v, 0);
  const stats: GraphStats = {
    nodeCount: n,
    totalEdges,
    minInDegree: degValues[0] ?? 0,
    medianInDegree: degValues[Math.floor(degValues.length / 2)] ?? 0,
    maxInDegree: degValues[degValues.length - 1] ?? 0,
    zeroInDegreeCount: degValues.filter((v) => v === 0).length,
  };

  return { links, inDegree, stats };
}

export interface CrossSiloItem {
  id: string;
  /** Tên ngắn (VD tên công cụ hoặc thương hiệu) để cộng điểm khi văn bản nguồn nhắc trực tiếp. */
  shortName?: string;
  /** Nhóm chủ đề quy chuẩn (nếu có ánh xạ giữa 2 mảng). */
  mappedGroup?: string;
  quality?: number;
  fields: WeightedField[];
}

export interface CrossSiloOptions {
  k: number;
  lambda?: number;
  topCandidates?: number;
  /** Liên kết thủ công khai báo sẵn cho từng source (luôn được giữ đầu tiên nếu tồn tại trong targets). */
  manualIds?: (sourceId: string) => string[] | undefined;
}

/**
 * Bước 3.3: Bắc cầu xuyên mảng nội dung (Cross-Silo Bridges) dùng chung Unified TF-IDF Vocabulary
 * kết hợp phạt bậc vào mềm để cầu nối chéo phân bổ đều, không dồn cục vào vài trang đầu.
 */
export function buildCrossSiloLinks(
  sources: CrossSiloItem[],
  targets: CrossSiloItem[],
  options: CrossSiloOptions,
): Map<string, string[]> {
  const k = Math.min(options.k, targets.length);
  const lambda = options.lambda ?? 1.2;
  const topCandidates = Math.max(options.topCandidates ?? 40, k * 4);

  const result = new Map<string, string[]>();
  if (sources.length === 0 || targets.length === 0 || k === 0) {
    for (const s of sources) result.set(s.id, []);
    return result;
  }

  const targetById = new Map(targets.map((t) => [t.id, t]));
  const inDegree = new Map<string, number>(targets.map((t) => [t.id, 0]));

  // Gắn prefix để phân biệt ID khi ghép chung 1 Unified TF-IDF Index
  const unifiedDocs: TfIdfDocument[] = [
    ...sources.map((s) => ({ id: `S:${s.id}`, fields: s.fields })),
    ...targets.map((t) => ({ id: `T:${t.id}`, fields: t.fields })),
  ];
  const index = buildTfIdfIndex(unifiedDocs);

  // Chuẩn bị văn bản đã normalize của source để thưởng điểm khi nhắc trực tiếp tên target (VD bài viết nhắc tên tool)
  const sourceHaystacks = new Map<string, string>(
    sources.map((s) => [s.id, ` ${normalizeVietnamese(s.fields.map((f) => f.text).join(' '))} `]),
  );
  const targetNeedles = new Map<string, string>();
  for (const t of targets) {
    if (!t.shortName) continue;
    const norm = normalizeVietnamese(t.shortName).trim();
    if (norm.length >= 3 && !AMBIGUOUS_STOPLIST.has(norm)) {
      targetNeedles.set(t.id, ` ${norm} `);
    }
  }

  for (const source of sources) {
    const chosen: string[] = [];
    const chosenSet = new Set<string>();

    // 1. Giữ nguyên liên kết thủ công hợp lệ trước
    const manual = options.manualIds?.(source.id) ?? [];
    for (const tid of manual) {
      if (chosen.length >= k) break;
      if (targetById.has(tid) && !chosenSet.has(tid)) {
        chosen.push(tid);
        chosenSet.add(tid);
        inDegree.set(tid, (inDegree.get(tid) ?? 0) + 1);
      }
    }

    if (chosen.length >= k) {
      result.set(source.id, chosen);
      continue;
    }

    // 2. Gom ứng viên từ Unified Inverted Index
    const vec = index.vectors.get(`S:${source.id}`) ?? [];
    const cosineAcc = new Map<string, number>();
    for (const [term, weight] of vec) {
      const postings = index.invertedIndex.get(term);
      if (!postings) continue;
      for (const [docKey, otherWeight] of postings) {
        if (!docKey.startsWith('T:')) continue;
        const tid = docKey.slice(2);
        if (chosenSet.has(tid)) continue;
        cosineAcc.set(tid, (cosineAcc.get(tid) ?? 0) + weight * otherWeight);
      }
    }

    // Bổ sung các target cùng mappedGroup nếu chưa đủ ứng viên
    if (cosineAcc.size < topCandidates && source.mappedGroup) {
      for (const t of targets) {
        if (!chosenSet.has(t.id) && t.mappedGroup === source.mappedGroup && !cosineAcc.has(t.id)) {
          cosineAcc.set(t.id, 0);
        }
      }
    }
    if (cosineAcc.size < k) {
      for (const t of targets) {
        if (!chosenSet.has(t.id) && !cosineAcc.has(t.id)) {
          cosineAcc.set(t.id, 0);
          if (cosineAcc.size >= k * 3) break;
        }
      }
    }

    const hay = sourceHaystacks.get(source.id) ?? '';
    const scored: Array<{ id: string; rawScore: number }> = [];
    for (const [tid, cos] of cosineAcc.entries()) {
      const t = targetById.get(tid)!;
      const needle = targetNeedles.get(tid);
      const mentionBoost = needle && hay.includes(needle) ? 2.8 : 0;
      const groupBoost = source.mappedGroup && t.mappedGroup && source.mappedGroup === t.mappedGroup ? 1.2 : 0;
      const qual = (t.quality ?? 0) * 0.3;
      scored.push({ id: tid, rawScore: cos * 4.5 + mentionBoost + groupBoost + qual });
    }

    scored.sort((a, b) => b.rawScore - a.rawScore || detHash01(source.id, b.id) - detHash01(source.id, a.id));
    const pool = scored.slice(0, topCandidates);

    while (chosen.length < k && pool.length > 0) {
      let bestIdx = -1;
      let bestEff = -Infinity;
      for (let i = 0; i < pool.length; i++) {
        const cand = pool[i];
        if (chosenSet.has(cand.id)) continue;
        const deg = inDegree.get(cand.id) ?? 0;
        const eff = cand.rawScore - lambda * Math.log(1 + deg) + 1e-4 * detHash01(source.id, cand.id);
        if (eff > bestEff) {
          bestEff = eff;
          bestIdx = i;
        }
      }
      if (bestIdx === -1) break;
      const picked = pool[bestIdx].id;
      chosen.push(picked);
      chosenSet.add(picked);
      inDegree.set(picked, (inDegree.get(picked) ?? 0) + 1);
    }

    result.set(source.id, chosen);
  }

  return result;
}
