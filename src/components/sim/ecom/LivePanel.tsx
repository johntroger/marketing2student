import React, { useMemo } from 'react';
import { Radio, Users } from 'lucide-react';
import { LIVE_MODES, type LiveMode } from '../../../services/ecomLive/presets';
import { liveComparison, sweep, type Ctx, type Outcome } from '../../../services/ecomLive/engine';
import { XYChart } from '../budget/charts';
import { fmtM, fmtNum, fmtPct, fmtX } from '../budget/format';

export const LivePanel: React.FC<{
  ctx: Ctx;
  outcome: Outcome;
  onPickLive: (mode: LiveMode) => void;
}> = ({ ctx, outcome: o, onPickLive }) => {
  const modes = useMemo(() => liveComparison(ctx), [ctx]);
  const affCurve = useMemo(() => {
    const xs = Array.from({ length: 16 }, (_, i) => i * 2);
    const pts = sweep(ctx, 'affiliatePct', xs, true);
    const base = pts[0].profitM;
    return pts.map((p) => ({ x: p.x, profit: p.profitM, delta: p.profitM - base, inc: p.o.rows[2].incProfitM }));
  }, [ctx]);
  const live = o.rows[3];
  const aff = o.rows[2];
  const bestAff = affCurve.reduce((a, b) => (b.profit > a.profit ? b : a), affCurve[0]);

  return (
    <div className="space-y-5">
      <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-3">
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900 flex items-center gap-2">
          <Radio className="w-4 h-4 text-pink-600" />
          So sánh 4 phương án livestream (cùng giá, mỗi phương án nhập hàng tối ưu)
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left [&_td]:whitespace-nowrap [&_th]:whitespace-nowrap min-w-[680px]">
            <thead>
              <tr className="border-b border-slate-200 text-ink-500">
                <th className="py-2 pr-2">Phương án</th>
                <th className="py-2 px-2 text-right">Người xem</th>
                <th className="py-2 px-2 text-right">Đơn từ live</th>
                <th className="py-2 px-2 text-right">Hoàn hủy</th>
                <th className="py-2 px-2 text-right">GMV live</th>
                <th className="py-2 px-2 text-right">Chi phí (cố định + hoa hồng)</th>
                <th className="py-2 px-2 text-right">ROAS báo cáo</th>
                <th className="py-2 px-2 text-right">Lãi tăng thêm</th>
                <th className="py-2 pl-2 text-right">Lợi nhuận đợt</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {modes.map((m) => {
                const spec = LIVE_MODES[m.mode];
                const active = ctx.plan.liveMode === m.mode;
                const short = m.mode !== 'none' && o.totalDiscountPct + 1e-9 < spec.minDiscountPct;
                return (
                  <tr key={m.mode} className={active ? 'bg-brand-50/60' : ''}>
                    <td className="py-2 pr-2">
                      <button type="button" onClick={() => onPickLive(m.mode)} className="font-bold text-left hover:text-brand-700">
                        {spec.titleVi}
                        {active && <span className="ml-1.5 text-[10px] px-1.5 py-0.5 rounded bg-brand-600 text-white">đang chọn</span>}
                      </button>
                      {short && <div className="text-[10px] text-rose-600">Giảm giá chưa đủ {spec.minDiscountPct}%: host không đẩy mạnh, chuyển đổi −50%</div>}
                    </td>
                    <td className="py-2 px-2 text-right tabular-nums">{fmtNum(m.row.sessions)}</td>
                    <td className="py-2 px-2 text-right tabular-nums">{fmtNum(m.row.orders)}</td>
                    <td className="py-2 px-2 text-right tabular-nums">{m.row.orders > 0 ? fmtPct(m.row.returnRate * 100, 1) : '–'}</td>
                    <td className="py-2 px-2 text-right tabular-nums">{fmtM(m.row.gmvM)}</td>
                    <td className="py-2 px-2 text-right tabular-nums">{fmtM(m.row.fixedM + m.row.commissionM, 1)}</td>
                    <td className="py-2 px-2 text-right tabular-nums">{m.row.reportedRoas > 0 ? fmtX(m.row.reportedRoas) : '–'}</td>
                    <td className={`py-2 px-2 text-right tabular-nums font-bold ${m.row.incProfitM >= 0 ? 'text-emerald-700' : 'text-rose-600'}`}>
                      {m.mode === 'none' ? '–' : fmtM(m.row.incProfitM, 1)}
                    </td>
                    <td className={`py-2 pl-2 text-right tabular-nums font-bold ${m.o.profitM >= 0 ? 'text-ink-900' : 'text-rose-600'}`}>{fmtM(m.o.profitM, 1)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {ctx.plan.liveMode !== 'none' && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
            {[
              { label: 'Người xem phiên live', value: fmtNum(live.sessions) },
              { label: 'Tỷ lệ chốt đơn', value: fmtPct(live.cvr * 100, 1) },
              { label: 'Đơn giao thành công', value: fmtNum(live.delivered) },
              { label: 'Người theo dõi mới của shop', value: fmtNum(o.newFollowers) },
            ].map((k) => (
              <div key={k.label} className="rounded-xl border border-slate-200 p-3">
                <div className="text-ink-500">{k.label}</div>
                <div className="text-lg font-black tabular-nums">{k.value}</div>
              </div>
            ))}
          </div>
        )}
        <p className="text-[11px] text-ink-500 leading-relaxed">
          Phiên KOL lớn kéo GMV và ROAS báo cáo đẹp, nhưng khách săn deal hoàn hủy nhiều, host đòi giá độc quyền và một phần khán giả là khách đằng nào cũng
          mua. Live in-house reach nhỏ nhưng rẻ và tích lũy người theo dõi cho các đợt sau (trong chiến dịch).
        </p>
      </section>

      <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-3">
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900 flex items-center gap-2">
          <Users className="w-4 h-4 text-amber-500" />
          Hoa hồng affiliate KOC: trả bao nhiêu?
        </h3>
        <XYChart
          title="Affiliate KOC theo % hoa hồng (số hàng nhập tối ưu lại cho từng mức)"
          subtitle="Hoa hồng càng cao, càng nhiều KOC nhận quảng bá (đường cong chữ S), nhưng bạn trả % đó trên mọi đơn họ mang về, kể cả khách cũ."
          series={[
            { name: 'Lợi nhuận đợt tăng thêm so với không chạy affiliate', color: '#059669', points: affCurve.map((p) => ({ x: p.x, y: p.delta })) },
            { name: 'Lãi tăng thêm của affiliate', color: '#f59e0b', dashed: true, points: affCurve.map((p) => ({ x: p.x, y: p.inc })) },
          ]}
          markers={[
            { x: bestAff.x, y: bestAff.delta, color: '#059669', label: `Tốt nhất: ${bestAff.x}%`, hollow: true },
          ]}
          vLines={[{ x: ctx.plan.affiliatePct, color: '#2563eb', label: `Bạn: ${ctx.plan.affiliatePct}%` }]}
          xLabel="% hoa hồng"
          yLabel="Triệu đ"
          zeroLine
        />
        <div className="text-[11px] text-ink-600">
          Hiện tại: {fmtNum(aff.sessions)} lượt xem từ video KOC, {fmtNum(aff.orders)} đơn, hoa hồng {fmtM(aff.commissionM, 1)}, {fmtPct(aff.incremental * 100)} đơn
          là tăng thêm thật.
        </div>
      </section>
    </div>
  );
};
