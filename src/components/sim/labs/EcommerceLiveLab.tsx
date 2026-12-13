import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { BookOpen, Boxes, CalendarRange, Link2, Radio, Receipt, RotateCcw, Sliders } from 'lucide-react';
import {
  CATEGORIES,
  CATEGORY_MAP,
  EVENT_MAP,
  LIVE_MODES,
  LIVE_ORDER,
  MEGA_EVENTS,
  PLATFORMS,
  SHOCKS,
  SHOCK_MAP,
  type CategoryId,
  type LiveMode,
  type PlatformId,
} from '../../../services/ecomLive/presets';
import { bestStock, defaultPlan, evaluate, neutralMarket, optimizePlan, startState, type Ctx, type Plan } from '../../../services/ecomLive/engine';
import {
  WAVES,
  WAVE_LABELS,
  buildShocks,
  computeOracle,
  gradeCampaign,
  simulateCampaign,
  waveMarket,
  zeroPlanValue,
} from '../../../services/ecomLive/campaign';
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
import { PnlPanel, type SourceView } from '../ecom/PnlPanel';
import { PricingStockPanel } from '../ecom/PricingStockPanel';
import { LivePanel } from '../ecom/LivePanel';
import { EcomCampaignPanel, type EcomCampaignReport, type EcomCampaignState } from '../ecom/CampaignPanel';
import { EcomTheoryPanel } from '../ecom/TheoryPanel';
import type { Mission } from '../budget/TheoryPanel';
import { fmtM, fmtNum, fmtPct, fmtVnd, fmtX } from '../budget/format';

type TabId = 'pnl' | 'pricing' | 'live' | 'campaign' | 'theory';

const TABS: { id: TabId; label: string; icon: React.ReactNode }[] = [
  { id: 'pnl', label: 'P&L đợt sale', icon: <Receipt className="w-4 h-4" /> },
  { id: 'pricing', label: 'Giá & tồn kho', icon: <Boxes className="w-4 h-4" /> },
  { id: 'live', label: 'Livestream & KOC', icon: <Radio className="w-4 h-4" /> },
  { id: 'campaign', label: 'Mùa sale 4 đợt', icon: <CalendarRange className="w-4 h-4" /> },
  { id: 'theory', label: 'Lý thuyết & bài tập', icon: <BookOpen className="w-4 h-4" /> },
];

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
const MAX_ADS_M = 200;

function readInitial(params: URLSearchParams) {
  const categoryId = (CATEGORY_MAP[params.get('nganh') as CategoryId] ? params.get('nganh') : 'beauty') as CategoryId;
  const cat = CATEGORY_MAP[categoryId];
  const platform: PlatformId = params.get('san') === 'tiktok' ? 'tiktok' : 'shopee';
  const eventId = EVENT_MAP[params.get('boi-canh') ?? ''] ? (params.get('boi-canh') as string) : 'd1111';
  const shockId = SHOCK_MAP[params.get('bien-co') ?? ''] ? (params.get('bien-co') as string) : 'none';
  const plan = defaultPlan(cat, platform);
  const num = (key: string, lo: number, hi: number, cur: number) => {
    const v = Number(params.get(key));
    return params.has(key) && Number.isFinite(v) ? clamp(Math.round(v), lo, hi) : cur;
  };
  plan.flashPct = num('flash', 0, 50, plan.flashPct);
  plan.voucherPct = num('voucher', 0, 25, plan.voucherPct);
  if (params.has('xtra')) plan.xtra = params.get('xtra') === '1';
  plan.adsM = num('qc', 0, MAX_ADS_M, plan.adsM);
  plan.affiliatePct = num('koc', 0, 30, plan.affiliatePct);
  const live = params.get('live') as LiveMode;
  if (LIVE_MODES[live]) plan.liveMode = live;
  plan.liveHours = num('gio', 0, 40, plan.liveHours);
  plan.opsLevel = num('vh', 0, 10, plan.opsLevel);
  plan.stockUnits = num('kho', 0, 100_000, plan.stockUnits);
  return { categoryId, eventId, shockId, plan };
}

