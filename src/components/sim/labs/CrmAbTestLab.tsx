import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { BookOpen, CalendarRange, FlaskConical, LineChart, Link2, RotateCcw, Sliders, Users } from 'lucide-react';
import {
  AB_VARIANTS,
  CHANNELS,
  EVENTS,
  EVENT_MAP,
  INDUSTRIES,
  INDUSTRY_MAP,
  SEGMENTS,
  SEGMENT_IDS,
  type ChannelId,
  type IndustryId,
  type SegmentId,
} from '../../../services/crmRetention/presets';
import {
  defaultPlan,
  evaluate,
  neutralMarket,
  optimizePlan,
  planClv,
  project,
  startState,
  zeroPlan,
  type Ctx,
  type Plan,
  type SegmentPlan,
} from '../../../services/crmRetention/engine';
import {
  MONTHS,
  MONTH_LABELS,
  abSetupFor,
  buildCampaign,
  computeOracle,
  gradeCampaign,
  monthMarket,
  simulateCampaign,
  zeroValue,
} from '../../../services/crmRetention/campaign';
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
import { RfmPanel } from '../crm/RfmPanel';
import { ClvPanel } from '../crm/ClvPanel';
import { AbTestPanel, type CampaignAbTest } from '../crm/AbTestPanel';
import { CrmCampaignPanel, planSummary, type CrmCampaignReport, type CrmCampaignState } from '../crm/CampaignPanel';
import { CrmTheoryPanel } from '../crm/TheoryPanel';
import type { Mission } from '../budget/TheoryPanel';
import { fmtM, fmtNum, fmtPct, fmtVnd } from '../budget/format';

type TabId = 'rfm' | 'clv' | 'ab' | 'campaign' | 'theory';

const TABS: { id: TabId; label: string; icon: React.ReactNode }[] = [
  { id: 'rfm', label: 'Kịch bản RFM', icon: <Users className="w-4 h-4" /> },
  { id: 'clv', label: 'CLV & đo lường', icon: <LineChart className="w-4 h-4" /> },
  { id: 'ab', label: 'A/B test', icon: <FlaskConical className="w-4 h-4" /> },
  { id: 'campaign', label: 'Chiến dịch 6 tháng', icon: <CalendarRange className="w-4 h-4" /> },
  { id: 'theory', label: 'Lý thuyết & bài tập', icon: <BookOpen className="w-4 h-4" /> },
];

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

const TEMPLATES: { id: string; label: string; hint: string; build: () => Plan }[] = [
  { id: 'blast', label: 'Gửi đại trà', hint: 'Mọi nhóm: ZNS 3 tin, voucher 10%', build: () => defaultPlan() },
  {
    id: 'vip',
    label: 'Chỉ chăm VIP',
    hint: 'Champions và Loyal: ZNS 3 tin, voucher 10%',
    build: () => {
      const p = zeroPlan();
      p.segments.champions = { channel: 'zns', freq: 3, voucherPct: 10 };
      p.segments.loyal = { channel: 'zns', freq: 3, voucherPct: 10 };
      p.holdoutPct = 10;
      return p;
    },
  },
  {
    id: 'winback',
    label: 'Win-back mạnh',
    hint: 'At Risk và Ngủ đông: SMS 4 tin, voucher 20%',
    build: () => {
      const p = zeroPlan();
      p.segments.atrisk = { channel: 'sms', freq: 4, voucherPct: 20 };
      p.segments.hibernating = { channel: 'sms', freq: 4, voucherPct: 20 };
      p.holdoutPct = 10;
      return p;
    },
  },
];

function encodeSegments(plan: Plan): string {
  return SEGMENT_IDS.map((s) => `${plan.segments[s].channel}-${plan.segments[s].freq}-${plan.segments[s].voucherPct}`).join('.');
}

