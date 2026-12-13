import React from 'react';
import { AlertTriangle, Anchor, Layers, Sparkles, Tag } from 'lucide-react';
import type { IndustryModel } from '../../../services/pricingPsych/presets';
import {
  isCharm,
  optionLabel,
  snap,
  toCharm,
  toRound,
  type Outcome,
  type Plan,
  type Warning,
} from '../../../services/pricingPsych/engine';
import { fmtM, fmtNum, fmtPct } from '../budget/format';
import { fmtPrice } from '../pricing/format';

const card = 'bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-4';
const h3 = 'text-xs font-extrabold uppercase tracking-wider text-ink-900 flex items-center gap-2';

const PriceInput: React.FC<{
  ind: IndustryModel;
  label: string;
  hint?: string;
  value: number;
  min: number;
  max: number;
  onChange: (v: number) => void;
  disabled?: boolean;
}> = ({ ind, label, hint, value, min, max, onChange, disabled }) => (
  <div className={disabled ? 'opacity-50' : ''}>
    <div className="flex items-baseline justify-between gap-2">
      <span className="text-xs font-bold text-ink-800">
        {label}
        {hint && <span className="font-normal text-ink-500"> • {hint}</span>}
      </span>
      <span className="inline-flex items-center gap-1">
        <input
          type="number"
          value={value}
          step={ind.priceStep}
          min={min}
          max={max}
          disabled={disabled}
          onChange={(e) => onChange(snap(ind, Number(e.target.value) || min, min, max))}
          className="w-28 px-2 py-1 rounded-lg border border-slate-200 bg-slate-50 text-xs font-bold text-right tabular-nums"
          aria-label={`Giá ${label}`}
        />
        <span className="text-[11px] text-ink-500">đ</span>
      </span>
    </div>
    <input
      type="range"
      min={min}
      max={max}
      step={ind.priceStep}
      value={value}
      disabled={disabled}
      onChange={(e) => onChange(Number(e.target.value))}
      className="w-full accent-brand-600"
      aria-label={`Thanh trượt giá ${label}`}
    />
  </div>
);

