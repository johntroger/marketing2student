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
  enterSimCampaign,
  exportCapstoneAppendix,
  type SimGrade,
  type SimLabMeta,
} from '../../../services/simEconomyService';
import { SimBreadcrumbBar, SimActionBar } from '../SimShared';
import { SimAiPanel } from '../ai/SimAiPanel';
import { SimReportPanel } from '../report/SimReportPanel';
import { useSimAutosave, useSimCore } from '../useSimCore';
import { PnlPanel, type SourceView } from '../ecom/PnlPanel';
import { PricingStockPanel } from '../ecom/PricingStockPanel';
import { LivePanel } from '../ecom/LivePanel';
import { EcomCampaignPanel, type EcomCampaignReport, type EcomCampaignState } from '../ecom/CampaignPanel';
import { EcomTheoryPanel } from '../ecom/TheoryPanel';
import type { Mission } from '../budget/TheoryPanel';
import { fmtM, fmtNum, fmtPct, fmtVnd, fmtX } from '../budget/format';
import { useTranslation } from '../../../i18n';
import {
  ECOM_CATEGORY_TEXT,
  ECOM_LIVE_TEXT,
  ECOM_PLATFORM_TEXT,
  ecomEventDesc,
  ecomEventTitle,
  ecomShockDesc,
  ecomShockTitle,
} from '../simText';

type TabId = 'pnl' | 'pricing' | 'live' | 'campaign' | 'theory';

