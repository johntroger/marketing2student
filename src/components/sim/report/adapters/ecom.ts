import { CATEGORIES, EVENT_MAP, FLASH_SLOT_MIN_PCT, LIVE_MODES, LIVE_ORDER, SHOCK_MAP, type CategorySpec } from '../../../../services/ecomLive/presets';
import { evaluate, type Ctx, type Plan } from '../../../../services/ecomLive/engine';
import { WAVES, gradeCampaign, simulateCampaign } from '../../../../services/ecomLive/campaign';
import type { SimLabMeta } from '../../../../services/simEconomyService';
import type { EcomCampaignReport } from '../../ecom/CampaignPanel';
import { fmtM, fmtNum, fmtPct, fmtVnd, fmtX } from '../../budget/format';
import {
  ECOM_CATEGORY_TEXT, ECOM_LIVE_TEXT, ECOM_PLATFORM_TEXT, ECOM_SOURCE_TEXT, ecomEventTitle, ecomShockLesson, ecomShockTitle, simL,
} from '../../simText';
import { tx } from '../../../../i18n/i18nService';
import { findCampaignScope } from '../analyze';
import { buildReport, kpi, numCell } from '../buildReport';
import type { CampaignInput, Finding, Knob, Lever, ProcessInfo } from '../types';

const platform = (p: Plan) => tx(ECOM_PLATFORM_TEXT[p.platform].short);
const live = (p: Plan) => `${tx(ECOM_LIVE_TEXT[p.liveMode].title)}${p.liveMode === 'inhouse' ? ` ${p.liveHours} ${simL('giờ', 'hrs', '小时')}` : ''}`;
const price = (p: Plan) => `Flash ${p.flashPct}% + voucher ${p.voucherPct}%${p.xtra ? ' + Xtra' : ''}`;
const units = (v: number) => `${fmtNum(v)} ${simL('sản phẩm', 'units', '件')}`;

