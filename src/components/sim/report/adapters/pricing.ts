import { EVENT_MAP, INDUSTRIES, type IndustryModel } from '../../../../services/pricingPsych/presets';
import { MONTH_DISCOUNT, diagnose, effectContributions, evaluate, legacyPlan, snap, type Ctx, type Plan } from '../../../../services/pricingPsych/engine';
import { MONTHS, gradeCampaign, simulateCampaign } from '../../../../services/pricingPsych/campaign';
import type { SimLabMeta } from '../../../../services/simEconomyService';
import type { PricingCampaignReport } from '../../pricing/CampaignPanel';
import { fmtM, fmtNum, fmtPct } from '../../budget/format';
import { fmtPrice } from '../../pricing/format';
import { prEffectTitle, prEventLesson, prEventTitle, prIndTitle, prMonthLabel, prOptionLabel, prTierTitle, prWarningText, simL } from '../../simText';
import { findCampaignScope, topDiffs } from '../analyze';
import { buildReport, kpi, numCell } from '../buildReport';
import type { CampaignInput, Finding, Knob, Lever, ProcessInfo } from '../types';

const TIERS = ['0', '1', '2'] as const;
const tier = (ind: IndustryModel, i: number) => prTierTitle(ind.id, i, ind.tiers[i].titleVi);
const off = () => simL('không dùng', 'not used', '未使用');
const decoy = (ind: IndustryModel, p: Plan) => (p.decoy.on ? `${fmtPrice(p.decoy.price)} → ${tier(ind, p.decoy.target)}` : off());
const anchor = (p: Plan) => (p.anchor.on ? fmtPrice(p.anchor.price) : off());
const promo = (p: Plan) => `${p.promoPct}%`;

export function pricingLevers(ind: IndustryModel): Lever<Plan>[] {
  const text = (p: Plan) => (i: (typeof TIERS)[number]) => `${tier(ind, Number(i))} ${fmtPrice(p.prices[Number(i)])}`;
  return [
    {
      id: 'tiers',
      label: simL('Giá các gói', 'Tier prices', '各档位价格'),
      swap: (d, r) => ({ ...d, prices: [...r.prices] as Plan['prices'] }),
      describe: (p) => TIERS.map(text(p)).join(', '),
      compare: (d, r) => topDiffs(TIERS, (i) => d.prices[Number(i)] / r.prices[Number(i)] - 1, text(d), text(r)),
      advice: simL('dùng giá lẻ (đuôi 9) cho gói thấp, giá tròn cho gói cao cấp; khi chi phí tăng, tăng giá từng bước vì khách ghét tăng giá hơn là thích giảm giá.', 'use charm endings on entry tiers and round prices on premium; when costs rise, raise in steps because losses loom larger than gains.', '低档位用尾数 9，高档位用整数价；成本上升时分步提价，因为损失厌恶更强。'),
      theory: 'Price Tiering, Charm Pricing, Loss Aversion',
    },
    {
      id: 'decoy',
      label: simL('Chim mồi', 'Decoy', '诱饵'),
      swap: (d, r) => ({ ...d, decoy: { ...d.decoy, ...r.decoy } }),
      describe: (p) => decoy(ind, p),
      advice: simL('chim mồi phải bị gói mục tiêu lấn át rõ ràng: giá sát hoặc cao hơn nhưng chất lượng thấp hơn.', 'the decoy must be clearly dominated by the target: priced close or higher, with lower quality.', '诱饵须被目标档位明显压制：价格接近或更高而品质更低。'),
      theory: 'Decoy Effect',
    },
    {
      id: 'anchor',
      label: simL('Mỏ neo giá', 'Price anchor', '价格锚点'),
      swap: (d, r) => ({ ...d, anchor: { ...d.anchor, ...r.anchor } }),
      describe: anchor,
      advice: simL('đặt một lựa chọn giá rất cao ở đầu bảng để nâng giá tham chiếu, không kỳ vọng bán được nó.', 'put one very high-priced option at the top to raise the reference price; do not expect it to sell.', '在价目表顶部放置高价选项以抬升参考价，不必指望其销售。'),
      theory: 'Anchoring',
    },
    {
      id: 'promo',
      label: simL('Khuyến mãi', 'Promotion', '促销'),
      swap: (d, r) => ({ ...d, promoPct: r.promoPct }),
      describe: promo,
      advice: simL('khuyến mãi ngắn và có lý do; giảm giá liên tục kéo giá tham chiếu xuống, dừng lại sẽ bị cảm nhận như tăng giá.', 'keep promotions short and justified; constant discounts drag the reference price down, so stopping feels like a price rise.', '促销应短期且有理由；长期打折拉低参考价，停止时会被视为涨价。'),
      theory: 'Reference Price',
    },
  ];
}

