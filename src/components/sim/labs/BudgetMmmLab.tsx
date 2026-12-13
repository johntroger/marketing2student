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
import { useSimAutosave, useSimCore } from '../useSimCore';
import { SandboxPanel, STATUS_LABEL } from '../budget/SandboxPanel';
import { AttributionPanel } from '../budget/AttributionPanel';
import { CampaignPanel, type CampaignReport, type CampaignState } from '../budget/CampaignPanel';
import { TheoryPanel, type Mission } from '../budget/TheoryPanel';
import { fmtM, fmtPct, fmtVnd, fmtX } from '../budget/format';

type TabId = 'analysis' | 'attribution' | 'campaign' | 'theory';

const TABS: { id: TabId; label: string; icon: React.ReactNode }[] = [
  { id: 'analysis', label: 'Phân tích phân bổ', icon: <BarChart3 className="w-4 h-4" /> },
  { id: 'attribution', label: 'Attribution', icon: <GitCompareArrows className="w-4 h-4" /> },
  { id: 'campaign', label: 'Chiến dịch 6 tháng', icon: <CalendarRange className="w-4 h-4" /> },
  { id: 'theory', label: 'Lý thuyết & bài tập', icon: <BookOpen className="w-4 h-4" /> },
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
      msg: `Đã khởi chạy chiến dịch 6 tháng. Quỹ ${fmtM(poolM)} cho cả 6 tháng; mỗi tháng chỉnh ngân sách, phân bổ, voucher rồi bấm Chốt.`,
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
      setNotice({ ok: true, msg: `Đã chốt tháng ${decisions.length}. Bối cảnh mới: ${EVENT_MAP[campaign.calendar[decisions.length]].titleVi}.` });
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
      msg: 'Đã mở Nghiên cứu thị trường: xem toàn bộ lịch biến cố của chiến dịch và tham số thật của từng kênh ở tab Lý thuyết & bài tập.',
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
      msg: `Đã áp dụng phân bổ tối ưu cho ngân sách ${fmtM(budgetM)}: lợi nhuận góp dài hạn ${fmtM(before)} → ${fmtM(after)}/tháng. Thử tự lý giải vì sao thuật toán chọn như vậy.`,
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
      setNotice({ ok: true, msg: 'Đã sao chép link kịch bản. Gửi cho sinh viên để cả lớp bắt đầu từ cùng một phương án.' });
    } catch {
      setNotice({ ok: true, msg: `Link kịch bản: ${url}` });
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
        title: 'Không để kênh nào lỗ ở biên',
        detail: 'Mọi kênh đang chi có mPOAS ≥ 1 và dùng ít nhất 3 kênh.',
        done: spent.length >= 3 && spent.every((m) => m.mPoas >= 0.98),
      },
      {
        id: 'equimarginal',
        title: 'Phân bổ gần tối ưu bằng tay',
        detail: 'Đạt ít nhất 97% lợi nhuận của phân bổ tối ưu ở cùng ngân sách, không dùng nút Tối ưu.',
        done:
          optimalAtBudget !== null &&
          outcome.contributionM >= optimalAtBudget.contributionM - Math.abs(optimalAtBudget.contributionM) * 0.03,
      },
      {
        id: 'budget',
        title: 'Tìm ngân sách tối ưu',
        detail: 'Đặt tổng ngân sách trong khoảng ±10% mức cho lợi nhuận cao nhất (xem đường biên ngân sách).',
        done: optBudget !== null && optBudget > 0 && Math.abs(budgetM - optBudget) <= optBudget * 0.1,
      },
      {
        id: 'voucher',
        title: 'Chọn mức voucher có lãi nhất',
        detail: 'Voucher cách mức tối ưu cho phân bổ hiện tại không quá 2 điểm %.',
        done: Math.abs(voucherPct - voucherBest.voucherPct) <= 2,
      },
      {
        id: 'attribution',
        title: 'Phát hiện kênh bị đánh giá sai',
        detail: 'Mở tab Attribution, so sánh last-click với Shapley và ROAS nền tảng với ROAS tăng thêm.',
        done: visitedAttribution,
      },
      {
        id: 'campaign',
        title: 'Hoàn thành chiến dịch 6 tháng hạng A trở lên',
        detail: 'Đạt từ 75/100: thu được ít nhất 75% giá trị marketing mà kế hoạch tham chiếu đạt được.',
        done: report !== null && (report.grade === 'A' || report.grade === 'S'),
      },
    ];
  }, [marginal, spend, industry, optimum, optimalAtBudget, outcome, budgetM, voucherPct, voucherBest, visitedAttribution, report]);

  const weightSum = CHANNEL_IDS.filter((id) => industry.channels[id]).reduce((s, id) => s + weights[id], 0);
  const topRef = useRef<HTMLDivElement>(null);

  const { banner: resumeBanner } = useSimAutosave({
    slug: lab.slug,
    data: { ...core.coreSave, industryId, scaleId, eventId, budgetM, voucherPct, weights, tab, visitedAttribution },
    label: campaign ? `chiến dịch đang chạy (đã chốt ${campaign.decisions.length} kỳ)` : report ? `đã có kết quả chiến dịch, hạng ${report.grade}` : 'đang thử ở Sandbox',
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
            {campaignActive ? `Quyết định tháng ${monthIndex + 1}` : 'Thiết lập kịch bản'}
          </h2>

          <div className="space-y-3">
            <label className="block">
              <span className="text-xs font-semibold text-ink-600 block mb-1">Ngành hàng</span>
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
                    {p.titleVi}
                  </option>
                ))}
              </select>
              <span className="text-[11px] text-ink-500 block mt-1 leading-snug">{industry.insightVi}</span>
            </label>

            <div className="grid grid-cols-2 gap-2">
              <label className="block">
                <span className="text-xs font-semibold text-ink-600 block mb-1">Quy mô</span>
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
                      {s.titleVi}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block">
                <span className="text-xs font-semibold text-ink-600 block mb-1">Bối cảnh</span>
                <select
                  value={activeEventId}
                  disabled={campaignActive || computing}
                  onChange={(e) => setEventId(e.target.value)}
                  className="w-full px-2.5 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs font-semibold disabled:opacity-60"
                >
                  {MARKET_EVENTS.map((ev) => (
                    <option key={ev.id} value={ev.id}>
                      {ev.titleVi}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <p className="text-[11px] text-ink-500 leading-snug">
              <b className="text-ink-700">{event.titleVi}:</b> {event.descVi} <i>{event.lessonVi}</i>
            </p>
          </div>

          <div className="space-y-1 pt-2 border-t border-slate-100">
            <div className="flex justify-between text-xs font-semibold">
              <span>{campaignActive ? 'Ngân sách tháng này' : 'Tổng ngân sách/tháng'}</span>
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
              aria-label="Tổng ngân sách"
            />
            {campaignActive && (
              <div className="text-[11px] text-ink-500">
                Quỹ còn {fmtM(remainingPoolM)} cho {CAMPAIGN_MONTHS - monthIndex} tháng (trung bình{' '}
                {fmtM(remainingPoolM / (CAMPAIGN_MONTHS - monthIndex))}/tháng)
              </div>
            )}
          </div>

          <div className="space-y-1">
            <div className="flex justify-between text-xs font-semibold">
              <span>Voucher toàn hệ thống</span>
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
              aria-label="Mức voucher"
            />
          </div>

          <div className="pt-2 border-t border-slate-100 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-ink-700">Phân bổ theo kênh</span>
              <span className="text-[10.5px] text-ink-500">tự quy về 100%</span>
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
                      {channelLabel(industry, id)}
                    </span>
                    <span className="tabular-nums whitespace-nowrap">
                      {enabled ? `${fmtPct(share)} • ${fmtM(spend[id], 1)}` : 'Không phù hợp ngành'}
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
                    aria-label={`Tỷ trọng ${channelLabel(industry, id)}`}
                  />
                  {enabled && m && spend[id] > 0 && (
                    <div className="text-[10.5px] text-ink-500">
                      mPOAS{' '}
                      <b className={m.mPoas >= 1 ? 'text-emerald-700' : 'text-rose-600'}>{fmtX(m.mPoas)}</b> •{' '}
                      {STATUS_LABEL[m.status].text}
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
              <RotateCcw className="w-3.5 h-3.5" /> Mặc định ngành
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
              <Scale className="w-3.5 h-3.5" /> Chia đều
            </button>
            {!campaignActive && (
              <button
                type="button"
                onClick={handleShare}
                className="col-span-2 px-3 py-2 rounded-xl border border-slate-200 hover:border-brand-500 text-[11px] font-bold text-ink-700 inline-flex items-center justify-center gap-1"
              >
                <Link2 className="w-3.5 h-3.5" /> Sao chép link kịch bản (cho giảng viên)
              </button>
            )}
          </div>
        </aside>

        <div className="lg:col-span-8 xl:col-span-9 space-y-5">
          <div role="tablist" aria-label="Các phần của phòng lab" className="flex flex-wrap gap-2">
            {TABS.map((t) => (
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
                {t.label}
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
              Đang trong chiến dịch: phân tích dưới đây dùng bối cảnh tháng {monthIndex + 1} ({event.titleVi}) và giả định duy
              trì mức chi lâu dài. Dự báo riêng cho tháng này (tính adstock tồn đọng) nằm ở tab Chiến dịch.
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
      <SimAiPanel lab={lab} getSnapshot={buildAppendixMd} campaignDone={Boolean(report)} />
    </div>
  );
};
