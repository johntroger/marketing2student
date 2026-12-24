import { CHANNELS, EVENT_MAP, INDUSTRIES, MONTHLY_DISCOUNT, SEGMENT_IDS, type IndustryModel, type SegmentId } from '../../../../services/crmRetention/presets';
import { evaluate, project, zeroPlan, type Ctx, type Plan, type Quadrant, type SegmentPlan } from '../../../../services/crmRetention/engine';
import { MONTHS, gradeCampaign, simulateCampaign, type CampaignSetup, type MonthDecision } from '../../../../services/crmRetention/campaign';
import type { SimLabMeta } from '../../../../services/simEconomyService';
import type { CrmCampaignReport } from '../../crm/CampaignPanel';
import { fmtM, fmtNum, fmtPct } from '../../budget/format';
import {
  CRM_AB_VARIANTS, CRM_CHANNEL_TEXT, CRM_INDUSTRY_TEXT, CRM_QUADRANT_TEXT, CRM_SEGMENT_TEXT, crmEventLesson, crmEventTitle, crmMonthLabel, simL,
} from '../../simText';
import { tx } from '../../../../i18n/i18nService';
import { findCampaignScope, topDiffs } from '../analyze';
import { buildReport, kpi, numCell } from '../buildReport';
import type { CampaignInput, Finding, Knob, Lever, ProcessInfo } from '../types';

const seg = (s: SegmentId) => tx(CRM_SEGMENT_TEXT[s].short);
const contact = (p: SegmentPlan) =>
  p.freq === 0 ? simL('không gửi', 'no contact', '不触达') : `${tx(CRM_CHANNEL_TEXT[p.channel].title)} ${p.freq} ${simL('tin', 'msgs', '条')}`;
const QUADRANT_KEY: Record<Quadrant, string> = { persuadable: 'persuadables', sure: 'sure', lost_cause: 'lost', sleeping: 'sleeping', none: 'off' };

/** Ghép từng nhóm khách: lấy vài trường của `r`, giữ phần còn lại của `d`. */
const mergeSegments = (d: MonthDecision, r: MonthDecision, pick: (p: SegmentPlan) => Partial<SegmentPlan>): MonthDecision => ({
  ...d,
  plan: {
    ...d.plan,
    segments: Object.fromEntries(SEGMENT_IDS.map((s) => [s, { ...d.plan.segments[s], ...pick(r.plan.segments[s]) }])) as Plan['segments'],
  },
});

