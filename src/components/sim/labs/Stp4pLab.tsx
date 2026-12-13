import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { BookOpen, CalendarRange, Compass, Layers, Link2, RotateCcw, Sliders, Users } from 'lucide-react';
import {
  CHANNEL_IDS,
  EVENT_MAP,
  INDUSTRIES,
  INDUSTRY_MAP,
  MEDIA_IDS,
  TARGET_MODES,
  eventText,
  eventsFor,
  type IndustryId,
  type TargetMode,
} from '../../../services/stp4p/presets';
import {
  buildMarket,
  evaluate,
  legacyPlan,
  makeEntrant,
  neutralMarket,
  optimizePlan,
  positioningPoints,
  priceCurve,
  snapPrice,
  startState,
  targetSegments,
  type Ctx,
  type Plan,
  type Pos,
} from '../../../services/stp4p/engine';
import {
  QUARTERS,
  QUARTER_LABELS,
  buildCampaign,
  computeOracle,
  gradeCampaign,
  simulateCampaign,
  statusQuoValue,
} from '../../../services/stp4p/campaign';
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
import { SegmentPanel, DEFAULT_WEIGHTS, attractiveness, type CriterionId } from '../stp/SegmentPanel';
import { PositionPanel } from '../stp/PositionPanel';
import { ConsistencyCard, MixPanel } from '../stp/MixPanel';
import { StpCampaignPanel, planSummary, type StpCampaignReport, type StpCampaignState } from '../stp/CampaignPanel';
import { StpTheoryPanel } from '../stp/TheoryPanel';
import type { Mission } from '../budget/TheoryPanel';
import { fmtM, fmtPct, fmtVnd } from '../budget/format';

type TabId = 'segment' | 'position' | 'mix' | 'campaign' | 'theory';

const TABS: { id: TabId; label: string; icon: React.ReactNode }[] = [
  { id: 'segment', label: 'Phân khúc & mục tiêu', icon: <Users className="w-4 h-4" /> },
  { id: 'position', label: 'Định vị', icon: <Compass className="w-4 h-4" /> },
  { id: 'mix', label: 'Phối thức 4P & P&L', icon: <Layers className="w-4 h-4" /> },
  { id: 'campaign', label: 'Chiến dịch 4 quý', icon: <CalendarRange className="w-4 h-4" /> },
  { id: 'theory', label: 'Lý thuyết & bài tập', icon: <BookOpen className="w-4 h-4" /> },
];

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
const half = (v: number) => clamp(Math.round(v * 2) / 2, 0, 10);

function templates(id: IndustryId): { id: string; label: string; hint: string; build: () => Plan }[] {
  const ind = INDUSTRY_MAP[id];
  const cheapest = ind.segments.reduce((a, s, i) => (s.refPriceVnd < ind.segments[a].refPriceVnd ? i : a), 0);
  const richest = ind.segments.reduce((a, s, i) => (s.refPriceVnd > ind.segments[a].refPriceVnd ? i : a), 0);
  return [
    { id: 'legacy', label: 'Chiến lược cũ', hint: 'Phương án đang chạy: đại trà, vị trí trung bình', build: () => legacyPlan(ind) },
    {
      id: 'cheap',
      label: 'Giá rẻ đại trà',
      hint: `Đại trà, giá thấp như ${ind.segments[cheapest].titleVi.toLowerCase()}, phủ kênh truyền thống`,
      build: () => ({
        ...legacyPlan(ind),
        pos: [...ind.segments[cheapest].ideal] as Pos,
        priceVnd: snapPrice(ind, ind.segments[cheapest].refPriceVnd * 0.95),
        cov: { trad: 90, modern: 60, online: 40 },
      }),
    },
    {
      id: 'premium',
      label: 'Ngách cao cấp',
      hint: `Tập trung ${ind.segments[richest].titleVi.toLowerCase()} ở mức giá cao`,
      build: () => ({
        ...legacyPlan(ind),
        targeting: 'focus',
        primary: richest,
        secondary: (richest + 1) % ind.segments.length,
        pos: [...ind.segments[richest].ideal] as Pos,
        priceVnd: snapPrice(ind, ind.segments[richest].refPriceVnd * 1.1),
      }),
    },
  ];
}

