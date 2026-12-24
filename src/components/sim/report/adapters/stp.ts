import { CHANNEL_IDS, EVENT_MAP, INDUSTRIES, MEDIA_IDS, type IndustryModel } from '../../../../services/stp4p/presets';
import { QUARTER_DISCOUNT, evaluate, legacyPlan, snapPrice, type Ctx, type Plan, type Pos } from '../../../../services/stp4p/engine';
import { QUARTERS, gradeCampaign, simulateCampaign } from '../../../../services/stp4p/campaign';
import type { SimLabMeta } from '../../../../services/simEconomyService';
import type { StpCampaignReport } from '../../stp/CampaignPanel';
import { fmtM, fmtNum, fmtPct } from '../../budget/format';
import { fmtPrice } from '../../pricing/format';
import {
  STP_MEDIA_TEXT, STP_TARGET_MODE_TEXT, simL, stpAttrTitle, stpChannelTitle, stpEventLesson, stpEventTitle, stpIndTitle, stpQuarterLabel, stpSegTitle, stpWarningText,
} from '../../simText';
import { tx } from '../../../../i18n/i18nService';
import { findCampaignScope } from '../analyze';
import { buildReport, kpi, numCell } from '../buildReport';
import type { CampaignInput, Finding, Knob, Lever, ProcessInfo } from '../types';

const segName = (ind: IndustryModel, i: number) => stpSegTitle(ind.id, ind.segments[i].id, ind.segments[i].titleVi);
const attr = (ind: IndustryModel, k: 0 | 1) => stpAttrTitle(ind.id, k, ind.attrs[k].titleVi);
const who = (ind: IndustryModel, p: Plan) => {
  const mode = tx(STP_TARGET_MODE_TEXT[p.targeting].title);
  if (p.targeting === 'mass') return mode;
  return `${mode}: ${segName(ind, p.primary)}${p.targeting === 'dual' ? ` + ${segName(ind, p.secondary)}` : ''}`;
};
const posText = (ind: IndustryModel, p: Plan) => `${attr(ind, 0)} ${p.pos[0]}, ${attr(ind, 1)} ${p.pos[1]}`;
const covText = (ind: IndustryModel, p: Plan) => CHANNEL_IDS.map((c) => `${stpChannelTitle(ind.id, c, ind.channels[c].titleVi)} ${p.cov[c]}%`).join(', ');
const promoText = (p: Plan) => `${fmtM(p.promoM)} (${MEDIA_IDS.map((m) => `${tx(STP_MEDIA_TEXT[m].title)} ${p.mix[m]}%`).join(', ')})`;

