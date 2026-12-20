
import { tx } from '../i18n/i18nService';

export type SimLabSlug =
  | 'ngan-sach-da-kenh'
  | 'dau-thau-tim-kiem-seo'
  | 'san-tmdt-livestream'
  | 'crm-giu-chan-ab-test'
  | 'chien-luoc-stp-4p'
  | 'dinh-gia-tam-ly';

export type SimTrack = 'digital' | 'strategy';
export type SimGrade = 'S' | 'A' | 'B' | 'C';

export interface SimLabMeta {
  slug: SimLabSlug;
  track: SimTrack;
  badgeVi: string;
  badgeEn: string;
  badgeZh: string;
  titleVi: string;
  titleEn: string;
  titleZh: string;
  shortDescVi: string;
  shortDescEn: string;
  shortDescZh: string;
  frameworks: string[];
  difficultyVi: string;
  difficultyEn: string;
  difficultyZh: string;
  roundsLabelVi: string;
  roundsLabelEn: string;
  roundsLabelZh: string;
}

export const SIM_LAB_CATALOG: SimLabMeta[] = [
  {
    slug: 'ngan-sach-da-kenh',
    track: 'digital',
    badgeVi: 'Digital Lab #1',
    badgeEn: 'Digital Lab #1',
    badgeZh: '数字实验 #1',
    titleVi: 'Ngân sách Đa kênh (MMM), Attribution & Chiến dịch 6 Tháng',
    titleEn: 'Omnichannel Budget (MMM), Attribution & 6-Month Campaign',
    titleZh: '全渠道预算分配（MMM）、归因分析与 6 个月战役',
    shortDescVi:
      'Phân bổ ngân sách 6 kênh theo lợi nhuận biên: đường cong Hill chữ S, adstock, doanh thu nền và tăng thêm, Shapley so với last-click, phí sàn 2026, và chiến dịch tháng 8 đến Tết được chấm điểm so với kế hoạch tối ưu.',
    shortDescEn:
      'Allocate a 6-channel budget by marginal profit: S-shaped Hill curves, adstock, baseline vs incremental sales, Shapley vs last-click, 2026 marketplace fees, and an Aug-to-Tet campaign graded against an optimal plan.',
    shortDescZh:
      '按边际利润分配 6 大渠道预算：Hill S 型曲线、Adstock 广告衰减、基线与增量销售、Shapley 与末次点击对比、2026 平台费率及 8 月至春节 6 个月战役评分。',
    frameworks: ['Hill & Adstock', 'mPOAS cân bằng biên', 'Shapley vs Last-click', 'Pacing & Pulsing'],
    difficultyVi: 'Trung bình – Nâng cao',
    difficultyEn: 'Intermediate – Advanced',
    difficultyZh: '中级 – 高级',
    roundsLabelVi: '6 Tháng (CMO Mode)',
    roundsLabelEn: '6 Months (CMO Mode)',
    roundsLabelZh: '6 个月（CMO 模式）',
  },
  {
    slug: 'dau-thau-tim-kiem-seo',
    track: 'digital',
    badgeVi: 'Digital Lab #2',
    badgeEn: 'Digital Lab #2',
    badgeZh: '数字实验 #2',
    titleVi: 'Đấu thầu Từ khóa Google Ads, SEO & GEO trong kỷ nguyên AI Overviews',
    titleEn: 'Google Ads Keyword Auction, SEO & GEO in the AI Overviews Era',
    titleZh: 'AI Overviews 时代的 Google Ads 竞价、SEO 与 GEO',
    shortDescVi:
      'Đấu giá Ad Rank với 4 đối thủ trên 8 từ khóa theo 4 ngành: Quality Score 3 thành phần, CPC thực, giá thầu theo lợi nhuận biên, Target ROAS, phần click quảng cáo ăn vào traffic tự nhiên, SEO tích lũy đường cong chữ J, AI Overviews và GEO, chiến dịch 4 quý có đối thủ phản ứng.',
    shortDescEn:
      'Ad Rank auctions against 4 rivals on 8 keywords across 4 industries: 3-part Quality Score, actual CPC, marginal-profit bidding, Target ROAS, paid-vs-organic cannibalisation, compounding SEO J-curve, AI Overviews and GEO, and a 4-quarter campaign with reacting rivals.',
    shortDescZh:
      '在 4 个行业 8 个关键词上与 4 家竞品展开 Ad Rank 竞价：质量得分三大要素、实际 CPC、边际利润出价、目标 ROAS、付费与自然流量蚕食、SEO J 型曲线复利及 4 季度动态博弈。',
    frameworks: ['Ad Rank & GSP', 'Quality Score', 'CPC biên', 'Incrementality', 'Topic Cluster', 'GEO & AI Overviews'],
    difficultyVi: 'Trung bình – Nâng cao',
    difficultyEn: 'Intermediate – Advanced',
    difficultyZh: '中级 – 高级',
    roundsLabelVi: '4 Quý + 6 tháng đuôi SEO',
    roundsLabelEn: '4 Quarters + 6-month SEO tail',
    roundsLabelZh: '4 个季度 + 6 个月 SEO 长尾',
  },
  {
    slug: 'san-tmdt-livestream',
    track: 'digital',
    badgeVi: 'Digital Lab #3',
    badgeEn: 'Digital Lab #3',
    badgeZh: '数字实验 #3',
    titleVi: 'Sàn TMĐT Mega Sale & Livestream P&L',
    titleEn: 'Marketplace Mega Sale & Livestream P&L',
    titleZh: '电商大促（Mega Sale）与直播带货 P&L',
    shortDescVi:
      'Chạy đợt sale trên Shopee Mall hoặc TikTok Shop cho 4 ngành hàng với phí sàn 2026: chồng Flash Sale và voucher, giá so với đối thủ, quảng cáo nội sàn, hoa hồng KOC, livestream in-house hay KOL, hoàn hủy, nhập hàng theo bài toán newsvendor, và mùa sale 9.9 → 12.12 có biến cố.',
    shortDescEn:
      'Run Mega Sales on Shopee Mall or TikTok Shop for 4 categories with 2026 fees: stacked Flash Sale and vouchers, price vs rivals, in-platform ads, KOC commission, in-house vs KOL livestream, returns, newsvendor stocking, and a 9.9 → 12.12 season with shocks.',
    shortDescZh:
      '模拟 Shopee Mall 与 TikTok Shop 四大品类的 2026 大促运营：秒杀与优惠券叠加、站内广告、KOC 佣金、自播与达播选择、退货损耗、报童模型备货及 9.9 → 12.12 突发事件赛季。',
    frameworks: ['Waterfall P&L', 'Take rate', 'Giá hòa vốn', 'Incrementality', 'Newsvendor', 'Live & Affiliate'],
    difficultyVi: 'Trung bình – Nâng cao',
    difficultyEn: 'Intermediate – Advanced',
    difficultyZh: '中级 – 高级',
    roundsLabelVi: '4 Đợt Mega Sale (9.9 → 12.12)',
    roundsLabelEn: '4 Mega Sale Waves (9.9 → 12.12)',
    roundsLabelZh: '4 场大促节点（9.9 → 12.12）',
  },
  {
    slug: 'crm-giu-chan-ab-test',
    track: 'digital',
    badgeVi: 'Digital Lab #4',
    badgeEn: 'Digital Lab #4',
    badgeZh: '数字实验 #4',
    titleVi: 'CRM Giữ chân RFM, CLV & A/B Test',
    titleEn: 'CRM Retention, RFM, CLV & A/B Testing',
    titleZh: 'CRM 留存、RFM、CLV 与 A/B 测试',
    shortDescVi:
      'Đặt kịch bản Zalo ZNS, SMS, email, app push cho 5 nhóm RFM ở 4 ngành với giá tin 2026: uplift và voucher trợ giá, tần suất và tỷ lệ chặn, holdout đo phần tăng thêm thật, CLV 12 tháng, A/B test có cỡ mẫu, bẫy peeking và SRM, chiến dịch 6 tháng có biến cố.',
    shortDescEn:
      'Plan Zalo ZNS, SMS, email and app push flows for 5 RFM segments across 4 industries at 2026 message prices: uplift vs voucher subsidy, frequency and opt-outs, holdout measurement, 12-month CLV, A/B tests with sample size, peeking and SRM traps, and a 6-month campaign with shocks.',
    shortDescZh:
      '按 2026 消息单价为 4 个行业 5 类 RFM 客群设计 Zalo ZNS、短信、邮件与 App 推送策略：Uplift 增益与补贴券、频次与退订、Holdout 对照、12 个月 CLV、A/B 测试样本量及 Peeking/SRM 陷阱。',
    frameworks: ['RFM & Uplift', 'CLV & Markov', 'Holdout', 'Sample size & Power', 'Peeking & Sequential', 'SRM'],
    difficultyVi: 'Trung bình – Nâng cao',
    difficultyEn: 'Intermediate – Advanced',
    difficultyZh: '中级 – 高级',
    roundsLabelVi: '6 Tháng + 2 A/B Test',
    roundsLabelEn: '6 Months + 2 A/B Tests',
    roundsLabelZh: '6 个月 + 2 场 A/B 测试',
  },
  {
    slug: 'chien-luoc-stp-4p',
    track: 'strategy',
    badgeVi: 'Strategy Lab #5',
    badgeEn: 'Strategy Lab #5',
    badgeZh: '战略实验 #5',
    titleVi: 'Chiến lược STP, Bản đồ Nhận thức & Phối thức 4P',
    titleEn: 'STP Strategy, Perceptual Map & 4P Marketing Mix',
    titleZh: 'STP 战略、感知图与 4P 营销组合',
    shortDescVi:
      'Tái định vị một thương hiệu đang mắc kẹt ở giữa trong 4 ngành (trà đóng chai, kem chống nắng, xe máy điện, tai nghe): ma trận hấp dẫn phân khúc, bản đồ nhận thức có điểm lý tưởng, POP/POD và tuyên bố định vị, mô hình lựa chọn logit với nhận biết × độ phủ, giá theo giá trị, biên kênh 2026, chỉ số nhất quán 4P, chiến dịch 4 quý có đối thủ phản ứng.',
    shortDescEn:
      'Reposition a stuck-in-the-middle brand across 4 industries (bottled tea, sunscreen, e-scooters, earbuds): segment attractiveness matrix, perceptual map with ideal points, POP/POD and positioning statement, logit choice with awareness × distribution, value-based pricing, 2026 channel margins, a 4P consistency score, and a 4-quarter campaign with reacting rivals.',
    shortDescZh:
      '在瓶装茶、防晒霜、电动摩托、耳机 4 大行业重塑卡在中间的品牌定位：细分吸引力矩阵、含理想点的感知图、POP/POD 定位宣言、Logit 选择模型、价值定价与 4P 一致性评分。',
    frameworks: ['Segment Attractiveness', 'Perceptual Map & Ideal Point', 'POP/POD', 'Logit Choice', 'Mental & Physical Availability', '4P Consistency'],
    difficultyVi: 'Chiến lược Thương hiệu',
    difficultyEn: 'Brand Strategy',
    difficultyZh: '品牌战略',
    roundsLabelVi: '4 Quý tái định vị',
    roundsLabelEn: '4 Repositioning Quarters',
    roundsLabelZh: '4 个重塑定位季度',
  },
  {
    slug: 'dinh-gia-tam-ly',
    track: 'strategy',
    badgeVi: 'Strategy Lab #6',
    badgeEn: 'Strategy Lab #6',
    badgeZh: '战略实验 #6',
    titleVi: 'Định giá Tâm lý: Giá lẻ, Chim mồi, Mỏ neo & Giá tham chiếu',
    titleEn: 'Psychological Pricing: Charm Prices, Decoys, Anchors & Reference Prices',
    titleZh: '心理定价：尾数定价、诱饵效应、锚定与参考价格',
    shortDescVi:
      'Tái cấu trúc bảng giá 3 gói đang đặt theo kiểu giá vốn × hệ số và khuyến mãi quanh năm trong 4 ngành (chuỗi cà phê, app học tiếng Anh, data 5G, phòng gym): mô hình lựa chọn logit có giá tham chiếu và ngại mất (λ), giá lẻ chữ số bên trái, chim mồi, hiệu ứng thỏa hiệp, mỏ neo giá cao, khảo sát Van Westendorp, đường cầu và hòa vốn khi giảm giá, chiến dịch 6 tháng với chi phí tăng, thuế GTGT và đối thủ ăn miếng trả miếng.',
    shortDescEn:
      'Restructure a cost-plus, always-on-sale 3-tier price list across 4 industries (coffee chain, English-learning app, 5G data plans, gym): a logit choice model with reference prices and loss aversion (λ), left-digit charm prices, decoys, the compromise effect, high-price anchors, a Van Westendorp survey, demand curves and break-even volume for price cuts, and a 6-month campaign with cost inflation, VAT changes and a tit-for-tat rival.',
    shortDescZh:
      '重构咖啡连锁、英语 App、5G 流量与健身房 4 大行业的三档价格表：参考价格与损失厌恶（λ）、左位数尾数效应、诱饵与折中效应、高价锚定、Van Westendorp 调研与降价盈亏平衡分析。',
    frameworks: ['Reference Price & Loss Aversion', 'Left-digit Effect', 'Decoy (Asymmetric Dominance)', 'Compromise & Anchoring', 'Van Westendorp PSM', 'Elasticity & Break-even'],
    difficultyVi: 'Định giá & Hành vi',
    difficultyEn: 'Pricing & Behavioral',
    difficultyZh: '定价与行为学',
    roundsLabelVi: '6 Tháng tái cấu trúc giá',
    roundsLabelEn: '6 Repricing Months',
    roundsLabelZh: '6 个月调价周期',
  },
];

