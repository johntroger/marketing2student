import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { BookOpen, CalendarRange, Gavel, Link2, RotateCcw, Sliders, Sprout } from 'lucide-react';
import {
  EVENT_MAP,
  INDUSTRIES,
  INDUSTRY_MAP,
  MARKET_EVENTS,
  MATCH_LABEL,
  type IndustryId,
  type MatchType,
} from '../../../services/semSeo/presets';
import {
  authorityAfter,
  defaultPaid,
  defaultSeo,
  evaluate,
  neutralMarket,
  optimizationCostM,
  optimizeBids,
  seoTrajectory,
  sizeMultOf,
  startAuthority,
  type KeywordPlan,
  type Market,
  type PaidPlan,
  type SemContext,
  type SeoPlan,
} from '../../../services/semSeo/engine';
import {
  QUARTERS,
  QUARTER_LABELS,
  TAIL_MONTHS,
  buildCalendar,
  computeOracle,
  gradeCampaign,
  simulateCampaign,
  zeroPlanValue,
} from '../../../services/semSeo/campaign';
import {
  buyMarketResearchIntel,
  buyQuantHint,
  enterSimCampaign,
  exportCapstoneAppendix,
  type SimGrade,
  type SimLabMeta,
} from '../../../services/simEconomyService';
import { SimBreadcrumbBar, SimActionBar } from '../SimShared';
import { SimAiPanel } from '../ai/SimAiPanel';
import { useSimAutosave, useSimCore } from '../useSimCore';
import { AuctionPanel, type ReportView } from '../semseo/AuctionPanel';
import { SeoPanel } from '../semseo/SeoPanel';
import { SemCampaignPanel, type SemCampaignReport, type SemCampaignState } from '../semseo/CampaignPanel';
import { SemTheoryPanel } from '../semseo/TheoryPanel';
import type { Mission } from '../budget/TheoryPanel';
import { fmtM, fmtNum, fmtPct, fmtVnd, fmtX } from '../budget/format';

type TabId = 'auction' | 'seo' | 'campaign' | 'theory';

const TABS: { id: TabId; label: string; icon: React.ReactNode }[] = [
  { id: 'auction', label: 'Đấu giá từ khóa', icon: <Gavel className="w-4 h-4" /> },
  { id: 'seo', label: 'SEO & GEO', icon: <Sprout className="w-4 h-4" /> },
  { id: 'campaign', label: 'Chiến dịch 4 quý', icon: <CalendarRange className="w-4 h-4" /> },
  { id: 'theory', label: 'Lý thuyết & bài tập', icon: <BookOpen className="w-4 h-4" /> },
];

const MATCH_CODE: Record<MatchType, string> = { exact: 'e', phrase: 'p', broad: 'b' };
const CODE_MATCH: Record<string, MatchType> = { e: 'exact', p: 'phrase', b: 'broad' };

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
const numList = (raw: string | null, n: number): number[] | null => {
  const xs = raw?.split('-').map(Number);
  return xs && xs.length === n && xs.every((x) => Number.isFinite(x) && x >= 0) ? xs : null;
};

