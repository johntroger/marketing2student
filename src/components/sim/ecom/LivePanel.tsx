import React, { useMemo } from 'react';
import { Radio, Users } from 'lucide-react';
import { LIVE_MODES, type LiveMode } from '../../../services/ecomLive/presets';
import { liveComparison, sweep, type Ctx, type Outcome } from '../../../services/ecomLive/engine';
import { useTranslation } from '../../../i18n';
import { ECOM_LIVE_TEXT } from '../simText';
import { XYChart } from '../budget/charts';
import { fmtM, fmtNum, fmtPct, fmtX } from '../budget/format';

export const LivePanel: React.FC<{
  ctx: Ctx;
  outcome: Outcome;
  onPickLive: (mode: LiveMode) => void;
}> = ({ ctx, outcome: o, onPickLive }) => {
  const { tx } = useTranslation();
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
          {tx({ vi: 'So sánh 4 phương án livestream (cùng giá, mỗi phương án nhập hàng tối ưu)', en: 'Comparing 4 livestream modes (same price, optimal stock each)', zh: '4 种直播模式对比（同价下各自动优化备货）' })}
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left [&_td]:whitespace-nowrap [&_th]:whitespace-nowrap min-w-[680px]">
            <thead>
              <tr className="border-b border-slate-200 text-ink-500">
                <th className="py-2 pr-2">{tx({ vi: 'Phương án', en: 'Mode', zh: '方案' })}</th>
                <th className="py-2 px-2 text-right">{tx({ vi: 'Người xem', en: 'Viewers', zh: '观看数' })}</th>
                <th className="py-2 px-2 text-right">{tx({ vi: 'Đơn từ live', en: 'Orders', zh: '直播单量' })}</th>
                <th className="py-2 px-2 text-right">{tx({ vi: 'Hoàn hủy', en: 'Returns', zh: '退货率' })}</th>
                <th className="py-2 px-2 text-right">GMV</th>
                <th className="py-2 px-2 text-right">{tx({ vi: 'Chi phí (cố định + hoa hồng)', en: 'Cost (fixed + comm.)', zh: '成本（固定+佣金）' })}</th>
                <th className="py-2 px-2 text-right">{tx({ vi: 'ROAS báo cáo', en: 'Reported ROAS', zh: '表观 ROAS' })}</th>
                <th className="py-2 px-2 text-right">{tx({ vi: 'Lãi tăng thêm', en: 'Incr. profit', zh: '增量利润' })}</th>
                <th className="py-2 pl-2 text-right">{tx({ vi: 'Lợi nhuận đợt', en: 'Wave profit', zh: '波次利润' })}</th>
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
                        {tx(ECOM_LIVE_TEXT[m.mode].title)}
                        {active && <span className="ml-1.5 text-[10px] px-1.5 py-0.5 rounded bg-brand-600 text-white">{tx({ vi: 'đang chọn', en: 'active', zh: '当前' })}</span>}
                      </button>
                      {short && <div className="text-[10px] text-rose-600">{tx({ vi: `Giảm giá chưa đủ ${spec.minDiscountPct}%: host không đẩy mạnh, chuyển đổi −50%`, en: `Discount < ${spec.minDiscountPct}%: host deprioritizes, CVR −50%`, zh: `折扣低于 ${spec.minDiscountPct}%：主播不主推，转化 −50%` })}</div>}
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
              { label: tx({ vi: 'Người xem phiên live', en: 'Live viewers', zh: '观看人数' }), value: fmtNum(live.sessions) },
              { label: tx({ vi: 'Tỷ lệ chốt đơn', en: 'Conversion rate', zh: '直播转化率' }), value: fmtPct(live.cvr * 100, 1) },
              { label: tx({ vi: 'Đơn giao thành công', en: 'Delivered orders', zh: '签收单量' }), value: fmtNum(live.delivered) },
              { label: tx({ vi: 'Người theo dõi mới của shop', en: 'New followers gained', zh: '新增店铺粉丝' }), value: fmtNum(o.newFollowers) },
            ].map((k) => (
              <div key={k.label} className="rounded-xl border border-slate-200 p-3">
                <div className="text-ink-500">{k.label}</div>
                <div className="text-lg font-black tabular-nums">{k.value}</div>
              </div>
            ))}
          </div>
        )}
        <p className="text-[11px] text-ink-500 leading-relaxed">
          {tx({
            vi: 'Phiên KOL lớn kéo GMV và ROAS báo cáo đẹp, nhưng khách săn deal hoàn hủy nhiều, host đòi giá độc quyền và một phần khán giả là khách đằng nào cũng mua. Live in-house reach nhỏ nhưng rẻ và tích lũy người theo dõi cho các đợt sau (trong chiến dịch).',
            en: 'Mega KOL streams generate eye-catching GMV, yet deal-hunters return more, hosts require exclusive discounts, and part of the audience overlaps organic buyers. In-house live costs less and compounds shop followers.',
            zh: '头部 KOL 大场能拉出亮眼 GMV，但羊毛党退货高、坑位要求独家低价且含自然重叠客流。品牌自播成本低，并能持续沉淀店铺粉丝资产。',
          })}
        </p>
      </section>

      <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-3">
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900 flex items-center gap-2">
          <Users className="w-4 h-4 text-amber-500" />
          {tx({ vi: 'Hoa hồng affiliate KOC: trả bao nhiêu?', en: 'KOC affiliate commission: how much to pay?', zh: '达人联盟佣金该给多少？' })}
        </h3>
        <XYChart
          title={tx({ vi: 'Affiliate KOC theo % hoa hồng (số hàng nhập tối ưu lại cho từng mức)', en: 'KOC affiliate vs. commission % (re-optimized stock)', zh: '达人联盟收益随佣金率变化（自动重算备货）' })}
          subtitle={tx({ vi: 'Hoa hồng càng cao, càng nhiều KOC nhận quảng bá (đường cong chữ S), nhưng bạn trả % đó trên mọi đơn họ mang về, kể cả khách cũ.', en: 'Higher commissions recruit more KOCs (S-curve), but you pay that % on every order they touch including organic buyers.', zh: '佣金越高吸引更多达人带货（S 曲线），但需对所有归因订单（含自然老客）抽佣。' })}
          series={[
            { name: tx({ vi: 'Lợi nhuận đợt tăng thêm so với không chạy affiliate', en: 'Wave profit delta vs. 0%', zh: '对比 0% 佣金净增利润' }), color: '#059669', points: affCurve.map((p) => ({ x: p.x, y: p.delta })) },
            { name: tx({ vi: 'Lãi tăng thêm của affiliate', en: 'Affiliate incr. profit', zh: '联盟自身增量利润' }), color: '#f59e0b', dashed: true, points: affCurve.map((p) => ({ x: p.x, y: p.inc })) },
          ]}
          markers={[
            { x: bestAff.x, y: bestAff.delta, color: '#059669', label: tx({ vi: `Tốt nhất: ${bestAff.x}%`, en: `Best: ${bestAff.x}%`, zh: `最优：${bestAff.x}%` }), hollow: true },
          ]}
          vLines={[{ x: ctx.plan.affiliatePct, color: '#2563eb', label: tx({ vi: `Bạn: ${ctx.plan.affiliatePct}%`, en: `You: ${ctx.plan.affiliatePct}%`, zh: `你：${ctx.plan.affiliatePct}%` }) }]}
          xLabel={tx({ vi: '% hoa hồng', en: 'Commission %', zh: '佣金率 %' })}
          yLabel={tx({ vi: 'Triệu đ', en: 'M VND', zh: 'M VND' })}
          zeroLine
        />
        <div className="text-[11px] text-ink-600">
          {tx({
            vi: `Hiện tại: ${fmtNum(aff.sessions)} lượt xem từ video KOC, ${fmtNum(aff.orders)} đơn, hoa hồng ${fmtM(aff.commissionM, 1)}, ${fmtPct(aff.incremental * 100)} đơn là tăng thêm thật.`,
            en: `Current: ${fmtNum(aff.sessions)} KOC video views, ${fmtNum(aff.orders)} orders, commission ${fmtM(aff.commissionM, 1)}, ${fmtPct(aff.incremental * 100)} truly incremental.`,
            zh: `当前：达人视频流量 ${fmtNum(aff.sessions)}，订单 ${fmtNum(aff.orders)}，佣金 ${fmtM(aff.commissionM, 1)}，真实增量 ${fmtPct(aff.incremental * 100)}。`,
          })}
        </div>
      </section>
    </div>
  );
};
