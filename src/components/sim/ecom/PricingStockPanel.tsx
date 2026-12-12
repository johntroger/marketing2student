import React, { useMemo } from 'react';
import { Boxes, Tags } from 'lucide-react';
import { FLASH_SLOT_MIN_PCT, PLATFORMS } from '../../../services/ecomLive/presets';
import { bestStock, sweep, type Ctx, type Outcome } from '../../../services/ecomLive/engine';
import { XYChart } from '../budget/charts';
import { fmtM, fmtNum, fmtPct, fmtVnd } from '../budget/format';

export const PricingStockPanel: React.FC<{
  ctx: Ctx;
  outcome: Outcome;
  onSetStock: (units: number) => void;
}> = ({ ctx, outcome: o, onSetStock }) => {
  const { plan, market, cat } = ctx;
  const v = plan.voucherPct / 100;

  const priceCurve = useMemo(() => {
    const xs = Array.from({ length: 21 }, (_, i) => i * 2.5);
    return sweep(ctx, 'flashPct', xs, true);
  }, [ctx]);
  const best = useMemo(() => bestStock(ctx), [ctx]);
  const stockCurve = useMemo(() => {
    const top = Math.max(o.demandUnits * 2, plan.stockUnits * 1.2, 100);
    const xs = Array.from({ length: 33 }, (_, i) => Math.round((top * i) / 32));
    return sweep(ctx, 'stockUnits', xs);
  }, [ctx, o.demandUnits, plan.stockUnits]);

  const toFlash = (totalPct: number) => (1 - (1 - totalPct / 100) / (1 - v)) * 100;
  const rivalTotal = market.event.rivalDiscountPct + (market.shock.rivalAddPct ?? 0);
  const vLines = [
    { x: toFlash(o.breakEvenDiscountPct), color: '#e11d48', label: 'Hòa vốn/đơn' },
    { x: toFlash(rivalTotal), color: '#64748b', label: 'Mức giảm đối thủ' },
  ].filter((l) => l.x >= 0 && l.x <= 50);
  if (market.event.campaignMinPct > 0) {
    const x = toFlash(market.event.campaignMinPct);
    if (x >= 0 && x <= 50) vLines.push({ x, color: '#7c3aed', label: 'Ngưỡng campaign' });
  }
  const bestPrice = priceCurve.reduce((a, b) => (b.profitM > a.profitM ? b : a), priceCurve[0]);

  return (
    <div className="space-y-5">
      <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-3">
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900 flex items-center gap-2">
          <Tags className="w-4 h-4 text-brand-600" />
          Giảm giá bao nhiêu là đủ?
        </h3>
        <XYChart
          title="Lợi nhuận đợt theo mức Flash Sale (giữ nguyên voucher và các đòn bẩy khác, số hàng nhập tối ưu lại cho từng mức)"
          subtitle={`Đối thủ đang giảm ${fmtPct(rivalTotal)}; khách nhạy giá gấp ${market.event.elasticityMult.toLocaleString('vi-VN')} lần ngày thường.`}
          series={[
            { name: 'Lợi nhuận (Tr)', color: '#059669', points: priceCurve.map((p) => ({ x: p.x, y: p.profitM })) },
          ]}
          markers={[
            { x: plan.flashPct, y: o.profitM, color: '#2563eb', label: 'Phương án của bạn (số nhập hiện tại)' },
            { x: bestPrice.x, y: bestPrice.profitM, color: '#059669', label: `Tốt nhất (${bestPrice.x}%)`, hollow: true },
          ]}
          vLines={vLines}
          xLabel="Flash Sale %"
          yLabel="Triệu đ"
          zeroLine
        />
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="rounded-xl border border-slate-200 p-3">
            <div className="text-ink-500">Giá bán sau chồng mã</div>
            <div className="text-lg font-black tabular-nums">{fmtVnd(o.pricePerUnit)}</div>
            <div className="text-[10.5px] text-ink-500">
              Giảm tổng {fmtPct(o.totalDiscountPct, 1)} = 1 − (1 − {plan.flashPct}%) × (1 − {plan.voucherPct}%)
            </div>
          </div>
          <div className="rounded-xl border border-slate-200 p-3">
            <div className="text-ink-500">Sức hút giá so với đối thủ</div>
            <div className={`text-lg font-black tabular-nums ${o.priceMult >= 1 ? 'text-emerald-600' : 'text-rose-600'}`}>×{o.priceMult.toFixed(2)}</div>
            <div className="text-[10.5px] text-ink-500">Giá đối thủ {fmtVnd(o.rivalPrice)}; độ co giãn {(cat.elasticity * market.event.elasticityMult).toFixed(2)}</div>
          </div>
          <div className="rounded-xl border border-slate-200 p-3">
            <div className="text-ink-500">Hiển thị của sàn</div>
            <div className="text-sm font-bold">
              {o.inCampaign ? 'Đủ điều kiện trang campaign' : `Chưa đủ ngưỡng campaign (${market.event.campaignMinPct}%)`}
            </div>
            <div className="text-[10.5px] text-ink-500">
              {plan.flashPct >= FLASH_SLOT_MIN_PCT
                ? `Có khung Flash Sale: +${fmtPct(PLATFORMS[plan.platform].flashSlotLift * 100)} traffic tự nhiên`
                : `Flash Sale từ ${FLASH_SLOT_MIN_PCT}% mới được vào khung Flash Sale`}
            </div>
          </div>
        </div>
        <p className="text-[11px] text-ink-500 leading-relaxed">
          Voucher shop {plan.voucherPct}% có điều kiện đơn tối thiểu nên khách mua thêm (mỗi 1% voucher +0,6% sản phẩm/đơn), nhưng mọi khách, kể cả khách
          đằng nào cũng mua, đều được giảm. Giảm sâu hơn mức hòa vốn thì đơn càng nhiều càng lỗ.
        </p>
      </section>

      <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-3">
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900 flex items-center gap-2">
          <Boxes className="w-4 h-4 text-brand-600" />
          Nhập bao nhiêu hàng? (bài toán người bán báo)
        </h3>
        <XYChart
          title="Lợi nhuận kỳ vọng theo số lượng hàng có sẵn (cầu dao động ±25%)"
          series={[{ name: 'Lợi nhuận kỳ vọng', color: '#059669', points: stockCurve.map((p) => ({ x: p.x, y: p.profitM })) }]}
          markers={[
            { x: plan.stockUnits, y: o.profitM, color: '#2563eb', label: `Bạn nhập ${fmtNum(plan.stockUnits)}` },
            { x: best.units, y: best.profitM, color: '#059669', label: `Tối ưu ${fmtNum(best.units)}`, hollow: true },
          ]}
          vLines={[{ x: Math.max(0, o.demandUnits - ctx.state.carryUnits), color: '#64748b', label: 'Cầu kỳ vọng' }]}
          xLabel="Sản phẩm nhập"
          yLabel="Triệu đ"
          zeroLine
        />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
          <div className="rounded-xl border border-slate-200 p-3">
            <div className="text-ink-500">Cầu kỳ vọng</div>
            <div className="text-lg font-black tabular-nums">{fmtNum(o.demandUnits)}</div>
            <div className="text-[10.5px] text-ink-500">sản phẩm{ctx.state.carryUnits > 0 ? `, tồn đầu kỳ ${fmtNum(ctx.state.carryUnits)}` : ''}</div>
          </div>
          <div className="rounded-xl border border-slate-200 p-3">
            <div className="text-ink-500">Xác suất hết hàng</div>
            <div className={`text-lg font-black tabular-nums ${o.stockoutProb > 0.5 ? 'text-rose-600' : 'text-ink-900'}`}>{fmtPct(o.stockoutProb * 100)}</div>
            <div className="text-[10.5px] text-ink-500">Mất {fmtNum(o.lostOrders)} đơn kỳ vọng</div>
          </div>
          <div className="rounded-xl border border-slate-200 p-3">
            <div className="text-ink-500">Tồn sau đợt (kỳ vọng)</div>
            <div className="text-lg font-black tabular-nums">{fmtNum(o.leftoverUnits)}</div>
            <div className="text-[10.5px] text-ink-500">Chi phí tồn {fmtM(o.inventoryCostM, 1)}</div>
          </div>
          <div className="rounded-xl border border-slate-200 p-3">
            <div className="text-ink-500">Tỷ lệ tới hạn (critical ratio)</div>
            <div className="text-lg font-black tabular-nums">{fmtPct(o.criticalRatio * 100)}</div>
            <div className="text-[10.5px] text-ink-500">Nên nhập để xác suất đủ hàng ≈ tỷ lệ này</div>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => onSetStock(best.units)}
            className="px-3 py-2 rounded-xl border border-slate-200 hover:border-brand-500 text-[11px] font-bold text-ink-700"
          >
            Đặt số lượng nhập = mức tối ưu ({fmtNum(best.units)})
          </button>
          <span className="text-[11px] text-ink-500">
            {ctx.leftover === 'clearance'
              ? 'Sandbox giả định hàng thừa sau đợt phải xả với giá bằng 50% giá vốn.'
              : 'Trong chiến dịch, hàng thừa chuyển sang đợt sau với chi phí lưu kho 3% giá vốn; sau 12.12 phải xả 50%.'}
          </span>
        </div>
      </section>
    </div>
  );
};