export interface SimProgressState {
  bestGrades: Partial<Record<SimLabSlug, SimGrade>>;
  bestScores: Partial<Record<SimLabSlug, number>>;
  completedCampaigns: number;
  dailyProfitWins: Record<string, Record<string, number>>; // dateKey -> { [labSlug]: count }
  dailyChallengeCompletedDate: string;
  badges: string[];
}

const KEY_SIM_PROGRESS = 'm2s_sim_progress_v1';

function getTodayKey(): string {
  try {
    return new Date().toLocaleDateString('en-CA');
  } catch {
    return new Date().toISOString().slice(0, 10);
  }
}

export function getSimProgress(): SimProgressState {
  try {
    const raw = localStorage.getItem(KEY_SIM_PROGRESS);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<SimProgressState>;
      return {
        bestGrades: parsed.bestGrades || {},
        bestScores: parsed.bestScores || {},
        completedCampaigns: parsed.completedCampaigns || 0,
        dailyProfitWins: parsed.dailyProfitWins || {},
        dailyChallengeCompletedDate: parsed.dailyChallengeCompletedDate || '',
        badges: Array.isArray(parsed.badges) ? parsed.badges : [],
      };
    }
  } catch {
    // Ignore storage errors
  }
  return {
    bestGrades: {},
    bestScores: {},
    completedCampaigns: 0,
    dailyProfitWins: {},
    dailyChallengeCompletedDate: '',
    badges: [],
  };
}