export function crmLevers(): Lever<MonthDecision>[] {
  const c = (d: MonthDecision) => (s: SegmentId) => `${seg(s)}: ${contact(d.plan.segments[s])}`;
  const load = (p: SegmentPlan) => p.freq * CHANNELS[p.channel].engagement;
  const v = (d: MonthDecision) => (s: SegmentId) => `${seg(s)}: ${d.plan.segments[s].freq > 0 ? d.plan.segments[s].voucherPct : 0}%`;
  const vp = (d: MonthDecision, s: SegmentId) => (d.plan.segments[s].freq > 0 ? d.plan.segments[s].voucherPct : 0);
  return [
    {
      id: 'contact',
      label: simL('Kênh & tần suất gửi', 'Channel & frequency', '渠道与触达频次'),
      swap: (d, r) => mergeSegments(d, r, ({ channel, freq }) => ({ channel, freq })),
      describe: (d) => SEGMENT_IDS.map(c(d)).join('; '),
      compare: (d, r) => topDiffs(SEGMENT_IDS, (s) => load(d.plan.segments[s]) - load(r.plan.segments[s]), c(d), c(r)),
      advice: simL('gửi theo mức tăng thêm của từng nhóm: dồn tin cho nhóm phản hồi, giảm tần suất ở nhóm sắp chặn, không gửi đại trà.', 'contact by each segment’s uplift: more messages to responsive groups, fewer to those about to opt out, no blasting.', '按各分群增量触达：多触达有响应的人群，对临近退订者降频，避免群发。'),
      theory: 'Uplift Modeling, RFM',
    },
    {
      id: 'voucher',
      label: simL('Voucher từng nhóm', 'Vouchers by segment', '各分群优惠券'),
      swap: (d, r) => mergeSegments(d, r, ({ voucherPct }) => ({ voucherPct })),
      describe: (d) => SEGMENT_IDS.map(v(d)).join('; '),
      compare: (d, r) => topDiffs(SEGMENT_IDS, (s) => vp(d, s) - vp(r, s), v(d), v(r)),
      advice: simL('chỉ phát voucher cho nhóm cần cú hích; phát cho khách trung thành là trợ giá và tập cho họ thói quen chờ giảm giá.', 'give vouchers only where a nudge is needed; giving them to loyal buyers is a subsidy and trains them to wait for deals.', '仅向需要刺激的人群发券；给忠诚客发券等于补贴并养成等优惠的习惯。'),
      theory: simL('Sure things và trợ giá, giá tham chiếu', 'Sure things and subsidy, reference price', '必买群体与补贴、参考价格'),
    },
    {
      id: 'automation',
      label: simL('Automation theo hành vi', 'Behavioural automation', '行为自动化'),
      swap: (d, r) => ({ ...d, plan: { ...d.plan, automation: r.plan.automation, holdoutPct: r.plan.holdoutPct } }),
      describe: (d) => (d.plan.automation ? simL('bật', 'on', '开启') : simL('tắt', 'off', '关闭')),
      advice: simL('bật khi tập khách đủ lớn để phần tương tác tăng thêm bù chi phí cố định.', 'turn it on when the base is large enough for the extra engagement to cover the fixed cost.', '当客户基数足以让新增互动覆盖固定成本时开启。'),
      theory: 'Marketing Automation',
    },
    {
      id: 'ship',
      label: simL('Quyết định sau A/B test', 'A/B test decision', 'A/B 测试决策'),
      swap: (d, r) => ({ ...d, ship: r.ship }),
      describe: (d) => (d.ship ? simL('triển khai B', 'ship B', '上线 B') : simL('giữ A', 'keep A', '保留 A')),
      advice: simL('đọc kết quả đúng ngày đã định trước với đủ cỡ mẫu, xem khoảng tin cậy chứ không chỉ p-value ở ngày đẹp nhất.', 'read the result on the pre-set day with enough sample, and look at the confidence interval, not the p-value on its best day.', '在预定日期、样本充足时读取结果，关注置信区间而非最好一天的 p 值。'),
      theory: simL('Kiểm định giả thuyết, Peeking', 'Hypothesis testing, peeking', '假设检验与偷看问题'),
    },
  ];
}

export function crmCampaign(current: IndustryModel, report: CrmCampaignReport): CampaignInput<MonthDecision> | null {
  const months = report.graded.months;
  if (months.length !== MONTHS) return null;
  const setup: CampaignSetup = { events: months.map((x) => x.eventId), ab: months.flatMap((x) => (x.ab ? [x.ab] : [])) };
  const mine = months.map((x) => x.decision);
  const run = (ind: IndustryModel, decisions: MonthDecision[], noiseSeed?: number) => simulateCampaign({ ind, setup, decisions, noiseSeed }).valueM;
  const ind = findCampaignScope([current, ...INDUSTRIES], (i) => run(i, mine), report.graded.valueM);
  if (!ind) return null;
  // Điểm chấm bỏ nhóm đối chứng; phần may rủi dùng đúng kế hoạch đã chạy, có nhóm đối chứng.
  const played = report.expected.months.map((x) => x.decision);
  const present = (v: number, i: number) => v / Math.pow(1 + MONTHLY_DISCOUNT, i);
  const variants = months.flatMap((x) => (x.ab ? [`${crmMonthLabel(x.ab.month, x.label)}: ${tx(CRM_AB_VARIANTS[x.ab.variantId].title)}, ${simL('hiệu ứng thật', 'true effect', '真实效果')} ${x.ab.trueLift > 0 ? '+' : ''}${fmtPct(x.ab.trueLift * 100)}`] : []));
  return {
    scope: `${tx(CRM_INDUSTRY_TEXT[ind.id].title)} | A/B: ${variants.join('; ')}`,
    periodWord: simL('tháng', 'month', '月'),
    valueLabel: simL('giá trị chiến dịch (lợi nhuận + tài sản khách hàng)', 'campaign value (profit + customer equity)', '战役价值（利润 + 客户资产）'),
    baseLabel: simL('Không gửi gì trong 6 tháng', 'No contact for 6 months', '6 个月不触达'),
    tailLabel: simL('Tài sản khách hàng cuối kỳ (Customer Equity)', 'Closing customer equity', '期末客户资产'),
    periods: months.map((x, i) => ({
      label: crmMonthLabel(i, x.label),
      event: crmEventTitle(x.eventId, EVENT_MAP[x.eventId].titleVi),
      lesson: x.eventId === 'normal' ? '' : crmEventLesson(x.eventId, EVENT_MAP[x.eventId].lessonVi ?? ''),
      mineM: present(x.outcome.profitM, i),
      refM: present(report.oracle.result.months[i].outcome.profitM, i),
    })),
    mine,
    ref: report.oracle.decisions,
    levers: crmLevers(),
    simulate: (ds) => run(ind, ds),
    simulateNoisy: (seed) => run(ind, played, seed),
    realizedM: report.realized.valueM,
    expectedM: report.expected.valueM,
    baseM: report.zeroM,
    grade: report.grade,
    score: report.score,
    gradeFn: gradeCampaign,
  };
}