export function stpLevers(ind: IndustryModel): Lever<Plan>[] {
  return [
    {
      id: 'targeting',
      label: simL('Chọn thị trường mục tiêu', 'Targeting', '目标市场选择'),
      swap: (d, r) => ({ ...d, targeting: r.targeting, primary: r.primary, secondary: r.secondary }),
      describe: (p) => who(ind, p),
      advice: simL('chọn phân khúc theo độ hấp dẫn và khả năng thắng, không chỉ theo quy mô; tập trung giúp truyền thông hiệu quả hơn đại trà.', 'choose segments on attractiveness and ability to win, not size alone; focus makes media work harder than mass.', '按吸引力与制胜能力而非仅规模选择细分市场；聚焦使传播更高效。'),
      theory: 'STP (Segmentation, Targeting)',
    },
    {
      id: 'product',
      label: simL('Định vị sản phẩm (Product)', 'Product positioning', '产品定位'),
      swap: (d, r) => ({ ...d, pos: [...r.pos] as Pos }),
      describe: (p) => posText(ind, p),
      advice: simL('đặt sản phẩm gần điểm lý tưởng của khách mục tiêu nhưng tránh chỗ đối thủ mạnh hơn đã đứng; đổi vị trí từ từ vì nhận thức thay đổi chậm.', 'sit close to the target’s ideal point but away from stronger rivals; move gradually because perception lags.', '靠近目标客群理想点并避开更强竞品；认知变化缓慢，宜逐步调整。'),
      theory: 'Perceptual Map, POD/POP',
    },
    {
      id: 'price',
      label: simL('Giá (Price)', 'Price', '价格'),
      swap: (d, r) => ({ ...d, priceVnd: r.priceVnd }),
      describe: (p) => fmtPrice(p.priceVnd),
      advice: simL('định giá theo mức sẵn sàng trả của phân khúc mục tiêu, tránh vượt mặt đối thủ ở sân nhà của họ vì họ sẽ giảm giá trả đũa.', 'price to the target segment’s willingness to pay, and avoid overtaking rivals on their home turf, which triggers price cuts.', '按目标客群支付意愿定价，避免在竞品主场压过对手而引发降价反击。'),
      theory: 'Value-based Pricing',
    },
    {
      id: 'place',
      label: simL('Phân phối (Place)', 'Distribution (Place)', '渠道'),
      swap: (d, r) => ({ ...d, cov: { ...d.cov, ...r.cov } }),
      describe: (p) => covText(ind, p),
      advice: simL('phủ đúng kênh khách mục tiêu hay mua trước, vì mỗi điểm phủ ở kênh khác vẫn tốn chi phí cố định.', 'cover the channels your target actually shops in first; every coverage point elsewhere still costs money.', '先覆盖目标客群常用渠道；其他渠道的覆盖同样产生固定成本。'),
      theory: 'Physical Availability',
    },
    {
      id: 'promotion',
      label: simL('Truyền thông (Promotion)', 'Promotion', '传播'),
      swap: (d, r) => ({ ...d, promoM: r.promoM, mix: { ...d.mix, ...r.mix } }),
      describe: promoText,
      advice: simL('chọn cơ cấu kênh theo thói quen truyền thông của khách mục tiêu và giữ ngân sách đều, vì nhận biết chỉ giữ lại một phần qua mỗi quý.', 'match the media mix to the target’s habits and keep spending steady, since only part of awareness carries over each quarter.', '按目标客群媒体习惯配置渠道并保持稳定投入，知名度每季仅部分留存。'),
      theory: 'IMC, Mental Availability',
    },
  ];
}

export function stpCampaign(current: IndustryModel, report: StpCampaignReport): CampaignInput<Plan> | null {
  const quarters = report.expected.quarters;
  if (quarters.length !== QUARTERS) return null;
  const setup = { events: quarters.map((q) => q.eventId) };
  const mine = quarters.map((q) => q.plan);
  const fits = (i: IndustryModel) => mine.every((p) => p.primary < i.segments.length && p.secondary < i.segments.length);
  const run = (ind: IndustryModel, plans: Plan[], seed?: number) => simulateCampaign(ind, setup, plans, seed).valueM;
  const ind = findCampaignScope([current, ...INDUSTRIES].filter(fits), (i) => run(i, mine), report.expected.valueM);
  if (!ind) return null;
  const present = (v: number, i: number) => v / Math.pow(1 + QUARTER_DISCOUNT, i);
  return {
    scope: stpIndTitle(ind.id, ind.titleVi),
    periodWord: simL('quý', 'quarter', '季度'),
    valueLabel: simL('giá trị chiến dịch (lợi nhuận + vị thế cuối kỳ)', 'campaign value (profit + closing position)', '战役价值（利润 + 期末地位）'),
    baseLabel: simL('Giữ nguyên phương án cũ', 'Keep the legacy plan', '保持原方案'),
    tailLabel: simL('Giá trị vị thế sau chiến dịch', 'Value of the closing brand position', '战役后品牌地位价值'),
    periods: quarters.map((q, i) => ({
      label: stpQuarterLabel(i, q.label),
      event: stpEventTitle(q.eventId, EVENT_MAP[q.eventId].titleVi),
      lesson: q.eventId === 'normal' ? '' : stpEventLesson(q.eventId, EVENT_MAP[q.eventId].lessonVi),
      mineM: present(q.outcome.profitM, i),
      refM: present(report.oracle.result.quarters[i].outcome.profitM, i),
    })),
    mine,
    ref: report.oracle.plans,
    levers: stpLevers(ind),
    simulate: (ps) => run(ind, ps),
    simulateNoisy: (seed) => run(ind, mine, seed),
    realizedM: report.realized.valueM,
    expectedM: report.expected.valueM,
    baseM: report.baseM,
    grade: report.grade,
    score: report.score,
    gradeFn: gradeCampaign,
  };
}

export interface StpArgs {
  ctx: Ctx;
  campaignActive: boolean;
  report: StpCampaignReport | null;
  process: ProcessInfo;
}