const TAB_DEFS: { id: TabId; label: { vi: string; en: string; zh: string }; icon: React.ReactNode }[] = [
  { id: 'pnl', label: { vi: 'P&L đợt sale', en: 'Sale P&L', zh: '大促损益 (P&L)' }, icon: <Receipt className="w-4 h-4" /> },
  { id: 'pricing', label: { vi: 'Giá & tồn kho', en: 'Pricing & stock', zh: '定价与库存' }, icon: <Boxes className="w-4 h-4" /> },
  { id: 'live', label: { vi: 'Livestream & KOC', en: 'Livestream & KOC', zh: '直播与达人' }, icon: <Radio className="w-4 h-4" /> },
  { id: 'campaign', label: { vi: 'Mùa sale 4 đợt', en: '4-wave season', zh: '4 波大促赛季' }, icon: <CalendarRange className="w-4 h-4" /> },
  { id: 'theory', label: { vi: 'Lý thuyết & bài tập', en: 'Theory & missions', zh: '理论与任务' }, icon: <BookOpen className="w-4 h-4" /> },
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
  const { tx } = useTranslation();
  const [searchParams] = useSearchParams();
  const initial = useMemo(() => readInitial(searchParams), []); // eslint-disable-line react-hooks/exhaustive-deps
  const core = useSimCore<EcomCampaignState, EcomCampaignReport>(lab.slug);
  const { campaign, setCampaign, report, setReport, computing, setComputing, intelUnlocked, ruleNote, usedOptimizer, setUsedOptimizer, notice, setNotice } = core;

  const [categoryId, setCategoryId] = useState<CategoryId>(initial.categoryId);
  const [eventId, setEventId] = useState(initial.eventId);
  const [shockId, setShockId] = useState(initial.shockId);
  const [plan, setPlan] = useState<Plan>(initial.plan);
  const [tab, setTab] = useState<TabId>('pnl');
  const [view, setView] = useState<SourceView>('platform');
  const [visitedIncremental, setVisitedIncremental] = useState(false);
  const [quizSolved, setQuizSolved] = useState(false);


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
    core.beginCampaign();
    setPlan((p) => ({ ...p, stockUnits: cat.defaultStock }));
    setTab('campaign');
    setNotice({
      ok: true,
      msg: tx({
        vi: 'Đã mở mùa sale 4 đợt. Shop bắt đầu với 4,7★, chưa có tồn kho và người theo dõi. Chỉnh phương án cho đợt 9.9 rồi bấm Chốt.',
        en: '4-wave sale season started. Your shop opens at 4.7★ with zero carry-over stock and followers. Set your 9.9 plan and lock it in.',
        zh: '已开启 4 波大促赛季。店铺初始评分 4.7★、零结转库存与粉丝。调整 9.9 方案后点击锁定。',
      }),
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
      const nextShock = SHOCK_MAP[next.shocks[decisions.length]];
      setNotice({
        ok: true,
        msg: tx({
          vi: `Đã chốt ${WAVE_LABELS[decisions.length - 1]}: lợi nhuận thực tế ${fmtM(last.outcome.profitM, 1)}, còn ${fmtNum(last.outcome.leftoverUnits)} sản phẩm tồn. Đợt tiếp theo: ${nextShock.titleVi}.`,
          en: `Locked ${WAVE_LABELS[decisions.length - 1]}: realized profit ${fmtM(last.outcome.profitM, 1)}, ${fmtNum(last.outcome.leftoverUnits)} units left. Next shock: ${ecomShockTitle(nextShock.id, nextShock.titleVi)}.`,
          zh: `已锁定 ${WAVE_LABELS[decisions.length - 1]}：实际利润 ${fmtM(last.outcome.profitM, 1)}，剩余库存 ${fmtNum(last.outcome.leftoverUnits)} 件。下波冲击：${ecomShockTitle(nextShock.id, nextShock.titleVi)}。`,
        }),
      });
      return;
    }
    setComputing(true);
    window.setTimeout(() => {
      const expected = simulateCampaign({ cat, shocks: next.shocks, decisions });
      const realized = simulateCampaign({ cat, shocks: next.shocks, decisions, noiseSeed: next.noiseSeed });
      const oracle = computeOracle(cat, next.shocks, decisions[0]);
      const zeroM = zeroPlanValue(cat, next.shocks);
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
      msg: tx({
        vi: 'Đã mở Nghiên cứu thị trường: tham số của cả 4 ngành ở tab Lý thuyết và toàn bộ lịch biến cố mùa sale.',
        en: 'Market Research unlocked: parameters for all 4 categories under Theory and the full shock schedule.',
        zh: '已解锁市场调研：可在理论页查看全部 4 个品类参数及完整大促冲击日历。',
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
    const opt = optimizePlan(ctx, { maxAdsM: MAX_ADS_M });
    setPlan(opt.plan);
    setUsedOptimizer(true);
    setNotice({
      ok: true,
      msg: tx({
        vi: `Đã đặt phương án tham chiếu trên ${PLATFORMS[plan.platform].titleVi}: lợi nhuận đợt ${fmtM(before, 1)} → ${fmtM(opt.profitM, 1)}. Thử giải thích vì sao nó chọn mức giảm giá và livestream như vậy.`,
        en: `Applied reference plan on ${PLATFORMS[plan.platform].titleVi}: wave profit ${fmtM(before, 1)} → ${fmtM(opt.profitM, 1)}. Try explaining its discount and livestream choices.`,
        zh: `已在 ${PLATFORMS[plan.platform].titleVi} 应用参考方案：波次利润 ${fmtM(before, 1)} → ${fmtM(opt.profitM, 1)}。试着分析其折扣与直播组合逻辑。`,
      }),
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
      core.processMd(missions, quizSolved)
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
        title: tx({ vi: 'Biến đợt Mega Sale thành lợi nhuận thật, không chỉ GMV', en: 'Turn Mega Sale into real profit, not just GMV', zh: '把大促变成真实利润而非虚高 GMV' }),
        detail: tx({ vi: 'Ở bối cảnh 9.9–12.12: GMV ≥ 1,5 lần và lợi nhuận cao hơn chính phương án đó vào ngày thường.', en: 'In 9.9–12.12 waves: GMV ≥ 1.5× and profit beats the same plan on a normal day.', zh: '在 9.9–12.12 场景下：GMV ≥ 平日 1.5 倍且利润高于平日。' }),
        done: isMega && o.gmvM >= normal.gmvM * 1.5 && o.profitM > normal.profitM,
      },
      {
        id: 'unit',
        title: tx({ vi: 'Giữ biên đóng góp mỗi đơn từ 15%', en: 'Keep unit contribution margin ≥ 15%', zh: '单笔订单边际贡献率 ≥ 15%' }),
        detail: tx({ vi: 'Sau giá vốn, phí sàn, hoa hồng, vận hành và hoàn hủy, mỗi đơn giao thành công còn ít nhất 15% doanh thu.', en: 'After COGS, platform fees, commissions, ops, and returns, keep ≥15% of net order revenue.', zh: '扣除成本、平台费、佣金、履约及退货后，每单留存 ≥ 15% 净营收。' }),
        done: revPerOrder > 0 && o.contributionPerOrder >= 0.15 * revPerOrder,
      },
      {
        id: 'quiz',
        title: tx({ vi: 'Tính đúng mức giảm giá hòa vốn bằng tay', en: 'Solve breakeven discount manually', zh: '手动算对盈亏平衡折扣率' }),
        detail: tx({ vi: 'Làm bài tập ở mục bên dưới, sai số tối đa ±1,5 điểm %.', en: 'Complete the exercise in Theory within ±1.5pp.', zh: '在理论页完成计算题，误差 ≤ ±1.5%。' }),
        done: quizSolved,
      },
      {
        id: 'stock',
        title: tx({ vi: 'Nhập hàng sát mức tối ưu', en: 'Order inventory near newsvendor optimum', zh: '精准把控备货量逼近最优解' }),
        detail: tx({ vi: 'Lợi nhuận kỳ vọng đạt ít nhất 98% mức của số lượng nhập tối ưu, tự đặt số lượng (không dùng nút tối ưu).', en: 'Achieve ≥98% of optimal-stock profit manually (without clicking optimizer).', zh: '手动设置备货量，期望利润达到最优备货的 98% 以上。' }),
        done: !usedOptimizer && plan.stockUnits > 0 && stockOpt.profitM > 0 && o.profitM >= stockOpt.profitM * 0.98,
      },
      {
        id: 'affiliate',
        title: tx({ vi: 'Chạy affiliate KOC có lãi tăng thêm', en: 'Run profitable incremental KOC affiliate', zh: '实现达人联盟正向增量盈利' }),
        detail: tx({ vi: 'Affiliate mang về ít nhất 15% số đơn và lãi tăng thêm của kênh này dương.', en: 'Affiliate drives ≥15% of orders with positive incremental profit.', zh: '联盟订单占比 ≥ 15% 且增量利润为正。' }),
        done: o.orders > 0 && affRow.orders >= 0.15 * o.orders && affRow.incProfitM > 0,
      },
      {
        id: 'live',
        title: tx({ vi: 'Phiên live KOC hoặc KOL có lãi thật', en: 'Run a profitable KOC or KOL live session', zh: '让 KOC 或 KOL 直播场次实现净盈利' }),
        detail: tx({ vi: 'Chọn KOC tầm trung hoặc KOL Mega Live và đạt lãi tăng thêm dương cho phiên live (gợi ý: ngành, sàn, mức giảm tối thiểu).', en: 'Choose Mid-tier KOC or KOL Mega Live with positive incremental live profit.', zh: '选择腰部 KOC 或头部 KOL 并实现直播增量利润 > 0。' }),
        done: (plan.liveMode === 'koc' || plan.liveMode === 'kol') && liveRow.incProfitM > 0,
      },
      {
        id: 'returns',
        title: tx({ vi: 'Kéo tỷ lệ hoàn hủy xuống dưới mức nền của ngành', en: 'Push return rate below category baseline', zh: '将退货率压至行业基准以下' }),
        detail: tx({ vi: `Tỷ lệ hoàn hủy chung thấp hơn ${fmtPct(cat.baseReturnPct, 1)} dù có đơn từ livestream, KOC.`, en: `Blended return rate below ${fmtPct(cat.baseReturnPct, 1)} even with live/KOC traffic.`, zh: `即便含直播与达人订单，综合退货率仍低于 ${fmtPct(cat.baseReturnPct, 1)}。` }),
        done: o.orders > 0 && o.returnRate * 100 < cat.baseReturnPct,
      },
      {
        id: 'incremental',
        title: tx({ vi: 'Phát hiện kênh “ROAS đẹp nhưng không tạo thêm”', en: 'Spot high-ROAS low-incrementality channels', zh: '识别“虚高 ROAS 低增量”渠道' }),
        detail: tx({ vi: 'Ở tab P&L, chuyển bảng nguồn đơn sang chế độ Tăng thêm thật và so với ROAS sàn báo cáo.', en: 'Switch the order-source table on the P&L tab to True Incremental mode.', zh: '在 P&L 页将订单来源表切换至「真实增量」视图对比。' }),
        done: visitedIncremental,
      },
      {
        id: 'campaign',
        title: tx({ vi: 'Hoàn thành mùa sale 4 đợt hạng A trở lên', en: 'Finish 4-wave season with Grade A or S', zh: '以 A 或 S 级完成 4 波大促' }),
        detail: tx({ vi: 'Đạt từ 75/100: thu được ít nhất 75% phần lợi nhuận tăng thêm mà kế hoạch tham chiếu tạo ra.', en: 'Score ≥75/100 relative to the oracle benchmark.', zh: '得分 ≥ 75/100（相对参考最优方案）。' }),
        done: report !== null && (report.grade === 'A' || report.grade === 'S'),
      },
    ];
  }, [outcome, normal, campaignActive, eventId, quizSolved, usedOptimizer, plan, stockOpt, cat, visitedIncremental, report, tx]);

  const selectCls = 'w-full px-2.5 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs font-semibold disabled:opacity-60';
  const leftoverNote =
    ctx.leftover === 'clearance'
      ? tx({
          vi: `Xả ${fmtNum(outcome.leftoverUnits)} sản phẩm tồn (thu về 50% giá vốn)`,
          en: `Clear ${fmtNum(outcome.leftoverUnits)} leftover units (50% COGS recovery)`,
          zh: `清仓 ${fmtNum(outcome.leftoverUnits)} 件余货（回收 50% 成本）`,
        })
      : tx({
          vi: `Lưu kho ${fmtNum(outcome.leftoverUnits)} sản phẩm sang đợt sau (3%)`,
          en: `Carry ${fmtNum(outcome.leftoverUnits)} units to next wave (3% holding cost)`,
          zh: `结转 ${fmtNum(outcome.leftoverUnits)} 件至下波（3% 仓储费）`,
        });

  const { banner: resumeBanner } = useSimAutosave({
    slug: lab.slug,
    data: { ...core.coreSave, categoryId, eventId, shockId, plan, tab, visitedIncremental, quizSolved },
    label: campaign
      ? tx({ vi: `chiến dịch đang chạy (đã chốt ${campaign.decisions.length} kỳ)`, en: `campaign active (${campaign.decisions.length} committed)`, zh: `战役进行中（已确认 ${campaign.decisions.length} 期）` })
      : report
        ? tx({ vi: `đã có kết quả chiến dịch, hạng ${report.grade}`, en: `campaign finished, grade ${report.grade}`, zh: `战役已结束，评级 ${report.grade}` })
        : tx({ vi: 'đang thử ở Sandbox', en: 'exploring in Sandbox', zh: '沙盒演练中' }),
    fromShareLink: [...searchParams.keys()].length > 0,
    apply: (d) => {
      if (d.categoryId !== undefined) setCategoryId(d.categoryId);
      if (d.eventId !== undefined) setEventId(d.eventId);
      if (d.shockId !== undefined) setShockId(d.shockId);
      if (d.plan !== undefined) setPlan(d.plan);
      if (d.tab !== undefined) setTab(d.tab);
      if (d.visitedIncremental !== undefined) setVisitedIncremental(d.visitedIncremental);
      if (d.quizSolved !== undefined) setQuizSolved(d.quizSolved);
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
            {campaignActive
              ? tx({ vi: `Quyết định ${WAVE_LABELS[wIndex]}`, en: `${WAVE_LABELS[wIndex]} decision`, zh: `${WAVE_LABELS[wIndex]} 决策` })
              : tx({ vi: 'Thiết lập đợt sale', en: 'Sale setup', zh: '大促设定' })}
          </h2>

          <label className="block">
            <span className="text-xs font-semibold text-ink-600 block mb-1">{tx({ vi: 'Ngành hàng', en: 'Category', zh: '类目' })}</span>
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
                  {ECOM_CATEGORY_TEXT[c.id] ? tx(ECOM_CATEGORY_TEXT[c.id].title) : c.titleVi}
                </option>
              ))}
            </select>
            <span className="text-[11px] text-ink-500 block mt-1 leading-snug">
              {ECOM_CATEGORY_TEXT[cat.id] ? tx(ECOM_CATEGORY_TEXT[cat.id].product) : cat.productVi}: {tx({ vi: 'niêm yết', en: 'list', zh: '吊牌价' })} {fmtVnd(cat.listPriceVnd)}, {tx({ vi: 'giá vốn', en: 'COGS', zh: '成本' })} {fmtVnd(cat.cogsVnd)}.{' '}
              {ECOM_CATEGORY_TEXT[cat.id] ? tx(ECOM_CATEGORY_TEXT[cat.id].insight) : cat.insightVi}
            </span>
          </label>

          <div className="space-y-1.5">
            <span className="text-xs font-semibold text-ink-600 block">{tx({ vi: 'Sàn', en: 'Platform', zh: '平台' })}</span>
            <div className="grid grid-cols-2 gap-1.5 text-[11px] font-bold">
              {(['shopee', 'tiktok'] as const).map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => set({ platform: p })}
                  className={`px-2 py-1.5 rounded-lg border ${plan.platform === p ? 'bg-ink-900 text-white border-ink-900' : 'border-slate-200 text-ink-700'}`}
                >
                  {tx(ECOM_PLATFORM_TEXT[p].title)}
                </button>
              ))}
            </div>
            <div className="text-[10.5px] text-ink-500 leading-snug">
              {tx({ vi: 'Phí:', en: 'Fees:', zh: '费率：' })} {fmtPct(cat.commissionPct[plan.platform], 1)} {tx({ vi: 'cố định', en: 'fixed', zh: '固定' })} + {PLATFORMS[plan.platform].transactionPct}% {tx({ vi: 'giao dịch', en: 'txn', zh: '交易' })}
              {PLATFORMS[plan.platform].perOrderVnd ? ` + ${fmtVnd(PLATFORMS[plan.platform].perOrderVnd)}/${tx({ vi: 'đơn', en: 'order', zh: '单' })}` : ''}. {tx(ECOM_PLATFORM_TEXT[plan.platform].insight)}
            </div>
          </div>

          {!campaignActive && (
            <div className="grid grid-cols-2 gap-2">
              <label className="block">
                <span className="text-xs font-semibold text-ink-600 block mb-1">{tx({ vi: 'Bối cảnh', en: 'Wave', zh: '大促波次' })}</span>
                <select value={eventId} disabled={computing} onChange={(e) => setEventId(e.target.value)} className={selectCls}>
                  {MEGA_EVENTS.map((ev) => (
                    <option key={ev.id} value={ev.id}>
                      {ecomEventTitle(ev.id, ev.titleVi)}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block">
                <span className="text-xs font-semibold text-ink-600 block mb-1">{tx({ vi: 'Biến cố', en: 'Shock', zh: '突发冲击' })}</span>
                <select value={shockId} disabled={computing} onChange={(e) => setShockId(e.target.value)} className={selectCls}>
                  {SHOCKS.map((s) => (
                    <option key={s.id} value={s.id}>
                      {ecomShockTitle(s.id, s.titleVi)}
                    </option>
                  ))}
                </select>
              </label>
              <span className="col-span-2 text-[10.5px] text-ink-500 leading-snug">
                {ecomEventDesc(ctx.market.event.id, ctx.market.event.descVi)} {ctx.market.shock.id !== 'none' ? ecomShockDesc(ctx.market.shock.id, ctx.market.shock.descVi) : ''}
              </span>
            </div>
          )}
          {campaignActive && (
            <div className="rounded-xl bg-brand-50 border border-brand-200 p-2.5 text-[11px] text-brand-900 leading-snug">
              <b>{ecomEventTitle(ctx.market.event.id, ctx.market.event.titleVi)}</b> • {ecomShockTitle(ctx.market.shock.id, ctx.market.shock.titleVi)}.{' '}
              {tx({
                vi: `Tồn đầu đợt ${fmtNum(ctx.state.carryUnits)} sản phẩm, điểm shop ${ctx.state.rating.toFixed(2)}★, ${fmtNum(ctx.state.followers)} người theo dõi.`,
                en: `Carry-in stock ${fmtNum(ctx.state.carryUnits)} units, rating ${ctx.state.rating.toFixed(2)}★, ${fmtNum(ctx.state.followers)} followers.`,
                zh: `期初库存 ${fmtNum(ctx.state.carryUnits)} 件，评分 ${ctx.state.rating.toFixed(2)}★，粉丝 ${fmtNum(ctx.state.followers)} 人。`,
              })}
            </div>
          )}

          <div className="pt-2 border-t border-slate-100 space-y-3">
            <span className="text-xs font-bold text-ink-700">{tx({ vi: 'Giá và khuyến mãi', en: 'Pricing & promos', zh: '价格与促销' })}</span>
            <Slider label="Flash Sale" value={plan.flashPct} display={`${plan.flashPct}%`} min={0} max={50} onChange={(v) => set({ flashPct: v })} />
            <Slider
              label={tx({ vi: 'Voucher shop (có đơn tối thiểu)', en: 'Shop voucher (min. spend)', zh: '店铺满减券' })}
              value={plan.voucherPct}
              display={`${plan.voucherPct}%`}
              min={0}
              max={25}
              onChange={(v) => set({ voucherPct: v })}
              hint={tx({
                vi: `Giá bán ${fmtVnd(outcome.pricePerUnit)} • giảm tổng ${fmtPct(outcome.totalDiscountPct, 1)} • hòa vốn ở ${fmtPct(outcome.breakEvenDiscountPct, 1)}`,
                en: `Price ${fmtVnd(outcome.pricePerUnit)} • stacked ${fmtPct(outcome.totalDiscountPct, 1)} • breakeven ${fmtPct(outcome.breakEvenDiscountPct, 1)}`,
                zh: `到手价 ${fmtVnd(outcome.pricePerUnit)} • 叠降 ${fmtPct(outcome.totalDiscountPct, 1)} • 盈亏平衡 ${fmtPct(outcome.breakEvenDiscountPct, 1)}`,
              })}
            />
            <label className="flex items-start gap-2 text-xs font-semibold text-ink-700 cursor-pointer">
              <input type="checkbox" checked={plan.xtra} onChange={(e) => set({ xtra: e.target.checked })} className="accent-brand-600 mt-0.5" />
              <span>
                {tx({
                  vi: `Gói Voucher/Freeship Xtra của sàn (+${PLATFORMS[plan.platform].xtraFeePct}% phí, +${fmtPct(PLATFORMS[plan.platform].xtraLift * 100)} chuyển đổi)`,
                  en: `Platform Voucher/Freeship Xtra (+${PLATFORMS[plan.platform].xtraFeePct}% fee, +${fmtPct(PLATFORMS[plan.platform].xtraLift * 100)} CVR)`,
                  zh: `平台免邮/券 Xtra 计划（+${PLATFORMS[plan.platform].xtraFeePct}% 费率，+${fmtPct(PLATFORMS[plan.platform].xtraLift * 100)} 转化）`,
                })}
              </span>
            </label>
          </div>

          <div className="pt-2 border-t border-slate-100 space-y-3">
            <span className="text-xs font-bold text-ink-700">{tx({ vi: 'Traffic', en: 'Traffic', zh: '流量来源' })}</span>
            <Slider label={tx({ vi: 'Quảng cáo nội sàn', en: 'In-platform ads', zh: '站内广告' })} value={plan.adsM} display={fmtM(plan.adsM)} min={0} max={MAX_ADS_M} step={5} onChange={(v) => set({ adsM: v })} />
            <Slider
              label={tx({ vi: 'Hoa hồng affiliate KOC', en: 'KOC affiliate comm.', zh: '达人联盟佣金' })}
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
                    {tx(ECOM_LIVE_TEXT[m].title)}
                  </button>
                ))}
              </div>
              <div className="text-[10.5px] text-ink-500 leading-snug">{tx(ECOM_LIVE_TEXT[plan.liveMode].desc)}</div>
              {plan.liveMode === 'inhouse' && (
                <Slider label={tx({ vi: 'Số giờ live trong đợt', en: 'Live hours per wave', zh: '本波直播时长' })} value={plan.liveHours} display={`${plan.liveHours} ${tx({ vi: 'giờ', en: 'hrs', zh: '小时' })}`} min={0} max={40} step={2} onChange={(v) => set({ liveHours: v })} />
              )}
            </div>
          </div>

          <div className="pt-2 border-t border-slate-100 space-y-3">
            <span className="text-xs font-bold text-ink-700">{tx({ vi: 'Vận hành và tồn kho', en: 'Operations & stock', zh: '履约与库存' })}</span>
            <Slider
              label={tx({ vi: 'Đầu tư vận hành (xác nhận COD, đóng gói, CSKH)', en: 'Ops level (COD check, packing, CS)', zh: '履约投入（COD 确认/打包/客服）' })}
              value={plan.opsLevel}
              display={`${plan.opsLevel}/10`}
              min={0}
              max={10}
              onChange={(v) => set({ opsLevel: v })}
              hint={tx({
                vi: `+${fmtVnd(plan.opsLevel * 1000)}/đơn, giảm hoàn hủy ${plan.opsLevel * 3.5}%. Hoàn hủy hiện tại ${fmtPct(outcome.returnRate * 100, 1)}.`,
                en: `+${fmtVnd(plan.opsLevel * 1000)}/order, cuts returns ${plan.opsLevel * 3.5}%. Current return rate ${fmtPct(outcome.returnRate * 100, 1)}.`,
                zh: `+${fmtVnd(plan.opsLevel * 1000)}/单，降退货 ${plan.opsLevel * 3.5}%。当前退货率 ${fmtPct(outcome.returnRate * 100, 1)}。`,
              })}
            />
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-semibold">
                <span>{tx({ vi: 'Nhập hàng cho đợt', en: 'Stock ordered', zh: '本波备货量' })}</span>
                <span className="text-[10.5px] text-ink-500">{tx({ vi: `cầu kỳ vọng ${fmtNum(outcome.demandUnits)}`, en: `exp. demand ${fmtNum(outcome.demandUnits)}`, zh: `预期需求 ${fmtNum(outcome.demandUnits)}` })}</span>
              </div>
              <input
                type="number"
                min={0}
                step={50}
                value={plan.stockUnits}
                onChange={(e) => set({ stockUnits: clamp(Math.round(Number(e.target.value) || 0), 0, 100_000) })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs font-semibold tabular-nums"
                aria-label={tx({ vi: 'Số sản phẩm nhập cho đợt', en: 'Units ordered', zh: '备货数量' })}
              />
              <div className="text-[10.5px] text-ink-500">
                {tx({
                  vi: `Xác suất hết hàng ${fmtPct(outcome.stockoutProb * 100)}, tồn sau đợt ${fmtNum(outcome.leftoverUnits)}.`,
                  en: `Stockout risk ${fmtPct(outcome.stockoutProb * 100)}, leftover ${fmtNum(outcome.leftoverUnits)}.`,
                  zh: `缺货概率 ${fmtPct(outcome.stockoutProb * 100)}，波末余货 ${fmtNum(outcome.leftoverUnits)}。`,
                })}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100">
            <button
              type="button"
              onClick={() => resetToCategory(categoryId)}
              className="px-3 py-2 rounded-xl border border-slate-200 hover:border-brand-500 text-[11px] font-bold text-ink-700 inline-flex items-center justify-center gap-1"
            >
              <RotateCcw className="w-3.5 h-3.5" /> {tx({ vi: 'Mặc định ngành', en: 'Default', zh: '默认' })}
            </button>
            <button
              type="button"
              onClick={() => setTab('pricing')}
              className="px-3 py-2 rounded-xl border border-slate-200 hover:border-brand-500 text-[11px] font-bold text-ink-700 inline-flex items-center justify-center gap-1"
            >
              <Boxes className="w-3.5 h-3.5" /> {tx({ vi: 'Giá & tồn kho', en: 'Price & stock', zh: '定价库存' })}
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
              <span className="text-ink-600">{tx({ vi: 'GMV sàn báo cáo', en: 'Reported GMV', zh: '平台表观 GMV' })}</span>
              <b className="tabular-nums">{fmtM(outcome.gmvM)}</b>
            </div>
            <div className="flex justify-between">
              <span className="text-ink-600">{tx({ vi: 'Lợi nhuận đợt', en: 'Wave profit', zh: '本波净利润' })}</span>
              <b className={`tabular-nums ${outcome.profitM >= 0 ? 'text-emerald-700' : 'text-rose-600'}`}>{fmtM(outcome.profitM, 1)}</b>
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
                    {wIndex + 1}/{WAVES}
                  </span>
                )}
              </button>
            ))}
          </div>

          {campaignActive && tab !== 'campaign' && (
            <div className="bg-brand-50 border border-brand-200 rounded-xl px-4 py-2.5 text-xs text-brand-900">
              {tx({
                vi: `Đang trong mùa sale: số liệu dùng bối cảnh ${WAVE_LABELS[wIndex]} (${ctx.market.shock.titleVi}), tồn kho, điểm shop và người theo dõi tích lũy từ các đợt trước. Bấm Chốt ở tab Mùa sale 4 đợt.`,
                en: `Season active: numbers reflect ${WAVE_LABELS[wIndex]} (${ecomShockTitle(ctx.market.shock.id, ctx.market.shock.titleVi)}), carry-in stock, rating, and followers. Lock in on the 4-wave season tab.`,
                zh: `大促赛季中：数据同步 ${WAVE_LABELS[wIndex]}（${ecomShockTitle(ctx.market.shock.id, ctx.market.shock.titleVi)}）、结转库存、评分与粉丝。请在「4 波大促赛季」页锁定。`,
              })}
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
      <SimReportPanel
        getReport={async () => (await import('../report/adapters/ecom')).buildEcomReport(lab, { ctx, campaignActive, report, process: core.processInfo(missions, quizSolved) })}
        campaignDone={Boolean(report)}
        campaignActive={campaignActive}
      />
      <SimAiPanel lab={lab} getSnapshot={buildAppendixMd} campaignDone={Boolean(report)} />
    </div>
  );
};
