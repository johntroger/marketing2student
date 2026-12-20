import React, { useMemo } from 'react';
import { AlertTriangle, CheckCircle2, Megaphone, Package, Receipt, Store, Tag } from 'lucide-react';
import { CHANNEL_IDS, MEDIA, MEDIA_IDS, type ChannelId, type IndustryModel, type MediaId } from '../../../services/stp4p/presets';
import { priceCurve, steadyAwareness, targetSegments, type Ctx, type Outcome, type Plan } from '../../../services/stp4p/engine';
import { XYChart } from '../budget/charts';
import { fmtM, fmtNum, fmtPct, fmtVnd } from '../budget/format';
import { useTranslation } from '../../../i18n';
import {
  STP_MEDIA_TEXT,
  stpChannelTitle,
  stpCompTitle,
  stpIndUnit,
  stpSegTitle,
  stpWarningText,
} from '../simText';

export function rebalanceMix(mix: Record<MediaId, number>, id: MediaId, value: number): Record<MediaId, number> {
  const v = Math.max(0, Math.min(100, Math.round(value / 5) * 5));
  const others = MEDIA_IDS.filter((m) => m !== id);
  const rest = others.reduce((a, m) => a + mix[m], 0);
  const left = 100 - v;
  const out = { ...mix, [id]: v };
  if (rest <= 0) {
    others.forEach((m, i) => (out[m] = i === 0 ? left : 0));
  } else {
    let used = 0;
    others.forEach((m, i) => {
      out[m] = i === others.length - 1 ? left - used : Math.round(((mix[m] / rest) * left) / 5) * 5;
      used += out[m];
    });
  }
  return out;
}

const Meter: React.FC<{ label: string; value: number }> = ({ label, value }) => (
  <div className="space-y-0.5">
    <div className="flex justify-between text-[11px]">
      <span className="text-ink-600">{label}</span>
      <b className={`tabular-nums ${value >= 75 ? 'text-emerald-700' : value >= 50 ? 'text-amber-600' : 'text-rose-600'}`}>{value}</b>
    </div>
    <div className="h-1.5 rounded-full bg-slate-100 overflow-hidden">
      <div className={`h-full rounded-full ${value >= 75 ? 'bg-emerald-500' : value >= 50 ? 'bg-amber-400' : 'bg-rose-500'}`} style={{ width: `${value}%` }} />
    </div>
  </div>
);

const PL: React.FC<{ label: string; value: number; strong?: boolean; sub?: string; neg?: boolean }> = ({ label, value, strong, sub, neg }) => (
  <tr className={strong ? 'font-extrabold' : ''}>
    <td className="py-1.5 pr-2">
      {label}
      {sub && <span className="block text-[10.5px] font-normal text-ink-500">{sub}</span>}
    </td>
    <td className={`py-1.5 pl-2 text-right tabular-nums ${neg ? 'text-rose-600' : strong && value < 0 ? 'text-rose-600' : ''}`}>{neg ? `−${fmtM(value, 1)}` : fmtM(value, 1)}</td>
  </tr>
);

export const ConsistencyCard: React.FC<{ outcome: Outcome; compact?: boolean; indId?: string }> = ({ outcome, compact, indId = '' }) => {
  const { tx } = useTranslation();
  const c = outcome.consistency;
  return (
    <div className="space-y-2">
      <div className="flex items-baseline justify-between">
        <span className="text-xs font-extrabold text-ink-900">{tx({ vi: 'Độ nhất quán STP–4P', en: 'STP–4P Consistency', zh: 'STP–4P 一致性' })}</span>
        <span className={`text-lg font-black tabular-nums ${c.score >= 80 ? 'text-emerald-600' : c.score >= 60 ? 'text-amber-600' : 'text-rose-600'}`}>{c.score}/100</span>
      </div>
      <Meter label={tx({ vi: 'Product: khớp nhu cầu mục tiêu', en: 'Product: fits target ideal', zh: 'Product：匹配目标需求' })} value={c.product} />
      <Meter label={tx({ vi: 'Price: khớp mức giá quen trả', en: 'Price: matches reference price', zh: 'Price：匹配参考价格' })} value={c.price} />
      <Meter label={tx({ vi: 'Place: có mặt nơi khách mua', en: 'Place: covers buyer channels', zh: 'Place：覆盖常购渠道' })} value={c.place} />
      <Meter label={tx({ vi: 'Promotion: đúng kênh khách xem', en: 'Promotion: fits media habits', zh: 'Promotion：匹配媒介习惯' })} value={c.promotion} />
      {!compact && (
        <div className="space-y-1 pt-1">
          {c.warnings.length === 0 ? (
            <p className="text-[11px] text-emerald-700 inline-flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" /> {tx({ vi: 'Không có mâu thuẫn lớn giữa các quyết định.', en: 'No major conflicts across your decisions.', zh: '各项决策间无明显冲突。' })}
            </p>
          ) : (
            c.warnings.map((w) => (
              <p key={w.id} className="text-[11px] text-amber-800 flex items-start gap-1.5">
                <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5 text-amber-500" />
                {stpWarningText(indId, w)}
              </p>
            ))
          )}
        </div>
      )}
    </div>
  );
};

