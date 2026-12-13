import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { BookOpen, CalendarRange, ClipboardList, Link2, RotateCcw, Sliders, Tag, TrendingDown } from 'lucide-react';
import { EVENTS, EVENT_MAP, INDUSTRIES, INDUSTRY_MAP, type IndustryId } from '../../../services/pricingPsych/presets';
import {
  clonePlan,
  diagnose,
  effectContributions,
  evaluate,
  isCharm,
  legacyPlan,
  neutralMarket,
  optimizePlan,
  optionLabel,
  runSurvey,
  snap,
  startState,
  tierCurve,
  toCharm,
  toRound,
  type Ctx,
  type Plan,
  type TierIdx,
} from '../../../services/pricingPsych/engine';
import { MONTHS, MONTH_LABELS, buildCampaign, computeOracle, gradeCampaign, monthContext, simulateCampaign, statusQuoValue } from '../../../services/pricingPsych/campaign';
import {
  buyMarketResearchIntel,
  buyQuantHint,
  completeSimCampaign,
  enterSimCampaign,
  exportCapstoneAppendix,
  applyCampaignRules,
  processSectionMd,
  type CampaignFlags,
  type SimGrade,
  type SimLabMeta,
} from '../../../services/simEconomyService';
import { SimBreadcrumbBar, SimActionBar } from '../SimShared';
import { SimAiPanel } from '../ai/SimAiPanel';
import { LineupPanel } from '../pricing/LineupPanel';
import { SurveyPanel, type SurveyState } from '../pricing/SurveyPanel';
import { DemandPanel } from '../pricing/DemandPanel';
import { PricingCampaignPanel, planSummary, type PricingCampaignReport, type PricingCampaignState } from '../pricing/CampaignPanel';
import { PricingTheoryPanel } from '../pricing/TheoryPanel';
import type { Mission } from '../budget/TheoryPanel';
import { fmtM, fmtPct } from '../budget/format';
import { fmtPrice } from '../pricing/format';

type TabId = 'lineup' | 'survey' | 'demand' | 'campaign' | 'theory';

const TABS: { id: TabId; label: string; icon: React.ReactNode }[] = [
  { id: 'lineup', label: 'Bảng giá & tâm lý', icon: <Tag className="w-4 h-4" /> },
  { id: 'survey', label: 'Khảo sát Van Westendorp', icon: <ClipboardList className="w-4 h-4" /> },
  { id: 'demand', label: 'Đường cầu & hòa vốn', icon: <TrendingDown className="w-4 h-4" /> },
  { id: 'campaign', label: 'Chiến dịch 6 tháng', icon: <CalendarRange className="w-4 h-4" /> },
  { id: 'theory', label: 'Lý thuyết & bài tập', icon: <BookOpen className="w-4 h-4" /> },
];

const SANDBOX_EVENTS = EVENTS.filter((e) => ['normal', 'peak', 'megasale', 'slump', 'cost'].includes(e.id));

function templates(id: IndustryId): { id: string; label: string; hint: string; build: () => Plan }[] {
  const ind = INDUSTRY_MAP[id];
  const leg = legacyPlan(ind);
  return [
    { id: 'legacy', label: 'Bảng giá cũ', hint: 'Giá vốn × hệ số, giá tròn, khuyến mãi quanh năm', build: () => leg },
    {
      id: 'nopromo',
      label: 'Bỏ khuyến mãi',
      hint: 'Giữ giá thực trả như cũ nhưng hạ giá niêm yết, không giảm giá nữa',
      build: () => ({
        ...clonePlan(leg),
        promoPct: 0,
        prices: leg.prices.map((p, i) => snap(ind, p * (1 - leg.promoPct / 100), ind.tiers[i].minPrice, ind.tiers[i].maxPrice)) as Plan['prices'],
      }),
    },
    {
      id: 'psych',
      label: 'Đủ bộ tâm lý',
      hint: 'Giá lẻ ở gói thấp, chim mồi đẩy gói giữa, mỏ neo đầu bảng',
      build: () => {
        const p = clonePlan(leg);
        p.promoPct = 0;
        p.prices = [toCharm(ind, leg.prices[0] * 0.95), toCharm(ind, leg.prices[1]), toRound(ind, leg.prices[2] * 0.95)].map((v, i) =>
          Math.min(ind.tiers[i].maxPrice, Math.max(ind.tiers[i].minPrice, v)),
        ) as Plan['prices'];
        p.decoy = { on: true, target: 1, price: snap(ind, p.prices[1] * 1.03) };
        p.anchor = { on: true, price: snap(ind, p.prices[2] * 2.5, ind.anchor.minPrice, ind.anchor.maxPrice) };
        return p;
      },
    },
  ];
}

