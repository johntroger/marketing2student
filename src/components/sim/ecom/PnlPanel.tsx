import React from 'react';
import { AlertTriangle, Receipt, Split } from 'lucide-react';
import { PLATFORMS, SOURCE_LABEL, type CategorySpec } from '../../../services/ecomLive/presets';
import type { Outcome, Plan } from '../../../services/ecomLive/engine';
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
  const pf = PLATFORMS[plan.platform];
  const trap = o.gmvM > normalGmvM * 1.2 && o.profitM < normalProfitM;
  const waterfall: { label: string; value: number; kind: 'total' | 'minus' | 'subtotal' }[] = [
    { label: 'GMV theo giá niêm yết', value: o.listValueM, kind: 'total' },
    { label: `Giảm giá Flash Sale ${plan.flashPct}% + voucher shop ${plan.voucherPct}%`, value: -o.discountM, kind: 'minus' },
    { label: 'GMV sàn báo cáo (giá khách trả)', value: o.gmvM, kind: 'subtotal' },
    { label: `Đơn hoàn, hủy, giao thất bại (${fmtPct(o.returnRate * 100, 1)})`, value: -o.returnLossM, kind: 'minus' },
    { label: 'Doanh thu thuần', value: o.netRevenueM, kind: 'subtotal' },
    { label: 'Giá vốn hàng giao + hàng hoàn hỏng', value: -o.cogsM, kind: 'minus' },
    {
      label: `Phí sàn ${fmtPct(o.feeRatePct, 1)}${pf.perOrderVnd ? ` + ${fmtVnd(pf.perOrderVnd)}/đơn` : ''}`,
      value: -o.platformFeeM,
      kind: 'minus',
    },
    { label: 'Hoa hồng affiliate KOC và host livestream', value: -o.commissionM, kind: 'minus' },
    { label: 'Quảng cáo nội sàn', value: -o.adsM, kind: 'minus' },
    { label: 'Livestream (booking, phòng live, host)', value: -o.liveFixedM, kind: 'minus' },
    { label: 'Đóng gói, vận hành, ship hoàn hai chiều', value: -(o.opsM + o.returnCostM), kind: 'minus' },
    { label: leftoverNote, value: -o.inventoryCostM, kind: 'minus' },
    { label: 'Lợi nhuận đợt sale', value: o.profitM, kind: 'total' },
  ];
  const maxAbs = Math.max(1, ...waterfall.map((r) => Math.abs(r.value)));

  const perOrder = o.delivered > 0 ? 1e6 / o.delivered : 0;
  const unitSegments = [
    { key: 'cogs', label: 'Giá vốn', value: o.cogsM * perOrder, color: '#94a3b8' },
    { key: 'fee', label: 'Phí sàn', value: o.platformFeeM * perOrder, color: '#ec4899' },
    { key: 'comm', label: 'Hoa hồng KOC/host', value: o.commissionM * perOrder, color: '#f59e0b' },
    { key: 'ops', label: 'Vận hành, ship hoàn', value: (o.opsM + o.returnCostM) * perOrder, color: '#a855f7' },
    { key: 'fixed', label: 'QC, live, tồn kho', value: (o.adsM + o.liveFixedM + o.inventoryCostM) * perOrder, color: '#2563eb' },
    { key: 'profit', label: 'Lợi nhuận', value: Math.max(0, o.profitM * perOrder), color: '#059669' },
  ];

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-3">
        <Kpi label="GMV sàn báo cáo" value={fmtM(o.gmvM)} sub={`${fmtNum(o.orders)} đơn đặt`} />
        <Kpi label="Doanh thu thuần" value={fmtM(o.netRevenueM)} sub={`${fmtNum(o.delivered)} đơn giao thành công`} tone="text-brand-600" />
        <Kpi
          label="Lợi nhuận đợt (sau mọi chi phí)"
          value={fmtM(o.profitM, 1)}
          sub={`Biên ròng ${fmtPct(o.netMarginPct, 1)} • ngày thường ${fmtM(normalProfitM)}`}
          tone={o.profitM >= 0 ? 'text-emerald-600' : 'text-rose-600'}
        />
        <Kpi
          label="ROAS sàn báo cáo / POAS"
          value={`${o.reportedRoas > 0 ? fmtX(o.reportedRoas) : '–'} / ${o.poas > 0 ? fmtX(o.poas) : '–'}`}
          sub="POAS = (lợi nhuận + chi marketing) / chi marketing"
          tone="text-amber-600"
        />
      </div>

      {trap && (
        <div className="bg-rose-50 border border-rose-200 rounded-2xl p-4 flex items-start gap-3 text-xs text-rose-800">
          <AlertTriangle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
          <div>
            <div className="font-extrabold">Bẫy GMV ảo: doanh số cao hơn ngày thường nhưng lợi nhuận thấp hơn</div>
            <p>
              GMV đạt {fmtM(o.gmvM)} (ngày thường {fmtM(normalGmvM)}) nhưng lợi nhuận chỉ {fmtM(o.profitM, 1)} so với {fmtM(normalProfitM, 1)}.
              Xem cột nào trong waterfall đang ăn mất biên: giảm giá, phí sàn, hoa hồng, hay tồn kho.
            </p>
          </div>
        </div>
      )}

      <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-3">
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900 flex items-center gap-2">
          <Receipt className="w-4 h-4 text-brand-600" />
          Waterfall P&L: từ GMV đến lợi nhuận thật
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
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900">Kinh tế một đơn giao thành công</h3>
        <p className="text-[11px] text-ink-500">
          Giá bán {fmtVnd(o.pricePerUnit)}/sản phẩm (giảm tổng {fmtPct(o.totalDiscountPct, 1)}), {o.unitsPerOrder.toFixed(2)} sản phẩm/đơn, doanh thu{' '}
          {fmtVnd(o.delivered > 0 ? (o.netRevenueM * 1e6) / o.delivered : 0)}/đơn. Biên đóng góp trước chi phí cố định:{' '}
          <b className={o.contributionPerOrder >= 0 ? 'text-emerald-700' : 'text-rose-600'}>{fmtVnd(o.contributionPerOrder)}/đơn</b>. Mức giảm giá hòa
          vốn cho một đơn thường của {cat.productVi}: <b>{fmtPct(o.breakEvenDiscountPct, 1)}</b>.
        </p>
        <StackedBar segments={unitSegments} format={fmtVnd} />
      </section>

      <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900 flex items-center gap-2">
            <Split className="w-4 h-4 text-brand-600" />
            Đơn hàng đến từ đâu
          </h3>
          <div className="grid grid-cols-2 gap-1 text-[11px] font-bold" role="group" aria-label="Chế độ xem">
            {(['platform', 'incremental'] as const).map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => onViewChange(v)}
                className={`px-2.5 py-1.5 rounded-lg border ${view === v ? 'bg-ink-900 text-white border-ink-900' : 'border-slate-200 text-ink-700'}`}
              >
                {v === 'platform' ? 'Dashboard sàn báo cáo' : 'Tăng thêm thật'}
              </button>
            ))}
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left [&_td]:whitespace-nowrap [&_th]:whitespace-nowrap min-w-[640px]">
            <thead>
              <tr className="border-b border-slate-200 text-ink-500">
                <th className="py-2 pr-2">Nguồn</th>
                <th className="py-2 px-2 text-right">Lượt xem</th>
                <th className="py-2 px-2 text-right">Tỷ lệ chuyển đổi</th>
                <th className="py-2 px-2 text-right">Đơn</th>
                <th className="py-2 px-2 text-right">Hoàn hủy</th>
                <th className="py-2 px-2 text-right">GMV</th>
                {view === 'platform' ? (
                  <th className="py-2 pl-2 text-right">ROAS báo cáo</th>
                ) : (
                  <>
                    <th className="py-2 px-2 text-right">% tăng thêm</th>
                    <th className="py-2 pl-2 text-right">Lãi tăng thêm</th>
                  </>
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {o.rows.map((r) => (
                <tr key={r.id} className={r.sessions < 1 ? 'opacity-40' : ''}>
                  <td className="py-2 pr-2 font-bold">
                    <span className="inline-block w-2 h-2 rounded-full mr-1.5" style={{ background: SOURCE_LABEL[r.id].color }} />
                    {SOURCE_LABEL[r.id].vi}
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
            ? 'Dashboard sàn chia GMV cho chi phí (quảng cáo, hoa hồng, booking) và gán mọi đơn có chạm quảng cáo cho quảng cáo. ROAS cao chưa nói gì về lợi nhuận khi phí sàn, giá vốn và hoàn hủy chưa trừ.'
            : 'Một phần đơn từ quảng cáo, KOC và livestream là khách đằng nào cũng mua qua tìm kiếm tự nhiên. Lãi tăng thêm = biên đóng góp × % tăng thêm − chi phí cố định của nguồn đó.'}
        </p>
      </section>
    </div>
  );
};