export function ecomLevers(): Lever<Plan>[] {
  return [
    {
      id: 'platform',
      label: simL('Chọn sàn', 'Platform choice', '平台选择'),
      swap: (d, r) => ({ ...d, platform: r.platform }),
      describe: platform,
      advice: simL('chọn sàn theo nguồn khách của ngành: hàng tìm kiếm hợp Shopee, hàng cần trình diễn và KOC hợp TikTok Shop.', 'pick the platform by where the category’s buyers come from: search-led goods suit Shopee, demo and KOC-led goods suit TikTok Shop.', '按品类流量来源选平台：搜索型商品适合 Shopee，演示与达人型商品适合 TikTok Shop。'),
      theory: simL('Search commerce và Discovery commerce', 'Search vs discovery commerce', '货架电商与兴趣电商'),
    },
    {
      id: 'price',
      label: simL('Giảm giá & gói Xtra', 'Discounts & Xtra', '折扣与 Xtra'),
      swap: (d, r) => ({ ...d, flashPct: r.flashPct, voucherPct: r.voucherPct, xtra: r.xtra }),
      describe: price,
      advice: simL('giảm đủ để vào khung chiến dịch của sàn rồi dừng; mỗi điểm giảm thêm ăn thẳng vào biên của cả những đơn đằng nào cũng có.', 'discount just enough to qualify for the campaign page, then stop; every extra point eats margin on orders you would win anyway.', '折扣达到活动门槛即可；每多一个点都会侵蚀本来就能成交订单的利润。'),
      theory: simL('Độ co giãn theo giá, điểm hòa vốn khuyến mãi', 'Price elasticity, promotion break-even', '价格弹性、促销盈亏平衡'),
    },
    {
      id: 'traffic',
      label: simL('Quảng cáo & affiliate', 'Ads & affiliate', '广告与达人联盟'),
      swap: (d, r) => ({ ...d, adsM: r.adsM, affiliatePct: r.affiliatePct }),
      describe: (p) => `${simL('quảng cáo', 'ads', '广告')} ${fmtM(p.adsM)}, KOC ${p.affiliatePct}%`,
      advice: simL('chi quảng cáo theo lãi tăng thêm, không theo ROAS của sàn; hoa hồng KOC dưới ngưỡng thì gần như không ai nhận bán.', 'fund ads on incremental profit, not platform ROAS; below a threshold, KOC commission attracts almost nobody.', '按增量利润而非平台 ROAS 投放；达人佣金低于门槛几乎无人带货。'),
      theory: 'Incrementality, Cannibalization',
    },
    {
      id: 'live',
      label: 'Livestream',
      swap: (d, r) => ({ ...d, liveMode: r.liveMode, liveHours: r.liveHours }),
      describe: live,
      advice: simL('so chi phí cố định của từng hình thức live với lượng đơn tăng thêm; KOL lớn chỉ đáng khi mức giảm giá đủ hấp dẫn và không vướng scandal.', 'weigh each format’s fixed cost against incremental orders; a big KOL pays off only with a strong enough deal and no scandal.', '将各直播形式的固定成本与增量订单比较；头部主播仅在优惠够强且无负面事件时划算。'),
      theory: simL('Chi phí cố định và biến đổi, tính tăng thêm', 'Fixed vs variable cost, incrementality', '固定与变动成本、增量性'),
    },
    {
      id: 'ops',
      label: simL('Vận hành & đóng gói', 'Operations & packing', '运营与包装'),
      swap: (d, r) => ({ ...d, opsLevel: r.opsLevel }),
      describe: (p) => `${p.opsLevel}/10`,
      advice: simL('đầu tư vận hành để giảm hoàn hủy và giữ điểm shop, vì điểm shop kéo tỷ lệ chuyển đổi của các đợt sau.', 'invest in operations to cut returns and protect the shop rating, which lifts conversion in later waves.', '投入运营以降低退货并维护店铺评分，评分会提升后续波次转化率。'),
      theory: 'SERVQUAL, Return rate',
    },
    {
      id: 'stock',
      label: simL('Lượng nhập kho', 'Stock purchased', '备货量'),
      swap: (d, r) => ({ ...d, stockUnits: r.stockUnits }),
      describe: (p) => units(p.stockUnits),
      advice: simL('nhập theo tỷ lệ tới hạn Newsvendor: biên càng dày so với chi phí tồn thì càng nên chịu dư hàng.', 'stock to the Newsvendor critical ratio: the thicker the margin versus holding cost, the more buffer you should carry.', '按报童模型临界比备货：毛利相对滞销成本越高，越应多备。'),
      theory: 'Newsvendor',
    },
  ];
}

export function ecomCampaign(current: CategorySpec, report: EcomCampaignReport): CampaignInput<Plan> | null {
  const waves = report.expected.waves;
  const shocks = waves.map((w) => w.shockId);
  const mine = waves.map((w) => w.plan);
  const run = (cat: CategorySpec, decisions: Plan[], noiseSeed?: number) => simulateCampaign({ cat, shocks, decisions, noiseSeed }).totalM;
  const cat = findCampaignScope([current, ...CATEGORIES], (c) => run(c, mine), report.expected.totalM);
  if (!cat || waves.length !== WAVES) return null;
  return {
    scope: tx(ECOM_CATEGORY_TEXT[cat.id].title),
    periodWord: simL('đợt', 'wave', '波次'),
    valueLabel: simL('tổng lợi nhuận', 'total profit', '总利润'),
    baseLabel: simL('Bán bình thường, không khuyến mãi', 'Plain selling, no promotion', '常规销售、无促销'),
    tailLabel: '',
    periods: waves.map((w, i) => ({
      label: simL(w.label, `Wave ${w.label.replace(/^\D+/, '')}`, `${w.label.replace(/^\D+/, '')} 波次`),
      event: ecomShockTitle(w.shockId, SHOCK_MAP[w.shockId].titleVi),
      lesson: w.shockId === 'none' ? '' : ecomShockLesson(w.shockId, SHOCK_MAP[w.shockId].lessonVi),
      mineM: w.outcome.profitM,
      refM: report.oracle.result.waves[i].outcome.profitM,
    })),
    mine,
    ref: report.oracle.decisions,
    levers: ecomLevers(),
    simulate: (ds) => run(cat, ds),
    simulateNoisy: (seed) => run(cat, mine, seed),
    realizedM: report.realized.totalM,
    expectedM: report.expected.totalM,
    baseM: report.zeroM,
    grade: report.grade,
    score: report.score,
    gradeFn: gradeCampaign,
  };
}