function readInitial(params: URLSearchParams) {
  const industryId = (INDUSTRY_MAP[params.get('nganh') as IndustryId] ? params.get('nganh') : 'coffee') as IndustryId;
  const ind = INDUSTRY_MAP[industryId];
  const ev = params.get('boi-canh') ?? 'normal';
  const eventId = SANDBOX_EVENTS.some((e) => e.id === ev) ? ev : 'normal';
  const plan = legacyPlan(ind);
  const g = params.get('gia');
  if (g) {
    const v = g.split('-').map(Number);
    v.slice(0, 3).forEach((x, i) => {
      if (Number.isFinite(x) && x > 0) plan.prices[i] = snap(ind, x, ind.tiers[i].minPrice, ind.tiers[i].maxPrice);
    });
  }
  const d = params.get('moi');
  if (d && d !== '0') {
    const [t, p] = d.split('-').map(Number);
    if ((t === 1 || t === 2) && Number.isFinite(p)) plan.decoy = { on: true, target: t, price: snap(ind, p, ind.tiers[t - 1].minPrice, ind.tiers[t].maxPrice) };
  }
  const a = Number(params.get('neo'));
  if (Number.isFinite(a) && a > 0) plan.anchor = { on: true, price: snap(ind, a, ind.anchor.minPrice, ind.anchor.maxPrice) };
  if (params.has('km')) plan.promoPct = Math.min(40, Math.max(0, Math.round((Number(params.get('km')) || 0) / 5) * 5));
  return { industryId, eventId, plan };
}