export interface CrmArgs {
  ctx: Ctx;
  campaignActive: boolean;
  report: CrmCampaignReport | null;
  process: ProcessInfo;
}

export function buildCrmReport(lab: SimLabMeta, a: CrmArgs) {
  const { ind, plan, market } = a.ctx;
  const o = evaluate(a.ctx);
  const zero = project(ind, zeroPlan()).valueM;
  const created = (p: Plan) => project(ind, p).valueM - zero;
  const proj = project(ind, plan);
  const objectiveM = proj.valueM - zero;

  const findings: Finding[] = [];
  const subsidised = o.rows.filter((r) => r.subsidyM > 0.05 && r.plan.voucherPct > 0).sort((x, y) => y.subsidyM - x.subsidyM);
  if (o.voucherM > 0.1 && o.subsidyM > 0.5 * o.voucherM)
    findings.push({
      tone: 'bad',
      title: simL('Phần lớn tiền voucher trợ giá cho đơn đằng nào cũng có', 'Most voucher money subsidises orders you would get anyway', '大部分优惠券补贴了本来就会成交的订单'),
      evidence: `${fmtM(o.subsidyM, 1)} / ${fmtM(o.voucherM, 1)} (${subsidised.slice(0, 2).map((r) => `${seg(r.id)} ${fmtM(r.subsidyM, 1)}`).join(', ')})`,
      action: simL('Bỏ voucher ở nhóm trợ giá lớn nhất, thay bằng quyền lợi không tốn biên.', 'Drop vouchers for the most subsidised segment and offer non-price perks instead.', '取消补贴最多分群的优惠券，改用非价格权益。'),
      theory: 'Uplift: Sure things',
    });
  const sleeping = o.rows.filter((r) => r.quadrant === 'sleeping');
  if (sleeping.length)
    findings.push({
      tone: 'bad',
      title: simL('Có nhóm mua ít đi vì bị gửi quá dày', 'Some segments buy less because of over-messaging', '部分分群因过度触达而减少购买'),
      evidence: sleeping.map((r) => `${seg(r.id)}: ${r.deltaPp.toFixed(1)} ${simL('điểm %', 'pp', '个百分点')}, ${contact(r.plan)}`).join('; '),
      action: simL('Giảm tần suất hoặc ngừng gửi nhóm này.', 'Lower the frequency or stop contacting them.', '降低频次或停止触达。'),
      theory: 'Uplift: Sleeping dogs',
    });
  const lost = o.rows.filter((r) => r.quadrant !== 'none' && r.incProfitM < -0.05);
  if (lost.length)
    findings.push({
      tone: 'warn',
      title: simL('Có nhóm gửi tin không đủ bù chi phí', 'Contact does not pay back in some segments', '部分分群触达无法回本'),
      evidence: lost.map((r) => `${seg(r.id)}: ${fmtM(r.incProfitM, 1)}`).join('; '),
      action: simL('Đổi sang kênh rẻ hơn, hạ voucher, hoặc ngừng gửi.', 'Switch to a cheaper channel, cut the voucher, or stop.', '改用更便宜渠道、降低券额或停止触达。'),
      theory: simL('Lợi nhuận tăng thêm', 'Incremental profit', '增量利润'),
    });
  if (o.optOutPct > 1.5)
    findings.push({
      tone: 'warn',
      title: simL('Tỷ lệ hủy nhận tin cao', 'High opt-out rate', '退订率偏高'),
      evidence: `${fmtPct(o.optOutPct, 1)}/${simL('tháng', 'month', '月')}, ${fmtNum(o.optOuts)} ${simL('khách', 'customers', '位客户')}`,
      action: simL('Mất quyền liên hệ là mất tài sản dài hạn: giảm tần suất SMS/ZNS, bật automation theo hành vi.', 'Losing permission to contact is a long-term loss: cut SMS/ZNS frequency and use behavioural automation.', '失去触达许可即长期资产流失：降低 SMS/ZNS 频次并启用行为自动化。'),
      theory: 'Permission Marketing, CLV',
    });
  if (plan.holdoutPct === 0)
    findings.push({
      tone: 'warn',
      title: simL('Không có nhóm đối chứng nên không đo được hiệu quả thật', 'No holdout, so true lift cannot be measured', '无对照组，无法衡量真实增量'),
      evidence: simL(`Doanh thu “gán cho CRM” ${fmtM(o.attributedRevenueM)} so với phần tăng thêm thật ${fmtM(o.incRevenueM)}.`, `Revenue attributed to CRM ${fmtM(o.attributedRevenueM)} versus truly incremental ${fmtM(o.incRevenueM)}.`, `归因于 CRM 的收入 ${fmtM(o.attributedRevenueM)}，真实增量 ${fmtM(o.incRevenueM)}。`),
      action: simL('Giữ lại 5–10% mỗi nhóm không gửi để đo.', 'Keep 5–10% of each segment uncontacted to measure lift.', '每个分群保留 5–10% 不触达以衡量增量。'),
      theory: 'Holdout, Incrementality',
    });
  if (proj.endState.dealIndex > 0.3)
    findings.push({
      tone: 'warn',
      title: simL('Khách đang học thói quen chờ voucher', 'Customers are learning to wait for vouchers', '客户正养成等券习惯'),
      evidence: simL(`Chỉ số chờ giảm giá sau 12 tháng: ${proj.endState.dealIndex.toFixed(2)} (thang 0–1).`, `Deal-waiting index after 12 months: ${proj.endState.dealIndex.toFixed(2)} (0–1).`, `12 个月后等券指数：${proj.endState.dealIndex.toFixed(2)}（0–1）。`),
      action: simL('Giảm mức và phạm vi voucher, xen kẽ quyền lợi khác.', 'Reduce voucher depth and reach, alternate with other perks.', '降低券额与范围，穿插其他权益。'),
      theory: simL('Giá tham chiếu', 'Reference price', '参考价格'),
    });
  const best = [...o.rows].sort((x, y) => y.incProfitM - x.incProfitM)[0];
  if (best && best.incProfitM > 0)
    findings.push({
      tone: 'good',
      title: simL(`${seg(best.id)} là nhóm sinh lời nhất`, `${seg(best.id)} is the most profitable segment to contact`, `${seg(best.id)}是触达收益最高的分群`),
      evidence: `${simL('Lãi tăng thêm', 'Incremental profit', '增量利润')} ${fmtM(best.incProfitM, 1)}, +${best.deltaPp.toFixed(1)} ${simL('điểm % mua', 'pp purchase rate', '个百分点购买率')}`,
      theory: 'Uplift Modeling',
    });

  const patch = (s: SegmentId, q: Partial<SegmentPlan>) => created({ ...plan, segments: { ...plan.segments, [s]: { ...plan.segments[s], ...q } } });
  const around = (v: number, d: number, lo: number, hi: number) => [v - d, v + d].filter((q) => q >= lo && q <= hi);
  const knobs = (): Knob[] => [
    ...SEGMENT_IDS.map((s) => ({ label: `${seg(s)}: ${simL('tần suất', 'frequency', '频次')}`, current: contact(plan.segments[s]), options: around(plan.segments[s].freq, 1, 0, 8).map((freq) => ({ label: contact({ ...plan.segments[s], freq }), valueM: patch(s, { freq }) })) })),
    ...SEGMENT_IDS.filter((s) => plan.segments[s].freq > 0).map((s) => ({ label: `${seg(s)}: voucher`, current: `${plan.segments[s].voucherPct}%`, options: around(plan.segments[s].voucherPct, 5, 0, 30).map((voucherPct) => ({ label: `${voucherPct}%`, valueM: patch(s, { voucherPct }) })) })),
    { label: 'Automation', current: plan.automation ? simL('bật', 'on', '开') : simL('tắt', 'off', '关'), options: [{ label: plan.automation ? simL('tắt', 'off', '关') : simL('bật', 'on', '开'), valueM: created({ ...plan, automation: !plan.automation }) }] },
  ];

  return buildReport(lab, {
    fileBase: `bao-cao-crm-${ind.id}`,
    process: a.process,
    campaign: a.report ? (crmCampaign(ind, a.report) ?? 'unavailable') : null,
    plan: {
      context: [
        [simL('Ngành', 'Industry', '行业'), `${tx(CRM_INDUSTRY_TEXT[ind.id].title)}, ${fmtNum(o.activeCustomers)} ${simL('khách đang hoạt động', 'active customers', '位活跃客户')}`],
        [simL('Bối cảnh', 'Event', '市场背景'), crmEventTitle(market.event.id, market.event.titleVi)],
        ['Automation', plan.automation ? simL('bật', 'on', '开启') : simL('tắt', 'off', '关闭')],
        [simL('Nhóm đối chứng', 'Holdout group', '对照组'), `${plan.holdoutPct}%`],
      ],
      objectiveLabel: simL('giá trị tạo thêm trong 12 tháng', '12-month value created', '12 个月新增价值'),
      objectiveM,
      kpis: [
        kpi(simL('Giá trị tạo thêm 12 tháng', '12-month value created', '12 个月新增价值'), fmtM(objectiveM), objectiveM >= 0 ? 'good' : 'bad'),
        kpi(simL('Lãi tăng thêm tháng này', 'Incremental profit this month', '本月增量利润'), fmtM(o.incProfitM, 1), o.incProfitM >= 0 ? 'plain' : 'bad'),
        kpi(simL('Trợ giá voucher', 'Voucher subsidy', '优惠券补贴'), fmtM(o.subsidyM, 1)),
        kpi(simL('Hủy nhận tin', 'Opt-out', '退订率'), fmtPct(o.optOutPct, 1)),
      ],
      tables: [
        {
          title: simL('Hiệu quả từng nhóm RFM', 'By RFM segment', '各 RFM 分群'),
          cols: [
            { label: simL('Nhóm', 'Segment', '分群') },
            { label: simL('Khách', 'Customers', '客户数'), num: true },
            { label: simL('Kịch bản', 'Plan', '方案') },
            { label: 'Voucher', num: true },
            { label: simL('Tăng tỷ lệ mua (điểm %)', 'Purchase lift (pp)', '购买提升（百分点）'), num: true },
            { label: simL('Lãi tăng thêm', 'Incremental profit', '增量利润'), num: true },
            { label: simL('Loại Uplift', 'Uplift type', 'Uplift 类型') },
          ],
          rows: o.rows.map((r) => [
            seg(r.id),
            numCell(r.count, fmtNum(r.count)),
            contact(r.plan),
            numCell(r.plan.voucherPct, `${r.plan.voucherPct}%`),
            numCell(r.deltaPp, r.deltaPp.toFixed(1)),
            numCell(r.incProfitM, fmtM(r.incProfitM, 1)),
            tx(CRM_QUADRANT_TEXT[QUADRANT_KEY[r.quadrant]].title),
          ]),
        },
      ],
      findings,
      knobs: a.campaignActive ? null : knobs(),
    },
    method: simL(
      'Chuỗi Markov 5 nhóm RFM, phản hồi bão hòa theo số lần tiếp xúc, hủy nhận tin tích lũy, tài sản khách hàng 12 tháng chiết khấu 1%/tháng.',
      'A 5-segment RFM Markov chain with saturating response, cumulative opt-outs and 12-month customer equity discounted at 1% a month.',
      '五个 RFM 分群的马尔可夫链，触达响应饱和、退订累积，12 个月客户资产按每月 1% 折现。',
    ),
  });
}
