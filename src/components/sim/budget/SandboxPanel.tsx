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
import { useTranslation } from '../../../i18n';
import { mmmChannelName, MMM_INDUSTRY_UNIT, simLocale } from '../simText';

export const STATUS_LABEL: Record<ChannelStatus, { text: string; cls: string }> = {
  off: { text: 'Không chi', cls: 'bg-slate-100 text-ink-500' },
  below_threshold: { text: 'Dưới ngưỡng kích hoạt', cls: 'bg-amber-50 text-amber-700' },
  scale_up: { text: 'Còn dư địa: tăng', cls: 'bg-emerald-50 text-emerald-700' },
  near_optimal: { text: 'Gần tối ưu', cls: 'bg-sky-50 text-sky-700' },
  over_spent: { text: 'Vượt điểm tối ưu: giảm', cls: 'bg-rose-50 text-rose-700' },
};

export const useMmmStatusText = () => {
  const { tx } = useTranslation();
  return (status: ChannelStatus): string => {
    switch (status) {
      case 'off':
        return tx({ vi: 'Không chi', en: 'Inactive', zh: '未投放' });
      case 'below_threshold':
        return tx({ vi: 'Dưới ngưỡng kích hoạt', en: 'Below threshold', zh: '低于激活阈值' });
      case 'scale_up':
        return tx({ vi: 'Còn dư địa: tăng', en: 'Headroom: scale up', zh: '尚有空间：加投' });
      case 'near_optimal':
        return tx({ vi: 'Gần tối ưu', en: 'Near optimal', zh: '接近最优' });
      case 'over_spent':
        return tx({ vi: 'Vượt điểm tối ưu: giảm', en: 'Over-spent: trim', zh: '超出最优点：减投' });
    }
  };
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
  const { tx } = useTranslation();
  const statusText = useMmmStatusText();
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
        tx({
          vi: `Dời tiền từ ${channelLabel(ctx.industry, worst.id)} (mPOAS ${fmtX(worst.mPoas)}) sang ${channelLabel(ctx.industry, best.id)} (mPOAS ${fmtX(best.mPoas)}): mỗi 1 Tr chuyển đi mang thêm khoảng ${fmtM(best.mPoas - worst.mPoas, 1)} lợi nhuận.`,
          en: `Shift spend from ${mmmChannelName(ctx.industry, worst.id)} (mPOAS ${fmtX(worst.mPoas)}) to ${mmmChannelName(ctx.industry, best.id)} (mPOAS ${fmtX(best.mPoas)}): every 1M VND moved adds roughly ${fmtM(best.mPoas - worst.mPoas, 1)} in profit.`,
          zh: `将预算从 ${mmmChannelName(ctx.industry, worst.id)}（mPOAS ${fmtX(worst.mPoas)}）转至 ${mmmChannelName(ctx.industry, best.id)}（mPOAS ${fmtX(best.mPoas)}）：每转移 1M VND 约增利 ${fmtM(best.mPoas - worst.mPoas, 1)}。`,
        }),
      );
    }
    const losing = active.filter((m) => spend[m.id] > 0 && m.mPoas < 1);
    if (losing.length) {
      const names = losing.map((m) => mmmChannelName(ctx.industry, m.id)).join(', ');
      out.push(
        tx({
          vi: `${names} có mPOAS < 1: đồng tiền cuối cùng chi vào đây đang làm giảm lợi nhuận dù ROAS trung bình vẫn "đẹp".`,
          en: `${names} ${losing.length > 1 ? 'have' : 'has'} mPOAS < 1: the last dollar spent there erodes profit even if average ROAS still looks healthy.`,
          zh: `${names} 的 mPOAS < 1：尽管平均 ROAS 看似不错，但最后投入的一笔钱正在侵蚀利润。`,
        }),
      );
    }
    const threshold = marginal.filter((m) => m.status === 'below_threshold');
    if (threshold.length) {
      const names = threshold.map((m) => mmmChannelName(ctx.industry, m.id)).join(', ');
      out.push(
        tx({
          vi: `${names} đang nằm ở đoạn đầu đường cong chữ S: chi ít thì phí, hoặc tăng hẳn để vượt ngưỡng, hoặc cắt hẳn.`,
          en: `${names} sit below the S-curve activation threshold: spending too little wastes budget — either scale past the threshold or cut it to zero.`,
          zh: `${names} 处于 S 曲线激活阈值以下：浅尝辄止最浪费预算，要么加大投入越过阈值，要么直接归零。`,
        }),
      );
    }
    if (optimum) {
      const gap = optimum.budgetM - budgetM;
      if (Math.abs(gap) > budgetM * 0.12) {
        out.push(
          gap > 0
            ? tx({
                vi: `Ngân sách tối ưu (lợi nhuận cao nhất) khoảng ${fmtM(optimum.budgetM)}/tháng, cao hơn mức hiện tại ${fmtM(gap)}: thị trường còn dư địa.`,
                en: `Profit-maximizing budget is roughly ${fmtM(optimum.budgetM)}/mo, which is ${fmtM(gap)} above current spend: there is still profitable headroom.`,
                zh: `利润最大化的最优预算约为 ${fmtM(optimum.budgetM)}/月，高于当前 ${fmtM(gap)}：市场仍有盈利空间。`,
              })
            : tx({
                vi: `Ngân sách tối ưu khoảng ${fmtM(optimum.budgetM)}/tháng, thấp hơn mức hiện tại ${fmtM(-gap)}: phần vượt đang mua doanh thu bằng lợi nhuận.`,
                en: `Profit-maximizing budget is roughly ${fmtM(optimum.budgetM)}/mo, which is ${fmtM(-gap)} below current spend: the excess is buying revenue at the expense of profit.`,
                zh: `最优预算约为 ${fmtM(optimum.budgetM)}/月，低于当前 ${fmtM(-gap)}：超出部分正在用利润换营收。`,
              }),
        );
      }
    }
    if (optimalAtBudget && optimalAtBudget.contributionM - outcome.contributionM > Math.max(2, outcome.contributionM * 0.02)) {
      const diff = fmtM(optimalAtBudget.contributionM - outcome.contributionM);
      out.push(
        tx({
          vi: `Cùng ngân sách ${fmtM(budgetM)}, phân bổ tối ưu cho lợi nhuận cao hơn ${diff}/tháng.`,
          en: `At the same ${fmtM(budgetM)} budget, the optimal mix yields ${diff}/mo more profit.`,
          zh: `在相同预算 ${fmtM(budgetM)} 下，最优配比每月可多赚 ${diff}。`,
        }),
      );
    }
    if (Math.abs(bestVoucher.voucherPct - ctx.voucherPct) >= 3) {
      out.push(
        tx({
          vi: `Với phân bổ này, mức voucher cho lợi nhuận cao nhất là ${bestVoucher.voucherPct}% (đang đặt ${ctx.voucherPct}%). Voucher toàn hệ thống trợ giá cả khách đằng nào cũng mua.`,
          en: `For this channel mix, the profit-maximizing voucher is ${bestVoucher.voucherPct}% (currently ${ctx.voucherPct}%). Site-wide vouchers also subsidize customers who would buy anyway.`,
          zh: `在当前配比下，利润最优的优惠券力度为 ${bestVoucher.voucherPct}%（当前 ${ctx.voucherPct}%）。全场券会顺带补贴原本就会购买的自然客流。`,
        }),
      );
    }
    const basePct = (outcome.baseRevenueM / outcome.totalRevenueM) * 100;
    out.push(
      tx({
        vi: `${fmtPct(basePct)} doanh thu là doanh thu nền (vẫn có nếu dừng quảng cáo). ROAS tổng ${fmtX(outcome.totalRevenueM / Math.max(1, outcome.totalSpendM))} cộng cả phần này nên luôn đẹp hơn ROAS tăng thêm ${fmtX(outcome.incrementalRevenueM / Math.max(1, outcome.totalSpendM))}.`,
        en: `${fmtPct(basePct)} of revenue is baseline (would occur even with zero ads). Total ROAS (${fmtX(outcome.totalRevenueM / Math.max(1, outcome.totalSpendM))}) includes it, so it always looks prettier than incremental ROAS (${fmtX(outcome.incrementalRevenueM / Math.max(1, outcome.totalSpendM))}).`,
        zh: `${fmtPct(basePct)} 的营收属于自然基线（即使停投广告依然存在）。总 ROAS（${fmtX(outcome.totalRevenueM / Math.max(1, outcome.totalSpendM))}）计入了基线，因此总是高于真实增量 ROAS（${fmtX(outcome.incrementalRevenueM / Math.max(1, outcome.totalSpendM))}）。`,
      }),
    );
    return out;
  }, [marginal, spend, ctx, optimum, budgetM, optimalAtBudget, outcome, bestVoucher, tx]);

  const totalSpend = outcome.totalSpendM;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3">
        <Kpi
          label={tx({ vi: 'Tổng doanh thu', en: 'Total revenue', zh: '总营收' })}
          value={fmtM(outcome.totalRevenueM)}
          hint={tx({
            vi: `Nền ${fmtM(outcome.baseRevenueM)} + tăng thêm ${fmtM(outcome.incrementalRevenueM)}`,
            en: `Base ${fmtM(outcome.baseRevenueM)} + incr. ${fmtM(outcome.incrementalRevenueM)}`,
            zh: `基线 ${fmtM(outcome.baseRevenueM)} + 增量 ${fmtM(outcome.incrementalRevenueM)}`,
          })}
          tone="brand"
        />
        <Kpi
          label={tx({ vi: 'Lợi nhuận góp / tháng', en: 'Contribution profit / mo', zh: '月度边际利润' })}
          value={fmtM(outcome.contributionM)}
          hint={tx({
            vi: 'Doanh thu − giá vốn − phí sàn − chi marketing',
            en: 'Revenue − COGS − platform fees − ad spend',
            zh: '营收 − 成本 − 平台费 − 营销费用',
          })}
          tone={outcome.contributionM >= 0 ? 'good' : 'bad'}
        />
        <Kpi
          label={tx({ vi: 'Lợi nhuận nhờ marketing', en: 'Incremental profit', zh: '营销净增利润' })}
          value={fmtM(outcome.incrementalProfitM)}
          hint={tx({
            vi: 'So với dừng toàn bộ quảng cáo',
            en: 'Compared with zero ad spend',
            zh: '对比完全停投广告',
          })}
          tone={outcome.incrementalProfitM >= 0 ? 'good' : 'bad'}
        />
        <Kpi
          label={tx({ vi: 'ROAS tổng / ROAS tăng thêm', en: 'Total / Incremental ROAS', zh: '总 ROAS / 增量 ROAS' })}
          value={`${fmtX(outcome.totalRevenueM / Math.max(0.01, totalSpend))} / ${fmtX(outcome.incrementalRevenueM / Math.max(0.01, totalSpend))}`}
          hint={tx({
            vi: 'Chỉ số thứ hai mới là hiệu quả thật',
            en: 'The second figure reflects true lift',
            zh: '后者才代表真实增量效率',
          })}
        />
        <Kpi
          label={tx({ vi: 'CAC (khách mới)', en: 'CAC (new customer)', zh: 'CAC（新客成本）' })}
          value={fmtVnd(unit.cacVnd)}
          hint={`${Math.round(unit.newCustomers).toLocaleString(simLocale())} ${tx(MMM_INDUSTRY_UNIT[ctx.industry.id])} ${tx({ vi: 'tăng thêm', en: 'incremental', zh: '新增' })}`}
        />
        <Kpi
          label={tx({ vi: 'LTV 12 tháng / CAC', en: '12-mo LTV / CAC', zh: '12 个月 LTV / CAC' })}
          value={fmtX(unit.ltvCac)}
          hint={
            unit.paybackMonths === null
              ? tx({ vi: 'Chưa hoàn vốn CAC trong 12 tháng', en: 'CAC payback > 12 months', zh: '12 个月内未收回 CAC' })
              : unit.paybackMonths === 0
                ? tx({ vi: 'Đơn đầu tiên đã hoàn vốn CAC', en: 'Paid back on first order', zh: '首单即收回 CAC' })
                : tx({
                    vi: `Hoàn vốn CAC sau ${unit.paybackMonths.toFixed(1)} tháng`,
                    en: `Payback in ${unit.paybackMonths.toFixed(1)} mo`,
                    zh: `约 ${unit.paybackMonths.toFixed(1)} 个月回本`,
                  })
          }
          tone={unit.ltvCac >= 3 ? 'good' : unit.ltvCac < 1.5 ? 'bad' : 'plain'}
        />
      </div>

      <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-3">
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900">
          {tx({
            vi: 'Phân rã doanh thu: nền và tăng thêm theo kênh',
            en: 'Revenue decomposition: baseline vs. channel lift',
            zh: '营收拆解：自然基线与各渠道增量',
          })}
        </h3>
        <StackedBar
          format={(v) => fmtM(v)}
          segments={[
            {
              key: 'base',
              label: tx({ vi: 'Doanh thu nền', en: 'Baseline revenue', zh: '自然基线营收' }),
              value: outcome.baseRevenueM,
              color: '#cbd5e1',
            },
            ...enabledIds.map((id) => ({
              key: id,
              label: mmmChannelName(ctx.industry, id),
              value: outcome.channels[id].landingM,
              color: CHANNEL_MAP[id].color,
            })),
          ]}
        />
      </section>

      <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-3">
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900 flex items-center gap-2">
          <Table2 className="w-4 h-4 text-brand-600" />
          {tx({
            vi: 'Hiệu quả trung bình và hiệu quả biên từng kênh',
            en: 'Average vs. marginal efficiency by channel',
            zh: '各渠道平均与边际效率对比',
          })}
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left [&_td]:whitespace-nowrap [&_th]:whitespace-nowrap min-w-[760px]">
            <thead>
              <tr className="border-b border-slate-200 text-ink-500">
                <th className="py-2 pr-2">{tx({ vi: 'Kênh', en: 'Channel', zh: '渠道' })}</th>
                <th className="py-2 px-2 text-right">{tx({ vi: 'Chi/tháng', en: 'Spend/mo', zh: '月度花费' })}</th>
                <th className="py-2 px-2 text-right">{tx({ vi: 'Bão hòa', en: 'Saturation', zh: '饱和度' })}</th>
                <th className="py-2 px-2 text-right" title={tx({ vi: 'Doanh thu tăng thêm qua kênh / chi phí', en: 'Incremental channel revenue / spend', zh: '渠道增量营收 / 费用' })}>{tx({ vi: 'ROAS TB', en: 'Avg ROAS', zh: '平均 ROAS' })}</th>
                <th className="py-2 px-2 text-right" title={tx({ vi: 'Doanh thu thêm khi chi thêm 1đ', en: 'Extra revenue per next unit spent', zh: '每多投 1 元带来的新增营收' })}>mROAS</th>
                <th className="py-2 px-2 text-right" title={tx({ vi: 'Lợi nhuận góp (trước chi phí QC) thêm khi chi thêm 1đ. Hòa vốn = 1', en: 'Extra contribution profit (pre-ad) per next unit spent. Breakeven = 1', zh: '每多投 1 元带来的广告前边际利润，盈亏平衡点 = 1' })}>mPOAS</th>
                <th className="py-2 px-2 text-right" title={tx({ vi: 'ROAS tháng đầu khi khởi động từ 0 (adstock chưa tích lũy)', en: 'Month-1 ROAS starting from zero adstock', zh: '从零起步首月 ROAS（无历史存量效应）' })}>{tx({ vi: 'ROAS tháng đầu', en: 'Month-1 ROAS', zh: '首月 ROAS' })}</th>
                <th className="py-2 pl-2">{tx({ vi: 'Gợi ý', en: 'Action', zh: '建议' })}</th>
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
                        {mmmChannelName(ctx.industry, m.id)}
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
                          {statusText(m.status)}
                        </span>
                      </td>
                    </tr>
                  );
                })}
            </tbody>
          </table>
        </div>
        <p className="text-[11px] text-ink-500 leading-relaxed">
          {tx({
            vi: (
              <>
                Bấm vào một dòng để xem đường cong của kênh đó. <b>mPOAS</b> (lợi nhuận biên trên chi phí) là thước đo ra quyết
                định: lớn hơn 1 thì nên chi thêm, nhỏ hơn 1 thì đồng tiền cuối cùng đang lỗ. Phân bổ tối ưu khi mPOAS các kênh
                bằng nhau (nguyên lý cân bằng biên). Cột <b>ROAS tháng đầu</b> cho thấy kênh có adstock cao (SEO, CRM) trông
                kém nếu chỉ đo một tháng.
              </>
            ),
            en: (
              <>
                Click any row to inspect that channel’s curve. <b>mPOAS</b> (marginal profit on ad spend) drives allocation:
                above 1 means scale up; below 1 means the last dollar loses money. Allocation is optimal when channel mPOAS
                values are equal (equimarginal principle). <b>Month-1 ROAS</b> shows why high-adstock channels (SEO, CRM) look
                weak if evaluated over a single month.
              </>
            ),
            zh: (
              <>
                点击任意行可查看该渠道响应曲线。<b>mPOAS</b>（边际广告利润率）是决策核心：大于 1 应加投，小于 1 则最后一笔投入正在亏损。各渠道 mPOAS 相等时配比最优（边际均衡原理）。<b>首月 ROAS</b> 揭示了为何高存量效应渠道（SEO、CRM）若只看首月会被低估。
              </>
            ),
          })}
        </p>
      </section>

      <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900 flex items-center gap-2">
            <LineChart className="w-4 h-4 text-brand-600" />
            {tx({
              vi: 'Đường cong đáp ứng và đường biên ngân sách',
              en: 'Response curve and profit frontier',
              zh: '渠道响应曲线与预算利润边界',
            })}
          </h3>
          <select
            value={selectedChannel}
            onChange={(e) => onSelectChannel(e.target.value as ChannelId)}
            className="px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold bg-slate-50"
            aria-label={tx({ vi: 'Chọn kênh để xem đường cong', en: 'Select channel curve', zh: '选择要查看曲线的渠道' })}
          >
            {enabledIds.map((id) => (
              <option key={id} value={id}>
                {mmmChannelName(ctx.industry, id)}
              </option>
            ))}
          </select>
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
          <XYChart
            title={tx({
              vi: `Đường cong Hill: ${mmmChannelName(ctx.industry, selectedChannel)}`,
              en: `Hill curve: ${mmmChannelName(ctx.industry, selectedChannel)}`,
              zh: `Hill 响应曲线：${mmmChannelName(ctx.industry, selectedChannel)}`,
            })}
            subtitle={tx({
              vi: `Doanh thu tăng thêm theo chi phí (chưa tính cộng hưởng). Trên đường gạch đỏ = có lãi trung bình. K = ${fmtM(curve.p.K, 1)}, S = ${curve.p.S.toLocaleString(simLocale())}`,
              en: `Incremental revenue vs. spend (pre-synergy). Above dashed red line = profitable on average. K = ${fmtM(curve.p.K, 1)}, S = ${curve.p.S.toLocaleString(simLocale())}`,
              zh: `增量营收随投入变化（不含协同）。红虚线上方 = 平均盈利。K = ${fmtM(curve.p.K, 1)}, S = ${curve.p.S.toLocaleString(simLocale())}`,
            })}
            xLabel={tx({ vi: 'Chi/tháng (Tr)', en: 'Spend/mo (M VND)', zh: '月花费 (M VND)' })}
            yLabel={tx({ vi: 'Doanh thu (Tr)', en: 'Revenue (M VND)', zh: '营收 (M VND)' })}
            series={[
              {
                name: tx({ vi: 'Doanh thu tăng thêm', en: 'Incremental revenue', zh: '增量营收' }),
                color: CHANNEL_MAP[selectedChannel].color,
                points: curve.pts,
              },
              ...(curve.breakeven.length
                ? [
                    {
                      name: tx({
                        vi: 'Đường hòa vốn (lợi nhuận góp = chi phí)',
                        en: 'Breakeven line (margin = spend)',
                        zh: '盈亏平衡线（毛利 = 投入）',
                      }),
                      color: '#e11d48',
                      points: curve.breakeven,
                      dashed: true,
                      width: 1.6,
                    },
                  ]
                : []),
            ]}
            markers={[
              { x: curve.cur.x, y: curve.cur.y, color: '#1c244b', label: tx({ vi: 'Mức chi hiện tại', en: 'Current spend', zh: '当前投入' }) },
              ...(curve.opt
                ? [
                    {
                      x: curve.opt.x,
                      y: curve.opt.y,
                      color: '#059669',
                      label: tx({ vi: 'Mức chi tối ưu (cùng ngân sách)', en: 'Optimal (same budget)', zh: '同预算最优' }),
                      hollow: true,
                    },
                  ]
                : []),
            ]}
          />
          {frontier && optimum ? (
            <XYChart
              title={tx({
                vi: 'Đường biên lợi nhuận theo tổng ngân sách',
                en: 'Profit frontier by total budget',
                zh: '总预算—利润边界曲线',
              })}
              subtitle={tx({
                vi: 'Mỗi điểm là lợi nhuận góp cao nhất đạt được ở mức ngân sách đó (đã phân bổ tối ưu).',
                en: 'Each point shows max achievable profit at that budget (with optimal allocation).',
                zh: '每个点代表该总预算下经过最优分配可达到的最高边际利润。',
              })}
              xLabel={tx({ vi: 'Tổng ngân sách/tháng (Tr)', en: 'Total budget/mo (M VND)', zh: '总月预算 (M VND)' })}
              yLabel={tx({ vi: 'Lợi nhuận góp (Tr)', en: 'Contribution (M VND)', zh: '边际利润 (M VND)' })}
              zeroLine
              series={[
                {
                  name: tx({ vi: 'Lợi nhuận tối đa', en: 'Max profit', zh: '最高利润' }),
                  color: '#046bd2',
                  points: frontier.map((f) => ({ x: f.budgetM, y: f.contributionM })),
                },
              ]}
              markers={[
                { x: budgetM, y: outcome.contributionM, color: '#1c244b', label: tx({ vi: 'Phương án của bạn', en: 'Your plan', zh: '你的方案' }) },
                {
                  x: optimum.budgetM,
                  y: optimum.contributionM,
                  color: '#059669',
                  label: tx({ vi: `Tối ưu ≈ ${fmtM(optimum.budgetM)}`, en: `Optimal ≈ ${fmtM(optimum.budgetM)}`, zh: `最优 ≈ ${fmtM(optimum.budgetM)}` }),
                  hollow: true,
                },
              ]}
            />
          ) : (
            <div className="rounded-xl border border-dashed border-slate-300 p-6 text-xs text-ink-500 flex items-center justify-center text-center">
              {tx({ vi: 'Đang tính đường biên ngân sách…', en: 'Computing profit frontier…', zh: '正在计算预算利润边界…' })}
            </div>
          )}
        </div>
      </section>

      <section className="bg-amber-50 border border-amber-200 rounded-2xl p-5 space-y-2">
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-amber-900 flex items-center gap-2">
          <Lightbulb className="w-4 h-4" />
          {tx({ vi: 'Nhận định tự động', en: 'Automated diagnostics', zh: '自动诊断建议' })}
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
