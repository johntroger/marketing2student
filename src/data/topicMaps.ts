import type { ArticleListItem } from '../types';
import { digitalMarketingStrategyMap } from './digitalMarketingStrategyMap';

/**
 * Bản đồ chủ đề (topic map) cho trang chuyên mục Blog `/category/:slug`.
 *
 * Mỗi chuyên mục có thể có một cây chủ đề gồm các nhánh (branch) và chủ đề con (leaf).
 * Trang chuyên mục hiển thị cây này như một trang hub; bấm vào chủ đề con sẽ lọc bài
 * qua tham số `?chu-de=<leaf.id>`.
 *
 * Cách gắn bài viết vào một chủ đề con (dành cho người viết Blog), chọn một trong hai:
 *  1. Thêm vào bài một thẻ (tags) trùng tên chủ đề con hoặc một trong `tagAliases`
 *     (không phân biệt hoa thường, dấu). Ví dụ thẻ "TAM / SAM / SOM" hoặc "TAM SAM SOM".
 *  2. Thêm slug bài vào `articleSlugs` của chủ đề con trong file này.
 * Bài ở chuyên mục khác vẫn được gắn vào chủ đề nếu khớp.
 *
 * `tools` chỉ trỏ tới slug đã xuất bản trên /cong-cu hoặc /ai-tools;
 * `npm run validate:catalog` kiểm tra slug công cụ, slug bài và id trùng.
 */

export interface TopicMapTool {
  slug: string;
  name: string;
  section: 'cong-cu' | 'ai-tools';
}

export interface TopicMapLeaf {
  id: string;
  name: string;
  nameEn: string;
  nameZh?: string;
  summary: string;
  summaryEn: string;
  summaryZh?: string;
  tools?: TopicMapTool[];
  articleSlugs?: string[];
  tagAliases?: string[];
}

export interface TopicMapBranch {
  id: string;
  name: string;
  nameEn: string;
  nameZh?: string;
  summary: string;
  summaryEn: string;
  summaryZh?: string;
  iconName: 'Globe2' | 'Swords' | 'Users' | 'Route' | 'FlaskConical' | 'Wrench';
  leaves: TopicMapLeaf[];
}

export interface CategoryTopicMap {
  categorySlug: string;
  title: string;
  titleEn: string;
  titleZh?: string;
  intro: string;
  introEn: string;
  introZh?: string;
  branches: TopicMapBranch[];
}

const t = (slug: string, name: string, section: TopicMapTool['section'] = 'cong-cu'): TopicMapTool => ({
  slug,
  name,
  section,
});

const T = {
  googleTrends: t('google-trends', 'Google Trends'),
  similarweb: t('similarweb', 'Similarweb'),
  metaAdLibrary: t('meta-ad-library', 'Meta Ad Library'),
  tiktokCreative: t('tiktok-creative-center', 'TikTok Creative Center'),
  keywordPlanner: t('google-keyword-planner', 'Google Keyword Planner'),
  statista: t('statista', 'Statista'),
  euromonitor: t('euromonitor-passport', 'Euromonitor Passport'),
  datareportal: t('datareportal', 'DataReportal'),
  nso: t('cuc-thong-ke-nso', 'Cục Thống kê (NSO)'),
  worldBank: t('world-bank-open-data', 'World Bank Open Data'),
  qandme: t('q-and-me', 'Q&Me'),
  cimigo: t('cimigo-research', 'Cimigo'),
  kantar: t('kantar-vietnam-insights', 'Kantar Vietnam'),
  decisionLab: t('decision-lab', 'Decision Lab'),
  metricVn: t('metric-vn-ecommerce', 'Metric.vn'),
  explodingTopics: t('exploding-topics', 'Exploding Topics'),
  thinkWithGoogle: t('think-with-google', 'Think with Google'),
  semrush: t('semrush', 'Semrush'),
  spyfu: t('spyfu', 'SpyFu'),
  googleAdsTransparency: t('google-ads-transparency-center', 'Google Ads Transparency Center'),
  linkedinAdLibrary: t('linkedin-ad-library', 'LinkedIn Ad Library'),
  fanpageKarma: t('fanpage-karma', 'Fanpage Karma'),
  socialBlade: t('canva-social-insights-answerthesocket', 'Social Blade'),
  kalodata: t('kalodata', 'Kalodata'),
  younet: t('younet-media-socialheat', 'YouNet Media'),
  kompa: t('kompa-social-listening', 'Kompa.ai'),
  buzzmetrics: t('buzzmetrics', 'Buzzmetrics'),
  reputa: t('reputa-viettel', 'Reputa'),
  brand24: t('brand24', 'Brand24'),
  googleAlerts: t('google-alerts', 'Google Alerts'),
  googleForms: t('google-forms', 'Google Forms'),
  qualtrics: t('qualtrics', 'Qualtrics XM'),
  surveymonkey: t('surveymonkey', 'SurveyMonkey'),
  kobo: t('kobotoolbox', 'KoboToolbox'),
  prolific: t('prolific', 'Prolific'),
  spss: t('ibm-spss-statistics', 'IBM SPSS Statistics'),
  smartpls: t('smartpls', 'SmartPLS'),
  jasp: t('jasp-statistics', 'JASP'),
  nvivo: t('nvivo', 'NVivo'),
  ga4: t('google-analytics-4', 'Google Analytics 4'),
  hotjar: t('hotjar', 'Hotjar'),
  clarity: t('microsoft-clarity', 'Microsoft Clarity'),
  miro: t('miro', 'Miro'),
  answerThePublic: t('answerthepublic', 'AnswerThePublic'),
  alsoAsked: t('alsoasked', 'AlsoAsked'),
  // Sàn AI Tools
  perplexity: t('perplexity-ai', 'Perplexity AI', 'ai-tools'),
  gemini: t('google-gemini', 'Google Gemini (Deep Research)', 'ai-tools'),
  chatgpt: t('chatgpt-openai', 'ChatGPT (Deep Research)', 'ai-tools'),
  manus: t('manus-ai', 'Manus', 'ai-tools'),
  genspark: t('genspark-ai', 'Genspark', 'ai-tools'),
  storm: t('stanford-storm', 'STORM (Stanford)', 'ai-tools'),
  notebooklm: t('notebooklm', 'NotebookLM', 'ai-tools'),
  claude: t('claude-anthropic', 'Claude', 'ai-tools'),
  dovetail: t('dovetail-ai', 'Dovetail AI', 'ai-tools'),
  atlasti: t('atlasti-ai', 'ATLAS.ti', 'ai-tools'),
  otter: t('otter-ai', 'Otter.ai', 'ai-tools'),
  julius: t('julius-ai', 'Julius AI', 'ai-tools'),
} satisfies Record<string, TopicMapTool>;

