import { getLanguage, tx } from '../../i18n/i18nService';
import type { ChannelId, IndustryId, IndustryModel, BrandScaleId } from '../../services/budgetMmm/presets';
import { channelLabel } from '../../services/budgetMmm/engine';

export type LocalizedText = { vi: string; en: string; zh: string };

export const simLocale = (): string => {
  const lang = getLanguage();
  return lang === 'zh' ? 'zh-CN' : lang === 'en' ? 'en-US' : 'vi-VN';
};

export const simL = (vi: string, en: string, zh: string): string => tx({ vi, en, zh });

// ---------------------------------------------------------------------------
// Generic map lookup helper (returns fallback when key is missing)
// ---------------------------------------------------------------------------
export function pickLocalized(
  map: Record<string, LocalizedText>,
  key: string,
  fallback: string,
): string {
  const entry = map[key];
  return entry ? tx(entry) : fallback;
}

// ---------------------------------------------------------------------------
// Lab 1: Budget MMM (Ngân sách đa kênh)
// ---------------------------------------------------------------------------
export const MMM_CHANNEL_NAME: Record<ChannelId, LocalizedText> = {
  sem: { vi: 'Google Search (SEM)', en: 'Google Search (SEM)', zh: 'Google Search (SEM)' },
  paid_social: { vi: 'Meta & TikTok Ads', en: 'Meta & TikTok Ads', zh: 'Meta & TikTok Ads' },
  seo: { vi: 'SEO & Content Hub', en: 'SEO & Content Hub', zh: 'SEO 与内容中心' },
  kol: { vi: 'KOL / KOC & Affiliate', en: 'KOL / KOC & Affiliate', zh: 'KOL / KOC 与联盟分销' },
  marketplace: {
    vi: 'Quảng cáo Sàn TMĐT (Shopee/TikTok Shop)',
    en: 'Marketplace Ads (Shopee/TikTok Shop)',
    zh: '电商平台广告 (Shopee/TikTok Shop)',
  },
  crm: { vi: 'CRM: Email, Zalo OA/ZNS', en: 'CRM: Email, Zalo OA/ZNS', zh: 'CRM：邮件 / Zalo OA·ZNS' },
};

export const MMM_CHANNEL_SHORT: Record<ChannelId, LocalizedText> = {
  sem: { vi: 'Search', en: 'Search', zh: '搜索广告' },
  paid_social: { vi: 'Paid Social', en: 'Paid Social', zh: '付费社交' },
  seo: { vi: 'SEO/Content', en: 'SEO/Content', zh: 'SEO/内容' },
  kol: { vi: 'KOL/KOC', en: 'KOL/KOC', zh: 'KOL/KOC' },
  marketplace: { vi: 'Sàn TMĐT', en: 'Marketplace', zh: '电商平台' },
  crm: { vi: 'CRM', en: 'CRM', zh: 'CRM' },
};

export const MMM_CHANNEL_OVERRIDE: Partial<Record<IndustryId, Partial<Record<ChannelId, LocalizedText>>>> = {
  edtech: {
    marketplace: {
      vi: 'Sàn khóa học / Affiliate',
      en: 'Course Marketplace / Affiliate',
      zh: '课程平台 / 联盟分销',
    },
  },
  fb_retail: {
    marketplace: {
      vi: 'App giao đồ ăn (Grab/ShopeeFood)',
      en: 'Food Delivery Apps (Grab/ShopeeFood)',
      zh: '外卖平台 (Grab/ShopeeFood)',
    },
  },
};

export const mmmChannelName = (industry: IndustryModel, id: ChannelId): string => {
  const override = MMM_CHANNEL_OVERRIDE[industry.id]?.[id];
  if (override) return tx(override);
  const meta = MMM_CHANNEL_NAME[id];
  return meta ? tx(meta) : channelLabel(industry, id);
};

export const mmmChannelShort = (id: ChannelId): string => tx(MMM_CHANNEL_SHORT[id]);

export const MMM_INDUSTRY_TITLE: Record<IndustryId, LocalizedText> = {
  d2c_beauty: { vi: 'Mỹ phẩm D2C', en: 'D2C Beauty', zh: 'D2C 美妆' },
  edtech: { vi: 'EdTech / Khóa học online', en: 'EdTech / Online Courses', zh: 'EdTech / 在线课程' },
  saas_b2b: { vi: 'SaaS B2B', en: 'B2B SaaS', zh: 'B2B SaaS' },
  fb_retail: { vi: 'Chuỗi F&B', en: 'F&B Chain', zh: '连锁餐饮 (F&B)' },
  fintech_re: { vi: 'Tài chính / BĐS (lead-gen)', en: 'Finance / Real Estate (lead-gen)', zh: '金融 / 地产 (线索获客)' },
};

export const MMM_INDUSTRY_INSIGHT: Record<IndustryId, LocalizedText> = {
  d2c_beauty: {
    vi: 'Sàn và KOC kéo doanh thu mạnh nhưng phí sàn + hoa hồng affiliate có thể ăn gần 1/3 doanh thu. Paid Social tạo nhu cầu cho cả Search và Sàn.',
    en: 'Marketplaces and KOCs drive strong revenue, but platform fees plus affiliate commissions can take nearly 1/3 of sales. Paid Social fuels demand for both Search and Marketplaces.',
    zh: '电商平台与 KOC 能拉动高营收，但平台抽成加联盟佣金可能吞掉近 1/3 收入。Paid Social 同时为 Search 与平台导流。',
  },
  edtech: {
    vi: 'Search và SEO bắt người đang tìm khóa học; nội dung tích lũy lâu. Giảm giá sâu kích cầu nhưng học viên cũ ít mua lại.',
    en: 'Search and SEO capture active course seekers; content compounds over time. Deep discounts lift volume, but repeat purchases are low.',
    zh: 'Search 与 SEO 承接主动找课用户，内容复利周期长。大幅折扣能拉动销量，但老学员复购率较低。',
  },
  saas_b2b: {
    vi: 'Search và SEO là xương sống vì khách B2B chủ động tìm giải pháp. KOL và Sàn gần như vô dụng. LTV cao nên chấp nhận CAC cao.',
    en: 'Search and SEO form the backbone because B2B buyers actively look for solutions. KOLs and Marketplaces are nearly irrelevant. High LTV supports a higher CAC.',
    zh: 'B2B 客户主动搜解决方案，Search 与 SEO 是核心支柱；KOL 与电商平台几乎无效。高 LTV 允许更高的 CAC。',
  },
  fb_retail: {
    vi: 'Doanh thu nền tại cửa hàng rất lớn nên voucher toàn hệ thống dễ "trợ giá" cho khách đằng nào cũng mua. App giao đồ ăn thu phí 25–30%.',
    en: 'Storefront baseline revenue is huge, so site-wide vouchers easily subsidize buyers who would purchase anyway. Food delivery apps charge 25–30% commission.',
    zh: '门店自然基线营收很高，全场券容易补贴本来就会买的老客。外卖平台抽成高达 25–30%。',
  },
  fintech_re: {
    vi: 'Search chiếm ưu thế vì nhu cầu chủ động. Paid Social tạo nhiều lead nhưng chất lượng thấp hơn. Khuyến mãi gần như không kích cầu.',
    en: 'Search dominates thanks to high-intent demand. Paid Social generates volume at lower lead quality. Discounts barely move demand.',
    zh: '高意向需求让 Search 占绝对主导。Paid Social 线索多但质量偏低，促销几乎无法刺激需求。',
  },
};

export const MMM_INDUSTRY_UNIT: Record<IndustryId, LocalizedText> = {
  d2c_beauty: { vi: 'đơn hàng', en: 'orders', zh: '笔订单' },
  edtech: { vi: 'học viên', en: 'students', zh: '名学员' },
  saas_b2b: { vi: 'hợp đồng', en: 'contracts', zh: '份合同' },
  fb_retail: { vi: 'đơn hàng', en: 'orders', zh: '笔订单' },
  fintech_re: { vi: 'hợp đồng', en: 'deals', zh: '单成交' },
};

export const MMM_SCALE_TITLE: Record<BrandScaleId, LocalizedText> = {
  startup: { vi: 'Startup (quy mô ×0,35)', en: 'Startup (scale ×0.35)', zh: '初创品牌 (规模 ×0.35)' },
  sme: { vi: 'Doanh nghiệp vừa (×1)', en: 'Mid-size SME (×1)', zh: '中型企业 (×1)' },
  enterprise: { vi: 'Thương hiệu lớn (×4)', en: 'Enterprise Brand (×4)', zh: '大型品牌 (×4)' },
};

export const MMM_EVENT_TEXT: Record<string, { title: LocalizedText; desc: LocalizedText; lesson: LocalizedText }> = {
  normal: {
    title: { vi: 'Tháng bình thường', en: 'Normal Month', zh: '常规月份' },
    desc: { vi: 'Giá thầu và sức mua ổn định.', en: 'Ad auction prices and buyer demand are stable.', zh: '竞价成本与消费需求平稳。' },
    lesson: { vi: 'Tháng nền để đo hiệu quả thật của từng kênh.', en: 'Baseline month for measuring each channel’s true efficiency.', zh: '用于衡量各渠道真实效率的基准月。' },
  },
  double_day: {
    title: { vi: 'Sale ngày đôi (9.9 / 10.10 / 12.12)', en: 'Double-day Sale (9.9 / 10.10 / 12.12)', zh: '双日大促 (9.9 / 10.10 / 12.12)' },
    desc: { vi: 'Sức mua tăng 15%, giá thầu tăng 20%, sàn TMĐT hút traffic mạnh.', en: 'Demand +15%, ad bids +20%, strong traffic surge on marketplaces.', zh: '需求 +15%，竞价 +20%，电商平台流量强劲飙升。' },
    lesson: { vi: 'Sức mua tăng nhanh hơn giá thầu thì nên dồn thêm ngân sách.', en: 'Scale spend when demand outpaces rising auction prices.', zh: '若需求增速快于竞价涨幅，适合加投预算。' },
  },
  mega_1111: {
    title: { vi: 'Siêu sale 11.11', en: '11.11 Mega Sale', zh: '双十一超级大促 (11.11)' },
    desc: { vi: 'Sức mua +45%, giá thầu +60%, sàn +35%, phí sàn cộng thêm 1,5 điểm % cho gói khuyến mãi.', en: 'Demand +45%, ad bids +60%, marketplace +35%, plus 1.5pp extra promo fee.', zh: '需求 +45%，竞价 +60%，平台流量 +35%，并额外增加 1.5% 促销服务费。' },
    lesson: { vi: 'Cầu tăng nhưng giá thầu tăng mạnh hơn. Ngành hưởng lợi từ sàn và khuyến mãi nên dồn tiền; ngành khác có thể chi ít lại và chờ tháng rẻ hơn.', en: 'Demand rises, but ad prices rise faster. Marketplace-heavy brands should push; others may pull back and save budget for cheaper months.', zh: '需求涨但流量成本涨得更猛。依赖平台与大促的品类可加码，其他品类可适当收缩等待更低成本月份。' },
  },
  tet: {
    title: { vi: 'Mùa Tết', en: 'Tet Holiday Peak', zh: '春节旺季 (Tet)' },
    desc: { vi: 'Sức mua quà tặng +35%, giá thầu +45%. Đối thủ đồng loạt tăng ngân sách.', en: 'Gifting demand +35%, ad bids +45% as competitors ramp up spending.', zh: '礼品需求 +35%，竞价 +45%，竞品同步加大投放。' },
    lesson: { vi: 'Cao điểm cuối năm: giữ ngân sách dự phòng cho tháng này thay vì tiêu hết sớm.', en: 'Year-end peak: reserve budget instead of spending it all too early.', zh: '年末峰值：提前预留预算，避免前期耗尽。' },
  },
  signal_loss: {
    title: { vi: 'Mất tín hiệu đo lường (iOS, cookie)', en: 'Signal Loss (iOS / Cookies)', zh: '追踪信号衰减 (iOS / Cookie)' },
    desc: { vi: 'Paid Social giảm 25% hiệu quả vì nhắm mục tiêu kém chính xác. CRM và SEO lên ngôi.', en: 'Paid Social loses 25% efficiency due to weaker targeting. CRM and SEO gain relative strength.', zh: '因定向精度下降，Paid Social 效率跌 25%，CRM 与 SEO 相对走强。' },
    lesson: { vi: 'Kênh sở hữu (owned) chống chịu tốt hơn kênh thuê (paid) khi nền tảng thay đổi.', en: 'Owned channels withstand platform shifts better than paid media.', zh: '面对平台规则变化，自有渠道比付费媒体更具韧性。' },
  },
  fee_hike: {
    title: { vi: 'Sàn tăng phí', en: 'Marketplace Fee Hike', zh: '电商平台涨佣' },
    desc: { vi: 'Phí sàn tăng thêm 4 điểm % (tương tự đợt tăng phí giao dịch 2026). Doanh thu không đổi nhưng lãi mỏng đi.', en: 'Marketplace fees rise by +4pp. Revenue holds steady, but margins shrink.', zh: '平台费率上调 4 个百分点，营收不变但利润变薄。' },
    lesson: { vi: 'Quyết định theo POAS (lợi nhuận/chi phí), không theo ROAS.', en: 'Steer budget by POAS (profit on ad spend), not ROAS.', zh: '预算决策应以 POAS（广告利润率）而非 ROAS 为准。' },
  },
  kol_crisis: {
    title: { vi: 'Khủng hoảng niềm tin KOL', en: 'KOL Trust Crisis', zh: 'KOL 信任危机' },
    desc: { vi: 'Một vụ KOL quảng cáo sai sự thật khiến khán giả nghi ngại: KOL/KOC giảm 45% hiệu quả.', en: 'A misleading endorsement scandal hurts audience trust: KOL/KOC efficiency drops 45%.', zh: '虚假宣传翻车事件打击观众信任，KOL/KOC 效率骤降 45%。' },
    lesson: { vi: 'Đa dạng kênh để giảm rủi ro tập trung.', en: 'Diversify channels to reduce concentration risk.', zh: '多渠道分散布局以降低集中度风险。' },
  },
  ai_creative: {
    title: { vi: 'AI tăng tốc sản xuất creative', en: 'AI Creative Acceleration', zh: 'AI 加速素材生产' },
    desc: { vi: 'Thử nhiều biến thể quảng cáo hơn với chi phí thấp: Paid Social +20%, Search +8%.', en: 'Rapid low-cost ad iteration lifts Paid Social +20% and Search +8%.', zh: '低成本批量测试广告变体，推动 Paid Social +20%、Search +8%。' },
    lesson: { vi: 'Hiệu quả creative làm cả đường cong dịch lên, không chỉ là chi thêm tiền.', en: 'Better creative shifts the entire response curve upward — not just spending more.', zh: '优质创意能整体抬高响应曲线，而不只是靠堆预算。' },
  },
  consumer_tight: {
    title: { vi: 'Người tiêu dùng thắt chặt chi tiêu', en: 'Consumer Belt-tightening', zh: '消费趋紧' },
    desc: { vi: 'Sức mua giảm 15%, khách cân nhắc lâu hơn.', en: 'Demand drops 15% and buyers deliberate longer.', zh: '消费需求下降 15%，用户决策周期拉长。' },
    lesson: { vi: 'Khi cầu giảm, đường cong dịch xuống: điểm tối ưu nằm ở mức chi thấp hơn.', en: 'Lower demand shifts the curve down: optimal spend is lower.', zh: '需求下行时曲线下移，最优预算相应降低。' },
  },
  competitor_war: {
    title: { vi: 'Đối thủ đốt tiền giành thị phần', en: 'Competitor Bidding War', zh: '竞品烧钱抢量' },
    desc: { vi: 'Đối thủ lớn đẩy giá thầu lên 25% và chiếm từ khóa thương hiệu.', en: 'A major rival pushes bids up 25% and contests brand keywords.', zh: '头部竞品将竞价推高 25% 并抢占品牌词。' },
    lesson: { vi: 'Không phải lúc nào cũng nên "đấu" giá: dời ngân sách sang kênh đối thủ không chạm tới.', en: 'Avoid bidding wars blindly: shift spend to channels rivals neglect.', zh: '切忌盲目硬刚竞价，可把预算转向竞品未覆盖的渠道。' },
  },
  algo_update: {
    title: { vi: 'Google cập nhật thuật toán', en: 'Google Algorithm Update', zh: 'Google 算法更新' },
    desc: { vi: 'Thứ hạng tự nhiên biến động: SEO giảm 30% trong tháng này.', en: 'Organic rankings fluctuate: SEO drops 30% this month.', zh: '自然排名震荡，本月 SEO 流量下降 30%。' },
    lesson: { vi: 'Kênh tích lũy vẫn có rủi ro ngắn hạn; nhìn hiệu quả theo nhiều tháng.', en: 'Compounding channels still face short-term volatility; judge them over multiple months.', zh: '复利型渠道仍有短期波动，需拉长到多个月评估。' },
  },
};

export const mmmEventTitle = (id: string, fallback: string): string =>
  MMM_EVENT_TEXT[id] ? tx(MMM_EVENT_TEXT[id].title) : fallback;
export const mmmEventDesc = (id: string, fallback: string): string =>
  MMM_EVENT_TEXT[id] ? tx(MMM_EVENT_TEXT[id].desc) : fallback;
export const mmmEventLesson = (id: string, fallback: string): string =>
  MMM_EVENT_TEXT[id] ? tx(MMM_EVENT_TEXT[id].lesson) : fallback;

export const MMM_MONTH_LABELS: LocalizedText[] = [
  { vi: 'Tháng 8', en: 'Month 8 (Aug)', zh: '第 8 月' },
  { vi: 'Tháng 9', en: 'Month 9 (Sep)', zh: '第 9 月' },
  { vi: 'Tháng 10', en: 'Month 10 (Oct)', zh: '第 10 月' },
  { vi: 'Tháng 11', en: 'Month 11 (Nov)', zh: '第 11 月' },
  { vi: 'Tháng 12', en: 'Month 12 (Dec)', zh: '第 12 月' },
  { vi: 'Tháng 1 (Tết)', en: 'Month 1 (Tet)', zh: '第 1 月 (春节)' },
];

export const mmmMonthLabel = (i: number, fallback: string): string =>
  MMM_MONTH_LABELS[i] ? tx(MMM_MONTH_LABELS[i]) : fallback;

export const MMM_BENCHMARK_NOTES: LocalizedText[] = [
  {
    vi: 'Phí cố định ngành mỹ phẩm, thời trang ~16,5–17%; Voucher Xtra 4–5,5%.',
    en: 'Beauty & fashion fixed fee ~16.5–17%; Voucher Xtra 4–5.5%.',
    zh: '美妆与服饰固定费率约 16.5–17%；Voucher Xtra 约 4–5.5%。',
  },
  {
    vi: 'Hoa hồng 14–19,8%, phí giao dịch 6%, 3.000đ/đơn; tổng phí ~23–29% giá trị đơn.',
    en: 'Commission 14–19.8%, transaction fee 6%, 3,000 VND/order; total ~23–29% of GMV.',
    zh: '佣金 14–19.8%，交易费 6%，3,000 VND/单；综合费率约占 GMV 的 23–29%。',
  },
  {
    vi: 'CPM 20.000–100.000đ, CPC 1.000–5.000đ, CPA 20.000–200.000đ.',
    en: 'CPM 20,000–100,000 VND, CPC 1,000–5,000 VND, CPA 20,000–200,000 VND.',
    zh: 'CPM 20,000–100,000 VND，CPC 1,000–5,000 VND，CPA 20,000–200,000 VND。',
  },
  {
    vi: 'Khung lý thuyết: adstock hình học + đường cong Hill + ROI biên.',
    en: 'Theoretical framework: geometric adstock + Hill curve + marginal ROI.',
    zh: '理论框架：几何广告存量 (adstock) + Hill 饱和曲线 + 边际 ROI。',
  },
  {
    vi: 'Phân rã doanh thu nền và doanh thu tăng thêm, tối ưu phân bổ ngân sách.',
    en: 'Decomposes baseline vs. incremental revenue and optimizes budget allocation.',
    zh: '拆解基线与增量营收，并优化预算分配。',
  },
];

