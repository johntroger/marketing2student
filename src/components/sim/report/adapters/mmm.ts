import {
  BRAND_SCALES, CHANNEL_IDS, EVENT_MAP, INDUSTRIES, type IndustryModel, type MarketEvent,
} from '../../../../services/budgetMmm/presets';
import {
  marginalAnalysis, computeAttribution, isEnabled, steadyOutcome, unitEconomics, zeroVector, type ChannelVector, type ScenarioContext,
} from '../../../../services/budgetMmm/engine';
import { CAMPAIGN_MONTHS, TAIL_MONTHS, gradeCampaign, simulateHorizon, type MonthDecision } from '../../../../services/budgetMmm/campaign';
import type { SimLabMeta } from '../../../../services/simEconomyService';
import type { CampaignReport } from '../../budget/CampaignPanel';
import { fmtM, fmtPct, fmtVnd, fmtX } from '../../budget/format';
import { MMM_INDUSTRY_TITLE, MMM_SCALE_TITLE, mmmChannelName, mmmChannelShort, mmmEventLesson, mmmEventTitle, mmmMonthLabel, simL } from '../../simText';
import { tx } from '../../../../i18n/i18nService';
import { findCampaignScope, topDiffs } from '../analyze';
import { buildReport, kpi, numCell } from '../buildReport';
import type { CampaignInput, Finding, Knob, Lever, ProcessInfo } from '../types';

const sum = (v: ChannelVector) => CHANNEL_IDS.reduce((s, id) => s + v[id], 0);
/** Tổng tiền của `total`, chia theo tỷ lệ của `mix`. */
const compose = (total: number, mix: ChannelVector): ChannelVector => {
  const s = sum(mix);
  const out = zeroVector();
  if (s > 0) CHANNEL_IDS.forEach((id) => (out[id] = (mix[id] / s) * total));
  return out;
};

export function mmmLevers(): Lever<MonthDecision>[] {
  const share = (d: MonthDecision, id: (typeof CHANNEL_IDS)[number]) => (sum(d.spend) > 0 ? (d.spend[id] / sum(d.spend)) * 100 : 0);
  const text = (d: MonthDecision) => (id: (typeof CHANNEL_IDS)[number]) => `${mmmChannelShort(id)} ${fmtPct(share(d, id))}`;
  return [
    {
      id: 'pacing',
      label: simL('Nhịp chi theo tháng', 'Monthly pacing', '月度预算节奏'),
      swap: (d, r) => ({ ...d, spend: compose(sum(r.spend), sum(d.spend) > 0 ? d.spend : r.spend) }),
      describe: (d) => fmtM(sum(d.spend)),
      advice: simL(
        'dồn quỹ vào tháng có nhu cầu cao và giá quảng cáo chưa tăng, giảm chi ở tháng CPM đắt; không chia đều theo quán tính.',
        'shift the pool to months with high demand and normal media prices, cut months with expensive CPM; do not split evenly by habit.',
        '将预算集中到需求高且媒体价格正常的月份，CPM 昂贵时减少投入，避免机械均分。',
      ),
      theory: 'Pacing & Pulsing, Adstock',
    },
    {
      id: 'mix',
      label: simL('Phân bổ giữa các kênh', 'Channel mix', '渠道配比'),
      swap: (d, r) => (sum(r.spend) > 0 ? { ...d, spend: compose(sum(d.spend), r.spend) } : d),
      describe: (d) => CHANNEL_IDS.map(text(d)).join(', '),
      compare: (d, r) => topDiffs(CHANNEL_IDS, (id) => share(d, id) - share(r, id), text(d), text(r)),
      advice: simL(
        'chuyển tiền từ kênh có mPOAS dưới 1 sang kênh có mPOAS cao nhất cho tới khi các kênh gần bằng nhau ở biên.',
        'move money from channels with mPOAS below 1 to those with the highest mPOAS until the margins are roughly equal.',
        '把预算从 mPOAS 低于 1 的渠道转到最高的渠道，直到各渠道边际回报接近。',
      ),
      theory: simL('Hill & Adstock, cân bằng biên (mPOAS)', 'Hill & Adstock, equimarginal rule (mPOAS)', 'Hill 与 Adstock、等边际原则（mPOAS）'),
    },
    {
      id: 'voucher',
      label: simL('Mức voucher', 'Voucher level', '优惠券力度'),
      swap: (d, r) => ({ ...d, voucherPct: r.voucherPct }),
      describe: (d) => `${d.voucherPct}%`,
      advice: simL(
        'chỉ giảm sâu khi khách nhạy giá (mùa sale); tháng thường, voucher chủ yếu trợ giá cho người đằng nào cũng mua.',
        'go deep only when shoppers are price-sensitive (sale season); in normal months vouchers mostly subsidise buyers who would pay anyway.',
        '仅在价格敏感的大促期加大折扣；平时优惠券多半在补贴本来就会购买的顾客。',
      ),
      theory: simL('Độ co giãn theo giá', 'Price elasticity', '价格弹性'),
    },
  ];
}

