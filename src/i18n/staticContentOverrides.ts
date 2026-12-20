import type { SupportedLanguage } from './i18nService';

export interface AgencyZhOverride {
  tagline: string;
  excerpt: string;
  description: string;
  category: string;
  headquarters: string;
  agencyType: string;
  services: string[];
  strengths: string[];
  studentOpportunity: string;
}

export const AGENCY_ZH_OVERRIDES: Record<string, AgencyZhOverride> = {
  'ogilvy-vietnam': {
    tagline: '隶属于 WPP 集团的顶级全球创意与整合传播网络',
    excerpt: '在越南极具影响力的跨国代理商集团之一，在广告创意、公关 (PR)、社交营销与战略咨询领域处于领先地位。',
    description:
      'Ogilvy Vietnam（包括 T&A Ogilvy）隶属于全球传播巨头 WPP 集团，深耕越南市场多年，服务涵盖品牌战略规划、大型创意战役、公关与影响力营销 (PR & Influence)、社交内容及客户体验转型 (CX)。公司长期在 Cannes Lions、Spikes Asia 与 MMA Smarties 等国际权威奖项中斩获殊荣。',
    category: '创意与整合营销 (IMC)',
    headquarters: '胡志明市',
    agencyType: '全球网络 (Global Network)',
    services: ['品牌战略', '整合营销战役 (IMC)', '公关与影响力 (PR & Influence)', '社交媒体营销', '客户体验 (CX)'],
    strengths: [
      '遵循国际化标准作业流程与系统化的战略思考框架',
      '覆盖创意、PR、社交与数字体验的全链路整合服务生态',
      '在越南广告行业享有盛誉的青年营销人才培养体系',
    ],
    studentOpportunity:
      '长期在胡志明市与河内招募 Account Intern、Planning Intern、Creative/Copywriting Intern 与 PR Intern。适合具备敏锐策略思维及良好英语能力的学生申请。',
  },
};

export interface CaseStudyBodyOverride {
  title: string;
  executiveSummary: string;
  industry: string;
  countryOrRegion: string;
  frameworksUsed: string[];
  keyMetrics: { label: string; value: string; note: string }[];
  contextHtml: string;
  insightAnatomy: { observation: string; tension: string; consumerTruth: string };
  cmoDilemma: {
    situationPrompt: string;
    options: { id: 'A' | 'B' | 'C'; label: string; rationale: string; isActualChoice: boolean }[];
  };
  strategyAndExecutionHtml: string;
  resultsAndImpactHtml: string;
  criticalReviewHtml: string;
  studentToolkit: {
    slideOutline: string[];
    discussionQuestions: string[];
    apaReference: string;
  };
}