function readInitial(params: URLSearchParams) {
  const industryId = (INDUSTRY_MAP[params.get('nganh') as IndustryId] ? params.get('nganh') : 'd2c_beauty') as IndustryId;
  const ind = INDUSTRY_MAP[industryId];
  const eventId = EVENT_MAP[params.get('boi-canh') ?? ''] ? (params.get('boi-canh') as string) : 'normal';
  const paid = defaultPaid(ind);
  const seo = defaultSeo(ind);
  const budget = Number(params.get('ngan-sach'));
  if (params.has('ngan-sach') && Number.isFinite(budget)) paid.budgetM = clamp(Math.round(budget), 0, ind.maxBudgetM);
  const bids = numList(params.get('gia-thau'), ind.keywords.length);
  const on = params.get('bat');
  const match = params.get('khop');
  ind.keywords.forEach((kw, i) => {
    const kp = { ...paid.keywords[kw.id] };
    if (bids) kp.bidVnd = clamp(Math.round(bids[i]), 0, kw.cpcVnd * 5);
    if (on && on.length === ind.keywords.length) kp.on = on[i] === '1';
    if (match && match.length === ind.keywords.length && CODE_MATCH[match[i]]) kp.match = CODE_MATCH[match[i]];
    paid.keywords[kw.id] = kp;
  });
  const strategy = params.get('chien-luoc');
  if (strategy && strategy !== 'tay' && Number.isFinite(Number(strategy))) {
    paid.strategy = 'troas';
    paid.troasPct = clamp(Math.round(Number(strategy)), 150, 1000);
  }
  const qc = Number(params.get('qc'));
  const lp = Number(params.get('lp'));
  if (params.has('qc') && Number.isFinite(qc)) paid.adRelevance = clamp(Math.round(qc), 3, 10);
  if (params.has('lp') && Number.isFinite(lp)) paid.landing = clamp(Math.round(lp), 3, 10);
  if (params.has('tien-ich')) paid.assets = params.get('tien-ich') === '1';
  const content = numList(params.get('noi-dung'), ind.clusters.length);
  if (content) ind.clusters.forEach((c, i) => (seo.contentM[c.id] = clamp(Math.round(content[i]), 0, 30)));
  const links = Number(params.get('lien-ket'));
  const geo = Number(params.get('geo'));
  if (params.has('lien-ket') && Number.isFinite(links)) seo.linksM = clamp(Math.round(links), 0, 20);
  if (params.has('geo') && Number.isFinite(geo)) seo.geo = clamp(Math.round(geo), 0, 10);
  const month = Number(params.get('thang'));
  return {
    industryId,
    eventId,
    paid,
    seo,
    evalMonth: params.has('thang') && Number.isFinite(month) ? clamp(Math.round(month), 1, 24) : 6,
  };
}

const clonePaid = (p: PaidPlan): PaidPlan => ({
  ...p,
  keywords: Object.fromEntries(Object.entries(p.keywords).map(([k, v]) => [k, { ...v }])),
});
const cloneSeo = (s: SeoPlan): SeoPlan => ({ ...s, contentM: { ...s.contentM } });

