import React, { useMemo } from 'react';
import { Lightbulb, LineChart, Table2 } from 'lucide-react';
import { CHANNEL_MAP, CHANNEL_IDS, type ChannelId } from '../../../services/budgetMmm/presets';
import {
  channelLabel,
  effectiveParams,
  evaluateMonth,
  coldStartAdstock,
  hill,
  mediaPressure,
  priceEffects,
  type ChannelStatus,
  type ChannelVector,
  type FrontierPoint,
  type MarginalRow,
  type Outcome,
  type ScenarioContext,
  type UnitEconomics,
} from '../../../services/budgetMmm/engine';
import { StackedBar, XYChart } from './charts';
import { fmtM, fmtPct, fmtVnd, fmtX } from './format';

export const STATUS_LABEL: Record<ChannelStatus, { text: string; cls: string }> = {
  off: { text: 'Không chi', cls: 'bg-slate-100 text-ink-500' },
  below_threshold: { text: 'Dưới ngưỡng kích hoạt', cls: 'bg-amber-50 text-amber-700' },
  scale_up: { text: 'Còn dư địa: tăng', cls: 'bg-emerald-50 text-emerald-700' },
  near_optimal: { text: 'Gần tối ưu', cls: 'bg-sky-50 text-sky-700' },
  over_spent: { text: 'Vượt điểm tối ưu: giảm', cls: 'bg-rose-50 text-rose-700' },
};

export const Kpi: React.FC<{ label: string; value: string; hint?: string; tone?: 'good' | 'bad' | 'brand' | 'plain' }> = ({
  label,
  value,
  hint,
  tone = 'plain',
}) => (
  <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-soft">
    <div className="text-[11px] font-semibold text-ink-500">{label}</div>
    <div
      className={`text-lg sm:text-xl font-black mt-1 tabular-nums ${
        tone === 'good' ? 'text-emerald-600' : tone === 'bad' ? 'text-rose-600' : tone === 'brand' ? 'text-brand-600' : 'text-ink-900'
      }`}
    >
      {value}
    </div>
    {hint && <div className="text-[10.5px] text-ink-500 mt-0.5 leading-snug">{hint}</div>}
  </div>
);

