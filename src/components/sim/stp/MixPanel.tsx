import React, { useMemo } from 'react';
import { AlertTriangle, CheckCircle2, Megaphone, Package, Receipt, Store, Tag } from 'lucide-react';
import { CHANNEL_IDS, MEDIA, MEDIA_IDS, type ChannelId, type IndustryModel, type MediaId } from '../../../services/stp4p/presets';
import { priceCurve, steadyAwareness, targetSegments, type Ctx, type Outcome, type Plan } from '../../../services/stp4p/engine';
import { XYChart } from '../budget/charts';
import { fmtM, fmtNum, fmtPct, fmtVnd } from '../budget/format';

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

export const ConsistencyCard: React.FC<{ outcome: Outcome; compact?: boolean }> = ({ outcome, compact }) => {
  const c = outcome.consistency;
  return (
    <div className="space-y-2">
      <div className="flex items-baseline justify-between">
        <span className="text-xs font-extrabold text-ink-900">Độ nhất quán STP–4P</span>
        <span className={`text-lg font-black tabular-nums ${c.score >= 80 ? 'text-emerald-600' : c.score >= 60 ? 'text-amber-600' : 'text-rose-600'}`}>{c.score}/100</span>
      </div>
      <Meter label="Product: khớp nhu cầu mục tiêu" value={c.product} />
      <Meter label="Price: khớp mức giá quen trả" value={c.price} />
      <Meter label="Place: có mặt nơi khách mua" value={c.place} />
      <Meter label="Promotion: đúng kênh khách xem" value={c.promotion} />
      {!compact && (
        <div className="space-y-1 pt-1">
          {c.warnings.length === 0 ? (
            <p className="text-[11px] text-emerald-700 inline-flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" /> Không có mâu thuẫn lớn giữa các quyết định.
            </p>
          ) : (
            c.warnings.map((w) => (
              <p key={w.id} className="text-[11px] text-amber-800 flex items-start gap-1.5">
                <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5 text-amber-500" />
                {w.textVi}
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
  const curve = useMemo(() => priceCurve(ctx), [ctx]);
  const best = curve.reduce((a, b) => (b.profitM > a.profitM ? b : a), curve[0]);
  const awareSS = useMemo(() => steadyAwareness(ind, plan, ctx.market.mediaCostMult), [ind, plan, ctx.market.mediaCostMult]);
  const targets = targetSegments(plan);
  const focus = targets.length ? targets : ind.segments.map((_, i) => i);
  const refAvg = focus.reduce((a, i) => a + ind.segments[i].refPriceVnd, 0) / focus.length;
  const o = outcome;
  const margin = (c: ChannelId) => ind.channels[c].marginPct + ctx.market.marginAdd[c];
  const scale = ind.priceMax >= 10_000_000 ? 1e6 : 1000;
  const scaleLabel = scale === 1e6 ? 'triệu đ' : 'nghìn đ';

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5 items-start">
        <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-3">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900 flex items-center gap-2">
            <Tag className="w-4 h-4 text-brand-600" />
            Price – Giá bán lẻ
          </h3>
          <div className="space-y-1">
            <div className="flex justify-between text-xs font-semibold">
              <span>Giá niêm yết</span>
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
              aria-label="Giá bán lẻ"
            />
            <div className="text-[11px] text-ink-500">
              Bằng {fmtPct((plan.priceVnd / refAvg) * 100)} mức khách mục tiêu quen trả ({fmtVnd(refAvg)}). Giá vốn {fmtVnd(o.unitCostVnd)}; sau chiết khấu kênh mỗi {ind.unitVi}{' '}
              còn khoảng {fmtVnd(o.units ? (o.netSalesM * 1e6) / o.units : 0)}.
            </div>
          </div>
          <XYChart
            title="Lợi nhuận quý theo mức giá (giữ nguyên các P khác)"
            subtitle={`Đỉnh đường cong: ${fmtVnd(best.price)} → ${fmtM(best.profitM)}. Giá cao hơn: ít khách hơn nhưng lãi mỗi ${ind.unitVi} lớn hơn.`}
            series={[{ name: 'Lợi nhuận quý (Tr)', color: '#2563eb', points: curve.map((p) => ({ x: p.price / scale, y: p.profitM })) }]}
            markers={[
              { x: plan.priceVnd / scale, y: o.profitM, color: '#2563eb', label: 'Giá của bạn' },
              { x: best.price / scale, y: best.profitM, color: '#059669', label: 'Giá lãi nhất', hollow: true },
            ]}
            vLines={o.competitors.slice(0, 4).map((c) => ({ x: c.priceVnd / scale, color: c.color, label: c.titleVi.split(' ').slice(0, 2).join(' ') }))}
            xLabel={scaleLabel}
            yLabel="Tr"
            zeroLine
            height={210}
          />
        </section>

        <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-3">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900 flex items-center gap-2">
            <Store className="w-4 h-4 text-brand-600" />
            Place – Độ phủ kênh phân phối
          </h3>
          {CHANNEL_IDS.map((c) => (
            <div key={c} className="space-y-1">
              <div className="flex justify-between text-xs font-semibold">
                <span>{ind.channels[c].titleVi}</span>
                <span className="text-brand-600 tabular-nums font-bold">{plan.cov[c]}% điểm bán</span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                step={5}
                value={plan.cov[c]}
                onChange={(e) => onPlan({ cov: { ...plan.cov, [c]: Number(e.target.value) } })}
                className="w-full accent-sky-600"
                aria-label={`Độ phủ ${ind.channels[c].titleVi}`}
              />
              <div className="flex justify-between text-[10.5px] text-ink-500 gap-2">
                <span>
                  Biên kênh {fmtPct(margin(c))} • cố định {fmtM(plan.cov[c] * ind.channels[c].fixedPerPtM)}/quý
                </span>
                <span className="tabular-nums">
                  bán {fmtNum(o.unitsByChannel[c])} {ind.unitVi}
                </span>
              </div>
            </div>
          ))}
          <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 text-[11px] space-y-1">
            <div className="font-bold text-ink-700">Độ phủ có trọng số theo thói quen mua của từng phân khúc</div>
            {o.rows.map((r) => (
              <div key={r.idx} className="flex justify-between">
                <span className={targets.includes(r.idx) ? 'font-bold text-brand-700' : 'text-ink-600'}>{ind.segments[r.idx].titleVi}</span>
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
            Promotion – Ngân sách và cơ cấu truyền thông
          </h3>
          <div className="space-y-1">
            <div className="flex justify-between text-xs font-semibold">
              <span>Ngân sách quý</span>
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
              aria-label="Ngân sách truyền thông"
            />
          </div>
          {MEDIA_IDS.map((m) => (
            <div key={m} className="space-y-0.5">
              <div className="flex justify-between text-[11px] font-semibold">
                <span title={MEDIA[m].detailVi}>{MEDIA[m].titleVi}</span>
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
                aria-label={`Tỷ trọng ${MEDIA[m].titleVi}`}
              />
              <div className="text-[10.5px] text-ink-500">{MEDIA[m].detailVi}</div>
            </div>
          ))}
          <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 text-[11px] space-y-1.5">
            <div className="font-bold text-ink-700">Độ nhận biết thương hiệu theo phân khúc</div>
            {o.rows.map((r) => (
              <div key={r.idx} className="space-y-0.5">
                <div className="flex justify-between">
                  <span className={targets.includes(r.idx) ? 'font-bold text-brand-700' : 'text-ink-600'}>{ind.segments[r.idx].titleVi}</span>
                  <span className="tabular-nums">
                    <b>{fmtPct(r.awareness * 100)}</b>
                    {ctx.steady ? '' : ` → dài hạn ${fmtPct(awareSS[r.idx] * 100)}`}
                  </span>
                </div>
                <div className="h-1.5 rounded-full bg-slate-200 overflow-hidden">
                  <div className="h-full bg-amber-400 rounded-full" style={{ width: `${r.awareness * 100}%` }} />
                </div>
              </div>
            ))}
            <p className="text-[10.5px] text-ink-500">
              Nhận biết tăng theo đường cong chữ S rồi bão hòa (tối đa 92%). Trong chiến dịch, mỗi quý chỉ đi được khoảng một nửa quãng đường tới mức dài hạn.
            </p>
          </div>
        </section>

        <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-3">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900 flex items-center gap-2">
            <Receipt className="w-4 h-4 text-brand-600" />
            Báo cáo lãi lỗ quý {ctx.steady ? '(trạng thái ổn định)' : ''}
          </h3>
          <table className="w-full text-xs">
            <tbody className="divide-y divide-slate-100">
              <PL label="Doanh thu theo giá bán lẻ" value={o.retailRevenueM} sub={`${fmtNum(o.units)} ${ind.unitVi} × ${fmtVnd(plan.priceVnd)}`} />
              <PL label="Chiết khấu, phí kênh" value={o.channelMarginM} neg />
              <PL label="Doanh thu thuần" value={o.netSalesM} strong />
              <PL label="Giá vốn hàng bán" value={o.cogsM} neg sub={`${fmtVnd(o.unitCostVnd)} mỗi ${ind.unitVi}`} />
              <PL label="Lợi nhuận gộp" value={o.grossProfitM} strong sub={o.netSalesM > 0 ? `Biên gộp ${fmtPct((o.grossProfitM / o.netSalesM) * 100)}` : undefined} />
              <PL label="Chi phí phủ kênh" value={o.distFixedM} neg />
              <PL label="Truyền thông" value={o.promoM} neg />
              <PL label="R&D, kiểm soát chất lượng" value={o.rdM} neg />
              {o.reformM > 0 && <PL label="Đổi công thức, thiết kế" value={o.reformM} neg />}
              <PL label="Lợi nhuận đóng góp của thương hiệu" value={o.profitM} strong />
            </tbody>
          </table>
          <div className="grid grid-cols-2 gap-2 text-[11px]">
            <div className="rounded-lg border border-slate-200 p-2">
              <div className="text-ink-500">Thị phần sản lượng</div>
              <b className="tabular-nums text-sm">{fmtPct(o.volumeSharePct, 1)}</b>
            </div>
            <div className="rounded-lg border border-slate-200 p-2">
              <div className="text-ink-500">Thị phần giá trị</div>
              <b className="tabular-nums text-sm">{fmtPct(o.valueSharePct, 1)}</b>
            </div>
          </div>
          <div className="pt-2 border-t border-slate-100">
            <ConsistencyCard outcome={o} />
          </div>
          <p className="text-[10.5px] text-ink-500 inline-flex items-start gap-1">
            <Package className="w-3.5 h-3.5 shrink-0" />
            Giá đã gồm VAT nhưng mô hình chưa tách thuế; chi phí quản lý chung của công ty không tính vào lợi nhuận thương hiệu.
          </p>
        </section>
      </div>
    </div>
  );
};