function readInitial(params: URLSearchParams) {
  const industryId = (INDUSTRY_MAP[params.get('nganh') as IndustryId] ? params.get('nganh') : 'beauty') as IndustryId;
  const eventId = EVENT_MAP[params.get('boi-canh') ?? ''] ? (params.get('boi-canh') as string) : 'normal';
  const plan = defaultPlan();
  const k = params.get('k');
  if (k) {
    const parts = k.split('.');
    SEGMENT_IDS.forEach((s, i) => {
      const [c, f, v] = (parts[i] ?? '').split('-');
      if (CHANNELS[c as ChannelId]) {
        plan.segments[s] = {
          channel: c as ChannelId,
          freq: clamp(Math.round(Number(f) || 0), 0, 8),
          voucherPct: clamp(Math.round((Number(v) || 0) / 5) * 5, 0, 30),
        };
      }
    });
  }
  if (params.has('auto')) plan.automation = params.get('auto') === '1';
  if (params.has('holdout')) plan.holdoutPct = clamp(Math.round((Number(params.get('holdout')) || 0) / 5) * 5, 0, 30);
  return { industryId, eventId, plan };
}

export const CrmAbTestLab: React.FC<{ lab: SimLabMeta }> = ({ lab }) => {
  const [searchParams] = useSearchParams();
  const initial = useMemo(() => readInitial(searchParams), []); // eslint-disable-line react-hooks/exhaustive-deps

  const [industryId, setIndustryId] = useState<IndustryId>(initial.industryId);
  const [eventId, setEventId] = useState(initial.eventId);
  const [plan, setPlan] = useState<Plan>(initial.plan);
  const [tab, setTab] = useState<TabId>('rfm');
  const [quizSolved, setQuizSolved] = useState(false);
  const [usedOptimizer, setUsedOptimizer] = useState(false);
  const [milestones, setMilestones] = useState<{ peeking: boolean; fixedRead: boolean }>({ peeking: false, fixedRead: false });

  const [campaign, setCampaign] = useState<CrmCampaignState | null>(null);
  const [pendingShip, setPendingShip] = useState<boolean | null>(null);
  const [report, setReport] = useState<CrmCampaignReport | null>(null);
  const [computing, setComputing] = useState(false);
  const [intelUnlocked, setIntelUnlocked] = useState(false);
  const [campaignFlags, setCampaignFlags] = useState<CampaignFlags | null>(null);
  const [ruleNote, setRuleNote] = useState('');
  const [notice, setNotice] = useState<{ ok: boolean; msg: string } | null>(null);

  const ind = INDUSTRY_MAP[industryId];
  const mIndex = campaign ? campaign.decisions.length : 0;
  const campaignActive = campaign !== null && mIndex < MONTHS;

  const realizedHistory = useMemo(
    () =>
      campaign && campaign.decisions.length > 0
        ? simulateCampaign({ ind, setup: campaign.setup, decisions: campaign.decisions, noiseSeed: campaign.noiseSeed })
        : null,
    [ind, campaign],
  );

  const ctx: Ctx = useMemo(() => {
    if (campaignActive && campaign) {
      return { ind, plan, state: realizedHistory?.finalState ?? startState(ind), market: monthMarket(campaign.setup, mIndex) };
    }
    return { ind, plan, state: startState(ind), market: neutralMarket(eventId) };
  }, [campaignActive, campaign, ind, plan, realizedHistory, mIndex, eventId]);

  const outcome = useMemo(() => evaluate(ctx), [ctx]);
  const planProj = useMemo(() => project(ind, plan), [ind, plan]);
  const zeroProj = useMemo(() => project(ind, zeroPlan()), [ind]);
  const clvPlan = useMemo(() => planClv(ind, plan), [ind, plan]);
  const clvZero = useMemo(() => planClv(ind, zeroPlan()), [ind]);
  const valueCreated = planProj.valueM - zeroProj.valueM;
  const optValue = useMemo(
    () => (tab === 'theory' ? optimizePlan(ind, { ...defaultPlan(), holdoutPct: plan.holdoutPct }).valueM - zeroProj.valueM : null),
    [tab, ind, plan.holdoutPct, zeroProj],
  );

  const setSegment = (s: SegmentId, patch: Partial<SegmentPlan>) =>
    setPlan((p) => ({ ...p, segments: { ...p.segments, [s]: { ...p.segments[s], ...patch } } }));

  const applyTemplate = (build: () => Plan) => {
    setPlan(build());
    setUsedOptimizer(false);
  };

  const milestone = (id: 'peeking' | 'fixedRead') => setMilestones((m) => (m[id] ? m : { ...m, [id]: true }));

  const handleStartCampaign = () => {
    const res = enterSimCampaign(lab.slug);
    if (!res.ok) {
      setNotice({ ok: false, msg: res.message });
      return;
    }
    const seed = Math.floor(Math.random() * 1_000_000_000);
    setCampaign({ seed, noiseSeed: seed ^ 0x2545f491, setup: buildCampaign(seed), decisions: [] });
    setPendingShip(null);
    setReport(null);
    setCampaignFlags({ optimizer: usedOptimizer, research: intelUnlocked });
    setRuleNote('');
    setTab('campaign');
    setNotice({
      ok: true,
      msg: `Đã mở chiến dịch 6 tháng cho ${ind.titleVi}: ${fmtNum(ind.customers)} khách, ${fmtNum(ind.newPerMonth)} khách mới mỗi tháng. Đặt kịch bản tháng 1 ở tab Kịch bản RFM rồi bấm Chốt.`,
    });
  };

  const handleCommit = () => {
    if (!campaign) return;
    const ab = campaign.setup.ab.find((a) => a.month === mIndex);
    if (ab && pendingShip === null) {
      setTab('ab');
      setNotice({ ok: false, msg: 'Tháng này có A/B test: chọn Triển khai B hoặc Giữ A trước khi chốt.' });
      return;
    }
    const decisions = [...campaign.decisions, { plan: { ...plan, segments: { ...plan.segments } }, ship: ab ? pendingShip === true : false }];
    const next = { ...campaign, decisions };
    setCampaign(next);
    setPendingShip(null);
    if (decisions.length < MONTHS) {
      const realized = simulateCampaign({ ind, setup: next.setup, decisions, noiseSeed: next.noiseSeed });
      const last = realized.months[realized.months.length - 1];
      setNotice({
        ok: true,
        msg: `Đã chốt ${MONTH_LABELS[decisions.length - 1]}: lợi nhuận góp thực tế ${fmtM(last.outcome.profitM, 1)}, lãi tăng thêm ${fmtM(last.outcome.incProfitM, 1)}. ${
          MONTH_LABELS[decisions.length]
        }: ${EVENT_MAP[next.setup.events[decisions.length]].titleVi}.`,
      });
      return;
    }
    setComputing(true);
    window.setTimeout(() => {
      const expected = simulateCampaign({ ind, setup: next.setup, decisions });
      const realized = simulateCampaign({ ind, setup: next.setup, decisions, noiseSeed: next.noiseSeed });
      const graded = simulateCampaign({ ind, setup: next.setup, decisions, noHoldout: true });
      const oracle = computeOracle(ind, next.setup, decisions[0].plan);
      const zeroM = zeroValue(ind, next.setup);
      const ruled = applyCampaignRules(gradeCampaign, graded.valueM, oracle.result.valueM, zeroM, campaignFlags ?? { optimizer: usedOptimizer, research: intelUnlocked });
      const { grade, score } = ruled;
      const reward = completeSimCampaign({ labSlug: lab.slug, grade, score });
      setReport({ expected, realized, graded, oracle, zeroM, grade, score, rewardVne: reward.rewardVne });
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
    setNotice({ ok: true, msg: 'Đã mở Nghiên cứu thị trường: tham số của cả 4 ngành ở tab Lý thuyết và toàn bộ lịch bối cảnh của chiến dịch.' });
  };

  const handleQuantHint = () => {
    const res = buyQuantHint(lab.slug);
    if (!res.ok) {
      setNotice({ ok: false, msg: res.message });
      return;
    }
    const before = valueCreated;
    const opt = optimizePlan(ind, plan);
    setPlan(opt.plan);
    setUsedOptimizer(true);
    setNotice({
      ok: true,
      msg: `Đã đặt kịch bản tham chiếu: giá trị tạo thêm 12 tháng ${fmtM(before)} → ${fmtM(opt.valueM - zeroProj.valueM)}. Thử giải thích vì sao nó không phát voucher cho Champions.`,
    });
  };

  const handleShare = async () => {
    const params = new URLSearchParams({
      nganh: industryId,
      'boi-canh': eventId,
      k: encodeSegments(plan),
      auto: plan.automation ? '1' : '0',
      holdout: String(plan.holdoutPct),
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
    const o = outcome;
    const m = o.measurement;
    const md = [
      `# PHỤ LỤC ĐỒ ÁN: CRM GIỮ CHÂN, RFM VÀ A/B TEST`,
      ``,
      `## 1. Thiết lập`,
      `- Ngành: ${ind.titleVi} (${ind.brandVi}) | ${fmtNum(o.activeCustomers)} khách đang hoạt động | AOV ${fmtVnd(ind.aovVnd)}, biên đóng góp ${ind.marginPct}%`,
      `- Bối cảnh: ${ctx.market.event.titleVi} | Automation: ${plan.automation ? `có (${fmtM(ind.automationFeeM)}/tháng)` : 'không'} | Holdout ${plan.holdoutPct}%`,
      ``,
      `## 2. Kịch bản và kết quả theo nhóm RFM (tháng)`,
      `| Nhóm | Số khách | Kênh | Tin/tháng | Voucher | Tự mua | Khi nhận tin | Đơn tăng thêm | Voucher (trợ giá) | Chi phí tin | Lãi tăng thêm | Chặn/hủy | Phân loại |`,
      `|---|---|---|---|---|---|---|---|---|---|---|---|---|`,
      ...o.rows.map(
        (r) =>
          `| ${SEGMENTS[r.id].titleVi} | ${fmtNum(r.count)} | ${r.plan.freq > 0 ? CHANNELS[r.plan.channel].titleVi : 'Không gửi'} | ${r.plan.freq} | ${r.plan.voucherPct}% | ${fmtPct(
            r.baseRate * 100,
            1,
          )} | ${r.plan.freq > 0 ? fmtPct(r.treatedRate * 100, 1) : '–'} | ${fmtNum(r.incBuyers)} | ${r.voucherM.toFixed(1)} (${r.subsidyM.toFixed(1)}) | ${r.msgM.toFixed(
            1,
          )} | ${r.incProfitM.toFixed(1)} | ${fmtPct(r.optOutRate * 100, 1)} | ${r.quadrant} |`,
      ),
      ``,
      `- Lãi tăng thêm tháng: ${fmtM(o.incProfitM, 1)} (sau phí automation ${fmtM(o.automationM)})`,
      `- Doanh thu công cụ gán cho CRM (last-touch): ${fmtM(o.attributedRevenueM)} | Doanh thu tăng thêm thật: ${fmtM(o.incRevenueM)}`,
      ...(m
        ? [
            `- Holdout ${plan.holdoutPct}%: nhóm nhận mua ${fmtPct(m.treatRate * 100, 2)}, đối chứng ${fmtPct(m.holdRate * 100, 2)}, chênh ${m.liftPp.toFixed(2)} điểm (KTC 95%: ${m.ciLowPp.toFixed(
              2,
            )}; ${m.ciHighPp.toFixed(2)})`,
          ]
        : []),
      ``,
      `## 3. Lặp lại 12 tháng`,
      `- Giá trị tạo thêm (lợi nhuận chiết khấu + giá trị tệp khách cuối kỳ): ${fmtM(valueCreated)}`,
      `- Khách hoạt động tháng 12: ${fmtNum(planProj.months[11].active)} (không CRM: ${fmtNum(zeroProj.months[11].active)}) | Chỉ số chờ voucher cuối kỳ ${planProj.endState.dealIndex.toFixed(2)}`,
      `| Nhóm | CLV 12 tháng không CRM | CLV với kịch bản |`,
      `|---|---|---|`,
      ...SEGMENT_IDS.map((s) => `| ${SEGMENTS[s].titleVi} | ${fmtVnd(clvZero[s])} | ${fmtVnd(clvPlan[s])} |`),
      ...(report
        ? [
            ``,
            `## 4. Chiến dịch 6 tháng: hạng ${report.grade} (${report.score}/100)`,
            `| Tháng | Bối cảnh | Lợi nhuận góp | Tham chiếu | Kịch bản của bạn |`,
            `|---|---|---|---|---|`,
            ...report.graded.months.map(
              (mm, i) =>
                `| ${mm.label} | ${EVENT_MAP[mm.eventId].titleVi}${mm.ab ? ` (A/B: ${AB_VARIANTS.find((v) => v.id === mm.ab!.variantId)?.titleVi}, ${mm.decision.ship ? 'triển khai B' : 'giữ A'})` : ''} | ${fmtM(
                  mm.outcome.profitM,
                  1,
                )} | ${fmtM(report.oracle.result.months[i]?.outcome.profitM ?? 0, 1)} | ${planSummary(mm.decision.plan)} |`,
            ),
            `| Giá trị (lợi nhuận + tệp khách) | | ${fmtM(report.graded.valueM)} | ${fmtM(report.oracle.result.valueM)} | Không CRM: ${fmtM(report.zeroM)} |`,
          ]
        : []),
      ``,
      `## Ghi chú phương pháp`,
      `Xác suất mua mỗi tháng theo nhóm RFM; phản hồi với tin nhắn theo đường bão hòa 1 − e^(−số tin hiệu quả/1,5), khuếch đại bởi voucher; vượt ngưỡng chịu đựng thì khách mua ít đi và chặn kênh nhiều hơn. Khách dịch chuyển giữa các nhóm theo ma trận Markov tùy việc có mua hay không. Giá ZNS theo bảng giá công khai 2025; các tham số khác là giả định giảng dạy.`,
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
    const res = exportCapstoneAppendix(lab.slug, `phu-luc-crm-${industryId}.md`, buildAppendixMd());
    setNotice({ ok: res.ok, msg: res.message });
  };

  const missions: Mission[] = useMemo(() => {
    const row = (s: SegmentId) => outcome.rows.find((r) => r.id === s)!;
    const ch = row('champions');
    const best = [...outcome.rows].sort((a, b) => b.incProfitM - a.incProfitM)[0];
    const contacted = outcome.rows.filter((r) => r.plan.freq > 0).length;
    return [
      {
        id: 'sure',
        title: 'Chăm Champions mà không trợ giá',
        detail: 'Vẫn gửi tin cho Champions, voucher 0% và lãi tăng thêm của nhóm này dương.',
        done: ch.plan.freq > 0 && ch.plan.voucherPct === 0 && ch.incProfitM > 0,
      },
      {
        id: 'persuadable',
        title: 'Dồn nguồn lực vào nhóm Persuadables',
        detail: 'Nhóm At Risk mang về lãi tăng thêm cao nhất trong 5 nhóm và lớn hơn 0.',
        done: best.id === 'atrisk' && best.incProfitM > 0,
      },
      {
        id: 'sleeping',
        title: 'Không đánh thức “sleeping dogs”',
        detail: 'Gửi cho ít nhất 3 nhóm, không nhóm nào bị xếp Sleeping dogs và tỷ lệ chặn/hủy chung dưới 1,5%/tháng.',
        done: contacted >= 3 && outcome.rows.every((r) => r.quadrant !== 'sleeping') && outcome.optOutPct < 1.5,
      },
      {
        id: 'holdout',
        title: 'Chứng minh CRM tạo thêm đơn bằng holdout',
        detail: 'Holdout từ 5% và khoảng tin cậy 95% của chênh lệch tỷ lệ mua nằm hẳn trên 0 (tab CLV & đo lường).',
        done: plan.holdoutPct >= 5 && outcome.measurement !== null && outcome.measurement.significant,
      },
      {
        id: 'clv',
        title: 'Tự tìm kịch bản gần tối ưu cho 12 tháng',
        detail: 'Giá trị tạo thêm 12 tháng đạt ít nhất 90% mức của kịch bản tham chiếu (cùng holdout), không dùng nút tối ưu.',
        done: !usedOptimizer && optValue !== null && optValue > 0 && valueCreated >= 0.9 * optValue,
      },
      {
        id: 'deal',
        title: 'Không “nghiện voucher”',
        detail: 'Sau 12 tháng chỉ số chờ voucher ≤ 0,30 trong khi giá trị tạo thêm vẫn dương.',
        done: planProj.endState.dealIndex <= 0.3 && valueCreated > 0,
      },
      {
        id: 'fixed',
        title: 'Đọc kết quả A/B ở đúng ngày đủ cỡ mẫu',
        detail: 'Ở tab A/B test, lập kế hoạch có số ngày cần ≤ 28 rồi kéo thanh ngày tới mốc đủ cỡ mẫu.',
        done: milestones.fixedRead,
      },
      {
        id: 'peeking',
        title: 'Đo cái giá của việc nhìn trộm',
        detail: 'Chạy mô phỏng Monte Carlo 1.000 thí nghiệm ở mục 3 của tab A/B test.',
        done: milestones.peeking,
      },
      { id: 'quiz', title: 'Tính đúng cỡ mẫu bằng tay', detail: 'Làm bài tập ở mục bên dưới, sai số tối đa ±8%.', done: quizSolved },
      {
        id: 'campaign',
        title: 'Hoàn thành chiến dịch 6 tháng hạng A trở lên',
        detail: 'Đạt từ 75/100: thu được ít nhất 75% phần giá trị tăng thêm mà kế hoạch tham chiếu tạo ra.',
        done: report !== null && (report.grade === 'A' || report.grade === 'S'),
      },
    ];
  }, [outcome, plan.holdoutPct, usedOptimizer, optValue, valueCreated, planProj, milestones, quizSolved, report]);

  const campaignTest: CampaignAbTest | null = useMemo(() => {
    if (!campaignActive || !campaign) return null;
    const ab = campaign.setup.ab.find((a) => a.month === mIndex);
    if (!ab) return null;
    const v = AB_VARIANTS.find((x) => x.id === ab.variantId)!;
    return { monthLabel: MONTH_LABELS[mIndex], variantTitle: v.titleVi, variantDetail: v.detailVi, setup: abSetupFor(ind, ab), ship: pendingShip, onShip: setPendingShip };
  }, [campaignActive, campaign, mIndex, ind, pendingShip]);

  const selectCls = 'w-full px-2.5 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs font-semibold disabled:opacity-60';
  const busy = campaignActive || computing;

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
            {campaignActive ? `Quyết định ${MONTH_LABELS[mIndex]}` : 'Thiết lập CRM'}
          </h2>

          <label className="block">
            <span className="text-xs font-semibold text-ink-600 block mb-1">Ngành hàng</span>
            <select
              value={industryId}
              disabled={busy}
              onChange={(e) => {
                setIndustryId(e.target.value as IndustryId);
                setUsedOptimizer(false);
              }}
              className={selectCls}
            >
              {INDUSTRIES.map((i) => (
                <option key={i.id} value={i.id}>
                  {i.titleVi}
                </option>
              ))}
            </select>
            <span className="text-[11px] text-ink-500 block mt-1 leading-snug">
              {ind.brandVi}: {fmtNum(ind.customers)} khách, AOV {fmtVnd(ind.aovVnd)}, biên {ind.marginPct}%. {ind.insightVi}
            </span>
          </label>

          {!campaignActive ? (
            <label className="block">
              <span className="text-xs font-semibold text-ink-600 block mb-1">Bối cảnh tháng</span>
              <select value={eventId} disabled={computing} onChange={(e) => setEventId(e.target.value)} className={selectCls}>
                {EVENTS.map((e) => (
                  <option key={e.id} value={e.id}>
                    {e.titleVi}
                  </option>
                ))}
              </select>
              <span className="text-[10.5px] text-ink-500 block mt-1 leading-snug">{ctx.market.event.descVi}</span>
            </label>
          ) : (
            <div className="rounded-xl bg-brand-50 border border-brand-200 p-2.5 text-[11px] text-brand-900 leading-snug">
              <b>{ctx.market.event.titleVi}</b>. {fmtNum(outcome.activeCustomers)} khách hoạt động; đã chặn ZNS {fmtPct(ctx.state.optOut.zns * 100, 1)}, hủy email{' '}
              {fmtPct(ctx.state.optOut.email * 100, 1)}; chỉ số chờ voucher {ctx.state.dealIndex.toFixed(2)}
              {ctx.state.variantLift !== 0 ? `; mẫu tin đã đổi: ${ctx.state.variantLift > 0 ? '+' : ''}${fmtPct(ctx.state.variantLift * 100)} phản hồi` : ''}.
            </div>
          )}

          <div className="pt-2 border-t border-slate-200 space-y-3">
            <label className="flex items-start gap-2 text-xs font-semibold text-ink-700 cursor-pointer">
              <input type="checkbox" checked={plan.automation} onChange={(e) => setPlan((p) => ({ ...p, automation: e.target.checked }))} className="accent-brand-600 mt-0.5" />
              <span>
                Nền tảng marketing automation ({fmtM(ind.automationFeeM)}/tháng)
                <span className="block text-[10.5px] text-ink-500 font-normal">Gửi theo hành vi (sắp hết sản phẩm, bỏ giỏ, sinh nhật): mức chú ý ×1,45, tỷ lệ chặn ×0,8.</span>
              </span>
            </label>
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-semibold">
                <span>Nhóm đối chứng (holdout)</span>
                <span className="text-brand-600 font-bold tabular-nums">{plan.holdoutPct}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={30}
                step={5}
                value={plan.holdoutPct}
                onChange={(e) => setPlan((p) => ({ ...p, holdoutPct: Number(e.target.value) }))}
                className="w-full accent-brand-600"
                aria-label="Nhóm đối chứng"
              />
              <div className="text-[10.5px] text-ink-500">Giữ lại ngẫu nhiên không gửi tin để đo phần tăng thêm thật.</div>
            </div>
          </div>

          <div className="pt-2 border-t border-slate-200 space-y-1.5">
            <span className="text-xs font-bold text-ink-700 block">Kịch bản mẫu để bắt đầu</span>
            <div className="grid grid-cols-3 gap-1.5">
              {TEMPLATES.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  title={t.hint}
                  onClick={() => applyTemplate(t.build)}
                  className="px-1.5 py-1.5 rounded-lg border border-slate-200 hover:border-brand-500 text-[10.5px] font-bold text-ink-700"
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-200">
            <button
              type="button"
              onClick={() => applyTemplate(zeroPlan)}
              className="px-3 py-2 rounded-xl border border-slate-200 hover:border-brand-500 text-[11px] font-bold text-ink-700 inline-flex items-center justify-center gap-1"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Tắt hết tin
            </button>
            <button
              type="button"
              onClick={() => setTab('rfm')}
              className="px-3 py-2 rounded-xl border border-slate-200 hover:border-brand-500 text-[11px] font-bold text-ink-700 inline-flex items-center justify-center gap-1"
            >
              <Users className="w-3.5 h-3.5" /> Sửa 5 nhóm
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
              <span className="text-ink-600">Lãi tăng thêm tháng này</span>
              <b className={`tabular-nums ${outcome.incProfitM >= 0 ? 'text-emerald-700' : 'text-rose-600'}`}>{fmtM(outcome.incProfitM, 1)}</b>
            </div>
            {!campaignActive && (
              <div className="flex justify-between">
                <span className="text-ink-600">Giá trị tạo thêm 12 tháng</span>
                <b className={`tabular-nums ${valueCreated >= 0 ? 'text-emerald-700' : 'text-rose-600'}`}>{fmtM(valueCreated)}</b>
              </div>
            )}
            <div className="flex justify-between">
              <span className="text-ink-600">Chặn / hủy đăng ký</span>
              <b className={`tabular-nums ${outcome.optOutPct > 2.5 ? 'text-rose-600' : ''}`}>{fmtPct(outcome.optOutPct, 1)}</b>
            </div>
            <div className="flex justify-between">
              <span className="text-ink-600">Chi phí tin • voucher</span>
              <b className="tabular-nums">
                {fmtM(outcome.msgM, 1)} • {fmtM(outcome.voucherM, 1)}
              </b>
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
                    {mIndex + 1}/{MONTHS}
                  </span>
                )}
                {t.id === 'ab' && campaignTest && <span className="ml-1 px-1.5 py-0.5 rounded-md bg-amber-500 text-white text-[10px]">cần quyết định</span>}
              </button>
            ))}
          </div>

          {campaignActive && tab !== 'campaign' && (
            <div className="bg-brand-50 border border-brand-200 rounded-xl px-4 py-2.5 text-xs text-brand-900">
              Đang trong chiến dịch: số liệu dùng bối cảnh {MONTH_LABELS[mIndex]} ({ctx.market.event.titleVi}) và tệp khách tích lũy từ các tháng trước. Bấm Chốt ở tab Chiến dịch 6
              tháng.
            </div>
          )}

          {tab === 'rfm' && <RfmPanel ind={ind} outcome={outcome} costMult={ctx.market.event.costMult} onSegment={setSegment} />}
          {tab === 'clv' && (
            <ClvPanel
              plan={planProj}
              zero={zeroProj}
              clvPlan={clvPlan}
              clvZero={clvZero}
              outcome={outcome}
              holdoutPct={plan.holdoutPct}
              onHoldout={(v) => setPlan((p) => ({ ...p, holdoutPct: v }))}
            />
          )}
          {tab === 'ab' && (
            <AbTestPanel
              key={campaignTest ? `c-${campaign?.seed}-${mIndex}` : 'sandbox'}
              defaultDailyPerArm={Math.round(ind.customers * 0.03)}
              campaignTest={campaignTest}
              onMilestone={milestone}
            />
          )}
          {tab === 'campaign' && (
            <CrmCampaignPanel
              campaign={campaign}
              history={realizedHistory}
              preview={campaignActive ? outcome : null}
              intelUnlocked={intelUnlocked}
              computing={computing}
              report={report}
              pendingShip={pendingShip}
              onStart={handleStartCampaign}
              onCommit={handleCommit}
              onOpenAb={() => setTab('ab')}
            />
          )}
          {tab === 'theory' && (
            <CrmTheoryPanel missions={missions} ind={ind} quizSolved={quizSolved} onQuizSolved={() => setQuizSolved(true)} intelUnlocked={intelUnlocked} />
          )}
        </div>
      </div>
      <SimAiPanel lab={lab} getSnapshot={buildAppendixMd} campaignDone={Boolean(report)} />
    </div>
  );
};