// ---------------------------------------------------------------------------
// Lab 2: SEM Auction & SEO/GEO
// ---------------------------------------------------------------------------
export const SEM_INTENT_TEXT: Record<string, LocalizedText> = {
  brand: { vi: 'Thương hiệu', en: 'Brand', zh: '品牌词' },
  transactional: { vi: 'Mua hàng', en: 'Transactional', zh: '交易词' },
  commercial: { vi: 'Cân nhắc', en: 'Commercial', zh: '商业调研' },
  informational: { vi: 'Thông tin', en: 'Informational', zh: '信息词' },
};

export const SEM_MATCH_TEXT: Record<string, LocalizedText> = {
  exact: { vi: 'Chính xác', en: 'Exact', zh: '完全匹配' },
  phrase: { vi: 'Cụm từ', en: 'Phrase', zh: '词组匹配' },
  broad: { vi: 'Mở rộng', en: 'Broad', zh: '广泛匹配' },
};

export const SEM_LEVEL_TEXT: Record<string, LocalizedText> = {
  above: { vi: 'Trên trung bình', en: 'Above average', zh: '高于平均' },
  average: { vi: 'Trung bình', en: 'Average', zh: '平均水平' },
  below: { vi: 'Dưới trung bình', en: 'Below average', zh: '低于平均' },
};

export const SEM_INDUSTRY_TEXT: Record<string, { title: LocalizedText; insight: LocalizedText; conv: LocalizedText }> = {
  d2c_beauty: {
    title: { vi: 'Mỹ phẩm D2C (bán qua website)', en: 'D2C Beauty (own website)', zh: 'D2C 美妆（独立站）' },
    insight: {
      vi: 'Đơn hàng nhỏ, biên tốt, nhiều truy vấn "kiến thức da" bị AI Overviews trả lời thẳng. SEO nội dung là lợi thế dài hạn, Search trả phí nên dồn vào từ khóa mua hàng.',
      en: 'Smaller AOV with healthy margins; many skincare info queries are answered directly by AI Overviews. Content SEO compounds long-term while Paid Search should focus on transactional terms.',
      zh: '客单价偏低但毛利较好，大量护肤科普词被 AI Overview 直接截流。SEO 内容构建长期复利，付费搜索应聚焦交易型词。',
    },
    conv: { vi: 'đơn hàng', en: 'orders', zh: '订单' },
  },
  edu_ielts: {
    title: { vi: 'Trung tâm luyện thi IELTS (thu lead)', en: 'IELTS Prep Center (lead-gen)', zh: 'IELTS 培训中心（线索）' },
    insight: {
      vi: 'Mỗi lead đáng giá cao (khoảng 20% đăng ký khóa 12 triệu) nên CPC đắt. Từ khóa thông tin như "lệ phí thi" có lượng tìm lớn nhưng gần như toàn bị AI Overviews trả lời.',
      en: 'Each lead carries high expected value, driving expensive CPCs. Informational terms like exam fees attract huge volume but are mostly captured by AI Overviews.',
      zh: '单条线索价值高推升了高昂 CPC。“报名费”等信息词搜索量大，但几乎全被 AI Overview 直接回答。',
    },
    conv: { vi: 'lead', en: 'leads', zh: '线索' },
  },
  b2b_saas: {
    title: { vi: 'Phần mềm B2B cho SME (đăng ký dùng thử)', en: 'B2B SaaS for SMEs (free trial)', zh: 'B2B 企业软件（免费试用）' },
    insight: {
      vi: 'Ít lượt tìm nhưng mỗi khách dùng thử có giá trị kỳ vọng khoảng 1,5 triệu và biên phần mềm rất cao. Nội dung chuyên môn (E-E-A-T) quyết định khả năng được AI trích dẫn.',
      en: 'Lower search volume, but each trial signup carries high LTV and strong software margins. Expert E-E-A-T content drives AI citations.',
      zh: '搜索量虽小，但每个试用客户预期价值高且软件毛利极高。专业 E-E-A-T 内容决定了 AI 引用率。',
    },
    conv: { vi: 'đăng ký dùng thử', en: 'trials', zh: '试用注册' },
  },
  dental: {
    title: { vi: 'Nha khoa (dịch vụ địa phương, thu lead)', en: 'Dental Clinic (local lead-gen)', zh: '口腔诊所（本地线索）' },
    insight: {
      vi: 'CPC rất cao vì một ca niềng/implant trị giá hàng chục triệu. Truy vấn "gần đây" ưu tiên kết quả địa phương; câu hỏi chăm sóc răng thì AI Overviews trả lời gần hết.',
      en: 'CPCs are very high given high-ticket aligner/implant cases. "Near me" terms favor local results while dental care Q&As are mostly answered by AI Overviews.',
      zh: '正畸/种植单价高导致 CPC 极高。“附近”查询偏重本地结果，日常护牙问题多被 AI Overview 直接截流。',
    },
    conv: { vi: 'lịch hẹn', en: 'bookings', zh: '预约' },
  },
};

export const SEM_CLUSTER_TEXT: Record<string, { title: LocalizedText; desc: LocalizedText }> = {
  serum: {
    title: { vi: 'Serum & đặc trị', en: 'Serums & Treatments', zh: '精华与功效护肤' },
    desc: { vi: 'Trang danh mục, so sánh hoạt chất, hướng dẫn trị thâm', en: 'Category pages, active ingredient guides, dark-spot care', zh: '分类页、成分对比与淡斑指南' },
  },
  sunscreen: {
    title: { vi: 'Chống nắng', en: 'Sunscreen', zh: '防晒护理' },
    desc: { vi: 'Chọn kem chống nắng theo loại da, chỉ số SPF/PA', en: 'Choosing sunscreen by skin type and SPF/PA ratings', zh: '按肤质与 SPF/PA 选防晒' },
  },
  routine: {
    title: { vi: 'Kiến thức skincare', en: 'Skincare Guides', zh: '护肤科普' },
    desc: { vi: 'Quy trình dưỡng da, cách phối hoạt chất', en: 'Daily routines and ingredient pairing', zh: '护肤流程与成分搭配' },
  },
  khoa_hoc: {
    title: { vi: 'Khóa học & học phí', en: 'Courses & Tuition', zh: '课程与学费' },
    desc: { vi: 'Trang khóa học, lịch khai giảng, cam kết đầu ra', en: 'Course pages, schedules, score guarantees', zh: '课程介绍、开班时间与保分承诺' },
  },
  luyen_thi: {
    title: { vi: 'Luyện kỹ năng', en: 'Skill Practice', zh: '单项备考' },
    desc: { vi: 'Đề mẫu Writing, Speaking, bài chữa chi tiết', en: 'Writing/Speaking prompts with band critiques', zh: '写作与口语范文及精批' },
  },
  lo_trinh: {
    title: { vi: 'Lộ trình & kỳ thi', en: 'Roadmap & Exam Info', zh: '备考路径与考务' },
    desc: { vi: 'Lệ phí, lịch thi, so sánh chứng chỉ, lộ trình học', en: 'Fees, dates, test comparisons, study plans', zh: '考试费、考期、证书对比与学习规划' },
  },
  crm: {
    title: { vi: 'CRM', en: 'CRM', zh: 'CRM' },
    desc: { vi: 'Trang tính năng, so sánh giải pháp CRM, bảng giá', en: 'Feature pages, CRM comparisons, pricing', zh: '功能页、选型对比与定价' },
  },
  ban_hang: {
    title: { vi: 'Quản lý bán hàng & kho', en: 'Sales & Inventory', zh: '销售与进销存' },
    desc: { vi: 'Phần mềm bán lẻ, quản lý kho, POS', en: 'Retail POS, stock control, sales software', zh: '零售收银、库存管理与 POS' },
  },
  kien_thuc: {
    title: { vi: 'Kiến thức quản trị', en: 'Management Guides', zh: '管理科普' },
    desc: { vi: 'Mẫu KPI, quy trình chăm sóc khách hàng, template', en: 'KPI templates, service workflows, playbooks', zh: 'KPI 模板、客服流程与实战手册' },
  },
  nieng: {
    title: { vi: 'Niềng răng', en: 'Orthodontics / Braces', zh: '牙齿正畸' },
    desc: { vi: 'Bảng giá, so sánh mắc cài và khay trong suốt, ca thực tế', en: 'Pricing, brackets vs. aligners, real cases', zh: '价目表、托槽与隐形矫正对比及案例' },
  },
  implant: {
    title: { vi: 'Implant', en: 'Dental Implants', zh: '种植牙' },
    desc: { vi: 'Quy trình, chi phí, bảo hành trụ implant', en: 'Procedure, costs, implant warranties', zh: '手术流程、费用与质保' },
  },
  cham_soc: {
    title: { vi: 'Chăm sóc răng miệng', en: 'Oral Care', zh: '日常口腔护理' },
    desc: { vi: 'Cạo vôi, tẩy trắng, chăm sóc tại nhà', en: 'Scaling, whitening, home hygiene', zh: '洁牙、美白与居家护理' },
  },
};

export const SEM_EVENT_TEXT: Record<string, { title: LocalizedText; desc: LocalizedText; lesson: LocalizedText }> = {
  normal: {
    title: { vi: 'Thị trường bình thường', en: 'Normal Market', zh: '常态市场' },
    desc: { vi: 'Lượng tìm kiếm và giá thầu đối thủ ở mức thường.', en: 'Search volume and rival bids sit at baseline levels.', zh: '搜索量与竞品出价处于正常水平。' },
    lesson: { vi: 'Mốc để so sánh các bối cảnh khác.', en: 'Baseline for comparing market shocks.', zh: '用于对比其他市场事件的基准。' },
  },
  peak: {
    title: { vi: 'Mùa cao điểm cuối năm', en: 'Year-end Peak Season', zh: '年末旺季' },
    desc: { vi: 'Lượng tìm kiếm +35%, tỷ lệ chuyển đổi +10%, đối thủ tăng giá thầu 25%.', en: 'Volume +35%, CVR +10%, rival bids +25%.', zh: '搜索量 +35%，转化率 +10%，竞品出价 +25%。' },
    lesson: { vi: 'Cầu tăng thì giá trị mỗi click tăng: nâng ngân sách để không mất hiển thị vì hết tiền.', en: 'Higher demand raises value per click: raise budget to avoid losing impression share.', zh: '需求上涨抬高单次点击价值，适度提预算避免因耗尽预算错失展示。' },
  },
  brand_attack: {
    title: { vi: 'Đối thủ đấu thầu từ khóa thương hiệu', en: 'Competitor Brand Bidding', zh: '竞品抢投品牌词' },
    desc: { vi: 'Đối thủ đặt quảng cáo trên tên thương hiệu của bạn.', en: 'Rivals begin advertising on your brand term.', zh: '竞品开始在你的品牌词上投放广告。' },
    lesson: { vi: 'Khi có đối thủ chen trên SERP thương hiệu, quảng cáo brand mới thật sự tạo thêm click.', en: 'Brand ads become genuinely incremental when rivals appear on your brand SERP.', zh: '当竞品挤占品牌词结果页时，品牌词防守广告才真正具备增量价值。' },
  },
  cpc_war: {
    title: { vi: 'Đối thủ mới tham gia đấu thầu', en: 'Aggressive New Bidder', zh: '新竞品发起竞价战' },
    desc: { vi: 'Một đối thủ được gọi vốn đẩy giá thầu từ khóa mua hàng lên 40%.', en: 'A funded rival pushes bids up +40% on buying keywords.', zh: '新获融资的竞品将交易词出价抬高 40%。' },
    lesson: { vi: 'Không nhất thiết phải giữ vị trí 1: tính lại giá thầu theo giá trị mỗi click.', en: 'Holding #1 is not mandatory: recalculate bids using marginal value per click.', zh: '不必死守第 1 位，应按单次点击边际价值重新核算最优出价。' },
  },
  aio_expand: {
    title: { vi: 'AI Overviews mở rộng', en: 'AI Overviews Expansion', zh: 'AI Overview 扩面' },
    desc: { vi: 'Tỷ lệ trang kết quả có AI Overviews tăng thêm 20 điểm %.', en: 'AI Overviews appear on +20pp more result pages.', zh: '触发 AI Overview 的搜索结果页增加 20 个百分点。' },
    lesson: { vi: 'Click tự nhiên giảm; trang được AI trích dẫn (GEO) mất ít hơn.', en: 'Organic clicks fall; pages cited by AI (GEO) absorb less damage.', zh: '自然点击下滑，但被 AI 引用的页面 (GEO) 损失更小。' },
  },
  core_update: {
    title: { vi: 'Google Core Update', en: 'Google Core Update', zh: 'Google 核心算法更新' },
    desc: { vi: 'Thuật toán đánh giá lại chất lượng nội dung. Site có E-E-A-T yếu mất 15% độ uy tín cụm chủ đề.', en: 'Algorithms re-score content quality. Low E-E-A-T sites lose 15% cluster authority.', zh: '算法重新评估内容质量，E-E-A-T 较弱的站点损失 15% 主题权重。' },
    lesson: { vi: 'Nội dung mỏng, thiếu tác giả và dữ liệu gốc dễ bị phạt; đầu tư GEO/E-E-A-T là bảo hiểm.', en: 'Thin content without authorship or original data gets penalized; GEO/E-E-A-T acts as insurance.', zh: '单薄内容易受罚，持续投入 GEO 与 E-E-A-T 如同算法风险保险。' },
  },
};

export const SEM_QUARTER_LABELS: LocalizedText[] = [
  { vi: 'Quý 1', en: 'Q1', zh: '第 1 季度' },
  { vi: 'Quý 2', en: 'Q2', zh: '第 2 季度' },
  { vi: 'Quý 3', en: 'Q3', zh: '第 3 季度' },
  { vi: 'Quý 4', en: 'Q4', zh: '第 4 季度' },
];

export const SEM_BENCHMARK_NOTES: LocalizedText[] = [
  {
    vi: 'Ad Rank gồm giá thầu, chất lượng quảng cáo, ngưỡng Ad Rank, bối cảnh tìm kiếm và tác động của tiện ích (assets).',
    en: 'Ad Rank combines bid, ad quality, thresholds, auction context, and ad assets.',
    zh: 'Ad Rank 综合出价、广告质量、门槛阈值、搜索语境与附加信息 (assets)。',
  },
  {
    vi: 'Ngưỡng tối thiểu để quảng cáo được hiển thị; giá CPC thực có thể do ngưỡng quyết định khi không có ai ngay dưới.',
    en: 'Minimum threshold to show an ad; actual CPC can be set by the threshold when nobody ranks below.',
    zh: '广告展示的最低门槛；当下方无竞品时，实际 CPC 可由门槛决定。',
  },
  {
    vi: 'Quality Score 1–10 từ 3 thành phần: CTR dự kiến, mức độ liên quan, trải nghiệm trang đích.',
    en: 'Quality Score 1–10 derives from expected CTR, ad relevance, and landing page experience.',
    zh: '质量得分 1–10 由预期点击率、广告相关性及着陆页体验构成。',
  },
  {
    vi: 'Mở rộng truy vấn bằng AI dựa trên broad match và nội dung trang đích: tăng phạm vi, cần kiểm soát chất lượng truy vấn.',
    en: 'AI query expansion uses broad match and landing content: wider reach, requiring query-quality guardrails.',
    zh: 'AI 基于广泛匹配与着陆页内容扩展搜索词：提升覆盖面，需把控流量质量。',
  },
  {
    vi: 'Khi site đứng #1 tự nhiên, khoảng 50% click quảng cáo là tăng thêm; #2–4 khoảng 82%; thấp hơn khoảng 96%.',
    en: 'At organic #1, ~50% of ad clicks are incremental; #2–4 ~82%; lower ranks ~96%.',
    zh: '自然排名第 1 时约 50% 广告点击为真实增量；第 2–4 位约 82%；更低约 96%。',
  },
  {
    vi: 'CTR của kết quả tự nhiên vị trí 1 giảm khoảng 58% khi trang kết quả có AI Overviews.',
    en: 'Position #1 organic CTR drops ~58% when an AI Overview appears on the SERP.',
    zh: '搜索结果页出现 AI Overview 时，自然第 1 位点击率约下降 58%。',
  },
];

export const semEventTitle = (id: string, fb: string): string => (SEM_EVENT_TEXT[id] ? tx(SEM_EVENT_TEXT[id].title) : fb);
export const semEventDesc = (id: string, fb: string): string => (SEM_EVENT_TEXT[id] ? tx(SEM_EVENT_TEXT[id].desc) : fb);
export const semEventLesson = (id: string, fb: string): string => (SEM_EVENT_TEXT[id] ? tx(SEM_EVENT_TEXT[id].lesson) : fb);
export const semQuarterLabel = (i: number, fb: string): string => (SEM_QUARTER_LABELS[i] ? tx(SEM_QUARTER_LABELS[i]) : fb);
export const semRivalName = (name: string): string => {
  const m = name.match(/^Đối thủ ([A-Z]) \((.+)\)$/);
  if (!m) {
    if (/khác|nhỏ lẻ|đại trà/i.test(name)) {
      return tx({ vi: name, en: 'Long-tail bidders', zh: '长尾竞品群' });
    }
    return name;
  }
  const letter = m[1];
  return tx({
    vi: name,
    en: `Rival ${letter}`,
    zh: `竞品 ${letter}`,
  });
};

// ---------------------------------------------------------------------------
// Lab 3: E-commerce Mega Sale & Livestream
// ---------------------------------------------------------------------------
export const ECOM_PLATFORM_TEXT: Record<string, { title: LocalizedText; short: LocalizedText; insight: LocalizedText }> = {
  shopee: {
    title: { vi: 'Shopee Mall', en: 'Shopee Mall', zh: 'Shopee Mall' },
    short: { vi: 'Shopee', en: 'Shopee', zh: 'Shopee' },
    insight: {
      vi: 'Khách vào sàn để tìm và so giá: tìm kiếm tự nhiên và quảng cáo tìm kiếm mạnh, khung Flash Sale kéo nhiều traffic. Livestream và affiliate yếu hơn TikTok.',
      en: 'Search-and-compare shoppers: organic search, search ads, and Flash Sale slots drive volume. Livestream and affiliate are weaker than on TikTok.',
      zh: '搜索比价型心智：自然搜索、站内搜索广告与秒杀位拉流强，直播与联盟分销弱于 TikTok。',
    },
  },
  tiktok: {
    title: { vi: 'TikTok Shop', en: 'TikTok Shop', zh: 'TikTok Shop' },
    short: { vi: 'TikTok', en: 'TikTok', zh: 'TikTok' },
    insight: {
      vi: 'Mua theo nội dung: video KOC và livestream tạo phần lớn đơn, khách mua bốc đồng hơn nên tỷ lệ hoàn hủy cao hơn. Phí hoa hồng cao hơn Shopee và có thêm 3.000đ mỗi đơn.',
      en: 'Content-led impulse shopping: KOC videos and livestream drive most orders, with higher return rates. Commissions exceed Shopee plus 3,000 VND per order.',
      zh: '内容冲动消费：达人短视频与直播贡献主要订单，退货率偏高。佣金高于 Shopee 且每单另收 3,000 VND。',
    },
  },
};

