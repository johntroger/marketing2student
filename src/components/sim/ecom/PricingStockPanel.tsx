import React, { useMemo } from 'react';
import { Boxes, Tags } from 'lucide-react';
import { FLASH_SLOT_MIN_PCT, PLATFORMS } from '../../../services/ecomLive/presets';
import { bestStock, sweep, type Ctx, type Outcome } from '../../../services/ecomLive/engine';
import { useTranslation } from '../../../i18n';
import { simLocale } from '../simText';
import { XYChart } from '../budget/charts';
import { fmtM, fmtNum, fmtPct, fmtVnd } from '../budget/format';

export const PricingStockPanel: React.FC<{
  ctx: Ctx;
  outcome: Outcome;
  onSetStock: (units: number) => void;
}> = ({ ctx, outcome: o, onSetStock }) => {
  const { tx } = useTranslation();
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
    { x: toFlash(o.breakEvenDiscountPct), color: '#e11d48', label: tx({ vi: 'Hòa vốn/đơn', en: 'Breakeven', zh: '盈亏平衡' }) },
    { x: toFlash(rivalTotal), color: '#64748b', label: tx({ vi: 'Mức giảm đối thủ', en: 'Rival discount', zh: '竞品折扣' }) },
  ].filter((l) => l.x >= 0 && l.x <= 50);
  if (market.event.campaignMinPct > 0) {
    const x = toFlash(market.event.campaignMinPct);
    if (x >= 0 && x <= 50) vLines.push({ x, color: '#7c3aed', label: tx({ vi: 'Ngưỡng campaign', en: 'Campaign min.', zh: '会场门槛' }) });
  }
  const bestPrice = priceCurve.reduce((a, b) => (b.profitM > a.profitM ? b : a), priceCurve[0]);

  return (
    <div className="space-y-5">
      <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-3">
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900 flex items-center gap-2">
          <Tags className="w-4 h-4 text-brand-600" />
          {tx({ vi: 'Giảm giá bao nhiêu là đủ?', en: 'How deep should you discount?', zh: '折扣打多深才最划算？' })}
        </h3>
        <XYChart
          title={tx({ vi: 'Lợi nhuận đợt theo mức Flash Sale (giữ nguyên voucher và các đòn bẩy khác, số hàng nhập tối ưu lại cho từng mức)', en: 'Wave profit vs. Flash Sale % (stock re-optimized per point)', zh: '波次利润随秒杀折扣变化（各点自动重算最优备货）' })}
          subtitle={tx({
            vi: `Đối thủ đang giảm ${fmtPct(rivalTotal)}; khách nhạy giá gấp ${market.event.elasticityMult.toLocaleString(simLocale())} lần ngày thường.`,
            en: `Rivals offer ${fmtPct(rivalTotal)} off; buyers are ${market.event.elasticityMult.toLocaleString(simLocale())}× more price-sensitive than normal.`,
            zh: `竞品当前让利 ${fmtPct(rivalTotal)}；买家价格敏感度为平日的 ${market.event.elasticityMult.toLocaleString(simLocale())} 倍。`,
          })}
          series={[
            { name: tx({ vi: 'Lợi nhuận (Tr)', en: 'Profit (M)', zh: '利润 (M)' }), color: '#059669', points: priceCurve.map((p) => ({ x: p.x, y: p.profitM })) },
          ]}
          markers={[
            { x: plan.flashPct, y: o.profitM, color: '#2563eb', label: tx({ vi: 'Phương án của bạn (số nhập hiện tại)', en: 'Your plan', zh: '你的方案' }) },
            { x: bestPrice.x, y: bestPrice.profitM, color: '#059669', label: tx({ vi: `Tốt nhất (${bestPrice.x}%)`, en: `Best (${bestPrice.x}%)`, zh: `最优 (${bestPrice.x}%)` }), hollow: true },
          ]}
          vLines={vLines}
          xLabel="Flash Sale %"
          yLabel={tx({ vi: 'Triệu đ', en: 'M VND', zh: 'M VND' })}
          zeroLine
        />
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="rounded-xl border border-slate-200 p-3">
            <div className="text-ink-500">{tx({ vi: 'Giá bán sau chồng mã', en: 'Stacked selling price', zh: '叠券后到手价' })}</div>
            <div className="text-lg font-black tabular-nums">{fmtVnd(o.pricePerUnit)}</div>
            <div className="text-[10.5px] text-ink-500">
              {tx({ vi: `Giảm tổng ${fmtPct(o.totalDiscountPct, 1)} = 1 − (1 − ${plan.flashPct}%) × (1 − ${plan.voucherPct}%)`, en: `Total ${fmtPct(o.totalDiscountPct, 1)} = 1 − (1 − ${plan.flashPct}%) × (1 − ${plan.voucherPct}%)`, zh: `总折扣 ${fmtPct(o.totalDiscountPct, 1)} = 1 − (1 − ${plan.flashPct}%) × (1 − ${plan.voucherPct}%)` })}
            </div>
          </div>
          <div className="rounded-xl border border-slate-200 p-3">
            <div className="text-ink-500">{tx({ vi: 'Sức hút giá so với đối thủ', en: 'Price appeal vs. rival', zh: '相对竞品价格吸引力' })}</div>
            <div className={`text-lg font-black tabular-nums ${o.priceMult >= 1 ? 'text-emerald-600' : 'text-rose-600'}`}>×{o.priceMult.toFixed(2)}</div>
            <div className="text-[10.5px] text-ink-500">{tx({ vi: `Giá đối thủ ${fmtVnd(o.rivalPrice)}; độ co giãn ${(cat.elasticity * market.event.elasticityMult).toFixed(2)}`, en: `Rival ${fmtVnd(o.rivalPrice)}; elasticity ${(cat.elasticity * market.event.elasticityMult).toFixed(2)}`, zh: `竞品价 ${fmtVnd(o.rivalPrice)}；弹性 ${(cat.elasticity * market.event.elasticityMult).toFixed(2)}` })}</div>
          </div>
          <div className="rounded-xl border border-slate-200 p-3">
            <div className="text-ink-500">{tx({ vi: 'Hiển thị của sàn', en: 'Platform visibility', zh: '平台流量门槛' })}</div>
            <div className="text-sm font-bold">
              {o.inCampaign
                ? tx({ vi: 'Đủ điều kiện trang campaign', en: 'Eligible for campaign page', zh: '符合大促主会场资格' })
                : tx({ vi: `Chưa đủ ngưỡng campaign (${market.event.campaignMinPct}%)`, en: `Below campaign min (${market.event.campaignMinPct}%)`, zh: `未达会场门槛 (${market.event.campaignMinPct}%)` })}
            </div>
            <div className="text-[10.5px] text-ink-500">
              {plan.flashPct >= FLASH_SLOT_MIN_PCT
                ? tx({ vi: `Có khung Flash Sale: +${fmtPct(PLATFORMS[plan.platform].flashSlotLift * 100)} traffic tự nhiên`, en: `Flash slot active: +${fmtPct(PLATFORMS[plan.platform].flashSlotLift * 100)} organic`, zh: `已入秒杀位：+${fmtPct(PLATFORMS[plan.platform].flashSlotLift * 100)} 自然流量` })
                : tx({ vi: `Flash Sale từ ${FLASH_SLOT_MIN_PCT}% mới được vào khung Flash Sale`, en: `Flash Sale ≥${FLASH_SLOT_MIN_PCT}% unlocks flash slot`, zh: `秒杀折扣 ≥ ${FLASH_SLOT_MIN_PCT}% 方可入选秒杀位` })}
            </div>
          </div>
        </div>
        <p className="text-[11px] text-ink-500 leading-relaxed">
          {tx({
            vi: `Voucher shop ${plan.voucherPct}% có điều kiện đơn tối thiểu nên khách mua thêm (mỗi 1% voucher +0,6% sản phẩm/đơn), nhưng mọi khách, kể cả khách đằng nào cũng mua, đều được giảm. Giảm sâu hơn mức hòa vốn thì đơn càng nhiều càng lỗ.`,
            en: `Your ${plan.voucherPct}% shop voucher lifts basket size (+0.6% units per 1% voucher), yet subsidizes organic buyers too. Beyond breakeven discount, every extra order loses money.`,
            zh: `${plan.voucherPct}% 店铺满减券可拉升连带件数（每 1% 约 +0.6%），但会同步补贴自然买家。跌破盈亏平衡折扣后，单越多亏越惨。`,
          })}
        </p>
      </section>

      <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-3">
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900 flex items-center gap-2">
          <Boxes className="w-4 h-4 text-brand-600" />
          {tx({ vi: 'Nhập bao nhiêu hàng? (bài toán người bán báo)', en: 'How much stock? (newsvendor model)', zh: '应该备多少货？（报童模型）' })}
        </h3>
        <XYChart
          title={tx({ vi: 'Lợi nhuận kỳ vọng theo số lượng hàng có sẵn (cầu dao động ±25%)', en: 'Expected profit vs. stock ordered (±25% demand variance)', zh: '期望利润随备货量变化（需求波动 ±25%）' })}
          series={[{ name: tx({ vi: 'Lợi nhuận kỳ vọng', en: 'Expected profit', zh: '期望利润' }), color: '#059669', points: stockCurve.map((p) => ({ x: p.x, y: p.profitM })) }]}
          markers={[
            { x: plan.stockUnits, y: o.profitM, color: '#2563eb', label: tx({ vi: `Bạn nhập ${fmtNum(plan.stockUnits)}`, en: `Ordered ${fmtNum(plan.stockUnits)}`, zh: `你备货 ${fmtNum(plan.stockUnits)}` }) },
            { x: best.units, y: best.profitM, color: '#059669', label: tx({ vi: `Tối ưu ${fmtNum(best.units)}`, en: `Optimal ${fmtNum(best.units)}`, zh: `最优 ${fmtNum(best.units)}` }), hollow: true },
          ]}
          vLines={[{ x: Math.max(0, o.demandUnits - ctx.state.carryUnits), color: '#64748b', label: tx({ vi: 'Cầu kỳ vọng', en: 'Exp. demand', zh: '预期需求' }) }]}
          xLabel={tx({ vi: 'Sản phẩm nhập', en: 'Units ordered', zh: '备货件数' })}
          yLabel={tx({ vi: 'Triệu đ', en: 'M VND', zh: 'M VND' })}
          zeroLine
        />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
          <div className="rounded-xl border border-slate-200 p-3">
            <div className="text-ink-500">{tx({ vi: 'Cầu kỳ vọng', en: 'Expected demand', zh: '预期需求' })}</div>
            <div className="text-lg font-black tabular-nums">{fmtNum(o.demandUnits)}</div>
            <div className="text-[10.5px] text-ink-500">{tx({ vi: `sản phẩm${ctx.state.carryUnits > 0 ? `, tồn đầu kỳ ${fmtNum(ctx.state.carryUnits)}` : ''}`, en: `units${ctx.state.carryUnits > 0 ? `, carry-in ${fmtNum(ctx.state.carryUnits)}` : ''}`, zh: `件${ctx.state.carryUnits > 0 ? `，期初结转 ${fmtNum(ctx.state.carryUnits)}` : ''}` })}</div>
          </div>
          <div className="rounded-xl border border-slate-200 p-3">
            <div className="text-ink-500">{tx({ vi: 'Xác suất hết hàng', en: 'Stockout probability', zh: '断货概率' })}</div>
            <div className={`text-lg font-black tabular-nums ${o.stockoutProb > 0.5 ? 'text-rose-600' : 'text-ink-900'}`}>{fmtPct(o.stockoutProb * 100)}</div>
            <div className="text-[10.5px] text-ink-500">{tx({ vi: `Mất ${fmtNum(o.lostOrders)} đơn kỳ vọng`, en: `${fmtNum(o.lostOrders)} lost orders`, zh: `损失 ${fmtNum(o.lostOrders)} 笔预期订单` })}</div>
          </div>
          <div className="rounded-xl border border-slate-200 p-3">
            <div className="text-ink-500">{tx({ vi: 'Tồn sau đợt (kỳ vọng)', en: 'Expected leftover', zh: '预期余货' })}</div>
            <div className="text-lg font-black tabular-nums">{fmtNum(o.leftoverUnits)}</div>
            <div className="text-[10.5px] text-ink-500">{tx({ vi: `Chi phí tồn ${fmtM(o.inventoryCostM, 1)}`, en: `Cost ${fmtM(o.inventoryCostM, 1)}`, zh: `库存成本 ${fmtM(o.inventoryCostM, 1)}` })}</div>
          </div>
          <div className="rounded-xl border border-slate-200 p-3">
            <div className="text-ink-500">{tx({ vi: 'Tỷ lệ tới hạn (critical ratio)', en: 'Critical ratio', zh: '临界服务水平 (CR)' })}</div>
            <div className="text-lg font-black tabular-nums">{fmtPct(o.criticalRatio * 100)}</div>
            <div className="text-[10.5px] text-ink-500">{tx({ vi: 'Nên nhập để xác suất đủ hàng ≈ tỷ lệ này', en: 'Target in-stock probability', zh: '目标不缺货概率' })}</div>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => onSetStock(best.units)}
            className="px-3 py-2 rounded-xl border border-slate-200 hover:border-brand-500 text-[11px] font-bold text-ink-700"
          >
            {tx({ vi: `Đặt số lượng nhập = mức tối ưu (${fmtNum(best.units)})`, en: `Set stock to optimal (${fmtNum(best.units)})`, zh: `设为最优备货量 (${fmtNum(best.units)})` })}
          </button>
          <span className="text-[11px] text-ink-500">
            {ctx.leftover === 'clearance'
              ? tx({ vi: 'Sandbox giả định hàng thừa sau đợt phải xả với giá bằng 50% giá vốn.', en: 'Sandbox clears leftover stock at 50% of COGS.', zh: '沙盒默认波末余货按 50% 成本价清仓。' })
              : tx({ vi: 'Trong chiến dịch, hàng thừa chuyển sang đợt sau với chi phí lưu kho 3% giá vốn; sau 12.12 phải xả 50%.', en: 'During the season, leftover rolls over at 3% holding cost; after 12.12 it clears at 50%.', zh: '赛季内余货按 3% 成本结转至下波；12.12 后按 50% 清仓。' })}
          </span>
        </div>
      </section>
    </div>
  );
};