export interface EcomArgs {
  ctx: Ctx;
  campaignActive: boolean;
  report: EcomCampaignReport | null;
  process: ProcessInfo;
}

export function buildEcomReport(lab: SimLabMeta, a: EcomArgs) {
  const { cat, plan, market } = a.ctx;
  const o = evaluate(a.ctx);
  const findings: Finding[] = [];
  if (o.totalDiscountPct > o.breakEvenDiscountPct)
    findings.push({
      tone: 'bad',
      title: simL('Giảm giá sâu hơn điểm hòa vốn: càng bán càng lỗ', 'Discount is past break-even: every order loses money', '折扣超过盈亏点：卖得越多亏得越多'),
      evidence: simL(`Giảm tổng ${fmtPct(o.totalDiscountPct, 1)}, hòa vốn ở ${fmtPct(o.breakEvenDiscountPct, 1)}.`, `Total discount ${fmtPct(o.totalDiscountPct, 1)}, break-even at ${fmtPct(o.breakEvenDiscountPct, 1)}.`, `总折扣 ${fmtPct(o.totalDiscountPct, 1)}，盈亏点 ${fmtPct(o.breakEvenDiscountPct, 1)}。`),
      action: simL('Hạ Flash Sale hoặc voucher xuống dưới điểm hòa vốn, bù bằng traffic hoặc combo.', 'Bring Flash Sale or voucher below break-even and compensate with traffic or bundles.', '将折扣降至盈亏点以下，以流量或组合装弥补。'),
      theory: simL('Điểm hòa vốn khuyến mãi', 'Promotion break-even', '促销盈亏平衡'),
    });
  if (!o.inCampaign && market.event.campaignMinPct > 0)
    findings.push({
      tone: 'warn',
      title: simL('Chưa đủ điều kiện vào trang chiến dịch của sàn', 'Not eligible for the platform campaign page', '未达到平台活动页门槛'),
      evidence: simL(`Cần giảm ít nhất ${market.event.campaignMinPct}%, đang giảm ${fmtPct(o.totalDiscountPct, 1)}.`, `Needs at least ${market.event.campaignMinPct}% off; you give ${fmtPct(o.totalDiscountPct, 1)}.`, `需至少优惠 ${market.event.campaignMinPct}%，当前 ${fmtPct(o.totalDiscountPct, 1)}。`),
      action: simL('Kiểm tra xem phần traffic được thêm có bù nổi biên mất đi không trước khi giảm thêm.', 'Check that the extra traffic outweighs the margin you give up before cutting further.', '加大折扣前，先核算新增流量能否弥补利润损失。'),
      theory: 'Promotion mechanics',
    });
  if (o.stockoutProb > 0.35)
    findings.push({
      tone: 'warn',
      title: simL('Nguy cơ hết hàng cao', 'High stock-out risk', '缺货风险高'),
      evidence: simL(`Xác suất hết hàng ${fmtPct(o.stockoutProb * 100)}, dự kiến mất ${fmtNum(o.lostOrders)} đơn.`, `Stock-out probability ${fmtPct(o.stockoutProb * 100)}, about ${fmtNum(o.lostOrders)} orders lost.`, `缺货概率 ${fmtPct(o.stockoutProb * 100)}，预计损失 ${fmtNum(o.lostOrders)} 单。`),
      action: simL(`So với tỷ lệ tới hạn ${fmtPct(o.criticalRatio * 100)} để quyết định có nên nhập thêm.`, `Compare against the critical ratio of ${fmtPct(o.criticalRatio * 100)} before buying more.`, `与临界比 ${fmtPct(o.criticalRatio * 100)} 对比后决定是否补货。`),
      theory: 'Newsvendor',
    });
  const losers = o.rows.filter((r) => r.incProfitM < -0.05 && r.id !== 'organic');
  if (losers.length)
    findings.push({
      tone: 'bad',
      title: simL('Có nguồn đơn lỗ khi tính phần tăng thêm', 'Some order sources lose money incrementally', '部分订单来源按增量计算亏损'),
      evidence: losers.map((r) => `${tx(ECOM_SOURCE_TEXT[r.id])}: ${simL('lãi tăng thêm', 'incremental profit', '增量利润')} ${fmtM(r.incProfitM, 1)}, ROAS ${simL('sàn', 'platform', '平台')} ${fmtX(r.reportedRoas)}`).join('; '),
      action: simL('Giảm chi ở nguồn này; ROAS trên sàn vẫn đẹp vì tính cả đơn đằng nào cũng có.', 'Cut this source; its platform ROAS looks fine only because it counts orders you would have won anyway.', '削减该来源；平台 ROAS 好看是因为计入了本来就会成交的订单。'),
      theory: 'Incrementality',
    });
  if (plan.liveMode !== 'none' && o.totalDiscountPct < LIVE_MODES[plan.liveMode].minDiscountPct)
    findings.push({
      tone: 'warn',
      title: simL('Livestream thiếu deal đủ mạnh', 'Livestream lacks a strong enough deal', '直播优惠力度不足'),
      evidence: simL(`${live(plan)} cần giảm từ ${LIVE_MODES[plan.liveMode].minDiscountPct}%, đang ${fmtPct(o.totalDiscountPct, 1)} nên chuyển đổi chỉ còn một nửa.`, `${live(plan)} needs ${LIVE_MODES[plan.liveMode].minDiscountPct}% off; at ${fmtPct(o.totalDiscountPct, 1)} conversion halves.`, `${live(plan)}需至少 ${LIVE_MODES[plan.liveMode].minDiscountPct}% 优惠，当前 ${fmtPct(o.totalDiscountPct, 1)}，转化减半。`),
      action: simL('Tăng ưu đãi riêng cho phiên live hoặc chọn hình thức live rẻ hơn.', 'Add a live-only deal or pick a cheaper live format.', '增加直播专享优惠或选择成本更低的直播形式。'),
      theory: 'Live commerce',
    });
  if (o.returnRate * 100 > cat.baseReturnPct + 2)
    findings.push({
      tone: 'warn',
      title: simL('Hoàn hủy cao hơn mặt bằng ngành', 'Returns above the category norm', '退货率高于品类水平'),
      evidence: `${fmtPct(o.returnRate * 100, 1)} / ${simL('mức nền', 'baseline', '基准')} ${cat.baseReturnPct}%`,
      action: simL('Tăng mức vận hành, giảm phụ thuộc live KOL và affiliate có tỷ lệ hoàn cao.', 'Raise operations quality and rely less on KOL live and affiliate traffic with high return rates.', '提升运营水平，减少对高退货率的主播与达人流量的依赖。'),
      theory: 'Return rate',
    });
  if (o.profitM > 0 && o.netMarginPct >= 12)
    findings.push({
      tone: 'good',
      title: simL('Biên lợi nhuận ròng tốt', 'Healthy net margin', '净利率良好'),
      evidence: `${fmtPct(o.netMarginPct, 1)}; ${simL('lãi góp mỗi đơn', 'contribution per order', '每单贡献')} ${fmtVnd(o.contributionPerOrder)}`,
      theory: 'Unit economics',
    });

  const value = (patch: Partial<Plan>) => evaluate({ ...a.ctx, plan: { ...plan, ...patch } }).profitM;
  const around = (v: number, d: number, lo: number, hi: number) => [v - d, v + d].filter((q) => q >= lo && q <= hi);
  const knob = <K extends keyof Plan>(label: string, key: K, options: Plan[K][], text: (p: Plan) => string): Knob => ({
    label,
    current: text(plan),
    options: options.map((v) => ({ label: text({ ...plan, [key]: v }), valueM: value({ [key]: v } as Partial<Plan>) })),
  });
  const knobs: Knob[] = [
    knob('Flash Sale', 'flashPct', around(plan.flashPct, 5, 0, 50), (p) => `${p.flashPct}%`),
    knob('Voucher', 'voucherPct', around(plan.voucherPct, 5, 0, 25), (p) => `${p.voucherPct}%`),
    knob(simL('Quảng cáo nội sàn', 'In-platform ads', '站内广告'), 'adsM', plan.adsM > 0 ? [plan.adsM * 0.8, plan.adsM * 1.2] : [10], (p) => fmtM(p.adsM, 1)),
    knob(simL('Hoa hồng KOC', 'KOC commission', '达人佣金'), 'affiliatePct', around(plan.affiliatePct, 3, 0, 30), (p) => `${p.affiliatePct}%`),
    knob('Livestream', 'liveMode', LIVE_ORDER.filter((m) => m !== plan.liveMode), live),
    knob(simL('Vận hành', 'Operations', '运营'), 'opsLevel', around(plan.opsLevel, 2, 0, 10), (p) => `${p.opsLevel}/10`),
    knob(simL('Lượng nhập', 'Stock', '备货量'), 'stockUnits', [0.8, 1.2].map((k) => Math.round(plan.stockUnits * k)), (p) => units(p.stockUnits)),
    knob(simL('Gói Xtra', 'Xtra programme', 'Xtra 服务包'), 'xtra', [!plan.xtra], (p) => (p.xtra ? simL('bật', 'on', '开') : simL('tắt', 'off', '关'))),
    knob(simL('Sàn', 'Platform', '平台'), 'platform', [plan.platform === 'shopee' ? 'tiktok' : 'shopee'], platform),
  ];

  const pnl: [string, number][] = [
    [simL('GMV theo giá niêm yết', 'GMV at list price', '标价 GMV'), o.listValueM],
    [simL('Giảm giá', 'Discounts', '折扣'), -o.discountM],
    [simL('Hoàn, hủy', 'Returns and cancellations', '退货与取消'), -o.returnLossM],
    [simL('Doanh thu thuần', 'Net revenue', '净收入'), o.netRevenueM],
    [simL('Giá vốn', 'COGS', '商品成本'), -o.cogsM],
    [simL('Phí sàn', 'Platform fees', '平台费用'), -o.platformFeeM],
    [simL('Hoa hồng KOC và live', 'KOC and live commission', '达人与直播佣金'), -o.commissionM],
    [simL('Quảng cáo', 'Ads', '广告'), -o.adsM],
    [simL('Chi phí cố định livestream', 'Livestream fixed cost', '直播固定成本'), -o.liveFixedM],
    [simL('Vận hành, đóng gói', 'Operations and packing', '运营与包装'), -o.opsM],
    [simL('Vận chuyển hoàn', 'Return shipping', '退货运费'), -o.returnCostM],
    [simL('Chi phí tồn kho', 'Inventory cost', '库存成本'), -o.inventoryCostM],
    [simL('Lợi nhuận đợt', 'Wave profit', '本波利润'), o.profitM],
  ];

  return buildReport(lab, {
    fileBase: `bao-cao-tmdt-${cat.id}`,
    process: a.process,
    campaign: a.report ? (ecomCampaign(cat, a.report) ?? 'unavailable') : null,
    plan: {
      context: [
        [simL('Ngành và sàn', 'Category and platform', '品类与平台'), `${tx(ECOM_CATEGORY_TEXT[cat.id].title)}, ${platform(plan)}`],
        [simL('Bối cảnh', 'Context', '市场背景'), `${ecomEventTitle(market.event.id, EVENT_MAP[market.event.id].titleVi)}; ${ecomShockTitle(market.shock.id, market.shock.titleVi)}`],
        [simL('Giá', 'Pricing', '定价'), `${price(plan)} → ${fmtVnd(o.pricePerUnit)}${plan.flashPct >= FLASH_SLOT_MIN_PCT ? '' : ` (${simL('chưa đủ vào khung Flash Sale', 'below the Flash Sale slot threshold', '未达闪购坑位门槛')})`}`],
        [simL('Kéo khách', 'Traffic', '引流'), `${simL('quảng cáo', 'ads', '广告')} ${fmtM(plan.adsM)}, KOC ${plan.affiliatePct}%, ${live(plan)}`],
        [simL('Vận hành và kho', 'Operations and stock', '运营与库存'), `${plan.opsLevel}/10, ${units(plan.stockUnits)}`],
      ],
      objectiveLabel: simL('lợi nhuận đợt sale', 'sale wave profit', '大促利润'),
      objectiveM: o.profitM,
      kpis: [
        kpi(simL('Lợi nhuận đợt', 'Wave profit', '本波利润'), fmtM(o.profitM, 1), o.profitM >= 0 ? 'good' : 'bad'),
        kpi(simL('Biên lợi nhuận ròng', 'Net margin', '净利率'), fmtPct(o.netMarginPct, 1)),
        kpi(simL('GMV sàn báo cáo', 'Reported GMV', '平台报告 GMV'), fmtM(o.gmvM)),
        kpi(simL('Nguy cơ hết hàng', 'Stock-out risk', '缺货概率'), fmtPct(o.stockoutProb * 100)),
      ],
      tables: [
        {
          title: simL('Từ GMV tới lợi nhuận', 'From GMV to profit', '从 GMV 到利润'),
          cols: [{ label: simL('Khoản', 'Item', '项目') }, { label: simL('Giá trị', 'Value', '金额'), num: true }],
          rows: pnl.map(([label, v]) => [label, numCell(v, fmtM(v, 1))]),
        },
        {
          title: simL('Hiệu quả từng nguồn đơn', 'By order source', '各订单来源'),
          cols: [
            { label: simL('Nguồn', 'Source', '来源') },
            { label: simL('Đơn', 'Orders', '订单'), num: true },
            { label: simL('Tỷ lệ hoàn', 'Return rate', '退货率'), num: true },
            { label: simL('ROAS sàn', 'Platform ROAS', '平台 ROAS'), num: true },
            { label: simL('Lãi tăng thêm', 'Incremental profit', '增量利润'), num: true },
          ],
          rows: o.rows.map((r) => [
            tx(ECOM_SOURCE_TEXT[r.id]),
            numCell(Math.round(r.orders), fmtNum(r.orders)),
            numCell(r.returnRate * 100, fmtPct(r.returnRate * 100, 1)),
            r.reportedRoas > 0 ? numCell(r.reportedRoas, fmtX(r.reportedRoas)) : '–',
            numCell(r.incProfitM, fmtM(r.incProfitM, 1)),
          ]),
        },
      ],
      findings,
      knobs: a.campaignActive ? null : knobs,
    },
    method: simL(
      'Mô hình P&L theo đơn với phí sàn 2026, độ co giãn theo giá đối thủ, phần đơn bị ăn lẫn giữa các nguồn, rủi ro tồn kho Newsvendor; điểm shop và người theo dõi chuyển sang đợt sau.',
      'Per-order P&L with 2026 platform fees, elasticity against rival prices, cannibalisation between sources and Newsvendor stock risk; rating and followers carry to the next wave.',
      '逐单损益模型：2026 平台费率、相对竞品价格弹性、来源间蚕食与报童库存风险；店铺评分与粉丝结转至下一波。',
    ),
  });
}