const marketCustomerResearch: CategoryTopicMap = {
  categorySlug: 'nghien-cuu-thi-truong',
  title: 'Bản đồ Market & Customer Research',
  titleEn: 'Market & Customer Research Map',
  titleZh: '市场与客户研究知识地图',
  intro:
    'Lộ trình 6 nhánh từ hiểu thị trường, đối thủ, khách hàng đến phương pháp và công cụ nghiên cứu. Chọn một chủ đề để xem bài viết và công cụ thực hành đi kèm.',
  introEn:
    'A six-branch path from understanding the market, competitors and customers to research methods and tools. Pick a topic to see its articles and hands-on tools.',
  branches: [
    {
      id: 'nghien-cuu-thi-truong',
      name: 'Nghiên cứu thị trường',
      nameEn: 'Market research',
      summary: 'Thị trường lớn cỡ nào, đang đi về đâu và còn chỗ trống nào để vào.',
      summaryEn: 'How big the market is, where it is heading and where the openings are.',
      nameZh: '市场研究',
      summaryZh: '评估市场规模、演变趋势及潜在切入机会。',
      iconName: 'Globe2',
      leaves: [
        {
          id: 'quy-mo-thi-truong',
          name: 'Quy mô thị trường',
          nameEn: 'Market size',
          summary: 'Ước tính doanh thu hoặc sản lượng của cả ngành từ số liệu thứ cấp và mô hình top-down, bottom-up.',
          summaryEn: 'Estimating total industry revenue or volume from secondary data with top-down and bottom-up models.',
          nameZh: '市场规模',
          summaryZh: '基于二手数据与自上而下/自下而上模型估算行业总营收或销量。',
          tagAliases: ['Market size', 'Market sizing'],
          tools: [T.statista, T.euromonitor, T.nso, T.worldBank],
        },
        {
          id: 'tam-sam-som',
          name: 'TAM / SAM / SOM',
          nameEn: 'TAM / SAM / SOM',
          summary: 'Tách tổng thị trường, phần thị trường phục vụ được và phần thực tế giành được để đặt mục tiêu khả thi.',
          summaryEn: 'Separating total, serviceable and obtainable market to set realistic targets.',
          nameZh: 'TAM / SAM / SOM',
          summaryZh: '区分潜在总市场、可服务市场与可获取市场，制定务实目标。',
          tagAliases: ['TAM SAM SOM'],
          tools: [T.statista, T.datareportal, T.nso, T.metricVn],
        },
        {
          id: 'xu-huong-thi-truong',
          name: 'Xu hướng thị trường',
          nameEn: 'Market trends',
          summary: 'Nhận diện xu hướng đang lên và phân biệt với trào lưu ngắn hạn bằng dữ liệu tìm kiếm và mạng xã hội.',
          summaryEn: 'Spotting rising trends and telling them apart from fads with search and social data.',
          nameZh: '市场趋势',
          summaryZh: '借助搜索与社媒数据识别上升趋势，区分短期风口与长期需求。',
          tagAliases: ['Xu hướng', 'Market trends', 'Trend'],
          articleSlugs: ['pinterest-bo-sung-them-anh-ghep-ho-tro-ai-cap-nhat-thong-tin-chi-tiet-ve-xu-huong'],
          tools: [T.googleTrends, T.explodingTopics, T.tiktokCreative, T.thinkWithGoogle],
        },
        {
          id: 'phan-khuc-thi-truong',
          name: 'Phân khúc thị trường',
          nameEn: 'Market segmentation',
          summary: 'Chia thị trường theo nhu cầu, hành vi, nhân khẩu học để chọn nhóm khách hàng mục tiêu.',
          summaryEn: 'Dividing the market by needs, behaviour and demographics to choose target segments.',
          nameZh: '市场细分',
          summaryZh: '按需求、行为与人口特征划分市场，筛选目标客群。',
          tagAliases: ['Phân khúc', 'Segmentation', 'STP'],
          tools: [T.datareportal, T.qandme, T.kantar, T.decisionLab],
        },
        {
          id: 'nhu-cau-thi-truong',
          name: 'Nhu cầu thị trường',
          nameEn: 'Market demand',
          summary: 'Đo nhu cầu thật qua lượng tìm kiếm, dữ liệu sàn thương mại điện tử và câu hỏi người dùng.',
          summaryEn: 'Measuring real demand through search volume, e-commerce data and user questions.',
          nameZh: '市场需求',
          summaryZh: '通过搜索量、电商数据与用户提问衡量真实需求。',
          tagAliases: ['Nhu cầu', 'Market demand', 'Demand'],
          articleSlugs: ['ai-khai-thac-nhu-cau-tu-danh-gia'],
          tools: [T.keywordPlanner, T.googleTrends, T.metricVn, T.answerThePublic],
        },
        {
          id: 'rao-can-gia-nhap',
          name: 'Rào cản gia nhập',
          nameEn: 'Barriers to entry',
          summary: 'Đánh giá vốn, quy định, kênh phân phối và sức mạnh thương hiệu sẵn có khiến việc vào thị trường khó hay dễ.',
          summaryEn: 'Assessing capital, regulation, distribution and incumbent brands that make entry hard or easy.',
          nameZh: '进入壁垒',
          summaryZh: '评估资金、监管、渠道及现有品牌优势对新进入者的阻碍程度。',
          tagAliases: ['Barriers to entry', 'Porter 5 Forces', '5 áp lực cạnh tranh'],
          tools: [T.euromonitor, T.statista, T.worldBank],
        },
        {
          id: 'co-hoi-thi-truong',
          name: 'Cơ hội thị trường',
          nameEn: 'Market opportunity',
          summary: 'Ghép quy mô, xu hướng và khoảng trống cạnh tranh thành một cơ hội có thể hành động.',
          summaryEn: 'Combining size, trends and competitive gaps into an actionable opportunity.',
          nameZh: '市场机会',
          summaryZh: '结合市场规模、趋势与竞争空白提炼可落地的商业机会。',
          tagAliases: ['Market opportunity', 'Cơ hội'],
          tools: [T.explodingTopics, T.googleTrends, T.perplexity, T.gemini],
        },
      ],
    },
    {
      id: 'nghien-cuu-doi-thu',
      name: 'Nghiên cứu đối thủ',
      nameEn: 'Competitor research',
      summary: 'Ai đang giành khách của bạn, họ bán gì, giá bao nhiêu và quảng cáo ở đâu.',
      summaryEn: 'Who is winning your customers, what they sell, at what price and where they advertise.',
      nameZh: '竞品研究',
      summaryZh: '分析竞争对手的产品、定价、渠道与广告策略。',
      iconName: 'Swords',
      leaves: [
        {
          id: 'doi-thu-truc-tiep',
          name: 'Đối thủ trực tiếp',
          nameEn: 'Direct competitors',
          summary: 'Doanh nghiệp bán cùng loại sản phẩm cho cùng nhóm khách hàng.',
          summaryEn: 'Businesses selling the same kind of product to the same customers.',
          nameZh: '直接竞品',
          summaryZh: '面向同一客群提供同类产品的竞争企业。',
          tagAliases: ['Direct competitors', 'Đối thủ cạnh tranh', 'Phân tích đối thủ', 'Competitor analysis'],
          tools: [T.similarweb, T.semrush, T.fanpageKarma, T.metricVn],
        },
        {
          id: 'doi-thu-gian-tiep',
          name: 'Đối thủ gián tiếp',
          nameEn: 'Indirect competitors',
          summary: 'Giải pháp khác loại nhưng cùng giải quyết một nhu cầu, thường bị bỏ sót khi phân tích.',
          summaryEn: 'Different solutions to the same need, often missed in analysis.',
          nameZh: '间接竞品',
          summaryZh: '满足相同需求但形态不同的替代方案（分析中常被忽略）。',
          tagAliases: ['Indirect competitors', 'Sản phẩm thay thế'],
          tools: [T.similarweb, T.googleTrends, T.answerThePublic],
        },
        {
          id: 'phan-tich-swot',
          name: 'Phân tích SWOT',
          nameEn: 'SWOT analysis',
          summary: 'Tổng hợp điểm mạnh, điểm yếu, cơ hội, thách thức từ dữ liệu thật thay vì cảm tính.',
          summaryEn: 'Summarising strengths, weaknesses, opportunities and threats from evidence, not gut feel.',
          nameZh: 'SWOT 分析',
          summaryZh: '基于真实数据而非主观臆测总结优势、劣势、机会与威胁。',
          tagAliases: ['SWOT', 'TOWS'],
          tools: [T.miro, T.perplexity, T.claude],
        },
        {
          id: 'phan-tich-san-pham',
          name: 'Phân tích sản phẩm',
          nameEn: 'Product analysis',
          summary: 'So sánh tính năng, danh mục và đánh giá của khách về sản phẩm đối thủ.',
          summaryEn: "Comparing features, assortment and customer reviews of competitors' products.",
          nameZh: '产品分析',
          summaryZh: '对比竞品功能特性、产品线组合及客户评价反馈。',
          tagAliases: ['Product analysis', 'Danh mục sản phẩm'],
          tools: [T.metricVn, T.kalodata, T.similarweb],
        },
        {
          id: 'phan-tich-gia',
          name: 'Phân tích giá',
          nameEn: 'Price analysis',
          summary: 'Theo dõi mức giá, khuyến mại và vị trí giá của đối thủ trên các kênh bán.',
          summaryEn: "Tracking competitors' prices, promotions and price positioning across channels.",
          nameZh: '定价分析',
          summaryZh: '追踪竞品在各渠道的标价、促销力度与价格定位。',
          tagAliases: ['Price analysis', 'Phân tích giá đối thủ'],
          tools: [T.metricVn, T.kalodata],
        },
        {
          id: 'phan-tich-quang-cao',
          name: 'Phân tích quảng cáo',
          nameEn: 'Ad analysis',
          summary: 'Xem mẫu quảng cáo, thông điệp và định dạng đối thủ đang chạy trên thư viện quảng cáo công khai.',
          summaryEn: 'Reviewing competitor creatives, messages and formats in public ad libraries.',
          nameZh: '广告分析',
          summaryZh: '通过公开广告资料库剖析竞品创意素材、信息与投放形式。',
          tagAliases: ['Ad library', 'Phân tích quảng cáo', 'Ad analysis'],
          articleSlugs: ['tham-chieu-den-mot-thuong-hieu-doi-thu-co-the-tang-su-tham-gia-cua-nguoi-tieu-dung'],
          tools: [T.metaAdLibrary, T.tiktokCreative, T.googleAdsTransparency, T.linkedinAdLibrary, T.spyfu],
        },
        {
          id: 'phan-tich-kenh-truyen-thong',
          name: 'Phân tích kênh truyền thông',
          nameEn: 'Channel analysis',
          summary: 'Đối thủ lấy traffic từ đâu và hoạt động mạng xã hội hiệu quả đến mức nào.',
          summaryEn: 'Where competitors get traffic and how well their social channels perform.',
          nameZh: '传播渠道分析',
          summaryZh: '拆解竞品流量来源及社交媒体运营表现。',
          tagAliases: ['Channel analysis', 'Kênh truyền thông'],
          tools: [T.similarweb, T.fanpageKarma, T.socialBlade, T.semrush],
        },
        {
          id: 'competitive-benchmarking',
          name: 'Competitive Benchmarking',
          nameEn: 'Competitive benchmarking',
          summary: 'Đặt các chỉ số chính của mình cạnh đối thủ để biết đang hơn, kém ở đâu.',
          summaryEn: 'Putting your key metrics next to competitors to see where you lead or lag.',
          nameZh: '竞争对标（Benchmarking）',
          summaryZh: '将自身核心指标与竞品并列对比，定位领先与短板。',
          tagAliases: ['Benchmarking', 'Benchmark'],
          tools: [T.similarweb, T.semrush, T.buzzmetrics, T.fanpageKarma],
        },
      ],
    },
    {
      id: 'nghien-cuu-khach-hang',
      name: 'Nghiên cứu khách hàng',
      nameEn: 'Customer research',
      summary: 'Khách hàng là ai, họ nghĩ gì, cần gì và vì sao họ mua hoặc không mua.',
      summaryEn: 'Who customers are, what they think and need, and why they buy or do not.',
      nameZh: '客户研究',
      summaryZh: '洞察客户是谁、如何思考、有何需求以及购买或放弃的原因。',
      iconName: 'Users',
      leaves: [
        {
          id: 'chan-dung-khach-hang',
          name: 'Chân dung khách hàng',
          nameEn: 'Customer persona',
          summary: 'Mô tả một khách hàng tiêu biểu dựa trên dữ liệu nghiên cứu, không dựa trên phỏng đoán.',
          summaryEn: 'Describing a typical customer from research data rather than assumptions.',
          nameZh: '客户画像（Persona）',
          summaryZh: '基于研究数据而非假设描绘典型客户特征。',
          tagAliases: ['Persona', 'Buyer persona', 'Customer persona'],
          articleSlugs: ['ai-tao-chan-dung-khach-hang'],
          tools: [T.claude, T.dovetail, T.miro],
        },
        {
          id: 'ideal-customer-profile',
          name: 'Ideal Customer Profile (ICP)',
          nameEn: 'Ideal Customer Profile (ICP)',
          summary: 'Hồ sơ doanh nghiệp hoặc nhóm khách mang lại giá trị cao nhất, dùng nhiều trong B2B.',
          summaryEn: 'The profile of accounts or customers that bring the most value, common in B2B.',
          nameZh: '理想客户画像（ICP）',
          summaryZh: '带来最高价值的客户/企业特征档案，常用于 B2B 营销。',
          tagAliases: ['ICP', 'Ideal Customer Profile'],
          tools: [T.perplexity, T.claude],
        },
        {
          id: 'nhan-khau-hoc',
          name: 'Nhân khẩu học',
          nameEn: 'Demographics',
          summary: 'Tuổi, giới tính, thu nhập, khu vực: lớp dữ liệu nền để mô tả và định cỡ khách hàng.',
          summaryEn: 'Age, gender, income and location: the base layer for describing and sizing customers.',
          nameZh: '人口统计学',
          summaryZh: '年龄、性别、收入与地区：描绘与测算客户规模的基础层。',
          tagAliases: ['Demographics', 'Nhân khẩu học'],
          tools: [T.nso, T.datareportal, T.qandme],
        },
        {
          id: 'tam-ly-hoc-khach-hang',
          name: 'Tâm lý học khách hàng',
          nameEn: 'Customer psychology',
          summary: 'Giá trị, thái độ, lối sống và các thiên kiến nhận thức ảnh hưởng đến lựa chọn.',
          summaryEn: 'Values, attitudes, lifestyles and cognitive biases that shape choices.',
          nameZh: '客户心理学',
          summaryZh: '塑造消费选择的价值观、态度、生活方式与认知偏差。',
          tagAliases: ['Psychographics', 'Tâm lý học', 'Tâm lý khách hàng', 'Consumer psychology'],
          tools: [T.qandme, T.decisionLab],
        },
        {
          id: 'hanh-vi-tieu-dung',
          name: 'Hành vi tiêu dùng',
          nameEn: 'Consumer behaviour',
          summary: 'Khách tìm kiếm, so sánh, mua và dùng sản phẩm như thế nào trong thực tế.',
          summaryEn: 'How customers actually search, compare, buy and use products.',
          nameZh: '消费行为',
          summaryZh: '客户在现实中如何搜索、比较、购买与使用产品。',
          tagAliases: ['Hành vi khách hàng', 'Hành vi người tiêu dùng', 'Consumer behavior', 'Customer behavior'],
          articleSlugs: ['qua-nhieu-lua-chon-co-lam-khach-kho-mua'],
          tools: [T.kantar, T.qandme, T.ga4],
        },
        {
          id: 'noi-dau-khach-hang',
          name: 'Nỗi đau khách hàng',
          nameEn: 'Customer pain points',
          summary: 'Vấn đề, bực bội khiến khách tìm giải pháp, thường lộ ra trong đánh giá và bình luận.',
          summaryEn: 'Problems and frustrations that push customers to seek a solution, often visible in reviews.',
          nameZh: '客户痛点',
          summaryZh: '驱使客户寻找解决方案的困扰与不满，常隐藏在评价与评论中。',
          tagAliases: ['Pain points', 'Pain point', 'Nỗi đau'],
          articleSlugs: ['ai-khai-thac-nhu-cau-tu-danh-gia'],
          tools: [T.answerThePublic, T.alsoAsked, T.kompa],
        },
        {
          id: 'dong-luc-mua-hang',
          name: 'Động lực mua hàng',
          nameEn: 'Purchase motivation',
          summary: 'Lý do lý trí và cảm xúc khiến khách quyết định chi tiền.',
          summaryEn: 'The rational and emotional reasons customers decide to spend.',
          nameZh: '购买动机',
          summaryZh: '促使客户做出付费决策的理性与感性原因。',
          tagAliases: ['Purchase motivation', 'Động lực'],
          tools: [T.qualtrics, T.googleForms],
        },
        {
          id: 'rao-can-mua-hang',
          name: 'Rào cản mua hàng',
          nameEn: 'Purchase barriers',
          summary: 'Điều làm khách do dự hoặc bỏ giỏ: giá, rủi ro, quá nhiều lựa chọn, trải nghiệm kém.',
          summaryEn: 'What makes customers hesitate or abandon: price, risk, choice overload, poor UX.',
          nameZh: '购买阻碍',
          summaryZh: '导致犹豫或弃购的因素：价格、风险、选择过载与体验欠佳。',
          tagAliases: ['Purchase barriers', 'Quá tải lựa chọn'],
          articleSlugs: ['qua-nhieu-lua-chon-co-lam-khach-kho-mua'],
          tools: [T.hotjar, T.clarity, T.ga4],
        },
        {
          id: 'customer-insight',
          name: 'Customer Insight',
          nameEn: 'Customer insight',
          summary: 'Sự thật ngầm hiểu về khách hàng, đủ sâu để mở ra một hướng chiến lược mới.',
          summaryEn: 'A deep truth about customers that opens a new strategic direction.',
          nameZh: '消费者洞察（Insight）',
          summaryZh: '足以开启全新战略方向的深层客户真相。',
          tagAliases: ['Insight', 'Consumer insight'],
          articleSlugs: ['insight-for-strategy', 'phong-van-khach-hang-5-cau-hoi-tim-insight'],
          tools: [T.dovetail, T.younet, T.notebooklm],
        },
        {
          id: 'jobs-to-be-done',
          name: 'Jobs To Be Done (JTBD)',
          nameEn: 'Jobs To Be Done (JTBD)',
          summary: 'Khách "thuê" sản phẩm để hoàn thành việc gì, trong hoàn cảnh nào.',
          summaryEn: 'What job customers "hire" a product to do, and in what situation.',
          nameZh: '待办任务（JTBD）',
          summaryZh: '客户在何种情境下“雇用”产品来完成什么核心任务。',
          tagAliases: ['JTBD', 'Jobs to be done'],
          tools: [T.dovetail, T.otter],
        },
      ],
    },
    {
      id: 'hanh-trinh-khach-hang',
      name: 'Hành trình khách hàng',
      nameEn: 'Customer journey',
      summary: 'Các giai đoạn từ lúc biết đến thương hiệu cho tới sau khi mua, và điểm chạm ở từng giai đoạn.',
      summaryEn: 'The stages from first awareness to after purchase, and the touchpoints at each stage.',
      nameZh: '客户旅程',
      summaryZh: '梳理从认知到售后的全阶段及关键触点。',
      iconName: 'Route',
      leaves: [
        {
          id: 'nhan-biet',
          name: 'Nhận biết',
          nameEn: 'Awareness',
          summary: 'Khách lần đầu biết đến vấn đề hoặc thương hiệu qua kênh nào.',
          summaryEn: 'Where customers first learn about the problem or the brand.',
          nameZh: '认知（Awareness）',
          summaryZh: '客户首次通过哪些渠道了解到问题或品牌。',
          tagAliases: ['Awareness', 'Nhận biết thương hiệu'],
          tools: [T.googleTrends, T.buzzmetrics],
        },
        {
          id: 'can-nhac',
          name: 'Cân nhắc',
          nameEn: 'Consideration',
          summary: 'Khách so sánh lựa chọn, đọc đánh giá và đặt câu hỏi gì.',
          summaryEn: 'How customers compare options, read reviews and what they ask.',
          nameZh: '考虑（Consideration）',
          summaryZh: '客户如何对比选项、查阅评价及提出核心疑问。',
          tagAliases: ['Consideration'],
          tools: [T.alsoAsked, T.answerThePublic, T.keywordPlanner],
        },
        {
          id: 'ra-quyet-dinh',
          name: 'Ra quyết định',
          nameEn: 'Decision',
          summary: 'Yếu tố chốt lựa chọn cuối cùng: giá, niềm tin, ưu đãi, lời khuyên.',
          summaryEn: 'What settles the final choice: price, trust, offers, advice.',
          nameZh: '决策（Decision）',
          summaryZh: '促成最终选择的决定性因素：价格、信任、优惠与口碑。',
          tagAliases: ['Decision', 'Ra quyết định mua'],
          tools: [T.hotjar, T.clarity],
        },
        {
          id: 'mua-hang',
          name: 'Mua hàng',
          nameEn: 'Purchase',
          summary: 'Trải nghiệm đặt hàng, thanh toán và những điểm khiến khách bỏ dở.',
          summaryEn: 'The ordering and payment experience and where customers drop off.',
          nameZh: '购买（Purchase）',
          summaryZh: '下单、支付体验及易导致流失的关键断点。',
          tagAliases: ['Purchase', 'Checkout'],
          tools: [T.ga4, T.clarity],
        },
        {
          id: 'sau-mua-hang',
          name: 'Sau mua hàng',
          nameEn: 'Post-purchase',
          summary: 'Trải nghiệm sử dụng, đánh giá, truyền miệng và mua lại.',
          summaryEn: 'Usage experience, reviews, word of mouth and repurchase.',
          nameZh: '售后（Post-purchase）',
          summaryZh: '使用体验、在线评价、口碑传播与复购行为。',
          tagAliases: ['Post-purchase', 'Sau mua', 'Truyền miệng', 'Đánh giá online'],
          articleSlugs: [
            'truyen-mieng-truoc-khi-mua-anh-huong-den-truyen-mieng-sau-khi-mua-nhu-the-nao',
            'phan-hoi-danh-gia-online-do-luong',
          ],
          tools: [T.reputa, T.brand24, T.googleForms],
        },
        {
          id: 'diem-cham-khach-hang',
          name: 'Điểm chạm khách hàng',
          nameEn: 'Customer touchpoints',
          summary: 'Mọi nơi khách tiếp xúc với thương hiệu, trực tuyến lẫn trực tiếp.',
          summaryEn: 'Every place customers meet the brand, online and offline.',
          nameZh: '客户触点',
          summaryZh: '客户在线上线下与品牌相遇的每一个接触位置。',
          tagAliases: ['Touchpoints', 'Customer Touchpoints', 'Điểm tiếp xúc'],
          articleSlugs: ['22-diem-tiep-xuc-khach-hang-se-toi-uu-hoa-hanh-trinh-khach-hang-cua-ban'],
          tools: [T.miro, T.ga4],
        },
        {
          id: 'customer-journey-mapping',
          name: 'Customer Journey Mapping',
          nameEn: 'Customer journey mapping',
          summary: 'Vẽ bản đồ hành trình gồm giai đoạn, hành động, cảm xúc và cơ hội cải thiện.',
          summaryEn: 'Mapping stages, actions, emotions and improvement opportunities.',
          nameZh: '客户旅程地图',
          summaryZh: '可视化各阶段、行为、情绪与体验优化机会。',
          tagAliases: ['Customer journey', 'Journey map', 'Hành trình khách hàng', 'Hành trình mua hàng'],
          articleSlugs: [
            'tao-ban-do-hanh-trinh-mua-hang-b2b-trong-8-buoc',
            'chuyen-doi-cac-chien-dich-thanh-hanh-trinh-ky-nguyen-moi-cua-marketing',
          ],
          tools: [T.miro],
        },
      ],
    },
    {
      id: 'phuong-phap-nghien-cuu',
      name: 'Phương pháp nghiên cứu',
      nameEn: 'Research methods',
      summary: 'Cách thu thập và phân tích dữ liệu để câu trả lời có căn cứ.',
      summaryEn: 'How to collect and analyse data so answers are evidence-based.',
      nameZh: '研究方法',
      summaryZh: '以证据为本的数据收集与分析方法论。',
      iconName: 'FlaskConical',
      leaves: [
        {
          id: 'nghien-cuu-dinh-tinh',
          name: 'Nghiên cứu định tính',
          nameEn: 'Qualitative research',
          summary: 'Phỏng vấn sâu, thảo luận nhóm, quan sát để hiểu "vì sao".',
          summaryEn: 'In-depth interviews, focus groups and observation to understand "why".',
          nameZh: '定性研究',
          summaryZh: '通过深访、焦点小组与观察探究行为背后的“为什么”。',
          tagAliases: ['Qualitative research', 'Định tính'],
          tools: [T.nvivo, T.atlasti, T.dovetail],
        },
        {
          id: 'nghien-cuu-dinh-luong',
          name: 'Nghiên cứu định lượng',
          nameEn: 'Quantitative research',
          summary: 'Khảo sát mẫu lớn và kiểm định thống kê để đo "bao nhiêu".',
          summaryEn: 'Large-sample surveys and statistical tests to measure "how much".',
          nameZh: '定量研究',
          summaryZh: '利用大样本问卷与统计检验衡量“有多少”与显著性。',
          tagAliases: ['Quantitative research', 'Định lượng', 'PLS-SEM'],
          tools: [T.spss, T.smartpls, T.jasp, T.julius],
        },
        {
          id: 'phong-van-khach-hang',
          name: 'Phỏng vấn khách hàng',
          nameEn: 'Customer interviews',
          summary: 'Đặt câu hỏi về hành vi đã xảy ra thay vì ý định, rồi mã hóa câu trả lời.',
          summaryEn: 'Asking about past behaviour rather than intentions, then coding the answers.',
          nameZh: '客户访谈',
          summaryZh: '围绕过去真实行为提问并编码整理访谈洞察。',
          tagAliases: ['Customer interviews', 'Phỏng vấn sâu'],
          articleSlugs: ['phong-van-khach-hang-5-cau-hoi-tim-insight'],
          tools: [T.otter, T.dovetail, T.notebooklm],
        },
        {
          id: 'khao-sat',
          name: 'Khảo sát',
          nameEn: 'Surveys',
          summary: 'Thiết kế bảng hỏi, chọn mẫu và thu dữ liệu đủ tin cậy để phân tích.',
          summaryEn: 'Designing questionnaires, sampling and collecting reliable data.',
          nameZh: '问卷调研',
          summaryZh: '设计高质量问卷、科学抽样并收集可靠数据。',
          tagAliases: ['Survey', 'Thiết kế khảo sát', 'Bảng hỏi'],
          articleSlugs: ['ai-khach-hang-mo-phong-thu-bang-hoi'],
          tools: [T.googleForms, T.qualtrics, T.surveymonkey, T.kobo, T.prolific],
        },
        {
          id: 'social-listening',
          name: 'Social Listening',
          nameEn: 'Social listening',
          summary: 'Theo dõi thảo luận, cảm xúc và chủ đề nóng về thương hiệu trên mạng xã hội.',
          summaryEn: 'Tracking conversations, sentiment and hot topics about a brand on social media.',
          nameZh: '社交聆听（Social Listening）',
          summaryZh: '追踪品牌在社媒上的讨论热度、情感倾向与热门议题。',
          tagAliases: ['Lắng nghe mạng xã hội', 'Sentiment analysis'],
          articleSlugs: ['ai-doc-binh-luan-mia-mai'],
          tools: [T.younet, T.kompa, T.buzzmetrics, T.reputa, T.brand24, T.googleAlerts],
        },
        {
          id: 'voice-of-customer',
          name: 'Voice of Customer',
          nameEn: 'Voice of Customer',
          summary: 'Gom phản hồi từ khảo sát, đánh giá, tổng đài thành một nguồn để ra quyết định.',
          summaryEn: 'Pooling feedback from surveys, reviews and support into one decision source.',
          nameZh: '客户之声（VoC）',
          summaryZh: '汇总问卷、评论与客服反馈，形成统一决策依据。',
          tagAliases: ['VoC', 'Tiếng nói khách hàng'],
          articleSlugs: [
            'tieng-noi-cua-khach-hang-voc-thu-thap-du-lieu-phan-tich-hop-ly-de-dua-ra-chien-luoc',
            'ai-khai-thac-nhu-cau-tu-danh-gia',
          ],
          tools: [T.qualtrics, T.dovetail, T.kompa],
        },
        {
          id: 'phan-tich-du-lieu-hanh-vi',
          name: 'Phân tích dữ liệu hành vi',
          nameEn: 'Behavioural data analysis',
          summary: 'Đọc dữ liệu nhấp chuột, cuộn trang, phễu chuyển đổi để thấy khách làm gì thật.',
          summaryEn: 'Reading clicks, scrolls and funnels to see what customers really do.',
          nameZh: '行为数据分析',
          summaryZh: '解读点击、滚动与转化漏斗，洞察客户真实行为。',
          tagAliases: ['Behavioral analytics', 'Heatmap', 'GA4'],
          tools: [T.ga4, T.hotjar, T.clarity],
        },
      ],
    },
    {
      id: 'cong-cu-nghien-cuu',
      name: 'Công cụ nghiên cứu',
      nameEn: 'Research tools',
      summary: 'Bộ công cụ miễn phí hoặc freemium sinh viên dùng được ngay cho bài tập và đồ án.',
      summaryEn: 'Free or freemium tools students can use right away for assignments and projects.',
      nameZh: '研究工具',
      summaryZh: '适合学生直接用于作业与项目的免费/Freemium 工具。',
      iconName: 'Wrench',
      leaves: [
        {
          id: 'google-trends',
          name: 'Google Trends',
          nameEn: 'Google Trends',
          summary: 'So sánh mức quan tâm theo thời gian và khu vực để kiểm tra xu hướng, mùa vụ.',
          summaryEn: 'Comparing interest over time and region to check trends and seasonality.',
          nameZh: 'Google Trends',
          summaryZh: '对比不同时间与地区的搜索热度，验证趋势与季节性。',
          tools: [T.googleTrends],
        },
        {
          id: 'similarweb',
          name: 'Similarweb',
          nameEn: 'Similarweb',
          summary: 'Ước tính traffic, nguồn truy cập và đối tượng của website đối thủ.',
          summaryEn: "Estimating competitors' website traffic, sources and audience.",
          nameZh: 'Similarweb',
          summaryZh: '估算竞品网站流量规模、来源渠道与受众画像。',
          tools: [T.similarweb],
        },
        {
          id: 'meta-ad-library',
          name: 'Meta Ad Library',
          nameEn: 'Meta Ad Library',
          summary: 'Xem toàn bộ quảng cáo đang chạy của một trang Facebook, Instagram.',
          summaryEn: 'Viewing all active ads of a Facebook or Instagram page.',
          nameZh: 'Meta 广告资料库',
          summaryZh: '查看 Facebook 与 Instagram 主页当前投放的全部广告。',
          tools: [T.metaAdLibrary],
        },
        {
          id: 'tiktok-creative-center',
          name: 'TikTok Creative Center',
          nameEn: 'TikTok Creative Center',
          summary: 'Xu hướng hashtag, âm thanh và quảng cáo hiệu quả cao trên TikTok.',
          summaryEn: 'Trending hashtags, sounds and top-performing ads on TikTok.',
          nameZh: 'TikTok 创意中心',
          summaryZh: '追踪 TikTok 热门标签、配乐与高转化广告创意。',
          tools: [T.tiktokCreative],
        },
        {
          id: 'google-keyword-planner',
          name: 'Google Keyword Planner',
          nameEn: 'Google Keyword Planner',
          summary: 'Lượng tìm kiếm và từ khóa liên quan để đo nhu cầu thị trường.',
          summaryEn: 'Search volume and related keywords to gauge market demand.',
          nameZh: 'Google 关键词规划师',
          summaryZh: '获取搜索量与相关词，量化市场需求规模。',
          tools: [T.keywordPlanner],
        },
        {
          id: 'ai-research-agent',
          name: 'AI Research Agent',
          nameEn: 'AI research agents',
          summary: 'Trợ lý AI tự tìm, đọc và tổng hợp nhiều nguồn thành báo cáo; cần kiểm chứng lại nguồn.',
          summaryEn: 'AI assistants that search, read and synthesise many sources into a report; always verify sources.',
          nameZh: 'AI 研究智能体',
          summaryZh: '自动检索、阅读并汇总多源信息的 AI 助手（需核验来源）。',
          tagAliases: ['Deep Research', 'AI Agent'],
          tools: [T.perplexity, T.gemini, T.chatgpt, T.manus, T.genspark, T.storm],
        },
      ],
    },
  ],
};

