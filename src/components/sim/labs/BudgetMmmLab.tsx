import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { BarChart3, BookOpen, CalendarRange, GitCompareArrows, Link2, RotateCcw, Scale, Sliders } from 'lucide-react';
import {
  BRAND_SCALES,
  CHANNEL_IDS,
  CHANNEL_MAP,
  EVENT_MAP,
  INDUSTRIES,
  INDUSTRY_MAP,
  MARKET_EVENTS,
  type BrandScaleId,
  type ChannelId,
  type IndustryId,
} from '../../../services/budgetMmm/presets';
import {
  bestOnFrontier,
  bestVoucher,
  buildFrontier,
  channelLabel,
  computeAttribution,
  marginalAnalysis,
  optimizeAt,
  spendToWeights,
  steadyOutcome,
  unitEconomics,
  weightsToSpend,
  type ChannelVector,
  type FrontierPoint,
  type ScenarioContext,
} from '../../../services/budgetMmm/engine';
import {
  CAMPAIGN_MONTHS,
  buildCalendar,
  computeOracle,
  gradeCampaign,
  simulateHorizon,
  zeroPlanValue,
} from '../../../services/budgetMmm/campaign';
import {
  buyMarketResearchIntel,
  buyQuantHint,
  enterSimCampaign,
  exportCapstoneAppendix,
  type SimLabMeta,
} from '../../../services/simEconomyService';
import { SimBreadcrumbBar, SimActionBar } from '../SimShared';
import { SimAiPanel } from '../ai/SimAiPanel';
import { SimReportPanel } from '../report/SimReportPanel';
import { useSimAutosave, useSimCore } from '../useSimCore';
import { SandboxPanel, STATUS_LABEL, useMmmStatusText } from '../budget/SandboxPanel';
import { AttributionPanel } from '../budget/AttributionPanel';
import { CampaignPanel, type CampaignReport, type CampaignState } from '../budget/CampaignPanel';
import { TheoryPanel, type Mission } from '../budget/TheoryPanel';
import { fmtM, fmtPct, fmtVnd, fmtX } from '../budget/format';
import { useTranslation } from '../../../i18n';
import {
  mmmChannelName,
  mmmEventDesc,
  mmmEventLesson,
  mmmEventTitle,
  MMM_INDUSTRY_INSIGHT,
  MMM_INDUSTRY_TITLE,
  MMM_SCALE_TITLE,
} from '../simText';

type TabId = 'analysis' | 'attribution' | 'campaign' | 'theory';

const TAB_DEFS: { id: TabId; label: { vi: string; en: string; zh: string }; icon: React.ReactNode }[] = [
  { id: 'analysis', label: { vi: 'Phân tích phân bổ', en: 'Allocation analysis', zh: '预算分配分析' }, icon: <BarChart3 className="w-4 h-4" /> },
  { id: 'attribution', label: { vi: 'Attribution', en: 'Attribution', zh: '归因对比' }, icon: <GitCompareArrows className="w-4 h-4" /> },
  { id: 'campaign', label: { vi: 'Chiến dịch 6 tháng', en: '6-month campaign', zh: '6 个月战役' }, icon: <CalendarRange className="w-4 h-4" /> },
  { id: 'theory', label: { vi: 'Lý thuyết & bài tập', en: 'Theory & missions', zh: '理论与任务' }, icon: <BookOpen className="w-4 h-4" /> },
];

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

function readInitial(params: URLSearchParams) {
  const industryId = (INDUSTRY_MAP[params.get('nganh') as IndustryId] ? params.get('nganh') : 'd2c_beauty') as IndustryId;
  const industry = INDUSTRY_MAP[industryId];
  const scale = BRAND_SCALES.find((s) => s.id === params.get('quy-mo')) ?? BRAND_SCALES[1];
  const eventId = EVENT_MAP[params.get('boi-canh') ?? ''] ? (params.get('boi-canh') as string) : 'normal';
  const budget = Number(params.get('ngan-sach'));
  const voucher = Number(params.get('voucher'));
  const weights = { ...industry.defaultWeights };
  const raw = params.get('phan-bo')?.split('-').map(Number);
  if (raw && raw.length === CHANNEL_IDS.length && raw.every((x) => Number.isFinite(x) && x >= 0)) {
    CHANNEL_IDS.forEach((id, i) => {
      weights[id] = Math.min(100, raw[i]);
    });
  }
  return {
    industryId,
    scaleId: scale.id,
    eventId,
    budgetM:
      Number.isFinite(budget) && budget > 0
        ? clamp(Math.round(budget), 0, scale.maxBudgetM)
        : Math.round(industry.defaultBudgetM * scale.mult),
    voucherPct: Number.isFinite(voucher) && params.has('voucher') ? clamp(Math.round(voucher), 0, 30) : industry.defaultVoucherPct,
    weights,
  };
}