export const SemSeoLab: React.FC<{ lab: SimLabMeta }> = ({ lab }) => {
  const [searchParams] = useSearchParams();
  const initial = useMemo(() => readInitial(searchParams), []); // eslint-disable-line react-hooks/exhaustive-deps
  const core = useSimCore<SemCampaignState, SemCampaignReport>(lab.slug);
  const { campaign, setCampaign, report, setReport, computing, setComputing, intelUnlocked, ruleNote, usedOptimizer, setUsedOptimizer, notice, setNotice } = core;

  const [industryId, setIndustryId] = useState<IndustryId>(initial.industryId);
  const [eventId, setEventId] = useState<string>(initial.eventId);
  const [paid, setPaid] = useState<PaidPlan>(initial.paid);
  const [seo, setSeo] = useState<SeoPlan>(initial.seo);
  const [evalMonth, setEvalMonth] = useState(initial.evalMonth);
  const [tab, setTab] = useState<TabId>('auction');
  const [selectedKw, setSelectedKw] = useState<string>(INDUSTRY_MAP[initial.industryId].keywords[1].id);
  const [view, setView] = useState<ReportView>('platform');
  const [visitedIncremental, setVisitedIncremental] = useState(false);


  const ind = INDUSTRY_MAP[industryId];
  const qIndex = campaign ? campaign.decisions.length : 0;
  const campaignActive = campaign !== null && qIndex < QUARTERS;
  const activeEventId = campaignActive ? campaign.calendar[qIndex] : eventId;

  // Campaign state so far (expected values drive authority and rival reactions; realized values are shown).
  const history = useMemo(
    () => (campaign && campaign.decisions.length > 0 ? simulateCampaign({ ind, calendar: campaign.calendar, decisions: campaign.decisions }) : null),
    [ind, campaign],
  );
  const realizedHistory = useMemo(
    () =>
      campaign && campaign.decisions.length > 0
        ? simulateCampaign({ ind, calendar: campaign.calendar, decisions: campaign.decisions, noiseSeed: campaign.noiseSeed })
        : null,
    [ind, campaign],
  );

  const auth = useMemo(
    () => (campaignActive ? (history?.finalAuth ?? startAuthority(ind)) : authorityAfter(ind, startAuthority(ind), seo, evalMonth)),
    [campaignActive, history, ind, seo, evalMonth],
  );
  const market: Market = useMemo(
    () =>
      campaignActive
        ? { event: EVENT_MAP[activeEventId], rivalMult: history?.nextRivalMult ?? {}, volNoise: 1, cvrNoise: 1 }
        : neutralMarket(eventId),
    [campaignActive, activeEventId, history, eventId],
  );
  const ctx: SemContext = useMemo(() => ({ ind, paid, seo, auth, market }), [ind, paid, seo, auth, market]);
  const outcome = useMemo(() => evaluate(ctx, { withMarginal: true }), [ctx]);
  const trajectory = useMemo(() => seoTrajectory(ind, paid, seo, neutralMarket(campaignActive ? 'normal' : eventId)), [ind, paid, seo, eventId, campaignActive]);
  const preview = useMemo(
    () =>
      campaignActive && campaign
        ? simulateCampaign({ ind, calendar: campaign.calendar, decisions: [...campaign.decisions, { paid, seo }] }).quarters[qIndex] ?? null
        : null,
    [campaignActive, campaign, ind, paid, seo, qIndex],
  );

  // Reference optimum for the "bid like an economist" mission, computed after inputs settle.
  const [optimalInc, setOptimalInc] = useState<number | null>(null);
  useEffect(() => {
    setOptimalInc(null);
    const t = window.setTimeout(() => {
      const opt = optimizeBids(ctx);
      const o = evaluate({ ...ctx, paid: { ...ctx.paid, strategy: 'manual', budgetM: 1e6, keywords: opt.keywords } });
      setOptimalInc(o.rows.reduce((s, r) => s + r.incProfit, 0));
    }, 250);
    return () => window.clearTimeout(t);
  }, [ctx]);

  useEffect(() => {
    if (view === 'incremental') setVisitedIncremental(true);
  }, [view]);

  const optCost = optimizationCostM(paid, 0, sizeMultOf(ind));

  const updateKeyword = (id: string, patch: Partial<KeywordPlan>) =>
    setPaid((p) => ({ ...p, keywords: { ...p.keywords, [id]: { ...p.keywords[id], ...patch } } }));

  const resetToIndustry = (id: IndustryId) => {
    const next = INDUSTRY_MAP[id];
    setPaid(defaultPaid(next));
    setSeo(defaultSeo(next));
    setSelectedKw(next.keywords[1].id);
    setUsedOptimizer(false);
  };

  const handleStartCampaign = () => {
    const res = enterSimCampaign(lab.slug);
    if (!res.ok) {
      setNotice({ ok: false, msg: res.message });
      return;
    }
    const seed = Math.floor(Math.random() * 1_000_000_000);
    setCampaign({ seed, noiseSeed: seed ^ 0x2545f491, calendar: buildCalendar(seed), decisions: [] });
    core.beginCampaign();
    setTab('campaign');
    setNotice({
      ok: true,
      msg: 'Đã khởi chạy chiến dịch 4 quý. SEO bắt đầu từ độ uy tín ban đầu; mỗi quý chỉnh kế hoạch rồi bấm Chốt.',
    });
  };

  const handleCommit = () => {
    if (!campaign) return;
    const decisions = [...campaign.decisions, { paid: clonePaid(paid), seo: cloneSeo(seo) }];
    const next = { ...campaign, decisions };
    setCampaign(next);
    if (decisions.length < QUARTERS) {
      setNotice({ ok: true, msg: `Đã chốt ${QUARTER_LABELS[decisions.length - 1]}. Bối cảnh mới: ${EVENT_MAP[next.calendar[decisions.length]].titleVi}.` });
      return;
    }
    setComputing(true);
    window.setTimeout(() => {
      const expected = simulateCampaign({ ind, calendar: next.calendar, decisions });
      const realized = simulateCampaign({ ind, calendar: next.calendar, decisions, noiseSeed: next.noiseSeed });
      const oracle = computeOracle(ind, next.calendar);
      const zeroM = zeroPlanValue(ind, next.calendar);
      const ruled = core.gradeAndFinish(gradeCampaign, expected.totalM, oracle.result.totalM, zeroM);
      const { grade, score } = ruled;
      const reward = ruled;
      setReport({ expected, realized, oracle, zeroM, grade, score, rewardVne: reward.rewardVne });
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
      msg: 'Đã mở Nghiên cứu thị trường: giá thầu và QS của đối thủ ở từng phiên đấu giá, tham số từ khóa ở tab Lý thuyết, và toàn bộ lịch biến cố chiến dịch.',
    });
  };

  const handleQuantHint = () => {
    const res = buyQuantHint(lab.slug);
    if (!res.ok) {
      setNotice({ ok: false, msg: res.message });
      return;
    }
    const opt = optimizeBids(ctx);
    const before = outcome.profitM;
    const nextPaid: PaidPlan = { ...paid, strategy: 'manual', keywords: opt.keywords, budgetM: Math.min(ind.maxBudgetM, Math.ceil(opt.costM * 1.1 + 1)) };
    const after = evaluate({ ...ctx, paid: nextPaid }).profitM;
    setPaid(nextPaid);
    setUsedOptimizer(true);
    setNotice({
      ok: true,
      msg: `Đã đặt giá thầu và kiểu đối sánh tối ưu theo lợi nhuận biên: lợi nhuận tháng ${fmtM(before, 1)} → ${fmtM(after, 1)}. Thử giải thích vì sao có từ khóa bị tắt.`,
    });
  };

  const handleShare = async () => {
    const params = new URLSearchParams({
      nganh: industryId,
      'boi-canh': eventId,
      'ngan-sach': String(paid.budgetM),
      'chien-luoc': paid.strategy === 'troas' ? String(paid.troasPct) : 'tay',
      'gia-thau': ind.keywords.map((k) => Math.round(paid.keywords[k.id]?.bidVnd ?? k.cpcVnd)).join('-'),
      bat: ind.keywords.map((k) => (paid.keywords[k.id]?.on ? '1' : '0')).join(''),
      khop: ind.keywords.map((k) => MATCH_CODE[paid.keywords[k.id]?.match ?? 'phrase']).join(''),
      qc: String(paid.adRelevance),
      lp: String(paid.landing),
      'tien-ich': paid.assets ? '1' : '0',
      'noi-dung': ind.clusters.map((c) => seo.contentM[c.id] ?? 0).join('-'),
      'lien-ket': String(seo.linksM),
      geo: String(seo.geo),
      thang: String(evalMonth),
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
    const breakEven = trajectory.find((p) => p.cumNetM >= 0)?.month;
    const md = [
      `# PHỤ LỤC ĐỒ ÁN: ĐẤU THẦU TỪ KHÓA (SEM) VÀ SEO/GEO`,
      ``,
      `## 1. Thiết lập`,
      `- Ngành: ${ind.titleVi} | Bối cảnh: ${EVENT_MAP[activeEventId].titleVi} | Độ uy tín SEO tại tháng ${campaignActive ? `${QUARTER_LABELS[qIndex]} (chiến dịch)` : evalMonth}`,
      `- Ngân sách quảng cáo: ${fmtM(paid.budgetM)}/tháng | Chiến lược: ${paid.strategy === 'troas' ? `Target ROAS ${paid.troasPct}%` : 'CPC thủ công'}`,
      `- Mức liên quan quảng cáo ${paid.adRelevance}/10 | Trang đích ${paid.landing}/10 | Tiện ích: ${paid.assets ? 'có' : 'không'}`,
      `- SEO: ${ind.clusters.map((c) => `${c.titleVi} ${fmtM(seo.contentM[c.id] ?? 0)}`).join(', ')}; liên kết ${fmtM(seo.linksM)}; GEO ${seo.geo}/10`,
      ``,
      `## 2. Kết quả tháng`,
      `- Chi QC ${fmtM(outcome.adSpendM, 1)}; click trả phí ${fmtNum(outcome.paidClicks)}; click tự nhiên ${fmtNum(outcome.orgClicks)} (${fmtPct(outcome.organicShare * 100)})`,
      `- ROAS Google Ads báo cáo ${fmtX(outcome.reportedRoas)} so với ROAS tăng thêm thật ${fmtX(outcome.incrementalRoas)}`,
      `- Lợi nhuận tháng sau mọi chi phí: ${fmtM(outcome.profitM, 1)}; QS trung bình ${outcome.avgQs.toFixed(1)}; mất hiển thị do ngân sách ${fmtPct(outcome.lostBudgetIS * 100)}, do Ad Rank ${fmtPct(outcome.lostRankIS * 100)}`,
      `- Được AI Overviews trích dẫn: ${fmtPct(outcome.aiCitationShare * 100)}; SEO hòa vốn: ${breakEven ? `tháng ${breakEven}` : 'chưa trong 24 tháng'}`,
      ``,
      `## 3. Từng từ khóa`,
      `| Từ khóa | Đối sánh | Max CPC | QS | Hiển thị | Vị trí | CPC TB | Giá trị/click | ROAS báo cáo | % tăng thêm | Lãi tăng thêm | Vị trí tự nhiên |`,
      `|---|---|---|---|---|---|---|---|---|---|---|---|`,
      ...outcome.rows.map(
        (r) =>
          `| ${r.kw.keyword} | ${r.plan.on ? MATCH_LABEL[r.plan.match] : 'tắt'} | ${fmtVnd(r.bidVnd)} | ${r.quality.qs.toFixed(1)} | ${fmtPct(r.impShare * 100)} | ${r.avgPos ? r.avgPos.toFixed(1) : '–'} | ${fmtVnd(r.avgCpc)} | ${fmtVnd(r.valuePerClick)} | ${fmtX(r.reportedRoas)} | ${fmtPct(r.incrementality * 100)} | ${fmtM(r.incProfit / 1e6, 1)} | #${Math.round(r.orgPos)} |`,
      ),
      ...(report
        ? [
            ``,
            `## 4. Chiến dịch 4 quý: hạng ${report.grade} (${report.score}/100)`,
            `| Quý | Bối cảnh | Chi QC | Click tự nhiên | Lợi nhuận | Tham chiếu |`,
            `|---|---|---|---|---|---|`,
            ...report.expected.quarters.map(
              (q, i) =>
                `| ${q.label} | ${EVENT_MAP[q.eventId].titleVi} | ${fmtM(q.adSpendM)} | ${fmtNum(q.orgClicks)} | ${fmtM(q.profitM)} | ${fmtM(report.oracle.result.quarters[i]?.profitM ?? 0)} |`,
            ),
            `| Đuôi ${TAIL_MONTHS} tháng | SEO tích lũy | – | – | ${fmtM(report.expected.tailProfitM)} | ${fmtM(report.oracle.result.tailProfitM)} |`,
          ]
        : []),
      ``,
      `## Ghi chú phương pháp`,
      `Đấu giá giá thứ hai tổng quát với nhiễu bối cảnh, Quality Score 3 thành phần, ngưỡng Ad Rank; CTR tự nhiên theo vị trí, AI Overviews giảm CTR khoảng 58% (Ahrefs 2025); tỷ lệ tăng thêm của quảng cáo theo vị trí tự nhiên (Google Research 2012). Tham số là giả định giảng dạy, không phải dữ liệu doanh nghiệp thật.`,
    ].join('\n');
    return (
      md +
      '\n' +
      core.processMd(missions)
    );
  };

  const handleExport = () => {
    const res = exportCapstoneAppendix(lab.slug, `phu-luc-sem-seo-${industryId}.md`, buildAppendixMd());
    setNotice({ ok: res.ok, msg: res.message });
  };

  const missions: Mission[] = useMemo(() => {
    const active = outcome.rows.filter((r) => r.plan.on);
    const studentInc = outcome.rows.reduce((s, r) => s + r.incProfit, 0);
    const breakEven = trajectory.find((p) => p.cumNetM >= 0)?.month ?? null;
    return [
      {
        id: 'qs',
        title: 'Đưa Quality Score trung bình lên từ 7',
        detail: 'Ít nhất 3 từ khóa đang bật, QS trung bình ≥ 7. Gợi ý: mức liên quan, trang đích, tiện ích, đối sánh hẹp.',
        done: active.length >= 3 && outcome.avgQs >= 7,
      },
      {
        id: 'bid',
        title: 'Đặt giá thầu theo lợi nhuận biên bằng tay',
        detail: 'Lãi tăng thêm từ quảng cáo đạt ít nhất 95% mức tối ưu ở cùng chất lượng quảng cáo, không dùng nút Tối ưu tham chiếu.',
        done: !usedOptimizer && optimalInc !== null && optimalInc > 0 && studentInc >= optimalInc * 0.95,
      },
      {
        id: 'budget',
        title: 'Không để mất hiển thị vì hết ngân sách',
        detail: 'Tỷ lệ hiển thị bị mất do ngân sách dưới 5% khi đang chạy quảng cáo.',
        done: outcome.adSpendM > 0 && outcome.lostBudgetIS < 0.05,
      },
      {
        id: 'incremental',
        title: 'Phát hiện từ khóa “ROAS đẹp nhưng không tạo thêm”',
        detail: 'Chuyển bảng sang chế độ Tăng thêm thật và so sánh với ROAS Google Ads báo cáo, đặc biệt ở từ khóa thương hiệu.',
        done: visitedIncremental,
      },
      {
        id: 'seo',
        title: 'Kế hoạch SEO hòa vốn trong 18 tháng',
        detail: 'Đường lãi ròng tích lũy của SEO ở tab SEO & GEO cắt trục 0 trước tháng 18.',
        done: breakEven !== null && breakEven <= 18,
      },
      {
        id: 'geo',
        title: 'Được AI Overviews trích dẫn từ 30%',
        detail: 'Trên các lượt tìm có AI Overview, trang của bạn được trích dẫn ít nhất 30%.',
        done: outcome.aiCitationShare >= 0.3,
      },
      {
        id: 'campaign',
        title: 'Hoàn thành chiến dịch 4 quý hạng A trở lên',
        detail: 'Đạt từ 75/100: thu được ít nhất 75% giá trị mà kế hoạch tham chiếu tạo ra.',
        done: report !== null && (report.grade === 'A' || report.grade === 'S'),
      },
    ];
  }, [outcome, trajectory, usedOptimizer, optimalInc, visitedIncremental, report]);

  const selectCls = 'w-full px-2.5 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs font-semibold disabled:opacity-60';

  const { banner: resumeBanner } = useSimAutosave({
    slug: lab.slug,
    data: { ...core.coreSave, industryId, eventId, paid, seo, evalMonth, tab, selectedKw, visitedIncremental },
    label: campaign ? `chiến dịch đang chạy (đã chốt ${campaign.decisions.length} kỳ)` : report ? `đã có kết quả chiến dịch, hạng ${report.grade}` : 'đang thử ở Sandbox',
    fromShareLink: [...searchParams.keys()].length > 0,
    apply: (d) => {
      if (d.industryId !== undefined) setIndustryId(d.industryId);
      if (d.eventId !== undefined) setEventId(d.eventId);
      if (d.paid !== undefined) setPaid(d.paid);
      if (d.seo !== undefined) setSeo(d.seo);
      if (d.evalMonth !== undefined) setEvalMonth(d.evalMonth);
      if (d.tab !== undefined) setTab(d.tab);
      if (d.selectedKw !== undefined) setSelectedKw(d.selectedKw);
      if (d.visitedIncremental !== undefined) setVisitedIncremental(d.visitedIncremental);
      core.restoreCore(d);
    },
  });

  return (
    <div className="space-y-6">
      <SimBreadcrumbBar lab={lab} mode={campaignActive ? 'campaign' : 'sandbox'} />
      {resumeBanner}
      <SimActionBar
        campaignActive={campaignActive || computing}
        campaignFinished={report !== null}
        intelUnlocked={intelUnlocked}
        onStartCampaign={handleStartCampaign}
        onBuyIntel={handleBuyIntel}
        onBuyQuantHint={campaignActive ? undefined : handleQuantHint}
        onExportCapstone={handleExport}
        notice={notice}
        gradeResult={report ? { grade: report.grade as SimGrade, score: report.score, note: ruleNote } : null}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <aside className="lg:col-span-4 xl:col-span-3 bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-4 lg:sticky lg:top-20">
          <h2 className="text-sm font-extrabold uppercase tracking-wider text-ink-900 flex items-center gap-2">
            <Sliders className="w-4 h-4 text-brand-600" />
            {campaignActive ? `Quyết định ${QUARTER_LABELS[qIndex]}` : 'Thiết lập kịch bản'}
          </h2>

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
              className={selectCls}
            >
              {INDUSTRIES.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.titleVi}
                </option>
              ))}
            </select>
            <span className="text-[11px] text-ink-500 block mt-1 leading-snug">{ind.insightVi}</span>
          </label>

          <label className="block">
            <span className="text-xs font-semibold text-ink-600 block mb-1">Bối cảnh thị trường</span>
            <select value={activeEventId} disabled={campaignActive || computing} onChange={(e) => setEventId(e.target.value)} className={selectCls}>
              {MARKET_EVENTS.map((ev) => (
                <option key={ev.id} value={ev.id}>
                  {ev.titleVi}
                </option>
              ))}
            </select>
            <span className="text-[11px] text-ink-500 block mt-1 leading-snug">{EVENT_MAP[activeEventId].descVi}</span>
          </label>

          <div className="space-y-1 pt-2 border-t border-slate-100">
            <div className="flex justify-between text-xs font-semibold">
              <span>Ngân sách quảng cáo/tháng</span>
              <span className="text-brand-600 font-bold tabular-nums">{fmtM(paid.budgetM)}</span>
            </div>
            <input
              type="range"
              min={0}
              max={ind.maxBudgetM}
              step={1}
              value={paid.budgetM}
              onChange={(e) => setPaid({ ...paid, budgetM: Number(e.target.value) })}
              className="w-full accent-brand-600"
              aria-label="Ngân sách quảng cáo mỗi tháng"
            />
            <div className="text-[10.5px] text-ink-500">
              Cần {fmtM(outcome.uncappedSpendM, 1)} để chạy hết các từ khóa ở giá thầu hiện tại
              {outcome.budgetScale < 1 ? `: đang mất ${fmtPct(outcome.lostBudgetIS * 100)} hiển thị vì ngân sách.` : '.'}
            </div>
          </div>

          <div className="space-y-2">
            <span className="text-xs font-semibold text-ink-600 block">Chiến lược giá thầu</span>
            <div className="grid grid-cols-2 gap-1.5 text-[11px] font-bold">
              {(['manual', 'troas'] as const).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setPaid({ ...paid, strategy: s })}
                  className={`px-2 py-1.5 rounded-lg border ${paid.strategy === s ? 'bg-ink-900 text-white border-ink-900' : 'border-slate-200 text-ink-700'}`}
                >
                  {s === 'manual' ? 'CPC thủ công' : 'Target ROAS'}
                </button>
              ))}
            </div>
            {paid.strategy === 'troas' && (
              <div className="space-y-1">
                <div className="flex justify-between text-xs font-semibold">
                  <span>ROAS mục tiêu</span>
                  <span className="text-brand-600 tabular-nums">{paid.troasPct}%</span>
                </div>
                <input
                  type="range"
                  min={150}
                  max={1000}
                  step={25}
                  value={paid.troasPct}
                  onChange={(e) => setPaid({ ...paid, troasPct: Number(e.target.value) })}
                  className="w-full accent-brand-600"
                  aria-label="ROAS mục tiêu"
                />
                <div className="text-[10.5px] text-ink-500">
                  Hòa vốn biên gộp khi ROAS = {Math.round(10000 / ind.marginPct)}%. Smart Bidding được cộng 8% tỷ lệ chuyển đổi nhờ tín hiệu
                  thời điểm đấu giá.
                </div>
              </div>
            )}
          </div>

          <div className="pt-2 border-t border-slate-100 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-ink-700">Chất lượng quảng cáo</span>
              <span className="text-[10.5px] text-ink-500">chi phí {fmtM(optCost, 1)}/tháng</span>
            </div>
            {[
              { key: 'adRelevance' as const, label: 'Mức liên quan mẫu quảng cáo', hint: 'Nhóm quảng cáo theo chủ đề, tiêu đề chứa từ khóa' },
              { key: 'landing' as const, label: 'Trải nghiệm trang đích', hint: 'Tốc độ tải, nội dung khớp ý định, dễ chuyển đổi' },
            ].map((s) => (
              <div key={s.key} className="space-y-1">
                <div className="flex justify-between text-xs font-semibold">
                  <span>{s.label}</span>
                  <span className="text-brand-600 tabular-nums">{paid[s.key]}/10</span>
                </div>
                <input
                  type="range"
                  min={3}
                  max={10}
                  value={paid[s.key]}
                  onChange={(e) => setPaid({ ...paid, [s.key]: Number(e.target.value) })}
                  className="w-full accent-brand-600"
                  aria-label={s.label}
                />
                <div className="text-[10.5px] text-ink-500">{s.hint}</div>
              </div>
            ))}
            <label className="flex items-center gap-2 text-xs font-semibold text-ink-700 cursor-pointer">
              <input type="checkbox" checked={paid.assets} onChange={(e) => setPaid({ ...paid, assets: e.target.checked })} className="accent-brand-600" />
              Tiện ích quảng cáo (sitelink, callout, hình ảnh)
            </label>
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
              onClick={() => setTab('seo')}
              className="px-3 py-2 rounded-xl border border-slate-200 hover:border-emerald-500 text-[11px] font-bold text-ink-700 inline-flex items-center justify-center gap-1"
            >
              <Sprout className="w-3.5 h-3.5" /> Kế hoạch SEO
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

          <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 text-[11px] space-y-1">
            <div className="flex justify-between">
              <span className="text-ink-600">Lợi nhuận tháng (sau QC, SEO, tối ưu)</span>
              <b className={`tabular-nums ${outcome.profitM >= 0 ? 'text-emerald-700' : 'text-rose-600'}`}>{fmtM(outcome.profitM, 1)}</b>
            </div>
            <div className="flex justify-between">
              <span className="text-ink-600">{ind.convLabel[0].toUpperCase() + ind.convLabel.slice(1)}/tháng</span>
              <b className="tabular-nums">{fmtNum(outcome.conversions)}</b>
            </div>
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
                  tab === t.id ? 'bg-ink-900 text-white border-ink-900' : 'bg-white text-ink-700 border-slate-200 hover:border-brand-500'
                }`}
              >
                {t.icon}
                {t.label}
                {t.id === 'campaign' && campaignActive && (
                  <span className="ml-1 px-1.5 py-0.5 rounded-md bg-emerald-500 text-white text-[10px]">
                    Q{qIndex + 1}/{QUARTERS}
                  </span>
                )}
              </button>
            ))}
          </div>

          {campaignActive && tab !== 'campaign' && (
            <div className="bg-brand-50 border border-brand-200 rounded-xl px-4 py-2.5 text-xs text-brand-900">
              Đang trong chiến dịch: số liệu dưới đây dùng bối cảnh {QUARTER_LABELS[qIndex]} ({EVENT_MAP[activeEventId].titleVi}), độ uy tín SEO
              và phản ứng giá thầu của đối thủ tích lũy từ các quý trước. Dự báo cả quý nằm ở tab Chiến dịch.
            </div>
          )}

          {tab === 'auction' && (
            <AuctionPanel
              ctx={ctx}
              outcome={outcome}
              selectedId={selectedKw}
              onSelect={setSelectedKw}
              onKeywordChange={updateKeyword}
              view={view}
              onViewChange={setView}
              intelUnlocked={intelUnlocked}
            />
          )}
          {tab === 'seo' && (
            <SeoPanel
              ind={ind}
              seo={seo}
              onSeoChange={setSeo}
              auth={auth}
              outcome={outcome}
              trajectory={trajectory}
              evalMonth={evalMonth}
              onEvalMonthChange={setEvalMonth}
              campaignActive={campaignActive}
            />
          )}
          {tab === 'campaign' && (
            <SemCampaignPanel
              ind={ind}
              campaign={campaign}
              history={realizedHistory}
              preview={preview}
              intelUnlocked={intelUnlocked}
              computing={computing}
              report={report}
              onStart={handleStartCampaign}
              onCommit={handleCommit}
            />
          )}
          {tab === 'theory' && <SemTheoryPanel missions={missions} ind={ind} intelUnlocked={intelUnlocked} />}
        </div>
      </div>
      <SimAiPanel lab={lab} getSnapshot={buildAppendixMd} campaignDone={Boolean(report)} />
    </div>
  );
};
