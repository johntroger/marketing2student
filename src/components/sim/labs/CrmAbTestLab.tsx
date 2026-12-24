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
  enterSimCampaign,
  exportCapstoneAppendix,
  type SimGrade,
  type SimLabMeta,
} from '../../../services/simEconomyService';
import { SimBreadcrumbBar, SimActionBar } from '../SimShared';
import { SimAiPanel } from '../ai/SimAiPanel';
import { SimReportPanel } from '../report/SimReportPanel';
import { useSimAutosave, useSimCore } from '../useSimCore';
import { RfmPanel } from '../crm/RfmPanel';
import { ClvPanel } from '../crm/ClvPanel';
import { AbTestPanel, type CampaignAbTest } from '../crm/AbTestPanel';
import { CrmCampaignPanel, planSummary, type CrmCampaignReport, type CrmCampaignState } from '../crm/CampaignPanel';
import { CrmTheoryPanel } from '../crm/TheoryPanel';
import type { Mission } from '../budget/TheoryPanel';
import { fmtM, fmtNum, fmtPct, fmtVnd } from '../budget/format';
import { useTranslation } from '../../../i18n';
import {
  CRM_AB_VARIANTS,
  CRM_INDUSTRY_TEXT,
  crmEventDesc,
  crmEventTitle,
  crmMonthLabel,
} from '../simText';

type TabId = 'rfm' | 'clv' | 'ab' | 'campaign' | 'theory';

const TAB_DEFS: { id: TabId; label: { vi: string; en: string; zh: string }; icon: React.ReactNode }[] = [
  { id: 'rfm', label: { vi: 'Kịch bản RFM', en: 'RFM plan', zh: 'RFM 触达方案' }, icon: <Users className="w-4 h-4" /> },
  { id: 'clv', label: { vi: 'CLV & đo lường', en: 'CLV & lift', zh: 'CLV 与增量' }, icon: <LineChart className="w-4 h-4" /> },
  { id: 'ab', label: { vi: 'A/B test', en: 'A/B testing', zh: 'A/B 测试' }, icon: <FlaskConical className="w-4 h-4" /> },
  { id: 'campaign', label: { vi: 'Chiến dịch 6 tháng', en: '6-month campaign', zh: '6 个月战役' }, icon: <CalendarRange className="w-4 h-4" /> },
  { id: 'theory', label: { vi: 'Lý thuyết & bài tập', en: 'Theory & missions', zh: '理论与任务' }, icon: <BookOpen className="w-4 h-4" /> },
];

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