export const SandboxPanel: React.FC<{
  ctx: ScenarioContext;
  spend: ChannelVector;
  outcome: Outcome;
  marginal: MarginalRow[];
  unit: UnitEconomics;
  frontier: FrontierPoint[] | null;
  optimum: FrontierPoint | null;
  optimalAtBudget: { spend: ChannelVector; contributionM: number } | null;
  bestVoucher: { voucherPct: number; contributionM: number };
  selectedChannel: ChannelId;
  onSelectChannel: (id: ChannelId) => void;
  budgetM: number;
}> = ({
  ctx,
  spend,
  outcome,
  marginal,
  unit,
  frontier,
  optimum,
  optimalAtBudget,
  bestVoucher,
  selectedChannel,
  onSelectChannel,
  budgetM,
}) => {
  const enabledIds = CHANNEL_IDS.filter((id) => ctx.industry.channels[id] !== null);
  const cold = useMemo(() => evaluateMonth(ctx, spend, coldStartAdstock(ctx, spend)), [ctx, spend]);

  const curve = useMemo(() => {
    const p = effectiveParams(ctx, selectedChannel);
    const price = priceEffects(ctx.industry, ctx.voucherPct, ctx.event.elasticityMult);
    const maxX = Math.max(spend[selectedChannel] * 1.8, p.K * (CHANNEL_MAP[selectedChannel].paidMedia ? ctx.event.cpm : 1) * 2.6, 5);
    const pts: { x: number; y: number }[] = [];
    for (let i = 0; i <= 50; i += 1) {
      const x = (maxX * i) / 50;
      pts.push({ x, y: hill(mediaPressure(ctx, selectedChannel, x), p.beta, p.K, p.S) * price.incRevMult });
    }
    // Revenue needed so that contribution = spend (average breakeven line)
    const unitMargin = 1 - price.cogs / price.p - p.feePct / 100;
    const breakeven = unitMargin > 0 ? [{ x: 0, y: 0 }, { x: maxX, y: maxX / unitMargin }] : [];
    const yMax = Math.max(...pts.map((q) => q.y));
    const clipped = breakeven.length
      ? breakeven[1].y > yMax * 1.3
        ? [{ x: 0, y: 0 }, { x: (yMax * 1.3) * unitMargin, y: yMax * 1.3 }]
        : breakeven
      : [];
    const cur = {
      x: spend[selectedChannel],
      y: hill(mediaPressure(ctx, selectedChannel, spend[selectedChannel]), p.beta, p.K, p.S) * price.incRevMult,
    };
    const opt = optimalAtBudget
      ? {
          x: optimalAtBudget.spend[selectedChannel],
          y:
            hill(mediaPressure(ctx, selectedChannel, optimalAtBudget.spend[selectedChannel]), p.beta, p.K, p.S) *
            price.incRevMult,
        }
      : null;
    return { pts, breakeven: clipped, cur, opt, unitMargin, p };
  }, [ctx, selectedChannel, spend, optimalAtBudget]);

  const insights = useMemo(() => {
    const out: string[] = [];
    const active = marginal.filter((m) => m.status !== 'off');
    const worst = [...active].filter((m) => spend[m.id] > 0).sort((a, b) => a.mPoas - b.mPoas)[0];
    const best = [...active].sort((a, b) => b.mPoas - a.mPoas)[0];
    if (worst && best && worst.id !== best.id && best.mPoas - worst.mPoas > 0.3) {
      out.push(
        `Dời tiền từ ${channelLabel(ctx.industry, worst.id)} (mPOAS ${fmtX(worst.mPoas)}) sang ${channelLabel(ctx.industry, best.id)} (mPOAS ${fmtX(best.mPoas)}): mỗi 1 Tr chuyển đi mang thêm khoảng ${fmtM(best.mPoas - worst.mPoas, 1)} lợi nhuận.`,
      );
    }
    const losing = active.filter((m) => spend[m.id] > 0 && m.mPoas < 1);
    if (losing.length) {
      out.push(
        `${losing.map((m) => channelLabel(ctx.industry, m.id)).join(', ')} có mPOAS < 1: đồng tiền cuối cùng chi vào đây đang làm giảm lợi nhuận dù ROAS trung bình vẫn "đẹp".`,
      );
    }
    const threshold = marginal.filter((m) => m.status === 'below_threshold');
    if (threshold.length) {
      out.push(
        `${threshold.map((m) => channelLabel(ctx.industry, m.id)).join(', ')} đang nằm ở đoạn đầu đường cong chữ S: chi ít thì phí, hoặc tăng hẳn để vượt ngưỡng, hoặc cắt hẳn.`,
      );
    }
    if (optimum) {
      const gap = optimum.budgetM - budgetM;
      if (Math.abs(gap) > budgetM * 0.12) {
        out.push(
          gap > 0
            ? `Ngân sách tối ưu (lợi nhuận cao nhất) khoảng ${fmtM(optimum.budgetM)}/tháng, cao hơn mức hiện tại ${fmtM(gap)}: thị trường còn dư địa.`
            : `Ngân sách tối ưu khoảng ${fmtM(optimum.budgetM)}/tháng, thấp hơn mức hiện tại ${fmtM(-gap)}: phần vượt đang mua doanh thu bằng lợi nhuận.`,
        );
      }
    }
    if (optimalAtBudget && optimalAtBudget.contributionM - outcome.contributionM > Math.max(2, outcome.contributionM * 0.02)) {
      out.push(
        `Cùng ngân sách ${fmtM(budgetM)}, phân bổ tối ưu cho lợi nhuận cao hơn ${fmtM(optimalAtBudget.contributionM - outcome.contributionM)}/tháng.`,
      );
    }
    if (Math.abs(bestVoucher.voucherPct - ctx.voucherPct) >= 3) {
      out.push(
        `Với phân bổ này, mức voucher cho lợi nhuận cao nhất là ${bestVoucher.voucherPct}% (đang đặt ${ctx.voucherPct}%). Voucher toàn hệ thống trợ giá cả khách đằng nào cũng mua.`,
      );
    }
    const basePct = (outcome.baseRevenueM / outcome.totalRevenueM) * 100;
    out.push(
      `${fmtPct(basePct)} doanh thu là doanh thu nền (vẫn có nếu dừng quảng cáo). ROAS tổng ${fmtX(outcome.totalRevenueM / Math.max(1, outcome.totalSpendM))} cộng cả phần này nên luôn đẹp hơn ROAS tăng thêm ${fmtX(outcome.incrementalRevenueM / Math.max(1, outcome.totalSpendM))}.`,
    );
    return out;
  }, [marginal, spend, ctx, optimum, budgetM, optimalAtBudget, outcome, bestVoucher]);

  const totalSpend = outcome.totalSpendM;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3">
        <Kpi label="Tổng doanh thu" value={fmtM(outcome.totalRevenueM)} hint={`Nền ${fmtM(outcome.baseRevenueM)} + tăng thêm ${fmtM(outcome.incrementalRevenueM)}`} tone="brand" />
        <Kpi
          label="Lợi nhuận góp / tháng"
          value={fmtM(outcome.contributionM)}
          hint="Doanh thu − giá vốn − phí sàn − chi marketing"
          tone={outcome.contributionM >= 0 ? 'good' : 'bad'}
        />
        <Kpi
          label="Lợi nhuận nhờ marketing"
          value={fmtM(outcome.incrementalProfitM)}
          hint="So với dừng toàn bộ quảng cáo"
          tone={outcome.incrementalProfitM >= 0 ? 'good' : 'bad'}
        />
        <Kpi
          label="ROAS tổng / ROAS tăng thêm"
          value={`${fmtX(outcome.totalRevenueM / Math.max(0.01, totalSpend))} / ${fmtX(outcome.incrementalRevenueM / Math.max(0.01, totalSpend))}`}
          hint="Chỉ số thứ hai mới là hiệu quả thật"
        />
        <Kpi label="CAC (khách mới)" value={fmtVnd(unit.cacVnd)} hint={`${Math.round(unit.newCustomers).toLocaleString('vi-VN')} ${ctx.industry.unitVi} tăng thêm`} />
        <Kpi
          label="LTV 12 tháng / CAC"
          value={fmtX(unit.ltvCac)}
          hint={
            unit.paybackMonths === null
              ? 'Chưa hoàn vốn CAC trong 12 tháng'
              : unit.paybackMonths === 0
                ? 'Đơn đầu tiên đã hoàn vốn CAC'
                : `Hoàn vốn CAC sau ${unit.paybackMonths.toFixed(1)} tháng`
          }
          tone={unit.ltvCac >= 3 ? 'good' : unit.ltvCac < 1.5 ? 'bad' : 'plain'}
        />
      </div>

      <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-3">
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900">
          Phân rã doanh thu: nền và tăng thêm theo kênh
        </h3>
        <StackedBar
          format={(v) => fmtM(v)}
          segments={[
            { key: 'base', label: 'Doanh thu nền', value: outcome.baseRevenueM, color: '#cbd5e1' },
            ...enabledIds.map((id) => ({
              key: id,
              label: channelLabel(ctx.industry, id),
              value: outcome.channels[id].landingM,
              color: CHANNEL_MAP[id].color,
            })),
          ]}
        />
      </section>

      <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-3">
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900 flex items-center gap-2">
          <Table2 className="w-4 h-4 text-brand-600" />
          Hiệu quả trung bình và hiệu quả biên từng kênh
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left [&_td]:whitespace-nowrap [&_th]:whitespace-nowrap min-w-[760px]">
            <thead>
              <tr className="border-b border-slate-200 text-ink-500">
                <th className="py-2 pr-2">Kênh</th>
                <th className="py-2 px-2 text-right">Chi/tháng</th>
                <th className="py-2 px-2 text-right">Bão hòa</th>
                <th className="py-2 px-2 text-right" title="Doanh thu tăng thêm qua kênh / chi phí">ROAS TB</th>
                <th className="py-2 px-2 text-right" title="Doanh thu thêm khi chi thêm 1đ">mROAS</th>
                <th className="py-2 px-2 text-right" title="Lợi nhuận góp (trước chi phí QC) thêm khi chi thêm 1đ. Hòa vốn = 1">mPOAS</th>
                <th className="py-2 px-2 text-right" title="ROAS tháng đầu khi khởi động từ 0 (adstock chưa tích lũy)">ROAS tháng đầu</th>
                <th className="py-2 pl-2">Gợi ý</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {marginal
                .filter((m) => ctx.industry.channels[m.id] !== null)
                .map((m) => {
                  const ch = outcome.channels[m.id];
                  const coldRoas = spend[m.id] > 0 ? cold.channels[m.id].landingM / spend[m.id] : 0;
                  return (
                    <tr
                      key={m.id}
                      className={`cursor-pointer hover:bg-slate-50 ${selectedChannel === m.id ? 'bg-brand-50/60' : ''}`}
                      onClick={() => onSelectChannel(m.id)}
                    >
                      <td className="py-2.5 pr-2 font-bold text-ink-900">
                        <span className="inline-block w-2 h-2 rounded-full mr-1.5" style={{ background: CHANNEL_MAP[m.id].color }} />
                        {channelLabel(ctx.industry, m.id)}
                      </td>
                      <td className="py-2.5 px-2 text-right tabular-nums">{fmtM(spend[m.id], 1)}</td>
                      <td className="py-2.5 px-2 text-right tabular-nums">{fmtPct(ch.saturation * 100)}</td>
                      <td className="py-2.5 px-2 text-right tabular-nums">{spend[m.id] > 0 ? fmtX(m.avgRoas) : '–'}</td>
                      <td className="py-2.5 px-2 text-right tabular-nums font-mono">{fmtX(m.mRoas)}</td>
                      <td
                        className={`py-2.5 px-2 text-right tabular-nums font-mono font-bold ${
                          m.mPoas >= 1 ? 'text-emerald-700' : 'text-rose-600'
                        }`}
                      >
                        {fmtX(m.mPoas)}
                      </td>
                      <td className="py-2.5 px-2 text-right tabular-nums text-ink-500">{spend[m.id] > 0 ? fmtX(coldRoas) : '–'}</td>
                      <td className="py-2.5 pl-2">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold whitespace-nowrap ${STATUS_LABEL[m.status].cls}`}>
                          {STATUS_LABEL[m.status].text}
                        </span>
                      </td>
                    </tr>
                  );
                })}
            </tbody>
          </table>
        </div>
        <p className="text-[11px] text-ink-500 leading-relaxed">
          Bấm vào một dòng để xem đường cong của kênh đó. <b>mPOAS</b> (lợi nhuận biên trên chi phí) là thước đo ra quyết
          định: lớn hơn 1 thì nên chi thêm, nhỏ hơn 1 thì đồng tiền cuối cùng đang lỗ. Phân bổ tối ưu khi mPOAS các kênh
          bằng nhau (nguyên lý cân bằng biên). Cột <b>ROAS tháng đầu</b> cho thấy kênh có adstock cao (SEO, CRM) trông
          kém nếu chỉ đo một tháng.
        </p>
      </section>

      <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900 flex items-center gap-2">
            <LineChart className="w-4 h-4 text-brand-600" />
            Đường cong đáp ứng và đường biên ngân sách
          </h3>
          <select
            value={selectedChannel}
            onChange={(e) => onSelectChannel(e.target.value as ChannelId)}
            className="px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold bg-slate-50"
            aria-label="Chọn kênh để xem đường cong"
          >
            {enabledIds.map((id) => (
              <option key={id} value={id}>
                {channelLabel(ctx.industry, id)}
              </option>
            ))}
          </select>
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
          <XYChart
            title={`Đường cong Hill: ${channelLabel(ctx.industry, selectedChannel)}`}
            subtitle={`Doanh thu tăng thêm theo chi phí (chưa tính cộng hưởng). Trên đường gạch đỏ = có lãi trung bình. K = ${fmtM(curve.p.K, 1)}, S = ${curve.p.S.toLocaleString('vi-VN')}`}
            xLabel="Chi/tháng (Tr)"
            yLabel="Doanh thu (Tr)"
            series={[
              { name: 'Doanh thu tăng thêm', color: CHANNEL_MAP[selectedChannel].color, points: curve.pts },
              ...(curve.breakeven.length
                ? [{ name: 'Đường hòa vốn (lợi nhuận góp = chi phí)', color: '#e11d48', points: curve.breakeven, dashed: true, width: 1.6 }]
                : []),
            ]}
            markers={[
              { x: curve.cur.x, y: curve.cur.y, color: '#1c244b', label: 'Mức chi hiện tại' },
              ...(curve.opt ? [{ x: curve.opt.x, y: curve.opt.y, color: '#059669', label: 'Mức chi tối ưu (cùng ngân sách)', hollow: true }] : []),
            ]}
          />
          {frontier && optimum ? (
            <XYChart
              title="Đường biên lợi nhuận theo tổng ngân sách"
              subtitle="Mỗi điểm là lợi nhuận góp cao nhất đạt được ở mức ngân sách đó (đã phân bổ tối ưu)."
              xLabel="Tổng ngân sách/tháng (Tr)"
              yLabel="Lợi nhuận góp (Tr)"
              zeroLine
              series={[{ name: 'Lợi nhuận tối đa', color: '#046bd2', points: frontier.map((f) => ({ x: f.budgetM, y: f.contributionM })) }]}
              markers={[
                { x: budgetM, y: outcome.contributionM, color: '#1c244b', label: 'Phương án của bạn' },
                { x: optimum.budgetM, y: optimum.contributionM, color: '#059669', label: `Tối ưu ≈ ${fmtM(optimum.budgetM)}`, hollow: true },
              ]}
            />
          ) : (
            <div className="rounded-xl border border-dashed border-slate-300 p-6 text-xs text-ink-500 flex items-center justify-center text-center">
              Đang tính đường biên ngân sách…
            </div>
          )}
        </div>
      </section>

      <section className="bg-amber-50 border border-amber-200 rounded-2xl p-5 space-y-2">
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-amber-900 flex items-center gap-2">
          <Lightbulb className="w-4 h-4" />
          Nhận định tự động
        </h3>
        <ul className="space-y-1.5 text-xs text-amber-900 leading-relaxed list-disc pl-4">
          {insights.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </section>
    </div>
  );
};