const FIX: Record<string, () => string> = {
  stuck: () => simL('Chọn một phân khúc và dời hẳn về phía nhu cầu của họ.', 'Pick one segment and move decisively toward its needs.', '选定一个细分市场并明确靠拢其需求。'),
  mass: () => simL('Thử tập trung một hoặc hai phân khúc và so lợi nhuận.', 'Try focusing on one or two segments and compare profit.', '尝试聚焦一至两个细分市场并比较利润。'),
  product: () => simL('Dời vị trí về gần điểm lý tưởng, hoặc đổi phân khúc mục tiêu.', 'Move toward the ideal point or change the target segment.', '向理想点靠拢或更换目标市场。'),
  price: () => simL('Đưa giá về gần mức khách mục tiêu quen trả rồi xem lại lợi nhuận.', 'Bring price closer to what the target is used to paying and recheck profit.', '将价格调至接近目标客群习惯水平后重新评估。'),
  place: () => simL('Tăng phủ ở kênh khách mục tiêu hay mua nhất.', 'Raise coverage in the channel your target uses most.', '提升目标客群最常用渠道的覆盖率。'),
  promotion: () => simL('Chuyển ngân sách sang kênh truyền thông khách mục tiêu hay dùng.', 'Shift budget to the media your target uses.', '将预算转向目标客群常用媒体。'),
  headon: () => simL('Tạo khác biệt ở thuộc tính đối thủ yếu, hoặc rẻ hơn rõ rệt.', 'Differentiate on an attribute where the rival is weak, or be clearly cheaper.', '在竞品弱势属性上形成差异，或明显更便宜。'),
};

