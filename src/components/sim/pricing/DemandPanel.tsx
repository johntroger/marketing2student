import React, { useMemo, useState } from 'react';
import { Calculator, TrendingDown } from 'lucide-react';
import type { IndustryModel } from '../../../services/pricingPsych/presets';
import { tierCurve, tierElasticity, type Ctx, type Plan, type TierIdx } from '../../../services/pricingPsych/engine';
import { XYChart } from '../budget/charts';
import { fmtM, fmtNum, fmtPct } from '../budget/format';
import { fmtPrice } from '../pricing/format';

export const DemandPanel: React.FC<{
  ind: IndustryModel;
  ctx: Ctx;
  onPlan: (p: Plan) => void;
}> = ({ ind, ctx, onPlan }) => {
  const [tier, setTier] = useState<TierIdx>(1);
  const [cut, setCut] = useState(10);
  const curve = useMemo(() => tierCurve(ctx, tier), [ctx, tier]);
  const el = useMemo(() => tierElasticity(ctx, tier), [ctx, tier]);
  const best = curve.reduce((a, b) => (b.profitM > a.profitM ? b : a));
  const price = ctx.plan.prices[tier];
  const cur = curve.reduce((a, b) => (Math.abs(b.price - price) < Math.abs(a.price - price) ? b : a));
  const k = (v: number) => v / 1000;
  const t = ind.tiers[tier];
  const vat = ctx.market.vat;
  const net = price / (1 + vat);
  const cost = t.cost * ctx.market.costMult;
  const margin = (net - cost) / net;
  const needed = margin > cut / 100 ? (cut / 100 / (margin - cut / 100)) * 100 : Infinity;
  const lerner = Math.abs(el.own) > 0 ? 1 / Math.abs(el.own) : Infinity;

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
            Đường cầu và lợi nhuận theo giá của một gói
          </h3>
          <div className="flex gap-1">
            {ind.tiers.map((x, i) => (
              <button
                key={x.titleVi}
                type="button"
                onClick={() => setTier(i as TierIdx)}
                className={`px-2.5 py-1.5 rounded-lg border text-[11px] font-bold ${tier === i ? 'bg-ink-900 text-white border-ink-900' : 'bg-white border-slate-200'}`}
              >
                {x.titleVi}
              </button>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
          <XYChart
            title={`Lợi nhuận tháng của cả bảng giá khi đổi giá ${t.titleVi}`}
            subtitle="Các gói khác, chim mồi, mỏ neo và khuyến mãi giữ nguyên"
            series={[{ name: 'Lợi nhuận (Tr)', color: '#059669', points: curve.map((c) => ({ x: k(c.price), y: c.profitM })) }]}
            markers={[
              { x: k(cur.price), y: cur.profitM, color: '#111827', label: 'Giá hiện tại' },
              { x: k(best.price), y: best.profitM, color: '#059669', label: 'Giá lãi nhất', hollow: true },
            ]}
            xLabel="nghìn đ"
            yLabel="Tr"
            zeroLine
          />
          <XYChart
            title={`Sản lượng: gói ${t.titleVi} và cả bảng giá`}
            subtitle="Khoảng cách giữa hai đường là khách chuyển sang gói khác thay vì bỏ đi"
            series={[
              { name: `${t.titleVi}`, color: '#2563eb', points: curve.map((c) => ({ x: k(c.price), y: c.units })) },
              { name: 'Cả bảng giá', color: '#94a3b8', dashed: true, points: curve.map((c) => ({ x: k(c.price), y: c.lineUnits })) },
            ]}
            vLines={[{ x: k(price), color: '#111827', label: 'Giá hiện tại' }]}
            xLabel="nghìn đ"
            yLabel={ind.unitVi}
          />
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
          <div className="rounded-xl border border-slate-200 p-3">
            <div className="text-ink-500">Giá lãi nhất</div>
            <div className="text-lg font-black tabular-nums text-emerald-700">{fmtPrice(best.price)}</div>
            <div className="text-[10.5px] text-ink-500">
              {fmtM(best.profitM)} so với {fmtM(cur.profitM)} hiện tại
            </div>
            {best.price !== price && (
              <button type="button" onClick={() => apply(best.price)} className="mt-1 text-[11px] font-bold text-brand-700 underline">
                Áp dụng
              </button>
            )}
          </div>
          <div className="rounded-xl border border-slate-200 p-3">
            <div className="text-ink-500">Độ co giãn riêng của gói</div>
            <div className="text-lg font-black tabular-nums">{el.own.toFixed(2).replace('.', ',')}</div>
            <div className="text-[10.5px] text-ink-500">Tăng giá 1% thì sản lượng gói đổi {fmtPct(el.own, 1)}</div>
          </div>
          <div className="rounded-xl border border-slate-200 p-3">
            <div className="text-ink-500">Co giãn của cả bảng giá</div>
            <div className="text-lg font-black tabular-nums">{el.line.toFixed(2).replace('.', ',')}</div>
            <div className="text-[10.5px] text-ink-500">Nhỏ hơn nhiều: phần lớn khách chỉ đổi gói</div>
          </div>
          <div className="rounded-xl border border-slate-200 p-3">
            <div className="text-ink-500">Biên lãi gộp / quy tắc Lerner</div>
            <div className="text-lg font-black tabular-nums">
              {fmtPct(margin * 100)} / {Number.isFinite(lerner) ? fmtPct(lerner * 100) : '–'}
            </div>
            <div className="text-[10.5px] text-ink-500">Một gói đơn lẻ tối ưu khi (P − c)/P ≈ 1/|ε|</div>
          </div>
        </div>
        <p className="text-[11px] text-ink-500 leading-relaxed">
          Với bảng giá nhiều gói, giá lãi nhất của một gói thường cao hơn quy tắc Lerner gợi ý: khách rời gói đó phần lớn chuyển sang gói khác của chính bạn (ăn mòn nội bộ), nên
          doanh nghiệp mất ít hơn mức sản lượng gói giảm.
        </p>
      </section>

      <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-3">
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900 flex items-center gap-2">
          <Calculator className="w-4 h-4 text-brand-600" />
          Giảm giá thì phải bán thêm bao nhiêu để hòa vốn?
        </h3>
        <div className="flex flex-wrap items-center gap-3 text-xs">
          <span>Giảm giá {t.titleVi}</span>
          <input type="range" min={5} max={40} step={5} value={cut} onChange={(e) => setCut(Number(e.target.value))} className="w-48 accent-rose-600" aria-label="Mức giảm giá thử" />
          <b className="tabular-nums">{cut}%</b>
        </div>
        <div className="font-mono text-[11px] bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-brand-800 overflow-x-auto">
          Sản lượng cần tăng = d / (m − d) = {cut}% / ({fmtPct(margin * 100, 1)} − {cut}%) = {Number.isFinite(needed) ? fmtPct(needed, 1) : 'không thể (giảm sâu hơn biên lãi)'}
        </div>
        <p className="text-xs text-ink-700 leading-relaxed">
          Giá chưa VAT {fmtPrice(net)}, giá vốn {fmtPrice(cost)}, biên lãi gộp m = {fmtPct(margin * 100, 1)}. Gói này đang bán {fmtNum(cur.units)} {ind.unitVi}/tháng; giảm {cut}% phải bán
          được khoảng {Number.isFinite(needed) ? fmtNum(cur.units * (1 + needed / 100)) : '∞'} {ind.unitVi} chỉ để giữ nguyên lợi nhuận gộp. Biên càng mỏng, giảm giá càng khó có lãi.
        </p>
      </section>
    </div>
  );
};