export const ECOM_CATEGORY_TEXT: Record<string, { title: LocalizedText; product: LocalizedText; insight: LocalizedText }> = {
  beauty: {
    title: { vi: 'Mỹ phẩm, skincare', en: 'Beauty & Skincare', zh: '美妆护肤' },
    product: { vi: 'Serum vitamin C 30ml', en: 'Vitamin C Serum 30ml', zh: '维 C 精华 30ml' },
    insight: {
      vi: 'Biên gộp cao (giá vốn 30%) nên chịu được giảm giá sâu, nhưng phí sàn ngành làm đẹp thuộc nhóm cao nhất. Livestream và KOC review rất hợp ngành này.',
      en: 'High gross margin (30% COGS) absorbs deep discounts, though beauty faces top platform fees. Ideal for livestream and KOC reviews.',
      zh: '毛利高（成本 30%）可承受较深折扣，但美妆平台费率居高，非常适合直播与达人种草。',
    },
  },
  fashion: {
    title: { vi: 'Thời trang', en: 'Fashion & Apparel', zh: '服饰鞋包' },
    product: { vi: 'Áo sơ mi linen', en: 'Linen Shirt', zh: '亚麻衬衫' },
    insight: {
      vi: 'Tỷ lệ hoàn cao vì sai size, không giống ảnh (14%). Mỗi đơn hoàn mất phí ship hai chiều, nên đẩy đơn bốc đồng bằng livestream có thể lỗ dù GMV đẹp.',
      en: 'High return rate from sizing/expectation gaps (14%). Two-way return shipping can turn impulse livestream GMV unprofitable.',
      zh: '因尺码与色差导致退货率高达 14%。每笔退单承担双向运费，冲动直播易出现高 GMV 低利润甚至亏损。',
    },
  },
  appliance: {
    title: { vi: 'Đồ gia dụng điện', en: 'Small Appliances', zh: '小家电' },
    product: { vi: 'Nồi chiên không dầu 6L', en: '6L Air Fryer', zh: '6L 空气炸锅' },
    insight: {
      vi: 'Giá vốn 64% nên biên rất mỏng: chỉ cần giảm thêm 10% là lỗ. Khách so giá kỹ (độ co giãn cao), ít hoàn hàng. Phí sàn ngành điện tử thấp hơn.',
      en: 'Thin margins (64% COGS): an extra 10% discount wipes out profit. Price-sensitive shoppers, low returns, and lower electronics fees.',
      zh: '毛利极薄（成本 64%），多降 10% 即可能亏损。消费者比价敏锐、退货率低、平台费率相对较低。',
    },
  },
  food: {
    title: { vi: 'Thực phẩm, FMCG', en: 'Food & FMCG', zh: '食品与快消' },
    product: { vi: 'Granola hạt 500g', en: 'Mixed Nut Granola 500g', zh: '坚果燕麦片 500g' },
    insight: {
      vi: 'Đơn nhỏ, khách mua nhiều gói mỗi đơn, gần như không hoàn. Phí cố định nhóm thực phẩm vừa được Shopee giảm 1 điểm % (5/2026) nhưng phí 3.000đ/đơn của TikTok ăn đáng kể vào đơn giá thấp.',
      en: 'Low ticket with multi-unit baskets and minimal returns. TikTok’s 3,000 VND flat fee hits low AOV hard despite Shopee’s lower food commission.',
      zh: '客单价低、连带件数高、几乎无退货。TikTok 每单 3,000 VND 固定费对低单价冲击明显。',
    },
  },
};

export const ECOM_LIVE_TEXT: Record<string, { title: LocalizedText; desc: LocalizedText }> = {
  none: {
    title: { vi: 'Không livestream', en: 'No livestream', zh: '不直播' },
    desc: { vi: 'Chỉ bán qua trang sản phẩm.', en: 'Sell via product pages only.', zh: '仅通过商品详情页成交。' },
  },
  inhouse: {
    title: { vi: 'Live in-house', en: 'In-house Live', zh: '品牌自播' },
    desc: {
      vi: 'Nhân viên tự live: 2,5 Tr dựng phòng live + 0,5 Tr/giờ (host, vận hành). Reach nhỏ nhưng tích lũy người theo dõi.',
      en: 'Staff-hosted stream: 2.5M setup + 0.5M/hr ops. Smaller reach, but builds owned followers over waves.',
      zh: '团队自播：搭建 2.5M + 0.5M/小时。流量较小，但可持续沉淀店铺粉丝。',
    },
  },
  koc: {
    title: { vi: 'KOC tầm trung', en: 'Mid-tier KOC', zh: '腰部达人专场' },
    desc: {
      vi: 'Booking 15 Tr + hoa hồng 12% doanh thu phiên live. Yêu cầu tổng giảm giá từ 20%.',
      en: '15M booking + 12% live commission. Requires ≥20% total discount.',
      zh: '坑位费 15M + 12% 直播佣金，要求总折扣 ≥ 20%。',
    },
  },
  kol: {
    title: { vi: 'KOL Mega Live', en: 'KOL Mega Live', zh: '头部 KOL 大场' },
    desc: {
      vi: 'Booking 80 Tr + hoa hồng 15%. Đòi giá độc quyền: tổng giảm giá từ 35%. Reach rất lớn, khách săn deal, hoàn cao.',
      en: '80M booking + 15% commission. Demands ≥35% exclusive discount. Massive reach, bargain hunters, high returns.',
      zh: '坑位费 80M + 15% 佣金，要求独家折扣 ≥ 35%。流量极大但薅羊毛占比与退货率高。',
    },
  },
};

export const ECOM_SOURCE_TEXT: Record<string, LocalizedText> = {
  organic: { vi: 'Tự nhiên (tìm kiếm, gợi ý)', en: 'Organic (search, browse)', zh: '自然流量（搜索/推荐）' },
  ads: { vi: 'Quảng cáo nội sàn', en: 'In-platform Ads', zh: '站内付费广告' },
  affiliate: { vi: 'Affiliate KOC', en: 'KOC Affiliate', zh: '达人联盟 (Affiliate)' },
  live: { vi: 'Livestream', en: 'Livestream', zh: '直播间' },
};

export const ECOM_EVENT_TEXT: Record<string, { title: LocalizedText; desc: LocalizedText; lesson: LocalizedText }> = {
  normal: {
    title: { vi: 'Ngày thường (3 ngày)', en: 'Regular Days (3d)', zh: '常规日（3天）' },
    desc: { vi: 'Traffic nền, đối thủ giảm giá trung bình 8%.', en: 'Baseline traffic; rivals average 8% off.', zh: '常态流量，竞品平均让利 8%。' },
    lesson: { vi: 'Mốc để so sánh: đợt sale chỉ đáng làm nếu lợi nhuận cao hơn ngày thường.', en: 'Baseline benchmark: a sale only pays off if profit beats regular days.', zh: '对照基准：大促唯有比平日更赚钱才值得投入。' },
  },
  d99: {
    title: { vi: 'Sale 9.9', en: '9.9 Sale', zh: '9.9 大促' },
    desc: { vi: 'Traffic ×1,8, CPC ×1,4, đối thủ giảm 18%. Đăng ký trang campaign cần giảm từ 10%.', en: 'Traffic ×1.8, CPC ×1.4, rivals 18% off. Campaign entry requires ≥10% off.', zh: '流量 ×1.8，CPC ×1.4，竞品让利 18%，报名主会场需 ≥ 10% 折扣。' },
    lesson: { vi: 'Đợt khởi động mùa sale: thử nghiệm giá và kênh, chưa cần dồn hết ngân sách.', en: 'Season opener: test pricing and channels before going all-in.', zh: '旺季预热：适合测试价格与渠道，不必一次压上全部预算。' },
  },
  d1010: {
    title: { vi: 'Sale 10.10', en: '10.10 Sale', zh: '10.10 大促' },
    desc: { vi: 'Traffic ×2, CPC ×1,5, đối thủ giảm 20%. Đăng ký trang campaign cần giảm từ 10%.', en: 'Traffic ×2, CPC ×1.5, rivals 20% off. Campaign entry requires ≥10% off.', zh: '流量 ×2，CPC ×1.5，竞品让利 20%，报名主会场需 ≥ 10% 折扣。' },
    lesson: { vi: 'Dùng dữ liệu 9.9 để chỉnh tồn kho: hết hàng giữa đợt là mất đơn, thừa hàng là đọng vốn.', en: 'Use 9.9 data to tune inventory: stockouts lose sales; overstock ties up cash.', zh: '复盘 9.9 数据校准库存：断货失单，积压占资。' },
  },
  d1111: {
    title: { vi: 'Siêu sale 11.11', en: '11.11 Mega Sale', zh: '11.11 超级大促' },
    desc: { vi: 'Đợt lớn nhất năm: traffic ×3, CPC ×2, đối thủ giảm 28%, khách rất nhạy giá. Đăng ký campaign cần giảm từ 15%.', en: 'Year’s peak: traffic ×3, CPC ×2, rivals 28% off, high elasticity. Entry requires ≥15% off.', zh: '全年峰值：流量 ×3，CPC ×2，竞品让利 28%，价格极敏感，报名需 ≥ 15% 折扣。' },
    lesson: { vi: 'Cầu cao nhất nhưng giá thầu và mức giảm của đối thủ cũng cao nhất: GMV kỷ lục chưa chắc là lợi nhuận kỷ lục.', en: 'Peak demand meets peak ad prices and discounts: record GMV does not guarantee record profit.', zh: '需求最旺但流量与折扣也最卷：GMV 创新高不代表利润创新高。' },
  },
  d1212: {
    title: { vi: 'Sale 12.12', en: '12.12 Sale', zh: '12.12 年终大促' },
    desc: { vi: 'Traffic ×2,4, CPC ×1,7, đối thủ giảm 25%, đăng ký campaign cần giảm từ 15%. Vận chuyển cuối năm quá tải.', en: 'Traffic ×2.4, CPC ×1.7, rivals 25% off, entry ≥15%. Year-end logistics strain.', zh: '流量 ×2.4，CPC ×1.7，竞品让利 25%，报名需 ≥ 15%，年末物流承压。' },
    lesson: { vi: 'Đợt cuối năm: tồn kho còn lại sau đợt này phải xả với giá bằng 50% giá vốn.', en: 'Final wave: leftover stock must be cleared at 50% of COGS.', zh: '收官大促：剩余库存需按 50% 成本价清仓。' },
  },
};

export const ECOM_SHOCK_TEXT: Record<string, { title: LocalizedText; desc: LocalizedText; lesson: LocalizedText }> = {
  none: {
    title: { vi: 'Không có biến cố', en: 'No shock', zh: '无突发冲击' },
    desc: { vi: 'Thị trường diễn ra như dự kiến.', en: 'Market behaves as expected.', zh: '市场按预期运行。' },
    lesson: { vi: '', en: '', zh: '' },
  },
  fee_hike: {
    title: { vi: 'Sàn tăng phí', en: 'Platform Fee Hike', zh: '平台涨佣' },
    desc: { vi: 'Phí cố định tăng thêm 2 điểm % (như đợt tăng phí tháng 5/2026).', en: 'Fixed platform fee increases by +2pp.', zh: '平台固定费率上调 2 个百分点。' },
    lesson: { vi: 'Mức giảm giá hòa vốn bị kéo xuống: tính lại trước khi chồng voucher.', en: 'Breakeven discount drops: recalculate before stacking vouchers.', zh: '盈亏平衡折扣收窄，叠加优惠券前务必重算。' },
  },
  price_war: {
    title: { vi: 'Đối thủ phá giá', en: 'Competitor Price War', zh: '竞品砸价' },
    desc: { vi: 'Một đối thủ lớn xả kho, mức giảm trung bình của thị trường tăng thêm 10 điểm %.', en: 'A major rival liquidates stock, pushing market discounts +10pp deeper.', zh: '头部竞品清仓，拉动市场平均折扣加深 10 个百分点。' },
    lesson: { vi: 'Không phải lúc nào cũng nên theo giá: so lợi nhuận khi theo và khi giữ giá.', en: 'Do not match blindly: compare profit when matching vs. holding price.', zh: '切忌盲目跟价，需对比跟降与守价的真实利润。' },
  },
  kol_scandal: {
    title: { vi: 'Khủng hoảng niềm tin KOL', en: 'KOL Trust Crisis', zh: 'KOL 信任危机' },
    desc: { vi: 'Một KOL bị phạt vì quảng cáo sai sự thật: reach của KOL/KOC giảm 50%, đơn live hoàn nhiều hơn.', en: 'An endorsement scandal cuts KOL/KOC reach 50% and raises live returns.', zh: '虚假宣传事件导致达人流量减半、直播退货上升。' },
    lesson: { vi: 'Phụ thuộc một kênh mượn uy tín là rủi ro tập trung.', en: 'Relying solely on borrowed trust creates concentration risk.', zh: '过度依赖单一借势渠道存在高度集中风险。' },
  },
  live_boost: {
    title: { vi: 'Thuật toán ưu tiên LIVE', en: 'Algorithm Boosts LIVE', zh: '算法扶持直播' },
    desc: { vi: 'Sàn đẩy traffic cho phiên live: reach livestream +35%.', en: 'Platform directs extra traffic to live rooms (+35% reach).', zh: '平台向直播间倾斜流量，观看量 +35%。' },
    lesson: { vi: 'Khi nền tảng trợ traffic cho một định dạng, chi phí biên cho mỗi người xem giảm.', en: 'Platform subsidies lower marginal cost per viewer.', zh: '平台红利期可显著降低单观众边际成本。' },
  },
  logistics: {
    title: { vi: 'Nghẽn vận chuyển', en: 'Logistics Bottleneck', zh: '物流拥堵' },
    desc: { vi: 'Giao hàng chậm, khách từ chối nhận COD: tỷ lệ hoàn hủy +4 điểm %.', en: 'Slow delivery lifts COD refusals and returns by +4pp.', zh: '派送延误推高拒收与退货率 4 个百分点。' },
    lesson: { vi: 'Đầu tư vận hành (xác nhận đơn, đóng gói, CSKH) có giá trị nhất khi hoàn hủy cao.', en: 'Ops investments pay off most when return rates spike.', zh: '在退货高峰期，履约与客服投入最具杠杆价值。' },
  },
  ads_cheap: {
    title: { vi: 'Đối thủ rút ngân sách quảng cáo', en: 'Rivals Cut Ad Spend', zh: '竞品削减广告预算' },
    desc: { vi: 'CPC nội sàn giảm 25%.', en: 'In-platform CPC drops 25%.', zh: '站内广告 CPC 下降 25%。' },
    lesson: { vi: 'Giá thầu rẻ thì điểm tối ưu của ngân sách quảng cáo dịch sang phải.', en: 'Cheaper bids shift optimal ad spend upward.', zh: '流量变便宜时，最优广告预算点相应右移。' },
  },
};

export const ECOM_FEE_NOTES: LocalizedText[] = [
  {
    vi: 'Phí xử lý giao dịch 4,91% → 6% từ 08/05/2026; phí cố định nhóm thực phẩm, hàng thiết yếu giảm 1 điểm (14,7% → 13,7%).',
    en: 'Transaction fee rose 4.91% → 6% (May 2026); food/essentials fixed fee dropped 14.7% → 13.7%.',
    zh: '交易手续费由 4.91% 调至 6%（2026/05）；食品必需品固定费率由 14.7% 降至 13.7%。',
  },
  {
    vi: 'Phí cố định ngành mỹ phẩm, thời trang ~16,5–17%; Voucher Xtra 4–5,5%.',
    en: 'Beauty/fashion fixed fee ~16.5–17%; Voucher Xtra 4–5.5%.',
    zh: '美妆与服饰固定费率约 16.5–17%；Voucher Xtra 约 4–5.5%。',
  },
  {
    vi: 'Shopee, TikTok Shop, Lazada cùng tăng phí; người bán đồng tài trợ tới 40% giá trị voucher; Lazada thêm 3.000đ/đơn.',
    en: 'Major platforms raised fees; sellers co-fund up to 40% of vouchers; flat per-order fees introduced.',
    zh: '各大平台同步上调费率，商家需共担最高 40% 券补贴并增收单笔固定费。',
  },
  {
    vi: 'Hoa hồng 14–19,8%, phí giao dịch 6%, 3.000đ/đơn; tổng phí ~23–29% giá trị đơn.',
    en: 'Commission 14–19.8%, transaction 6%, 3,000 VND/order; total ~23–29% take rate.',
    zh: '佣金 14–19.8%、交易费 6%、3,000 VND/单，综合费率约 23–29%。',
  },
  {
    vi: '82% người mua quyết định vì giá và khuyến mãi; 43% vì voucher độc quyền có thời hạn; ~50% thích kênh chính hãng hơn KOL.',
    en: '82% cite price/promos; 43% cite exclusive timed vouchers; ~50% prefer brand-owned live channels over KOLs.',
    zh: '82% 买家看重价格促销，43% 看重限时专享券，约 50% 偏爱品牌官方自播。',
  },
  {
    vi: 'Đơn hoàn tăng theo các đợt bùng đơn livestream; một thương hiệu thời trang lỗ hơn 60 triệu đồng/tháng vì hàng hoàn.',
    en: 'Returns surge during live spikes; one fashion brand lost over 60M VND/mo from reverse logistics.',
    zh: '直播爆单伴随退货激增，某服饰品牌月度退货亏损超 6,000 万越盾。',
  },
];

export const ecomEventTitle = (id: string, fb: string): string => (ECOM_EVENT_TEXT[id] ? tx(ECOM_EVENT_TEXT[id].title) : fb);
export const ecomEventDesc = (id: string, fb: string): string => (ECOM_EVENT_TEXT[id] ? tx(ECOM_EVENT_TEXT[id].desc) : fb);
export const ecomShockTitle = (id: string, fb: string): string => (ECOM_SHOCK_TEXT[id] ? tx(ECOM_SHOCK_TEXT[id].title) : fb);
export const ecomShockDesc = (id: string, fb: string): string => (ECOM_SHOCK_TEXT[id] ? tx(ECOM_SHOCK_TEXT[id].desc) : fb);
export const ecomShockLesson = (id: string, fb: string): string => (ECOM_SHOCK_TEXT[id] ? tx(ECOM_SHOCK_TEXT[id].lesson) : fb);

// ---------------------------------------------------------------------------
// Lab 4: CRM Retention, RFM & A/B Testing
// ---------------------------------------------------------------------------
export const CRM_SEGMENT_TEXT: Record<string, { title: LocalizedText; short: LocalizedText; rfm: LocalizedText; desc: LocalizedText }> = {
  champions: {
    title: { vi: 'Champions', en: 'Champions', zh: '核心冠军客 (Champions)' },
    short: { vi: 'Champions', en: 'Champions', zh: 'Champions' },
    rfm: { vi: 'R cao • F cao • M cao', en: 'High R • High F • High M', zh: '高 R • 高 F • 高 M' },
    desc: {
      vi: 'Mua gần đây, mua thường xuyên, chi nhiều. Phần lớn sẽ mua tiếp dù không được nhắc.',
      en: 'Recent, frequent, high-value buyers. Most repurchase even without reminders.',
      zh: '近期高频高额客户，即便不触达大多数也会自然复购。',
    },
  },
  loyal: {
    title: { vi: 'Loyal / tiềm năng trung thành', en: 'Loyal / Repeat', zh: '忠诚客户 (Loyal)' },
    short: { vi: 'Loyal', en: 'Loyal', zh: 'Loyal' },
    rfm: { vi: 'R cao • F trung bình', en: 'High R • Mid F', zh: '高 R • 中 F' },
    desc: {
      vi: 'Đã mua vài lần, còn gắn bó. Nhắc đúng lúc giúp tăng tần suất và đẩy lên Champions.',
      en: 'Repeat engaged buyers. Timely nudges lift frequency toward Champions.',
      zh: '已多次购买且粘性良好，适时提醒可提升频次并晋升核心客。',
    },
  },
  new: {
    title: { vi: 'Khách mới (mua lần 1)', en: 'New Buyers (1st order)', zh: '新客（首购）' },
    short: { vi: 'New', en: 'New', zh: '新客' },
    rfm: { vi: 'R cao • F = 1', en: 'High R • F = 1', zh: '高 R • F = 1' },
    desc: {
      vi: 'Vừa mua lần đầu. Đơn thứ hai là cửa ải lớn nhất: qua được thì xác suất ở lại tăng mạnh.',
      en: 'Just placed their first order. Earning the second purchase sharply raises retention.',
      zh: '刚完成首购，促成复购第二单是留存的关键门槛。',
    },
  },
  atrisk: {
    title: { vi: 'At Risk (sắp rời bỏ)', en: 'At Risk (churning)', zh: '流失预警 (At Risk)' },
    short: { vi: 'At Risk', en: 'At Risk', zh: 'At Risk' },
    rfm: { vi: 'R thấp • F từng cao', en: 'Low R • Formerly High F', zh: '低 R • 曾高 F' },
    desc: {
      vi: 'Từng mua đều nhưng đã lâu không quay lại. Nhóm "persuadables" điển hình: một ưu đãi đúng lúc kéo được họ về.',
      en: 'Once regular buyers now slipping away. Classic persuadables: timely incentives win them back.',
      zh: '曾稳定复购但近期沉默。典型的可说服群体，精准激励可有效召回。',
    },
  },
  hibernating: {
    title: { vi: 'Ngủ đông (Hibernating)', en: 'Hibernating', zh: '沉睡客户 (Hibernating)' },
    short: { vi: 'Hibernating', en: 'Hibernating', zh: '沉睡' },
    rfm: { vi: 'R rất thấp • F thấp', en: 'Very Low R • Low F', zh: '极低 R • 低 F' },
    desc: {
      vi: 'Lâu rồi không mua, tương tác thấp. Gửi dày dễ bị chặn, coi là spam: "sleeping dogs".',
      en: 'Inactive for long with low engagement. Heavy messaging triggers blocks ("sleeping dogs").',
      zh: '长期未购、互动极低。高频触达易被拉黑投诉（“休眠犬”）。',
    },
  },
};