export function buildStpReport(lab: SimLabMeta, a: StpArgs) {
  const { ind, plan, market } = a.ctx;
  const o = evaluate(a.ctx);
  const legacy = evaluate({ ...a.ctx, plan: legacyPlan(ind) });
  const c = o.consistency;
  const diff = o.profitM - legacy.profitM;

  const findings: Finding[] = c.warnings.map((w) => ({
    tone: w.id === 'stuck' || w.id === 'product' ? 'bad' : 'warn',
    title: stpWarningText(ind.id, w),
    evidence: simL(`Độ nhất quán: sản phẩm ${Math.round(c.product)}, giá ${Math.round(c.price)}, phân phối ${Math.round(c.place)}, truyền thông ${Math.round(c.promotion)} (thang 100).`, `Consistency: product ${Math.round(c.product)}, price ${Math.round(c.price)}, place ${Math.round(c.place)}, promotion ${Math.round(c.promotion)} (out of 100).`, `一致性：产品 ${Math.round(c.product)}、价格 ${Math.round(c.price)}、渠道 ${Math.round(c.place)}、传播 ${Math.round(c.promotion)}（满分 100）。`),
    action: FIX[w.id]?.(),
    theory: 'STP & 4P',
  }));
  findings.push({
    tone: diff >= 0 ? 'good' : 'bad',
    title: diff >= 0 ? simL('Tốt hơn phương án cũ của thương hiệu', 'Better than the brand’s legacy plan', '优于品牌原方案') : simL('Kém hơn phương án cũ của thương hiệu', 'Worse than the brand’s legacy plan', '劣于品牌原方案'),
    evidence: `${fmtM(o.profitM)} / ${fmtM(legacy.profitM)} (${diff > 0 ? '+' : ''}${fmtM(diff)})`,
    action: diff >= 0 ? undefined : simL('Kiểm tra chi phí phủ kênh và truyền thông trước, vì đây là phần cố định.', 'Check coverage and media costs first, since they are fixed.', '优先检查渠道覆盖与传播等固定成本。'),
    theory: 'Marketing Mix',
  });

  const value = (patch: Partial<Plan>) => evaluate({ ...a.ctx, plan: { ...plan, ...patch } }).profitM;
  const clampStep = (v: number, d: number, lo: number, hi: number) => [...new Set([Math.max(lo, v - d), Math.min(hi, v + d)])].filter((q) => q !== v);
  const knobs: Knob[] = [
    { label: simL('Giá bán', 'Price', '售价'), current: fmtPrice(plan.priceVnd), options: [...new Set([0.95, 1.05].map((k) => snapPrice(ind, plan.priceVnd * k)))].filter((v) => v !== plan.priceVnd).map((v) => ({ label: fmtPrice(v), valueM: value({ priceVnd: v }) })) },
    ...([0, 1] as const).map((k) => ({ label: attr(ind, k), current: `${plan.pos[k]}/10`, options: clampStep(plan.pos[k], 1, 0, 10).map((v) => ({ label: `${v}/10`, valueM: value({ pos: (k === 0 ? [v, plan.pos[1]] : [plan.pos[0], v]) as Pos }) })) })),
    ...CHANNEL_IDS.map((ch) => ({ label: `${simL('Phủ', 'Coverage', '覆盖')}: ${stpChannelTitle(ind.id, ch, ind.channels[ch].titleVi)}`, current: `${plan.cov[ch]}%`, options: clampStep(plan.cov[ch], 10, 0, 100).map((v) => ({ label: `${v}%`, valueM: value({ cov: { ...plan.cov, [ch]: v } }) })) })),
    { label: simL('Ngân sách truyền thông', 'Promotion budget', '传播预算'), current: fmtM(plan.promoM), options: clampStep(plan.promoM, Math.max(ind.promoStepM, plan.promoM * 0.2), 0, ind.promoMaxM).map((v) => ({ label: fmtM(v), valueM: value({ promoM: v }) })) },
  ];

  return buildReport(lab, {
    fileBase: `bao-cao-stp-4p-${ind.id}`,
    process: a.process,
    campaign: a.report ? (stpCampaign(ind, a.report) ?? 'unavailable') : null,
    plan: {
      context: [
        [simL('Ngành', 'Industry', '行业'), stpIndTitle(ind.id, ind.titleVi)],
        [simL('Bối cảnh', 'Event', '市场背景'), stpEventTitle(market.current.id, market.current.titleVi)],
        [simL('Mục tiêu', 'Target', '目标市场'), who(ind, plan)],
        ['Product', posText(ind, plan)],
        ['Price', fmtPrice(plan.priceVnd)],
        ['Place', covText(ind, plan)],
        ['Promotion', promoText(plan)],
      ],
      objectiveLabel: simL('lợi nhuận quý', 'quarterly profit', '季度利润'),
      objectiveM: o.profitM,
      kpis: [
        kpi(simL('Lợi nhuận quý', 'Quarterly profit', '季度利润'), fmtM(o.profitM), o.profitM >= 0 ? 'good' : 'bad'),
        kpi(simL('Thị phần giá trị', 'Value share', '价值份额'), fmtPct(o.valueSharePct, 1)),
        kpi(simL('Doanh thu thuần', 'Net sales', '净销售额'), fmtM(o.netSalesM)),
        kpi(simL('Độ nhất quán STP–4P', 'STP–4P consistency', 'STP–4P 一致性'), `${Math.round(c.score)}/100`, c.score >= 70 ? 'good' : c.score >= 50 ? 'warn' : 'bad'),
      ],
      tables: [
        {
          title: simL('Kết quả theo phân khúc', 'By segment', '各细分市场'),
          cols: [
            { label: simL('Phân khúc', 'Segment', '细分市场') },
            { label: simL('Nhận biết', 'Awareness', '知名度'), num: true },
            { label: simL('Độ sẵn có', 'Availability', '可得性'), num: true },
            { label: simL('Khoảng cách tới lý tưởng', 'Distance to ideal', '与理想点距离'), num: true },
            { label: simL('Thị phần', 'Share', '份额'), num: true },
            { label: simL('Sản lượng', 'Units', '销量'), num: true },
          ],
          rows: o.rows.map((r) => [
            segName(ind, r.idx),
            numCell(r.awareness * 100, fmtPct(r.awareness * 100)),
            numCell(r.availability * 100, fmtPct(r.availability * 100)),
            numCell(r.distance, r.distance.toFixed(1)),
            numCell(r.share * 100, fmtPct(r.share * 100, 1)),
            numCell(Math.round(r.units), fmtNum(r.units)),
          ]),
        },
      ],
      findings,
      knobs: a.campaignActive ? null : knobs,
    },
    method: simL(
      'Mô hình lựa chọn logit: thị phần phụ thuộc khoảng cách tới điểm lý tưởng, giá, mức nhận biết và độ sẵn có; đối thủ phản ứng bằng giảm giá.',
      'A logit choice model: share depends on distance to the ideal point, price, awareness and availability; rivals react with price cuts.',
      'Logit 选择模型：份额取决于与理想点距离、价格、知名度与可得性；竞品会以降价回应。',
    ),
  });
}
