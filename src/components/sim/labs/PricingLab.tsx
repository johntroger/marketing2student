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
  enterSimCampaign,
  exportCapstoneAppendix,
  type SimGrade,
  type SimLabMeta,
} from '../../../services/simEconomyService';
import { SimBreadcrumbBar, SimActionBar } from '../SimShared';
import { SimAiPanel } from '../ai/SimAiPanel';
import { SimReportPanel } from '../report/SimReportPanel';
import { useSimAutosave, useSimCore } from '../useSimCore';
import { LineupPanel } from '../pricing/LineupPanel';
import { SurveyPanel, type SurveyState } from '../pricing/SurveyPanel';
import { DemandPanel } from '../pricing/DemandPanel';
import { PricingCampaignPanel, planSummary, type PricingCampaignReport, type PricingCampaignState } from '../pricing/CampaignPanel';
import { PricingTheoryPanel } from '../pricing/TheoryPanel';
import type { Mission } from '../budget/TheoryPanel';
import { fmtM, fmtPct } from '../budget/format';
import { fmtPrice } from '../pricing/format';
import { useTranslation } from '../../../i18n';
import {
  prEventDesc,
  prEventTitle,
  prIndInsight,
  prIndTitle,
  prMonthLabel,
  prSegTitle,
  prTierTitle,
  simL,
} from '../simText';

type TabId = 'lineup' | 'survey' | 'demand' | 'campaign' | 'theory';

const TAB_ITEMS: { id: TabId; label: { vi: string; en: string; zh: string }; icon: React.ReactNode }[] = [
  { id: 'lineup', label: { vi: 'Bảng giá & tâm lý', en: 'Pricing & Psych', zh: '定价与心理' }, icon: <Tag className="w-4 h-4" /> },
  { id: 'survey', label: { vi: 'Khảo sát Van Westendorp', en: 'Van Westendorp', zh: 'Van Westendorp 调研' }, icon: <ClipboardList className="w-4 h-4" /> },
  { id: 'demand', label: { vi: 'Đường cầu & hòa vốn', en: 'Demand & Breakeven', zh: '需求与保本' }, icon: <TrendingDown className="w-4 h-4" /> },
  { id: 'campaign', label: { vi: 'Chiến dịch 6 tháng', en: '6-Month Campaign', zh: '6 个月战役' }, icon: <CalendarRange className="w-4 h-4" /> },
  { id: 'theory', label: { vi: 'Lý thuyết & bài tập', en: 'Theory & Exercises', zh: '理论与练习' }, icon: <BookOpen className="w-4 h-4" /> },
];

const SANDBOX_EVENTS = EVENTS.filter((e) => ['normal', 'peak', 'megasale', 'slump', 'cost'].includes(e.id));

