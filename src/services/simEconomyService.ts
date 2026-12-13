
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
  titleVi: string;
  titleEn: string;
  shortDescVi: string;
  shortDescEn: string;
  frameworks: string[];
  difficultyVi: string;
  difficultyEn: string;
  roundsLabelVi: string;
  roundsLabelEn: string;
}

export const SIM_LAB_CATALOG: SimLabMeta[] = [
  {
    slug: 'ngan-sach-da-kenh',
    track: 'digital',
    badgeVi: 'Digital Lab #1',
    badgeEn: 'Digital Lab #1',
    titleVi: 'Ngân sách Đa kênh (MMM), Attribution & Chiến dịch 6 Tháng',
    titleEn: 'Omnichannel Budget (MMM), Attribution & 6-Month Campaign',
    shortDescVi:
      'Phân bổ ngân sách 6 kênh theo lợi nhuận biên: đường cong Hill chữ S, adstock, doanh thu nền và tăng thêm, Shapley so với last-click, phí sàn 2026, và chiến dịch tháng 8 đến Tết được chấm điểm so với kế hoạch tối ưu.',
    shortDescEn:
      'Allocate a 6-channel budget by marginal profit: S-shaped Hill curves, adstock, baseline vs incremental sales, Shapley vs last-click, 2026 marketplace fees, and an Aug-to-Tet campaign graded against an optimal plan.',
    frameworks: ['Hill & Adstock', 'mPOAS cân bằng biên', 'Shapley vs Last-click', 'Pacing & Pulsing'],
    difficultyVi: 'Trung bình – Nâng cao',
    difficultyEn: 'Intermediate – Advanced',
    roundsLabelVi: '6 Tháng (CMO Mode)',
    roundsLabelEn: '6 Months (CMO Mode)',
  },
  {
    slug: 'dau-thau-tim-kiem-seo',
    track: 'digital',
    badgeVi: 'Digital Lab #2',
    badgeEn: 'Digital Lab #2',
    titleVi: 'Đấu thầu Từ khóa Google Ads, SEO & GEO trong kỷ nguyên AI Overviews',
    titleEn: 'Google Ads Keyword Auction, SEO & GEO in the AI Overviews Era',
    shortDescVi:
      'Đấu giá Ad Rank với 4 đối thủ trên 8 từ khóa theo 4 ngành: Quality Score 3 thành phần, CPC thực, giá thầu theo lợi nhuận biên, Target ROAS, phần click quảng cáo ăn vào traffic tự nhiên, SEO tích lũy đường cong chữ J, AI Overviews và GEO, chiến dịch 4 quý có đối thủ phản ứng.',
    shortDescEn:
      'Ad Rank auctions against 4 rivals on 8 keywords across 4 industries: 3-part Quality Score, actual CPC, marginal-profit bidding, Target ROAS, paid-vs-organic cannibalisation, compounding SEO J-curve, AI Overviews and GEO, and a 4-quarter campaign with reacting rivals.',
    frameworks: ['Ad Rank & GSP', 'Quality Score', 'CPC biên', 'Incrementality', 'Topic Cluster', 'GEO & AI Overviews'],
    difficultyVi: 'Trung bình – Nâng cao',
    difficultyEn: 'Intermediate – Advanced',
    roundsLabelVi: '4 Quý + 6 tháng đuôi SEO',
    roundsLabelEn: '4 Quarters + 6-month SEO tail',
  },
  {
    slug: 'san-tmdt-livestream',
    track: 'digital',
    badgeVi: 'Digital Lab #3',
    badgeEn: 'Digital Lab #3',
    titleVi: 'Sàn TMĐT Mega Sale & Livestream P&L',
    titleEn: 'Marketplace Mega Sale & Livestream P&L',
    shortDescVi:
      'Chạy đợt sale trên Shopee Mall hoặc TikTok Shop cho 4 ngành hàng với phí sàn 2026: chồng Flash Sale và voucher, giá so với đối thủ, quảng cáo nội sàn, hoa hồng KOC, livestream in-house hay KOL, hoàn hủy, nhập hàng theo bài toán newsvendor, và mùa sale 9.9 → 12.12 có biến cố.',
    shortDescEn:
      'Run Mega Sales on Shopee Mall or TikTok Shop for 4 categories with 2026 fees: stacked Flash Sale and vouchers, price vs rivals, in-platform ads, KOC commission, in-house vs KOL livestream, returns, newsvendor stocking, and a 9.9 → 12.12 season with shocks.',
    frameworks: ['Waterfall P&L', 'Take rate', 'Giá hòa vốn', 'Incrementality', 'Newsvendor', 'Live & Affiliate'],
    difficultyVi: 'Trung bình – Nâng cao',
    difficultyEn: 'Intermediate – Advanced',
    roundsLabelVi: '4 Đợt Mega Sale (9.9 → 12.12)',
    roundsLabelEn: '4 Mega Sale Waves (9.9 → 12.12)',
  },
  {
    slug: 'crm-giu-chan-ab-test',
    track: 'digital',
    badgeVi: 'Digital Lab #4',
    badgeEn: 'Digital Lab #4',
    titleVi: 'CRM Giữ chân RFM, CLV & A/B Test',
    titleEn: 'CRM Retention, RFM, CLV & A/B Testing',
    shortDescVi:
      'Đặt kịch bản Zalo ZNS, SMS, email, app push cho 5 nhóm RFM ở 4 ngành với giá tin 2026: uplift và voucher trợ giá, tần suất và tỷ lệ chặn, holdout đo phần tăng thêm thật, CLV 12 tháng, A/B test có cỡ mẫu, bẫy peeking và SRM, chiến dịch 6 tháng có biến cố.',
    shortDescEn:
      'Plan Zalo ZNS, SMS, email and app push flows for 5 RFM segments across 4 industries at 2026 message prices: uplift vs voucher subsidy, frequency and opt-outs, holdout measurement, 12-month CLV, A/B tests with sample size, peeking and SRM traps, and a 6-month campaign with shocks.',
    frameworks: ['RFM & Uplift', 'CLV & Markov', 'Holdout', 'Sample size & Power', 'Peeking & Sequential', 'SRM'],
    difficultyVi: 'Trung bình – Nâng cao',
    difficultyEn: 'Intermediate – Advanced',
    roundsLabelVi: '6 Tháng + 2 A/B Test',
    roundsLabelEn: '6 Months + 2 A/B Tests',
  },
  {
    slug: 'chien-luoc-stp-4p',
    track: 'strategy',
    badgeVi: 'Strategy Lab #5',
    badgeEn: 'Strategy Lab #5',
    titleVi: 'Chiến lược STP, Bản đồ Nhận thức & Phối thức 4P',
    titleEn: 'STP Strategy, Perceptual Map & 4P Marketing Mix',
    shortDescVi:
      'Tái định vị một thương hiệu đang mắc kẹt ở giữa trong 4 ngành (trà đóng chai, kem chống nắng, xe máy điện, tai nghe): ma trận hấp dẫn phân khúc, bản đồ nhận thức có điểm lý tưởng, POP/POD và tuyên bố định vị, mô hình lựa chọn logit với nhận biết × độ phủ, giá theo giá trị, biên kênh 2026, chỉ số nhất quán 4P, chiến dịch 4 quý có đối thủ phản ứng.',
    shortDescEn:
      'Reposition a stuck-in-the-middle brand across 4 industries (bottled tea, sunscreen, e-scooters, earbuds): segment attractiveness matrix, perceptual map with ideal points, POP/POD and positioning statement, logit choice with awareness × distribution, value-based pricing, 2026 channel margins, a 4P consistency score, and a 4-quarter campaign with reacting rivals.',
    frameworks: ['Segment Attractiveness', 'Perceptual Map & Ideal Point', 'POP/POD', 'Logit Choice', 'Mental & Physical Availability', '4P Consistency'],
    difficultyVi: 'Chiến lược Thương hiệu',
    difficultyEn: 'Brand Strategy',
    roundsLabelVi: '4 Quý tái định vị',
    roundsLabelEn: '4 Repositioning Quarters',
  },
  {
    slug: 'dinh-gia-tam-ly',
    track: 'strategy',
    badgeVi: 'Strategy Lab #6',
    badgeEn: 'Strategy Lab #6',
    titleVi: 'Định giá Tâm lý: Giá lẻ, Chim mồi, Mỏ neo & Giá tham chiếu',
    titleEn: 'Psychological Pricing: Charm Prices, Decoys, Anchors & Reference Prices',
    shortDescVi:
      'Tái cấu trúc bảng giá 3 gói đang đặt theo kiểu giá vốn × hệ số và khuyến mãi quanh năm trong 4 ngành (chuỗi cà phê, app học tiếng Anh, data 5G, phòng gym): mô hình lựa chọn logit có giá tham chiếu và ngại mất (λ), giá lẻ chữ số bên trái, chim mồi, hiệu ứng thỏa hiệp, mỏ neo giá cao, khảo sát Van Westendorp, đường cầu và hòa vốn khi giảm giá, chiến dịch 6 tháng với chi phí tăng, thuế GTGT và đối thủ ăn miếng trả miếng.',
    shortDescEn:
      'Restructure a cost-plus, always-on-sale 3-tier price list across 4 industries (coffee chain, English-learning app, 5G data plans, gym): a logit choice model with reference prices and loss aversion (λ), left-digit charm prices, decoys, the compromise effect, high-price anchors, a Van Westendorp survey, demand curves and break-even volume for price cuts, and a 6-month campaign with cost inflation, VAT changes and a tit-for-tat rival.',
    frameworks: ['Reference Price & Loss Aversion', 'Left-digit Effect', 'Decoy (Asymmetric Dominance)', 'Compromise & Anchoring', 'Van Westendorp PSM', 'Elasticity & Break-even'],
    difficultyVi: 'Định giá & Hành vi',
    difficultyEn: 'Pricing & Behavioral',
    roundsLabelVi: '6 Tháng tái cấu trúc giá',
    roundsLabelEn: '6 Repricing Months',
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
    return { ok: false, message: 'Trình duyệt chặn tải file. Hãy thử lại hoặc dùng trình duyệt khác.' };
  }
  return { ok: true, message: `Đã xuất file ${filename}.` };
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

  const base = `Chiến dịch kết thúc: Hạng ${grade} (${Math.round(score)}/100)`;
  const message = improved && prevGrade
    ? `${base}, hạng tốt nhất mới của bạn ở lab này. Mở mục AI Báo cáo để viết báo cáo từ kết quả.`
    : grade === 'C'
      ? `${base}. Hãy điều chỉnh chiến lược để đạt hạng B trở lên, hoặc nhờ AI nhận xét chỗ chưa ổn.`
      : `${base}. Mở mục AI Báo cáo để viết báo cáo từ kết quả.`;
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
    parts.push(`đã trừ chi phí Nghiên cứu thị trường ${formatMillions(researchCostM)}`);
  }
  if (capped) {
    parts.push(`đã dùng Tối ưu tham chiếu nên hạng tối đa B (điểm gốc ${raw.score}/100)`);
  }
  const note = parts.length ? `Luật chiến dịch: ${parts.join('; ')}.` : '';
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