const TEMPLATE_DEFS: { id: string; label: { vi: string; en: string; zh: string }; hint: { vi: string; en: string; zh: string }; build: () => Plan }[] = [
  { id: 'blast', label: { vi: 'Gửi đại trà', en: 'Blast all', zh: '全量群发' }, hint: { vi: 'Mọi nhóm: ZNS 3 tin, voucher 10%', en: 'All segments: ZNS 3×, 10% voucher', zh: '全分群：ZNS 3 次 + 10% 券' }, build: () => defaultPlan() },
  {
    id: 'vip',
    label: { vi: 'Chỉ chăm VIP', en: 'VIP only', zh: '仅维护 VIP' },
    hint: { vi: 'Champions và Loyal: ZNS 3 tin, voucher 10%', en: 'Champions & Loyal: ZNS 3×, 10% voucher', zh: '核心与忠诚客：ZNS 3 次 + 10% 券' },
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
    label: { vi: 'Win-back mạnh', en: 'Win-back', zh: '强力召回' },
    hint: { vi: 'At Risk và Ngủ đông: SMS 4 tin, voucher 20%', en: 'At Risk & Hibernating: SMS 4×, 20% voucher', zh: '预警与沉睡客：SMS 4 次 + 20% 券' },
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
  const { tx } = useTranslation();
  const [searchParams] = useSearchParams();
  const initial = useMemo(() => readInitial(searchParams), []); // eslint-disable-line react-hooks/exhaustive-deps
  const core = useSimCore<CrmCampaignState, CrmCampaignReport>(lab.slug);
  const { campaign, setCampaign, report, setReport, computing, setComputing, intelUnlocked, ruleNote, usedOptimizer, setUsedOptimizer, notice, setNotice } = core;

  const [industryId, setIndustryId] = useState<IndustryId>(initial.industryId);
  const [eventId, setEventId] = useState(initial.eventId);
  const [plan, setPlan] = useState<Plan>(initial.plan);
  const [tab, setTab] = useState<TabId>('rfm');
  const [quizSolved, setQuizSolved] = useState(false);
  const [milestones, setMilestones] = useState<{ peeking: boolean; fixedRead: boolean }>({ peeking: false, fixedRead: false });

  const [pendingShip, setPendingShip] = useState<boolean | null>(null);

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
    core.beginCampaign();
    setTab('campaign');
    setNotice({
      ok: true,
      msg: tx({
        vi: `Đã mở chiến dịch 6 tháng cho ${ind.titleVi}: ${fmtNum(ind.customers)} khách, ${fmtNum(ind.newPerMonth)} khách mới mỗi tháng. Đặt kịch bản tháng 1 ở tab Kịch bản RFM rồi bấm Chốt.`,
        en: `Started 6-month CRM campaign for ${CRM_INDUSTRY_TEXT[ind.id] ? tx(CRM_INDUSTRY_TEXT[ind.id].title) : ind.titleVi}: ${fmtNum(ind.customers)} customers, ${fmtNum(ind.newPerMonth)} new/mo. Set Month 1 in RFM plan and lock it in.`,
        zh: `已开启 ${CRM_INDUSTRY_TEXT[ind.id] ? tx(CRM_INDUSTRY_TEXT[ind.id].title) : ind.titleVi} 6 个月战役：现有客户 ${fmtNum(ind.customers)}，月增新客 ${fmtNum(ind.newPerMonth)}。请在 RFM 方案页设定第 1 月后锁定。`,
      }),
    });
  };

  const handleCommit = () => {
    if (!campaign) return;
    const ab = campaign.setup.ab.find((a) => a.month === mIndex);
    if (ab && pendingShip === null) {
      setTab('ab');
      setNotice({
        ok: false,
        msg: tx({
          vi: 'Tháng này có A/B test: chọn Triển khai B hoặc Giữ A trước khi chốt.',
          en: 'An A/B test is due this month: pick Ship B or Keep A before locking in.',
          zh: '本月含 A/B 测试决策：锁定前请先选择上线 B 或保留 A。',
        }),
      });
      return;
    }
    const decisions = [...campaign.decisions, { plan: { ...plan, segments: { ...plan.segments } }, ship: ab ? pendingShip === true : false }];
    const next = { ...campaign, decisions };
    setCampaign(next);
    setPendingShip(null);
    if (decisions.length < MONTHS) {
      const realized = simulateCampaign({ ind, setup: next.setup, decisions, noiseSeed: next.noiseSeed });
      const last = realized.months[realized.months.length - 1];
      const nextEvId = next.setup.events[decisions.length];
      setNotice({
        ok: true,
        msg: tx({
          vi: `Đã chốt ${MONTH_LABELS[decisions.length - 1]}: lợi nhuận góp thực tế ${fmtM(last.outcome.profitM, 1)}, lãi tăng thêm ${fmtM(last.outcome.incProfitM, 1)}. ${MONTH_LABELS[decisions.length]}: ${EVENT_MAP[nextEvId].titleVi}.`,
          en: `Locked ${crmMonthLabel(decisions.length - 1, MONTH_LABELS[decisions.length - 1])}: realized profit ${fmtM(last.outcome.profitM, 1)}, incr. ${fmtM(last.outcome.incProfitM, 1)}. Next: ${crmEventTitle(nextEvId, EVENT_MAP[nextEvId].titleVi)}.`,
          zh: `已锁定${crmMonthLabel(decisions.length - 1, MONTH_LABELS[decisions.length - 1])}：实际利润 ${fmtM(last.outcome.profitM, 1)}，增量 ${fmtM(last.outcome.incProfitM, 1)}。下月：${crmEventTitle(nextEvId, EVENT_MAP[nextEvId].titleVi)}。`,
        }),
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
      const ruled = core.gradeAndFinish(gradeCampaign, graded.valueM, oracle.result.valueM, zeroM);
      const { grade, score } = ruled;
      const reward = ruled;
      setReport({ expected, realized, graded, oracle, zeroM, grade, score, rewardVne: reward.rewardVne });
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
        vi: 'Đã mở Nghiên cứu thị trường: tham số của cả 4 ngành ở tab Lý thuyết và toàn bộ lịch bối cảnh của chiến dịch.',
        en: 'Market Research unlocked: all 4 industry parameters under Theory and the full event schedule.',
        zh: '已解锁市场调研：可查看全部 4 个行业参数及完整事件日历。',
      }),
    });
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
      msg: tx({
        vi: `Đã đặt kịch bản tham chiếu: giá trị tạo thêm 12 tháng ${fmtM(before)} → ${fmtM(opt.valueM - zeroProj.valueM)}. Thử giải thích vì sao nó không phát voucher cho Champions.`,
        en: `Applied reference plan: 12-mo incremental value ${fmtM(before)} → ${fmtM(opt.valueM - zeroProj.valueM)}. Try explaining why Champions get 0% vouchers.`,
        zh: `已应用参考方案：12 个月新增价值 ${fmtM(before)} → ${fmtM(opt.valueM - zeroProj.valueM)}。试着分析为何不给核心客发券。`,
      }),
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
      core.processMd(missions, quizSolved)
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
        title: tx({ vi: 'Chăm Champions mà không trợ giá', en: 'Engage Champions without subsidizing', zh: '零补贴维护核心客' }),
        detail: tx({ vi: 'Vẫn gửi tin cho Champions, voucher 0% và lãi tăng thêm của nhóm này dương.', en: 'Contact Champions with 0% voucher and positive incremental profit.', zh: '触达核心客且优惠券 0%，实现正增量利润。' }),
        done: ch.plan.freq > 0 && ch.plan.voucherPct === 0 && ch.incProfitM > 0,
      },
      {
        id: 'persuadable',
        title: tx({ vi: 'Dồn nguồn lực vào nhóm Persuadables', en: 'Focus budget on Persuadables', zh: '聚焦可说服群体 (Persuadables)' }),
        detail: tx({ vi: 'Nhóm At Risk mang về lãi tăng thêm cao nhất trong 5 nhóm và lớn hơn 0.', en: 'At Risk yields the highest positive incremental profit across segments.', zh: '流失预警客群增量利润居 5 大分群之首且 > 0。' }),
        done: best.id === 'atrisk' && best.incProfitM > 0,
      },
      {
        id: 'sleeping',
        title: tx({ vi: 'Không đánh thức “sleeping dogs”', en: 'Do not wake “sleeping dogs”', zh: '切勿唤醒“休眠犬”' }),
        detail: tx({ vi: 'Gửi cho ít nhất 3 nhóm, không nhóm nào bị xếp Sleeping dogs và tỷ lệ chặn/hủy chung dưới 1,5%/tháng.', en: 'Reach ≥3 segments, zero Sleeping dogs, and opt-out rate <1.5%/mo.', zh: '触达 ≥3 分群、无休眠犬且月退订率 < 1.5%。' }),
        done: contacted >= 3 && outcome.rows.every((r) => r.quadrant !== 'sleeping') && outcome.optOutPct < 1.5,
      },
      {
        id: 'holdout',
        title: tx({ vi: 'Chứng minh CRM tạo thêm đơn bằng holdout', en: 'Prove lift via holdout group', zh: '通过对照组证实 CRM 增量' }),
        detail: tx({ vi: 'Holdout từ 5% và khoảng tin cậy 95% của chênh lệch tỷ lệ mua nằm hẳn trên 0 (tab CLV & đo lường).', en: 'Holdout ≥5% with statistically significant positive lift (CLV & lift tab).', zh: '留出 ≥5% 且 95% 置信区间显著为正（见 CLV 页）。' }),
        done: plan.holdoutPct >= 5 && outcome.measurement !== null && outcome.measurement.significant,
      },
      {
        id: 'clv',
        title: tx({ vi: 'Tự tìm kịch bản gần tối ưu cho 12 tháng', en: 'Reach near-optimal 12-mo value manually', zh: '手动逼近 12 个月最优价值' }),
        detail: tx({ vi: 'Giá trị tạo thêm 12 tháng đạt ít nhất 90% mức của kịch bản tham chiếu (cùng holdout), không dùng nút tối ưu.', en: 'Achieve ≥90% of reference 12-mo value without clicking optimizer.', zh: '不使用优化器，达到参考方案 90% 以上价值。' }),
        done: !usedOptimizer && optValue !== null && optValue > 0 && valueCreated >= 0.9 * optValue,
      },
      {
        id: 'deal',
        title: tx({ vi: 'Không “nghiện voucher”', en: 'Avoid voucher addiction', zh: '避免“等券依赖症”' }),
        detail: tx({ vi: 'Sau 12 tháng chỉ số chờ voucher ≤ 0,30 trong khi giá trị tạo thêm vẫn dương.', en: 'End 12-mo deal index ≤0.30 while keeping value created positive.', zh: '12 个月后等券指数 ≤ 0.30 且创造价值为正。' }),
        done: planProj.endState.dealIndex <= 0.3 && valueCreated > 0,
      },
      {
        id: 'fixed',
        title: tx({ vi: 'Đọc kết quả A/B ở đúng ngày đủ cỡ mẫu', en: 'Read A/B test at planned sample size', zh: '在达到计划样本量后再解读 A/B' }),
        detail: tx({ vi: 'Ở tab A/B test, lập kế hoạch có số ngày cần ≤ 28 rồi kéo thanh ngày tới mốc đủ cỡ mẫu.', en: 'Plan ≤28 days on the A/B tab and drag day slider past sample target.', zh: '在 A/B 页规划 ≤28 天并将滑块拖至样本达标日。' }),
        done: milestones.fixedRead,
      },
      {
        id: 'peeking',
        title: tx({ vi: 'Đo cái giá của việc nhìn trộm', en: 'Quantify the peeking penalty', zh: '量化“偷看结果”的代价' }),
        detail: tx({ vi: 'Chạy mô phỏng Monte Carlo 1.000 thí nghiệm ở mục 3 của tab A/B test.', en: 'Run the 1,000-test Monte Carlo study on the A/B tab.', zh: '在 A/B 页运行 1,000 次蒙特卡洛模拟。' }),
        done: milestones.peeking,
      },
      {
        id: 'quiz',
        title: tx({ vi: 'Tính đúng cỡ mẫu bằng tay', en: 'Calculate sample size manually', zh: '手动算对样本量' }),
        detail: tx({ vi: 'Làm bài tập ở mục bên dưới, sai số tối đa ±8%.', en: 'Solve the Theory exercise within ±8%.', zh: '完成理论页计算题（误差 ≤ ±8%）。' }),
        done: quizSolved,
      },
      {
        id: 'campaign',
        title: tx({ vi: 'Hoàn thành chiến dịch 6 tháng hạng A trở lên', en: 'Finish 6-mo campaign with Grade A or S', zh: '以 A 或 S 级完成 6 个月战役' }),
        detail: tx({ vi: 'Đạt từ 75/100: thu được ít nhất 75% phần giá trị tăng thêm mà kế hoạch tham chiếu tạo ra.', en: 'Score ≥75/100 relative to the oracle benchmark.', zh: '得分 ≥ 75/100。' }),
        done: report !== null && (report.grade === 'A' || report.grade === 'S'),
      },
    ];
  }, [outcome, plan.holdoutPct, usedOptimizer, optValue, valueCreated, planProj, milestones, quizSolved, report, tx]);

  const campaignTest: CampaignAbTest | null = useMemo(() => {
    if (!campaignActive || !campaign) return null;
    const ab = campaign.setup.ab.find((a) => a.month === mIndex);
    if (!ab) return null;
    const v = AB_VARIANTS.find((x) => x.id === ab.variantId)!;
    const vt = CRM_AB_VARIANTS[v.id];
    return {
      monthLabel: crmMonthLabel(mIndex, MONTH_LABELS[mIndex]),
      variantTitle: vt ? tx(vt.title) : v.titleVi,
      variantDetail: vt ? tx(vt.detail) : v.detailVi,
      setup: abSetupFor(ind, ab),
      ship: pendingShip,
      onShip: setPendingShip,
    };
  }, [campaignActive, campaign, mIndex, ind, pendingShip, tx]);

  const selectCls = 'w-full px-2.5 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs font-semibold disabled:opacity-60';
  const busy = campaignActive || computing;

  const { banner: resumeBanner } = useSimAutosave({
    slug: lab.slug,
    data: { ...core.coreSave, industryId, eventId, plan, tab, quizSolved, milestones, pendingShip },
    label: campaign
      ? tx({ vi: `chiến dịch đang chạy (đã chốt ${campaign.decisions.length} kỳ)`, en: `campaign active (${campaign.decisions.length} committed)`, zh: `战役进行中（已确认 ${campaign.decisions.length} 期）` })
      : report
        ? tx({ vi: `đã có kết quả chiến dịch, hạng ${report.grade}`, en: `campaign finished, grade ${report.grade}`, zh: `战役已结束，评级 ${report.grade}` })
        : tx({ vi: 'đang thử ở Sandbox', en: 'exploring in Sandbox', zh: '沙盒演练中' }),
    fromShareLink: [...searchParams.keys()].length > 0,
    apply: (d) => {
      if (d.industryId !== undefined) setIndustryId(d.industryId);
      if (d.eventId !== undefined) setEventId(d.eventId);
      if (d.plan !== undefined) setPlan(d.plan);
      if (d.tab !== undefined) setTab(d.tab);
      if (d.quizSolved !== undefined) setQuizSolved(d.quizSolved);
      if (d.milestones !== undefined) setMilestones(d.milestones);
      if (d.pendingShip !== undefined) setPendingShip(d.pendingShip);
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
              ? tx({ vi: `Quyết định ${MONTH_LABELS[mIndex]}`, en: `${crmMonthLabel(mIndex, MONTH_LABELS[mIndex])} decision`, zh: `${crmMonthLabel(mIndex, MONTH_LABELS[mIndex])}决策` })
              : tx({ vi: 'Thiết lập CRM', en: 'CRM setup', zh: 'CRM 设定' })}
          </h2>

          <label className="block">
            <span className="text-xs font-semibold text-ink-600 block mb-1">{tx({ vi: 'Ngành hàng', en: 'Industry', zh: '行业' })}</span>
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
                  {CRM_INDUSTRY_TEXT[i.id] ? tx(CRM_INDUSTRY_TEXT[i.id].title) : i.titleVi}
                </option>
              ))}
            </select>
            <span className="text-[11px] text-ink-500 block mt-1 leading-snug">
              {CRM_INDUSTRY_TEXT[ind.id] ? tx(CRM_INDUSTRY_TEXT[ind.id].brand) : ind.brandVi}: {fmtNum(ind.customers)} {tx({ vi: 'khách', en: 'customers', zh: '客户' })}, AOV {fmtVnd(ind.aovVnd)}, {tx({ vi: 'biên', en: 'margin', zh: '毛利' })} {ind.marginPct}%.{' '}
              {CRM_INDUSTRY_TEXT[ind.id] ? tx(CRM_INDUSTRY_TEXT[ind.id].insight) : ind.insightVi}
            </span>
          </label>

          {!campaignActive ? (
            <label className="block">
              <span className="text-xs font-semibold text-ink-600 block mb-1">{tx({ vi: 'Bối cảnh tháng', en: 'Month event', zh: '当月背景' })}</span>
              <select value={eventId} disabled={computing} onChange={(e) => setEventId(e.target.value)} className={selectCls}>
                {EVENTS.map((e) => (
                  <option key={e.id} value={e.id}>
                    {crmEventTitle(e.id, e.titleVi)}
                  </option>
                ))}
              </select>
              <span className="text-[10.5px] text-ink-500 block mt-1 leading-snug">{crmEventDesc(ctx.market.event.id, ctx.market.event.descVi)}</span>
            </label>
          ) : (
            <div className="rounded-xl bg-brand-50 border border-brand-200 p-2.5 text-[11px] text-brand-900 leading-snug">
              <b>{crmEventTitle(ctx.market.event.id, ctx.market.event.titleVi)}</b>. {fmtNum(outcome.activeCustomers)} {tx({ vi: 'khách hoạt động', en: 'active', zh: '活跃客户' })}; {tx({ vi: 'chặn ZNS', en: 'ZNS opt-out', zh: 'ZNS 退订' })} {fmtPct(ctx.state.optOut.zns * 100, 1)}, {tx({ vi: 'hủy email', en: 'email opt-out', zh: '邮件退订' })}{' '}
              {fmtPct(ctx.state.optOut.email * 100, 1)}; {tx({ vi: 'chỉ số chờ voucher', en: 'deal index', zh: '等券指数' })} {ctx.state.dealIndex.toFixed(2)}
              {ctx.state.variantLift !== 0 ? `; ${tx({ vi: 'mẫu tin đã đổi:', en: 'active variant:', zh: '新文案加成：' })} ${ctx.state.variantLift > 0 ? '+' : ''}${fmtPct(ctx.state.variantLift * 100)}` : ''}.
            </div>
          )}

          <div className="pt-2 border-t border-slate-200 space-y-3">
            <label className="flex items-start gap-2 text-xs font-semibold text-ink-700 cursor-pointer">
              <input type="checkbox" checked={plan.automation} onChange={(e) => setPlan((p) => ({ ...p, automation: e.target.checked }))} className="accent-brand-600 mt-0.5" />
              <span>
                {tx({ vi: `Nền tảng marketing automation (${fmtM(ind.automationFeeM)}/tháng)`, en: `Marketing automation (${fmtM(ind.automationFeeM)}/mo)`, zh: `营销自动化平台 (${fmtM(ind.automationFeeM)}/月)` })}
                <span className="block text-[10.5px] text-ink-500 font-normal">{tx({ vi: 'Gửi theo hành vi (sắp hết sản phẩm, bỏ giỏ, sinh nhật): mức chú ý ×1,45, tỷ lệ chặn ×0,8.', en: 'Triggered flows (reorder, cart, birthday): attention ×1.45, opt-out ×0.8.', zh: '行为触发流程（复购/弃购/生日）：注意力 ×1.45，退订 ×0.8。' })}</span>
              </span>
            </label>
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-semibold">
                <span>{tx({ vi: 'Nhóm đối chứng (holdout)', en: 'Holdout group', zh: '对照组 (Holdout)' })}</span>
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
                aria-label={tx({ vi: 'Nhóm đối chứng', en: 'Holdout group', zh: '对照组比例' })}
              />
              <div className="text-[10.5px] text-ink-500">{tx({ vi: 'Giữ lại ngẫu nhiên không gửi tin để đo phần tăng thêm thật.', en: 'Randomly suppress messaging to measure true incremental lift.', zh: '随机留出不发送群体以测算真实增量。' })}</div>
            </div>
          </div>

          <div className="pt-2 border-t border-slate-200 space-y-1.5">
            <span className="text-xs font-bold text-ink-700 block">{tx({ vi: 'Kịch bản mẫu để bắt đầu', en: 'Quick-start templates', zh: '预设方案模板' })}</span>
            <div className="grid grid-cols-3 gap-1.5">
              {TEMPLATE_DEFS.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  title={tx(t.hint)}
                  onClick={() => applyTemplate(t.build)}
                  className="px-1.5 py-1.5 rounded-lg border border-slate-200 hover:border-brand-500 text-[10.5px] font-bold text-ink-700"
                >
                  {tx(t.label)}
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
              <RotateCcw className="w-3.5 h-3.5" /> {tx({ vi: 'Tắt hết tin', en: 'Pause all', zh: '全部暂停' })}
            </button>
            <button
              type="button"
              onClick={() => setTab('rfm')}
              className="px-3 py-2 rounded-xl border border-slate-200 hover:border-brand-500 text-[11px] font-bold text-ink-700 inline-flex items-center justify-center gap-1"
            >
              <Users className="w-3.5 h-3.5" /> {tx({ vi: 'Sửa 5 nhóm', en: 'Edit segments', zh: '编辑 5 群' })}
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

          <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 text-[11px] space-y-1">
            <div className="flex justify-between">
              <span className="text-ink-600">{tx({ vi: 'Lãi tăng thêm tháng này', en: 'Monthly incr. profit', zh: '本月增量利润' })}</span>
              <b className={`tabular-nums ${outcome.incProfitM >= 0 ? 'text-emerald-700' : 'text-rose-600'}`}>{fmtM(outcome.incProfitM, 1)}</b>
            </div>
            {!campaignActive && (
              <div className="flex justify-between">
                <span className="text-ink-600">{tx({ vi: 'Giá trị tạo thêm 12 tháng', en: '12-mo value created', zh: '12 个月创造价值' })}</span>
                <b className={`tabular-nums ${valueCreated >= 0 ? 'text-emerald-700' : 'text-rose-600'}`}>{fmtM(valueCreated)}</b>
              </div>
            )}
            <div className="flex justify-between">
              <span className="text-ink-600">{tx({ vi: 'Chặn / hủy đăng ký', en: 'Opt-out rate', zh: '退订/拉黑率' })}</span>
              <b className={`tabular-nums ${outcome.optOutPct > 2.5 ? 'text-rose-600' : ''}`}>{fmtPct(outcome.optOutPct, 1)}</b>
            </div>
            <div className="flex justify-between">
              <span className="text-ink-600">{tx({ vi: 'Chi phí tin • voucher', en: 'Msg cost • vouchers', zh: '消息成本 • 券额' })}</span>
              <b className="tabular-nums">
                {fmtM(outcome.msgM, 1)} • {fmtM(outcome.voucherM, 1)}
              </b>
            </div>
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
                {t.id === 'ab' && campaignTest && <span className="ml-1 px-1.5 py-0.5 rounded-md bg-amber-500 text-white text-[10px]">{tx({ vi: 'cần quyết định', en: 'action', zh: '待决策' })}</span>}
              </button>
            ))}
          </div>

          {campaignActive && tab !== 'campaign' && (
            <div className="bg-brand-50 border border-brand-200 rounded-xl px-4 py-2.5 text-xs text-brand-900">
              {tx({
                vi: `Đang trong chiến dịch: số liệu dùng bối cảnh ${MONTH_LABELS[mIndex]} (${ctx.market.event.titleVi}) và tệp khách tích lũy từ các tháng trước. Bấm Chốt ở tab Chiến dịch 6 tháng.`,
                en: `Campaign active: metrics use ${crmMonthLabel(mIndex, MONTH_LABELS[mIndex])} (${crmEventTitle(ctx.market.event.id, ctx.market.event.titleVi)}) and accumulated customer state. Lock in on the 6-month campaign tab.`,
                zh: `战役进行中：数据基于${crmMonthLabel(mIndex, MONTH_LABELS[mIndex])}（${crmEventTitle(ctx.market.event.id, ctx.market.event.titleVi)}）与累计客户状态。请在「6 个月战役」页锁定。`,
              })}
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
      <SimReportPanel
        getReport={async () => (await import('../report/adapters/crm')).buildCrmReport(lab, { ctx, campaignActive, report, process: core.processInfo(missions, quizSolved) })}
        campaignDone={Boolean(report)}
        campaignActive={campaignActive}
      />
      <SimAiPanel lab={lab} getSnapshot={buildAppendixMd} campaignDone={Boolean(report)} />
    </div>
  );
};