export const CRM_CHANNEL_TEXT: Record<string, { title: LocalizedText; desc: LocalizedText }> = {
  push: {
    title: { vi: 'App push', en: 'App push', zh: 'App 推送' },
    desc: {
      vi: 'Gần như miễn phí nhưng chỉ tới khách đã cài app và bật thông báo; gửi dày thì khách tắt thông báo.',
      en: 'Nearly free, but reaches app users with notifications enabled; over-messaging causes opt-outs.',
      zh: '近乎免费，但仅触达开启通知的 App 用户；频次过高会导致关闭权限。',
    },
  },
  email: {
    title: { vi: 'Email', en: 'Email', zh: 'Email 邮件' },
    desc: {
      vi: 'Rẻ, chứa được nhiều nội dung, nhưng tỷ lệ mở ở Việt Nam thấp và một phần rơi vào tab Quảng cáo.',
      en: 'Low cost and rich content, but lower open rates and Promotions-tab filtering.',
      zh: '成本低、承载内容丰富，但打开率较低且易进推广文件夹。',
    },
  },
  zns: {
    title: { vi: 'Zalo ZNS', en: 'Zalo ZNS', zh: 'Zalo ZNS' },
    desc: {
      vi: 'Tin mẫu qua số điện thoại, tỷ lệ xem cao. 250đ/tin + nút CTA khoảng 100đ. Phải đúng mẫu đã duyệt và gắn với giao dịch, chăm sóc.',
      en: 'Template message via phone number with high view rates (~350 VND w/ CTA). Must use approved templates.',
      zh: '基于手机号的高打开率模板消息（含按钮约 350 VND/条），须使用过审模板。',
    },
  },
  sms: {
    title: { vi: 'SMS brandname', en: 'SMS brandname', zh: '品牌短信 SMS' },
    desc: {
      vi: 'Tới gần như mọi thuê bao, không cần app. Đắt nhất; tin quảng cáo phải có đồng ý trước và gửi trong khung 7h–22h.',
      en: 'Reaches nearly every mobile number without an app, but highest cost; requires opt-in and quiet-hour compliance.',
      zh: '无需 App 触达几乎全量手机号，但成本最高，需事前授权并遵守发送时段。',
    },
  },
};

export const CRM_QUADRANT_TEXT: Record<string, { title: LocalizedText; desc: LocalizedText }> = {
  persuadables: {
    title: { vi: 'Persuadables (đáng đầu tư)', en: 'Persuadables (high priority)', zh: '可说服群体（重点投入）' },
    desc: { vi: 'Nhận tin có lợi nhuận dương rõ rệt.', en: 'Strong positive incremental profit.', zh: '触达带来显著正增量利润。' },
  },
  sure: {
    title: { vi: 'Sure things (đừng trợ giá)', en: 'Sure things (avoid subsidizing)', zh: '必买群体（避免补贴）' },
    desc: { vi: 'Khách đằng nào cũng mua: gửi nhắc nhẹ, tránh phát voucher.', en: 'Will buy anyway: gentle reminders, skip vouchers.', zh: '自然复购意愿极强，轻提醒即可，避免发券。' },
  },
  lost: {
    title: { vi: 'Lost causes (cắt giảm)', en: 'Lost causes (scale back)', zh: '难挽回群体（缩减）' },
    desc: { vi: 'Gửi không tạo đủ biên bù chi phí.', en: 'Incremental lift fails to cover cost.', zh: '增量毛利无法覆盖触达成本。' },
  },
  sleeping: {
    title: { vi: 'Sleeping dogs (nên dừng)', en: 'Sleeping dogs (pause)', zh: '休眠犬群体（立即停发）' },
    desc: { vi: 'Làm phiền làm giảm mua và tăng hủy đăng ký.', en: 'Contact hurts conversion and spikes opt-outs.', zh: '打扰反而降低转化并拉高拉黑率。' },
  },
  off: {
    title: { vi: 'Chưa gửi tin', en: 'Not contacted', zh: '未触达' },
    desc: { vi: 'Đang tạm tắt liên hệ nhóm này.', en: 'Messaging paused for this segment.', zh: '当前已暂停该分群触达。' },
  },
};

export const CRM_INDUSTRY_TEXT: Record<string, { title: LocalizedText; brand: LocalizedText; insight: LocalizedText }> = {
  beauty: {
    title: { vi: 'Mỹ phẩm D2C', en: 'D2C Beauty', zh: 'D2C 美妆' },
    brand: { vi: 'Thương hiệu chăm sóc da bán qua website, app và Zalo OA', en: 'Skincare brand on web, app & Zalo OA', zh: '多渠道护肤品牌（官网/App/Zalo）' },
    insight: {
      vi: 'Biên dày, chu kỳ mua lại 1–2 tháng theo lúc dùng hết sản phẩm. Khách quen ít cần voucher; nhóm sắp rời bỏ phản hồi mạnh với nhắc mua lại.',
      en: 'Strong margins and 1–2 month replenishment cycle. Loyalists rarely need vouchers; At Risk responds well to reminders.',
      zh: '毛利厚、复购周期约 1–2 个月。熟客无需发券，流失预警客对提醒响应显著。',
    },
  },
  fashion: {
    title: { vi: 'Thời trang online', en: 'Online Fashion', zh: '线上服饰' },
    brand: { vi: 'Local brand thời trang bán website, sàn và cửa hàng', en: 'Local apparel brand (web, marketplace, retail)', zh: '本地服饰品牌（官网/平台/门店）' },
    insight: {
      vi: 'Khách rất nhạy voucher và quen chờ sale. Giảm giá kéo đơn tốt nhưng dễ tạo thói quen "không có mã thì không mua", biên lại mỏng hơn mỹ phẩm.',
      en: 'Highly voucher-sensitive shoppers prone to waiting for deals; margins are tighter than beauty.',
      zh: '客户对券极度敏感、易养成等券习惯，毛利薄于美妆。',
    },
  },
  fnb: {
    title: { vi: 'Chuỗi F&B có app thành viên', en: 'F&B Chain w/ Loyalty App', zh: '连锁餐饮会员 App' },
    brand: { vi: 'Chuỗi cà phê, trà sữa có app tích điểm', en: 'Coffee/tea chain with rewards app', zh: '咖啡茶饮积分会员连锁' },
    insight: {
      vi: 'Đơn nhỏ nhưng mua rất thường xuyên, phần lớn thành viên đã cài app nên push gần như miễn phí. Mỗi tin ZNS, SMS ăn một phần đáng kể biên của một ly.',
      en: 'Small frequent orders with high app adoption make push nearly free; paid ZNS/SMS eats heavily into cup margin.',
      zh: '高频小额订单，App 安装率高使 Push 近乎免费；付费 ZNS/SMS 会大幅侵蚀单杯利润。',
    },
  },
  mombaby: {
    title: { vi: 'Mẹ & bé (sữa, bỉm)', en: 'Mom & Baby (formula, diapers)', zh: '母婴（奶粉/纸尿裤）' },
    brand: { vi: 'Chuỗi cửa hàng mẹ và bé có bán online', en: 'Omnichannel mom & baby retail chain', zh: '全渠道母婴连锁' },
    insight: {
      vi: 'Hàng tiêu dùng định kỳ: khách mua lại đều theo tháng, giá trị đơn cao nhưng biên rất mỏng (sữa, bỉm). Voucher vài phần trăm đã có thể ăn hết lợi nhuận.',
      en: 'Predictable monthly staples with high AOV but razor-thin margins; even small vouchers erase profit.',
      zh: '刚需月度复购、客单价高但毛利极薄，小额优惠券即可吞噬全部利润。',
    },
  },
};

export const CRM_EVENT_TEXT: Record<string, { title: LocalizedText; desc: LocalizedText; lesson: LocalizedText }> = {
  normal: {
    title: { vi: 'Tháng bình thường', en: 'Normal Month', zh: '常规月份' },
    desc: { vi: 'Không có biến động lớn về nhu cầu hay chi phí gửi tin.', en: 'No major demand or messaging-cost shocks.', zh: '需求与消息成本平稳。' },
    lesson: { vi: '', en: '', zh: '' },
  },
  tet: {
    title: { vi: 'Mùa mua sắm Tết', en: 'Tet Shopping Season', zh: '春节消费旺季' },
    desc: { vi: 'Nhu cầu tăng khoảng 30%, khách nhạy ưu đãi hơn.', en: 'Demand rises ~30% and buyers respond more to offers.', zh: '需求上升约 30%，客户对优惠更敏感。' },
    lesson: { vi: 'Khách đằng nào cũng mua nhiều hơn: voucher cho khách quen càng trợ giá nhiều.', en: 'Organic buying rises too: vouchers for loyalists subsidize more baseline sales.', zh: '自然购买同步上升，给熟客发券只会补贴更多基线订单。' },
  },
  mega_sale: {
    title: { vi: 'Mega Sale 11.11 trên các sàn', en: '11.11 Marketplace Mega Sale', zh: '双十一平台大促' },
    desc: { vi: 'Hộp thư khách ngập tin khuyến mãi, mỗi tin được chú ý ít hơn 20%; khách rất nhạy voucher.', en: 'Inboxes are crowded (−20% attention/msg) while voucher sensitivity spikes.', zh: '消息轰炸导致单条注意力下降 20%，客户对券极敏感。' },
    lesson: { vi: 'Khi ai cũng gửi, tin thứ năm trong ngày gần như vô hình. Ưu đãi riêng cho nhóm dễ bị đối thủ lôi kéo đáng giá hơn.', en: 'Targeted offers for churn-prone segments outperform blasting everyone.', zh: '千篇一律的群发会被淹没，定向激励易流失客群更高效。' },
  },
  zns_price: {
    title: { vi: 'Giá ZNS và SMS tăng 40%', en: 'ZNS & SMS Price Hike (+40%)', zh: 'ZNS 与短信涨价 40%' },
    desc: { vi: 'Nhà cung cấp tăng đơn giá tin ZNS và SMS brandname khoảng 40% từ tháng này.', en: 'Carrier/platform pricing for ZNS & SMS rises +40%.', zh: '运营商与平台本月起将 ZNS/短信单价上调 40%。' },
    lesson: { vi: 'Kênh đắt hơn thì hiệu quả biên mỗi tin phải cao hơn. Dời nhóm biên mỏng sang email hoặc push.', en: 'Move thin-margin segments to cheaper email or push channels.', zh: '高成本渠道需更高边际回报，低毛利分群应迁至邮件或推送。' },
  },
  competitor: {
    title: { vi: 'Đối thủ tung chương trình thành viên', en: 'Rival Loyalty Program Launch', zh: '竞品上线会员体系' },
    desc: { vi: 'Đối thủ ra hạng thành viên và hoàn tiền: khách Loyal và At Risk tự quay lại ít hơn 20%.', en: 'Cashback & tiers cut organic return of Loyal/At Risk by 20%.', zh: '竞品返现拉新使 Loyal/At Risk 自然回流降 20%。' },
    lesson: { vi: 'Áp lực cạnh tranh làm giá trị của giữ chân tăng: chủ động chăm nhóm Loyal trước khi họ trượt xuống At Risk.', en: 'Defend Loyal customers proactively before they slip into At Risk.', zh: '提前维护忠诚客户，防止滑落至流失预警。' },
  },
  spam_crackdown: {
    title: { vi: 'Siết tin rác, khiếu nại tăng', en: 'Anti-spam Enforcement', zh: '反垃圾短信严查' },
    desc: { vi: 'Đợt kiểm tra tin nhắn quảng cáo không đồng ý trước theo quy định chống tin rác: tỷ lệ chặn, hủy đăng ký gấp đôi.', en: 'Opt-out and block rates double amid stricter anti-spam enforcement.', zh: '违规广告整顿期间拉黑与退订率翻倍。' },
    lesson: { vi: 'Tần suất và sự đồng ý của khách là tài sản: mất quyền liên hệ là mất cả kênh cho những tháng sau.', en: 'Consent is an asset: losing reach hurts all future months.', zh: '客户授权是核心资产，失去触达权将拖累后续全部月份。' },
  },
  email_deliverability: {
    title: { vi: 'Gmail siết xác thực người gửi', en: 'Stricter Email Authentication', zh: '邮箱发件认证收紧' },
    desc: { vi: 'Domain chưa cấu hình đủ SPF, DKIM, DMARC: 30% email vào thư rác.', en: '30% of emails hit spam without full SPF/DKIM/DMARC.', zh: '未配齐 SPF/DKIM/DMARC 导致 30% 邮件进入垃圾箱。' },
    lesson: { vi: 'Chất lượng danh sách và xác thực domain quyết định email có tới được hộp thư hay không.', en: 'List hygiene and domain auth govern inbox placement.', zh: '名单健康度与域名认证决定了邮件真实送达率。' },
  },
  low_season: {
    title: { vi: 'Mùa thấp điểm', en: 'Off-peak Season', zh: '消费淡季' },
    desc: { vi: 'Nhu cầu chung giảm 15%.', en: 'Baseline demand dips 15%.', zh: '整体需求下滑 15%。' },
    lesson: { vi: 'Mùa thấp điểm là lúc nuôi quan hệ (nội dung, chăm sóc) hơn là đốt voucher.', en: 'Focus on relationship building instead of burning vouchers.', zh: '淡季宜用内容维系关系，而非盲目烧券。' },
  },
};

export const CRM_AB_VARIANTS: Record<string, { title: LocalizedText; detail: LocalizedText }> = {
  personal: {
    title: { vi: 'Cá nhân hóa tên và sản phẩm đã mua', en: 'Personalized name & past SKU', zh: '个性化称呼与历史购买商品' },
    detail: { vi: 'Tiêu đề chứa tên khách và gợi ý mua lại đúng sản phẩm lần trước.', en: 'Include customer name and previous product reorder prompt.', zh: '标题包含客户昵称并推荐复购上次单品。' },
  },
  cta: {
    title: { vi: 'Nút "Mua lại 1 chạm"', en: '1-tap "Reorder" button', zh: '“一键复购”按钮' },
    detail: { vi: 'Thay nút "Xem ưu đãi" bằng nút đặt lại đơn cũ ngay trong tin.', en: 'Replace "View offer" with instant reorder inside the message.', zh: '将“查看优惠”替换为消息内一键再次购买。' },
  },
  time: {
    title: { vi: 'Gửi lúc 20h thay vì 10h sáng', en: 'Send at 8 PM vs. 10 AM', zh: '晚 20 点发送（对比早 10 点）' },
    detail: { vi: 'Dời giờ gửi sang buổi tối, lúc khách rảnh lướt điện thoại.', en: 'Shift delivery to evening peak browsing hours.', zh: '调整至晚间用户空闲刷手机时段发送。' },
  },
  freeship: {
    title: { vi: 'Freeship thay cho giảm %', en: 'Free shipping vs. % discount', zh: '免运费替代百分比折扣' },
    detail: { vi: 'Cùng chi phí, đổi mã giảm 10% thành mã miễn phí giao hàng.', en: 'Swap a 10% coupon for an equal-cost free shipping voucher.', zh: '同等成本下，将 10% 折扣券换成免运费券。' },
  },
  urgency: {
    title: { vi: 'Đếm ngược "còn 24 giờ"', en: '"24 hours left" countdown', zh: '“仅剩 24 小时”倒计时' },
    detail: { vi: 'Thêm thời hạn gấp vào tiêu đề để tạo cảm giác khan hiếm.', en: 'Add deadline urgency to create scarcity.', zh: '标题增加紧迫期限以营造稀缺感。' },
  },
};

export const CRM_SOURCE_NOTES: LocalizedText[] = [
  {
    vi: 'ZNS 250đ/tin thường (360đ tin OTP), nút CTA 100–700đ, áp dụng từ 24/03/2025.',
    en: 'ZNS 250 VND/msg (360 VND OTP), CTA button 100–700 VND (eff. Mar 2025).',
    zh: 'ZNS 普通消息 250 VND/条（OTP 360 VND），CTA 按钮 100–700 VND。',
  },
  {
    vi: 'Email chiến dịch: mở 30%, chuyển đổi 0,08%, hủy đăng ký 0,2%. Email tự động: chuyển đổi 1,49%, cao gần 19 lần.',
    en: 'Campaign email: 30% open, 0.08% CVR, 0.2% unsub. Automated flows: 1.49% CVR (~19× higher).',
    zh: '群发邮件打开 30%、转化 0.08%；自动化触发邮件转化 1.49%（约高 19 倍）。',
  },
  {
    vi: 'Zalo 79 triệu người dùng; tin mẫu ZBS gộp gửi theo UID và số điện thoại; hộp Business Box cho tin sau bán.',
    en: 'Zalo 79M users; ZBS merges UID and phone template sends with Business Box post-sale inbox.',
    zh: 'Zalo 拥有 7,900 万用户；ZBS 融合 UID 与手机号模板触达。',
  },
  {
    vi: 'Tin quảng cáo cần người nhận đồng ý trước, có cách từ chối nhận và giới hạn tần suất, khung giờ gửi.',
    en: 'Marketing messages require prior opt-in, opt-out links, frequency caps, and quiet hours.',
    zh: '商业短信需事前授权、提供退订入口并遵守频次与时段限制。',
  },
];

export const crmEventTitle = (id: string, fb: string): string => (CRM_EVENT_TEXT[id] ? tx(CRM_EVENT_TEXT[id].title) : fb);
export const crmEventDesc = (id: string, fb: string): string => (CRM_EVENT_TEXT[id] ? tx(CRM_EVENT_TEXT[id].desc) : fb);
export const crmEventLesson = (id: string, fb: string): string => (CRM_EVENT_TEXT[id] ? tx(CRM_EVENT_TEXT[id].lesson) : fb);
export const crmMonthLabel = (idx: number, fb: string): string =>
  tx({ vi: fb, en: `Month ${idx + 1}`, zh: `第 ${idx + 1} 月` });

// ---------------------------------------------------------------------------
// Lab 5: STP & 4P Positioning
// ---------------------------------------------------------------------------
export const STP_MEDIA_TEXT: Record<string, { title: LocalizedText; detail: LocalizedText }> = {
  mass: {
    title: { vi: 'Đại chúng', en: 'Mass Media', zh: '大众媒体' },
    detail: {
      vi: 'TV, OOH, YouTube masthead: phủ rộng, xây nhận biết',
      en: 'TV, OOH, YouTube masthead: broad reach to build awareness',
      zh: '电视、户外 (OOH)、YouTube 顶展：广覆盖建立知名度',
    },
  },
  digital: {
    title: { vi: 'Số & KOL', en: 'Digital & KOL', zh: '数字与 KOL' },
    detail: {
      vi: 'Social ads, KOL/KOC, search, quảng cáo trong sàn',
      en: 'Social ads, KOL/KOC, search, in-marketplace ads',
      zh: '社交广告、KOL/KOC、搜索与电商站内广告',
    },
  },
  trade: {
    title: { vi: 'Tại điểm bán', en: 'Trade & Retail', zh: '终端陈列与促销' },
    detail: {
      vi: 'Trưng bày, khuyến mãi tại quầy, tư vấn viên',
      en: 'Displays, in-store promos, and sales promoters',
      zh: '货架陈列、柜台促销与导购顾问',
    },
  },
};