function templates(id: IndustryId): { id: string; label: string; hint: string; build: () => Plan }[] {
  const ind = INDUSTRY_MAP[id];
  const leg = legacyPlan(ind);
  return [
    {
      id: 'legacy',
      label: simL('Bảng giá cũ', 'Legacy', '原定价'),
      hint: simL('Giá vốn × hệ số, giá tròn, khuyến mãi quanh năm', 'Cost-plus, round prices, nonstop promo', '成本加成、取整价格、常年促销'),
      build: () => leg,
    },
    {
      id: 'nopromo',
      label: simL('Bỏ khuyến mãi', 'No promo', '取消促销'),
      hint: simL('Giữ giá thực trả như cũ nhưng hạ giá niêm yết, không giảm giá nữa', 'Lower list price to match net paid price with 0% promo', '下调标价至原实付价并停止打折'),
      build: () => ({
        ...clonePlan(leg),
        promoPct: 0,
        prices: leg.prices.map((p, i) => snap(ind, p * (1 - leg.promoPct / 100), ind.tiers[i].minPrice, ind.tiers[i].maxPrice)) as Plan['prices'],
      }),
    },
    {
      id: 'psych',
      label: simL('Đủ bộ tâm lý', 'Full psych', '心理组合'),
      hint: simL('Giá lẻ ở gói thấp, chim mồi đẩy gói giữa, mỏ neo đầu bảng', 'Charm on entry, decoy on middle, top-end anchor', '低档尾数、中档诱饵、顶格锚点'),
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
  const { tx, lang: language } = useTranslation();
  const [searchParams] = useSearchParams();
  const initial = useMemo(() => readInitial(searchParams), []); // eslint-disable-line react-hooks/exhaustive-deps
  const core = useSimCore<PricingCampaignState, PricingCampaignReport>(lab.slug);
  const { campaign, setCampaign, report, setReport, computing, setComputing, intelUnlocked, ruleNote, usedOptimizer, setUsedOptimizer, notice, setNotice } = core;

  const [industryId, setIndustryId] = useState<IndustryId>(initial.industryId);
  const [eventId, setEventId] = useState(initial.eventId);
  const [plan, setPlan] = useState<Plan>(initial.plan);
  const [tab, setTab] = useState<TabId>('lineup');
  const [survey, setSurvey] = useState<SurveyState | null>(null);
  const [quizSolved, setQuizSolved] = useState(false);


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
    core.beginCampaign();
    setPlan(legacyPlan(ind));
    setTab('campaign');
    setNotice({
      ok: true,
      msg: tx({
        vi: `Đã mở chiến dịch 6 tháng cho ${ind.brandVi}. Bạn bắt đầu từ bảng giá cũ và giá tham chiếu khách đã quen với khuyến mãi ${ind.legacy.promoPct}%. Chỉnh ở tab Bảng giá rồi bấm Chốt tháng 1.`,
        en: `Started 6-month campaign for ${ind.brandVi}. You begin from legacy pricing and reference prices anchored to ${ind.legacy.promoPct}% off. Adjust in Pricing & Psych then commit Month 1.`,
        zh: `已开启 ${ind.brandVi} 的 6 个月战役。品牌从旧定价及习惯了 ${ind.legacy.promoPct}% 折扣的参考价起步，调整后点击确认第 1 月。`,
      }),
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
      const committedLbl = prMonthLabel(plans.length - 1, MONTH_LABELS[plans.length - 1]);
      const nextLbl = prMonthLabel(plans.length, MONTH_LABELS[plans.length]);
      const nextEvTitle = prEventTitle(next.setup.events[plans.length], EVENT_MAP[next.setup.events[plans.length]].titleVi);
      setNotice({
        ok: true,
        msg: tx({
          vi: `Đã chốt ${committedLbl.toLowerCase()}: lợi nhuận thực tế ${fmtM(last.outcome.profitM)}, thị phần ${fmtPct(last.outcome.marketSharePct, 1)}. ${nextLbl}: ${nextEvTitle}.`,
          en: `Committed ${committedLbl}: realized profit ${fmtM(last.outcome.profitM)}, share ${fmtPct(last.outcome.marketSharePct, 1)}. Next (${nextLbl}): ${nextEvTitle}.`,
          zh: `已确认 ${committedLbl}：实际利润 ${fmtM(last.outcome.profitM)}，份额 ${fmtPct(last.outcome.marketSharePct, 1)}。下月（${nextLbl}）：${nextEvTitle}。`,
        }),
      });
      return;
    }
    setComputing(true);
    window.setTimeout(() => {
      const expected = simulateCampaign(ind, next.setup, plans);
      const realized = simulateCampaign(ind, next.setup, plans, next.noiseSeed);
      const oracle = computeOracle(ind, next.setup);
      const baseM = statusQuoValue(ind, next.setup);
      const ruled = core.gradeAndFinish(gradeCampaign, expected.valueM, oracle.result.valueM, baseM);
      const { grade, score, capped } = ruled;
      const raw = { score: ruled.rawScore };
      const reward = ruled;
      setReport({ expected, realized, oracle, baseM, grade, score, rawScore: raw.score, capped, rewardVne: reward.rewardVne });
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
        vi: 'Đã mở Nghiên cứu thị trường: tham số độ nhạy giá và cường độ từng hiệu ứng của 4 ngành (tab Lý thuyết) và lịch biến cố chiến dịch.',
        en: 'Market Research unlocked: elasticities and effect coefficients for all 4 industries (Theory tab) plus the campaign event schedule.',
        zh: '已解锁市场调研：4 大行业弹性与心理效应参数（理论页）及战役事件日程。',
      }),
    });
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
      msg: tx({
        vi: `Đã đặt bảng giá tham chiếu: lợi nhuận tháng ổn định ${fmtM(before)} → ${fmtM(opt.profitM)}. Hãy giải thích vì sao nó chọn từng mức giá. Lưu ý: dùng gợi ý thì chiến dịch tối đa hạng B.`,
        en: `Applied benchmark pricing: steady-state profit ${fmtM(before)} → ${fmtM(opt.profitM)}. Note: using the hint caps campaign grade at B.`,
        zh: `已载入基准定价：稳态月利润 ${fmtM(before)} → ${fmtM(opt.profitM)}。提示：使用优化提示后战役最高评 B 级。`,
      }),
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
      setNotice({
        ok: true,
        msg: tx({
          vi: 'Đã sao chép link bảng giá. Gửi cho sinh viên để cả lớp bắt đầu từ cùng một điểm.',
          en: 'Scenario link copied. Share it so everyone starts from the same baseline.',
          zh: '方案链接已复制，可分享给同学从同一基准起步。',
        }),
      });
    } catch {
      setNotice({ ok: true, msg: `${tx({ vi: 'Link bảng giá', en: 'Scenario link', zh: '方案链接' })}: ${url}` });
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
      core.processMd(missions, quizSolved)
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
    const t0 = prTierTitle(ind.id, 0, ind.tiers[0].titleVi);
    const t1 = prTierTitle(ind.id, 1, ind.tiers[1].titleVi);
    const t2 = prTierTitle(ind.id, 2, ind.tiers[2].titleVi);
    return [
      {
        id: 'vw',
        title: tx({ vi: 'Đặt giá gói giữa trong khoảng khách chấp nhận', en: 'Price middle tier inside acceptable range', zh: '中档定价落入可接受区间' }),
        detail: tx({
          vi: `Chạy khảo sát Van Westendorp cho gói ${ind.tiers[1].titleVi} với mẫu từ 150 người, và giá gói đó nằm giữa PMC và PME.`,
          en: `Run Van Westendorp on ${t1} (n ≥ 150) and keep its price between PMC and PME.`,
          zh: `对「${t1}」运行 n ≥ 150 调研，并使价格位于 PMC 与 PME 之间。`,
        }),
        done: vw !== null && vw.pmc !== null && vw.pme !== null && plan.prices[1] >= vw.pmc && plan.prices[1] <= vw.pme,
      },
      {
        id: 'decoy',
        title: tx({ vi: 'Thiết kế chim mồi đúng nghĩa', en: 'Design an effective decoy', zh: '设计有效诱饵档' }),
        detail: tx({
          vi: 'Chim mồi bị gói mục tiêu lấn át (giá bằng hoặc cao hơn), được chọn dưới 5%, và làm tỷ lệ chọn gói mục tiêu tăng từ 5 điểm % trở lên.',
          en: 'Dominated by target (≥ price), chosen <5%, boosting target choice share by ≥5pp.',
          zh: '被目标压制（价不低于目标），自身占比 <5%，推动目标档占比提升 ≥5pp。',
        }),
        done: decoyDominated && outcome.mix[di] < 0.05 && decoyGain >= 5,
      },
      {
        id: 'charm',
        title: tx({ vi: 'Dùng giá lẻ đúng chỗ', en: 'Apply charm pricing selectively', zh: '合理运用尾数定价' }),
        detail: tx({
          vi: `Gói ${ind.tiers[0].titleVi} dùng giá lẻ có chữ số đầu thay đổi (ví dụ 49.000đ), gói ${ind.tiers[2].titleVi} dùng giá tròn.`,
          en: `Use charm ending on ${t0} and round price on ${t2}.`,
          zh: `「${t0}」采用首位跳变尾数价，「${t2}」采用取整价。`,
        }),
        done: isCharm(ind, outcome.options[0].paid) && !isCharm(ind, outcome.options[2].paid),
      },
      {
        id: 'anchor',
        title: tx({ vi: 'Mỏ neo kéo giá tham chiếu', en: 'Anchor lifts reference price', zh: '锚点拉升参考价' }),
        detail: tx({
          vi: 'Bật mỏ neo, mỏ neo đóng góp dương vào lợi nhuận và được chọn dưới 5%.',
          en: 'Enable anchor, achieve positive profit contribution, and keep its share <5%.',
          zh: '启用锚点，带来正利润贡献且自身占比 <5%。',
        }),
        done: ai >= 0 && anchorEffect > 0 && outcome.mix[ai] < 0.05,
      },
      {
        id: 'promo',
        title: tx({ vi: 'Thoát bẫy khuyến mãi', en: 'Escape the discount trap', zh: '跳出促销陷阱' }),
        detail: tx({
          vi: 'Không giảm giá thường xuyên (khuyến mãi 0%) mà lợi nhuận tháng ổn định vẫn gấp 1,3 lần bảng giá cũ trở lên.',
          en: 'Set promo to 0% while reaching ≥1.3× legacy steady-state profit.',
          zh: '零促销（0%）下稳态月利润仍达原定价 1.3 倍以上。',
        }),
        done: plan.promoPct === 0 && ctx.steady && outcome.profitM >= 1.3 * legacyOutcome.profitM,
      },
      {
        id: 'curve',
        title: tx({ vi: 'Tìm giá lãi nhất của gói giữa', en: 'Hit the middle-tier profit peak', zh: '定位中档利润峰值' }),
        detail: tx({
          vi: `Giá gói ${ind.tiers[1].titleVi} nằm trong ±5% mức giá lãi nhất của đường lợi nhuận (tab Đường cầu), các yếu tố khác giữ nguyên.`,
          en: `Keep ${t1} within ±5% of its profit curve peak (Demand tab).`,
          zh: `使「${t1}」价格位于需求页利润曲线峰值 ±5% 以内。`,
        }),
        done: bestMid !== null && Math.abs(plan.prices[1] / bestMid - 1) <= 0.05,
      },
      {
        id: 'nearopt',
        title: tx({ vi: 'Tự tìm bảng giá gần tối ưu', en: 'Find a near-optimal lineup yourself', zh: '独立找到近优定价' }),
        detail: tx({
          vi: 'Lợi nhuận tháng ổn định đạt ít nhất 92% bảng giá tham chiếu, không dùng nút gợi ý tối ưu.',
          en: 'Reach ≥92% of benchmark steady profit without clicking the hint button.',
          zh: '不使用优化提示达到基准稳态利润 92% 以上。',
        }),
        done: !usedOptimizer && optProfit !== null && optProfit > 0 && ctx.steady && outcome.profitM >= 0.92 * optProfit,
      },
      {
        id: 'quiz',
        title: tx({ vi: 'Tính sản lượng hòa vốn khi giảm giá', en: 'Solve the breakeven volume quiz', zh: '完成降价保本计算题' }),
        detail: tx({
          vi: 'Làm bài tập bên dưới, sai số tối đa ±1 điểm %.',
          en: 'Complete the exercise below within ±1pp.',
          zh: '完成下方计算题，误差不超过 ±1 个百分点。',
        }),
        done: quizSolved,
      },
      {
        id: 'campaign',
        title: tx({ vi: 'Hoàn thành chiến dịch 6 tháng hạng A trở lên', en: 'Finish 6-month campaign with Grade A+', zh: '6 个月战役获 A 及以上' }),
        detail: tx({
          vi: 'Đạt từ 75/100: thu được ít nhất 75% phần giá trị tăng thêm mà kế hoạch tham chiếu tạo ra so với bảng giá cũ.',
          en: 'Score ≥75/100 by capturing ≥75% of the benchmark’s incremental value.',
          zh: '得分 ≥75/100：取得基准方案相对旧定价至少 75% 的增量价值。',
        }),
        done: report !== null && (report.grade === 'A' || report.grade === 'S'),
      },
    ];
  }, [survey, plan, ctx, outcome, effects, tab, ind, legacyOutcome, usedOptimizer, optProfit, quizSolved, report, language]);

  const selectCls = 'w-full px-2.5 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs font-semibold disabled:opacity-60';
  const busy = campaignActive || computing;
  const tpl = templates(industryId);

  const { banner: resumeBanner } = useSimAutosave({
    slug: lab.slug,
    data: { ...core.coreSave, industryId, eventId, plan, tab, survey, quizSolved },
    label: campaign
      ? tx({ vi: `chiến dịch đang chạy (đã chốt ${campaign.plans.length} kỳ)`, en: `campaign active (${campaign.plans.length} committed)`, zh: `战役进行中（已确认 ${campaign.plans.length} 月）` })
      : report
        ? tx({ vi: `đã có kết quả chiến dịch, hạng ${report.grade}`, en: `campaign finished, grade ${report.grade}`, zh: `战役已结束，评级 ${report.grade}` })
        : tx({ vi: 'đang thử ở Sandbox', en: 'exploring in Sandbox', zh: '沙盒演练中' }),
    fromShareLink: [...searchParams.keys()].length > 0,
    apply: (d) => {
      if (d.industryId !== undefined) setIndustryId(d.industryId);
      if (d.eventId !== undefined) setEventId(d.eventId);
      if (d.plan !== undefined) setPlan(d.plan);
      if (d.tab !== undefined) setTab(d.tab);
      if (d.survey !== undefined) setSurvey(d.survey);
      if (d.quizSolved !== undefined) setQuizSolved(d.quizSolved);
      core.restoreCore(d);
    },
  });

  return (
    <div className="space-y-6">
      <SimBreadcrumbBar lab={lab} mode={campaignActive ? 'campaign' : 'sandbox'} />
      {resumeBanner}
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
            {campaignActive
              ? tx({ vi: `Quyết định ${MONTH_LABELS[mIndex].toLowerCase()}`, en: `Decision ${prMonthLabel(mIndex, MONTH_LABELS[mIndex])}`, zh: `${prMonthLabel(mIndex, MONTH_LABELS[mIndex])} 决策` })
              : tx({ vi: 'Thiết lập', en: 'Setup', zh: '参数设置' })}
          </h2>

          <label className="block">
            <span className="text-xs font-semibold text-ink-600 block mb-1">{tx({ vi: 'Ngành hàng', en: 'Industry', zh: '所属行业' })}</span>
            <select value={industryId} disabled={busy} onChange={(e) => changeIndustry(e.target.value as IndustryId)} className={selectCls}>
              {INDUSTRIES.map((i) => (
                <option key={i.id} value={i.id}>
                  {prIndTitle(i.id, i.titleVi)}
                </option>
              ))}
            </select>
            <span className="text-[11px] text-ink-500 block mt-1 leading-snug">{prIndInsight(ind.id, ind.insightVi)}</span>
          </label>

          {!campaignActive ? (
            <label className="block">
              <span className="text-xs font-semibold text-ink-600 block mb-1">{tx({ vi: 'Bối cảnh thị trường', en: 'Market scenario', zh: '市场背景' })}</span>
              <select value={eventId} disabled={computing} onChange={(e) => setEventId(e.target.value)} className={selectCls}>
                {SANDBOX_EVENTS.map((e) => (
                  <option key={e.id} value={e.id}>
                    {prEventTitle(e.id, e.titleVi)}
                  </option>
                ))}
              </select>
              <span className="text-[10.5px] text-ink-500 block mt-1 leading-snug">
                {prEventDesc(ctx.market.current.id, ctx.market.current.descVi)}{' '}
                {tx({
                  vi: 'Kết quả tính ở trạng thái ổn định: giá tham chiếu của khách đã thích nghi với bảng giá đang đặt.',
                  en: 'Evaluated at steady state: reference prices have adapted to your current lineup.',
                  zh: '按稳态测算：顾客参考价已完全适应当前定价。',
                })}
              </span>
            </label>
          ) : (
            <div className="rounded-xl bg-brand-50 border border-brand-200 p-2.5 text-[11px] text-brand-900 leading-snug">
              <b>{prEventTitle(ctx.market.current.id, ctx.market.current.titleVi)}</b>.{' '}
              {tx({ vi: 'Giá tham chiếu hiện tại: ', en: 'Current reference prices: ', zh: '当前参考价：' })}
              {ind.segments.map((s, i) => `${prSegTitle(ind.id, s.id, s.titleVi)} ${fmtPrice(outcome.rows[i].refPrice)}`).join(', ')}.
            </div>
          )}

          <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 text-[11px] space-y-1">
            <div className="flex justify-between gap-2">
              <span className="text-ink-600">{tx({ vi: 'Bảng giá', en: 'Prices', zh: '当前价位' })}</span>
              <b className="tabular-nums text-right">{plan.prices.map((p) => fmtPrice(p)).join(' / ')}</b>
            </div>
            <div className="flex justify-between">
              <span className="text-ink-600">{tx({ vi: 'Lợi nhuận tháng', en: 'Monthly profit', zh: '月度利润' })}</span>
              <b className={`tabular-nums ${outcome.profitM >= 0 ? 'text-emerald-700' : 'text-rose-600'}`}>{fmtM(outcome.profitM)}</b>
            </div>
            {!campaignActive && (
              <div className="flex justify-between">
                <span className="text-ink-600">{tx({ vi: 'Bảng giá cũ', en: 'Legacy profit', zh: '原定价利润' })}</span>
                <b className="tabular-nums text-ink-700">{fmtM(legacyOutcome.profitM)}</b>
              </div>
            )}
            <div className="flex justify-between">
              <span className="text-ink-600">{tx({ vi: 'Khách trả trung bình', en: 'ARPU', zh: '客均实付' })}</span>
              <b className="tabular-nums">{fmtPrice(outcome.arpu)}</b>
            </div>
            <div className="flex justify-between">
              <span className="text-ink-600">{tx({ vi: 'Thị phần so với đối thủ', en: 'Share vs. rival', zh: '相对竞品份额' })}</span>
              <b className="tabular-nums">{fmtPct(outcome.marketSharePct, 1)}</b>
            </div>
            {warnings.length > 0 && (
              <button type="button" onClick={() => setTab('lineup')} className="pt-1 text-[11px] font-bold text-amber-700 hover:underline">
                {tx({
                  vi: `${warnings.length} cảnh báo: xem ở tab Bảng giá`,
                  en: `${warnings.length} warnings: view in Pricing tab`,
                  zh: `${warnings.length} 项警告：前往定价页查看`,
                })}
              </button>
            )}
          </div>

          <div className="pt-2 border-t border-slate-200 space-y-1.5">
            <span className="text-xs font-bold text-ink-700 block">{tx({ vi: 'Phương án mẫu để bắt đầu', en: 'Starter presets', zh: '快捷预设方案' })}</span>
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
              <RotateCcw className="w-3.5 h-3.5" /> {tx({ vi: 'Về bảng giá cũ', en: 'Reset to legacy', zh: '恢复原定价' })}
            </button>
            {!campaignActive && (
              <button
                type="button"
                onClick={handleShare}
                className="px-3 py-2 rounded-xl border border-slate-200 hover:border-brand-500 text-[11px] font-bold text-ink-700 inline-flex items-center justify-center gap-1"
              >
                <Link2 className="w-3.5 h-3.5" /> {tx({ vi: 'Sao chép link bảng giá (cho giảng viên)', en: 'Copy scenario link', zh: '复制方案链接' })}
              </button>
            )}
          </div>
        </aside>

        <div className="lg:col-span-8 xl:col-span-9 space-y-5">
          <div role="tablist" aria-label={tx({ vi: 'Các phần của phòng lab', en: 'Lab sections', zh: '实验室板块' })} className="flex flex-wrap gap-2">
            {TAB_ITEMS.map((t) => (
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
                {tx(t.label)}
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
              {tx({
                vi: `Đang trong chiến dịch: số liệu dùng bối cảnh ${MONTH_LABELS[mIndex].toLowerCase()} (${ctx.market.current.titleVi}) và giá tham chiếu tích lũy từ các tháng trước. Bấm Chốt ở tab Chiến dịch 6 tháng.`,
                en: `Campaign active: metrics reflect ${prMonthLabel(mIndex, MONTH_LABELS[mIndex])} (${prEventTitle(ctx.market.current.id, ctx.market.current.titleVi)}) with carried-over reference prices. Commit in the Campaign tab.`,
                zh: `战役进行中：数据反映 ${prMonthLabel(mIndex, MONTH_LABELS[mIndex])}（${prEventTitle(ctx.market.current.id, ctx.market.current.titleVi)}），并继承前期参考价。请在战役页确认提交。`,
              })}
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
      <SimReportPanel
        getReport={async () => (await import('../report/adapters/pricing')).buildPricingReport(lab, { ctx, campaignActive, report, process: core.processInfo(missions, quizSolved) })}
        campaignDone={Boolean(report)}
        campaignActive={campaignActive}
      />
      <SimAiPanel lab={lab} getSnapshot={buildAppendixMd} campaignDone={Boolean(report)} />
    </div>
  );
};