const Slider: React.FC<{
  label: string;
  value: number;
  display: string;
  min: number;
  max: number;
  step?: number;
  hint?: string;
  accent?: string;
  onChange: (v: number) => void;
}> = ({ label, value, display, min, max, step = 1, hint, accent = 'accent-brand-600', onChange }) => (
  <div className="space-y-1">
    <div className="flex justify-between text-xs font-semibold">
      <span>{label}</span>
      <span className="text-brand-600 font-bold tabular-nums">{display}</span>
    </div>
    <input
      type="range"
      min={min}
      max={max}
      step={step}
      value={value}
      onChange={(e) => onChange(Number(e.target.value))}
      className={`w-full ${accent}`}
      aria-label={label}
    />
    {hint && <div className="text-[10.5px] text-ink-500 leading-snug">{hint}</div>}
  </div>
);

export const EcommerceLiveLab: React.FC<{ lab: SimLabMeta }> = ({ lab }) => {
  const [searchParams] = useSearchParams();
  const initial = useMemo(() => readInitial(searchParams), []); // eslint-disable-line react-hooks/exhaustive-deps

  const [categoryId, setCategoryId] = useState<CategoryId>(initial.categoryId);
  const [eventId, setEventId] = useState(initial.eventId);
  const [shockId, setShockId] = useState(initial.shockId);
  const [plan, setPlan] = useState<Plan>(initial.plan);
  const [tab, setTab] = useState<TabId>('pnl');
  const [view, setView] = useState<SourceView>('platform');
  const [visitedIncremental, setVisitedIncremental] = useState(false);
  const [usedOptimizer, setUsedOptimizer] = useState(false);
  const [quizSolved, setQuizSolved] = useState(false);

  const [campaign, setCampaign] = useState<EcomCampaignState | null>(null);
  const [report, setReport] = useState<EcomCampaignReport | null>(null);
  const [computing, setComputing] = useState(false);
  const [intelUnlocked, setIntelUnlocked] = useState(false);
  const [campaignFlags, setCampaignFlags] = useState<CampaignFlags | null>(null);
  const [ruleNote, setRuleNote] = useState('');
  const [notice, setNotice] = useState<{ ok: boolean; msg: string } | null>(null);

  const cat = CATEGORY_MAP[categoryId];
  const wIndex = campaign ? campaign.decisions.length : 0;
  const campaignActive = campaign !== null && wIndex < WAVES;

  const realizedHistory = useMemo(
    () =>
      campaign && campaign.decisions.length > 0
        ? simulateCampaign({ cat, shocks: campaign.shocks, decisions: campaign.decisions, noiseSeed: campaign.noiseSeed })
        : null,
    [cat, campaign],
  );

  const ctx: Ctx = useMemo(() => {
    if (campaignActive && campaign) {
      return {
        cat,
        plan,
        state: realizedHistory?.finalState ?? startState(),
        market: waveMarket(campaign.shocks, wIndex),
        leftover: wIndex === WAVES - 1 ? 'clearance' : 'carry',
      };
    }
    return { cat, plan, state: startState(), market: neutralMarket(eventId, shockId), leftover: 'clearance' };
  }, [campaignActive, campaign, cat, plan, realizedHistory, wIndex, eventId, shockId]);

  const outcome = useMemo(() => evaluate(ctx), [ctx]);
  const normal = useMemo(() => evaluate({ ...ctx, market: neutralMarket('normal', 'none') }), [ctx]);
  const stockOpt = useMemo(() => bestStock(ctx), [ctx]);

  const set = (patch: Partial<Plan>) => setPlan((p) => ({ ...p, ...patch }));

  const resetToCategory = (id: CategoryId, platform: PlatformId = plan.platform) => {
    setPlan(defaultPlan(CATEGORY_MAP[id], platform));
    setUsedOptimizer(false);
  };

  const handleViewChange = (v: SourceView) => {
    setView(v);
    if (v === 'incremental') setVisitedIncremental(true);
  };

  const handleStartCampaign = () => {
    const res = enterSimCampaign(lab.slug);
    if (!res.ok) {
      setNotice({ ok: false, msg: res.message });
      return;
    }
    const seed = Math.floor(Math.random() * 1_000_000_000);
    setCampaign({ seed, noiseSeed: seed ^ 0x2545f491, shocks: buildShocks(seed), decisions: [] });
    setReport(null);
    setCampaignFlags({ optimizer: usedOptimizer, research: intelUnlocked });
    setRuleNote('');
    setPlan((p) => ({ ...p, stockUnits: cat.defaultStock }));
    setTab('campaign');
    setNotice({
      ok: true,
      msg: 'Đã mở mùa sale 4 đợt. Shop bắt đầu với 4,7★, chưa có tồn kho và người theo dõi. Chỉnh phương án cho đợt 9.9 rồi bấm Chốt.',
    });
  };

  const handleCommit = () => {
    if (!campaign) return;
    const decisions = [...campaign.decisions, { ...plan }];
    const next = { ...campaign, decisions };
    setCampaign(next);
    if (decisions.length < WAVES) {
      const realized = simulateCampaign({ cat, shocks: next.shocks, decisions, noiseSeed: next.noiseSeed });
      const last = realized.waves[realized.waves.length - 1];
      setNotice({
        ok: true,
        msg: `Đã chốt ${WAVE_LABELS[decisions.length - 1]}: lợi nhuận thực tế ${fmtM(last.outcome.profitM, 1)}, còn ${fmtNum(last.outcome.leftoverUnits)} sản phẩm tồn. Đợt tiếp theo: ${SHOCK_MAP[next.shocks[decisions.length]].titleVi}.`,
      });
      return;
    }
    setComputing(true);
    window.setTimeout(() => {
      const expected = simulateCampaign({ cat, shocks: next.shocks, decisions });
      const realized = simulateCampaign({ cat, shocks: next.shocks, decisions, noiseSeed: next.noiseSeed });
      const oracle = computeOracle(cat, next.shocks, decisions[0]);
      const zeroM = zeroPlanValue(cat, next.shocks);
      const ruled = applyCampaignRules(gradeCampaign, expected.totalM, oracle.result.totalM, zeroM, campaignFlags ?? { optimizer: usedOptimizer, research: intelUnlocked });
      const { grade, score } = ruled;
      const reward = completeSimCampaign({ labSlug: lab.slug, grade, score });
      setReport({ expected, realized, oracle, zeroM, grade, score, rewardVne: reward.rewardVne });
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
    setNotice({
      ok: true,
      msg: 'Đã mở Nghiên cứu thị trường: tham số của cả 4 ngành ở tab Lý thuyết và toàn bộ lịch biến cố mùa sale.',
    });
  };

  const handleQuantHint = () => {
    const res = buyQuantHint(lab.slug);
    if (!res.ok) {
      setNotice({ ok: false, msg: res.message });
      return;
    }
    const before = outcome.profitM;
    const opt = optimizePlan(ctx, { maxAdsM: MAX_ADS_M });
    setPlan(opt.plan);
    setUsedOptimizer(true);
    setNotice({
      ok: true,
      msg: `Đã đặt phương án tham chiếu trên ${PLATFORMS[plan.platform].titleVi}: lợi nhuận đợt ${fmtM(before, 1)} → ${fmtM(opt.profitM, 1)}. Thử giải thích vì sao nó chọn mức giảm giá và livestream như vậy.`,
    });
  };

  const handleShare = async () => {
    const params = new URLSearchParams({
      nganh: categoryId,
      san: plan.platform,
      'boi-canh': eventId,
      'bien-co': shockId,
      flash: String(plan.flashPct),
      voucher: String(plan.voucherPct),
      xtra: plan.xtra ? '1' : '0',
      qc: String(plan.adsM),
      koc: String(plan.affiliatePct),
      live: plan.liveMode,
      gio: String(plan.liveHours),
      vh: String(plan.opsLevel),
      kho: String(plan.stockUnits),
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
    const md = [
      `# PHỤ LỤC ĐỒ ÁN: P&L ĐỢT SALE SÀN TMĐT VÀ LIVESTREAM`,
      ``,
      `## 1. Thiết lập`,
      `- Ngành: ${cat.titleVi} (${cat.productVi}) | Sàn: ${PLATFORMS[plan.platform].titleVi} | Bối cảnh: ${
        campaignActive ? `${WAVE_LABELS[wIndex]} (chiến dịch)` : EVENT_MAP[eventId].titleVi
      } | Biến cố: ${ctx.market.shock.titleVi}`,
      `- Giá niêm yết ${fmtVnd(cat.listPriceVnd)}, giá vốn ${fmtVnd(cat.cogsVnd)}; Flash Sale ${plan.flashPct}% + voucher shop ${plan.voucherPct}% → giá bán ${fmtVnd(o.pricePerUnit)} (giảm tổng ${fmtPct(o.totalDiscountPct, 1)})`,
      `- Gói Xtra: ${plan.xtra ? 'có' : 'không'} | Quảng cáo nội sàn ${fmtM(plan.adsM)} | Hoa hồng KOC ${plan.affiliatePct}% | Livestream: ${LIVE_MODES[plan.liveMode].titleVi}${
        plan.liveMode === 'inhouse' ? ` ${plan.liveHours} giờ` : ''
      } | Vận hành ${plan.opsLevel}/10 | Nhập ${fmtNum(plan.stockUnits)} sản phẩm`,
      ``,
      `## 2. Waterfall P&L (triệu đồng)`,
      `| Khoản | Giá trị |`,
      `|---|---|`,
      `| GMV theo giá niêm yết | ${o.listValueM.toFixed(1)} |`,
      `| − Giảm giá Flash Sale + voucher | ${o.discountM.toFixed(1)} |`,
      `| = GMV sàn báo cáo | ${o.gmvM.toFixed(1)} |`,
      `| − Hoàn, hủy (${fmtPct(o.returnRate * 100, 1)}) | ${o.returnLossM.toFixed(1)} |`,
      `| = Doanh thu thuần | ${o.netRevenueM.toFixed(1)} |`,
      `| − Giá vốn | ${o.cogsM.toFixed(1)} |`,
      `| − Phí sàn (${fmtPct(o.feeRatePct, 1)}) | ${o.platformFeeM.toFixed(1)} |`,
      `| − Hoa hồng KOC, host | ${o.commissionM.toFixed(1)} |`,
      `| − Quảng cáo nội sàn | ${o.adsM.toFixed(1)} |`,
      `| − Livestream | ${o.liveFixedM.toFixed(1)} |`,
      `| − Vận hành, ship hoàn | ${(o.opsM + o.returnCostM).toFixed(1)} |`,
      `| − Tồn kho | ${o.inventoryCostM.toFixed(1)} |`,
      `| **= Lợi nhuận đợt** | **${o.profitM.toFixed(1)}** (biên ${fmtPct(o.netMarginPct, 1)}) |`,
      ``,
      `- Mức giảm giá hòa vốn/đơn thường: ${fmtPct(o.breakEvenDiscountPct, 1)} | ROAS sàn báo cáo ${fmtX(o.reportedRoas)} | POAS ${fmtX(o.poas)}`,
      `- Cầu kỳ vọng ${fmtNum(o.demandUnits)} sản phẩm, xác suất hết hàng ${fmtPct(o.stockoutProb * 100)}, tồn sau đợt ${fmtNum(o.leftoverUnits)}; tỷ lệ tới hạn ${fmtPct(o.criticalRatio * 100)}, số nhập tối ưu ${fmtNum(stockOpt.units)}`,
      ``,
      `## 3. Đơn theo nguồn`,
      `| Nguồn | Lượt xem | CVR | Đơn | Hoàn hủy | GMV (Tr) | ROAS báo cáo | % tăng thêm | Lãi tăng thêm (Tr) |`,
      `|---|---|---|---|---|---|---|---|---|`,
      ...o.rows.map(
        (r) =>
          `| ${r.id} | ${fmtNum(r.sessions)} | ${fmtPct(r.cvr * 100, 1)} | ${fmtNum(r.orders)} | ${fmtPct(r.returnRate * 100, 1)} | ${r.gmvM.toFixed(1)} | ${
            r.reportedRoas > 0 ? fmtX(r.reportedRoas) : '–'
          } | ${fmtPct(r.incremental * 100)} | ${r.id === 'organic' ? '–' : r.incProfitM.toFixed(1)} |`,
      ),
      ...(report
        ? [
            ``,
            `## 4. Mùa sale 4 đợt: hạng ${report.grade} (${report.score}/100)`,
            `| Đợt | Biến cố | Sàn | Giảm giá | GMV | Lợi nhuận | Tham chiếu |`,
            `|---|---|---|---|---|---|---|`,
            ...report.expected.waves.map(
              (w, i) =>
                `| ${w.label} | ${SHOCK_MAP[w.shockId].titleVi} | ${PLATFORMS[w.plan.platform].shortVi} | ${w.plan.flashPct}%+${w.plan.voucherPct}% | ${fmtM(
                  w.outcome.gmvM,
                )} | ${fmtM(w.outcome.profitM, 1)} | ${fmtM(report.oracle.result.waves[i]?.outcome.profitM ?? 0, 1)} |`,
            ),
            `| Tổng | | | | ${fmtM(report.expected.gmvM)} | ${fmtM(report.expected.totalM)} | ${fmtM(report.oracle.result.totalM)} |`,
          ]
        : []),
      ``,
      `## Ghi chú phương pháp`,
      `Phí sàn theo mốc công khai 2026 (Shopee Mall phí giao dịch 6%, TikTok Shop hoa hồng 14–19,8% + 6% + 3.000đ/đơn). Chuyển đổi phụ thuộc giá tương đối với đối thủ (độ co giãn), traffic theo đường cong bão hòa; một phần đơn từ quảng cáo, KOC, livestream là khách đằng nào cũng mua. Tồn kho theo bài toán newsvendor với cầu lognormal σ = 0,25. Tham số là giả định giảng dạy, không phải dữ liệu doanh nghiệp thật.`,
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
    const res = exportCapstoneAppendix(lab.slug, `phu-luc-tmdt-${categoryId}-${plan.platform}.md`, buildAppendixMd());
    setNotice({ ok: res.ok, msg: res.message });
  };

  const missions: Mission[] = useMemo(() => {
    const o = outcome;
    const revPerOrder = o.delivered > 0 ? (o.netRevenueM * 1e6) / o.delivered : 0;
    const affRow = o.rows[2];
    const liveRow = o.rows[3];
    const isMega = campaignActive || eventId !== 'normal';
    return [
      {
        id: 'trap',
        title: 'Biến đợt Mega Sale thành lợi nhuận thật, không chỉ GMV',
        detail: 'Ở bối cảnh 9.9–12.12: GMV ≥ 1,5 lần và lợi nhuận cao hơn chính phương án đó vào ngày thường.',
        done: isMega && o.gmvM >= normal.gmvM * 1.5 && o.profitM > normal.profitM,
      },
      {
        id: 'unit',
        title: 'Giữ biên đóng góp mỗi đơn từ 15%',
        detail: 'Sau giá vốn, phí sàn, hoa hồng, vận hành và hoàn hủy, mỗi đơn giao thành công còn ít nhất 15% doanh thu.',
        done: revPerOrder > 0 && o.contributionPerOrder >= 0.15 * revPerOrder,
      },
      {
        id: 'quiz',
        title: 'Tính đúng mức giảm giá hòa vốn bằng tay',
        detail: 'Làm bài tập ở mục bên dưới, sai số tối đa ±1,5 điểm %.',
        done: quizSolved,
      },
      {
        id: 'stock',
        title: 'Nhập hàng sát mức tối ưu',
        detail: 'Lợi nhuận kỳ vọng đạt ít nhất 98% mức của số lượng nhập tối ưu, tự đặt số lượng (không dùng nút tối ưu).',
        done: !usedOptimizer && plan.stockUnits > 0 && stockOpt.profitM > 0 && o.profitM >= stockOpt.profitM * 0.98,
      },
      {
        id: 'affiliate',
        title: 'Chạy affiliate KOC có lãi tăng thêm',
        detail: 'Affiliate mang về ít nhất 15% số đơn và lãi tăng thêm của kênh này dương.',
        done: o.orders > 0 && affRow.orders >= 0.15 * o.orders && affRow.incProfitM > 0,
      },
      {
        id: 'live',
        title: 'Phiên live KOC hoặc KOL có lãi thật',
        detail: 'Chọn KOC tầm trung hoặc KOL Mega Live và đạt lãi tăng thêm dương cho phiên live (gợi ý: ngành, sàn, mức giảm tối thiểu).',
        done: (plan.liveMode === 'koc' || plan.liveMode === 'kol') && liveRow.incProfitM > 0,
      },
      {
        id: 'returns',
        title: 'Kéo tỷ lệ hoàn hủy xuống dưới mức nền của ngành',
        detail: `Tỷ lệ hoàn hủy chung thấp hơn ${fmtPct(cat.baseReturnPct, 1)} dù có đơn từ livestream, KOC.`,
        done: o.orders > 0 && o.returnRate * 100 < cat.baseReturnPct,
      },
      {
        id: 'incremental',
        title: 'Phát hiện kênh “ROAS đẹp nhưng không tạo thêm”',
        detail: 'Ở tab P&L, chuyển bảng nguồn đơn sang chế độ Tăng thêm thật và so với ROAS sàn báo cáo.',
        done: visitedIncremental,
      },
      {
        id: 'campaign',
        title: 'Hoàn thành mùa sale 4 đợt hạng A trở lên',
        detail: 'Đạt từ 75/100: thu được ít nhất 75% phần lợi nhuận tăng thêm mà kế hoạch tham chiếu tạo ra.',
        done: report !== null && (report.grade === 'A' || report.grade === 'S'),
      },
    ];
  }, [outcome, normal, campaignActive, eventId, quizSolved, usedOptimizer, plan, stockOpt, cat, visitedIncremental, report]);

  const selectCls = 'w-full px-2.5 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs font-semibold disabled:opacity-60';
  const live = LIVE_MODES[plan.liveMode];
  const leftoverNote =
    ctx.leftover === 'clearance' ? `Xả ${fmtNum(outcome.leftoverUnits)} sản phẩm tồn (thu về 50% giá vốn)` : `Lưu kho ${fmtNum(outcome.leftoverUnits)} sản phẩm sang đợt sau (3%)`;

  return (
    <div className="space-y-6">
      <SimBreadcrumbBar lab={lab} mode={campaignActive ? 'campaign' : 'sandbox'} />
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
            {campaignActive ? `Quyết định ${WAVE_LABELS[wIndex]}` : 'Thiết lập đợt sale'}
          </h2>

          <label className="block">
            <span className="text-xs font-semibold text-ink-600 block mb-1">Ngành hàng</span>
            <select
              value={categoryId}
              disabled={campaignActive || computing}
              onChange={(e) => {
                const id = e.target.value as CategoryId;
                setCategoryId(id);
                resetToCategory(id);
              }}
              className={selectCls}
            >
              {CATEGORIES.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.titleVi}
                </option>
              ))}
            </select>
            <span className="text-[11px] text-ink-500 block mt-1 leading-snug">
              {cat.productVi}: niêm yết {fmtVnd(cat.listPriceVnd)}, giá vốn {fmtVnd(cat.cogsVnd)}. {cat.insightVi}
            </span>
          </label>

          <div className="space-y-1.5">
            <span className="text-xs font-semibold text-ink-600 block">Sàn</span>
            <div className="grid grid-cols-2 gap-1.5 text-[11px] font-bold">
              {(['shopee', 'tiktok'] as const).map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => set({ platform: p })}
                  className={`px-2 py-1.5 rounded-lg border ${plan.platform === p ? 'bg-ink-900 text-white border-ink-900' : 'border-slate-200 text-ink-700'}`}
                >
                  {PLATFORMS[p].titleVi}
                </button>
              ))}
            </div>
            <div className="text-[10.5px] text-ink-500 leading-snug">
              Phí: {fmtPct(cat.commissionPct[plan.platform], 1)} cố định + {PLATFORMS[plan.platform].transactionPct}% giao dịch
              {PLATFORMS[plan.platform].perOrderVnd ? ` + ${fmtVnd(PLATFORMS[plan.platform].perOrderVnd)}/đơn` : ''}. {PLATFORMS[plan.platform].insightVi}
            </div>
          </div>

          {!campaignActive && (
            <div className="grid grid-cols-2 gap-2">
              <label className="block">
                <span className="text-xs font-semibold text-ink-600 block mb-1">Bối cảnh</span>
                <select value={eventId} disabled={computing} onChange={(e) => setEventId(e.target.value)} className={selectCls}>
                  {MEGA_EVENTS.map((ev) => (
                    <option key={ev.id} value={ev.id}>
                      {ev.titleVi}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block">
                <span className="text-xs font-semibold text-ink-600 block mb-1">Biến cố</span>
                <select value={shockId} disabled={computing} onChange={(e) => setShockId(e.target.value)} className={selectCls}>
                  {SHOCKS.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.titleVi}
                    </option>
                  ))}
                </select>
              </label>
              <span className="col-span-2 text-[10.5px] text-ink-500 leading-snug">
                {ctx.market.event.descVi} {ctx.market.shock.id !== 'none' ? ctx.market.shock.descVi : ''}
              </span>
            </div>
          )}
          {campaignActive && (
            <div className="rounded-xl bg-brand-50 border border-brand-200 p-2.5 text-[11px] text-brand-900 leading-snug">
              <b>{ctx.market.event.titleVi}</b> • {ctx.market.shock.titleVi}. Tồn đầu đợt {fmtNum(ctx.state.carryUnits)} sản phẩm, điểm shop{' '}
              {ctx.state.rating.toFixed(2)}★, {fmtNum(ctx.state.followers)} người theo dõi.
            </div>
          )}

          <div className="pt-2 border-t border-slate-100 space-y-3">
            <span className="text-xs font-bold text-ink-700">Giá và khuyến mãi</span>
            <Slider label="Flash Sale" value={plan.flashPct} display={`${plan.flashPct}%`} min={0} max={50} onChange={(v) => set({ flashPct: v })} />
            <Slider
              label="Voucher shop (có đơn tối thiểu)"
              value={plan.voucherPct}
              display={`${plan.voucherPct}%`}
              min={0}
              max={25}
              onChange={(v) => set({ voucherPct: v })}
              hint={`Giá bán ${fmtVnd(outcome.pricePerUnit)} • giảm tổng ${fmtPct(outcome.totalDiscountPct, 1)} • hòa vốn ở ${fmtPct(outcome.breakEvenDiscountPct, 1)}`}
            />
            <label className="flex items-start gap-2 text-xs font-semibold text-ink-700 cursor-pointer">
              <input type="checkbox" checked={plan.xtra} onChange={(e) => set({ xtra: e.target.checked })} className="accent-brand-600 mt-0.5" />
              <span>
                Gói Voucher/Freeship Xtra của sàn (+{PLATFORMS[plan.platform].xtraFeePct}% phí, +{fmtPct(PLATFORMS[plan.platform].xtraLift * 100)} chuyển đổi)
              </span>
            </label>
          </div>

          <div className="pt-2 border-t border-slate-100 space-y-3">
            <span className="text-xs font-bold text-ink-700">Traffic</span>
            <Slider label="Quảng cáo nội sàn" value={plan.adsM} display={fmtM(plan.adsM)} min={0} max={MAX_ADS_M} step={5} onChange={(v) => set({ adsM: v })} />
            <Slider
              label="Hoa hồng affiliate KOC"
              value={plan.affiliatePct}
              display={`${plan.affiliatePct}%`}
              min={0}
              max={30}
              accent="accent-amber-500"
              onChange={(v) => set({ affiliatePct: v })}
            />
            <div className="space-y-1.5">
              <span className="text-xs font-semibold block">Livestream</span>
              <div className="grid grid-cols-2 gap-1.5 text-[11px] font-bold">
                {LIVE_ORDER.map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => set({ liveMode: m })}
                    className={`px-2 py-1.5 rounded-lg border ${plan.liveMode === m ? 'bg-pink-600 text-white border-pink-600' : 'border-slate-200 text-ink-700'}`}
                  >
                    {LIVE_MODES[m].titleVi}
                  </button>
                ))}
              </div>
              <div className="text-[10.5px] text-ink-500 leading-snug">{live.descVi}</div>
              {plan.liveMode === 'inhouse' && (
                <Slider label="Số giờ live trong đợt" value={plan.liveHours} display={`${plan.liveHours} giờ`} min={0} max={40} step={2} onChange={(v) => set({ liveHours: v })} />
              )}
            </div>
          </div>

          <div className="pt-2 border-t border-slate-100 space-y-3">
            <span className="text-xs font-bold text-ink-700">Vận hành và tồn kho</span>
            <Slider
              label="Đầu tư vận hành (xác nhận COD, đóng gói, CSKH)"
              value={plan.opsLevel}
              display={`${plan.opsLevel}/10`}
              min={0}
              max={10}
              onChange={(v) => set({ opsLevel: v })}
              hint={`+${fmtVnd(plan.opsLevel * 1000)}/đơn, giảm hoàn hủy ${plan.opsLevel * 3.5}%. Hoàn hủy hiện tại ${fmtPct(outcome.returnRate * 100, 1)}.`}
            />
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-semibold">
                <span>Nhập hàng cho đợt</span>
                <span className="text-[10.5px] text-ink-500">cầu kỳ vọng {fmtNum(outcome.demandUnits)}</span>
              </div>
              <input
                type="number"
                min={0}
                step={50}
                value={plan.stockUnits}
                onChange={(e) => set({ stockUnits: clamp(Math.round(Number(e.target.value) || 0), 0, 100_000) })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs font-semibold tabular-nums"
                aria-label="Số sản phẩm nhập cho đợt"
              />
              <div className="text-[10.5px] text-ink-500">
                Xác suất hết hàng {fmtPct(outcome.stockoutProb * 100)}, tồn sau đợt {fmtNum(outcome.leftoverUnits)}.
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100">
            <button
              type="button"
              onClick={() => resetToCategory(categoryId)}
              className="px-3 py-2 rounded-xl border border-slate-200 hover:border-brand-500 text-[11px] font-bold text-ink-700 inline-flex items-center justify-center gap-1"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Mặc định ngành
            </button>
            <button
              type="button"
              onClick={() => setTab('pricing')}
              className="px-3 py-2 rounded-xl border border-slate-200 hover:border-brand-500 text-[11px] font-bold text-ink-700 inline-flex items-center justify-center gap-1"
            >
              <Boxes className="w-3.5 h-3.5" /> Giá & tồn kho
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
              <span className="text-ink-600">GMV sàn báo cáo</span>
              <b className="tabular-nums">{fmtM(outcome.gmvM)}</b>
            </div>
            <div className="flex justify-between">
              <span className="text-ink-600">Lợi nhuận đợt</span>
              <b className={`tabular-nums ${outcome.profitM >= 0 ? 'text-emerald-700' : 'text-rose-600'}`}>{fmtM(outcome.profitM, 1)}</b>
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
                    {wIndex + 1}/{WAVES}
                  </span>
                )}
              </button>
            ))}
          </div>

          {campaignActive && tab !== 'campaign' && (
            <div className="bg-brand-50 border border-brand-200 rounded-xl px-4 py-2.5 text-xs text-brand-900">
              Đang trong mùa sale: số liệu dùng bối cảnh {WAVE_LABELS[wIndex]} ({ctx.market.shock.titleVi}), tồn kho, điểm shop và người theo dõi tích lũy từ các
              đợt trước. Bấm Chốt ở tab Mùa sale 4 đợt.
            </div>
          )}

          {tab === 'pnl' && (
            <PnlPanel
              cat={cat}
              plan={plan}
              outcome={outcome}
              normalProfitM={normal.profitM}
              normalGmvM={normal.gmvM}
              view={view}
              onViewChange={handleViewChange}
              leftoverNote={leftoverNote}
            />
          )}
          {tab === 'pricing' && <PricingStockPanel ctx={ctx} outcome={outcome} onSetStock={(units) => set({ stockUnits: units })} />}
          {tab === 'live' && <LivePanel ctx={ctx} outcome={outcome} onPickLive={(m) => set({ liveMode: m })} />}
          {tab === 'campaign' && (
            <EcomCampaignPanel
              campaign={campaign}
              history={realizedHistory}
              preview={campaignActive ? outcome : null}
              intelUnlocked={intelUnlocked}
              computing={computing}
              report={report}
              onStart={handleStartCampaign}
              onCommit={handleCommit}
            />
          )}
          {tab === 'theory' && (
            <EcomTheoryPanel
              missions={missions}
              cat={cat}
              platform={plan.platform}
              breakEvenPct={outcome.breakEvenDiscountPct}
              quizSolved={quizSolved}
              onQuizSolved={() => setQuizSolved(true)}
              intelUnlocked={intelUnlocked}
            />
          )}
        </div>
      </div>
      <SimAiPanel lab={lab} getSnapshot={buildAppendixMd} campaignDone={Boolean(report)} />
    </div>
  );
};