function saveSimProgress(state: SimProgressState): void {
  try {
    localStorage.setItem(KEY_SIM_PROGRESS, JSON.stringify(state));
  } catch {
    // Ignore
  }
}

const GRADE_RANK: Record<SimGrade, number> = { C: 1, B: 2, A: 3, S: 4 };

export function getDailyCmoChallenge(): {
  dateKey: string;
  lab: SimLabMeta;
  seed: number;
  completedToday: boolean;
} {
  const dateKey = getTodayKey();
  let hash = 0;
  for (let i = 0; i < dateKey.length; i += 1) {
    hash = (hash * 31 + dateKey.charCodeAt(i)) % 100000;
  }
  const lab = SIM_LAB_CATALOG[hash % SIM_LAB_CATALOG.length];
  const progress = getSimProgress();
  return {
    dateKey,
    lab,
    seed: hash,
    completedToday: progress.dailyChallengeCompletedDate === dateKey,
  };
}

// Từ 12/2026 mô phỏng không còn dùng VNE Points: mọi thao tác miễn phí,
// hạng S/A/B/C và huy hiệu vẫn được ghi lại để làm động lực.
export function enterSimCampaign(_labSlug: SimLabSlug): { ok: boolean; message: string } {
  return { ok: true, message: '' };
}

