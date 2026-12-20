import React from 'react';
import { AlertTriangle, Receipt, Split } from 'lucide-react';
import { PLATFORMS, SOURCE_LABEL, type CategorySpec } from '../../../services/ecomLive/presets';
import type { Outcome, Plan } from '../../../services/ecomLive/engine';
import { useTranslation } from '../../../i18n';
import { ECOM_CATEGORY_TEXT, ECOM_SOURCE_TEXT } from '../simText';
import { StackedBar } from '../budget/charts';
import { fmtM, fmtNum, fmtPct, fmtVnd, fmtX } from '../budget/format';

export type SourceView = 'platform' | 'incremental';

const Kpi: React.FC<{ label: string; value: string; sub?: string; tone?: string }> = ({ label, value, sub, tone = 'text-ink-900' }) => (
  <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-soft">
    <div className="text-[11px] font-semibold text-ink-500">{label}</div>
    <div className={`text-xl font-black mt-1 tabular-nums ${tone}`}>{value}</div>
    {sub && <div className="text-[10.5px] text-ink-500 mt-0.5">{sub}</div>}
  </div>
);

export const PnlPanel: React.FC<{
  cat: CategorySpec;
  plan: Plan;
  outcome: Outcome;
  normalProfitM: number;
  normalGmvM: number;
  view: SourceView;
  onViewChange: (v: SourceView) => void;
  leftoverNote: string;
}> = ({ cat, plan, outcome: o, normalProfitM, normalGmvM, view, onViewChange, leftoverNote }) => {
  const { tx } = useTranslation();
  const pf = PLATFORMS[plan.platform];
  const trap = o.gmvM > normalGmvM * 1.2 && o.profitM < normalProfitM;
  const waterfall: { label: string; value: number; kind: 'total' | 'minus' | 'subtotal' }[] = [
    { label: tx({ vi: 'GMV theo giá niêm yết', en: 'Gross value at list price', zh: '按吊牌价总交易额' }), value: o.listValueM, kind: 'total' },
    { label: tx({ vi: `Giảm giá Flash Sale ${plan.flashPct}% + voucher shop ${plan.voucherPct}%`, en: `Flash Sale ${plan.flashPct}% + shop voucher ${plan.voucherPct}%`, zh: `秒杀 ${plan.flashPct}% + 店铺券 ${plan.voucherPct}%` }), value: -o.discountM, kind: 'minus' },
    { label: tx({ vi: 'GMV sàn báo cáo (giá khách trả)', en: 'Reported GMV (buyer-paid)', zh: '平台表观 GMV（实付额）' }), value: o.gmvM, kind: 'subtotal' },
    { label: tx({ vi: `Đơn hoàn, hủy, giao thất bại (${fmtPct(o.returnRate * 100, 1)})`, en: `Returns & cancelled orders (${fmtPct(o.returnRate * 100, 1)})`, zh: `退货、取消与拒收（${fmtPct(o.returnRate * 100, 1)}）` }), value: -o.returnLossM, kind: 'minus' },
    { label: tx({ vi: 'Doanh thu thuần', en: 'Net revenue', zh: '净营收' }), value: o.netRevenueM, kind: 'subtotal' },
    { label: tx({ vi: 'Giá vốn hàng giao + hàng hoàn hỏng', en: 'COGS (delivered + damaged returns)', zh: '商品成本（签收 + 退货损耗）' }), value: -o.cogsM, kind: 'minus' },
    {
      label: tx({
        vi: `Phí sàn ${fmtPct(o.feeRatePct, 1)}${pf.perOrderVnd ? ` + ${fmtVnd(pf.perOrderVnd)}/đơn` : ''}`,
        en: `Platform fees ${fmtPct(o.feeRatePct, 1)}${pf.perOrderVnd ? ` + ${fmtVnd(pf.perOrderVnd)}/order` : ''}`,
        zh: `平台费 ${fmtPct(o.feeRatePct, 1)}${pf.perOrderVnd ? ` + ${fmtVnd(pf.perOrderVnd)}/单` : ''}`,
      }),
      value: -o.platformFeeM,
      kind: 'minus',
    },
    { label: tx({ vi: 'Hoa hồng affiliate KOC và host livestream', en: 'KOC affiliate & live host commissions', zh: '达人联盟与主播佣金' }), value: -o.commissionM, kind: 'minus' },
    { label: tx({ vi: 'Quảng cáo nội sàn', en: 'In-platform ads', zh: '站内广告' }), value: -o.adsM, kind: 'minus' },
    { label: tx({ vi: 'Livestream (booking, phòng live, host)', en: 'Livestream fixed (booking, studio, host)', zh: '直播固定成本（坑位/场地/人工）' }), value: -o.liveFixedM, kind: 'minus' },
    { label: tx({ vi: 'Đóng gói, vận hành, ship hoàn hai chiều', en: 'Packing, ops & two-way return shipping', zh: '打包、履约及双向退货运费' }), value: -(o.opsM + o.returnCostM), kind: 'minus' },
    { label: leftoverNote, value: -o.inventoryCostM, kind: 'minus' },
    { label: tx({ vi: 'Lợi nhuận đợt sale', en: 'Net wave profit', zh: '本波净利润' }), value: o.profitM, kind: 'total' },
  ];
  const maxAbs = Math.max(1, ...waterfall.map((r) => Math.abs(r.value)));

  const perOrder = o.delivered > 0 ? 1e6 / o.delivered : 0;
  const unitSegments = [
    { key: 'cogs', label: tx({ vi: 'Giá vốn', en: 'COGS', zh: '商品成本' }), value: o.cogsM * perOrder, color: '#94a3b8' },
    { key: 'fee', label: tx({ vi: 'Phí sàn', en: 'Platform fees', zh: '平台费' }), value: o.platformFeeM * perOrder, color: '#ec4899' },
    { key: 'comm', label: tx({ vi: 'Hoa hồng KOC/host', en: 'KOC/host comm.', zh: '达人/主播佣金' }), value: o.commissionM * perOrder, color: '#f59e0b' },
    { key: 'ops', label: tx({ vi: 'Vận hành, ship hoàn', en: 'Ops & returns', zh: '履约与退货' }), value: (o.opsM + o.returnCostM) * perOrder, color: '#a855f7' },
    { key: 'fixed', label: tx({ vi: 'QC, live, tồn kho', en: 'Ads, live, stock', zh: '广告/直播/库存' }), value: (o.adsM + o.liveFixedM + o.inventoryCostM) * perOrder, color: '#2563eb' },
    { key: 'profit', label: tx({ vi: 'Lợi nhuận', en: 'Profit', zh: '利润' }), value: Math.max(0, o.profitM * perOrder), color: '#059669' },
  ];

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-3">
        <Kpi label={tx({ vi: 'GMV sàn báo cáo', en: 'Reported GMV', zh: '平台表观 GMV' })} value={fmtM(o.gmvM)} sub={tx({ vi: `${fmtNum(o.orders)} đơn đặt`, en: `${fmtNum(o.orders)} orders placed`, zh: `${fmtNum(o.orders)} 笔下单` })} />
        <Kpi label={tx({ vi: 'Doanh thu thuần', en: 'Net revenue', zh: '净营收' })} value={fmtM(o.netRevenueM)} sub={tx({ vi: `${fmtNum(o.delivered)} đơn giao thành công`, en: `${fmtNum(o.delivered)} delivered`, zh: `${fmtNum(o.delivered)} 笔签收` })} tone="text-brand-600" />
        <Kpi
          label={tx({ vi: 'Lợi nhuận đợt (sau mọi chi phí)', en: 'Wave profit (all-in)', zh: '本波净利润（全成本后）' })}
          value={fmtM(o.profitM, 1)}
          sub={tx({ vi: `Biên ròng ${fmtPct(o.netMarginPct, 1)} • ngày thường ${fmtM(normalProfitM)}`, en: `Net margin ${fmtPct(o.netMarginPct, 1)} • normal day ${fmtM(normalProfitM)}`, zh: `净利率 ${fmtPct(o.netMarginPct, 1)} • 平日 ${fmtM(normalProfitM)}` })}
          tone={o.profitM >= 0 ? 'text-emerald-600' : 'text-rose-600'}
        />
        <Kpi
          label={tx({ vi: 'ROAS sàn báo cáo / POAS', en: 'Reported ROAS / POAS', zh: '表观 ROAS / POAS' })}
          value={`${o.reportedRoas > 0 ? fmtX(o.reportedRoas) : '–'} / ${o.poas > 0 ? fmtX(o.poas) : '–'}`}
          sub={tx({ vi: 'POAS = (lợi nhuận + chi marketing) / chi marketing', en: 'POAS = (profit + mkt spend) / mkt spend', zh: 'POAS = (利润 + 营销费) / 营销费' })}
          tone="text-amber-600"
        />
      </div>

      {trap && (
        <div className="bg-rose-50 border border-rose-200 rounded-2xl p-4 flex items-start gap-3 text-xs text-rose-800">
          <AlertTriangle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
          <div>
            <div className="font-extrabold">{tx({ vi: 'Bẫy GMV ảo: doanh số cao hơn ngày thường nhưng lợi nhuận thấp hơn', en: 'Vanity GMV trap: higher sales than normal days, lower profit', zh: '虚高 GMV 陷阱：流水高于平日但利润更低' })}</div>
            <p>
              {tx({
                vi: `GMV đạt ${fmtM(o.gmvM)} (ngày thường ${fmtM(normalGmvM)}) nhưng lợi nhuận chỉ ${fmtM(o.profitM, 1)} so với ${fmtM(normalProfitM, 1)}. Xem cột nào trong waterfall đang ăn mất biên: giảm giá, phí sàn, hoa hồng, hay tồn kho.`,
                en: `GMV hit ${fmtM(o.gmvM)} (vs. ${fmtM(normalGmvM)} normal) yet profit is only ${fmtM(o.profitM, 1)} vs. ${fmtM(normalProfitM, 1)}. Inspect the waterfall to see what eroded margin.`,
                zh: `GMV 达 ${fmtM(o.gmvM)}（平日 ${fmtM(normalGmvM)}），但利润仅 ${fmtM(o.profitM, 1)}（平日 ${fmtM(normalProfitM, 1)}）。请检查下方瀑布图哪项吞噬了毛利。`,
              })}
            </p>
          </div>
        </div>
      )}

      <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-3">
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900 flex items-center gap-2">
          <Receipt className="w-4 h-4 text-brand-600" />
          {tx({ vi: 'Waterfall P&L: từ GMV đến lợi nhuận thật', en: 'Waterfall P&L: from GMV to net profit', zh: '损益瀑布图：从 GMV 到真实利润' })}
        </h3>
        <div className="space-y-2 text-xs">
          {waterfall.map((r) => (
            <div key={r.label} className="grid grid-cols-[minmax(0,1fr)_84px] sm:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)_84px] items-center gap-3">
              <span className={`sm:truncate leading-snug ${r.kind === 'minus' ? 'text-ink-600' : 'font-extrabold text-ink-900'}`} title={r.label}>
                {r.label}
              </span>
              <div className="hidden sm:block h-2.5 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full ${r.kind === 'minus' ? 'bg-rose-400' : r.value >= 0 ? (r.kind === 'total' && r === waterfall[waterfall.length - 1] ? 'bg-emerald-500' : 'bg-brand-500') : 'bg-rose-600'}`}
                  style={{ width: `${Math.max(1.5, (Math.abs(r.value) / maxAbs) * 100)}%` }}
                />
              </div>
              <span
                className={`text-right tabular-nums font-bold ${r.kind === 'minus' ? 'text-rose-600' : r.value >= 0 ? 'text-ink-900' : 'text-rose-600'}`}
              >
                {(r.kind === 'minus' && r.value !== 0) || (r.kind !== 'minus' && r.value < 0) ? '−' : ''}
                {fmtM(Math.abs(r.value), 1)}
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-3">
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900">{tx({ vi: 'Kinh tế một đơn giao thành công', en: 'Unit economics per delivered order', zh: '单笔签收订单经济模型' })}</h3>
        <p className="text-[11px] text-ink-500">
          {tx({
            vi: `Giá bán ${fmtVnd(o.pricePerUnit)}/sản phẩm (giảm tổng ${fmtPct(o.totalDiscountPct, 1)}), ${o.unitsPerOrder.toFixed(2)} sản phẩm/đơn, doanh thu ${fmtVnd(o.delivered > 0 ? (o.netRevenueM * 1e6) / o.delivered : 0)}/đơn. Biên đóng góp trước chi phí cố định: `,
            en: `Unit price ${fmtVnd(o.pricePerUnit)} (${fmtPct(o.totalDiscountPct, 1)} off), ${o.unitsPerOrder.toFixed(2)} units/order, revenue ${fmtVnd(o.delivered > 0 ? (o.netRevenueM * 1e6) / o.delivered : 0)}/order. Contribution before fixed costs: `,
            zh: `单价 ${fmtVnd(o.pricePerUnit)}（总折扣 ${fmtPct(o.totalDiscountPct, 1)}），连带 ${o.unitsPerOrder.toFixed(2)} 件/单，净额 ${fmtVnd(o.delivered > 0 ? (o.netRevenueM * 1e6) / o.delivered : 0)}/单。固定成本前边际贡献：`,
          })}
          <b className={o.contributionPerOrder >= 0 ? 'text-emerald-700' : 'text-rose-600'}>{fmtVnd(o.contributionPerOrder)}/{tx({ vi: 'đơn', en: 'order', zh: '单' })}</b>.{' '}
          {tx({
            vi: `Mức giảm giá hòa vốn cho một đơn thường của ${cat.productVi}: `,
            en: `Breakeven discount for ${ECOM_CATEGORY_TEXT[cat.id] ? tx(ECOM_CATEGORY_TEXT[cat.id].product) : cat.productVi}: `,
            zh: `${ECOM_CATEGORY_TEXT[cat.id] ? tx(ECOM_CATEGORY_TEXT[cat.id].product) : cat.productVi} 常态单笔盈亏平衡折扣：`,
          })}
          <b>{fmtPct(o.breakEvenDiscountPct, 1)}</b>.
        </p>
        <StackedBar segments={unitSegments} format={fmtVnd} />
      </section>

      <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900 flex items-center gap-2">
            <Split className="w-4 h-4 text-brand-600" />
            {tx({ vi: 'Đơn hàng đến từ đâu', en: 'Orders by source', zh: '订单来源拆解' })}
          </h3>
          <div className="grid grid-cols-2 gap-1 text-[11px] font-bold" role="group" aria-label={tx({ vi: 'Chế độ xem', en: 'View mode', zh: '视图模式' })}>
            {(['platform', 'incremental'] as const).map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => onViewChange(v)}
                className={`px-2.5 py-1.5 rounded-lg border ${view === v ? 'bg-ink-900 text-white border-ink-900' : 'border-slate-200 text-ink-700'}`}
              >
                {v === 'platform' ? tx({ vi: 'Dashboard sàn báo cáo', en: 'Platform dashboard', zh: '平台后台报表' }) : tx({ vi: 'Tăng thêm thật', en: 'True incremental', zh: '真实增量' })}
              </button>
            ))}
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left [&_td]:whitespace-nowrap [&_th]:whitespace-nowrap min-w-[640px]">
            <thead>
              <tr className="border-b border-slate-200 text-ink-500">
                <th className="py-2 pr-2">{tx({ vi: 'Nguồn', en: 'Source', zh: '来源' })}</th>
                <th className="py-2 px-2 text-right">{tx({ vi: 'Lượt xem', en: 'Sessions', zh: '访客/观看' })}</th>
                <th className="py-2 px-2 text-right">CVR</th>
                <th className="py-2 px-2 text-right">{tx({ vi: 'Đơn', en: 'Orders', zh: '订单' })}</th>
                <th className="py-2 px-2 text-right">{tx({ vi: 'Hoàn hủy', en: 'Returns', zh: '退货率' })}</th>
                <th className="py-2 px-2 text-right">GMV</th>
                {view === 'platform' ? (
                  <th className="py-2 pl-2 text-right">{tx({ vi: 'ROAS báo cáo', en: 'Reported ROAS', zh: '表观 ROAS' })}</th>
                ) : (
                  <>
                    <th className="py-2 px-2 text-right">{tx({ vi: '% tăng thêm', en: 'Incr. %', zh: '增量 %' })}</th>
                    <th className="py-2 pl-2 text-right">{tx({ vi: 'Lãi tăng thêm', en: 'Incr. profit', zh: '增量利润' })}</th>
                  </>
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {o.rows.map((r) => (
                <tr key={r.id} className={r.sessions < 1 ? 'opacity-40' : ''}>
                  <td className="py-2 pr-2 font-bold">
                    <span className="inline-block w-2 h-2 rounded-full mr-1.5" style={{ background: SOURCE_LABEL[r.id].color }} />
                    {tx(ECOM_SOURCE_TEXT[r.id])}
                  </td>
                  <td className="py-2 px-2 text-right tabular-nums">{fmtNum(r.sessions)}</td>
                  <td className="py-2 px-2 text-right tabular-nums">{fmtPct(r.cvr * 100, 1)}</td>
                  <td className="py-2 px-2 text-right tabular-nums">{fmtNum(r.orders)}</td>
                  <td className="py-2 px-2 text-right tabular-nums">{fmtPct(r.returnRate * 100, 1)}</td>
                  <td className="py-2 px-2 text-right tabular-nums">{fmtM(r.gmvM)}</td>
                  {view === 'platform' ? (
                    <td className="py-2 pl-2 text-right tabular-nums font-bold">{r.reportedRoas > 0 ? fmtX(r.reportedRoas) : '–'}</td>
                  ) : (
                    <>
                      <td className="py-2 px-2 text-right tabular-nums">{r.sessions >= 1 ? fmtPct(r.incremental * 100) : '–'}</td>
                      <td className={`py-2 pl-2 text-right tabular-nums font-bold ${r.incProfitM >= 0 ? 'text-emerald-700' : 'text-rose-600'}`}>
                        {r.id === 'organic' ? '–' : fmtM(r.incProfitM, 1)}
                      </td>
                    </>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-[11px] text-ink-500 leading-relaxed">
          {view === 'platform'
            ? tx({ vi: 'Dashboard sàn chia GMV cho chi phí (quảng cáo, hoa hồng, booking) và gán mọi đơn có chạm quảng cáo cho quảng cáo. ROAS cao chưa nói gì về lợi nhuận khi phí sàn, giá vốn và hoàn hủy chưa trừ.', en: 'Platform dashboards divide GMV by spend and credit every assisted order. High ROAS hides platform fees, COGS, and return losses.', zh: '平台后台直接用 GMV 除以费用并归因全部触达订单。扣除费率、成本与退货前，高 ROAS 并不能说明盈利。' })
            : tx({ vi: 'Một phần đơn từ quảng cáo, KOC và livestream là khách đằng nào cũng mua qua tìm kiếm tự nhiên. Lãi tăng thêm = biên đóng góp × % tăng thêm − chi phí cố định của nguồn đó.', en: 'Some paid, KOC, and live orders would have bought organically. Incremental profit = contribution × incrementality − fixed channel cost.', zh: '部分广告、达人与直播订单本会自然成交。增量利润 = 边际贡献 × 增量比例 − 渠道固定费用。' })}
        </p>
      </section>
    </div>
  );
};
