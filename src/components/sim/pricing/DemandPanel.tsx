import React, { useMemo, useState } from 'react';
import { Calculator, TrendingDown } from 'lucide-react';
import type { IndustryModel } from '../../../services/pricingPsych/presets';
import { tierCurve, tierElasticity, type Ctx, type Plan, type TierIdx } from '../../../services/pricingPsych/engine';
import { XYChart } from '../budget/charts';
import { fmtM, fmtNum, fmtPct } from '../budget/format';
import { fmtPrice } from '../pricing/format';
import { useTranslation } from '../../../i18n';
import { prIndUnit, prTierTitle } from '../simText';

export const DemandPanel: React.FC<{
  ind: IndustryModel;
  ctx: Ctx;
  onPlan: (p: Plan) => void;
}> = ({ ind, ctx, onPlan }) => {
  const { tx, lang: language } = useTranslation();
  const [tier, setTier] = useState<TierIdx>(1);
  const [cut, setCut] = useState(10);
  const curve = useMemo(() => tierCurve(ctx, tier), [ctx, tier]);
  const el = useMemo(() => tierElasticity(ctx, tier), [ctx, tier]);
  const best = curve.reduce((a, b) => (b.profitM > a.profitM ? b : a));
  const price = ctx.plan.prices[tier];
  const cur = curve.reduce((a, b) => (Math.abs(b.price - price) < Math.abs(a.price - price) ? b : a));
  const k = (v: number) => v / 1000;
  const t = ind.tiers[tier];
  const tTitle = prTierTitle(ind.id, tier, t.titleVi);
  const unitLabel = prIndUnit(ind.id, ind.unitVi);
  const vat = ctx.market.vat;
  const net = price / (1 + vat);
  const cost = t.cost * ctx.market.costMult;
  const margin = (net - cost) / net;
  const needed = margin > cut / 100 ? (cut / 100 / (margin - cut / 100)) * 100 : Infinity;
  const lerner = Math.abs(el.own) > 0 ? 1 / Math.abs(el.own) : Infinity;
  const fmtEl = (v: number) => (language === 'vi' ? v.toFixed(2).replace('.', ',') : v.toFixed(2));

  const apply = (p: number) => {
    const prices = [...ctx.plan.prices] as Plan['prices'];
    prices[tier] = p;
    onPlan({ ...ctx.plan, prices });
  };

  return (
    <div className="space-y-5">
      <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900 flex items-center gap-2">
            <TrendingDown className="w-4 h-4 text-brand-600" />
            {tx({ vi: 'Đường cầu và lợi nhuận theo giá của một gói', en: 'Demand & profit curve for one tier', zh: '单档位需求与利润曲线' })}
          </h3>
          <div className="flex gap-1">
            {ind.tiers.map((x, i) => (
              <button
                key={x.titleVi}
                type="button"
                onClick={() => setTier(i as TierIdx)}
                className={`px-2.5 py-1.5 rounded-lg border text-[11px] font-bold ${tier === i ? 'bg-ink-900 text-white border-ink-900' : 'bg-white border-slate-200'}`}
              >
                {prTierTitle(ind.id, i, x.titleVi)}
              </button>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
          <XYChart
            title={tx({ vi: `Lợi nhuận tháng của cả bảng giá khi đổi giá ${tTitle}`, en: `Total monthly profit vs. ${tTitle} price`, zh: `调整「${tTitle}」价格时的总月利润` })}
            subtitle={tx({ vi: 'Các gói khác, chim mồi, mỏ neo và khuyến mãi giữ nguyên', en: 'Other tiers, decoy, anchor, and promo fixed', zh: '其余档位、诱饵、锚点与促销不变' })}
            series={[{ name: tx({ vi: 'Lợi nhuận (Tr)', en: 'Profit (M)', zh: '利润 (百万)' }), color: '#059669', points: curve.map((c) => ({ x: k(c.price), y: c.profitM })) }]}
            markers={[
              { x: k(cur.price), y: cur.profitM, color: '#111827', label: tx({ vi: 'Giá hiện tại', en: 'Current', zh: '当前价' }) },
              { x: k(best.price), y: best.profitM, color: '#059669', label: tx({ vi: 'Giá lãi nhất', en: 'Best price', zh: '最优价' }), hollow: true },
            ]}
            xLabel={tx({ vi: 'nghìn đ', en: 'k VND', zh: '千盾' })}
            yLabel={tx({ vi: 'Tr', en: 'M', zh: '百万' })}
            zeroLine
          />
          <XYChart
            title={tx({ vi: `Sản lượng: gói ${tTitle} và cả bảng giá`, en: `Volume: ${tTitle} vs. full lineup`, zh: `销量：「${tTitle}」对比整套产品线` })}
            subtitle={tx({ vi: 'Khoảng cách giữa hai đường là khách chuyển sang gói khác thay vì bỏ đi', en: 'Gap reflects buyers switching tiers rather than churning', zh: '双线差距表示客户流向其他档位而非流失' })}
            series={[
              { name: tTitle, color: '#2563eb', points: curve.map((c) => ({ x: k(c.price), y: c.units })) },
              { name: tx({ vi: 'Cả bảng giá', en: 'Full lineup', zh: '全线合计' }), color: '#94a3b8', dashed: true, points: curve.map((c) => ({ x: k(c.price), y: c.lineUnits })) },
            ]}
            vLines={[{ x: k(price), color: '#111827', label: tx({ vi: 'Giá hiện tại', en: 'Current', zh: '当前价' }) }]}
            xLabel={tx({ vi: 'nghìn đ', en: 'k VND', zh: '千盾' })}
            yLabel={unitLabel}
          />
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
          <div className="rounded-xl border border-slate-200 p-3">
            <div className="text-ink-500">{tx({ vi: 'Giá lãi nhất', en: 'Optimal price', zh: '最优利润价' })}</div>
            <div className="text-lg font-black tabular-nums text-emerald-700">{fmtPrice(best.price)}</div>
            <div className="text-[10.5px] text-ink-500">
              {tx({ vi: `${fmtM(best.profitM)} so với ${fmtM(cur.profitM)} hiện tại`, en: `${fmtM(best.profitM)} vs. ${fmtM(cur.profitM)} now`, zh: `${fmtM(best.profitM)}（当前 ${fmtM(cur.profitM)}）` })}
            </div>
            {best.price !== price && (
              <button type="button" onClick={() => apply(best.price)} className="mt-1 text-[11px] font-bold text-brand-700 underline">
                {tx({ vi: 'Áp dụng', en: 'Apply', zh: '应用' })}
              </button>
            )}
          </div>
          <div className="rounded-xl border border-slate-200 p-3">
            <div className="text-ink-500">{tx({ vi: 'Độ co giãn riêng của gói', en: 'Own-tier elasticity', zh: '单档价格弹性' })}</div>
            <div className="text-lg font-black tabular-nums">{fmtEl(el.own)}</div>
            <div className="text-[10.5px] text-ink-500">
              {tx({ vi: `Tăng giá 1% thì sản lượng gói đổi ${fmtPct(el.own, 1)}`, en: `+1% price shifts tier volume ${fmtPct(el.own, 1)}`, zh: `涨价 1%，本档销量变动 ${fmtPct(el.own, 1)}` })}
            </div>
          </div>
          <div className="rounded-xl border border-slate-200 p-3">
            <div className="text-ink-500">{tx({ vi: 'Co giãn của cả bảng giá', en: 'Lineup elasticity', zh: '整线价格弹性' })}</div>
            <div className="text-lg font-black tabular-nums">{fmtEl(el.line)}</div>
            <div className="text-[10.5px] text-ink-500">{tx({ vi: 'Nhỏ hơn nhiều: phần lớn khách chỉ đổi gói', en: 'Much lower: most buyers switch tiers', zh: '远小于单档：多数顾客仅换档' })}</div>
          </div>
          <div className="rounded-xl border border-slate-200 p-3">
            <div className="text-ink-500">{tx({ vi: 'Biên lãi gộp / quy tắc Lerner', en: 'Gross margin / Lerner', zh: '毛利率 / 勒纳指数' })}</div>
            <div className="text-lg font-black tabular-nums">
              {fmtPct(margin * 100)} / {Number.isFinite(lerner) ? fmtPct(lerner * 100) : '–'}
            </div>
            <div className="text-[10.5px] text-ink-500">{tx({ vi: 'Một gói đơn lẻ tối ưu khi (P − c)/P ≈ 1/|ε|', en: 'Single-SKU optimum: (P − c)/P ≈ 1/|ε|', zh: '单品最优条件：(P − c)/P ≈ 1/|ε|' })}</div>
          </div>
        </div>
        <p className="text-[11px] text-ink-500 leading-relaxed">
          {tx({
            vi: 'Với bảng giá nhiều gói, giá lãi nhất của một gói thường cao hơn quy tắc Lerner gợi ý: khách rời gói đó phần lớn chuyển sang gói khác của chính bạn (ăn mòn nội bộ), nên doanh nghiệp mất ít hơn mức sản lượng gói giảm.',
            en: 'In a multi-tier lineup, the optimal price often exceeds Lerner’s single-SKU rule because buyers who leave mostly move to your other tiers.',
            zh: '在多档产品线中，最优价往往高于单品勒纳公式，因为离开该档的顾客大多流向你的其他档位。',
          })}
        </p>
      </section>

      <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-3">
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900 flex items-center gap-2">
          <Calculator className="w-4 h-4 text-brand-600" />
          {tx({ vi: 'Giảm giá thì phải bán thêm bao nhiêu để hòa vốn?', en: 'Breakeven volume lift for a discount', zh: '降价保本需增加多少销量？' })}
        </h3>
        <div className="flex flex-wrap items-center gap-3 text-xs">
          <span>{tx({ vi: `Giảm giá ${tTitle}`, en: `Discount on ${tTitle}`, zh: `「${tTitle}」降价幅度` })}</span>
          <input type="range" min={5} max={40} step={5} value={cut} onChange={(e) => setCut(Number(e.target.value))} className="w-48 accent-rose-600" aria-label={tx({ vi: 'Mức giảm giá thử', en: 'Test discount %', zh: '测试折扣比例' })} />
          <b className="tabular-nums">{cut}%</b>
        </div>
        <div className="font-mono text-[11px] bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-brand-800 overflow-x-auto">
          {tx({ vi: 'Sản lượng cần tăng', en: 'Volume lift needed', zh: '需增销量' })} = d / (m − d) = {cut}% / ({fmtPct(margin * 100, 1)} − {cut}%) ={' '}
          {Number.isFinite(needed) ? fmtPct(needed, 1) : tx({ vi: 'không thể (giảm sâu hơn biên lãi)', en: 'impossible (discount exceeds margin)', zh: '不可行（折扣超过毛利）' })}
        </div>
        <p className="text-xs text-ink-700 leading-relaxed">
          {tx({
            vi: `Giá chưa VAT ${fmtPrice(net)}, giá vốn ${fmtPrice(cost)}, biên lãi gộp m = ${fmtPct(margin * 100, 1)}. Gói này đang bán ${fmtNum(cur.units)} ${unitLabel}/tháng; giảm ${cut}% phải bán được khoảng ${Number.isFinite(needed) ? fmtNum(cur.units * (1 + needed / 100)) : '∞'} ${unitLabel} chỉ để giữ nguyên lợi nhuận gộp. Biên càng mỏng, giảm giá càng khó có lãi.`,
            en: `Ex-VAT price ${fmtPrice(net)}, COGS ${fmtPrice(cost)}, gross margin m = ${fmtPct(margin * 100, 1)}. Selling ${fmtNum(cur.units)} ${unitLabel}/mo now; cutting ${cut}% requires ${Number.isFinite(needed) ? fmtNum(cur.units * (1 + needed / 100)) : '∞'} ${unitLabel} just to hold gross profit flat.`,
            zh: `不含税价 ${fmtPrice(net)}，成本 ${fmtPrice(cost)}，毛利率 m = ${fmtPct(margin * 100, 1)}。当前月销 ${fmtNum(cur.units)} ${unitLabel}；降价 ${cut}% 需售出约 ${Number.isFinite(needed) ? fmtNum(cur.units * (1 + needed / 100)) : '∞'} ${unitLabel} 才能保住毛利额。`,
          })}
        </p>
      </section>
    </div>
  );
};