export function mmmCampaign(industry: IndustryModel, scaleMult: number, report: CampaignReport): CampaignInput<MonthDecision> | null {
  const months = report.student.months.filter((x) => !x.isTail);
  const calendar = months.map((x) => x.eventId);
  const mine: MonthDecision[] = months.map((x) => ({ spend: x.spend, voucherPct: x.voucherPct }));
  const ref: MonthDecision[] = report.oracle.spends.map((spend, i) => ({ spend, voucherPct: report.oracle.vouchers[i] }));
  const all = [industry, ...INDUSTRIES].flatMap((ind) => [scaleMult, ...BRAND_SCALES.map((s) => s.mult)].map((mult) => ({ ind, mult })));
  const run = (s: (typeof all)[number], decisions: MonthDecision[], noiseSeed?: number) =>
    simulateHorizon({ industry: s.ind, scaleMult: s.mult, calendar, decisions, noiseSeed });
  const scope = findCampaignScope(all, (s) => run(s, mine).expectedContributionM, report.student.expectedContributionM);
  if (!scope) return null;
  const scale = BRAND_SCALES.find((s) => s.mult === scope.mult);
  return {
    scope: `${tx(MMM_INDUSTRY_TITLE[scope.ind.id])}${scale ? ` | ${tx(MMM_SCALE_TITLE[scale.id])}` : ''} | ${simL('Tổng chi', 'Total spend', '总投入')} ${fmtM(report.student.totalSpendM)}`,
    periodWord: simL('tháng', 'month', '月'),
    valueLabel: simL('lợi nhuận góp', 'contribution profit', '贡献利润'),
    baseLabel: simL('Không chi marketing', 'No marketing at all', '零营销投入'),
    tailLabel: simL(`${TAIL_MONTHS} tháng sau chiến dịch (adstock còn lại)`, `${TAIL_MONTHS} months after (remaining adstock)`, `战役后 ${TAIL_MONTHS} 个月（剩余 Adstock）`),
    periods: months.slice(0, CAMPAIGN_MONTHS).map((x, i) => ({
      label: mmmMonthLabel(i, x.label),
      event: mmmEventTitle(x.eventId, EVENT_MAP[x.eventId].titleVi),
      lesson: x.eventId === 'normal' ? '' : mmmEventLesson(x.eventId, EVENT_MAP[x.eventId].lessonVi),
      mineM: x.expected.contributionM,
      refM: report.oracleHorizon.months[i].expected.contributionM,
    })),
    mine,
    ref,
    levers: mmmLevers(),
    simulate: (ds) => run(scope, ds).expectedContributionM,
    simulateNoisy: (seed) => run(scope, mine, seed).realizedContributionM,
    realizedM: report.student.realizedContributionM,
    expectedM: report.student.expectedContributionM,
    baseM: report.zeroM,
    grade: report.grade,
    score: report.score,
    gradeFn: gradeCampaign,
  };
}

export interface MmmArgs {
  industry: IndustryModel;
  scaleId: (typeof BRAND_SCALES)[number]['id'];
  scaleMult: number;
  event: MarketEvent;
  voucherPct: number;
  spend: ChannelVector;
  campaignActive: boolean;
  report: CampaignReport | null;
  process: ProcessInfo;
}