export function buyMarketResearchIntel(_labSlug: SimLabSlug): { ok: boolean; message: string } {
  return { ok: true, message: '' };
}

export function buyQuantHint(_labSlug: SimLabSlug): { ok: boolean; message: string } {
  return { ok: true, message: '' };
}

export function exportCapstoneAppendix(
  _labSlug: SimLabSlug,
  filename: string,
  markdownContent: string,
): { ok: boolean; message: string } {
  try {
    const blob = new Blob([markdownContent], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  } catch {
    return {
      ok: false,
      message: tx({
        vi: 'Trình duyệt chặn tải file. Hãy thử lại hoặc dùng trình duyệt khác.',
        en: 'Browser blocked the download. Please retry or use another browser.',
        zh: '浏览器阻止了文件下载，请重试或更换浏览器。',
      }),
    };
  }
  return {
    ok: true,
    message: tx({
      vi: `Đã xuất file ${filename}.`,
      en: `Exported ${filename}.`,
      zh: `已导出文件 ${filename}。`,
    }),
  };
}

export function completeSimCampaign(params: {
  labSlug: SimLabSlug;
  grade: SimGrade;
  score: number;
}): {
  rewardVne: number;
  message: string;
  progress: SimProgressState;
} {
  const { labSlug, grade, score } = params;
  const today = getTodayKey();
  const progress = getSimProgress();

  const prevGrade = progress.bestGrades[labSlug];
  const improved = !prevGrade || GRADE_RANK[grade] > GRADE_RANK[prevGrade];
  if (improved) {
    progress.bestGrades[labSlug] = grade;
  }
  if ((progress.bestScores[labSlug] || 0) < score) {
    progress.bestScores[labSlug] = Math.round(score);
  }
  progress.completedCampaigns += 1;

  const dailyChallenge = getDailyCmoChallenge();
  if (dailyChallenge.lab.slug === labSlug && grade === 'S' && progress.dailyChallengeCompletedDate !== today) {
    progress.dailyChallengeCompletedDate = today;
    if (!progress.badges.includes('CMO Daily Champion')) {
      progress.badges.push('CMO Daily Champion');
    }
  }

  if (grade === 'S') {
    const sBadge = `Hạng S: ${labSlug}`;
    if (!progress.badges.includes(sBadge)) {
      progress.badges.push(sBadge);
    }
  }

  saveSimProgress(progress);

  const base = tx({
    vi: `Chiến dịch kết thúc: Hạng ${grade} (${Math.round(score)}/100)`,
    en: `Campaign completed: Grade ${grade} (${Math.round(score)}/100)`,
    zh: `战役结束：评级 ${grade}（${Math.round(score)}/100）`,
  });
  const message = improved && prevGrade
    ? tx({
        vi: `${base}, hạng tốt nhất mới của bạn ở lab này. Mở mục AI Báo cáo để viết báo cáo từ kết quả.`,
        en: `${base} — your new best grade in this lab! Open AI Report to generate a report from your results.`,
        zh: `${base}，刷新本实验室历史最佳成绩！打开下方 AI 报告模块即可生成复盘报告。`,
      })
    : grade === 'C'
      ? tx({
          vi: `${base}. Hãy điều chỉnh chiến lược để đạt hạng B trở lên, hoặc nhờ AI nhận xét chỗ chưa ổn.`,
          en: `${base}. Adjust your strategy to reach Grade B or higher, or ask the AI reviewer what went wrong.`,
          zh: `${base}。请调整策略争取 B 级及以上，或让 AI 点评改进空间。`,
        })
      : tx({
          vi: `${base}. Mở mục AI Báo cáo để viết báo cáo từ kết quả.`,
          en: `${base}. Open AI Report to write a report from your results.`,
          zh: `${base}。打开下方 AI 报告模块即可根据数据生成报告。`,
        });
  return { rewardVne: 0, message, progress };
}

// ---------------------------------------------------------------------------
// Luật chơi chung của Chiến dịch CMO (áp dụng như nhau cho cả 6 lab).
// - Tối ưu tham chiếu: chỉ dùng ở Sandbox; nếu đã dùng rồi mới chạy chiến dịch
//   thì hạng tối đa là B (điểm tối đa 74).
// - Nghiên cứu thị trường: xem miễn phí ở Sandbox; nếu đã mở trước hoặc trong
//   chiến dịch thì chiến dịch chịu chi phí nghiên cứu bằng 6% mức lợi nhuận có thể
//   cải thiện (từ phương án gốc tới kế hoạch tối ưu), trừ vào kết quả khi chấm.
// ---------------------------------------------------------------------------
export const OPTIMIZER_CAP_SCORE = 74;
export const RESEARCH_COST_SHARE = 0.06;

export interface CampaignFlags {
  optimizer: boolean;
  research: boolean;
}

export interface RuledGrade {
  grade: SimGrade;
  score: number;
  rawScore: number;
  capped: boolean;
  researchCostM: number;
  note: string;
}

export function applyCampaignRules(
  gradeFn: (studentM: number, oracleM: number, baseM: number) => { grade: string; score: number },
  studentM: number,
  oracleM: number,
  baseM: number,
  flags: CampaignFlags,
): RuledGrade {
  const researchCostM = flags.research ? Math.max(0, oracleM - baseM) * RESEARCH_COST_SHARE : 0;
  const raw = gradeFn(studentM - researchCostM, oracleM, baseM);
  const capped = flags.optimizer && raw.score > OPTIMIZER_CAP_SCORE;
  const score = capped ? OPTIMIZER_CAP_SCORE : raw.score;
  const grade = (capped ? 'B' : raw.grade) as SimGrade;
  const parts: string[] = [];
  if (researchCostM > 0) {
    parts.push(
      tx({
        vi: `đã trừ chi phí Nghiên cứu thị trường ${formatMillions(researchCostM)}`,
        en: `deducted Market Research cost ${formatMillions(researchCostM)}`,
        zh: `已扣除市场调研费用 ${formatMillions(researchCostM)}`,
      }),
    );
  }
  if (capped) {
    parts.push(
      tx({
        vi: `đã dùng Tối ưu tham chiếu nên hạng tối đa B (điểm gốc ${raw.score}/100)`,
        en: `capped at Grade B because Quant Optimizer was used (raw score ${raw.score}/100)`,
        zh: `因使用过参考优化器，评级上限为 B（原始得分 ${raw.score}/100）`,
      }),
    );
  }
  const note = parts.length
    ? tx({
        vi: `Luật chiến dịch: ${parts.join('; ')}.`,
        en: `Campaign rule: ${parts.join('; ')}.`,
        zh: `战役规则：${parts.join('；')}。`,
      })
    : '';
  return { grade, score, rawScore: raw.score, capped, researchCostM, note };
}

function formatMillions(m: number): string {
  const abs = Math.abs(m);
  if (abs >= 1000) return `${(m / 1000).toLocaleString('vi-VN', { maximumFractionDigits: 2 })} tỷ`;
  return `${m.toLocaleString('vi-VN', { maximumFractionDigits: abs < 10 ? 1 : 0 })} Tr`;
}

/** Mục "Quá trình làm bài" cuối phụ lục: để giảng viên và AI biết phần nào do máy gợi ý. */
export function processSectionMd(params: {
  flags: CampaignFlags;
  campaignFlags: CampaignFlags | null;
  missionsDone: number;
  missionsTotal: number;
  quizSolved?: boolean;
  ruleNote?: string;
}): string {
  const { flags, campaignFlags, missionsDone, missionsTotal, quizSolved, ruleNote } = params;
  const yn = (v: boolean) => (v ? 'có' : 'không');
  const lines = [
    ``,
    `## Quá trình làm bài`,
    `- Đã dùng Tối ưu tham chiếu (máy đặt phương án) ở Sandbox: ${yn(flags.optimizer)}`,
    `- Đã mở Nghiên cứu thị trường: ${yn(flags.research)}`,
  ];
  if (campaignFlags) {
    lines.push(
      `- Trong chiến dịch: bắt đầu sau khi đã dùng Tối ưu tham chiếu: ${yn(campaignFlags.optimizer)}; có Nghiên cứu thị trường: ${yn(campaignFlags.research)}`,
    );
  }
  lines.push(`- Nhiệm vụ lý thuyết đạt: ${missionsDone}/${missionsTotal}${quizSolved === undefined ? '' : `; bài tính tay: ${quizSolved ? 'đã giải' : 'chưa giải'}`}`);
  if (ruleNote) lines.push(`- ${ruleNote}`);
  return lines.join('\n');
}