export const STP_TARGET_MODE_TEXT: Record<string, { title: LocalizedText; detail: LocalizedText }> = {
  focus: {
    title: { vi: 'Tập trung 1 phân khúc', en: 'Concentrated (1 segment)', zh: '集中单细分市场' },
    detail: {
      vi: 'Truyền thông chỉ nhắm phân khúc chính: hiệu quả 100% ở đó, 35% ở phân khúc khác. Nhận thức dịch chuyển nhanh nhất.',
      en: 'Media targets only your primary segment: 100% efficiency there, 35% elsewhere. Perception shifts fastest.',
      zh: '传播聚焦核心细分市场：目标群体效率 100%，其余 35%；品牌认知迁移最快。',
    },
  },
  dual: {
    title: { vi: 'Chuyên môn hóa 2 phân khúc', en: 'Selective (2 segments)', zh: '选择性双细分市场' },
    detail: {
      vi: 'Một sản phẩm, hai thông điệp: hiệu quả 80% ở mỗi phân khúc chọn, 35% ở phân khúc khác.',
      en: 'One product, two messages: 80% efficiency in each chosen segment, 35% elsewhere.',
      zh: '一款产品两条信息：两个目标细分效率各 80%，其余 35%。',
    },
  },
  mass: {
    title: { vi: 'Đại trà (không phân biệt)', en: 'Undifferentiated (mass)', zh: '无差异大众市场' },
    detail: {
      vi: 'Một thông điệp cho mọi người: hiệu quả 60% ở mọi phân khúc, định vị mờ nên nhận thức dịch chuyển chậm.',
      en: 'One message for everyone: 60% efficiency across all segments; blurred positioning slows perception shift.',
      zh: '统一信息覆盖所有人：各细分效率均 60%；定位模糊导致认知迁移缓慢。',
    },
  },
};

export const STP_INDUSTRY_TEXT: Record<
  string,
  {
    title: LocalizedText;
    product: LocalizedText;
    story: LocalizedText;
    insight: LocalizedText;
    unit: LocalizedText;
    attrs: [
      { title: LocalizedText; low: LocalizedText; high: LocalizedText; pod: LocalizedText },
      { title: LocalizedText; low: LocalizedText; high: LocalizedText; pod: LocalizedText },
    ];
    channels: Record<string, { title: LocalizedText; note: LocalizedText }>;
  }
> = {
  rtd_tea: {
    title: { vi: 'Trà đóng chai (FMCG)', en: 'RTD Tea (FMCG)', zh: '即饮茶饮料 (FMCG)' },
    product: { vi: 'trà đóng chai', en: 'bottled tea', zh: '即饮茶饮料' },
    story: {
      vi: 'Trà Mộc là nhãn trà xanh đóng chai lâu năm, vị hơi ngọt, giá 11.000đ, bán khắp nơi nhưng không nổi bật ở đâu: thua Trà xanh Quốc dân ở kênh tạp hóa, thua hàng nhập khẩu ở nhóm chuộng sức khỏe.',
      en: 'Tra Moc is a legacy bottled green tea, slightly sweet at 11,000 VND, sold everywhere yet standing out nowhere: losing to National Green Tea in general trade and to imported herbal teas among health seekers.',
      zh: 'Tra Moc 是老牌瓶装绿茶，口感偏甜、售价 11,000 盾，随处可见却缺乏记忆点：在杂货店输给国民绿茶，在健康人群中输给进口草本茶。',
    },
    insight: {
      vi: 'Tạp hóa vẫn là kênh lớn nhất của đồ uống; nhóm ít đường và vị mới tăng nhanh ở thành thị.',
      en: 'General trade remains the largest beverage channel; low-sugar and novel flavors are growing fastest in cities.',
      zh: '传统杂货店仍是饮料最大渠道；低糖与新奇口味在城市增长最快。',
    },
    unit: { vi: 'chai', en: 'bottles', zh: '瓶' },
    attrs: [
      {
        title: { vi: 'Lành mạnh', en: 'Healthiness', zh: '健康属性' },
        low: { vi: 'Ngọt đậm', en: 'Very sweet', zh: '浓甜' },
        high: { vi: 'Không đường, thảo mộc', en: 'Zero sugar, herbal', zh: '无糖草本' },
        pod: { vi: 'không đường mà vẫn ngon', en: 'that delivers great taste with zero sugar', zh: '做到无糖依然好喝' },
      },
      {
        title: { vi: 'Hương vị mới lạ', en: 'Flavor novelty', zh: '口味创新' },
        low: { vi: 'Vị truyền thống', en: 'Traditional flavor', zh: '传统原味' },
        high: { vi: 'Vị trái cây, kết hợp lạ', en: 'Fruity, novel blends', zh: '果味创意混搭' },
        pod: { vi: 'vị mới lạ, đổi mùi mỗi mùa', en: 'with fresh seasonal flavor twists', zh: '每季推出新奇限定口味' },
      },
    ],
    channels: {
      trad: {
        title: { vi: 'Tạp hóa (GT)', en: 'General Trade (GT)', zh: '传统杂货店 (GT)' },
        note: { vi: 'Nhà phân phối + tạp hóa giữ ~22%; cần đội bán hàng phủ điểm.', en: 'Distributors & mom-and-pop keep ~22%; requires field sales.', zh: '经销商与杂货店抽成 ~22%，需地推铺货。' },
      },
      modern: {
        title: { vi: 'Siêu thị & tiện lợi (MT)', en: 'Modern Trade (MT)', zh: '商超便利店 (MT)' },
        note: { vi: 'Chiết khấu ~30%, phí niêm yết và trưng bày.', en: '~30% margin plus listing and display fees.', zh: '扣点 ~30%，另含进场费与陈列费。' },
      },
      online: {
        title: { vi: 'Sàn TMĐT & giao nhanh', en: 'E-com & Quick Delivery', zh: '电商与即时零售' },
        note: { vi: 'Phí sàn và giao hàng ~25% giá bán.', en: 'Platform and delivery fees ~25% of retail price.', zh: '平台与履约费约占售价 25%。' },
      },
    },
  },
  sunscreen: {
    title: { vi: 'Kem chống nắng (mỹ phẩm)', en: 'Sunscreen (Beauty)', zh: '防晒霜（美妆）' },
    product: { vi: 'kem chống nắng', en: 'sunscreen', zh: '防晒霜' },
    story: {
      vi: 'Lumi Sun là kem chống nắng nội địa, kết cấu trung bình, giá 250.000đ. Khách không nhớ nó khác gì hàng Hàn bình dân hay hàng Nhật, nên doanh số chững lại.',
      en: 'Lumi Sun is a local sunscreen with an average texture at 250,000 VND. Shoppers cannot tell how it differs from budget Korean or premium Japanese brands, so sales have stalled.',
      zh: 'Lumi Sun 是本土防晒品牌，肤感一般、售价 250,000 盾。消费者记不住它与平价韩系或高端日系的区别，销量陷入停滞。',
    },
    insight: {
      vi: 'Mỹ phẩm bán mạnh qua sàn TMĐT và livestream; nhóm da nhạy cảm tin lời dược sĩ và chịu trả giá cao.',
      en: 'Beauty booms on marketplaces and livestreams; sensitive-skin buyers trust pharmacists and pay a premium.',
      zh: '美妆主力走电商与直播；敏感肌人群信任药师推荐且愿付溢价。',
    },
    unit: { vi: 'tuýp', en: 'tubes', zh: '支' },
    attrs: [
      {
        title: { vi: 'Dịu nhẹ cho da nhạy cảm', en: 'Gentle for sensitive skin', zh: '敏感肌温和度' },
        low: { vi: 'Công thức thông thường', en: 'Standard formula', zh: '常规配方' },
        high: { vi: 'Phổ dược, không cồn, không hương liệu', en: 'Derm-grade, alcohol/fragrance-free', zh: '药妆级无酒精香精' },
        pod: { vi: 'dịu nhẹ đến mức mẹ bầu và da kích ứng dùng được', en: 'gentle enough for irritated skin and expectant moms', zh: '温和到敏肌与孕期皆可使用' },
      },
      {
        title: { vi: 'Kết cấu & thẩm mỹ', en: 'Texture & finish', zh: '肤感与妆效' },
        low: { vi: 'Đặc, dễ bết', en: 'Thick, tacky', zh: '厚重黏腻' },
        high: { vi: 'Mỏng nhẹ, nâng tông, lót trang điểm', en: 'Featherlight, tone-up primer', zh: '轻薄提亮可作妆前' },
        pod: { vi: 'mỏng nhẹ, nâng tông, thay được kem lót', en: 'that doubles as a featherlight tone-up primer', zh: '轻薄提亮可直接替代妆前乳' },
      },
    ],
    channels: {
      trad: {
        title: { vi: 'Chuỗi mỹ phẩm & nhà thuốc', en: 'Beauty Chains & Pharmacies', zh: '美妆连锁与药房' },
        note: { vi: 'Chiết khấu ~28%, phí quầy và tư vấn viên.', en: '~28% margin, counter fees, and beauty advisors.', zh: '扣点 ~28%，含专柜与导购费。' },
      },
      modern: {
        title: { vi: 'Siêu thị & tiện lợi', en: 'Supermarkets & Convenience', zh: '商超与便利店' },
        note: { vi: 'Chiết khấu ~30%, phí niêm yết.', en: '~30% margin plus listing fees.', zh: '扣点 ~30% 加条码费。' },
      },
      online: {
        title: { vi: 'Sàn TMĐT & livestream', en: 'E-com & Livestream', zh: '电商平台与直播' },
        note: { vi: 'Phí sàn Mall 2026 khoảng 20–29% giá trị đơn.', en: '2026 Mall platform fees run ~20–29% of GMV.', zh: '2026 商城平台综合费率约 20–29%。' },
      },
    },
  },
  ebike: {
    title: { vi: 'Xe máy điện', en: 'Electric Motorbikes', zh: '电动摩托车' },
    product: { vi: 'xe máy điện', en: 'electric motorbike', zh: '电动摩托车' },
    story: {
      vi: 'Voltra bán xe máy điện tầm trung giá 25 triệu, đi 110 km/lần sạc. Thị trường tăng nhanh (xe điện chiếm gần 28% doanh số xe hai bánh 7 tháng đầu 2026) nhưng Voltra kẹt giữa hãng Việt dẫn đầu và xe Trung Quốc giá rẻ.',
      en: 'Voltra sells a mid-tier e-bike at 25M VND with a 110 km range. EV share surged to ~28% of two-wheelers in 7M 2026, yet Voltra is stuck between the Vietnamese leader and budget Chinese imports.',
      zh: 'Voltra 主打 2,500 万盾中端电摩，续航 110 km。市场高速增长（2026 前 7 月渗透率近 28%），但品牌夹在越南龙头与低价中国车之间。',
    },
    insight: {
      vi: 'Xe điện tăng gần gấp đôi năm 2026; Hà Nội thí điểm vùng phát thải thấp trong Vành đai 1 từ 1/7/2026. Tài xế giao hàng cần quãng đường dài và xe bền.',
      en: 'EV sales nearly doubled in 2026; Hanoi pilots a Ring Road 1 low-emission zone from July 1, 2026. Delivery riders need long range and durability.',
      zh: '2026 年电动两轮销量近翻倍；河内自 2026/7/1 试点一环低排放区。骑手刚需长续航与耐用。',
    },
    unit: { vi: 'xe', en: 'bikes', zh: '辆' },
    attrs: [
      {
        title: { vi: 'Quãng đường & hiệu năng', en: 'Range & performance', zh: '续航与性能' },
        low: { vi: '~60 km/lần sạc', en: '~60 km/charge', zh: '~60 km/次充电' },
        high: { vi: '200 km+, pin đổi nhanh', en: '200 km+, quick battery swap', zh: '200 km+ 快换电' },
        pod: { vi: 'đi xa nhất phân khúc, chạy cả ngày không lo hết pin', en: 'with class-leading range for all-day riding', zh: '拥有同级最长续航，全天无里程焦虑' },
      },
      {
        title: { vi: 'Thiết kế & kết nối', en: 'Design & smart features', zh: '设计与智能互联' },
        low: { vi: 'Cơ bản', en: 'Basic', zh: '基础款' },
        high: { vi: 'Thời trang, app, chống trộm thông minh', en: 'Stylish, app-connected, smart anti-theft', zh: '时尚外观、App 互联、智能防盗' },
        pod: { vi: 'thiết kế thời trang, kết nối app thông minh', en: 'with sleek styling and smart app connectivity', zh: '兼具时尚外观与智能 App 互联' },
      },
    ],
    channels: {
      trad: {
        title: { vi: 'Đại lý đa thương hiệu', en: 'Multi-brand Dealers', zh: '多品牌经销商' },
        note: { vi: 'Đại lý giữ ~9%, cần hỗ trợ trưng bày và bảo hành.', en: 'Dealers keep ~9%; need display and warranty support.', zh: '经销商扣点 ~9%，需陈列与售后支持。' },
      },
      modern: {
        title: { vi: 'Showroom 3S chính hãng', en: 'Official 3S Showrooms', zh: '官方 3S 展厅' },
        note: { vi: 'Chi phí cố định cao (mặt bằng, kỹ thuật viên), biên kênh thấp.', en: 'High fixed overhead (rent, techs) with thin channel margin.', zh: '租金与技师固定成本高，渠道扣点低。' },
      },
      online: {
        title: { vi: 'Đặt cọc online, giao tận nhà', en: 'Online Deposit & Delivery', zh: '线上订购上门交付' },
        note: { vi: 'Website, app, đội giao xe; phí thanh toán ~3%.', en: 'Website, app, and delivery team; ~3% payment fee.', zh: '官网/App 加交付团队，支付手续费 ~3%。' },
      },
    },
  },
  earbuds: {
    title: { vi: 'Tai nghe không dây', en: 'Wireless Earbuds', zh: '无线蓝牙耳机' },
    product: { vi: 'tai nghe không dây', en: 'wireless earbuds', zh: '无线耳机' },
    story: {
      vi: 'Sona bán tai nghe không dây giá 700.000đ, âm thanh khá, pin trung bình. Khách thấy nó đắt hơn hàng Trung Quốc mà không bằng hàng Hàn, nên chỉ bán được khi giảm giá.',
      en: 'Sona sells wireless earbuds at 700,000 VND with decent sound and average battery. Shoppers see it as pricier than Chinese brands yet behind Korean ones, so it moves only on discount.',
      zh: 'Sona 无线耳机售价 700,000 盾，音质尚可、续航一般。用户嫌它比国货贵却不如韩系，只有打折才能卖动。',
    },
    insight: {
      vi: 'Tai nghe bán chủ yếu trên sàn và chuỗi di động; nhóm tập thể thao cần pin trâu, chống nước nhưng ít hãng phục vụ riêng.',
      en: 'Earbuds sell mainly on marketplaces and mobile chains; fitness users want long battery and waterproofing, yet few brands serve them specifically.',
      zh: '耳机主力走电商与数码连锁；运动人群急需长续航与防水，但细分玩家较少。',
    },
    unit: { vi: 'bộ', en: 'units', zh: '副' },
    attrs: [
      {
        title: { vi: 'Chất âm & chống ồn', en: 'Sound & ANC', zh: '音质与降噪' },
        low: { vi: 'Âm cơ bản', en: 'Basic audio', zh: '基础音质' },
        high: { vi: 'Hi-res, ANC mạnh', en: 'Hi-res audio, strong ANC', zh: 'Hi-res 高解析强降噪' },
        pod: { vi: 'chống ồn và chất âm ngang hàng cao cấp', en: 'delivering flagship-grade sound and noise canceling', zh: '带来旗舰级音质与主动降噪' },
      },
      {
        title: { vi: 'Pin & độ bền', en: 'Battery & durability', zh: '续航与耐用性' },
        low: { vi: 'Pin 4 giờ', en: '4-hr battery', zh: '4 小时续航' },
        high: { vi: 'Pin 12 giờ, chống nước IP67', en: '12-hr battery, IP67 waterproof', zh: '12 小时续航、IP67 防水' },
        pod: { vi: 'pin trâu, chống nước, chịu được mồ hôi', en: 'built sweatproof with marathon battery life', zh: '拥有超长续航与 IP67 防水防汗' },
      },
    ],
    channels: {
      trad: {
        title: { vi: 'Cửa hàng điện thoại nhỏ lẻ', en: 'Independent Phone Shops', zh: '中小手机数码店' },
        note: { vi: 'Đại lý giữ ~20%, cần đội sales đi tuyến.', en: 'Retailers keep ~20%; needs route sales reps.', zh: '门店抽成 ~20%，需巡店业务。' },
      },
      modern: {
        title: { vi: 'Chuỗi điện máy & di động', en: 'Electronics & Mobile Chains', zh: '连锁数码与家电卖场' },
        note: { vi: 'Chiết khấu ~15%, phí quầy trải nghiệm cao.', en: '~15% margin plus steep demo-counter fees.', zh: '扣点 ~15%，体验柜费用高。' },
      },
      online: {
        title: { vi: 'Sàn TMĐT & livestream', en: 'E-com & Livestream', zh: '电商平台与直播' },
        note: { vi: 'Phí sàn Mall điện tử 2026 khoảng 20–25%.', en: '2026 electronics Mall fees run ~20–25%.', zh: '2026 数码商城费率约 20–25%。' },
      },
    },
  },
};