export const CASE_STUDY_OVERRIDES: Record<string, Partial<Record<'en' | 'zh', CaseStudyBodyOverride>>> = {
  'bitis-hunter-di-de-tro-ve-tre-hoa-thuong-hieu': {
    en: {
      title: 'Biti’s Hunter — "Go to Return": Rejuvenating a 35-Year-Old Heritage Footwear Brand',
      executiveSummary:
        'Biti’s Hunter’s 2017 Tet campaign tackled the challenge of rejuvenating a 35-year-old heritage brand perceived as durable yet dated. By sparking a #TeamGo vs. #TeamReturn cultural debate and pairing it with music marketing, Biti’s reached 300% of its sales target in 7 days.',
      industry: 'Fashion & Footwear',
      countryOrRegion: 'Vietnam',
      frameworksUsed: [
        'Brand Rejuvenation',
        'Cultural Tension & Insight',
        'IMC Phasing (Teasing – Booming – Sustain)',
        'Influencer Debate',
      ],
      keyMetrics: [
        { label: 'Week-1 Sales', value: '300% KPI', note: 'Exceeded campaign sales target in 7 days' },
        { label: 'MV Views (YouTube)', value: '21M+', note: 'Within the first month of release' },
        { label: 'International Awards', value: 'PR Asia & MMA', note: 'Gold at PR Asia Awards & MMA Smarties 2017' },
      ],
      contextHtml: `
        <p>Before 2016, Binh Tien (Biti’s) enjoyed massive nationwide awareness thanks to its iconic slogan, yet it faced severe <strong>Brand Aging</strong>. Among urban Millennials and Gen Z, Biti’s was closely associated with school sandals and foam slippers — durable, but unfashionable compared with Nike, Adidas, or imported sneakers.</p>
        <p>When launching the lightweight <strong>Biti’s Hunter</strong> sneaker line to win back young shoppers, the biggest hurdle was not product performance, but perception: how do you make young consumers proud to wear a local brand during Tet — when every rival pours budgets into traditional family-reunion advertising?</p>
      `,
      insightAnatomy: {
        observation:
          'During Tet, mass media is flooded with “come home for the holidays” messages, yet many young adults actually choose to travel and explore during their longest break of the year.',
        tension:
          'Young people crave freedom to explore the world (#TeamGo), yet feel guilty about parental expectations and the social norm that “Tet means staying home” (#TeamReturn).',
        consumerTruth:
          'Young people do not travel to escape family; journeys help them mature and appreciate coming home even more. “Going” and “Returning” are not opposites — they are two halves of the same journey.',
      },
      cmoDilemma: {
        situationPrompt:
          'Imagine you are Biti’s Marketing Director in late 2016. Your budget cannot match multinational rivals dominating traditional Tet reunion ads. Which strategy would you choose for Biti’s Hunter?',
        options: [
          {
            id: 'A',
            label: 'Run TVCs highlighting “Biti’s Hunter — Lightweight, durable shoes for every spring trip”',
            rationale:
              'Safe and focused on functional benefits, but easily drowned out among hundreds of Tet ads and lacks an emotional hook or reason for young audiences to share online.',
            isActualChoice: false,
          },
          {
            id: 'B',
            label: 'Spark a social debate (#TeamGo vs. #TeamReturn), then resolve it with the “Go to Return” music video',
            rationale:
              'Correct! Putting youth at the center of a genuine cultural tension generated massive organic Earned Media before the brand released Soobin Hoang Son’s MV (amplified by a subtle cameo in Son Tung M-TP’s viral MV) to lock in the message.',
            isActualChoice: true,
          },
          {
            id: 'C',
            label: 'Offer a deep 40% year-end discount to compete head-on with imported sneakers on price',
            rationale:
              'Heavy discounting right at launch destroys efforts to elevate Brand Equity, keeping Biti’s Hunter trapped in the low-budget perception tier.',
            isActualChoice: false,
          },
        ],
      },
      strategyAndExecutionHtml: `
        <h3>3-Phase IMC Campaign Architecture</h3>
        <p>Working alongside agency Dentsu Redder, the campaign followed a tightly sequenced integrated marketing funnel:</p>
        <ul>
          <li><strong>Phase 1 — Trigger (Spark the debate):</strong> Youth-favorite KOLs split into two camps on Facebook: <em>#TeamGo</em> (championing travel and youth experiences) and <em>#TeamReturn</em> (championing family tradition). The brand intentionally stepped back to let the community debate organically.</li>
          <li><strong>Phase 2 — Booming (Emotional resolution):</strong> Launched the music video <em>“Go to Return”</em> on New Year’s Eve with the unifying message: <em>“Travel far to truly return.”</em> Simultaneously, Biti’s Hunter appeared naturally in Son Tung M-TP’s viral music video, creating a dual cultural amplifier.</li>
          <li><strong>Phase 3 — Sustain & Conversion:</strong> Activated online distribution on Tiki, Lazada, and Biti’s retail stores to convert brand love directly into completed orders.</li>
        </ul>
      `,
      resultsAndImpactHtml: `
        <ul>
          <li><strong>Business Impact:</strong> Achieved <strong>300% of the sales target</strong> in the first 7 days, causing widespread sell-outs across retail stores.</li>
          <li><strong>Media Reach:</strong> The music video surpassed 21 million YouTube views in month one, holding top trending and music chart positions for weeks.</li>
          <li><strong>Industry Recognition:</strong> Won Gold at PR Asia Awards 2017 and MMA Smarties honors, establishing the blueprint for multiple annual “Go to Return” seasons.</li>
        </ul>
      `,
      criticalReviewHtml: `
        <p><strong>Key Limitation:</strong> Explosive demand led to stockouts of popular sizes and shipping delays during peak season — a classic reminder to synchronize <em>Promotion</em> with <em>Place / Supply Chain</em> readiness.</p>
        <p><strong>If Executed in 2026:</strong> Beyond a 4–5 minute YouTube MV and Facebook debate, the brand would extend into short-form video (TikTok / Reels) with UGC challenges and integrate TikTok Shop to compress the path from emotional viewing to instant checkout.</p>
      `,
      studentToolkit: {
        slideOutline: [
          'Slide 1: Biti’s pre-2016 context — Brand Aging & Gen Z perception barriers',
          'Slide 2: Consumer Insight Anatomy — #TeamGo vs. #TeamReturn Tet tension',
          'Slide 3: Big Idea & 3-phase IMC architecture (Trigger – Booming – Conversion)',
          'Slide 4: Measured results (300% KPI sales, Earned Media, MMA Smarties)',
          'Slide 5: Critical supply-chain lessons & adaptation for modern local brands',
        ],
        discussionQuestions: [
          'Why did Biti’s let KOLs lead the #TeamGo vs. #TeamReturn debate instead of speaking directly as a brand from day one?',
          'If a brand repeats the same music-marketing formula year after year, what risk does it face (Wear-out Effect)?',
          'How can Biti’s Hunter retain young customers for repeat purchases outside the Tet season?',
        ],
        apaReference:
          'Dentsu Redder & MMA Global. (2017). Biti’s Hunter — Go to Return Case Study. MMA Smarties Awards Vietnam.',
      },
    },
    zh: {
      title: 'Biti’s Hunter —《出发只为归来》：35 年国民鞋履品牌的年轻化逆袭',
      executiveSummary:
        'Biti’s Hunter 2017 年春节战役成功破解了 35 年老字号“耐穿但过时”的品牌老化难题。通过引爆 #出发派 与 #归家派 的文化争论，并结合音乐营销，品牌在短短 7 天内达成 300% 销售目标。',
      industry: '时尚与鞋履',
      countryOrRegion: '越南',
      frameworksUsed: ['品牌年轻化 (Brand Rejuvenation)', '文化冲突与洞察 (Cultural Tension)', 'IMC 三阶段架构', 'KOL 议题辩论'],
      keyMetrics: [
        { label: '首周销量', value: '300% KPI', note: '仅用 7 天即超额完成销售目标' },
        { label: 'MV 播放量 (YouTube)', value: '2,100 万+', note: '上线首月自然流量爆发' },
        { label: '国际奖项', value: 'PR Asia & MMA', note: '斩获 2017 PR Asia 金奖及 MMA Smarties 大奖' },
      ],
      contextHtml: `
        <p>2016 年前，平仙鞋业 (Biti’s) 拥有极高的国民知名度，却面临严重的<strong>品牌老化 (Brand Aging)</strong>危机。在城市千禧一代与 Z 世代眼中，Biti’s 仅代表耐穿却缺乏时尚感的学生凉鞋与拖鞋，难以抗衡 Nike、Adidas 等国际品牌。</p>
        <p>推出轻量化运动鞋 <strong>Biti’s Hunter</strong> 时，最大挑战并非产品功能，而是认知壁垒：如何在各大巨头重金砸向“团圆温情”的春节档，让年轻人自豪地穿上本土运动鞋？</p>
      `,
      insightAnatomy: {
        observation: '春节期间媒体铺天盖地宣传“回家过年”，但现实中许多年轻人却选择在一年最长的假期外出旅行、探索世界。',
        tension: '年轻人渴望自由探索外部世界（#出发派），却又因父母期待与“过年就该在家”的传统观念心存愧疚（#归家派）。',
        consumerTruth: '年轻人远行并不是为了逃避家庭，恰恰是旅途让他们成长，并更懂得归家的珍贵。“出发”与“归来”并非对立，而是同一段旅程的两半。',
      },
      cmoDilemma: {
        situationPrompt: '假设你是 2016 年底 Biti’s 的营销总监，预算无法正面硬刚跨国巨头的春节团圆广告轰炸，你会为 Biti’s Hunter 选择哪条破局路径？',
        options: [
          {
            id: 'A',
            label: '投放 TVC 强调“Biti’s Hunter——轻便耐穿，陪伴每次春日出行”',
            rationale: '诉求安全且聚焦功能利益，但在数百条春节广告中极易淹没，缺乏情绪共鸣与社交分享动力。',
            isActualChoice: false,
          },
          {
            id: 'B',
            label: '在社媒引爆 #出发派 vs #归家派 辩论，再发布《出发只为归来》MV 化解矛盾',
            rationale: '完全正确！将年轻人置于真实文化冲突中心，先行斩获海量自然赢得媒体 (Earned Media)，随后借由顶流歌手 MV 与自然植入引爆情感收口。',
            isActualChoice: true,
          },
          {
            id: 'C',
            label: '年底直接 6 折大促，与进口球鞋展开正面价格战',
            rationale: '新品期深折会彻底摧毁品牌资产 (Brand Equity) 升级努力，令产品继续被锁死在廉价心智区间。',
            isActualChoice: false,
          },
        ],
      },
      strategyAndExecutionHtml: `
        <h3>三阶段 IMC 整合营销架构</h3>
        <p>品牌携手 Dentsu Redder，沿着整合营销漏斗严密推进：</p>
        <ul>
          <li><strong>第一阶段 — Trigger（引爆辩论）：</strong>多位青年意见领袖在 Facebook 分成两派展开讨论：<em>#出发派</em>（支持探索体验）与 <em>#归家派</em>（坚守家庭团圆）。品牌刻意隐身幕后，让社区自由发酵。</li>
          <li><strong>第二阶段 — Booming（情感爆发）：</strong>在跨年夜发布 MV<em>《出发只为归来》</em>，给出温暖的和解答案——<em>“走得越远，越懂得归来”</em>。同时，鞋款自然植入另一位现象级歌手的爆款 MV，形成双核共振。</li>
          <li><strong>第三阶段 — Sustain & Conversion（销售转化）：</strong>迅速打通 Tiki、Lazada 等电商及线下门店库存，将品牌好感直接转化为订单成交。</li>
        </ul>
      `,
      resultsAndImpactHtml: `
        <ul>
          <li><strong>商业成果：</strong>上线 7 天即达成 <strong>300% 销售目标</strong>，多地门店热卖断码。</li>
          <li><strong>传播声量：</strong>MV 首月 YouTube 播放突破 2,100 万次，连续多周霸榜热门与音乐榜单。</li>
          <li><strong>专业认可：</strong>荣获 2017 PR Asia 金奖及 MMA Smarties 大奖，并奠定了延续多季的经典春节 IP。</li>
        </ul>
      `,
      criticalReviewHtml: `
        <p><strong>局限反思：</strong>销量爆发导致热门尺码大面积缺货及高峰期物流延迟——这是 <em>Promotion（传播）</em> 与 <em>Place/Supply Chain（供应链）</em> 脱节的经典教训。</p>
        <p><strong>若在 2026 年重做：</strong>除长视频 MV 外，必须联动短视频矩阵（TikTok/Reels）发起 UGC 挑战，并接入 TikTok Shop，缩短从情绪种草到即时下单的转化路径。</p>
      `,
      studentToolkit: {
        slideOutline: [
          '第 1 页：2016 前 Biti’s 背景——品牌老化与 Z 世代认知壁垒',
          '第 2 页：消费者洞察拆解——#出发派 vs #归家派 冲突',
          '第 3 页：核心创意与三阶段 IMC 架构',
          '第 4 页：量化成果（300% KPI、自然声量与国际奖项）',
          '第 5 页：供应链批判反思与本土品牌迁移启示',
        ],
        discussionQuestions: [
          '为何 Biti’s 不在一开始就由官方发声，而是让 KOL 率先引领辩论？',
          '如果连续多年重复同一种音乐营销套路，品牌会面临什么风险（审美疲劳效应）？',
          '如何在春节淡季之外持续吸引年轻消费者复购 Biti’s Hunter？',
        ],
        apaReference:
          'Dentsu Redder & MMA Global. (2017). Biti’s Hunter — Go to Return Case Study. MMA Smarties Awards Vietnam.',
      },
    },
  },
};