function readInitial(params: URLSearchParams) {
  const industryId = (INDUSTRY_MAP[params.get('nganh') as IndustryId] ? params.get('nganh') : 'rtd_tea') as IndustryId;
  const ind = INDUSTRY_MAP[industryId];
  const eventId = EVENT_MAP[params.get('boi-canh') ?? ''] && eventsFor(industryId).some((e) => e.id === params.get('boi-canh')) ? (params.get('boi-canh') as string) : 'normal';
  const plan = legacyPlan(ind);
  const n = ind.segments.length;
  const t = params.get('t');
  if (t) {
    const [m, p, s] = t.split('-');
    if (m && TARGET_MODES[m as TargetMode]) plan.targeting = m as TargetMode;
    plan.primary = clamp(Math.round(Number(p) || 0), 0, n - 1);
    plan.secondary = clamp(Math.round(Number(s) || 0), 0, n - 1);
    if (plan.secondary === plan.primary) plan.secondary = (plan.primary + 1) % n;
  }
  const p = params.get('p');
  if (p) {
    const [x, y] = p.split('-').map(Number);
    if (Number.isFinite(x) && Number.isFinite(y)) plan.pos = [half(x), half(y)];
  }
  if (params.has('gia')) plan.priceVnd = snapPrice(ind, Number(params.get('gia')) || ind.legacy.priceVnd);
  const k = params.get('kenh');
  if (k) {
    const v = k.split('-').map(Number);
    CHANNEL_IDS.forEach((c, i) => {
      if (Number.isFinite(v[i])) plan.cov[c] = clamp(Math.round(v[i] / 5) * 5, 0, 100);
    });
  }
  if (params.has('qc')) plan.promoM = clamp(Math.round((Number(params.get('qc')) || 0) / ind.promoStepM) * ind.promoStepM, 0, ind.promoMaxM);
  const mx = params.get('mix');
  if (mx) {
    const v = mx.split('-').map((x) => clamp(Math.round((Number(x) || 0) / 5) * 5, 0, 100));
    if (v.length === 3 && v.reduce((a, b) => a + b, 0) === 100) MEDIA_IDS.forEach((m, i) => (plan.mix[m] = v[i]));
  }
  return { industryId, eventId, plan };
}