export const STP_SEGMENT_TEXT: Record<string, { title: LocalizedText; profile: LocalizedText; need: LocalizedText }> = {
  'rtd_tea:genz': {
    title: { vi: 'Gen Z học sinh, sinh viên', en: 'Gen Z Students', zh: 'Z 世代学生群体' },
    profile: { vi: '16–24 tuổi, thành thị, chi tiêu ít nhưng mua thường xuyên', en: 'Ages 16–24, urban, low ticket, frequent buyers', zh: '16–24 岁城市学生，单价敏感但复购高频' },
    need: { vi: 'muốn vị lạ để khám phá và khoe lên mạng', en: 'crave trendy flavors to try and share online', zh: '想尝试新奇口味并拍照分享社交平台' },
  },
  'rtd_tea:office': {
    title: { vi: 'Dân văn phòng thành thị', en: 'Urban Office Workers', zh: '城市白领' },
    profile: { vi: '25–35 tuổi, thu nhập khá, mua ở cửa hàng tiện lợi gần công ty', en: 'Ages 25–35, solid income, shop at office-area convenience stores', zh: '25–35 岁中高收入，常在写字楼旁便利店购买' },
    need: { vi: 'cần đồ uống ít đường mà vẫn dễ uống trong giờ làm', en: 'want low-sugar refreshment that tastes good at work', zh: '需要低糖且办公时段顺口好喝的饮品' },
  },
  'rtd_tea:family': {
    title: { vi: 'Gia đình đại chúng', en: 'Mass Households', zh: '大众家庭' },
    profile: { vi: 'Hộ gia đình ở tỉnh và ven đô, mua ở tạp hóa gần nhà', en: 'Suburban/provincial households buying at local shops', zh: '近郊及外省家庭，就近杂货店采买' },
    need: { vi: 'muốn vị quen thuộc, giá rẻ, mua đâu cũng có', en: 'prefer familiar taste, low price, wide availability', zh: '偏好熟悉口感、实惠价格、随处能买' },
  },
  'rtd_tea:health': {
    title: { vi: 'Người chăm sóc sức khỏe 30+', en: 'Health-conscious 30+', zh: '30+ 健康养生人群' },
    profile: { vi: '30–50 tuổi, lo đường huyết, cân nặng, chịu chi cho sức khỏe', en: 'Ages 30–50, mindful of sugar and weight, willing to pay up', zh: '30–50 岁关注血糖体重，愿为健康买单' },
    need: { vi: 'muốn không đường, thành phần thảo mộc rõ ràng', en: 'want zero sugar and clean herbal ingredients', zh: '需求零糖与透明草本配方' },
  },
  'sunscreen:student': {
    title: { vi: 'Sinh viên da dầu, ngân sách hạn chế', en: 'Oily-skin Students on Budget', zh: '油皮预算型学生' },
    profile: { vi: '18–24 tuổi, mua qua sàn, so giá kỹ, theo review KOC', en: 'Ages 18–24, marketplace buyers, price-compare, follow KOCs', zh: '18–24 岁电商比价党，易受达人测评影响' },
    need: { vi: 'muốn kem không bết, giá vừa túi tiền', en: 'want non-greasy finish at an affordable price', zh: '希望清爽不黏腻且价格亲民' },
  },
  'sunscreen:office': {
    title: { vi: 'Nữ văn phòng trang điểm hằng ngày', en: 'Office Women (Daily Makeup)', zh: '日常通勤妆容女性' },
    profile: { vi: '24–35 tuổi, thu nhập khá, dùng kem chống nắng thay kem lót', en: 'Ages 24–35, solid income, use sunscreen as makeup primer', zh: '24–35 岁白领，将防晒当作妆前乳' },
    need: { vi: 'muốn mỏng nhẹ, nâng tông, giữ lớp trang điểm cả ngày', en: 'want featherlight tone-up that holds makeup all day', zh: '想要轻薄提亮且全天持妆' },
  },
  'sunscreen:sensitive': {
    title: { vi: 'Da nhạy cảm & mẹ bầu', en: 'Sensitive Skin & Expectant Moms', zh: '敏感肌与孕妈' },
    profile: { vi: '25–40 tuổi, từng bị kích ứng, hỏi dược sĩ trước khi mua', en: 'Ages 25–40, irritation-prone, consult pharmacists first', zh: '25–40 岁曾受刺激，购前习惯咨询药师' },
    need: { vi: 'cần an toàn tuyệt đối, thành phần tối giản', en: 'require maximum safety and minimal formulas', zh: '需要极高安全性与精简成分' },
  },
  'sunscreen:basic': {
    title: { vi: 'Nam giới & người mua cơ bản', en: 'Men & Basic Shoppers', zh: '男性与基础实用派' },
    profile: { vi: 'Nam 20–45 tuổi và người mới dùng, mua tiện tay ở siêu thị', en: 'Men 20–45 and newcomers grabbing basics at supermarkets', zh: '20–45 岁男性及新手，商超顺手购买' },
    need: { vi: 'chỉ cần chống nắng đủ dùng, rẻ, dễ mua', en: 'just need basic protection, cheap and easy to grab', zh: '只需够用、便宜、好买' },
  },
  'ebike:student': {
    title: { vi: 'Học sinh THPT (phụ huynh mua)', en: 'High Schoolers (parent-funded)', zh: '高中生（家长买单）' },
    profile: { vi: '15–18 tuổi chưa có bằng lái, phụ huynh quyết định, mua gần nhà', en: 'Ages 15–18, parents decide, buy from nearby dealers', zh: '15–18 岁无驾照，家长决策并就近购车' },
    need: { vi: 'cần xe an toàn, giá phải chăng, kiểu dáng hợp tuổi teen', en: 'need safe, affordable, teen-friendly styling', zh: '需要安全、平价且符合青少年审美' },
  },
  'ebike:urban': {
    title: { vi: 'Người đi làm nội đô', en: 'Urban Commuters', zh: '城区通勤上班族' },
    profile: { vi: '25–40 tuổi ở Hà Nội và TP.HCM, đổi từ xe xăng sang xe điện', en: 'Ages 25–40 in Hanoi/HCMC switching from petrol bikes', zh: '25–40 岁一二线通勤族，油转电人群' },
    need: { vi: 'muốn xe đẹp, thông minh, đủ đi làm cả tuần', en: 'want sleek, smart bikes that last a workweek', zh: '想要高颜值、智能且满足一周通勤' },
  },
  'ebike:rider': {
    title: { vi: 'Tài xế giao hàng & xe ôm công nghệ', en: 'Delivery & Ride-hailing Riders', zh: '外卖与网约车骑手' },
    profile: { vi: 'Chạy 100–150 km/ngày, tính chi phí trên mỗi km', en: 'Ride 100–150 km/day, track cost per km closely', zh: '日骑 100–150 km，精算每公里成本' },
    need: { vi: 'cần đi xa, bền, sạc hoặc đổi pin nhanh', en: 'need long range, durability, and fast charging/swapping', zh: '刚需长续航、皮实耐用与快充换电' },
  },
  'ebike:family': {
    title: { vi: 'Gia đình mua xe thứ hai', en: 'Families (Second Bike)', zh: '家庭增购第二辆' },
    profile: { vi: 'Hộ gia đình ngoại thành, xe đi chợ, đưa đón con', en: 'Suburban families for errands and school runs', zh: '郊区家庭买菜接送代步' },
    need: { vi: 'muốn xe rẻ, bền, dễ sửa gần nhà', en: 'want cheap, durable, easy-to-service bikes nearby', zh: '希望便宜耐用、家门口方便维修' },
  },
  'earbuds:student': {
    title: { vi: 'Học sinh – sinh viên', en: 'Students', zh: '学生群体' },
    profile: { vi: '15–24 tuổi, mua trên sàn, nhạy với giảm giá', en: 'Ages 15–24, marketplace buyers, discount-sensitive', zh: '15–24 岁电商用户，对折扣极敏感' },
    need: { vi: 'muốn tai nghe đủ tốt, đẹp, giá rẻ', en: 'want solid, stylish earbuds on a tight budget', zh: '想要够用好看且价格实惠' },
  },
  'earbuds:office': {
    title: { vi: 'Dân văn phòng hay họp online', en: 'Remote/Hybrid Office Workers', zh: '高频开会白领' },
    profile: { vi: '25–40 tuổi, làm việc hybrid, gọi điện nhiều', en: 'Ages 25–40, hybrid work, heavy call users', zh: '25–40 岁混合办公、通话频率高' },
    need: { vi: 'cần chống ồn, mic rõ, đeo lâu không mỏi', en: 'need ANC, clear mics, all-day comfort', zh: '需要降噪、清晰麦克风与久戴舒适' },
  },
  'earbuds:sport': {
    title: { vi: 'Người tập thể thao', en: 'Fitness & Sports Users', zh: '运动健身人群' },
    profile: { vi: 'Chạy bộ, gym, đạp xe; 20–40 tuổi', en: 'Runners, gym-goers, cyclists aged 20–40', zh: '20–40 岁跑步、健身与骑行人群' },
    need: { vi: 'cần pin trâu, chống nước, không rơi khi vận động', en: 'need long battery, waterproofing, secure fit', zh: '需要长续航、防水且运动不掉' },
  },
  'earbuds:audiophile': {
    title: { vi: 'Người mê âm thanh', en: 'Audiophiles', zh: '音质发烧友' },
    profile: { vi: 'Nghe nhạc lossless, đọc review kỹ, ít nhạy giá', en: 'Lossless listeners, read deep reviews, low price sensitivity', zh: '听无损音乐、精读评测、价格不敏感' },
    need: { vi: 'muốn chất âm tốt nhất trong tầm tiền', en: 'want the best acoustic fidelity available', zh: '追求极致音质表现' },
  },
};

export const STP_COMPETITOR_TEXT: Record<string, LocalizedText> = {
  'rtd_tea:leader': { vi: 'Trà xanh Quốc dân', en: 'National Green Tea', zh: '国民绿茶' },
  'rtd_tea:sweet': { vi: 'Trà sữa Ngọt Mát', en: 'Sweet Cool Tea', zh: '甜爽奶茶' },
  'rtd_tea:import': { vi: 'Thảo mộc Nhập khẩu', en: 'Imported Herbal Tea', zh: '进口草本茶' },
  'sunscreen:korea': { vi: 'Hàn Quốc Bình dân', en: 'Budget K-Beauty', zh: '平价韩系防晒' },
  'sunscreen:japan': { vi: 'Nhật Cao cấp', en: 'Premium J-Beauty', zh: '高端日系防晒' },
  'sunscreen:derma': { vi: 'Dược mỹ phẩm Pháp', en: 'French Dermocosmetic', zh: '法国药妆防晒' },
  'ebike:leader': { vi: 'Hãng Việt dẫn đầu', en: 'Leading Local EV', zh: '越南电摩龙头' },
  'ebike:china': { vi: 'Xe Trung Quốc giá rẻ', en: 'Budget Import EV', zh: '低价进口电摩' },
  'ebike:startup': { vi: 'Startup hiệu năng cao', en: 'Performance EV Startup', zh: '高性能新势力' },
  'earbuds:premium': { vi: 'Thương hiệu Mỹ cao cấp', en: 'Premium US Brand', zh: '美国旗舰品牌' },
  'earbuds:cheap': { vi: 'Hàng Trung Quốc giá rẻ', en: 'Budget China Brand', zh: '低价高性价比品牌' },
  'earbuds:korea': { vi: 'Hàn Quốc tầm trung', en: 'Mid-tier Korean Brand', zh: '中端韩系品牌' },
  entrant: { vi: 'Thương hiệu mới (bắt chước)', en: 'Copycat Entrant', zh: '模仿新进品牌' },
};

export const STP_EVENT_TEXT: Record<string, { title: LocalizedText; desc: LocalizedText; lesson: LocalizedText }> = {
  normal: {
    title: { vi: 'Thị trường ổn định', en: 'Stable Market', zh: '市场平稳' },
    desc: { vi: 'Không có biến động lớn.', en: 'No major market shocks.', zh: '无重大市场波动。' },
    lesson: { vi: 'Quý tốt để tái định vị: chi phí truyền thông bình thường.', en: 'Good quarter to reposition while media costs are normal.', zh: '媒介成本正常，适合推进品牌再定位。' },
  },
  peak: {
    title: { vi: 'Mùa cao điểm', en: 'Peak Season', zh: '销售旺季' },
    desc: { vi: 'Mùa Tết hoặc mùa hè: nhu cầu của cả ngành tăng 25% trong quý.', en: 'Tet/summer peak: industry demand rises 25% this quarter.', zh: '春节或夏季旺季：全行业需求增长 25%。' },
    lesson: { vi: 'Cầu cao làm mọi lựa chọn đều đẹp số; nhận biết xây trước mùa mới là thứ quyết định thị phần.', en: 'High demand flatters every plan; awareness built beforehand determines share.', zh: '旺季放大所有方案数据，季前积累的知名度决定份额归属。' },
  },
  downturn: {
    title: { vi: 'Sức mua giảm', en: 'Demand Softening', zh: '消费需求走弱' },
    desc: { vi: 'Người tiêu dùng thắt chặt chi tiêu: nhu cầu giảm 10%, độ nhạy giá tăng 30% trong quý.', en: 'Consumers tighten budgets: demand −10%, price sensitivity +30%.', zh: '消费者收紧开支：需求 −10%，价格敏感度 +30%。' },
    lesson: { vi: 'Khi khách nhạy giá hơn, định vị dựa trên lợi ích rõ ràng giữ khách tốt hơn là chạy theo giảm giá.', en: 'When buyers turn price-sensitive, clear benefit positioning beats pure discounting.', zh: '敏感度上升时，清晰利益点定位比盲目降价更留客。' },
  },
  price_war: {
    title: { vi: 'Đối thủ dẫn đầu giảm giá 12%', en: 'Market Leader Cuts Price 12%', zh: '龙头竞品降价 12%' },
    desc: { vi: 'Thương hiệu có độ nhận biết cao nhất hạ giá bán lẻ 12% và giữ mức này.', en: 'The highest-awareness rival cuts retail price by 12% permanently.', zh: '知名度最高的竞品永久下调零售价 12%。' },
    lesson: { vi: 'Thương hiệu đứng xa đối thủ trên bản đồ nhận thức ít bị ảnh hưởng; đứng sát thì phải giảm giá theo.', en: 'Differentiated brands feel less pain; look-alikes are forced to match.', zh: '感知图上远离竞品的品牌受冲击较小，贴身竞争者被迫跟降。' },
  },
  entrant: {
    title: { vi: 'Thương hiệu mới bắt chước bạn', en: 'Copycat Competitor Enters', zh: '模仿者切入你的定位' },
    desc: { vi: 'Một thương hiệu mới ra mắt đúng vị trí khách đang nhận thức về bạn, giá rẻ hơn 10%.', en: 'A newcomer launches right at your perceived position at 10% below your price.', zh: '新品牌以你当前认知坐标为靶心上线，且低价 10%。' },
    lesson: { vi: 'Điểm khác biệt dễ sao chép thì không bền; nhận biết cao và kênh phủ rộng là hàng rào bảo vệ.', en: 'Easy-to-copy PODs erode fast; awareness and distribution form real moats.', zh: '易复制的差异点难以持久，知名度与渠道覆盖才是护城河。' },
  },
  cost_up: {
    title: { vi: 'Giá nguyên liệu tăng 10%', en: 'Input Costs Rise 10%', zh: '原材料成本上涨 10%' },
    desc: { vi: 'Giá vốn mỗi đơn vị tăng 10% và giữ nguyên các quý sau.', en: 'Unit COGS climbs 10% for the rest of the campaign.', zh: '单位成本上涨 10% 并持续至战役结束。' },
    lesson: { vi: 'Thương hiệu định vị bằng giá trị có thể chuyển phần tăng chi phí sang giá; thương hiệu cạnh tranh bằng giá rẻ thì không.', en: 'Value-positioned brands have pricing power to pass costs through; discounters do not.', zh: '价值定位品牌可适度传导成本，低价品牌空间被压缩。' },
  },
  trend: {
    title: { vi: 'Xu hướng tiêu dùng dịch chuyển', en: 'Consumer Trend Shift', zh: '消费趋势迁移' },
    desc: { vi: 'Khách ở mọi phân khúc đòi hỏi cao hơn về “{A1}”: điểm lý tưởng dịch lên 0,8 điểm.', en: 'Every segment expects more “{A1}”: ideal points shift up by 0.8.', zh: '所有细分群体对“{A1}”要求提高，理想点上移 0.8。' },
    lesson: { vi: 'Định vị không đứng yên: theo dõi điểm lý tưởng và tái định vị trước đối thủ.', en: 'Positioning is never static: track ideal points and move before rivals.', zh: '定位并非一成不变，需先于竞品跟随理想点迁移。' },
  },
  channel_fee: {
    title: { vi: 'Kênh hiện đại và sàn tăng phí', en: 'MT & Marketplace Fee Hike', zh: '商超与电商平台涨费' },
    desc: { vi: 'Chuỗi hiện đại tăng chiết khấu 3 điểm %, sàn TMĐT tăng phí 4 điểm % (như các đợt tăng phí sàn năm 2026).', en: 'Modern trade adds +3pp margin and marketplaces raise fees +4pp.', zh: '现代渠道扣点 +3%，电商平台费率 +4%。' },
    lesson: { vi: 'Biên kênh là một phần của Place: tính lại cơ cấu kênh khi phí thay đổi.', en: 'Channel margin is part of Place: rebalance coverage when fees shift.', zh: '渠道扣点属于 Place 的核心，费率变动后应重算渠道结构。' },
  },
  media_cost: {
    title: { vi: 'Giá quảng cáo tăng 25%', en: 'Ad Prices Surge 25%', zh: '广告成本上涨 25%' },
    desc: { vi: 'Mùa cao điểm quảng cáo: cùng một khoản tiền chỉ mua được 80% lượng hiển thị.', en: 'Peak ad season: the same budget buys only 80% of impressions.', zh: '广告旺季：相同预算仅买到 80% 曝光。' },
    lesson: { vi: 'Nhận biết có tính tích lũy: giảm chi một quý không mất hết, nhưng cắt dài hạn sẽ trôi.', en: 'Awareness decays slowly: one lighter quarter hurts little, chronic cuts erode it.', zh: '知名度具留存效应：短期收紧影响可控，长期断投会流失。' },
  },
  low_emission: {
    title: { vi: 'Vùng phát thải thấp ở nội đô', en: 'Inner-city Low-emission Zone', zh: '核心城区低排放区政策' },
    desc: { vi: 'Hà Nội thí điểm hạn chế xe máy xăng theo khung giờ trong Vành đai 1 từ 1/7/2026: nhu cầu xe điện của người đi làm nội đô tăng 35%, các nhóm khác tăng 10%.', en: 'Hanoi pilots Ring Road 1 petrol-bike limits: urban commuter EV demand jumps +35%, others +10%.', zh: '河内试点一环限油摩政策：城区通勤族电摩需求大涨 +35%，其余 +10%。' },
    lesson: { vi: 'Chính sách có thể làm một phân khúc lớn lên rất nhanh; định vị sẵn ở đó trước khi chính sách có hiệu lực là lợi thế.', en: 'Policy shifts expand niches rapidly; positioning ahead of enforcement wins share.', zh: '政策可快速催生细分增量，提前卡位是关键优势。' },
  },
};

export const STP_WARNING_TEXT: Record<string, LocalizedText> = {
  stuck: {
    vi: 'Mắc kẹt ở giữa: sản phẩm không gần điểm lý tưởng của phân khúc nào và không dẫn đầu ở đâu cả.',
    en: 'Stuck in the middle: your product sits far from every ideal point and leads nowhere.',
    zh: '陷于中间地带：产品既未贴近任何细分理想点，也没有领先优势。',
  },
  mass: {
    vi: 'Truyền thông đại trà: mỗi phân khúc chỉ nhận 60% hiệu quả và nhận thức dịch chuyển chậm.',
    en: 'Mass media dilution: every segment gets only 60% efficiency and perception moves slowly.',
    zh: '大众传播稀释：各细分效率仅 60%，认知迁移缓慢。',
  },
  product: {
    vi: 'Sản phẩm cách xa nhu cầu của phân khúc mục tiêu: chọn lại mục tiêu hoặc dời vị trí trên bản đồ.',
    en: 'Product sits far from your target segment’s ideal: change target or reposition on the map.',
    zh: '产品偏离目标细分理想点：请调整目标或移动定位坐标。',
  },
  place: {
    vi: 'Khách mục tiêu khó tìm thấy sản phẩm: kênh họ hay mua chưa được phủ.',
    en: 'Target buyers struggle to find you: their preferred channels lack coverage.',
    zh: '目标客群难以买到：其常用购买渠道覆盖不足。',
  },
  promotion: {
    vi: 'Cơ cấu truyền thông lệch thói quen tiếp nhận của khách mục tiêu.',
    en: 'Media mix does not match your target segment’s consumption habits.',
    zh: '媒介组合与目标客群的触达习惯不匹配。',
  },
};

export const STP_SOURCE_NOTES: LocalizedText[] = [
  {
    vi: '7 tháng đầu 2026: 513.742 xe điện hai bánh, tăng 97,2%, chiếm 27,7% tổng doanh số (theo MotorcyclesData).',
    en: '7M 2026: 513,742 electric two-wheelers sold (+97.2%), taking 27.7% market share (MotorcyclesData).',
    zh: '2026 前 7 月：电动两轮售出 513,742 辆（+97.2%），占总销量 27.7%。',
  },
  {
    vi: 'Thí điểm vùng phát thải thấp ở 9 phường trong Vành đai 1, mở rộng ra Vành đai 2 từ 2028 và Vành đai 3 đến 2030.',
    en: 'Low-emission pilot covers 9 Ring Road 1 wards, expanding to Ring Road 2 (2028) and Ring Road 3 (2030).',
    zh: '低排放试点覆盖一环内 9 坊，2028 扩至二环、2030 扩至三环。',
  },
  {
    vi: 'Căn cứ cho biên kênh sàn TMĐT 20–29% giá trị đơn và sự kiện tăng phí sàn.',
    en: 'Basis for the 20–29% marketplace take-rate range and fee-hike scenario.',
    zh: '电商平台 20–29% 扣点区间与涨费事件的参考依据。',
  },
  {
    vi: 'Cơ sở cho việc nhân độ nhận biết (mental) với độ phủ kênh (physical) trong mô hình lựa chọn.',
    en: 'Basis for multiplying mental availability (awareness) by physical availability (distribution).',
    zh: '将心智可得性（知名度）与实体可得性（铺货）相乘的理论依据。',
  },
  {
    vi: 'Khung STP, POP/POD, tuyên bố định vị và tính nhất quán của phối thức 4P.',
    en: 'Framework for STP, POP/POD, positioning statements, and 4P consistency.',
    zh: 'STP、POP/POD、定位陈述与 4P 一致性框架参考。',
  },
];