export const MixPanel: React.FC<{
  ind: IndustryModel;
  plan: Plan;
  outcome: Outcome;
  ctx: Ctx;
  onPlan: (patch: Partial<Plan>) => void;
}> = ({ ind, plan, outcome, ctx, onPlan }) => {
  const { tx } = useTranslation();
  const curve = useMemo(() => priceCurve(ctx), [ctx]);
  const best = curve.reduce((a, b) => (b.profitM > a.profitM ? b : a), curve[0]);
  const awareSS = useMemo(() => steadyAwareness(ind, plan, ctx.market.mediaCostMult), [ind, plan, ctx.market.mediaCostMult]);
  const targets = targetSegments(plan);
  const focus = targets.length ? targets : ind.segments.map((_, i) => i);
  const refAvg = focus.reduce((a, i) => a + ind.segments[i].refPriceVnd, 0) / focus.length;
  const o = outcome;
  const margin = (c: ChannelId) => ind.channels[c].marginPct + ctx.market.marginAdd[c];
  const scale = ind.priceMax >= 10_000_000 ? 1e6 : 1000;
  const scaleLabel = scale === 1e6 ? tx({ vi: 'triệu đ', en: 'M VND', zh: '百万盾' }) : tx({ vi: 'nghìn đ', en: 'k VND', zh: '千盾' });
  const unitLabel = stpIndUnit(ind.id, ind.unitVi);

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5 items-start">
        <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-3">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900 flex items-center gap-2">
            <Tag className="w-4 h-4 text-brand-600" />
            {tx({ vi: 'Price – Giá bán lẻ', en: 'Price – Retail pricing', zh: 'Price – 零售定价' })}
          </h3>
          <div className="space-y-1">
            <div className="flex justify-between text-xs font-semibold">
              <span>{tx({ vi: 'Giá niêm yết', en: 'List price', zh: '零售标价' })}</span>
              <span className="text-brand-600 tabular-nums font-bold">{fmtVnd(plan.priceVnd)}</span>
            </div>
            <input
              type="range"
              min={ind.priceMin}
              max={ind.priceMax}
              step={ind.priceStep}
              value={plan.priceVnd}
              onChange={(e) => onPlan({ priceVnd: Number(e.target.value) })}
              className="w-full accent-brand-600"
              aria-label={tx({ vi: 'Giá bán lẻ', en: 'Retail price', zh: '零售价' })}
            />
            <div className="text-[11px] text-ink-500">
              {tx({
                vi: `Bằng ${fmtPct((plan.priceVnd / refAvg) * 100)} mức khách mục tiêu quen trả (${fmtVnd(refAvg)}). Giá vốn ${fmtVnd(o.unitCostVnd)}; sau chiết khấu kênh mỗi ${ind.unitVi} còn khoảng ${fmtVnd(o.units ? (o.netSalesM * 1e6) / o.units : 0)}.`,
                en: `${fmtPct((plan.priceVnd / refAvg) * 100)} of target reference price (${fmtVnd(refAvg)}). Unit COGS ${fmtVnd(o.unitCostVnd)}; net realization after channel margin ≈ ${fmtVnd(o.units ? (o.netSalesM * 1e6) / o.units : 0)} / ${unitLabel}.`,
                zh: `为目标参考价（${fmtVnd(refAvg)}）的 ${fmtPct((plan.priceVnd / refAvg) * 100)}。单位成本 ${fmtVnd(o.unitCostVnd)}；扣渠道费后每${unitLabel}实收约 ${fmtVnd(o.units ? (o.netSalesM * 1e6) / o.units : 0)}。`,
              })}
            </div>
          </div>
          <XYChart
            title={tx({ vi: 'Lợi nhuận quý theo mức giá (giữ nguyên các P khác)', en: 'Quarterly profit vs. price (other 4Ps fixed)', zh: '季度利润随价格变化（固定其他 P）' })}
            subtitle={tx({
              vi: `Đỉnh đường cong: ${fmtVnd(best.price)} → ${fmtM(best.profitM)}. Giá cao hơn: ít khách hơn nhưng lãi mỗi ${ind.unitVi} lớn hơn.`,
              en: `Curve peak: ${fmtVnd(best.price)} → ${fmtM(best.profitM)}. Higher price trims volume but widens unit margin.`,
              zh: `曲线峰值：${fmtVnd(best.price)} → ${fmtM(best.profitM)}。高价减量但单件利润更高。`,
            })}
            series={[{ name: tx({ vi: 'Lợi nhuận quý (Tr)', en: 'Qtr profit (M)', zh: '季度利润 (百万)' }), color: '#2563eb', points: curve.map((p) => ({ x: p.price / scale, y: p.profitM })) }]}
            markers={[
              { x: plan.priceVnd / scale, y: o.profitM, color: '#2563eb', label: tx({ vi: 'Giá của bạn', en: 'Your price', zh: '当前价格' }) },
              { x: best.price / scale, y: best.profitM, color: '#059669', label: tx({ vi: 'Giá lãi nhất', en: 'Best price', zh: '最优价格' }), hollow: true },
            ]}
            vLines={o.competitors.slice(0, 4).map((c) => ({ x: c.priceVnd / scale, color: c.color, label: stpCompTitle(ind.id, c.id, c.titleVi).split(' ').slice(0, 2).join(' ') }))}
            xLabel={scaleLabel}
            yLabel={tx({ vi: 'Tr', en: 'M', zh: '百万' })}
            zeroLine
            height={210}
          />
        </section>

        <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-3">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900 flex items-center gap-2">
            <Store className="w-4 h-4 text-brand-600" />
            {tx({ vi: 'Place – Độ phủ kênh phân phối', en: 'Place – Distribution coverage', zh: 'Place – 分销覆盖度' })}
          </h3>
          {CHANNEL_IDS.map((c) => {
            const chName = stpChannelTitle(ind.id, c, ind.channels[c].titleVi);
            return (
              <div key={c} className="space-y-1">
                <div className="flex justify-between text-xs font-semibold">
                  <span>{chName}</span>
                  <span className="text-brand-600 tabular-nums font-bold">{plan.cov[c]}% {tx({ vi: 'điểm bán', en: 'outlets', zh: '网点' })}</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  step={5}
                  value={plan.cov[c]}
                  onChange={(e) => onPlan({ cov: { ...plan.cov, [c]: Number(e.target.value) } })}
                  className="w-full accent-sky-600"
                  aria-label={`${tx({ vi: 'Độ phủ', en: 'Coverage', zh: '覆盖率' })} ${chName}`}
                />
                <div className="flex justify-between text-[10.5px] text-ink-500 gap-2">
                  <span>
                    {tx({ vi: 'Biên kênh', en: 'Margin', zh: '渠道扣点' })} {fmtPct(margin(c))} • {tx({ vi: 'cố định', en: 'fixed', zh: '固定费' })} {fmtM(plan.cov[c] * ind.channels[c].fixedPerPtM)}/{tx({ vi: 'quý', en: 'qtr', zh: '季' })}
                  </span>
                  <span className="tabular-nums">
                    {tx({ vi: 'bán', en: 'sold', zh: '销量' })} {fmtNum(o.unitsByChannel[c])} {unitLabel}
                  </span>
                </div>
              </div>
            );
          })}
          <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 text-[11px] space-y-1">
            <div className="font-bold text-ink-700">{tx({ vi: 'Độ phủ có trọng số theo thói quen mua của từng phân khúc', en: 'Weighted availability by segment habit', zh: '按客群习惯加权的可得性' })}</div>
            {o.rows.map((r) => (
              <div key={r.idx} className="flex justify-between">
                <span className={targets.includes(r.idx) ? 'font-bold text-brand-700' : 'text-ink-600'}>{stpSegTitle(ind.id, ind.segments[r.idx].id, ind.segments[r.idx].titleVi)}</span>
                <b className="tabular-nums">{fmtPct(r.availability * 100)}</b>
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5 items-start">
        <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-3">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900 flex items-center gap-2">
            <Megaphone className="w-4 h-4 text-brand-600" />
            {tx({ vi: 'Promotion – Ngân sách và cơ cấu truyền thông', en: 'Promotion – Budget & media mix', zh: 'Promotion – 传播预算与媒介组合' })}
          </h3>
          <div className="space-y-1">
            <div className="flex justify-between text-xs font-semibold">
              <span>{tx({ vi: 'Ngân sách quý', en: 'Quarterly budget', zh: '季度预算' })}</span>
              <span className="text-amber-600 tabular-nums font-bold">{fmtM(plan.promoM)}</span>
            </div>
            <input
              type="range"
              min={0}
              max={ind.promoMaxM}
              step={ind.promoStepM}
              value={plan.promoM}
              onChange={(e) => onPlan({ promoM: Number(e.target.value) })}
              className="w-full accent-amber-500"
              aria-label={tx({ vi: 'Ngân sách truyền thông', en: 'Promotion budget', zh: '传播预算' })}
            />
          </div>
          {MEDIA_IDS.map((m) => {
            const mt = STP_MEDIA_TEXT[m] ? tx(STP_MEDIA_TEXT[m].title) : MEDIA[m].titleVi;
            const md = STP_MEDIA_TEXT[m] ? tx(STP_MEDIA_TEXT[m].detail) : MEDIA[m].detailVi;
            return (
              <div key={m} className="space-y-0.5">
                <div className="flex justify-between text-[11px] font-semibold">
                  <span title={md}>{mt}</span>
                  <span className="tabular-nums">
                    {plan.mix[m]}% • {fmtM((plan.promoM * plan.mix[m]) / 100)}
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  step={5}
                  value={plan.mix[m]}
                  onChange={(e) => onPlan({ mix: rebalanceMix(plan.mix, m, Number(e.target.value)) })}
                  className="w-full"
                  style={{ accentColor: MEDIA[m].color }}
                  aria-label={`${tx({ vi: 'Tỷ trọng', en: 'Share', zh: '占比' })} ${mt}`}
                />
                <div className="text-[10.5px] text-ink-500">{md}</div>
              </div>
            );
          })}
          <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 text-[11px] space-y-1.5">
            <div className="font-bold text-ink-700">{tx({ vi: 'Độ nhận biết thương hiệu theo phân khúc', en: 'Brand awareness by segment', zh: '各细分品牌知名度' })}</div>
            {o.rows.map((r) => (
              <div key={r.idx} className="space-y-0.5">
                <div className="flex justify-between">
                  <span className={targets.includes(r.idx) ? 'font-bold text-brand-700' : 'text-ink-600'}>{stpSegTitle(ind.id, ind.segments[r.idx].id, ind.segments[r.idx].titleVi)}</span>
                  <span className="tabular-nums">
                    <b>{fmtPct(r.awareness * 100)}</b>
                    {ctx.steady ? '' : ` → ${tx({ vi: 'dài hạn', en: 'long-run', zh: '长期' })} ${fmtPct(awareSS[r.idx] * 100)}`}
                  </span>
                </div>
                <div className="h-1.5 rounded-full bg-slate-200 overflow-hidden">
                  <div className="h-full bg-amber-400 rounded-full" style={{ width: `${r.awareness * 100}%` }} />
                </div>
              </div>
            ))}
            <p className="text-[10.5px] text-ink-500">
              {tx({
                vi: 'Nhận biết tăng theo đường cong chữ S rồi bão hòa (tối đa 92%). Trong chiến dịch, mỗi quý chỉ đi được khoảng một nửa quãng đường tới mức dài hạn.',
                en: 'Awareness follows an S-curve and saturates at 92%. In campaign mode, each quarter moves roughly halfway toward steady state.',
                zh: '知名度遵循 S 型曲线并饱和于 92%。战役模式下每季度仅向长期稳态推进约一半差距。',
              })}
            </p>
          </div>
        </section>

        <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-3">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900 flex items-center gap-2">
            <Receipt className="w-4 h-4 text-brand-600" />
            {tx({
              vi: `Báo cáo lãi lỗ quý ${ctx.steady ? '(trạng thái ổn định)' : ''}`,
              en: `Quarterly P&L ${ctx.steady ? '(steady state)' : ''}`,
              zh: `季度损益表 ${ctx.steady ? '（稳态）' : ''}`,
            })}
          </h3>
          <table className="w-full text-xs">
            <tbody className="divide-y divide-slate-100">
              <PL label={tx({ vi: 'Doanh thu theo giá bán lẻ', en: 'Gross retail sales', zh: '零售总额' })} value={o.retailRevenueM} sub={`${fmtNum(o.units)} ${unitLabel} × ${fmtVnd(plan.priceVnd)}`} />
              <PL label={tx({ vi: 'Chiết khấu, phí kênh', en: 'Channel margins & fees', zh: '渠道扣点与费用' })} value={o.channelMarginM} neg />
              <PL label={tx({ vi: 'Doanh thu thuần', en: 'Net sales', zh: '净营收' })} value={o.netSalesM} strong />
              <PL label={tx({ vi: 'Giá vốn hàng bán', en: 'COGS', zh: '销货成本' })} value={o.cogsM} neg sub={`${fmtVnd(o.unitCostVnd)} / ${unitLabel}`} />
              <PL
                label={tx({ vi: 'Lợi nhuận gộp', en: 'Gross profit', zh: '毛利' })}
                value={o.grossProfitM}
                strong
                sub={o.netSalesM > 0 ? `${tx({ vi: 'Biên gộp', en: 'Gross margin', zh: '毛利率' })} ${fmtPct((o.grossProfitM / o.netSalesM) * 100)}` : undefined}
              />
              <PL label={tx({ vi: 'Chi phí phủ kênh', en: 'Distribution fixed cost', zh: '渠道覆盖固定费' })} value={o.distFixedM} neg />
              <PL label={tx({ vi: 'Truyền thông', en: 'Promotion & media', zh: '传播投放费' })} value={o.promoM} neg />
              <PL label={tx({ vi: 'R&D, kiểm soát chất lượng', en: 'R&D & QA', zh: '研发与质控' })} value={o.rdM} neg />
              {o.reformM > 0 && <PL label={tx({ vi: 'Đổi công thức, thiết kế', en: 'Reformulation / redesign', zh: '改配方/设计费' })} value={o.reformM} neg />}
              <PL label={tx({ vi: 'Lợi nhuận đóng góp của thương hiệu', en: 'Brand contribution profit', zh: '品牌贡献利润' })} value={o.profitM} strong />
            </tbody>
          </table>
          <div className="grid grid-cols-2 gap-2 text-[11px]">
            <div className="rounded-lg border border-slate-200 p-2">
              <div className="text-ink-500">{tx({ vi: 'Thị phần sản lượng', en: 'Volume share', zh: '销量份额' })}</div>
              <b className="tabular-nums text-sm">{fmtPct(o.volumeSharePct, 1)}</b>
            </div>
            <div className="rounded-lg border border-slate-200 p-2">
              <div className="text-ink-500">{tx({ vi: 'Thị phần giá trị', en: 'Value share', zh: '销售额份额' })}</div>
              <b className="tabular-nums text-sm">{fmtPct(o.valueSharePct, 1)}</b>
            </div>
          </div>
          <div className="pt-2 border-t border-slate-100">
            <ConsistencyCard outcome={o} indId={ind.id} />
          </div>
          <p className="text-[10.5px] text-ink-500 inline-flex items-start gap-1">
            <Package className="w-3.5 h-3.5 shrink-0" />
            {tx({
              vi: 'Giá đã gồm VAT nhưng mô hình chưa tách thuế; chi phí quản lý chung của công ty không tính vào lợi nhuận thương hiệu.',
              en: 'Prices include VAT without tax split; corporate overhead is excluded from brand contribution.',
              zh: '价格含增值税（未拆分税额）；公司公共管理费不计入品牌贡献利润。',
            })}
          </p>
        </section>
      </div>
    </div>
  );
};
