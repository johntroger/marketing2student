import React from 'react';
import { AlertTriangle, GitCompareArrows } from 'lucide-react';
import { CHANNEL_MAP } from '../../../services/budgetMmm/presets';
import { type AttributionRow, type ScenarioContext } from '../../../services/budgetMmm/engine';
import { useTranslation } from '../../../i18n';
import { mmmChannelName, mmmChannelShort } from '../simText';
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
  const { tx } = useTranslation();
  const active = rows.filter((r) => ctx.industry.channels[r.id] !== null && r.spendM > 0);
  const overClaimPct = trueIncrementalM > 0 ? (platformTotalM / trueIncrementalM - 1) * 100 : 0;
  const biggestGap = [...active].sort(
    (a, b) => Math.abs(b.lastClickPct - b.shapleyPct) - Math.abs(a.lastClickPct - a.shapleyPct),
  )[0];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <Kpi
          label={tx({
            vi: 'Tổng doanh thu các nền tảng tự báo cáo',
            en: 'Total self-reported platform revenue',
            zh: '各平台自报营收总和',
          })}
          value={fmtM(platformTotalM)}
          hint={tx({
            vi: `ROAS "trên dashboard": ${fmtX(platformTotalM / Math.max(0.01, totalSpendM))}`,
            en: `Dashboard ROAS: ${fmtX(platformTotalM / Math.max(0.01, totalSpendM))}`,
            zh: `后台表观 ROAS：${fmtX(platformTotalM / Math.max(0.01, totalSpendM))}`,
          })}
          tone="bad"
        />
        <Kpi
          label={tx({
            vi: 'Doanh thu tăng thêm thật (MMM)',
            en: 'True incremental revenue (MMM)',
            zh: '真实增量营收 (MMM)',
          })}
          value={fmtM(trueIncrementalM)}
          hint={tx({
            vi: `ROAS tăng thêm: ${fmtX(trueIncrementalM / Math.max(0.01, totalSpendM))}`,
            en: `Incremental ROAS: ${fmtX(trueIncrementalM / Math.max(0.01, totalSpendM))}`,
            zh: `真实增量 ROAS：${fmtX(trueIncrementalM / Math.max(0.01, totalSpendM))}`,
          })}
          tone="good"
        />
        <Kpi
          label={tx({
            vi: 'Mức “nhận vơ” khi cộng dồn báo cáo',
            en: 'Over-claiming gap when summed',
            zh: '跨平台汇总虚高比例',
          })}
          value={`+${fmtPct(Math.max(0, overClaimPct))}`}
          hint={tx({
            vi: 'Mỗi nền tảng nhận công cho cả khách đằng nào cũng mua và khách mà kênh khác đã thuyết phục',
            en: 'Each platform takes credit for organic buyers and conversions assisted by other channels',
            zh: '每个平台都把自然转化及其他渠道助攻的订单算在自己头上',
          })}
        />
      </div>

      <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-3">
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900 flex items-center gap-2">
          <GitCompareArrows className="w-4 h-4 text-brand-600" />
          {tx({
            vi: 'So sánh 6 cách ghi nhận công lao cho kênh',
            en: 'Comparing 6 channel attribution models',
            zh: '6 种渠道归因方式对比',
          })}
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left [&_td]:whitespace-nowrap [&_th]:whitespace-nowrap min-w-[860px]">
            <thead>
              <tr className="border-b border-slate-200 text-ink-500 align-bottom">
                <th className="py-2 pr-2">{tx({ vi: 'Kênh', en: 'Channel', zh: '渠道' })}</th>
                <th className="py-2 px-2 text-right">{tx({ vi: 'Chi', en: 'Spend', zh: '花费' })}</th>
                <th className="py-2 px-2 text-right" title={tx({ vi: 'ROAS nền tảng tự báo cáo (có nhận vơ)', en: 'Self-reported platform ROAS (inflated)', zh: '平台自报 ROAS（含重复归因）' })}>{tx({ vi: 'ROAS nền tảng', en: 'Platform ROAS', zh: '平台 ROAS' })}</th>
                <th className="py-2 px-2 text-right" title={tx({ vi: 'Doanh thu Shapley / chi phí', en: 'Shapley revenue / spend', zh: 'Shapley 营收 / 花费' })}>{tx({ vi: 'ROAS tăng thêm', en: 'Incr. ROAS', zh: '增量 ROAS' })}</th>
                <th className="py-2 px-2 text-right">Last-click</th>
                <th className="py-2 px-2 text-right">First-click</th>
                <th className="py-2 px-2 text-right">Linear</th>
                <th className="py-2 px-2 text-right">U-shaped</th>
                <th className="py-2 px-2 text-right">Shapley (MMM)</th>
                <th className="py-2 pl-2 text-right" title={tx({ vi: 'Doanh thu mất đi nếu tắt riêng kênh này (thí nghiệm holdout)', en: 'Revenue lost if this channel alone is turned off (holdout test)', zh: '单独关停该渠道造成的营收损失（留出实验）' })}>{tx({ vi: 'Tắt kênh mất', en: 'Holdout loss', zh: '关停损失' })}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {rows
                .filter((r) => ctx.industry.channels[r.id] !== null)
                .map((r) => (
                  <tr key={r.id}>
                    <td className="py-2.5 pr-2 font-bold text-ink-900">
                      <span className="inline-block w-2 h-2 rounded-full mr-1.5" style={{ background: CHANNEL_MAP[r.id].color }} />
                      {mmmChannelName(ctx.industry, r.id)}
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
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900">
            {tx({
              vi: 'Last-click và Shapley (% công lao)',
              en: 'Last-click vs. Shapley (% credit)',
              zh: 'Last-click 与 Shapley 归因占比 (%)',
            })}
          </h3>
          <PairedBars
            aLabel={tx({
              vi: 'Last-click (Google Analytics mặc định cũ)',
              en: 'Last-click (legacy GA default)',
              zh: 'Last-click（旧版 GA 默认）',
            })}
            bLabel={tx({
              vi: 'Shapley từ mô hình MMM',
              en: 'Shapley from MMM model',
              zh: 'MMM 模型 Shapley 值',
            })}
            format={(v) => fmtPct(v)}
            rows={active.map((r) => ({
              key: r.id,
              label: mmmChannelShort(r.id),
              a: r.lastClickPct,
              b: r.shapleyPct,
              color: CHANNEL_MAP[r.id].color,
            }))}
          />
        </section>
        <section className="bg-sky-50 border border-sky-200 rounded-2xl p-5 space-y-2 text-xs text-sky-950 leading-relaxed">
          <h3 className="font-extrabold uppercase tracking-wider flex items-center gap-2">
            <AlertTriangle className="w-4 h-4" />
            {tx({ vi: 'Đọc bảng này thế nào', en: 'How to read this table', zh: '如何解读此表' })}
          </h3>
          <p>
            {tx({
              vi: (
                <>
                  <b>Mô hình theo luật</b> (last-click, first-click, linear, U-shaped) chia công theo vị trí điểm chạm trong hành
                  trình. Chúng không biết khách có mua hay không nếu thiếu kênh đó, nên kênh "chốt đơn" như Search, Sàn, CRM được
                  khen quá mức, kênh "tạo nhu cầu" như Paid Social, KOL bị đánh giá thấp.
                </>
              ),
              en: (
                <>
                  <b>Rule-based models</b> (last-click, first-click, linear, U-shaped) assign credit purely by touchpoint position.
                  They cannot tell whether the customer would have bought without that channel, so closer channels (Search,
                  Marketplace, CRM) get over-credited while demand-creation channels (Paid Social, KOL) get undervalued.
                </>
              ),
              zh: (
                <>
                  <b>基于规则的模型</b>（Last-click、First-click、Linear、U-shaped）仅按触点位置分配功劳，无法判断缺少该渠道是否仍会成交。因此收割型渠道（Search、电商平台、CRM）被高估，而种草型渠道（Paid Social、KOL）被低估。
                </>
              ),
            })}
          </p>
          <p>
            {tx({
              vi: (
                <>
                  <b>Shapley</b> chia phần doanh thu tăng thêm theo đóng góp biên trung bình của kênh trong mọi tổ hợp kênh có thể,
                  nên chia công bằng phần cộng hưởng (Paid Social kéo tìm kiếm thương hiệu, KOL kéo đơn trên sàn).
                  <b> Tắt kênh mất</b> là con số mà một thí nghiệm holdout/geo-lift đo được; tổng các cột này lớn hơn tổng doanh thu
                  tăng thêm vì phần cộng hưởng bị tính hai lần.
                </>
              ),
              en: (
                <>
                  <b>Shapley</b> allocates incremental revenue using each channel’s average marginal contribution across every
                  possible channel coalition, fairly sharing synergy (Paid Social lifting brand search, KOL lifting marketplace orders).
                  <b> Holdout loss</b> mirrors what a holdout/geo-lift test measures; summing that column exceeds total incremental
                  revenue because synergy is counted twice.
                </>
              ),
              zh: (
                <>
                  <b>Shapley</b> 按各渠道在所有可能组合中的平均边际贡献分配增量营收，从而公平拆分协同效应（如 Paid Social 带动品牌搜索、KOL 带动平台成交）。
                  <b> 关停损失</b> 对应留出实验（holdout / geo-lift）的结果；该列之和大于总增量营收，因为协同效应被重复计入了。
                </>
              ),
            })}
          </p>
          {biggestGap && (
            <p className="font-semibold">
              {tx({
                vi: `Trong phương án hiện tại, ${mmmChannelName(ctx.industry, biggestGap.id)} lệch nhiều nhất: last-click ghi ${fmtPct(biggestGap.lastClickPct)} nhưng đóng góp thật là ${fmtPct(biggestGap.shapleyPct)}.`,
                en: `In your current plan, ${mmmChannelName(ctx.industry, biggestGap.id)} has the largest gap: last-click shows ${fmtPct(biggestGap.lastClickPct)}, while true Shapley contribution is ${fmtPct(biggestGap.shapleyPct)}.`,
                zh: `在当前方案中，${mmmChannelName(ctx.industry, biggestGap.id)} 偏差最大：Last-click 记为 ${fmtPct(biggestGap.lastClickPct)}，而真实 Shapley 贡献为 ${fmtPct(biggestGap.shapleyPct)}。`,
              })}
            </p>
          )}
          <p className="text-sky-800">
            {tx({
              vi: 'Lưu ý: hành trình khách hàng ở đây được mô phỏng từ vai trò điển hình của từng kênh, không phải dữ liệu theo dõi thật.',
              en: 'Note: customer journeys here are simulated from typical channel roles, not real clickstream tracking data.',
              zh: '注意：此处的用户路径依据各渠道典型角色模拟生成，并非真实追踪日志。',
            })}
          </p>
        </section>
      </div>
    </div>
  );
};