export const stpIndTitle = (id: string, fb: string): string => (STP_INDUSTRY_TEXT[id] ? tx(STP_INDUSTRY_TEXT[id].title) : fb);
export const stpIndProduct = (id: string, fb: string): string => (STP_INDUSTRY_TEXT[id] ? tx(STP_INDUSTRY_TEXT[id].product) : fb);
export const stpIndStory = (id: string, fb: string): string => (STP_INDUSTRY_TEXT[id] ? tx(STP_INDUSTRY_TEXT[id].story) : fb);
export const stpIndInsight = (id: string, fb: string): string => (STP_INDUSTRY_TEXT[id] ? tx(STP_INDUSTRY_TEXT[id].insight) : fb);
export const stpIndUnit = (id: string, fb: string): string => (STP_INDUSTRY_TEXT[id] ? tx(STP_INDUSTRY_TEXT[id].unit) : fb);
export const stpAttrTitle = (indId: string, k: 0 | 1, fb: string): string => (STP_INDUSTRY_TEXT[indId] ? tx(STP_INDUSTRY_TEXT[indId].attrs[k].title) : fb);
export const stpAttrLow = (indId: string, k: 0 | 1, fb: string): string => (STP_INDUSTRY_TEXT[indId] ? tx(STP_INDUSTRY_TEXT[indId].attrs[k].low) : fb);
export const stpAttrHigh = (indId: string, k: 0 | 1, fb: string): string => (STP_INDUSTRY_TEXT[indId] ? tx(STP_INDUSTRY_TEXT[indId].attrs[k].high) : fb);
export const stpAttrPod = (indId: string, k: 0 | 1, fb: string): string => (STP_INDUSTRY_TEXT[indId] ? tx(STP_INDUSTRY_TEXT[indId].attrs[k].pod) : fb);
export const stpChannelTitle = (indId: string, ch: string, fb: string): string =>
  STP_INDUSTRY_TEXT[indId]?.channels[ch] ? tx(STP_INDUSTRY_TEXT[indId].channels[ch].title) : fb;
export const stpSegTitle = (indId: string, segId: string, fb: string): string =>
  STP_SEGMENT_TEXT[`${indId}:${segId}`] ? tx(STP_SEGMENT_TEXT[`${indId}:${segId}`].title) : fb;
export const stpSegProfile = (indId: string, segId: string, fb: string): string =>
  STP_SEGMENT_TEXT[`${indId}:${segId}`] ? tx(STP_SEGMENT_TEXT[`${indId}:${segId}`].profile) : fb;
export const stpSegNeed = (indId: string, segId: string, fb: string): string =>
  STP_SEGMENT_TEXT[`${indId}:${segId}`] ? tx(STP_SEGMENT_TEXT[`${indId}:${segId}`].need) : fb;
export const stpCompTitle = (indId: string, compId: string, fb: string): string =>
  compId === 'entrant' ? tx(STP_COMPETITOR_TEXT.entrant) : pickLocalized(STP_COMPETITOR_TEXT, `${indId}:${compId}`, fb);
export const stpCompByTitle = (indId: string, titleVi: string): string => {
  if (titleVi.includes('bắt chước')) return tx(STP_COMPETITOR_TEXT.entrant);
  for (const [k, v] of Object.entries(STP_COMPETITOR_TEXT)) {
    if (k.startsWith(`${indId}:`) && v.vi === titleVi) return tx(v);
  }
  return titleVi;
};
export const stpEventTitle = (id: string, fb: string): string => (STP_EVENT_TEXT[id] ? tx(STP_EVENT_TEXT[id].title) : fb);
export const stpEventDesc = (indId: string, id: string, fb: string, a1Fb: string, a2Fb: string): string => {
  const raw = STP_EVENT_TEXT[id] ? tx(STP_EVENT_TEXT[id].desc) : fb;
  return raw.replace('{A1}', stpAttrTitle(indId, 0, a1Fb)).replace('{A2}', stpAttrTitle(indId, 1, a2Fb));
};
export const stpEventLesson = (id: string, fb: string): string => (STP_EVENT_TEXT[id] ? tx(STP_EVENT_TEXT[id].lesson) : fb);
export const stpQuarterLabel = (i: number, fb: string): string =>
  tx({ vi: fb, en: `Q${i + 1}`, zh: `第 ${i + 1} 季` });
export const stpWarningText = (indId: string, w: { id: string; textVi: string }): string => {
  if (w.id === 'price') {
    const hi = w.textVi.includes('cao hơn');
    return hi
      ? tx({
          vi: w.textVi,
          en: 'Price sits well above what target buyers expect to pay.',
          zh: '定价远高于目标客群的心理参考价。',
        })
      : tx({
          vi: w.textVi,
          en: 'Price sits well below willingness to pay — you are leaving money on the table.',
          zh: '定价远低于目标客群支付意愿，错失了利润空间。',
        });
  }
  if (w.id === 'headon') {
    const m = w.textVi.match(/^Đối đầu trực diện với ([^:]+):/);
    const rival = m ? stpCompByTitle(indId, m[1].trim()) : '';
    return tx({
      vi: w.textVi,
      en: `Head-on clash with ${rival}: same position, higher awareness, and no more expensive.`,
      zh: `与 ${rival} 正面硬刚：定位重合，对方知名度更高且不比你贵。`,
    });
  }
  return STP_WARNING_TEXT[w.id] ? tx(STP_WARNING_TEXT[w.id]) : w.textVi;
};

// ---------------------------------------------------------------------------
// Lab 6: Psychological Pricing (Định giá tâm lý)
// ---------------------------------------------------------------------------
export const PRICING_INDUSTRY_TEXT: Record<
  string,
  {
    title: LocalizedText;
    unit: LocalizedText;
    story: LocalizedText;
    insight: LocalizedText;
    tiers: [{ title: LocalizedText; detail: LocalizedText }, { title: LocalizedText; detail: LocalizedText }, { title: LocalizedText; detail: LocalizedText }];
    decoys: [LocalizedText, LocalizedText];
    anchor: { title: LocalizedText; detail: LocalizedText };
    rival: { title: LocalizedText; detail: LocalizedText };
  }
> = {
  coffee: {
    title: { vi: 'Chuỗi cà phê mang đi', en: 'Grab-and-Go Coffee Chain', zh: '外带连锁咖啡' },
    unit: { vi: 'ly', en: 'cups', zh: '杯' },
    story: {
      vi: 'Mộc Café có 30 cửa hàng, bán ly cà phê muối theo 3 size. Giá đặt theo kiểu giá vốn × 3 rồi làm tròn, và app giảm 20% gần như mỗi ngày nên khách đã quen trả giá giảm. Biên lợi nhuận mỏng dần khi chuỗi trung cao cấp mở rộng.',
      en: 'Moc Cafe runs 30 stores selling salted coffee in 3 sizes. Prices use cost × 3 rounded off, and a constant 20% app promo has conditioned buyers to expect discounts. Margins are thinning as mid-premium chains expand.',
      zh: 'Moc Cafe 拥有 30 家门店，主打 3 种杯型海盐咖啡。原定价采用成本 × 3 取整，且长期挂着 20% App 折扣，导致顾客习惯折后价，利润日益微薄。',
    },
    insight: {
      vi: 'Ly cà phê chuỗi 2026 phổ biến ở mức 35.000–75.000đ; khách so size theo giá chênh, không theo ml.',
      en: 'Typical 2026 chain coffee sits at 35,000–75,000 VND; buyers compare price gaps across sizes rather than ml.',
      zh: '2026 年连锁咖啡主流价带 35,000–75,000 盾；顾客更关注杯型价差而非毫升数。',
    },
    tiers: [
      { title: { vi: 'Size Nhỏ', en: 'Small', zh: '小杯' }, detail: { vi: '360 ml, 1 shot', en: '360 ml, 1 shot', zh: '360 ml，单份浓缩' } },
      { title: { vi: 'Size Vừa', en: 'Medium', zh: '中杯' }, detail: { vi: '480 ml, 2 shot', en: '480 ml, 2 shots', zh: '480 ml，双份浓缩' } },
      { title: { vi: 'Size Lớn', en: 'Large', zh: '大杯' }, detail: { vi: '600 ml, 2 shot + kem muối', en: '600 ml, 2 shots + salted cream', zh: '600 ml，双份浓缩 + 海盐奶盖' } },
    ],
    decoys: [
      { vi: 'Nhỏ thêm kem (420 ml)', en: 'Small+ Cream (420 ml)', zh: '小杯加奶盖 (420 ml)' },
      { vi: 'Vừa thêm shot (540 ml)', en: 'Medium+ Shot (540 ml)', zh: '中杯加浓缩 (540 ml)' },
    ],
    anchor: {
      title: { vi: 'Reserve cold brew ủ 24 giờ', en: '24h Reserve Cold Brew', zh: '24h 臻选冷萃' },
      detail: { vi: 'Hạt specialty, ly sứ, số lượng giới hạn', en: 'Specialty beans, ceramic cup, limited batch', zh: '精品豆，陶瓷杯，限量发售' },
    },
    rival: {
      title: { vi: 'Phố Brew', en: 'Pho Brew', zh: 'Pho Brew' },
      detail: { vi: 'Chuỗi lớn, size vừa 49.000đ, phủ dày', en: 'Large chain, Medium at 49,000 VND, dense footprint', zh: '大型连锁，中杯 49,000 盾，门店密集' },
    },
  },
  edtech: {
    title: { vi: 'App học tiếng Anh (gói thuê bao)', en: 'English Learning App (Subscription)', zh: '英语学习 App（订阅制）' },
    unit: { vi: 'tài khoản trả phí', en: 'paid users', zh: '付费会员' },
    story: {
      vi: 'LinguaUp bán 3 gói thuê bao tháng. Đội ngũ đặt giá tròn 100k/200k/400k và chạy mã giảm 30% liên tục để kéo người dùng nâng cấp. Tỷ lệ trả phí tăng nhưng doanh thu mỗi người thấp, gói Pro gần như không ai mua.',
      en: 'LinguaUp offers 3 monthly tiers priced at round 100k/200k/400k VND with nonstop 30% coupons. Paid conversion rises, yet ARPU stays low and almost nobody buys Pro.',
      zh: 'LinguaUp 推出三档月订阅，定价取整 100k/200k/400k 并全年投放 7 折券。付费率虽涨但 ARPU 偏低，Pro 档几乎无人问津。',
    },
    insight: {
      vi: 'App học ngoại ngữ 2026 thường bán 3 gói; AI chấm phát âm, chấm bài viết là lý do chính để khách trả thêm.',
      en: '2026 language apps favor 3 tiers; AI pronunciation and writing feedback drive upgrades.',
      zh: '2026 语言学习 App 普遍采用三档制，AI 口语/写作批改是核心付费点。',
    },
    tiers: [
      { title: { vi: 'Basic', en: 'Basic', zh: 'Basic 基础版' }, detail: { vi: 'Bài học + luyện từ vựng', en: 'Lessons + vocabulary drills', zh: '课程 + 词汇练习' } },
      { title: { vi: 'Plus', en: 'Plus', zh: 'Plus 进阶版' }, detail: { vi: '+ AI chấm phát âm, không giới hạn', en: '+ Unlimited AI pronunciation grading', zh: '+ 无限次 AI 发音批改' } },
      { title: { vi: 'Pro', en: 'Pro', zh: 'Pro 专业版' }, detail: { vi: '+ AI chấm Writing/Speaking IELTS, 2 buổi gia sư', en: '+ AI IELTS Writing/Speaking & 2 tutor sessions', zh: '+ AI 雅思写作/口语精批 + 2 节外教' } },
    ],
    decoys: [
      { vi: 'Basic+ (thêm 30 lượt chấm)', en: 'Basic+ (30 AI grades)', zh: 'Basic+（含 30 次批改）' },
      { vi: 'Plus+ (thêm 1 buổi gia sư)', en: 'Plus+ (1 tutor session)', zh: 'Plus+（含 1 节外教）' },
    ],
    anchor: {
      title: { vi: 'Elite 1 kèm 1', en: 'Elite 1-on-1', zh: 'Elite 一对一' },
      detail: { vi: 'Gia sư bản ngữ mỗi tuần, cam kết đầu ra', en: 'Weekly native tutor, score guarantee', zh: '每周母语外教，目标分保障' },
    },
    rival: {
      title: { vi: 'SpeakPro', en: 'SpeakPro', zh: 'SpeakPro' },
      detail: { vi: 'App đối thủ, gói chính 179.000đ/tháng', en: 'Rival app, flagship plan 179,000 VND/mo', zh: '竞品 App，主力档 179,000 盾/月' },
    },
  },
  telco: {
    title: { vi: 'Gói data 5G nhà mạng', en: 'Carrier 5G Data Plans', zh: '运营商 5G 流量套餐' },
    unit: { vi: 'thuê bao', en: 'subscribers', zh: '订阅用户' },
    story: {
      vi: 'VNet là nhà mạng nhỏ trong một vùng thị trường. Ba gói tháng (2, 6 và 10 GB/ngày) đặt giá bám theo nhà mạng lớn, kèm khuyến mãi nạp thẻ 20% thường xuyên. Phần lớn khách dồn vào gói rẻ nhất nên doanh thu trên thuê bao (ARPU) thấp.',
      en: 'VNet is a regional challenger with 3 monthly tiers (2, 6, 10 GB/day) shadowing the incumbent alongside frequent 20% top-up promos. Most buyers cluster on the cheapest tier, keeping ARPU low.',
      zh: 'VNet 是区域挑战运营商，三档套餐（2/6/10 GB/天）紧贴龙头定价并常年送 20% 话费，导致用户扎堆最低档、ARPU 偏低。',
    },
    insight: {
      vi: 'Bảng giá 5G 2026 phổ biến: 100.000đ (2 GB/ngày), 160.000đ (6 GB/ngày), 280.000đ (10 GB/ngày), gói cao nhất 480.000đ.',
      en: 'Typical 2026 5G tiers: 100k (2 GB/d), 160k (6 GB/d), 280k (10 GB/d), flagship 480k VND.',
      zh: '2026 主流 5G 价带：100k（2GB/天）、160k（6GB/天）、280k（10GB/天）、旗舰 480k 盾。',
    },
    tiers: [
      { title: { vi: 'Data 2GB', en: 'Data 2GB', zh: '2GB 流量包' }, detail: { vi: '2 GB/ngày tốc độ cao', en: '2 GB/day high-speed', zh: '每日 2 GB 高速流量' } },
      { title: { vi: 'Data 6GB', en: 'Data 6GB', zh: '6GB 流量包' }, detail: { vi: '6 GB/ngày + TV360', en: '6 GB/day + TV360', zh: '每日 6 GB + TV360' } },
      { title: { vi: 'Data 10GB + gọi', en: 'Data 10GB + Calls', zh: '10GB + 通话包' }, detail: { vi: '10 GB/ngày + 200 phút gọi ngoại mạng', en: '10 GB/day + 200 off-net mins', zh: '每日 10 GB + 200 分钟网外通话' } },
    ],
    decoys: [
      { vi: 'Data 4GB', en: 'Data 4GB', zh: '4GB 流量包' },
      { vi: 'Data 8GB + gọi 100 phút', en: 'Data 8GB + 100 mins', zh: '8GB + 100 分钟通话' },
    ],
    anchor: {
      title: { vi: 'Max 20GB + giải trí', en: 'Max 20GB + Entertainment', zh: 'Max 20GB 尊享包' },
      detail: { vi: '20 GB/ngày, gọi không giới hạn, gói giải trí', en: '20 GB/day, unlimited calls & streaming bundle', zh: '每日 20 GB，无限通话与影音会员' },
    },
    rival: {
      title: { vi: 'Nhà mạng lớn', en: 'Major Carrier', zh: '头部运营商' },
      detail: { vi: 'Gói 6 GB/ngày giá 160.000đ, phủ sóng rộng', en: '6 GB/day plan at 160,000 VND, wide coverage', zh: '6 GB/天套餐 160,000 盾，信号广覆盖' },
    },
  },
  gym: {
    title: { vi: 'Phòng tập gym (thẻ hội viên)', en: 'Fitness Gym (Memberships)', zh: '健身房（月卡会员）' },
    unit: { vi: 'hội viên', en: 'members', zh: '名会员' },
    story: {
      vi: 'FitHub có 6 câu lạc bộ, bán thẻ tháng 3 hạng. Giá tròn 500k/800k/1,5 triệu, quanh năm treo băng rôn giảm 25%. Khách mới đến vì khuyến mãi nhưng hết đợt thì không gia hạn, còn hạng Premium bị chê đắt.',
      en: 'FitHub operates 6 clubs with 3 monthly tiers at round 500k/800k/1.5M VND and year-round 25% off banners. Promo joiners churn quickly and Premium feels overpriced.',
      zh: 'FitHub 拥有 6 家门店，三档月卡定价 500k/800k/150 万并常年挂 75 折横幅。促销新客留存差，Premium 档被嫌太贵。',
    },
    insight: {
      vi: 'Thẻ gym tháng 2026 phổ biến 400.000–1.500.000đ tùy tiện ích; lớp nhóm và PT là phần khách sẵn sàng trả thêm.',
      en: 'Typical 2026 gym passes run 400k–1.5M VND; group classes and PT drive willingness to pay.',
      zh: '2026 健身月卡主流 400k–150 万盾；团课与私教是主要溢价点。',
    },
    tiers: [
      { title: { vi: 'Basic', en: 'Basic', zh: 'Basic 基础卡' }, detail: { vi: 'Khu máy tập, giờ thấp điểm và cao điểm', en: 'Gym floor access, all hours', zh: '全时段器械区' } },
      { title: { vi: 'Standard', en: 'Standard', zh: 'Standard 标准卡' }, detail: { vi: '+ lớp nhóm yoga, GX không giới hạn', en: '+ Unlimited yoga & GX classes', zh: '+ 无限次瑜伽与团课' } },
      { title: { vi: 'Premium', en: 'Premium', zh: 'Premium 尊享卡' }, detail: { vi: '+ 4 buổi PT, xông hơi, khăn và nước', en: '+ 4 PT sessions, sauna, towel & water', zh: '+ 4 节私教、桑拿、毛巾与饮水' } },
    ],
    decoys: [
      { vi: 'Basic+ (thêm 2 lớp/tháng)', en: 'Basic+ (2 classes/mo)', zh: 'Basic+（含 2 节团课/月）' },
      { vi: 'Standard+ (thêm 2 buổi PT)', en: 'Standard+ (2 PT sessions)', zh: 'Standard+（含 2 节私教）' },
    ],
    anchor: {
      title: { vi: 'Signature 1 kèm 1', en: 'Signature 1-on-1', zh: 'Signature 一对一' },
      detail: { vi: '12 buổi PT, thực đơn dinh dưỡng, đo InBody hằng tuần', en: '12 PT sessions, nutrition plan, weekly InBody', zh: '12 节私教、营养食谱、每周体测' },
    },
    rival: {
      title: { vi: 'GymX', en: 'GymX', zh: 'GymX' },
      detail: { vi: 'Chuỗi gym lớn, thẻ tháng tiêu chuẩn 690.000đ', en: 'Major gym chain, standard pass 690,000 VND', zh: '大型连锁健身，标准卡 690,000 盾' },
    },
  },
};