export function pricingCampaign(current: IndustryModel, report: PricingCampaignReport): CampaignInput<Plan> | null {
  const months = report.expected.months;
  if (months.length !== MONTHS) return null;
  const setup = { events: months.map((x) => x.eventId) };
  const mine = months.map((x) => x.plan);
  const run = (ind: IndustryModel, plans: Plan[], seed?: number) => simulateCampaign(ind, setup, plans, seed).valueM;
  const ind = findCampaignScope([current, ...INDUSTRIES], (i) => run(i, mine), report.expected.valueM);
  if (!ind) return null;
  const present = (v: number, i: number) => v / Math.pow(1 + MONTH_DISCOUNT, i);
  return {
    scope: prIndTitle(ind.id, ind.titleVi),
    periodWord: simL('tháng', 'month', '月'),
    valueLabel: simL('giá trị chiến dịch (lợi nhuận + vị thế giá cuối kỳ)', 'campaign value (profit + closing price position)', '战役价值（利润 + 期末价格地位）'),
    baseLabel: simL('Giữ nguyên bảng giá cũ', 'Keep the legacy price list', '保持原价目表'),
    tailLabel: simL('Giá trị vị thế giá sau chiến dịch', 'Value of the closing price position', '战役后价格地位价值'),
    periods: months.map((x, i) => ({
      label: prMonthLabel(i, x.label),
      event: prEventTitle(x.eventId, EVENT_MAP[x.eventId].titleVi),
      lesson: x.eventId === 'normal' ? '' : prEventLesson(x.eventId, EVENT_MAP[x.eventId].lessonVi),
      mineM: present(x.outcome.profitM, i),
      refM: present(report.oracle.result.months[i].outcome.profitM, i),
    })),
    mine,
    ref: report.oracle.plans,
    levers: pricingLevers(ind),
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

export interface PricingArgs {
  ctx: Ctx;
  campaignActive: boolean;
  report: PricingCampaignReport | null;
  process: ProcessInfo;
}

export function buildPricingReport(lab: SimLabMeta, a: PricingArgs) {
  const { ind, plan, market } = a.ctx;
  const o = evaluate(a.ctx);
  const effects = effectContributions(a.ctx);
  const legacy = evaluate({ ...a.ctx, plan: legacyPlan(ind) });
  const titles = ind.tiers.map((t) => t.titleVi);

  const findings: Finding[] = diagnose(ind, plan, o).map((w) => ({
    tone: w.id === 'loss' || w.id === 'order' || w.id === 'decoy-cheap' ? 'bad' : 'warn',
    title: prWarningText(ind.id, w, plan.decoy.target, titles, plan.promoPct),
    evidence: o.options.map((x, i) => `${prOptionLabel(ind.id, x, plan.decoy.target)} ${fmtPrice(x.paid)} (${fmtPct(o.mix[i] * 100)})`).join('; '),
    theory: w.id.startsWith('decoy') ? 'Decoy Effect' : w.id.startsWith('anchor') ? 'Anchoring' : w.id === 'promo' ? 'Reference Price' : w.id === 'charm-premium' ? 'Charm Pricing' : 'Price Tiering',
  }));
  const harmful = effects.filter((e) => e.deltaM < -0.05);
  if (harmful.length)
    findings.push({
      tone: 'warn',
      title: simL('Có hiệu ứng tâm lý đang làm giảm lợi nhuận', 'Some psychological effects are hurting profit', '部分心理效应正在降低利润'),
      evidence: harmful.map((e) => `${prEffectTitle(e.id, e.titleVi)}: ${fmtM(e.deltaM, 1)}`).join('; '),
      action: simL('Điều chỉnh giá ở đúng yếu tố đó rồi xem đóng góp có chuyển sang dương không.', 'Adjust the price element behind it and check whether its contribution turns positive.', '调整对应的价格要素并观察贡献是否转正。'),
      theory: 'Behavioral Pricing',
    });
  const diff = o.profitM - legacy.profitM;
  findings.push({
    tone: diff >= 0 ? 'good' : 'bad',
    title: diff >= 0 ? simL('Tốt hơn bảng giá cũ', 'Better than the legacy price list', '优于原价目表') : simL('Kém hơn bảng giá cũ', 'Worse than the legacy price list', '劣于原价目表'),
    evidence: `${fmtM(o.profitM, 1)} / ${fmtM(legacy.profitM, 1)} (${diff > 0 ? '+' : ''}${fmtM(diff, 1)})`,
    theory: 'Price Architecture',
  });

  const value = (patch: Partial<Plan>) => evaluate({ ...a.ctx, plan: { ...plan, ...patch } }).profitM;
  const toggle = (on: boolean) => (on ? simL('bật', 'on', '开启') : simL('tắt', 'off', '关闭'));
  const knobs: Knob[] = [
    ...ind.tiers.map((t, i) => {
      const options = [...new Set([0.95, 1.05].map((k) => snap(ind, plan.prices[i] * k, t.minPrice, t.maxPrice)))].filter((v) => v !== plan.prices[i]);
      return { label: `${simL('Giá', 'Price', '价格')} ${tier(ind, i)}`, current: fmtPrice(plan.prices[i]), options: options.map((v) => ({ label: fmtPrice(v), valueM: value({ prices: plan.prices.map((x, j) => (j === i ? v : x)) as Plan['prices'] }) })) };
    }),
    { label: simL('Khuyến mãi', 'Promotion', '促销'), current: promo(plan), options: [plan.promoPct - 5, plan.promoPct + 5].filter((v) => v >= 0 && v <= 40).map((v) => ({ label: `${v}%`, valueM: value({ promoPct: v }) })) },
    { label: simL('Chim mồi', 'Decoy', '诱饵'), current: decoy(ind, plan), options: [{ label: toggle(!plan.decoy.on), valueM: value({ decoy: { ...plan.decoy, on: !plan.decoy.on } }) }] },
    { label: simL('Mỏ neo', 'Anchor', '锚点'), current: anchor(plan), options: [{ label: toggle(!plan.anchor.on), valueM: value({ anchor: { ...plan.anchor, on: !plan.anchor.on } }) }] },
  ];

  return buildReport(lab, {
    fileBase: `bao-cao-dinh-gia-${ind.id}`,
    process: a.process,
    campaign: a.report ? (pricingCampaign(ind, a.report) ?? 'unavailable') : null,
    plan: {
      context: [
        [simL('Ngành', 'Industry', '行业'), prIndTitle(ind.id, ind.titleVi)],
        [simL('Bối cảnh', 'Event', '市场背景'), prEventTitle(market.current.id, market.current.titleVi)],
        [simL('Bảng giá', 'Price list', '价目表'), ind.tiers.map((_, i) => `${tier(ind, i)} ${fmtPrice(plan.prices[i])}`).join(', ')],
        [simL('Chim mồi', 'Decoy', '诱饵'), decoy(ind, plan)],
        [simL('Mỏ neo', 'Anchor', '锚点'), anchor(plan)],
        [simL('Khuyến mãi', 'Promotion', '促销'), promo(plan)],
      ],
      objectiveLabel: simL('lợi nhuận tháng', 'monthly profit', '月利润'),
      objectiveM: o.profitM,
      kpis: [
        kpi(simL('Lợi nhuận tháng', 'Monthly profit', '月利润'), fmtM(o.profitM, 1), o.profitM >= 0 ? 'good' : 'bad'),
        kpi(simL('Doanh thu thuần', 'Net revenue', '净收入'), fmtM(o.netRevenueM, 1)),
        kpi('ARPU', fmtPrice(o.arpu)),
        kpi(simL('Thị phần', 'Market share', '市场份额'), fmtPct(o.marketSharePct, 1)),
      ],
      tables: [
        {
          title: simL('Từng lựa chọn trong bảng giá', 'Each option on the price list', '价目表各选项'),
          cols: [
            { label: simL('Lựa chọn', 'Option', '选项') },
            { label: simL('Giá thực trả', 'Price paid', '实付价'), num: true },
            { label: simL('Sản lượng', 'Units', '销量'), num: true },
            { label: simL('Tỷ trọng', 'Mix', '占比'), num: true },
          ],
          rows: o.options.map((x, i) => [prOptionLabel(ind.id, x, plan.decoy.target), numCell(x.paid, fmtPrice(x.paid)), numCell(Math.round(o.units[i]), fmtNum(o.units[i])), numCell(o.mix[i] * 100, fmtPct(o.mix[i] * 100))]),
        },
        {
          title: simL('Đóng góp của từng hiệu ứng tâm lý', 'Contribution of each psychological effect', '各心理效应贡献'),
          cols: [{ label: simL('Hiệu ứng', 'Effect', '效应') }, { label: simL('Lợi nhuận tháng', 'Monthly profit', '月利润'), num: true }],
          rows: effects.map((e) => [prEffectTitle(e.id, e.titleVi), numCell(e.deltaM, fmtM(e.deltaM, 1))]),
          note: simL('Đo bằng cách tắt riêng từng hiệu ứng rồi tính lại; các dòng không cộng thành tổng lợi nhuận.', 'Measured by switching off one effect at a time; rows do not add up to total profit.', '通过逐一关闭效应后重新计算得出，各行不可相加为总利润。'),
        },
      ],
      findings,
      knobs: a.campaignActive ? null : knobs,
    },
    method: simL(
      'Mô hình logit với giá tham chiếu, ngại mất mát (Prospect Theory), giá lẻ, chim mồi, mỏ neo; giá tham chiếu tự điều chỉnh theo giá khách từng trả.',
      'A logit model with reference prices, loss aversion (Prospect Theory), charm, decoy and anchor effects; the reference adapts to prices customers have paid.',
      'Logit 模型，含参考价、损失厌恶（前景理论）、尾数、诱饵与锚定效应；参考价随历史实付价调整。',
    ),
  });
}