export interface ArticleBodyOverride {
  title: string;
  excerpt: string;
  content: string;
}

export const ARTICLE_OVERRIDES: Record<string, Partial<Record<'en' | 'zh', ArticleBodyOverride>>> = {
  'peso-paid-earned-shared-owned-media': {
    en: {
      title: 'Coordinating Paid, Earned, Shared, and Owned Media with the PESO Model',
      excerpt:
        'Use a sample workshop article to map activities and metrics across four media types — from landing pages to community discussions and paid amplification.',
      content: `
<p>Suppose your team has a sample data-analysis guide and wants to use it to drive workshop registrations. Gini Dietrich’s PESO model groups activities into Paid, Earned, Shared, and Owned media so teams can coordinate distribution and measure outcomes cleanly (<a href="https://armentdietrich.com/peso-model/" target="_blank" rel="noopener noreferrer">Arment Dietrich, The PESO Model</a>).</p>
<h2>Owned media stores the source content and tracks updates</h2>
<p>Publish the sample guide on your own website with a clear last-updated date and a link to the registration page. Use permission-based email to announce new editions. Assign one owner to maintain the page and verify links. Track sample-guide reading sessions, registration clicks, and email click-through rate (CTR).</p>
<h2>Shared media sparks community conversation</h2>
<p>Post a discussion question built around the sample dataset inside class or practitioner groups where permitted. Invite members to share their calculation methods and respond with concrete examples. Tag links with source parameters and prioritize substantive comments and referral sessions back to the guide. Reach and discussion quality depend on each community’s rules and platform mechanics.</p>
<h2>Earned media relies on independent third-party judgment</h2>
<p>Pitch the sample guide and workshop details to student newspaper editors or industry newsletters. Let them evaluate it independently and decide how to cover it. Record the referring source, coverage framing, and referral sessions to your website. Any paid placement must be classified under Paid media according to the agreement.</p>
<h2>Paid media amplifies content showing strong signals</h2>
<p>Select a format students already use when reading the guide. Buy limited reach with a promise that matches the landing page, and measure cost per registration start or paid ticket. If an organic post is later boosted with ad spend, track the organic and paid phases separately to read true incremental cost and results.</p>
<h2>Coordinating the schedule and reconciling metrics</h2>
<p>Day 1: publish Owned. Day 2: open Shared discussion. Day 3: send Earned pitches. Day 5: test Paid amplification once the landing page converts smoothly. Reconcile ticket counts using unique order IDs rather than summing self-reported conversions from every channel — this prevents double-counting the same transaction.</p>
<h2>Practical exercise</h2>
<p>Build a 7-day PESO schedule for another product or event. For each media type, note who controls visibility, the exact reader action you expect, and one ratio metric with a clear denominator.</p>
<h2>Further reading</h2>
<ul>
  <li><a href="/noi-dung-duoc-chia-se-cam-xuc-huu-ich">How to design shareable, high-utility content</a></li>
  <li><a href="/multi-channel-omnichannel-noi-diem-cham">Designing smooth handoffs across channels</a></li>
</ul>
      `,
    },
    zh: {
      title: '运用 PESO 模型协同 Paid、Earned、Shared 与 Owned 媒体',
      excerpt: '以一份工作坊样例文章为例，系统规划四种媒体类型的落地动作与衡量指标，涵盖官网落地页、社群讨论与付费放大。',
      content: `
<p>假设团队手头有一份数据分析样例文章，希望借此为工作坊招生。Gini Dietrich 提出的 PESO 模型将营销触点分为 Paid（付费）、Earned（赢得）、Shared（分享）与 Owned（自有）四类，帮助团队统筹分发节奏并科学衡量效果（<a href="https://armentdietrich.com/peso-model/" target="_blank" rel="noopener noreferrer">Arment Dietrich, The PESO Model</a>）。</p>
<h2>Owned（自有媒体）沉淀核心内容并保持更新</h2>
<p>将样例文章发布于官方站点，明确标注更新日期并挂载报名页链接。通过经用户授权的邮件列表推送新版通知。指定专人维护页面与校验链接有效性，重点追踪样例阅读会话数、报名按钮点击量及邮件点击率 (CTR)。</p>
<h2>Shared（分享媒体）激发社群互动与讨论</h2>
<p>在符合规则的前提下，将基于样例数据的讨论题发至课程群或行业社群，邀请成员分享计算思路并给出示范解答。为链接添加来源参数 (UTM)，重点关注高质量讨论及回流阅读会话数。</p>
<h2>Earned（赢得媒体）依赖第三方独立背书</h2>
<p>将样例文章与工作坊资料投稿至校媒或行业资讯编辑部，由对方独立评估是否报道及如何呈现。记录引用来源、报道角度及引流会话数。若涉及付费软文合作，则须按交易本质归类至 Paid。</p>
<h2>Paid（付费媒体）放大已验证有效的内容</h2>
<p>选择学生群体习惯阅读的广告格式，在受控预算下测试有限曝光，保持广告承诺与落地页高度一致，并衡量单次发起报名或购票成本。若自然爆款后续追加投放，应将自然阶段与付费阶段拆开核算真实增量回报。</p>
<h2>排期协同与数据对账</h2>
<p>第 1 天发布 Owned；第 2 天启动 Shared 互动；第 3 天发出 Earned 媒体沟通；第 5 天在落地页验证顺畅后小额测试 Paid。最终以唯一订单号核对票量，避免把各渠道自报转化直接相加导致重复计算。</p>
<h2>实战练习</h2>
<p>为另一款产品或活动制定 7 天 PESO 分发排期。针对每种媒体类型，写明曝光控制方、期望读者完成的动作，以及一项带有明确分母的比率指标。</p>
<h2>延伸阅读</h2>
<ul>
  <li><a href="/noi-dung-duoc-chia-se-cam-xuc-huu-ich">如何设计高价值可分享内容</a></li>
  <li><a href="/multi-channel-omnichannel-noi-diem-cham">设计顺畅的多渠道/全渠道触点衔接</a></li>
</ul>
      `,
    },
  },
};

export function getAgencyZhOverride(slug?: string): AgencyZhOverride | undefined {
  return slug ? AGENCY_ZH_OVERRIDES[slug] : undefined;
}

export function getCaseStudyOverride(slug: string | undefined, lang: SupportedLanguage): CaseStudyBodyOverride | undefined {
  if (!slug || lang === 'vi') return undefined;
  return CASE_STUDY_OVERRIDES[slug]?.[lang] ?? CASE_STUDY_OVERRIDES[slug]?.en;
}

export function getArticleBodyOverride(slug: string | undefined, lang: SupportedLanguage): ArticleBodyOverride | undefined {
  if (!slug || lang === 'vi') return undefined;
  return ARTICLE_OVERRIDES[slug]?.[lang] ?? ARTICLE_OVERRIDES[slug]?.en;
}