export const categoryTopicMaps: CategoryTopicMap[] = [marketCustomerResearch, digitalMarketingStrategyMap];

export function getTopicMap(categorySlug?: string): CategoryTopicMap | undefined {
  if (!categorySlug) return undefined;
  return categoryTopicMaps.find((m) => m.categorySlug === categorySlug);
}

export function findTopicLeaf(
  map: CategoryTopicMap,
  leafId?: string | null,
): { branch: TopicMapBranch; leaf: TopicMapLeaf } | undefined {
  if (!leafId) return undefined;
  for (const branch of map.branches) {
    const leaf = branch.leaves.find((l) => l.id === leafId);
    if (leaf) return { branch, leaf };
  }
  return undefined;
}

export const normalizeTopicKey = (value: string): string =>
  value
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();

/** Bài viết thuộc một chủ đề con: khớp slug khai báo hoặc khớp thẻ với tên / tagAliases. */
export function articleMatchesLeaf(article: ArticleListItem, leaf: TopicMapLeaf): boolean {
  if (leaf.articleSlugs?.includes(article.slug)) return true;
  const keys = new Set([leaf.name, ...(leaf.tagAliases || [])].map(normalizeTopicKey));
  return (article.tags || []).some((tag) => keys.has(normalizeTopicKey(tag)));
}