export const LineupPanel: React.FC<{
  ind: IndustryModel;
  plan: Plan;
  outcome: Outcome;
  warnings: Warning[];
  effects: { id: string; titleVi: string; deltaM: number }[];
  onPlan: (p: Plan) => void;
}> = ({ ind, plan, outcome, warnings, effects, onPlan }) => {
  const setPrice = (i: number, v: number) => {
    const prices = [...plan.prices] as Plan['prices'];
    prices[i] = v;
    onPlan({ ...plan, prices });
  };
  const allTo = (fn: (v: number) => number) => {
    const prices = plan.prices.map((v, i) => Math.min(ind.tiers[i].maxPrice, Math.max(ind.tiers[i].minPrice, fn(v)))) as Plan['prices'];
    onPlan({ ...plan, prices });
  };
  const maxAbs = Math.max(1, ...effects.map((e) => Math.abs(e.deltaM)));
  const decoyTarget = ind.tiers[plan.decoy.target];

  return (
    <div className="space-y-5">
      <section className={card}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className={h3}>
            <Tag className="w-4 h-4 text-brand-600" />
            Bảng giá 3 gói của {ind.brandVi}
          </h3>
          <div className="flex flex-wrap gap-1.5">
            <button type="button" onClick={() => allTo((v) => toCharm(ind, v))} className="px-2.5 py-1 rounded-lg border border-slate-200 hover:border-brand-500 text-[11px] font-bold">
              Tất cả đuôi 9
            </button>
            <button type="button" onClick={() => allTo((v) => toRound(ind, v))} className="px-2.5 py-1 rounded-lg border border-slate-200 hover:border-brand-500 text-[11px] font-bold">
              Tất cả giá tròn
            </button>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {ind.tiers.map((t, i) => (
            <div key={t.titleVi} className="rounded-xl border border-slate-200 p-3 space-y-1.5">
              <PriceInput ind={ind} label={t.titleVi} value={plan.prices[i]} min={t.minPrice} max={t.maxPrice} onChange={(v) => setPrice(i, v)} />
              <div className="text-[11px] text-ink-500 leading-snug">{t.detailVi}</div>
              <div className="flex flex-wrap gap-1 text-[10.5px]">
                <span className="px-1.5 py-0.5 rounded bg-slate-100 text-ink-600">Chất lượng {t.q}/10</span>
                <span className="px-1.5 py-0.5 rounded bg-slate-100 text-ink-600">Giá vốn {fmtPrice(t.cost)}</span>
                {isCharm(ind, plan.prices[i]) && <span className="px-1.5 py-0.5 rounded bg-amber-100 text-amber-800 font-bold">Giá lẻ</span>}
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 pt-2 border-t border-slate-100">
          <div className="rounded-xl border border-amber-200 bg-amber-50/40 p-3 space-y-2">
            <label className="flex items-center gap-2 text-xs font-bold text-ink-900 cursor-pointer">
              <input type="checkbox" checked={plan.decoy.on} onChange={(e) => onPlan({ ...plan, decoy: { ...plan.decoy, on: e.target.checked } })} className="accent-amber-600" />
              <Layers className="w-3.5 h-3.5 text-amber-600" /> Gói chim mồi (decoy)
            </label>
            <div className="flex gap-1.5">
              {([1, 2] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  disabled={!plan.decoy.on}
                  onClick={() => onPlan({ ...plan, decoy: { ...plan.decoy, target: t, price: Math.max(plan.decoy.price, plan.prices[t]) } })}
                  className={`flex-1 px-2 py-1 rounded-lg text-[11px] font-bold border disabled:opacity-50 ${
                    plan.decoy.target === t ? 'bg-amber-600 text-white border-amber-600' : 'bg-white border-slate-200'
                  }`}
                >
                  Đẩy {ind.tiers[t].titleVi}
                </button>
              ))}
            </div>
            <PriceInput
              ind={ind}
              label={ind.decoyVi[plan.decoy.target - 1]}
              hint={`chất lượng ${decoyTarget.q - 1}/10`}
              value={plan.decoy.price}
              min={ind.tiers[plan.decoy.target - 1].minPrice}
              max={decoyTarget.maxPrice}
              disabled={!plan.decoy.on}
              onChange={(v) => onPlan({ ...plan, decoy: { ...plan.decoy, price: v } })}
            />
            <p className="text-[10.5px] text-ink-600 leading-snug">
              Kém {decoyTarget.titleVi} một bậc. Chỉ thành chim mồi khi giá bằng hoặc cao hơn gói mục tiêu ({fmtPrice(plan.prices[plan.decoy.target])}).
            </p>
          </div>

          <div className="rounded-xl border border-violet-200 bg-violet-50/40 p-3 space-y-2">
            <label className="flex items-center gap-2 text-xs font-bold text-ink-900 cursor-pointer">
              <input type="checkbox" checked={plan.anchor.on} onChange={(e) => onPlan({ ...plan, anchor: { ...plan.anchor, on: e.target.checked } })} className="accent-violet-600" />
              <Anchor className="w-3.5 h-3.5 text-violet-600" /> Mỏ neo giá cao
            </label>
            <PriceInput
              ind={ind}
              label={ind.anchor.titleVi}
              value={plan.anchor.price}
              min={ind.anchor.minPrice}
              max={ind.anchor.maxPrice}
              disabled={!plan.anchor.on}
              onChange={(v) => onPlan({ ...plan, anchor: { ...plan.anchor, price: v } })}
            />
            <p className="text-[10.5px] text-ink-600 leading-snug">
              {ind.anchor.detailVi}. Món rất đắt đặt đầu bảng giá kéo giá tham chiếu lên, làm các gói còn lại trông hợp lý; ít người mua nó cũng không sao.
            </p>
          </div>

          <div className="rounded-xl border border-rose-200 bg-rose-50/40 p-3 space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-ink-900">
              <span>Giảm giá tháng này</span>
              <span className="tabular-nums text-rose-700">{plan.promoPct}%</span>
            </div>
            <input
              type="range"
              min={0}
              max={40}
              step={5}
              value={plan.promoPct}
              onChange={(e) => onPlan({ ...plan, promoPct: Number(e.target.value) })}
              className="w-full accent-rose-600"
              aria-label="Mức giảm giá"
            />
            <p className="text-[10.5px] text-ink-600 leading-snug">
              Áp cho mọi gói, giá bán làm tròn theo bước {fmtPrice(ind.priceStep)}. Đợt giảm ngắn là một khoản “được” so với giá tham chiếu; giảm triền miên kéo giá tham chiếu xuống.
              Chạy khuyến mãi tốn thêm 3% chi phí cố định.
            </p>
          </div>
        </div>
      </section>

      <section className={card}>
        <h3 className={h3}>Khách chọn gì</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left [&_td]:whitespace-nowrap [&_th]:whitespace-nowrap min-w-[720px]">
            <thead>
              <tr className="border-b border-slate-200 text-ink-500">
                <th className="py-2 pr-2">Lựa chọn</th>
                <th className="py-2 px-2 text-right">Giá niêm yết</th>
                <th className="py-2 px-2 text-right">Khách trả</th>
                <th className="py-2 px-2 text-right">Lãi gộp/{ind.unitVi}</th>
                {ind.segments.map((s) => (
                  <th key={s.id} className="py-2 px-2 text-right" style={{ color: s.color }}>
                    {s.titleVi}
                  </th>
                ))}
                <th className="py-2 px-2 text-right">Cơ cấu bán</th>
                <th className="py-2 pl-2 text-right">Sản lượng</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {outcome.options.map((o, i) => {
                const unitMargin = o.paid / (1 + outcome.vat) - o.cost * outcome.costMult;
                return (
                  <tr key={o.key} className={o.kind === 'decoy' ? 'bg-amber-50/50' : o.kind === 'anchor' ? 'bg-violet-50/50' : ''}>
                    <td className="py-2 pr-2 font-bold">{optionLabel(o)}</td>
                    <td className="py-2 px-2 text-right tabular-nums">{fmtPrice(o.list)}</td>
                    <td className="py-2 px-2 text-right tabular-nums">
                      {fmtPrice(o.paid)}
                      {outcome.rows[0].charm[i] && <span className="ml-1 text-amber-700 font-bold">•9</span>}
                    </td>
                    <td className={`py-2 px-2 text-right tabular-nums ${unitMargin < 0 ? 'text-rose-600' : ''}`}>{fmtPrice(unitMargin)}</td>
                    {outcome.rows.map((r, si) => (
                      <td key={si} className="py-2 px-2 text-right tabular-nums">
                        {fmtPct(r.shares[i] * 100, 1)}
                      </td>
                    ))}
                    <td className="py-2 px-2 text-right tabular-nums font-bold">{fmtPct(outcome.mix[i] * 100, 1)}</td>
                    <td className="py-2 pl-2 text-right tabular-nums">{fmtNum(outcome.units[i])}</td>
                  </tr>
                );
              })}
              <tr className="text-ink-500">
                <td className="py-2 pr-2">
                  {ind.rival.titleVi} (đối thủ, {fmtPrice(outcome.rivalPaid)})
                </td>
                <td colSpan={3} />
                {outcome.rows.map((r, si) => (
                  <td key={si} className="py-2 px-2 text-right tabular-nums">
                    {fmtPct(r.rivalShare * 100, 1)}
                  </td>
                ))}
                <td />
                <td className="py-2 pl-2 text-right tabular-nums">{fmtNum(outcome.rivalUnits)}</td>
              </tr>
              <tr className="text-ink-500">
                <td className="py-2 pr-2">Không mua</td>
                <td colSpan={3} />
                {outcome.rows.map((r, si) => (
                  <td key={si} className="py-2 px-2 text-right tabular-nums">
                    {fmtPct(r.noneShare * 100, 1)}
                  </td>
                ))}
                <td colSpan={2} />
              </tr>
              <tr className="text-ink-600">
                <td className="py-2 pr-2">Giá tham chiếu trong đầu khách</td>
                <td colSpan={3} />
                {outcome.rows.map((r, si) => (
                  <td key={si} className="py-2 px-2 text-right tabular-nums font-semibold">
                    {fmtPrice(r.refPrice)}
                  </td>
                ))}
                <td colSpan={2} />
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-[11px] text-ink-500">
          Tỷ lệ tính trên toàn bộ khách của mỗi phân khúc (cộng cả đối thủ và không mua thành 100%). Giá tham chiếu là mức khách coi là “bình thường”: trả cao hơn bị cảm nhận như mất
          (nhân λ), trả thấp hơn là được.
        </p>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <section className={card}>
          <h3 className={h3}>
            <Sparkles className="w-4 h-4 text-brand-600" />
            Mỗi hiệu ứng tâm lý đóng góp bao nhiêu
          </h3>
          <ul className="space-y-2">
            {effects.map((e) => (
              <li key={e.id} className="text-xs">
                <div className="flex justify-between">
                  <span className="font-semibold text-ink-800">{e.titleVi}</span>
                  <span className={`tabular-nums font-bold ${e.deltaM >= 0 ? 'text-emerald-700' : 'text-rose-600'}`}>
                    {e.deltaM >= 0 ? '+' : ''}
                    {fmtM(e.deltaM)}
                  </span>
                </div>
                <div className="h-2 rounded-full bg-slate-100 mt-1 relative overflow-hidden">
                  <div
                    className={`absolute top-0 h-2 rounded-full ${e.deltaM >= 0 ? 'bg-emerald-500 left-1/2' : 'bg-rose-500 right-1/2'}`}
                    style={{ width: `${(Math.abs(e.deltaM) / maxAbs) * 50}%` }}
                  />
                  <div className="absolute left-1/2 top-0 h-2 w-px bg-slate-400" />
                </div>
              </li>
            ))}
          </ul>
          <p className="text-[11px] text-ink-500 leading-snug">
            Chênh lệch lợi nhuận tháng giữa bảng giá hiện tại và cùng bảng giá đó khi khách không bị hiệu ứng tác động. Giá tham chiếu âm nghĩa là khách đang thấy giá cao hơn mức quen
            trả.
          </p>
        </section>

        <section className={card}>
          <h3 className={h3}>Lãi lỗ tháng</h3>
          <dl className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-xs">
            <dt className="text-ink-600">Doanh thu (gồm VAT)</dt>
            <dd className="text-right tabular-nums font-semibold">{fmtM(outcome.revenueM)}</dd>
            <dt className="text-ink-600">Doanh thu thuần</dt>
            <dd className="text-right tabular-nums">{fmtM(outcome.netRevenueM)}</dd>
            <dt className="text-ink-600">Giá vốn</dt>
            <dd className="text-right tabular-nums">−{fmtM(outcome.varCostM)}</dd>
            <dt className="text-ink-600">Lợi nhuận gộp</dt>
            <dd className="text-right tabular-nums font-semibold">{fmtM(outcome.grossM)}</dd>
            <dt className="text-ink-600">Chi phí cố định</dt>
            <dd className="text-right tabular-nums">−{fmtM(outcome.fixedM)}</dd>
            <dt className="text-ink-900 font-bold border-t border-slate-200 pt-1">Lợi nhuận</dt>
            <dd className={`text-right tabular-nums font-black border-t border-slate-200 pt-1 ${outcome.profitM >= 0 ? 'text-emerald-700' : 'text-rose-600'}`}>
              {fmtM(outcome.profitM)}
            </dd>
            <dt className="text-ink-600">Khách trả trung bình</dt>
            <dd className="text-right tabular-nums">{fmtPrice(outcome.arpu)}</dd>
            <dt className="text-ink-600">Thị phần so với {ind.rival.titleVi}</dt>
            <dd className="text-right tabular-nums">{fmtPct(outcome.marketSharePct, 1)}</dd>
          </dl>
        </section>
      </div>

      {warnings.length > 0 && (
        <section className="rounded-2xl border border-amber-200 bg-amber-50 p-4 space-y-1.5">
          {warnings.map((w) => (
            <p key={w.id} className="text-xs text-amber-900 flex items-start gap-2">
              <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
              {w.textVi}
            </p>
          ))}
        </section>
      )}
    </div>
  );
};