export const PRICING_SEGMENT_TEXT: Record<string, { title: LocalizedText; profile: LocalizedText }> = {
  'coffee:student': { title: { vi: 'Sinh viên', en: 'Students', zh: '学生客群' }, profile: { vi: 'Mua gần trường, so giá từng nghìn, hay dùng mã giảm giá', en: 'Buy near campus, compare every 1k, love vouchers', zh: '校旁购买，精打细算，爱用优惠券' } },
  'coffee:office': { title: { vi: 'Dân văn phòng', en: 'Office Workers', zh: '白领客群' }, profile: { vi: 'Mua buổi sáng và đầu giờ chiều, cần nhanh và ổn định', en: 'Morning & afternoon runs, value speed and consistency', zh: '早午高频刚需，注重出杯速度与稳定' } },
  'coffee:premium': { title: { vi: 'Khách trải nghiệm', en: 'Experience Seekers', zh: '体验型客群' }, profile: { vi: 'Ngồi lại làm việc, gặp khách, sẵn sàng trả cho ly ngon', en: 'Work-in-cafe & meetings, pay up for quality', zh: '到店办公会客，愿为高品质买单' } },
  'edtech:student': { title: { vi: 'Học sinh, sinh viên', en: 'Students', zh: '学生群体' }, profile: { vi: 'Học để qua môn, phụ huynh hoặc tự trả, rất nhạy giá', en: 'Exam prep on tight budgets, very price-sensitive', zh: '应对考试，预算有限，价格极敏感' } },
  'edtech:worker': { title: { vi: 'Người đi làm', en: 'Professionals', zh: '职场人士' }, profile: { vi: 'Cần giao tiếp cho công việc, học lúc rảnh trên điện thoại', en: 'Career communication, mobile micro-learning', zh: '职场口语需求，碎片化移动端学习' } },
  'edtech:ielts': { title: { vi: 'Luyện thi IELTS', en: 'IELTS Candidates', zh: '雅思备考党' }, profile: { vi: 'Có hạn thi, cần chấm bài chi tiết, so với giá trung tâm', en: 'Fixed test dates, need detailed grading vs. prep centers', zh: '有明确考期，刚需精批并对标线下班' } },
  'telco:saver': { title: { vi: 'Người dùng tiết kiệm', en: 'Budget Users', zh: '省钱型用户' }, profile: { vi: 'Lướt mạng xã hội, nhắn tin; chọn gói rẻ nhất đủ dùng', en: 'Social & messaging; pick cheapest adequate plan', zh: '轻度社交聊天，选够用的最低档' } },
  'telco:video': { title: { vi: 'Xem video, chơi game', en: 'Video & Gamers', zh: '影音游戏党' }, profile: { vi: 'Dùng TikTok, YouTube, game di động nhiều giờ mỗi ngày', en: 'Heavy daily TikTok, YouTube, and mobile gaming', zh: '每日重度刷短视频与手游' } },
  'telco:pro': { title: { vi: 'Làm việc di động', en: 'Mobile Pros', zh: '移动办公族' }, profile: { vi: 'Phát wifi cho laptop, họp online, cần gọi nhiều', en: 'Hotspot, online meetings, heavy voice calls', zh: '热点办公、线上会议、高频通话' } },
  'gym:student': { title: { vi: 'Sinh viên, người mới tập', en: 'Students & Beginners', zh: '学生与新手' }, profile: { vi: 'Tập máy là chính, so giá với phòng tập bình dân', en: 'Mostly gym floor, compare against budget gyms', zh: '主练器械，对标平价健身房' } },
  'gym:office': { title: { vi: 'Dân văn phòng', en: 'Office Workers', zh: '白领人群' }, profile: { vi: 'Thích lớp nhóm sau giờ làm, quan tâm tiện nghi', en: 'After-work group classes, value amenities', zh: '偏好下班团课与舒适环境' } },
  'gym:premium': { title: { vi: 'Khách cao cấp', en: 'Premium Members', zh: '高端会员' }, profile: { vi: 'Cần PT và dịch vụ riêng, ít để ý giá', en: 'Want PT and private service, low price sensitivity', zh: '刚需私教与私密服务，价格不敏感' } },
};

export const PRICING_EVENT_TEXT: Record<string, { title: LocalizedText; desc: LocalizedText; lesson: LocalizedText }> = {
  normal: {
    title: { vi: 'Tháng bình thường', en: 'Normal Month', zh: '常规月份' },
    desc: { vi: 'Không có biến động lớn.', en: 'No major market shocks.', zh: '无重大市场波动。' },
    lesson: { vi: 'Tháng tốt để chỉnh cơ cấu giá: khách ít bị phân tâm bởi khuyến mãi.', en: 'Ideal month to restructure pricing while demand is calm.', zh: '适合重整价格带，客户注意力未被大促分散。' },
  },
  peak: {
    title: { vi: 'Mùa cao điểm', en: 'Peak Season', zh: '销售旺季' },
    desc: { vi: 'Tết, mùa thi hoặc mùa hè: nhu cầu cả ngành tăng 25%, khách bớt nhạy giá 10%.', en: 'Peak demand: volume +25%, price sensitivity −10%.', zh: '旺季需求 +25%，价格敏感度 −10%。' },
    lesson: { vi: 'Cầu cao là lúc nên giữ giá, không phải lúc giảm giá: khách đằng nào cũng mua.', en: 'Strong demand calls for holding price, not discounting.', zh: '需求旺盛时应守住价格而非盲目降价。' },
  },
  megasale: {
    title: { vi: 'Mega sale 12.12', en: '12.12 Mega Sale', zh: '12.12 超级大促' },
    desc: { vi: 'Mùa săn sale: khách nhạy giá hơn 20%, đối thủ giảm 15% trong tháng, nhu cầu tăng 10%.', en: 'Deal season: sensitivity +20%, rival 15% off, demand +10%.', zh: '大促季：敏感度 +20%，竞品让利 15%，需求 +10%。' },
    lesson: { vi: 'Khuyến mãi theo đợt ngắn, có lý do rõ ràng ít làm hỏng giá tham chiếu hơn giảm giá triền miên.', en: 'Short, justified promos hurt reference prices less than nonstop discounts.', zh: '限时有理由的促销比常年打折更能保护心理参考价。' },
  },
  cost: {
    title: { vi: 'Chi phí đầu vào tăng 12%', en: 'Input Costs Rise 12%', zh: '投入成本上涨 12%' },
    desc: { vi: 'Nguyên liệu, nhân công hoặc chi phí hạ tầng tăng 12% và giữ nguyên tới cuối chiến dịch.', en: 'Materials/labor/infra rise +12% through campaign end.', zh: '原料/人力成本上涨 12% 并持续至战役结束。' },
    lesson: { vi: 'Tăng giá vượt giá tham chiếu bị khách cảm nhận như một khoản mất (λ > 1): tăng từng bước nhỏ, tăng ở gói ít nhạy giá trước.', en: 'Crossing reference price feels like a loss (λ > 1): step up gradually, starting with less sensitive tiers.', zh: '涨破参考价会触发损失厌恶 (λ > 1)：宜小步上调，优先调整低敏感档。' },
  },
  rivalcut: {
    title: { vi: 'Đối thủ giảm giá 10%', en: 'Rival Cuts Price 10%', zh: '竞品降价 10%' },
    desc: { vi: 'Đối thủ hạ giá niêm yết 10% để giành khách và giữ mức đó.', en: 'The competitor permanently cuts list price by 10%.', zh: '竞品永久下调标价 10% 抢客。' },
    lesson: { vi: 'Đáp trả bằng giảm giá dễ dẫn tới chiến tranh giá. Cân nhắc giữ giá và làm rõ giá trị, hoặc chỉ đáp trả ở gói phổ thông.', en: 'Blind matching sparks price wars. Defend value or respond selectively on entry tiers.', zh: '盲目跟降易引发价格战，可强化价值或仅在入门档应对。' },
  },
  vat: {
    title: { vi: 'Thuế GTGT trở lại 10%', en: 'VAT Reverts to 10%', zh: '增值税恢复至 10%' },
    desc: { vi: 'Giả định chính sách giảm thuế GTGT xuống 8% hết hiệu lực: giá đã gồm thuế không đổi thì doanh thu thuần giảm khoảng 1,8%.', en: 'VAT cut expires (8% → 10%): holding gross prices cuts net sales ~1.8%.', zh: '增值税优惠到期（8% → 10%）：含税价不变则净营收降约 1.8%。' },
    lesson: { vi: 'Thuế tăng nhưng khách nhìn giá cuối cùng: chuyển hết thuế vào giá là tăng giá trong mắt khách.', en: 'Buyers only see the final price: full pass-through feels like a price hike.', zh: '顾客只看含税到手价，全额转嫁会被视为涨价。' },
  },
  slump: {
    title: { vi: 'Sức mua yếu', en: 'Weak Purchasing Power', zh: '消费需求疲软' },
    desc: { vi: 'Thu nhập chững lại: nhu cầu giảm 15%, khách nhạy giá hơn 10%.', en: 'Demand −15%, price sensitivity +10%.', zh: '需求 −15%，价格敏感度 +10%。' },
    lesson: { vi: 'Khi sức mua yếu, gói phổ thông và giá lẻ đúng chỗ giữ khách tốt hơn giảm giá đồng loạt.', en: 'Entry tiers and sharp charm endings beat across-the-board cuts in downturns.', zh: '低迷期靠入门档与尾数定价留客，优于全场降价。' },
  },
};

export const PRICING_EFFECT_TEXT: Record<string, LocalizedText> = {
  charm: { vi: 'Giá lẻ (chữ số bên trái)', en: 'Charm pricing (left-digit)', zh: '尾数定价（左位数效应）' },
  decoy: { vi: 'Chim mồi', en: 'Decoy effect', zh: '诱饵效应' },
  compromise: { vi: 'Thỏa hiệp (chọn giữa)', en: 'Compromise effect (middle)', zh: '折衷效应（居中偏好）' },
  anchor: { vi: 'Mỏ neo giá cao', en: 'High-price anchor', zh: '高价锚点效应' },
  reference: { vi: 'Giá tham chiếu & ngại mất', en: 'Reference price & loss aversion', zh: '参考价与损失厌恶' },
};

export const PRICING_SOURCE_NOTES: LocalizedText[] = [
  { vi: 'Hiệu ứng chim mồi (asymmetric dominance): thêm phương án bị lấn át làm tăng tỷ lệ chọn phương án mục tiêu.', en: 'Asymmetric dominance: adding a dominated option boosts target choice share.', zh: '非对称占优效应：加入被压制选项提升目标档选择率。' },
  { vi: 'Hiệu ứng thỏa hiệp: khách ngại hai cực, chọn phương án ở giữa nhiều hơn.', en: 'Compromise effect: buyers avoid extremes and favor the middle option.', zh: '折衷效应：消费者回避极端并偏向中间档位。' },
  { vi: 'Hiệu ứng chữ số bên trái: 2,99 được cảm nhận rẻ hơn 3,00 nhiều hơn mức chênh thật, chỉ khi chữ số đầu thay đổi.', en: 'Left-digit effect: 2.99 feels far cheaper than 3.00 when the leading digit drops.', zh: '左位数效应：仅当首位数字变化时，尾数 9 显著拉低价格感知。' },
  { vi: 'Lý thuyết triển vọng và ngại mất mát: mất được cảm nhận mạnh khoảng gấp đôi được (λ ≈ 2).', en: 'Prospect theory & loss aversion: losses loom ~2× larger than gains (λ ≈ 2).', zh: '前景理论与损失厌恶：损失痛感约为等量收益快感的 2 倍 (λ ≈ 2)。' },
  { vi: 'Tổng quan thực nghiệm về giá tham chiếu: khách so giá với giá đã trả trước đó; khuyến mãi thường xuyên kéo giá tham chiếu xuống.', en: 'Empirical review of reference pricing: frequent promos pull reference prices down.', zh: '参考价实证综述：高频促销会不断拉低消费者心理参考价。' },
  { vi: 'Bốn câu hỏi rẻ quá / rẻ / đắt / đắt quá và các giao điểm PMC, OPP, IPP, PME.', en: 'Four sensitivity questions yielding PMC, OPP, IPP, and PME intersections.', zh: '四题价格敏感度测试，计算 PMC/OPP/IPP/PME 交点。' },
  { vi: 'Nghị định 239/2026 (hiệu lực 26/6/2026) bãi bỏ mức giảm giá tối đa và giới hạn tổng thời gian khuyến mại giảm giá của Nghị định 81/2018. Giảm giá sâu, kéo dài giờ là quyết định kinh doanh, không còn bị luật chặn.', en: 'Decree 239/2026 removes legacy discount caps and promo duration limits: deep discounting is now a business choice.', zh: '239/2026 号法令取消了折扣上限与时长限制，深折与长促成为纯粹商业决策。' },
  { vi: 'Căn cứ cho mức thuế 8% trong lab và biến cố giả định thuế trở lại 10%.', en: 'Basis for the 8% VAT baseline and 10% reversion scenario.', zh: '实验室 8% 增值税基线及恢复 10% 事件的参考依据。' },
  { vi: 'Mốc giá ngành viễn thông: SD100 100.000đ (2 GB/ngày), 5G160 160.000đ (6 GB/ngày), 5G280B 280.000đ (10 GB/ngày), 5G480B 480.000đ.', en: 'Telco 5G reference tiers: 100k (2 GB/d), 160k (6 GB/d), 280k (10 GB/d), 480k VND.', zh: '电信 5G 参考价带：100k/160k/280k/480k 盾。' },
  { vi: 'Bối cảnh cạnh tranh của ngành chuỗi cà phê trong lab.', en: 'Competitive context for the coffee chain scenario.', zh: '连锁咖啡模拟场景的竞争背景。' },
];

export const prIndTitle = (id: string, fb: string): string => (PRICING_INDUSTRY_TEXT[id] ? tx(PRICING_INDUSTRY_TEXT[id].title) : fb);
export const prIndUnit = (id: string, fb: string): string => (PRICING_INDUSTRY_TEXT[id] ? tx(PRICING_INDUSTRY_TEXT[id].unit) : fb);
export const prIndStory = (id: string, fb: string): string => (PRICING_INDUSTRY_TEXT[id] ? tx(PRICING_INDUSTRY_TEXT[id].story) : fb);
export const prIndInsight = (id: string, fb: string): string => (PRICING_INDUSTRY_TEXT[id] ? tx(PRICING_INDUSTRY_TEXT[id].insight) : fb);
export const prTierTitle = (indId: string, idx: number, fb: string): string =>
  PRICING_INDUSTRY_TEXT[indId]?.tiers[idx] ? tx(PRICING_INDUSTRY_TEXT[indId].tiers[idx].title) : fb;
export const prTierDetail = (indId: string, idx: number, fb: string): string =>
  PRICING_INDUSTRY_TEXT[indId]?.tiers[idx] ? tx(PRICING_INDUSTRY_TEXT[indId].tiers[idx].detail) : fb;
export const prDecoyTitle = (indId: string, target: 1 | 2, fb: string): string =>
  PRICING_INDUSTRY_TEXT[indId]?.decoys[target - 1] ? tx(PRICING_INDUSTRY_TEXT[indId].decoys[target - 1]) : fb;
export const prAnchorTitle = (indId: string, fb: string): string =>
  PRICING_INDUSTRY_TEXT[indId] ? tx(PRICING_INDUSTRY_TEXT[indId].anchor.title) : fb;
export const prAnchorDetail = (indId: string, fb: string): string =>
  PRICING_INDUSTRY_TEXT[indId] ? tx(PRICING_INDUSTRY_TEXT[indId].anchor.detail) : fb;
export const prRivalTitle = (indId: string, fb: string): string =>
  PRICING_INDUSTRY_TEXT[indId] ? tx(PRICING_INDUSTRY_TEXT[indId].rival.title) : fb;
export const prSegTitle = (indId: string, segId: string, fb: string): string =>
  PRICING_SEGMENT_TEXT[`${indId}:${segId}`] ? tx(PRICING_SEGMENT_TEXT[`${indId}:${segId}`].title) : fb;
export const prEventTitle = (id: string, fb: string): string => (PRICING_EVENT_TEXT[id] ? tx(PRICING_EVENT_TEXT[id].title) : fb);
export const prEventDesc = (id: string, fb: string): string => (PRICING_EVENT_TEXT[id] ? tx(PRICING_EVENT_TEXT[id].desc) : fb);
export const prEventLesson = (id: string, fb: string): string => (PRICING_EVENT_TEXT[id] ? tx(PRICING_EVENT_TEXT[id].lesson) : fb);
export const prEffectTitle = (id: string, fb: string): string => (PRICING_EFFECT_TEXT[id] ? tx(PRICING_EFFECT_TEXT[id]) : fb);
export const prMonthLabel = (idx: number, fb: string): string =>
  tx({ vi: fb, en: `Month ${idx + 1}`, zh: `第 ${idx + 1} 月` });
export const prOptionLabel = (
  indId: string,
  o: { kind: string; tier?: number; titleVi: string },
  decoyTarget: 1 | 2,
): string => {
  if (o.kind === 'decoy') return `${prDecoyTitle(indId, decoyTarget, o.titleVi)} ${tx({ vi: '(chim mồi)', en: '(decoy)', zh: '（诱饵）' })}`;
  if (o.kind === 'anchor') return `${prAnchorTitle(indId, o.titleVi)} ${tx({ vi: '(mỏ neo)', en: '(anchor)', zh: '（锚点）' })}`;
  return o.tier !== undefined ? prTierTitle(indId, o.tier, o.titleVi) : o.titleVi;
};
export const prWarningText = (
  indId: string,
  w: { id: string; textVi: string },
  decoyTarget: 1 | 2,
  tierTitles: string[],
  promoPct: number,
): string => {
  switch (w.id) {
    case 'order':
      return tx({
        vi: w.textVi,
        en: 'Tier prices do not rise with quality: higher tiers look cheaper than lower ones.',
        zh: '各档位价格未随品质递增，价格梯队逻辑错乱。',
      });
    case 'decoy-cheap': {
      const d = prDecoyTitle(indId, decoyTarget, 'Decoy');
      const t = prTierTitle(indId, decoyTarget, tierTitles[decoyTarget] ?? '');
      return tx({
        vi: w.textVi,
        en: `“${d}” is cheaper than ${t}, so it is not dominated: it cannibalizes ${t} instead of acting as a decoy.`,
        zh: `「${d}」比 ${t} 更便宜，不构成被压制关系，反而会蚕食 ${t} 销量。`,
      });
    }
    case 'decoy-popular':
      return tx({
        vi: w.textVi,
        en: 'Decoy share exceeds 12%: an effective decoy should rarely be bought—price it at or above the target.',
        zh: '诱饵档占比超过 12%：好诱饵几乎无人购买，请定价贴近或高于目标档。',
      });
    case 'charm-premium': {
      const t = prTierTitle(indId, 2, tierTitles[2] ?? '');
      return tx({
        vi: w.textVi,
        en: `${t} uses charm pricing: for premium buyers, 9-endings signal discounts and erode perceived quality.`,
        zh: `${t} 使用了尾数定价：对高端客群而言，9 尾数暗示打折，会削弱品质感。`,
      });
    }
    case 'promo':
      return tx({
        vi: w.textVi,
        en: `Frequent ${promoPct}% discounts pull reference prices down: ending promos will feel like a price hike.`,
        zh: `持续 ${promoPct}% 折扣会拉低心理参考价，停促时会被视为涨价。`,
      });
    case 'anchor-sells':
      return tx({
        vi: w.textVi,
        en: 'Anchor item sells quite well: its price may be too low, or it is acting as a regular tier.',
        zh: '锚点单品销量偏高：可能定价过低，或已成为常规销售档位。',
      });
    case 'loss':
      return tx({
        vi: w.textVi,
        en: 'Monthly profit is negative: net sales do not cover fixed costs.',
        zh: '月度利润为负：税后净营收不足以覆盖固定成本。',
      });
    default:
      return w.textVi;
  }
};
export const prReactionText = (
  indId: string,
  rivalFb: string,
  midTierFb: string,
  r: { kind: 'cut' | 'restore'; textVi: string },
): string => {
  const rv = prRivalTitle(indId, rivalFb);
  const mid = prTierTitle(indId, 1, midTierFb);
  return r.kind === 'cut'
    ? tx({
        vi: r.textVi,
        en: `${rv} cut price 7% in response to your cheaper ${mid}.`,
        zh: `${rv} 因你的「${mid}」更便宜而降价 7% 反击。`,
      })
    : tx({
        vi: r.textVi,
        en: `${rv} saw no price attack and nudged prices back up 4%.`,
        zh: `${rv} 见你未发起价格战，遂回调涨价 4%。`,
      });
};