export const BudgetMmmLab: React.FC<{ lab: SimLabMeta }> = ({ lab }) => {
  const { tx } = useTranslation();
  const statusText = useMmmStatusText();
  const [searchParams] = useSearchParams();
  const initial = useMemo(() => readInitial(searchParams), []); // eslint-disable-line react-hooks/exhaustive-deps
  const core = useSimCore<CampaignState, CampaignReport>(lab.slug);
  const { campaign, setCampaign, report, setReport, computing, setComputing, intelUnlocked, ruleNote, setUsedOptimizer, notice, setNotice } = core;

  const [industryId, setIndustryId] = useState<IndustryId>(initial.industryId);
  const [scaleId, setScaleId] = useState<BrandScaleId>(initial.scaleId);
  const [eventId, setEventId] = useState<string>(initial.eventId);
  const [budgetM, setBudgetM] = useState<number>(initial.budgetM);
  const [voucherPct, setVoucherPct] = useState<number>(initial.voucherPct);
  const [weights, setWeights] = useState<ChannelVector>(initial.weights);
  const [selectedChannel, setSelectedChannel] = useState<ChannelId>('paid_social');
  const [tab, setTab] = useState<TabId>('analysis');
  const [visitedAttribution, setVisitedAttribution] = useState(false);


  const industry = INDUSTRY_MAP[industryId];
  const scale = BRAND_SCALES.find((s) => s.id === scaleId) ?? BRAND_SCALES[1];
  const monthIndex = campaign ? campaign.decisions.length : 0;
  const campaignActive = campaign !== null && monthIndex < CAMPAIGN_MONTHS;
  const activeEventId = campaignActive ? campaign.calendar[monthIndex] : eventId;
  const event = EVENT_MAP[activeEventId] ?? EVENT_MAP.normal;

  const usedPoolM = campaign ? campaign.decisions.reduce((s, d) => s + CHANNEL_IDS.reduce((x, id) => x + d.spend[id], 0), 0) : 0;
  const remainingPoolM = campaign ? Math.max(0, campaign.poolM - usedPoolM) : 0;
  const budgetMax = campaignActive ? Math.max(1, Math.round(remainingPoolM)) : scale.maxBudgetM;

  const ctx: ScenarioContext = useMemo(
    () => ({ industry, scaleMult: scale.mult, voucherPct, event }),
    [industry, scale.mult, voucherPct, event],
  );
  const spend = useMemo(() => weightsToSpend(industry, weights, budgetM), [industry, weights, budgetM]);
  const outcome = useMemo(() => steadyOutcome(ctx, spend), [ctx, spend]);
  const marginal = useMemo(() => marginalAnalysis(ctx, spend), [ctx, spend]);
  const unit = useMemo(() => unitEconomics(ctx, outcome), [ctx, outcome]);
  const attribution = useMemo(() => computeAttribution(ctx, spend), [ctx, spend]);
  const voucherBest = useMemo(() => bestVoucher(ctx, spend), [ctx, spend]);

  // Heavier optimizations run after the sliders settle, off the input path.
  const [frontier, setFrontier] = useState<FrontierPoint[] | null>(null);
  const [optimalAtBudget, setOptimalAtBudget] = useState<{ spend: ChannelVector; contributionM: number } | null>(null);
  useEffect(() => {
    setFrontier(null);
    const t = window.setTimeout(() => setFrontier(buildFrontier(ctx, scale.maxBudgetM, 20)), 250);
    return () => window.clearTimeout(t);
  }, [ctx, scale.maxBudgetM]);
  useEffect(() => {
    const t = window.setTimeout(() => {
      const s = optimizeAt(ctx, budgetM);
      setOptimalAtBudget({ spend: s, contributionM: steadyOutcome(ctx, s).contributionM });
    }, 200);
    return () => window.clearTimeout(t);
  }, [ctx, budgetM]);
  const optimum = useMemo(() => (frontier ? bestOnFrontier(frontier) : null), [frontier]);

  useEffect(() => {
    if (tab === 'attribution') setVisitedAttribution(true);
  }, [tab]);

  const resetToIndustry = (id: IndustryId, mult = scale.mult) => {
    const ind = INDUSTRY_MAP[id];
    setWeights({ ...ind.defaultWeights });
    setUsedOptimizer(false);
    setVoucherPct(ind.defaultVoucherPct);
    setBudgetM(Math.round(ind.defaultBudgetM * mult));
    if (!ind.channels[selectedChannel]) setSelectedChannel('sem');
  };

  const handleStartCampaign = () => {
    const res = enterSimCampaign(lab.slug);
    if (!res.ok) {
      setNotice({ ok: false, msg: res.message });
      return;
    }
    const seed = Math.floor(Math.random() * 1_000_000_000);
    const poolM = Math.round(budgetM * CAMPAIGN_MONTHS);
    setCampaign({
      seed,
      noiseSeed: seed ^ 0x5f3759df,
      calendar: buildCalendar(seed),
      poolM,
      decisions: [],
    });
    core.beginCampaign();
    setTab('campaign');
    setNotice({
      ok: true,
      msg: tx({
        vi: `Đã khởi chạy chiến dịch 6 tháng. Quỹ ${fmtM(poolM)} cho cả 6 tháng; mỗi tháng chỉnh ngân sách, phân bổ, voucher rồi bấm Chốt.`,
        en: `Started 6-month campaign. Total pool: ${fmtM(poolM)} across 6 months. Adjust budget, mix, and voucher each month, then lock it in.`,
        zh: `已启动 6 个月战役。总预算池 ${fmtM(poolM)}，每月调整预算、渠道配比与优惠券后点击锁定。`,
      }),
    });
  };

  const handleCommitMonth = () => {
    if (!campaign) return;
    const decisions = [...campaign.decisions, { spend: { ...spend }, voucherPct }];
    const next = { ...campaign, decisions };
    if (decisions.length < CAMPAIGN_MONTHS) {
      setCampaign(next);
      const remaining = campaign.poolM - decisions.reduce((s, d) => s + CHANNEL_IDS.reduce((x, id) => x + d.spend[id], 0), 0);
      if (budgetM > remaining) setBudgetM(Math.max(0, Math.floor(remaining)));
      const nextEvId = campaign.calendar[decisions.length];
      setNotice({
        ok: true,
        msg: tx({
          vi: `Đã chốt tháng ${decisions.length}. Bối cảnh mới: ${EVENT_MAP[nextEvId].titleVi}.`,
          en: `Locked month ${decisions.length}. Next event: ${mmmEventTitle(nextEvId, EVENT_MAP[nextEvId].titleVi)}.`,
          zh: `已锁定第 ${decisions.length} 个月。下月事件：${mmmEventTitle(nextEvId, EVENT_MAP[nextEvId].titleVi)}。`,
        }),
      });
      return;
    }
    setCampaign(next);
    setComputing(true);
    window.setTimeout(() => {
      const student = simulateHorizon({
        industry,
        scaleMult: scale.mult,
        calendar: next.calendar,
        decisions,
        noiseSeed: next.noiseSeed,
      });
      const oracle = computeOracle({ industry, scaleMult: scale.mult, calendar: next.calendar, poolM: next.poolM });
      const oracleHorizon = simulateHorizon({
        industry,
        scaleMult: scale.mult,
        calendar: next.calendar,
        decisions: oracle.spends.map((s, i) => ({ spend: s, voucherPct: oracle.vouchers[i] })),
      });
      const zeroM = zeroPlanValue(industry, scale.mult, next.calendar);
      const ruled = core.gradeAndFinish(gradeCampaign, student.expectedContributionM, oracle.expectedContributionM, zeroM);
      const { grade, score } = ruled;
      const reward = ruled;
      setReport({ student, oracle, oracleHorizon, zeroM, grade, score, rewardVne: reward.rewardVne });
      setCampaign(null);
      setComputing(false);
    }, 30);
  };

  const handleBuyIntel = () => {
    const res = buyMarketResearchIntel(lab.slug);
    if (!res.ok) {
      setNotice({ ok: false, msg: res.message });
      return;
    }
    core.openResearch(campaignActive);
    setNotice({
      ok: true,
      msg: tx({
        vi: 'Đã mở Nghiên cứu thị trường: xem toàn bộ lịch biến cố của chiến dịch và tham số thật của từng kênh ở tab Lý thuyết & bài tập.',
        en: 'Market Research unlocked: see the full campaign event calendar and true channel parameters under Theory & missions.',
        zh: '已解锁市场调研：可在「理论与任务」标签页查看完整事件日历与各渠道真实参数。',
      }),
    });
  };

  const handleQuantHint = () => {
    const res = buyQuantHint(lab.slug);
    if (!res.ok) {
      setNotice({ ok: false, msg: res.message });
      return;
    }
    const opt = optimizeAt(ctx, budgetM);
    const before = outcome.contributionM;
    const after = steadyOutcome(ctx, opt).contributionM;
    setWeights(spendToWeights(opt));
    setUsedOptimizer(true);
    setNotice({
      ok: true,
      msg: tx({
        vi: `Đã áp dụng phân bổ tối ưu cho ngân sách ${fmtM(budgetM)}: lợi nhuận góp dài hạn ${fmtM(before)} → ${fmtM(after)}/tháng. Thử tự lý giải vì sao thuật toán chọn như vậy.`,
        en: `Applied optimal allocation for ${fmtM(budgetM)}: steady-state profit ${fmtM(before)} → ${fmtM(after)}/mo. Try explaining why the optimizer picked this mix.`,
        zh: `已为 ${fmtM(budgetM)} 预算应用最优配比：稳态月利润 ${fmtM(before)} → ${fmtM(after)}。试着分析算法为何这样分配。`,
      }),
    });
  };

  const handleShare = async () => {
    const params = new URLSearchParams({
      nganh: industryId,
      'quy-mo': scaleId,
      'ngan-sach': String(budgetM),
      voucher: String(voucherPct),
      'boi-canh': eventId,
      'phan-bo': CHANNEL_IDS.map((id) => Math.round(weights[id])).join('-'),
    });
    const url = `${window.location.origin}/mo-phong-marketing/${lab.slug}?${params.toString()}`;
    try {
      await navigator.clipboard.writeText(url);
      setNotice({
        ok: true,
        msg: tx({
          vi: 'Đã sao chép link kịch bản. Gửi cho sinh viên để cả lớp bắt đầu từ cùng một phương án.',
          en: 'Scenario link copied. Share it so the class starts from the same baseline.',
          zh: '已复制场景链接，可发给全班从同一设定开始演练。',
        }),
      });
    } catch {
      setNotice({ ok: true, msg: `${tx({ vi: 'Link kịch bản:', en: 'Scenario link:', zh: '场景链接：' })} ${url}` });
    }
  };

  const buildAppendixMd = (): string => {
    const enabled = CHANNEL_IDS.filter((id) => industry.channels[id]);
    const md = [
      `# PHỤ LỤC ĐỒ ÁN: MÔ PHỎNG NGÂN SÁCH ĐA KÊNH (MMM & ATTRIBUTION)`,
      ``,
      `## 1. Thiết lập`,
      `- Ngành: ${industry.titleVi} | Quy mô: ${scale.titleVi} | Bối cảnh: ${event.titleVi}`,
      `- Ngân sách: ${fmtM(budgetM)}/tháng | Voucher: ${voucherPct}%`,
      ``,
      `## 2. Kết quả dài hạn (steady state)`,
      `- Tổng doanh thu: ${fmtM(outcome.totalRevenueM)} (nền ${fmtM(outcome.baseRevenueM)}, tăng thêm ${fmtM(outcome.incrementalRevenueM)})`,
      `- Lợi nhuận góp: ${fmtM(outcome.contributionM)}/tháng; lợi nhuận nhờ marketing: ${fmtM(outcome.incrementalProfitM)}`,
      `- ROAS tổng ${fmtX(outcome.totalRevenueM / Math.max(0.01, outcome.totalSpendM))}; ROAS tăng thêm ${fmtX(outcome.incrementalRevenueM / Math.max(0.01, outcome.totalSpendM))}`,
      `- CAC ${fmtVnd(unit.cacVnd)}; LTV 12 tháng/CAC ${fmtX(unit.ltvCac)}`,
      optimum ? `- Ngân sách tối ưu theo lợi nhuận: khoảng ${fmtM(optimum.budgetM)}/tháng (lợi nhuận ${fmtM(optimum.contributionM)})` : '',
      ``,
      `## 3. Hiệu quả từng kênh`,
      `| Kênh | Chi | Bão hòa | ROAS TB | mROAS | mPOAS | Gợi ý |`,
      `|---|---|---|---|---|---|---|`,
      ...marginal
        .filter((m) => industry.channels[m.id])
        .map(
          (m) =>
            `| ${channelLabel(industry, m.id)} | ${fmtM(spend[m.id], 1)} | ${fmtPct(outcome.channels[m.id].saturation * 100)} | ${fmtX(m.avgRoas)} | ${fmtX(m.mRoas)} | ${fmtX(m.mPoas)} | ${STATUS_LABEL[m.status].text} |`,
        ),
      ``,
      `## 4. Attribution`,
      `- Doanh thu các nền tảng tự báo cáo: ${fmtM(attribution.platformTotalM)} so với doanh thu tăng thêm thật ${fmtM(attribution.trueIncrementalM)}`,
      `| Kênh | ROAS nền tảng | ROAS tăng thêm | Last-click | Linear | Shapley |`,
      `|---|---|---|---|---|---|`,
      ...attribution.rows
        .filter((r) => enabled.includes(r.id))
        .map(
          (r) =>
            `| ${channelLabel(industry, r.id)} | ${r.spendM > 0 ? fmtX(r.platformReportedM / r.spendM) : '–'} | ${r.spendM > 0 ? fmtX(r.shapleyM / r.spendM) : '–'} | ${fmtPct(r.lastClickPct)} | ${fmtPct(r.linearPct)} | ${fmtPct(r.shapleyPct)} |`,
        ),
      ...(report
        ? [
            ``,
            `## 5. Chiến dịch 6 tháng: hạng ${report.grade} (${report.score}/100)`,
            `| Tháng | Bối cảnh | Chi | Voucher | Lợi nhuận thực tế | Chi tham chiếu |`,
            `|---|---|---|---|---|---|`,
            ...report.student.months.slice(0, CAMPAIGN_MONTHS).map(
              (m, i) =>
                `| ${m.label} | ${EVENT_MAP[m.eventId].titleVi} | ${fmtM(m.expected.totalSpendM)} | ${m.voucherPct}% | ${fmtM(m.realizedContributionM)} | ${fmtM(CHANNEL_IDS.reduce((s, id) => s + report.oracle.spends[i][id], 0))} |`,
            ),
          ]
        : []),
      ``,
      `## Ghi chú phương pháp`,
      `Mô hình MMM giảng dạy: đường cong Hill, adstock hình học chuẩn hóa, cộng hưởng kênh, Shapley chính xác trên 6 kênh. Tham số là giả định hiệu chỉnh theo mốc công khai 2026 (phí sàn Shopee/TikTok Shop, CPM/CPC Facebook Việt Nam), không phải dữ liệu doanh nghiệp thật.`,
    ]
      .filter((l) => l !== null)
      .join('\n');
    return (
      md +
      '\n' +
      core.processMd(missions)
    );
  };

  const handleExportCapstone = () => {
    const res = exportCapstoneAppendix(lab.slug, `phu-luc-mmm-${industryId}.md`, buildAppendixMd());
    setNotice({ ok: res.ok, msg: res.message });
  };

  const missions: Mission[] = useMemo(() => {
    const spent = marginal.filter((m) => spend[m.id] > 0.01 && industry.channels[m.id]);
    const optBudget = optimum?.budgetM ?? null;
    return [
      {
        id: 'mpoas',
        title: tx({ vi: 'Không để kênh nào lỗ ở biên', en: 'Keep every active channel profitable at the margin', zh: '确保所有在投渠道边际不亏损' }),
        detail: tx({ vi: 'Mọi kênh đang chi có mPOAS ≥ 1 và dùng ít nhất 3 kênh.', en: 'Every funded channel has mPOAS ≥ 1 and at least 3 channels are active.', zh: '至少启用 3 个渠道且所有在投渠道 mPOAS ≥ 1。' }),
        done: spent.length >= 3 && spent.every((m) => m.mPoas >= 0.98),
      },
      {
        id: 'equimarginal',
        title: tx({ vi: 'Phân bổ gần tối ưu bằng tay', en: 'Reach near-optimal allocation manually', zh: '手动逼近最优配比' }),
        detail: tx({ vi: 'Đạt ít nhất 97% lợi nhuận của phân bổ tối ưu ở cùng ngân sách, không dùng nút Tối ưu.', en: 'Achieve ≥97% of the optimal profit at the same budget without clicking Optimize.', zh: '在不点击优化器的前提下，达到同预算最优利润的 97% 以上。' }),
        done:
          optimalAtBudget !== null &&
          outcome.contributionM >= optimalAtBudget.contributionM - Math.abs(optimalAtBudget.contributionM) * 0.03,
      },
      {
        id: 'budget',
        title: tx({ vi: 'Tìm ngân sách tối ưu', en: 'Find the optimal total budget', zh: '找到最优总预算' }),
        detail: tx({ vi: 'Đặt tổng ngân sách trong khoảng ±10% mức cho lợi nhuận cao nhất (xem đường biên ngân sách).', en: 'Set total budget within ±10% of the profit-maximizing point on the frontier.', zh: '将总预算设定在利润边界最高点的 ±10% 范围内。' }),
        done: optBudget !== null && optBudget > 0 && Math.abs(budgetM - optBudget) <= optBudget * 0.1,
      },
      {
        id: 'voucher',
        title: tx({ vi: 'Chọn mức voucher có lãi nhất', en: 'Pick the most profitable voucher level', zh: '选择最有利润的优惠券力度' }),
        detail: tx({ vi: 'Voucher cách mức tối ưu cho phân bổ hiện tại không quá 2 điểm %.', en: 'Stay within ±2pp of the optimal voucher for your current mix.', zh: '优惠券折扣距当前配比最优值不超过 2 个百分点。' }),
        done: Math.abs(voucherPct - voucherBest.voucherPct) <= 2,
      },
      {
        id: 'attribution',
        title: tx({ vi: 'Phát hiện kênh bị đánh giá sai', en: 'Spot misattributed channels', zh: '识别被错误归因的渠道' }),
        detail: tx({ vi: 'Mở tab Attribution, so sánh last-click với Shapley và ROAS nền tảng với ROAS tăng thêm.', en: 'Open Attribution and compare last-click vs. Shapley and platform vs. incremental ROAS.', zh: '打开归因标签页，对比 Last-click 与 Shapley 以及平台 ROAS 与增量 ROAS。' }),
        done: visitedAttribution,
      },
      {
        id: 'campaign',
        title: tx({ vi: 'Hoàn thành chiến dịch 6 tháng hạng A trở lên', en: 'Finish the 6-month campaign with Grade A or S', zh: '以 A 或 S 级完成 6 个月战役' }),
        detail: tx({ vi: 'Đạt từ 75/100: thu được ít nhất 75% giá trị marketing mà kế hoạch tham chiếu đạt được.', en: 'Score ≥75/100: capture at least 75% of the oracle benchmark value.', zh: '得分 ≥ 75/100：获取至少 75% 的参考方案可达成价值。' }),
        done: report !== null && (report.grade === 'A' || report.grade === 'S'),
      },
    ];
  }, [marginal, spend, industry, optimum, optimalAtBudget, outcome, budgetM, voucherPct, voucherBest, visitedAttribution, report, tx]);

  const weightSum = CHANNEL_IDS.filter((id) => industry.channels[id]).reduce((s, id) => s + weights[id], 0);
  const topRef = useRef<HTMLDivElement>(null);

  const { banner: resumeBanner } = useSimAutosave({
    slug: lab.slug,
    data: { ...core.coreSave, industryId, scaleId, eventId, budgetM, voucherPct, weights, tab, visitedAttribution },
    label: campaign
      ? tx({ vi: `chiến dịch đang chạy (đã chốt ${campaign.decisions.length} kỳ)`, en: `campaign active (${campaign.decisions.length} committed)`, zh: `战役进行中（已确认 ${campaign.decisions.length} 期）` })
      : report
        ? tx({ vi: `đã có kết quả chiến dịch, hạng ${report.grade}`, en: `campaign finished, grade ${report.grade}`, zh: `战役已结束，评级 ${report.grade}` })
        : tx({ vi: 'đang thử ở Sandbox', en: 'exploring in Sandbox', zh: '沙盒演练中' }),
    fromShareLink: [...searchParams.keys()].length > 0,
    apply: (d) => {
      if (d.industryId !== undefined) setIndustryId(d.industryId);
      if (d.scaleId !== undefined) setScaleId(d.scaleId);
      if (d.eventId !== undefined) setEventId(d.eventId);
      if (d.budgetM !== undefined) setBudgetM(d.budgetM);
      if (d.voucherPct !== undefined) setVoucherPct(d.voucherPct);
      if (d.weights !== undefined) setWeights(d.weights);
      if (d.tab !== undefined) setTab(d.tab);
      if (d.visitedAttribution !== undefined) setVisitedAttribution(d.visitedAttribution);
      core.restoreCore(d);
    },
  });

  return (
    <div className="space-y-6" ref={topRef}>
      <SimBreadcrumbBar lab={lab} mode={campaignActive ? 'campaign' : 'sandbox'} />
      {resumeBanner}

      <SimActionBar
        campaignActive={campaignActive || computing}
        campaignFinished={report !== null}
        intelUnlocked={intelUnlocked}
        onStartCampaign={handleStartCampaign}
        onBuyIntel={handleBuyIntel}
        onBuyQuantHint={campaignActive ? undefined : handleQuantHint}
        onExportCapstone={handleExportCapstone}
        notice={notice}
        gradeResult={report ? { grade: report.grade as 'S' | 'A' | 'B' | 'C', score: report.score, note: ruleNote } : null}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <aside className="lg:col-span-4 xl:col-span-3 bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-4 lg:sticky lg:top-20">
          <h2 className="text-sm font-extrabold uppercase tracking-wider text-ink-900 flex items-center gap-2">
            <Sliders className="w-4 h-4 text-brand-600" />
            {campaignActive
              ? tx({ vi: `Quyết định tháng ${monthIndex + 1}`, en: `Month ${monthIndex + 1} decision`, zh: `第 ${monthIndex + 1} 月决策` })
              : tx({ vi: 'Thiết lập kịch bản', en: 'Scenario setup', zh: '场景设定' })}
          </h2>

          <div className="space-y-3">
            <label className="block">
              <span className="text-xs font-semibold text-ink-600 block mb-1">{tx({ vi: 'Ngành hàng', en: 'Industry', zh: '行业' })}</span>
              <select
                value={industryId}
                disabled={campaignActive || computing}
                onChange={(e) => {
                  const id = e.target.value as IndustryId;
                  setIndustryId(id);
                  resetToIndustry(id);
                }}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs font-semibold disabled:opacity-60"
              >
                {INDUSTRIES.map((p) => (
                  <option key={p.id} value={p.id}>
                    {tx(MMM_INDUSTRY_TITLE[p.id])}
                  </option>
                ))}
              </select>
              <span className="text-[11px] text-ink-500 block mt-1 leading-snug">{tx(MMM_INDUSTRY_INSIGHT[industryId])}</span>
            </label>

            <div className="grid grid-cols-2 gap-2">
              <label className="block">
                <span className="text-xs font-semibold text-ink-600 block mb-1">{tx({ vi: 'Quy mô', en: 'Scale', zh: '规模' })}</span>
                <select
                  value={scaleId}
                  disabled={campaignActive || computing}
                  onChange={(e) => {
                    const s = BRAND_SCALES.find((x) => x.id === e.target.value) ?? BRAND_SCALES[1];
                    setScaleId(s.id);
                    setBudgetM(Math.round(industry.defaultBudgetM * s.mult));
                  }}
                  className="w-full px-2.5 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs font-semibold disabled:opacity-60"
                >
                  {BRAND_SCALES.map((s) => (
                    <option key={s.id} value={s.id}>
                      {tx(MMM_SCALE_TITLE[s.id])}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block">
                <span className="text-xs font-semibold text-ink-600 block mb-1">{tx({ vi: 'Bối cảnh', en: 'Event', zh: '市场背景' })}</span>
                <select
                  value={activeEventId}
                  disabled={campaignActive || computing}
                  onChange={(e) => setEventId(e.target.value)}
                  className="w-full px-2.5 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs font-semibold disabled:opacity-60"
                >
                  {MARKET_EVENTS.map((ev) => (
                    <option key={ev.id} value={ev.id}>
                      {mmmEventTitle(ev.id, ev.titleVi)}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <p className="text-[11px] text-ink-500 leading-snug">
              <b className="text-ink-700">{mmmEventTitle(event.id, event.titleVi)}:</b> {mmmEventDesc(event.id, event.descVi)}{' '}
              <i>{mmmEventLesson(event.id, event.lessonVi)}</i>
            </p>
          </div>

          <div className="space-y-1 pt-2 border-t border-slate-100">
            <div className="flex justify-between text-xs font-semibold">
              <span>
                {campaignActive
                  ? tx({ vi: 'Ngân sách tháng này', en: 'Budget this month', zh: '本月预算' })
                  : tx({ vi: 'Tổng ngân sách/tháng', en: 'Total monthly budget', zh: '月度总预算' })}
              </span>
              <span className="text-brand-600 font-bold tabular-nums">{fmtM(budgetM)}</span>
            </div>
            <input
              type="range"
              min={0}
              max={budgetMax}
              step={Math.max(1, Math.round(budgetMax / 200))}
              value={Math.min(budgetM, budgetMax)}
              onChange={(e) => setBudgetM(Number(e.target.value))}
              className="w-full accent-brand-600"
              aria-label={tx({ vi: 'Tổng ngân sách', en: 'Total budget', zh: '总预算' })}
            />
            {campaignActive && (
              <div className="text-[11px] text-ink-500">
                {tx({
                  vi: `Quỹ còn ${fmtM(remainingPoolM)} cho ${CAMPAIGN_MONTHS - monthIndex} tháng (trung bình ${fmtM(remainingPoolM / (CAMPAIGN_MONTHS - monthIndex))}/tháng)`,
                  en: `Pool remaining: ${fmtM(remainingPoolM)} for ${CAMPAIGN_MONTHS - monthIndex} mo (avg ${fmtM(remainingPoolM / (CAMPAIGN_MONTHS - monthIndex))}/mo)`,
                  zh: `剩余预算池 ${fmtM(remainingPoolM)}，可供剩余 ${CAMPAIGN_MONTHS - monthIndex} 个月使用（均 ${fmtM(remainingPoolM / (CAMPAIGN_MONTHS - monthIndex))}/月）`,
                })}
              </div>
            )}
          </div>

          <div className="space-y-1">
            <div className="flex justify-between text-xs font-semibold">
              <span>{tx({ vi: 'Voucher toàn hệ thống', en: 'Site-wide voucher', zh: '全场优惠券' })}</span>
              <span className="text-amber-600 font-bold tabular-nums">{voucherPct}%</span>
            </div>
            <input
              type="range"
              min={0}
              max={30}
              step={1}
              value={voucherPct}
              onChange={(e) => setVoucherPct(Number(e.target.value))}
              className="w-full accent-amber-500"
              aria-label={tx({ vi: 'Mức voucher', en: 'Voucher discount', zh: '优惠券折扣' })}
            />
          </div>

          <div className="pt-2 border-t border-slate-100 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-ink-700">{tx({ vi: 'Phân bổ theo kênh', en: 'Channel mix', zh: '渠道配比' })}</span>
              <span className="text-[10.5px] text-ink-500">{tx({ vi: 'tự quy về 100%', en: 'auto-normalized to 100%', zh: '自动归一化至 100%' })}</span>
            </div>
            {CHANNEL_IDS.map((id) => {
              const enabled = industry.channels[id] !== null;
              const share = enabled && weightSum > 0 ? (weights[id] / weightSum) * 100 : 0;
              const m = marginal.find((x) => x.id === id);
              return (
                <div key={id} className={`space-y-1 ${enabled ? '' : 'opacity-40'}`}>
                  <div className="flex justify-between items-baseline gap-2 text-[11px] font-semibold">
                    <span className="truncate">
                      <span className="inline-block w-2 h-2 rounded-full mr-1.5" style={{ background: CHANNEL_MAP[id].color }} />
                      {mmmChannelName(industry, id)}
                    </span>
                    <span className="tabular-nums whitespace-nowrap">
                      {enabled ? `${fmtPct(share)} • ${fmtM(spend[id], 1)}` : tx({ vi: 'Không phù hợp ngành', en: 'N/A for industry', zh: '不适用该行业' })}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={weights[id]}
                    disabled={!enabled}
                    onChange={(e) => setWeights({ ...weights, [id]: Number(e.target.value) })}
                    className="w-full accent-brand-600"
                    aria-label={tx({ vi: `Tỷ trọng ${channelLabel(industry, id)}`, en: `${mmmChannelName(industry, id)} weight`, zh: `${mmmChannelName(industry, id)} 权重` })}
                  />
                  {enabled && m && spend[id] > 0 && (
                    <div className="text-[10.5px] text-ink-500">
                      mPOAS{' '}
                      <b className={m.mPoas >= 1 ? 'text-emerald-700' : 'text-rose-600'}>{fmtX(m.mPoas)}</b> •{' '}
                      {statusText(m.status)}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100">
            <button
              type="button"
              onClick={() => resetToIndustry(industryId)}
              className="px-3 py-2 rounded-xl border border-slate-200 hover:border-brand-500 text-[11px] font-bold text-ink-700 inline-flex items-center justify-center gap-1"
            >
              <RotateCcw className="w-3.5 h-3.5" /> {tx({ vi: 'Mặc định ngành', en: 'Industry default', zh: '行业默认' })}
            </button>
            <button
              type="button"
              onClick={() => {
                const w = { ...weights };
                CHANNEL_IDS.forEach((id) => {
                  w[id] = industry.channels[id] ? 20 : 0;
                });
                setWeights(w);
              }}
              className="px-3 py-2 rounded-xl border border-slate-200 hover:border-brand-500 text-[11px] font-bold text-ink-700 inline-flex items-center justify-center gap-1"
            >
              <Scale className="w-3.5 h-3.5" /> {tx({ vi: 'Chia đều', en: 'Equal split', zh: '均分' })}
            </button>
            {!campaignActive && (
              <button
                type="button"
                onClick={handleShare}
                className="col-span-2 px-3 py-2 rounded-xl border border-slate-200 hover:border-brand-500 text-[11px] font-bold text-ink-700 inline-flex items-center justify-center gap-1"
              >
                <Link2 className="w-3.5 h-3.5" /> {tx({ vi: 'Sao chép link kịch bản (cho giảng viên)', en: 'Copy scenario link (for instructors)', zh: '复制场景链接（供教师分享）' })}
              </button>
            )}
          </div>
        </aside>

        <div className="lg:col-span-8 xl:col-span-9 space-y-5">
          <div role="tablist" aria-label={tx({ vi: 'Các phần của phòng lab', en: 'Lab sections', zh: '实验室板块' })} className="flex flex-wrap gap-2">
            {TAB_DEFS.map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={tab === t.id}
                onClick={() => setTab(t.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 border transition-colors ${
                  tab === t.id
                    ? 'bg-ink-900 text-white border-ink-900'
                    : 'bg-white text-ink-700 border-slate-200 hover:border-brand-500'
                }`}
              >
                {t.icon}
                {tx(t.label)}
                {t.id === 'campaign' && campaignActive && (
                  <span className="ml-1 px-1.5 py-0.5 rounded-md bg-emerald-500 text-white text-[10px]">
                    {monthIndex + 1}/{CAMPAIGN_MONTHS}
                  </span>
                )}
              </button>
            ))}
          </div>

          {campaignActive && tab !== 'campaign' && (
            <div className="bg-brand-50 border border-brand-200 rounded-xl px-4 py-2.5 text-xs text-brand-900">
              {tx({
                vi: `Đang trong chiến dịch: phân tích dưới đây dùng bối cảnh tháng ${monthIndex + 1} (${event.titleVi}) và giả định duy trì mức chi lâu dài. Dự báo riêng cho tháng này (tính adstock tồn đọng) nằm ở tab Chiến dịch.`,
                en: `Campaign active: analysis below uses Month ${monthIndex + 1}'s event (${mmmEventTitle(event.id, event.titleVi)}) assuming steady spend. This month’s adstock-adjusted forecast is on the Campaign tab.`,
                zh: `战役进行中：以下分析基于第 ${monthIndex + 1} 月事件（${mmmEventTitle(event.id, event.titleVi)}）的稳态假设。含历史存量效应的当月预测请查看「战役」标签页。`,
              })}
            </div>
          )}

          {tab === 'analysis' && (
            <SandboxPanel
              ctx={ctx}
              spend={spend}
              outcome={outcome}
              marginal={marginal}
              unit={unit}
              frontier={campaignActive ? null : frontier}
              optimum={campaignActive ? null : optimum}
              optimalAtBudget={campaignActive ? null : optimalAtBudget}
              bestVoucher={voucherBest}
              selectedChannel={selectedChannel}
              onSelectChannel={setSelectedChannel}
              budgetM={budgetM}
            />
          )}
          {tab === 'attribution' && (
            <AttributionPanel
              ctx={ctx}
              rows={attribution.rows}
              platformTotalM={attribution.platformTotalM}
              trueIncrementalM={attribution.trueIncrementalM}
              totalSpendM={outcome.totalSpendM}
            />
          )}
          {tab === 'campaign' && (
            <CampaignPanel
              industry={industry}
              scaleMult={scale.mult}
              campaign={campaign}
              currentSpend={spend}
              currentVoucher={voucherPct}
              intelUnlocked={intelUnlocked}
              computing={computing}
              report={report}
              onStart={handleStartCampaign}
              onCommit={handleCommitMonth}
            />
          )}
          {tab === 'theory' && (
            <TheoryPanel missions={missions} industry={industry} scaleMult={scale.mult} intelUnlocked={intelUnlocked} />
          )}
        </div>
      </div>
      <SimReportPanel
        getReport={async () => (await import('../report/adapters/mmm')).buildMmmReport(lab, { industry, scaleId, scaleMult: scale.mult, event: ctx.event, voucherPct: ctx.voucherPct, spend, campaignActive, report, process: core.processInfo(missions) })}
        campaignDone={Boolean(report)}
        campaignActive={campaignActive}
      />
      <SimAiPanel lab={lab} getSnapshot={buildAppendixMd} campaignDone={Boolean(report)} />
    </div>
  );
};