export const PricingLab: React.FC<{ lab: SimLabMeta }> = ({ lab }) => {
  const [searchParams] = useSearchParams();
  const initial = useMemo(() => readInitial(searchParams), []); // eslint-disable-line react-hooks/exhaustive-deps

  const [industryId, setIndustryId] = useState<IndustryId>(initial.industryId);
  const [eventId, setEventId] = useState(initial.eventId);
  const [plan, setPlan] = useState<Plan>(initial.plan);
  const [tab, setTab] = useState<TabId>('lineup');
  const [survey, setSurvey] = useState<SurveyState | null>(null);
  const [quizSolved, setQuizSolved] = useState(false);
  const [usedOptimizer, setUsedOptimizer] = useState(false);

  const [campaign, setCampaign] = useState<PricingCampaignState | null>(null);
  const [report, setReport] = useState<PricingCampaignReport | null>(null);
  const [computing, setComputing] = useState(false);
  const [intelUnlocked, setIntelUnlocked] = useState(false);
  const [campaignFlags, setCampaignFlags] = useState<CampaignFlags | null>(null);
  const [ruleNote, setRuleNote] = useState('');
  const [notice, setNotice] = useState<{ ok: boolean; msg: string } | null>(null);

  const ind = INDUSTRY_MAP[industryId];
  const mIndex = campaign ? campaign.plans.length : 0;
  const campaignActive = campaign !== null && mIndex < MONTHS;

  const month = useMemo(() => (campaignActive && campaign ? monthContext(ind, campaign.setup, campaign.plans) : null), [campaignActive, campaign, ind]);
  const history = useMemo(
    () => (campaign && campaign.plans.length > 0 ? simulateCampaign(ind, campaign.setup, campaign.plans, campaign.noiseSeed) : null),
    [ind, campaign],
  );

  const baseState = useMemo(() => startState(ind), [ind]);
  const ctx: Ctx = useMemo(() => {
    if (month) return { ind, plan, state: month.state, market: month.market, steady: false };
    return { ind, plan, state: baseState, market: neutralMarket(eventId), steady: true };
  }, [month, ind, plan, baseState, eventId]);

  const outcome = useMemo(() => evaluate(ctx), [ctx]);
  const warnings = useMemo(() => diagnose(ind, plan, outcome), [ind, plan, outcome]);
  const effects = useMemo(() => effectContributions(ctx), [ctx]);
  const legacyOutcome = useMemo(() => evaluate({ ind, plan: legacyPlan(ind), state: baseState, market: neutralMarket(eventId), steady: true }), [ind, baseState, eventId]);
  const optProfit = useMemo(() => (tab === 'theory' ? optimizePlan(ind, neutralMarket(eventId)).profitM : null), [tab, ind, eventId]);

  const changeIndustry = (id: IndustryId) => {
    setIndustryId(id);
    setPlan(legacyPlan(INDUSTRY_MAP[id]));
    setSurvey(null);
    setUsedOptimizer(false);
    setQuizSolved(false);
  };

  const handleStartCampaign = () => {
    const res = enterSimCampaign(lab.slug);
    if (!res.ok) {
      setNotice({ ok: false, msg: res.message });
      return;
    }
    const seed = Math.floor(Math.random() * 1_000_000_000);
    setCampaign({ seed, noiseSeed: seed ^ 0x5bd1e995, setup: buildCampaign(seed), plans: [] });
    setReport(null);
    setCampaignFlags({ optimizer: usedOptimizer, research: intelUnlocked });
    setRuleNote('');
    setPlan(legacyPlan(ind));
    setTab('campaign');
    setNotice({
      ok: true,
      msg: `Đã mở chiến dịch 6 tháng cho ${ind.brandVi}. Bạn bắt đầu từ bảng giá cũ và giá tham chiếu khách đã quen với khuyến mãi ${ind.legacy.promoPct}%. Chỉnh ở tab Bảng giá rồi bấm Chốt tháng 1.`,
    });
  };

  const handleCommit = () => {
    if (!campaign) return;
    const plans = [...campaign.plans, clonePlan(plan)];
    const next = { ...campaign, plans };
    setCampaign(next);
    if (plans.length < MONTHS) {
      const realized = simulateCampaign(ind, next.setup, plans, next.noiseSeed);
      const last = realized.months[realized.months.length - 1];
      setNotice({
        ok: true,
        msg: `Đã chốt ${MONTH_LABELS[plans.length - 1].toLowerCase()}: lợi nhuận thực tế ${fmtM(last.outcome.profitM)}, thị phần ${fmtPct(last.outcome.marketSharePct, 1)}. ${
          MONTH_LABELS[plans.length]
        }: ${EVENT_MAP[next.setup.events[plans.length]].titleVi}.`,
      });
      return;
    }
    setComputing(true);
    window.setTimeout(() => {
      const expected = simulateCampaign(ind, next.setup, plans);
      const realized = simulateCampaign(ind, next.setup, plans, next.noiseSeed);
      const oracle = computeOracle(ind, next.setup);
      const baseM = statusQuoValue(ind, next.setup);
      const ruled = applyCampaignRules(gradeCampaign, expected.valueM, oracle.result.valueM, baseM, campaignFlags ?? { optimizer: usedOptimizer, research: intelUnlocked });
      const { grade, score, capped } = ruled;
      const raw = { score: ruled.rawScore };
      const reward = completeSimCampaign({ labSlug: lab.slug, grade, score });
      setReport({ expected, realized, oracle, baseM, grade, score, rawScore: raw.score, capped, rewardVne: reward.rewardVne });
      setCampaign(null);
      setComputing(false);
      setNotice({ ok: true, msg: [reward.message, ruled.note].filter(Boolean).join(' ') });
      setRuleNote(ruled.note);
    }, 30);
  };

  const handleBuyIntel = () => {
    const res = buyMarketResearchIntel(lab.slug);
    if (!res.ok) {
      setNotice({ ok: false, msg: res.message });
      return;
    }
    setIntelUnlocked(true);
    if (campaignActive) setCampaignFlags((cf) => (cf ? { ...cf, research: true } : cf));
    setNotice({ ok: true, msg: 'Đã mở Nghiên cứu thị trường: tham số độ nhạy giá và cường độ từng hiệu ứng của 4 ngành (tab Lý thuyết) và lịch biến cố chiến dịch.' });
  };

  const handleQuantHint = () => {
    const res = buyQuantHint(lab.slug);
    if (!res.ok) {
      setNotice({ ok: false, msg: res.message });
      return;
    }
    const before = outcome.profitM;
    const opt = optimizePlan(ind, ctx.market, plan);
    setPlan(opt.plan);
    setUsedOptimizer(true);
    setNotice({
      ok: true,
      msg: `Đã đặt bảng giá tham chiếu: lợi nhuận tháng ổn định ${fmtM(before)} → ${fmtM(opt.profitM)}. Hãy giải thích vì sao nó chọn từng mức giá. Lưu ý: dùng gợi ý thì chiến dịch tối đa hạng B.`,
    });
  };

  const handleShare = async () => {
    const params = new URLSearchParams({
      nganh: industryId,
      'boi-canh': eventId,
      gia: plan.prices.join('-'),
      moi: plan.decoy.on ? `${plan.decoy.target}-${plan.decoy.price}` : '0',
      neo: plan.anchor.on ? String(plan.anchor.price) : '0',
      km: String(plan.promoPct),
    });
    const url = `${window.location.origin}/mo-phong-marketing/${lab.slug}?${params.toString()}`;
    try {
      await navigator.clipboard.writeText(url);
      setNotice({ ok: true, msg: 'Đã sao chép link bảng giá. Gửi cho sinh viên để cả lớp bắt đầu từ cùng một điểm.' });
    } catch {
      setNotice({ ok: true, msg: `Link bảng giá: ${url}` });
    }
  };

  const buildAppendixMd = (): string => {
    const o = outcome;
    const md = [
      `# PHỤ LỤC ĐỒ ÁN: CHIẾN LƯỢC GIÁ VÀ ĐỊNH GIÁ TÂM LÝ`,
      ``,
      `## 1. Bối cảnh`,
      `- Ngành: ${ind.titleVi} | Thương hiệu: ${ind.brandVi} | Bối cảnh: ${ctx.market.current.titleVi}`,
      `- ${ind.storyVi}`,
      ``,
      `## 2. Bảng giá đề xuất`,
      `| Lựa chọn | Giá niêm yết | Khách trả | Giá lẻ | Cơ cấu bán |`,
      `|---|---|---|---|---|`,
      ...o.options.map((x, i) => `| ${optionLabel(x)} | ${fmtPrice(x.list)} | ${fmtPrice(x.paid)} | ${isCharm(ind, x.paid) ? 'có' : 'không'} | ${fmtPct(o.mix[i] * 100, 1)} |`),
      `- Khuyến mãi: ${plan.promoPct}% | Đối thủ ${ind.rival.titleVi}: ${fmtPrice(o.rivalPaid)}`,
      ``,
      `## 3. Đóng góp của từng hiệu ứng tâm lý (lợi nhuận tháng)`,
      ...effects.map((e) => `- ${e.titleVi}: ${e.deltaM >= 0 ? '+' : ''}${fmtM(e.deltaM)}`),
      ``,
      `## 4. Kết quả tháng ${ctx.steady ? '(giá tham chiếu đã thích nghi)' : ''}`,
      `- Doanh thu ${fmtM(o.revenueM)} | Lợi nhuận gộp ${fmtM(o.grossM)} | Lợi nhuận ${fmtM(o.profitM)} (bảng giá cũ: ${fmtM(legacyOutcome.profitM)})`,
      `- Khách trả trung bình ${fmtPrice(o.arpu)} | Thị phần so với đối thủ ${fmtPct(o.marketSharePct, 1)}`,
      ...warnings.map((w) => `- Cảnh báo: ${w.textVi}`),
      ...(survey
        ? [
            ``,
            `## 5. Khảo sát Van Westendorp (${ind.tiers[survey.tier].titleVi}, n = ${survey.result.n})`,
            `- PMC ${fmtPrice(survey.result.pmc ?? 0)} | OPP ${fmtPrice(survey.result.opp ?? 0)} | IPP ${fmtPrice(survey.result.ipp ?? 0)} | PME ${fmtPrice(survey.result.pme ?? 0)}`,
          ]
        : []),
      ...(report
        ? [
            ``,
            `## 6. Chiến dịch 6 tháng: hạng ${report.grade} (${report.score}/100)`,
            `| Tháng | Biến cố | Lợi nhuận | Tham chiếu | Bảng giá của bạn |`,
            `|---|---|---|---|---|`,
            ...report.expected.months.map(
              (m, i) => `| ${m.label} | ${EVENT_MAP[m.eventId].titleVi} | ${fmtM(m.outcome.profitM)} | ${fmtM(report.oracle.result.months[i]?.outcome.profitM ?? 0)} | ${planSummary(ind, m.plan)} |`,
            ),
            `| Giá trị (lợi nhuận + vị thế cuối kỳ) | | ${fmtM(report.expected.valueM)} | ${fmtM(report.oracle.result.valueM)} | Bảng giá cũ: ${fmtM(report.baseM)} |`,
          ]
        : []),
      ``,
      `## Ghi chú phương pháp`,
      `Khách mỗi phân khúc chọn giữa các gói, đối thủ và không mua theo mô hình logit: U = α + w·chất lượng − β·ln(giá/giá quen trả) − η·L(ln(giá/giá tham chiếu)), trong đó L nhân λ khi giá cao hơn tham chiếu (ngại mất). Cộng thêm hiệu ứng giá lẻ (chữ số bên trái), chim mồi, thỏa hiệp và mỏ neo. Giá tham chiếu dịch dần về giá khách đã trả và giá đối thủ. Mốc giá và thuế GTGT theo năm 2026; các tham số khác là giả định giảng dạy.`,
    ].join('\n');
    return (
      md +
      '\n' +
      processSectionMd({
        flags: { optimizer: usedOptimizer, research: intelUnlocked },
        campaignFlags,
        missionsDone: missions.filter((m) => m.done).length,
        missionsTotal: missions.length, quizSolved,
        ruleNote,
      })
    );
  };

  const handleExport = () => {
    const res = exportCapstoneAppendix(lab.slug, `phu-luc-dinh-gia-${industryId}.md`, buildAppendixMd());
    setNotice({ ok: res.ok, msg: res.message });
  };

  const missions: Mission[] = useMemo(() => {
    const vw = survey?.tier === 1 && survey.result.n >= 150 ? survey.result : null;
    const decoyGain = (() => {
      if (!plan.decoy.on) return 0;
      const off = evaluate({ ...ctx, plan: { ...plan, decoy: { ...plan.decoy, on: false } } });
      const t = plan.decoy.target;
      return (outcome.mix[t] - off.mix[t]) * 100;
    })();
    const di = outcome.options.findIndex((x) => x.kind === 'decoy');
    const decoyDominated = di >= 0 && outcome.options[di].paid >= outcome.options[plan.decoy.target].paid * 0.98;
    const ai = outcome.options.findIndex((x) => x.kind === 'anchor');
    const anchorEffect = effects.find((e) => e.id === 'anchor')?.deltaM ?? 0;
    const curve = tab === 'theory' ? tierCurve(ctx, 1 as TierIdx) : null;
    const bestMid = curve ? curve.reduce((a, b) => (b.profitM > a.profitM ? b : a)).price : null;
    return [
      {
        id: 'vw',
        title: 'Đặt giá gói giữa trong khoảng khách chấp nhận',
        detail: `Chạy khảo sát Van Westendorp cho gói ${ind.tiers[1].titleVi} với mẫu từ 150 người, và giá gói đó nằm giữa PMC và PME.`,
        done: vw !== null && vw.pmc !== null && vw.pme !== null && plan.prices[1] >= vw.pmc && plan.prices[1] <= vw.pme,
      },
      {
        id: 'decoy',
        title: 'Thiết kế chim mồi đúng nghĩa',
        detail: 'Chim mồi bị gói mục tiêu lấn át (giá bằng hoặc cao hơn), được chọn dưới 5%, và làm tỷ lệ chọn gói mục tiêu tăng từ 5 điểm % trở lên.',
        done: decoyDominated && outcome.mix[di] < 0.05 && decoyGain >= 5,
      },
      {
        id: 'charm',
        title: 'Dùng giá lẻ đúng chỗ',
        detail: `Gói ${ind.tiers[0].titleVi} dùng giá lẻ có chữ số đầu thay đổi (ví dụ 49.000đ), gói ${ind.tiers[2].titleVi} dùng giá tròn.`,
        done: isCharm(ind, outcome.options[0].paid) && !isCharm(ind, outcome.options[2].paid),
      },
      {
        id: 'anchor',
        title: 'Mỏ neo kéo giá tham chiếu',
        detail: 'Bật mỏ neo, mỏ neo đóng góp dương vào lợi nhuận và được chọn dưới 5%.',
        done: ai >= 0 && anchorEffect > 0 && outcome.mix[ai] < 0.05,
      },
      {
        id: 'promo',
        title: 'Thoát bẫy khuyến mãi',
        detail: 'Không giảm giá thường xuyên (khuyến mãi 0%) mà lợi nhuận tháng ổn định vẫn gấp 1,3 lần bảng giá cũ trở lên.',
        done: plan.promoPct === 0 && ctx.steady && outcome.profitM >= 1.3 * legacyOutcome.profitM,
      },
      {
        id: 'curve',
        title: 'Tìm giá lãi nhất của gói giữa',
        detail: `Giá gói ${ind.tiers[1].titleVi} nằm trong ±5% mức giá lãi nhất của đường lợi nhuận (tab Đường cầu), các yếu tố khác giữ nguyên.`,
        done: bestMid !== null && Math.abs(plan.prices[1] / bestMid - 1) <= 0.05,
      },
      {
        id: 'nearopt',
        title: 'Tự tìm bảng giá gần tối ưu',
        detail: 'Lợi nhuận tháng ổn định đạt ít nhất 92% bảng giá tham chiếu, không dùng nút gợi ý tối ưu.',
        done: !usedOptimizer && optProfit !== null && optProfit > 0 && ctx.steady && outcome.profitM >= 0.92 * optProfit,
      },
      { id: 'quiz', title: 'Tính sản lượng hòa vốn khi giảm giá', detail: 'Làm bài tập bên dưới, sai số tối đa ±1 điểm %.', done: quizSolved },
      {
        id: 'campaign',
        title: 'Hoàn thành chiến dịch 6 tháng hạng A trở lên',
        detail: 'Đạt từ 75/100: thu được ít nhất 75% phần giá trị tăng thêm mà kế hoạch tham chiếu tạo ra so với bảng giá cũ.',
        done: report !== null && (report.grade === 'A' || report.grade === 'S'),
      },
    ];
  }, [survey, plan, ctx, outcome, effects, tab, ind, legacyOutcome, usedOptimizer, optProfit, quizSolved, report]);

  const selectCls = 'w-full px-2.5 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs font-semibold disabled:opacity-60';
  const busy = campaignActive || computing;
  const tpl = templates(industryId);

  return (
    <div className="space-y-6">
      <SimBreadcrumbBar lab={lab} mode={campaignActive ? 'campaign' : 'sandbox'} />
      <SimActionBar
        campaignActive={busy}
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
            {campaignActive ? `Quyết định ${MONTH_LABELS[mIndex].toLowerCase()}` : 'Thiết lập'}
          </h2>

          <label className="block">
            <span className="text-xs font-semibold text-ink-600 block mb-1">Ngành hàng</span>
            <select value={industryId} disabled={busy} onChange={(e) => changeIndustry(e.target.value as IndustryId)} className={selectCls}>
              {INDUSTRIES.map((i) => (
                <option key={i.id} value={i.id}>
                  {i.titleVi}
                </option>
              ))}
            </select>
            <span className="text-[11px] text-ink-500 block mt-1 leading-snug">{ind.insightVi}</span>
          </label>

          {!campaignActive ? (
            <label className="block">
              <span className="text-xs font-semibold text-ink-600 block mb-1">Bối cảnh thị trường</span>
              <select value={eventId} disabled={computing} onChange={(e) => setEventId(e.target.value)} className={selectCls}>
                {SANDBOX_EVENTS.map((e) => (
                  <option key={e.id} value={e.id}>
                    {e.titleVi}
                  </option>
                ))}
              </select>
              <span className="text-[10.5px] text-ink-500 block mt-1 leading-snug">
                {ctx.market.current.descVi} Kết quả tính ở trạng thái ổn định: giá tham chiếu của khách đã thích nghi với bảng giá đang đặt.
              </span>
            </label>
          ) : (
            <div className="rounded-xl bg-brand-50 border border-brand-200 p-2.5 text-[11px] text-brand-900 leading-snug">
              <b>{ctx.market.current.titleVi}</b>. Giá tham chiếu hiện tại: {ind.segments.map((s, i) => `${s.titleVi} ${fmtPrice(outcome.rows[i].refPrice)}`).join(', ')}.
            </div>
          )}

          <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 text-[11px] space-y-1">
            <div className="flex justify-between">
              <span className="text-ink-600">Bảng giá</span>
              <b className="tabular-nums text-right">{plan.prices.map((p) => fmtPrice(p)).join(' / ')}</b>
            </div>
            <div className="flex justify-between">
              <span className="text-ink-600">Lợi nhuận tháng</span>
              <b className={`tabular-nums ${outcome.profitM >= 0 ? 'text-emerald-700' : 'text-rose-600'}`}>{fmtM(outcome.profitM)}</b>
            </div>
            {!campaignActive && (
              <div className="flex justify-between">
                <span className="text-ink-600">Bảng giá cũ</span>
                <b className="tabular-nums text-ink-700">{fmtM(legacyOutcome.profitM)}</b>
              </div>
            )}
            <div className="flex justify-between">
              <span className="text-ink-600">Khách trả trung bình</span>
              <b className="tabular-nums">{fmtPrice(outcome.arpu)}</b>
            </div>
            <div className="flex justify-between">
              <span className="text-ink-600">Thị phần so với đối thủ</span>
              <b className="tabular-nums">{fmtPct(outcome.marketSharePct, 1)}</b>
            </div>
            {warnings.length > 0 && (
              <button type="button" onClick={() => setTab('lineup')} className="pt-1 text-[11px] font-bold text-amber-700 hover:underline">
                {warnings.length} cảnh báo: xem ở tab Bảng giá
              </button>
            )}
          </div>

          <div className="pt-2 border-t border-slate-200 space-y-1.5">
            <span className="text-xs font-bold text-ink-700 block">Phương án mẫu để bắt đầu</span>
            <div className="grid grid-cols-3 gap-1.5">
              {tpl.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  title={t.hint}
                  onClick={() => {
                    setPlan(t.build());
                    setUsedOptimizer(false);
                  }}
                  className="px-1.5 py-1.5 rounded-lg border border-slate-200 hover:border-brand-500 text-[10.5px] font-bold text-ink-700"
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-2 pt-2 border-t border-slate-200">
            <button
              type="button"
              onClick={() => {
                setPlan(legacyPlan(ind));
                setUsedOptimizer(false);
              }}
              className="px-3 py-2 rounded-xl border border-slate-200 hover:border-brand-500 text-[11px] font-bold text-ink-700 inline-flex items-center justify-center gap-1"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Về bảng giá cũ
            </button>
            {!campaignActive && (
              <button
                type="button"
                onClick={handleShare}
                className="px-3 py-2 rounded-xl border border-slate-200 hover:border-brand-500 text-[11px] font-bold text-ink-700 inline-flex items-center justify-center gap-1"
              >
                <Link2 className="w-3.5 h-3.5" /> Sao chép link bảng giá (cho giảng viên)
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
                  tab === t.id ? 'bg-ink-900 text-white border-ink-900' : 'bg-white text-ink-700 border-slate-200 hover:border-brand-500'
                }`}
              >
                {t.icon}
                {t.label}
                {t.id === 'campaign' && campaignActive && (
                  <span className="ml-1 px-1.5 py-0.5 rounded-md bg-emerald-500 text-white text-[10px]">
                    {mIndex + 1}/{MONTHS}
                  </span>
                )}
              </button>
            ))}
          </div>

          {campaignActive && tab !== 'campaign' && (
            <div className="bg-brand-50 border border-brand-200 rounded-xl px-4 py-2.5 text-xs text-brand-900">
              Đang trong chiến dịch: số liệu dùng bối cảnh {MONTH_LABELS[mIndex].toLowerCase()} ({ctx.market.current.titleVi}) và giá tham chiếu tích lũy từ các tháng trước. Bấm
              Chốt ở tab Chiến dịch 6 tháng.
            </div>
          )}

          {tab === 'lineup' && <LineupPanel ind={ind} plan={plan} outcome={outcome} warnings={warnings} effects={effects} onPlan={setPlan} />}
          {tab === 'survey' && (
            <SurveyPanel
              ind={ind}
              survey={survey}
              prices={plan.prices}
              onRun={(tier, n) => setSurvey({ tier, result: runSurvey(ind, tier, n, Math.floor(Math.random() * 1e9)) })}
              onApply={(tier, price) => {
                const prices = [...plan.prices] as Plan['prices'];
                prices[tier] = snap(ind, price, ind.tiers[tier].minPrice, ind.tiers[tier].maxPrice);
                setPlan({ ...plan, prices });
              }}
            />
          )}
          {tab === 'demand' && <DemandPanel ind={ind} ctx={ctx} onPlan={setPlan} />}
          {tab === 'campaign' && (
            <PricingCampaignPanel
              ind={ind}
              campaign={campaign}
              history={history}
              preview={campaignActive ? outcome : null}
              monthState={month?.state ?? null}
              intelUnlocked={intelUnlocked}
              computing={computing}
              report={report}
              onStart={handleStartCampaign}
              onCommit={handleCommit}
            />
          )}
          {tab === 'theory' && (
            <PricingTheoryPanel missions={missions} ind={ind} quizSolved={quizSolved} onQuizSolved={() => setQuizSolved(true)} intelUnlocked={intelUnlocked} />
          )}
        </div>
      </div>
      <SimAiPanel lab={lab} getSnapshot={buildAppendixMd} campaignDone={Boolean(report)} />
    </div>
  );
};