export const Stp4pLab: React.FC<{ lab: SimLabMeta }> = ({ lab }) => {
  const [searchParams] = useSearchParams();
  const initial = useMemo(() => readInitial(searchParams), []); // eslint-disable-line react-hooks/exhaustive-deps

  const [industryId, setIndustryId] = useState<IndustryId>(initial.industryId);
  const [eventId, setEventId] = useState(initial.eventId);
  const [plan, setPlan] = useState<Plan>(initial.plan);
  const [tab, setTab] = useState<TabId>('segment');
  const [weights, setWeights] = useState<Record<CriterionId, number>>(DEFAULT_WEIGHTS);
  const [quizSolved, setQuizSolved] = useState(false);
  const [usedOptimizer, setUsedOptimizer] = useState(false);

  const [campaign, setCampaign] = useState<StpCampaignState | null>(null);
  const [report, setReport] = useState<StpCampaignReport | null>(null);
  const [computing, setComputing] = useState(false);
  const [intelUnlocked, setIntelUnlocked] = useState(false);
  const [campaignFlags, setCampaignFlags] = useState<CampaignFlags | null>(null);
  const [ruleNote, setRuleNote] = useState('');
  const [notice, setNotice] = useState<{ ok: boolean; msg: string } | null>(null);

  const ind = INDUSTRY_MAP[industryId];
  const qIndex = campaign ? campaign.plans.length : 0;
  const campaignActive = campaign !== null && qIndex < QUARTERS;

  const history = useMemo(
    () => (campaign && campaign.plans.length > 0 ? simulateCampaign(ind, campaign.setup, campaign.plans, campaign.noiseSeed) : null),
    [ind, campaign],
  );

  const ctx: Ctx = useMemo(() => {
    if (campaignActive && campaign) {
      let state = history?.finalState ?? startState(ind);
      if (campaign.setup.events[qIndex] === 'entrant' && !state.entrant) {
        // The copycat enters at the position customers currently perceive.
        state = { ...state, entrant: makeEntrant(ind, state.perceived, plan.priceVnd) };
      }
      return { ind, plan, state, market: buildMarket(ind, campaign.setup.events, qIndex), steady: false };
    }
    return { ind, plan, state: startState(ind), market: neutralMarket(ind, eventId), steady: true };
  }, [campaignActive, campaign, history, ind, plan, qIndex, eventId]);

  const outcome = useMemo(() => evaluate(ctx), [ctx]);
  const legacyOutcome = useMemo(
    () => evaluate({ ind, plan: legacyPlan(ind), state: startState(ind), market: neutralMarket(ind, eventId), steady: true }),
    [ind, eventId],
  );
  const optProfit = useMemo(() => (tab === 'theory' ? optimizePlan(ind, neutralMarket(ind, eventId)).profitM : null), [tab, ind, eventId]);

  const att = useMemo(() => attractiveness(ind, weights), [ind, weights]);

  const patchPlan = (patch: Partial<Plan>) => setPlan((p) => ({ ...p, ...patch }));

  const changeIndustry = (id: IndustryId) => {
    setIndustryId(id);
    setPlan(legacyPlan(INDUSTRY_MAP[id]));
    if (!eventsFor(id).some((e) => e.id === eventId)) setEventId('normal');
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
    setCampaign({ seed, noiseSeed: seed ^ 0x5bd1e995, setup: buildCampaign(ind, seed), plans: [] });
    setReport(null);
    setCampaignFlags({ optimizer: usedOptimizer, research: intelUnlocked });
    setRuleNote('');
    setTab('campaign');
    setNotice({
      ok: true,
      msg: `Đã mở chiến dịch 4 quý cho ${ind.brandVi}. Thương hiệu xuất phát từ sản phẩm và nhận thức cũ; phương án bạn đang đặt sẽ áp dụng cho quý 1 (đổi sản phẩm tốn chi phí, khách nhận ra dần). Chỉnh ở các tab rồi bấm Chốt quý 1.`,
    });
  };

  const handleCommit = () => {
    if (!campaign) return;
    const plans = [...campaign.plans, { ...plan, pos: [...plan.pos] as Pos, cov: { ...plan.cov }, mix: { ...plan.mix } }];
    const next = { ...campaign, plans };
    setCampaign(next);
    if (plans.length < QUARTERS) {
      const realized = simulateCampaign(ind, next.setup, plans, next.noiseSeed);
      const last = realized.quarters[realized.quarters.length - 1];
      setNotice({
        ok: true,
        msg: `Đã chốt ${QUARTER_LABELS[plans.length - 1]}: lợi nhuận thực tế ${fmtM(last.outcome.profitM)}, thị phần giá trị ${fmtPct(last.outcome.valueSharePct, 1)}. ${
          QUARTER_LABELS[plans.length]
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
      const { grade, score } = ruled;
      const reward = completeSimCampaign({ labSlug: lab.slug, grade, score });
      setReport({ expected, realized, oracle, baseM, grade, score, rewardVne: reward.rewardVne });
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
    setNotice({ ok: true, msg: 'Đã mở Nghiên cứu thị trường: điểm lý tưởng chính xác, bản đồ nhiệt lợi nhuận ở tab Định vị, tham số 4 ngành và lịch biến cố chiến dịch.' });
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
      msg: `Đã đặt phương án tham chiếu: lợi nhuận quý ổn định ${fmtM(before)} → ${fmtM(opt.profitM)}. Hãy giải thích vì sao nó chọn phân khúc và mức giá này.`,
    });
  };

  const handleShare = async () => {
    const params = new URLSearchParams({
      nganh: industryId,
      'boi-canh': eventId,
      t: `${plan.targeting}-${plan.primary}-${plan.secondary}`,
      p: `${plan.pos[0]}-${plan.pos[1]}`,
      gia: String(plan.priceVnd),
      kenh: CHANNEL_IDS.map((c) => plan.cov[c]).join('-'),
      qc: String(plan.promoM),
      mix: MEDIA_IDS.map((m) => plan.mix[m]).join('-'),
    });
    const url = `${window.location.origin}/mo-phong-marketing/${lab.slug}?${params.toString()}`;
    try {
      await navigator.clipboard.writeText(url);
      setNotice({ ok: true, msg: 'Đã sao chép link phương án. Gửi cho sinh viên để cả lớp bắt đầu từ cùng một điểm.' });
    } catch {
      setNotice({ ok: true, msg: `Link phương án: ${url}` });
    }
  };

  const buildAppendixMd = (): string => {
    const o = outcome;
    const pp = positioningPoints(ind, plan, o.competitors, o.ideals);
    const md = [
      `# PHỤ LỤC ĐỒ ÁN: CHIẾN LƯỢC STP VÀ PHỐI THỨC 4P`,
      ``,
      `## 1. Bối cảnh`,
      `- Ngành: ${ind.titleVi} | Thương hiệu: ${ind.brandVi} | Bối cảnh: ${ctx.market.current.titleVi}`,
      `- ${ind.storyVi}`,
      ``,
      `## 2. Phân khúc và mục tiêu`,
      `| Phân khúc | Nhu cầu/quý | Giá quen trả | Điểm hấp dẫn | Thị phần của bạn |`,
      `|---|---|---|---|---|`,
      ...ind.segments.map((s, i) => `| ${s.titleVi} | ${s.potential.toLocaleString('vi-VN')} ${ind.unitVi} | ${fmtVnd(s.refPriceVnd)} | ${att.scores[i].toFixed(0)} | ${fmtPct(o.rows[i].share * 100, 1)} |`),
      `- Chiến lược mục tiêu: ${TARGET_MODES[plan.targeting].titleVi}${targetSegments(plan).length ? ` (${targetSegments(plan).map((i) => ind.segments[i].titleVi).join(', ')})` : ''}`,
      ``,
      `## 3. Định vị`,
      `- Vị trí: ${ind.attrs[0].titleVi} ${plan.pos[0]}/10, ${ind.attrs[1].titleVi} ${plan.pos[1]}/10 | Đối thủ so sánh: ${pp.rival.titleVi}`,
      `- POP/POD: ${pp.points.map((p) => `${ind.attrs[p.k].titleVi} = ${p.kind === 'pod' ? 'POD' : p.kind === 'pop' ? 'POP' : 'thua đối thủ'}`).join('; ')}`,
      ``,
      `## 4. Phối thức 4P`,
      `- Product: giá vốn ${fmtVnd(o.unitCostVnd)}/${ind.unitVi}`,
      `- Price: ${fmtVnd(plan.priceVnd)}`,
      `- Place: ${CHANNEL_IDS.map((c) => `${ind.channels[c].titleVi} ${plan.cov[c]}%`).join(', ')}`,
      `- Promotion: ${fmtM(plan.promoM)}/quý (đại chúng ${plan.mix.mass}%, số & KOL ${plan.mix.digital}%, tại điểm bán ${plan.mix.trade}%)`,
      `- Độ nhất quán: ${o.consistency.score}/100 (Product ${o.consistency.product}, Price ${o.consistency.price}, Place ${o.consistency.place}, Promotion ${o.consistency.promotion})`,
      ...o.consistency.warnings.map((w) => `  - Cảnh báo: ${w.textVi}`),
      ``,
      `## 5. Kết quả quý ${ctx.steady ? '(trạng thái ổn định)' : ''}`,
      `- Sản lượng ${Math.round(o.units).toLocaleString('vi-VN')} ${ind.unitVi} | Thị phần sản lượng ${fmtPct(o.volumeSharePct, 1)}, giá trị ${fmtPct(o.valueSharePct, 1)}`,
      `- Doanh thu thuần ${fmtM(o.netSalesM)} | Lợi nhuận gộp ${fmtM(o.grossProfitM)} | Lợi nhuận thương hiệu ${fmtM(o.profitM)} (chiến lược cũ: ${fmtM(legacyOutcome.profitM)})`,
      ...(report
        ? [
            ``,
            `## 6. Chiến dịch 4 quý: hạng ${report.grade} (${report.score}/100)`,
            `| Quý | Biến cố | Lợi nhuận | Tham chiếu | Phương án của bạn |`,
            `|---|---|---|---|---|`,
            ...report.expected.quarters.map(
              (q, i) => `| ${q.label} | ${EVENT_MAP[q.eventId].titleVi} | ${fmtM(q.outcome.profitM)} | ${fmtM(report.oracle.result.quarters[i]?.outcome.profitM ?? 0)} | ${planSummary(ind, q.plan)} |`,
            ),
            `| Giá trị (lợi nhuận + vị thế cuối kỳ) | | ${fmtM(report.expected.valueM)} | ${fmtM(report.oracle.result.valueM)} | Chiến lược cũ: ${fmtM(report.baseM)} |`,
          ]
        : []),
      ``,
      `## Ghi chú phương pháp`,
      `Khách mỗi phân khúc chọn giữa các thương hiệu và phương án không mua theo mô hình logit: U = −0,55 × khoảng cách có trọng số tới điểm lý tưởng − β × ln(giá/giá quen trả), nhân với độ nhận biết và độ phủ kênh. Nhận biết theo đường cong chữ S của ngân sách truyền thông; trong chiến dịch, nhận biết và nhận thức thay đổi dần qua các quý. Khoảng giá và biên kênh theo mức phổ biến 2026; các tham số khác là giả định giảng dạy.`,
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
    const res = exportCapstoneAppendix(lab.slug, `phu-luc-stp-4p-${industryId}.md`, buildAppendixMd());
    setNotice({ ok: res.ok, msg: res.message });
  };


  const missions: Mission[] = useMemo(() => {
    const targets = targetSegments(plan);
    const c = outcome.consistency;
    const curve = tab === 'theory' ? priceCurve(ctx) : null;
    const bestPrice = curve ? curve.reduce((a, b) => (b.profitM > a.profitM ? b : a)).price : null;
    const pp = positioningPoints(ind, plan, outcome.competitors, outcome.ideals);
    const whitespace = targets.find((i) => att.facts[i].nearestRivalDist >= 2.5 && outcome.rows[i].share >= 0.25);
    return [
      {
        id: 'matrix',
        title: 'Chọn mục tiêu bằng ma trận hấp dẫn',
        detail: 'Không chọn đại trà, và phân khúc chính đứng top 2 theo ma trận với trọng số của chính bạn (tab Phân khúc).',
        done: plan.targeting !== 'mass' && att.rank[plan.primary] <= 2,
      },
      {
        id: 'whitespace',
        title: 'Tìm khoảng trống thị trường',
        detail: 'Nhắm một phân khúc mà đối thủ gần nhất cách điểm lý tưởng ít nhất 2,5 điểm, và giành từ 25% thị phần ở đó.',
        done: whitespace !== undefined,
      },
      {
        id: 'pod',
        title: 'Có ít nhất một điểm khác biệt (POD)',
        detail: 'Tuyên bố định vị ở tab Định vị có ít nhất một thuộc tính được đánh dấu POD và không thuộc tính nào thua đối thủ.',
        done: pp.points.some((p) => p.kind === 'pod') && pp.points.every((p) => p.kind !== 'pon'),
      },
      {
        id: 'stuck',
        title: 'Thoát khỏi thế mắc kẹt ở giữa',
        detail: 'Không còn cảnh báo mắc kẹt ở giữa và lợi nhuận quý ổn định gấp 3 lần chiến lược cũ trở lên.',
        done: !c.warnings.some((w) => w.id === 'stuck') && outcome.profitM >= 3 * Math.max(1, legacyOutcome.profitM),
      },
      {
        id: 'consistent',
        title: '4P nhất quán với STP',
        detail: 'Độ nhất quán từ 80/100 và không còn cảnh báo nào.',
        done: c.score >= 80 && c.warnings.length === 0,
      },
      {
        id: 'price',
        title: 'Định giá theo giá trị',
        detail: 'Giá nằm trong ±7% mức giá lãi nhất của đường cong lợi nhuận theo giá (tab 4P), với các P khác giữ nguyên.',
        done: bestPrice !== null && Math.abs(plan.priceVnd / bestPrice - 1) <= 0.07,
      },
      {
        id: 'nearopt',
        title: 'Tự tìm phương án gần tối ưu',
        detail: 'Lợi nhuận quý ổn định đạt ít nhất 90% phương án tham chiếu, không dùng nút gợi ý tối ưu.',
        done: !usedOptimizer && optProfit !== null && optProfit > 0 && outcome.profitM >= 0.9 * optProfit && ctx.steady,
      },
      { id: 'quiz', title: 'Tính thị phần logit bằng tay', detail: 'Làm bài tập ở mục bên dưới, sai số tối đa ±1,5 điểm %.', done: quizSolved },
      {
        id: 'campaign',
        title: 'Hoàn thành chiến dịch 4 quý hạng A trở lên',
        detail: 'Đạt từ 75/100: thu được ít nhất 75% phần giá trị tăng thêm mà kế hoạch tham chiếu tạo ra so với chiến lược cũ.',
        done: report !== null && (report.grade === 'A' || report.grade === 'S'),
      },
    ];
  }, [plan, outcome, tab, ctx, ind, att, legacyOutcome, usedOptimizer, optProfit, quizSolved, report]);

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
            {campaignActive ? `Quyết định ${QUARTER_LABELS[qIndex]}` : 'Thiết lập'}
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
                {eventsFor(industryId).map((e) => (
                  <option key={e.id} value={e.id}>
                    {e.titleVi}
                  </option>
                ))}
              </select>
              <span className="text-[10.5px] text-ink-500 block mt-1 leading-snug">
                {eventText(ind, ctx.market.current.descVi)} Kết quả tính ở trạng thái ổn định: nhận biết và nhận thức đã bắt kịp phương án.
              </span>
            </label>
          ) : (
            <div className="rounded-xl bg-brand-50 border border-brand-200 p-2.5 text-[11px] text-brand-900 leading-snug">
              <b>{ctx.market.current.titleVi}</b>. Khách đang nhận thức {ind.brandVi} ở ({outcome.perceived[0].toFixed(1)}; {outcome.perceived[1].toFixed(1)}), nhận biết trung bình{' '}
              {fmtPct((ctx.state.awareness.reduce((a, b) => a + b, 0) / ctx.state.awareness.length) * 100)}.
            </div>
          )}

          <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 text-[11px] space-y-1">
            <div className="flex justify-between">
              <span className="text-ink-600">Mục tiêu</span>
              <b className="text-right">
                {plan.targeting === 'mass' ? 'Đại trà' : targetSegments(plan).map((i) => ind.segments[i].titleVi).join(' + ')}
              </b>
            </div>
            <div className="flex justify-between">
              <span className="text-ink-600">Vị trí • giá</span>
              <b className="tabular-nums">
                ({plan.pos[0]}; {plan.pos[1]}) • {fmtVnd(plan.priceVnd)}
              </b>
            </div>
            <div className="flex justify-between">
              <span className="text-ink-600">Lợi nhuận quý</span>
              <b className={`tabular-nums ${outcome.profitM >= 0 ? 'text-emerald-700' : 'text-rose-600'}`}>{fmtM(outcome.profitM)}</b>
            </div>
            {!campaignActive && (
              <div className="flex justify-between">
                <span className="text-ink-600">Chiến lược cũ</span>
                <b className="tabular-nums text-ink-700">{fmtM(legacyOutcome.profitM)}</b>
              </div>
            )}
            <div className="flex justify-between">
              <span className="text-ink-600">Thị phần giá trị</span>
              <b className="tabular-nums">{fmtPct(outcome.valueSharePct, 1)}</b>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 p-3">
            <ConsistencyCard outcome={outcome} compact />
            {outcome.consistency.warnings.length > 0 && (
              <button type="button" onClick={() => setTab('mix')} className="mt-2 text-[11px] font-bold text-amber-700 hover:underline">
                {outcome.consistency.warnings.length} cảnh báo: xem ở tab 4P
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
              <RotateCcw className="w-3.5 h-3.5" /> Về chiến lược cũ
            </button>
            {!campaignActive && (
              <button
                type="button"
                onClick={handleShare}
                className="px-3 py-2 rounded-xl border border-slate-200 hover:border-brand-500 text-[11px] font-bold text-ink-700 inline-flex items-center justify-center gap-1"
              >
                <Link2 className="w-3.5 h-3.5" /> Sao chép link phương án (cho giảng viên)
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
                    {qIndex + 1}/{QUARTERS}
                  </span>
                )}
              </button>
            ))}
          </div>

          {campaignActive && tab !== 'campaign' && (
            <div className="bg-brand-50 border border-brand-200 rounded-xl px-4 py-2.5 text-xs text-brand-900">
              Đang trong chiến dịch: số liệu dùng bối cảnh {QUARTER_LABELS[qIndex]} ({ctx.market.current.titleVi}), nhận biết và nhận thức tích lũy từ các quý trước. Bấm Chốt ở tab
              Chiến dịch 4 quý.
            </div>
          )}

          {tab === 'segment' && (
            <SegmentPanel ind={ind} plan={plan} outcome={outcome} weights={weights} onWeights={setWeights} onTargeting={(p) => patchPlan(p)} />
          )}
          {tab === 'position' && (
            <PositionPanel
              ind={ind}
              plan={plan}
              outcome={outcome}
              ctx={ctx}
              intelUnlocked={intelUnlocked}
              campaignActive={campaignActive}
              onPos={(pos) => patchPlan({ pos })}
            />
          )}
          {tab === 'mix' && <MixPanel ind={ind} plan={plan} outcome={outcome} ctx={ctx} onPlan={patchPlan} />}
          {tab === 'campaign' && (
            <StpCampaignPanel
              ind={ind}
              campaign={campaign}
              history={history}
              preview={campaignActive ? outcome : null}
              intelUnlocked={intelUnlocked}
              computing={computing}
              report={report}
              onStart={handleStartCampaign}
              onCommit={handleCommit}
            />
          )}
          {tab === 'theory' && (
            <StpTheoryPanel missions={missions} ind={ind} quizSolved={quizSolved} onQuizSolved={() => setQuizSolved(true)} intelUnlocked={intelUnlocked} />
          )}
        </div>
      </div>
      <SimAiPanel lab={lab} getSnapshot={buildAppendixMd} campaignDone={Boolean(report)} />
    </div>
  );
};

