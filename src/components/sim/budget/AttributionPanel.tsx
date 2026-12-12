import React from 'react';
import { AlertTriangle, GitCompareArrows } from 'lucide-react';
import { CHANNEL_MAP } from '../../../services/budgetMmm/presets';
import { channelLabel, type AttributionRow, type ScenarioContext } from '../../../services/budgetMmm/engine';
import { PairedBars } from './charts';
import { fmtM, fmtPct, fmtX } from './format';
import { Kpi } from './SandboxPanel';

export const AttributionPanel: React.FC<{
  ctx: ScenarioContext;
  rows: AttributionRow[];
  platformTotalM: number;
  trueIncrementalM: number;
  totalSpendM: number;
}> = ({ ctx, rows, platformTotalM, trueIncrementalM, totalSpendM }) => {
  const active = rows.filter((r) => ctx.industry.channels[r.id] !== null && r.spendM > 0);
  const overClaimPct = trueIncrementalM > 0 ? (platformTotalM / trueIncrementalM - 1) * 100 : 0;
  const biggestGap = [...active].sort(
    (a, b) => Math.abs(b.lastClickPct - b.shapleyPct) - Math.abs(a.lastClickPct - a.shapleyPct),
  )[0];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <Kpi
          label="Tổng doanh thu các nền tảng tự báo cáo"
          value={fmtM(platformTotalM)}
          hint={`ROAS "trên dashboard": ${fmtX(platformTotalM / Math.max(0.01, totalSpendM))}`}
          tone="bad"
        />
        <Kpi
          label="Doanh thu tăng thêm thật (MMM)"
          value={fmtM(trueIncrementalM)}
          hint={`ROAS tăng thêm: ${fmtX(trueIncrementalM / Math.max(0.01, totalSpendM))}`}
          tone="good"
        />
        <Kpi
          label="Mức “nhận vơ” khi cộng dồn báo cáo"
          value={`+${fmtPct(Math.max(0, overClaimPct))}`}
          hint="Mỗi nền tảng nhận công cho cả khách đằng nào cũng mua và khách mà kênh khác đã thuyết phục"
        />
      </div>

      <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-3">
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900 flex items-center gap-2">
          <GitCompareArrows className="w-4 h-4 text-brand-600" />
          So sánh 6 cách ghi nhận công lao cho kênh
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left [&_td]:whitespace-nowrap [&_th]:whitespace-nowrap min-w-[860px]">
            <thead>
              <tr className="border-b border-slate-200 text-ink-500 align-bottom">
                <th className="py-2 pr-2">Kênh</th>
                <th className="py-2 px-2 text-right">Chi</th>
                <th className="py-2 px-2 text-right" title="ROAS nền tảng tự báo cáo (có nhận vơ)">ROAS nền tảng</th>
                <th className="py-2 px-2 text-right" title="Doanh thu Shapley / chi phí">ROAS tăng thêm</th>
                <th className="py-2 px-2 text-right">Last-click</th>
                <th className="py-2 px-2 text-right">First-click</th>
                <th className="py-2 px-2 text-right">Linear</th>
                <th className="py-2 px-2 text-right">U-shaped</th>
                <th className="py-2 px-2 text-right">Shapley (MMM)</th>
                <th className="py-2 pl-2 text-right" title="Doanh thu mất đi nếu tắt riêng kênh này (thí nghiệm holdout)">Tắt kênh mất</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {rows
                .filter((r) => ctx.industry.channels[r.id] !== null)
                .map((r) => (
                  <tr key={r.id}>
                    <td className="py-2.5 pr-2 font-bold text-ink-900">
                      <span className="inline-block w-2 h-2 rounded-full mr-1.5" style={{ background: CHANNEL_MAP[r.id].color }} />
                      {channelLabel(ctx.industry, r.id)}
                    </td>
                    <td className="py-2.5 px-2 text-right tabular-nums">{fmtM(r.spendM, 1)}</td>
                    <td className="py-2.5 px-2 text-right tabular-nums text-rose-600 font-semibold">
                      {r.spendM > 0 ? fmtX(r.platformReportedM / r.spendM) : '–'}
                    </td>
                    <td className="py-2.5 px-2 text-right tabular-nums text-emerald-700 font-bold">
                      {r.spendM > 0 ? fmtX(r.shapleyM / r.spendM) : '–'}
                    </td>
                    <td className="py-2.5 px-2 text-right tabular-nums">{fmtPct(r.lastClickPct)}</td>
                    <td className="py-2.5 px-2 text-right tabular-nums">{fmtPct(r.firstClickPct)}</td>
                    <td className="py-2.5 px-2 text-right tabular-nums">{fmtPct(r.linearPct)}</td>
                    <td className="py-2.5 px-2 text-right tabular-nums">{fmtPct(r.uShapedPct)}</td>
                    <td className="py-2.5 px-2 text-right tabular-nums font-bold text-brand-700">{fmtPct(r.shapleyPct)}</td>
                    <td className="py-2.5 pl-2 text-right tabular-nums">{fmtM(r.holdoutM)}</td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </section>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-3">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900">Last-click và Shapley (% công lao)</h3>
          <PairedBars
            aLabel="Last-click (Google Analytics mặc định cũ)"
            bLabel="Shapley từ mô hình MMM"
            format={(v) => fmtPct(v)}
            rows={active.map((r) => ({
              key: r.id,
              label: CHANNEL_MAP[r.id].shortVi,
              a: r.lastClickPct,
              b: r.shapleyPct,
              color: CHANNEL_MAP[r.id].color,
            }))}
          />
        </section>
        <section className="bg-sky-50 border border-sky-200 rounded-2xl p-5 space-y-2 text-xs text-sky-950 leading-relaxed">
          <h3 className="font-extrabold uppercase tracking-wider flex items-center gap-2">
            <AlertTriangle className="w-4 h-4" />
            Đọc bảng này thế nào
          </h3>
          <p>
            <b>Mô hình theo luật</b> (last-click, first-click, linear, U-shaped) chia công theo vị trí điểm chạm trong hành
            trình. Chúng không biết khách có mua hay không nếu thiếu kênh đó, nên kênh "chốt đơn" như Search, Sàn, CRM được
            khen quá mức, kênh "tạo nhu cầu" như Paid Social, KOL bị đánh giá thấp.
          </p>
          <p>
            <b>Shapley</b> chia phần doanh thu tăng thêm theo đóng góp biên trung bình của kênh trong mọi tổ hợp kênh có thể,
            nên chia công bằng phần cộng hưởng (Paid Social kéo tìm kiếm thương hiệu, KOL kéo đơn trên sàn).
            <b> Tắt kênh mất</b> là con số mà một thí nghiệm holdout/geo-lift đo được; tổng các cột này lớn hơn tổng doanh thu
            tăng thêm vì phần cộng hưởng bị tính hai lần.
          </p>
          {biggestGap && (
            <p className="font-semibold">
              Trong phương án hiện tại, {channelLabel(ctx.industry, biggestGap.id)} lệch nhiều nhất: last-click ghi{' '}
              {fmtPct(biggestGap.lastClickPct)} nhưng đóng góp thật là {fmtPct(biggestGap.shapleyPct)}.
            </p>
          )}
          <p className="text-sky-800">
            Lưu ý: hành trình khách hàng ở đây được mô phỏng từ vai trò điển hình của từng kênh, không phải dữ liệu theo dõi
            thật.
          </p>
        </section>
      </div>
    </div>
  );
};