export function buildMmmReport(lab: SimLabMeta, a: MmmArgs) {
  const { industry, spend } = a;
  const ctx: ScenarioContext = { industry, scaleMult: a.scaleMult, voucherPct: a.voucherPct, event: a.event };
  const o = steadyOutcome(ctx, spend);
  const marginal = marginalAnalysis(ctx, spend).filter((x) => isEnabled(industry, x.id));
  const unit = unitEconomics(ctx, o);
  const att = computeAttribution(ctx, spend);
  const name = (id: (typeof CHANNEL_IDS)[number]) => mmmChannelName(industry, id);
  const active = marginal.filter((x) => spend[x.id] > 0.01);

  const status = {
    off: simL('Không chi', 'Inactive', '未投放'),
    below_threshold: simL('Dưới ngưỡng kích hoạt', 'Below threshold', '低于激活阈值'),
    scale_up: simL('Còn dư địa', 'Headroom', '尚有空间'),
    near_optimal: simL('Gần tối ưu', 'Near optimal', '接近最优'),
    over_spent: simL('Vượt điểm tối ưu', 'Over-spent', '超出最优点'),
  };

  const findings: Finding[] = [];
  const over = active.filter((x) => x.status === 'over_spent');
  if (over.length)
    findings.push({
      tone: 'bad',
      title: simL('Có kênh đang chi quá điểm hòa vốn biên', 'Some channels spend past marginal break-even', '部分渠道投入已超过边际盈亏点'),
      evidence: over.map((x) => `${name(x.id)}: mPOAS ${fmtX(x.mPoas)}, ${simL('chi', 'spend', '投入')} ${fmtM(spend[x.id], 1)}`).join('; '),
      action: simL('Giảm chi ở các kênh này cho tới khi mPOAS về 1, chuyển phần dư sang kênh còn dư địa.', 'Cut these channels until mPOAS returns to 1 and move the rest to channels with headroom.', '削减这些渠道直至 mPOAS 回到 1，并转移到仍有空间的渠道。'),
      theory: simL('Lợi suất giảm dần, cân bằng biên', 'Diminishing returns, equimarginal rule', '边际递减、等边际原则'),
    });
  const below = active.filter((x) => x.status === 'below_threshold');
  if (below.length)
    findings.push({
      tone: 'warn',
      title: simL('Có kênh chi chưa tới ngưỡng tạo hiệu quả', 'Some channels sit below the activation threshold', '部分渠道低于激活阈值'),
      evidence: below.map((x) => `${name(x.id)}: ${simL('bão hòa', 'saturation', '饱和度')} ${fmtPct(o.channels[x.id].saturation * 100)}, ${simL('chi', 'spend', '投入')} ${fmtM(spend[x.id], 1)}`).join('; '),
      action: simL('Hoặc tăng qua ngưỡng, hoặc tắt hẳn để dồn tiền; rải mỏng là phương án kém nhất.', 'Either push past the threshold or switch off and concentrate; spreading thin is the worst option.', '要么突破阈值，要么关闭并集中预算；分散撒网效果最差。'),
      theory: simL('Đường cong Hill chữ S', 'S-shaped Hill curve', 'S 型 Hill 曲线'),
    });
  const claimed = att.trueIncrementalM > 0 ? att.platformTotalM / att.trueIncrementalM : 0;
  if (claimed > 1.2)
    findings.push({
      tone: 'warn',
      title: simL('Nền tảng quảng cáo tự báo cáo cao hơn thực tế', 'Ad platforms over-report', '广告平台自报数据虚高'),
      evidence: simL(
        `Các nền tảng nhận ${fmtM(att.platformTotalM)} doanh thu, gấp ${fmtX(claimed)} phần tăng thêm thật (${fmtM(att.trueIncrementalM)}).`,
        `Platforms claim ${fmtM(att.platformTotalM)} revenue, ${fmtX(claimed)} the true incremental ${fmtM(att.trueIncrementalM)}.`,
        `平台自报营收 ${fmtM(att.platformTotalM)}，为真实增量 ${fmtM(att.trueIncrementalM)} 的 ${fmtX(claimed)}。`,
      ),
      action: simL('Quyết định ngân sách theo ROAS tăng thêm (Shapley hoặc thử nghiệm giữ lại), không theo ROAS nền tảng.', 'Budget on incremental ROAS (Shapley or holdout tests), not platform ROAS.', '依据增量 ROAS（Shapley 或留出实验）而非平台 ROAS 决策。'),
      theory: 'Shapley vs Last-click',
    });
  if (Number.isFinite(unit.ltvCac) && unit.newCustomers > 0)
    findings.push({
      tone: unit.ltvCac >= 3 ? 'good' : unit.ltvCac >= 1 ? 'warn' : 'bad',
      title: unit.ltvCac >= 3 ? simL('Kinh tế đơn vị khỏe', 'Healthy unit economics', '单位经济健康') : simL('Kinh tế đơn vị còn mỏng', 'Thin unit economics', '单位经济偏弱'),
      evidence: `LTV/CAC ${fmtX(unit.ltvCac)}; CAC ${fmtVnd(unit.cacVnd)}; LTV ${fmtVnd(unit.ltvVnd)}`,
      action: unit.ltvCac >= 3 ? undefined : simL('Nâng tỷ lệ mua lại (CRM) hoặc giảm CAC trước khi tăng ngân sách. Mốc tham khảo thường dùng là 3.', 'Lift repeat rate (CRM) or lower CAC before scaling. A commonly used benchmark is 3.', '先提升复购（CRM）或降低 CAC 再扩量，常用参考值为 3。'),
      theory: 'LTV/CAC',
    });

  const value = (s: ChannelVector, voucherPct = a.voucherPct) => steadyOutcome({ ...ctx, voucherPct }, s).contributionM;
  const scaled = (k: number) => compose(sum(spend) * k, spend);
  const step = (v: number) => (v > 0.01 ? [0.8 * v, 1.2 * v] : [5 * a.scaleMult]);
  const knobs: Knob[] = [
    { label: simL('Tổng ngân sách', 'Total budget', '总预算'), current: fmtM(sum(spend)), options: [0.8, 1.2].map((k) => ({ label: fmtM(sum(spend) * k), valueM: value(scaled(k)) })) },
    { label: 'Voucher', current: `${a.voucherPct}%`, options: [-5, 5].map((d) => a.voucherPct + d).filter((v) => v >= 0 && v <= 30).map((v) => ({ label: `${v}%`, valueM: value(spend, v) })) },
    ...marginal.map((x) => ({ label: mmmChannelShort(x.id), current: fmtM(spend[x.id], 1), options: step(spend[x.id]).map((v) => ({ label: fmtM(v, 1), valueM: value({ ...spend, [x.id]: v }) })) })),
  ];

  return buildReport(lab, {
    fileBase: `bao-cao-ngan-sach-${industry.id}`,
    process: a.process,
    campaign: a.report ? (mmmCampaign(industry, a.scaleMult, a.report) ?? 'unavailable') : null,
    plan: {
      context: [
        [simL('Ngành', 'Industry', '行业'), tx(MMM_INDUSTRY_TITLE[industry.id])],
        [simL('Quy mô', 'Scale', '规模'), tx(MMM_SCALE_TITLE[a.scaleId])],
        [simL('Bối cảnh', 'Event', '市场背景'), mmmEventTitle(a.event.id, a.event.titleVi)],
        [simL('Ngân sách tháng và voucher', 'Monthly budget and voucher', '月预算与优惠券'), `${fmtM(sum(spend))}, ${a.voucherPct}%`],
      ],
      objectiveLabel: simL('lợi nhuận góp mỗi tháng', 'monthly contribution profit', '月贡献利润'),
      objectiveM: o.contributionM,
      kpis: [
        kpi(simL('Lợi nhuận góp/tháng', 'Contribution/month', '月贡献利润'), fmtM(o.contributionM, 1), o.contributionM >= 0 ? 'plain' : 'bad'),
        kpi(simL('Lợi nhuận nhờ marketing', 'Profit from marketing', '营销带来的利润'), fmtM(o.incrementalProfitM, 1), o.incrementalProfitM >= 0 ? 'good' : 'bad'),
        kpi(simL('ROAS tăng thêm', 'Incremental ROAS', '增量 ROAS'), sum(spend) > 0 ? fmtX(o.incrementalRevenueM / sum(spend)) : '–'),
        kpi('LTV/CAC', fmtX(unit.ltvCac)),
      ],
      tables: [
        {
          title: simL('Hiệu quả từng kênh', 'Channel performance', '各渠道表现'),
          cols: [
            { label: simL('Kênh', 'Channel', '渠道') },
            { label: simL('Chi', 'Spend', '投入'), num: true },
            { label: simL('Bão hòa', 'Saturation', '饱和度'), num: true },
            { label: simL('ROAS nền tảng', 'Platform ROAS', '平台 ROAS'), num: true },
            { label: simL('ROAS tăng thêm', 'Incremental ROAS', '增量 ROAS'), num: true },
            { label: 'mPOAS', num: true },
            { label: simL('Trạng thái', 'Status', '状态') },
          ],
          rows: marginal.map((x) => {
            const r = att.rows.find((q) => q.id === x.id)!;
            const ratio = (v: number) => (r.spendM > 0 ? numCell(v / r.spendM, fmtX(v / r.spendM)) : '–');
            const sat = o.channels[x.id].saturation * 100;
            return [name(x.id), numCell(spend[x.id], fmtM(spend[x.id], 1)), numCell(sat, fmtPct(sat)), ratio(r.platformReportedM), ratio(r.shapleyM), numCell(x.mPoas, fmtX(x.mPoas)), status[x.status]];
          }),
        },
      ],
      findings,
      knobs: a.campaignActive ? null : knobs,
    },
    method: simL(
      'Mô hình MMM giảng dạy: đường cong Hill, adstock hình học, cộng hưởng kênh, Shapley chính xác trên 6 kênh. Tham số hiệu chỉnh theo mốc công khai 2026.',
      'Teaching MMM: Hill curves, geometric adstock, channel synergy and exact Shapley over 6 channels. Parameters are calibrated to public 2026 benchmarks.',
      '教学用 MMM：Hill 曲线、几何 Adstock、渠道协同与 6 渠道精确 Shapley。参数按 2026 年公开基准校准。',
    ),
  });
}
