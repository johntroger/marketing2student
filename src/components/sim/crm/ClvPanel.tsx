import React from 'react';
import { FlaskConical, LineChart } from 'lucide-react';
import { SEGMENTS, SEGMENT_IDS, TRANSITIONS, type SegmentId } from '../../../services/crmRetention/presets';
import type { MonthOutcome, Projection } from '../../../services/crmRetention/engine';
import { useTranslation } from '../../../i18n';
import { CRM_SEGMENT_TEXT } from '../simText';
import { XYChart } from '../budget/charts';
import { fmtM, fmtNum, fmtPct, fmtVnd } from '../budget/format';

export const ClvPanel: React.FC<{
  plan: Projection;
  zero: Projection;
  clvPlan: Record<SegmentId, number>;
  clvZero: Record<SegmentId, number>;
  outcome: MonthOutcome;
  holdoutPct: number;
  onHoldout: (v: number) => void;
}> = ({ plan, zero, clvPlan, clvZero, outcome, holdoutPct, onHoldout }) => {
  const { tx } = useTranslation();
  const destLabel = (d: string) =>
    d === 'lost'
      ? tx({ vi: 'Mất hẳn', en: 'Churned', zh: '彻底流失' })
      : CRM_SEGMENT_TEXT[d]
        ? tx(CRM_SEGMENT_TEXT[d].short)
        : SEGMENTS[d as SegmentId].titleVi.split(' ')[0];
  let cp = 0;
  let cz = 0;
  const cumPlan = plan.months.map((m) => ({ x: m.month, y: (cp += m.profitM) }));
  const cumZero = zero.months.map((m) => ({ x: m.month, y: (cz += m.profitM) }));
  const last = plan.months[plan.months.length - 1];
  const lastZ = zero.months[zero.months.length - 1];
  const meas = outcome.measurement;
  const attributedOrders = outcome.rows.reduce((a, r) => a + r.reached * r.treatedRate, 0);

  return (
    <div className="space-y-5">
      <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-4">
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900 flex items-center gap-2">
          <LineChart className="w-4 h-4 text-brand-600" />
          {tx({ vi: 'Nếu lặp lại kịch bản này 12 tháng', en: '12-month projection at this cadence', zh: '持续执行 12 个月预测' })}
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
          <div className="rounded-xl border border-slate-200 p-3">
            <div className="text-ink-500">{tx({ vi: 'Giá trị tạo thêm (lợi nhuận + tệp khách)', en: 'Value created (profit + equity)', zh: '创造总价值（利润+客资）' })}</div>
            <div className={`text-lg font-black tabular-nums ${plan.valueM - zero.valueM >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
              {fmtM(plan.valueM - zero.valueM)}
            </div>
          </div>
          <div className="rounded-xl border border-slate-200 p-3">
            <div className="text-ink-500">{tx({ vi: 'Giá trị tệp khách cuối kỳ', en: 'Ending customer equity', zh: '期末客户资产估值' })}</div>
            <div className="text-lg font-black tabular-nums">{fmtM(plan.equityEndM)}</div>
            <div className="text-[10.5px] text-ink-500">{tx({ vi: 'không CRM:', en: 'no CRM:', zh: '无 CRM：' })} {fmtM(zero.equityEndM)}</div>
          </div>
          <div className="rounded-xl border border-slate-200 p-3">
            <div className="text-ink-500">{tx({ vi: 'Khách hoạt động tháng 12', en: 'Active customers (M12)', zh: '第 12 月活跃客户' })}</div>
            <div className="text-lg font-black tabular-nums">{fmtNum(last.active)}</div>
            <div className="text-[10.5px] text-ink-500">{tx({ vi: 'không CRM:', en: 'no CRM:', zh: '无 CRM：' })} {fmtNum(lastZ.active)}</div>
          </div>
          <div className="rounded-xl border border-slate-200 p-3">
            <div className="text-ink-500">{tx({ vi: 'Đã chặn ZNS • chỉ số “chờ voucher”', en: 'ZNS opt-out • deal index', zh: 'ZNS 退订 • 等券指数' })}</div>
            <div className={`text-lg font-black tabular-nums ${plan.endState.dealIndex > 0.4 ? 'text-rose-600' : ''}`}>
              {fmtPct(plan.endState.optOut.zns * 100, 1)} • {plan.endState.dealIndex.toFixed(2)}
            </div>
            <div className="text-[10.5px] text-ink-500">{tx({ vi: 'Chỉ số càng cao, khách càng ít tự mua khi không có mã', en: 'Higher index means fewer full-price purchases', zh: '指数越高，无券自然购买越低' })}</div>
          </div>
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
          <XYChart
            title={tx({ vi: 'Khách hàng đang hoạt động', en: 'Active customer base', zh: '活跃客户规模走势' })}
            subtitle={tx({ vi: 'Khách mới vào đều mỗi tháng; CRM quyết định bao nhiêu người ở lại.', en: 'Constant inflow; CRM governs how many stay active.', zh: '新客稳定流入，CRM 决定留存规模。' })}
            series={[
              { name: tx({ vi: 'Kịch bản của bạn', en: 'Your plan', zh: '你的方案' }), color: '#2563eb', points: plan.months.map((m) => ({ x: m.month, y: m.active })) },
              { name: tx({ vi: 'Không làm CRM', en: 'No CRM', zh: '无 CRM' }), color: '#94a3b8', dashed: true, points: zero.months.map((m) => ({ x: m.month, y: m.active })) },
            ]}
            xLabel={tx({ vi: 'Tháng', en: 'Month', zh: '月份' })}
            yLabel={tx({ vi: 'Khách', en: 'Customers', zh: '客户数' })}
            height={200}
          />
          <XYChart
            title={tx({ vi: 'Lợi nhuận góp tích lũy', en: 'Cumulative contribution profit', zh: '累计边际利润' })}
            series={[
              { name: tx({ vi: 'Kịch bản của bạn', en: 'Your plan', zh: '你的方案' }), color: '#059669', points: [{ x: 0, y: 0 }, ...cumPlan] },
              { name: tx({ vi: 'Không làm CRM', en: 'No CRM', zh: '无 CRM' }), color: '#94a3b8', dashed: true, points: [{ x: 0, y: 0 }, ...cumZero] },
            ]}
            xLabel={tx({ vi: 'Tháng', en: 'Month', zh: '月份' })}
            yLabel={tx({ vi: 'Triệu đ', en: 'M VND', zh: 'M VND' })}
            height={200}
          />
        </div>
      </section>

      <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-3">
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900">{tx({ vi: 'CLV 12 tháng của một khách theo nhóm xuất phát', en: '12-month CLV by starting segment', zh: '各初始分群 12 个月 CLV' })}</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left [&_td]:whitespace-nowrap [&_th]:whitespace-nowrap min-w-[560px]">
            <thead>
              <tr className="border-b border-slate-200 text-ink-500">
                <th className="py-2 pr-2">{tx({ vi: 'Nhóm', en: 'Segment', zh: '分群' })}</th>
                <th className="py-2 px-2 text-right">{tx({ vi: 'Không CRM', en: 'No CRM', zh: '无 CRM' })}</th>
                <th className="py-2 px-2 text-right">{tx({ vi: 'Với kịch bản', en: 'With plan', zh: '执行方案后' })}</th>
                <th className="py-2 px-2 text-right">{tx({ vi: 'Chênh lệch', en: 'Delta', zh: '差值' })}</th>
                <th className="py-2 pl-2 text-right">{tx({ vi: 'Trần chi CRM/khách/tháng hợp lý', en: 'Max sane spend/cust/mo', zh: '单客月均合理投入上限' })}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {SEGMENT_IDS.map((s) => {
                const d = clvPlan[s] - clvZero[s];
                return (
                  <tr key={s}>
                    <td className="py-2 pr-2 font-bold">{CRM_SEGMENT_TEXT[s] ? tx(CRM_SEGMENT_TEXT[s].title) : SEGMENTS[s].titleVi}</td>
                    <td className="py-2 px-2 text-right tabular-nums">{fmtVnd(clvZero[s])}</td>
                    <td className="py-2 px-2 text-right tabular-nums">{fmtVnd(clvPlan[s])}</td>
                    <td className={`py-2 px-2 text-right tabular-nums font-bold ${d >= 0 ? 'text-emerald-700' : 'text-rose-600'}`}>
                      {d >= 0 ? '+' : ''}
                      {fmtVnd(d)}
                    </td>
                    <td className="py-2 pl-2 text-right tabular-nums text-ink-600">{fmtVnd(clvZero[s] / 12)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="text-[11px] text-ink-500 leading-relaxed">
          {tx({
            vi: 'CLV ở đây là biên đóng góp chiết khấu 1%/tháng, đã trừ voucher và chi phí tin. Cột cuối là giá trị một tháng của khách nếu không làm gì: chi cho một khách vượt mức này mà không kéo họ ở lại lâu hơn thì gần như chắc lỗ.',
            en: 'CLV discounts contribution margin at 1%/mo net of vouchers and messaging. The final column marks a baseline month value — spending more without improving retention loses money.',
            zh: 'CLV 按月贴现率 1% 折算（已扣券与消息成本）。末列为无干预月价值，单客投入超此值却未延寿则大概率亏损。',
          })}
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-[11px] text-left [&_td]:whitespace-nowrap [&_th]:whitespace-nowrap min-w-[560px]">
            <thead>
              <tr className="border-b border-slate-200 text-ink-500">
                <th className="py-1.5 pr-2">{tx({ vi: 'Dịch chuyển sang tháng sau', en: 'Next-month transition', zh: '次月状态转移概率' })}</th>
                <th className="py-1.5 px-2">{tx({ vi: 'Nếu mua trong tháng', en: 'If purchased', zh: '若本月购买' })}</th>
                <th className="py-1.5 pl-2">{tx({ vi: 'Nếu không mua', en: 'If no purchase', zh: '若本月未购' })}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {SEGMENT_IDS.map((s) => (
                <tr key={s}>
                  <td className="py-1.5 pr-2 font-semibold">{CRM_SEGMENT_TEXT[s] ? tx(CRM_SEGMENT_TEXT[s].title) : SEGMENTS[s].titleVi}</td>
                  <td className="py-1.5 px-2 text-emerald-700">
                    {Object.entries(TRANSITIONS[s].buy)
                      .map(([d, p]) => `${destLabel(d)} ${fmtPct((p ?? 0) * 100)}`)
                      .join(' • ')}
                  </td>
                  <td className="py-1.5 pl-2 text-rose-600">
                    {Object.entries(TRANSITIONS[s].noBuy)
                      .map(([d, p]) => `${destLabel(d)} ${fmtPct((p ?? 0) * 100)}`)
                      .join(' • ')}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900 flex items-center gap-2">
            <FlaskConical className="w-4 h-4 text-brand-600" />
            {tx({ vi: 'Đo phần tăng thêm bằng nhóm đối chứng (holdout)', en: 'Incremental lift via holdout group', zh: '用对照组 (Holdout) 验证真实增量' })}
          </h3>
          <label className="flex items-center gap-2 text-xs font-semibold">
            {tx({ vi: 'Giữ lại không gửi', en: 'Holdout %', zh: '留出比例' })}
            <input type="range" min={0} max={30} step={5} value={holdoutPct} onChange={(e) => onHoldout(Number(e.target.value))} className="accent-brand-600" aria-label={tx({ vi: 'Tỷ lệ holdout', en: 'Holdout %', zh: '留出比例' })} />
            <span className="tabular-nums text-brand-600 w-8">{holdoutPct}%</span>
          </label>
        </div>
        {meas ? (
          <>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
              <div className="rounded-xl border border-slate-200 p-3">
                <div className="text-ink-500">{tx({ vi: 'Nhóm nhận tin mua', en: 'Treatment buy rate', zh: '实验组购买率' })}</div>
                <div className="text-lg font-black tabular-nums">{fmtPct(meas.treatRate * 100, 2)}</div>
                <div className="text-[10.5px] text-ink-500">{fmtNum(meas.nTreat)} {tx({ vi: 'khách', en: 'customers', zh: '人' })}</div>
              </div>
              <div className="rounded-xl border border-slate-200 p-3">
                <div className="text-ink-500">{tx({ vi: 'Nhóm đối chứng mua', en: 'Holdout buy rate', zh: '对照组购买率' })}</div>
                <div className="text-lg font-black tabular-nums">{fmtPct(meas.holdRate * 100, 2)}</div>
                <div className="text-[10.5px] text-ink-500">{fmtNum(meas.nHold)} {tx({ vi: 'khách', en: 'customers', zh: '人' })}</div>
              </div>
              <div className="rounded-xl border border-slate-200 p-3">
                <div className="text-ink-500">{tx({ vi: 'Chênh lệch (khoảng tin cậy 95%)', en: 'Lift (95% CI)', zh: '提升幅度 (95% CI)' })}</div>
                <div className={`text-lg font-black tabular-nums ${meas.significant ? 'text-emerald-600' : 'text-amber-600'}`}>
                  +{meas.liftPp.toFixed(2)} pp
                </div>
                <div className="text-[10.5px] text-ink-500">
                  [{meas.ciLowPp.toFixed(2)}; {meas.ciHighPp.toFixed(2)}] {meas.significant ? tx({ vi: '• có ý nghĩa thống kê', en: '• significant', zh: '• 统计显著' }) : tx({ vi: '• chưa đủ chắc chắn', en: '• inconclusive', zh: '• 尚不显著' })}
                </div>
              </div>
              <div className="rounded-xl border border-slate-200 p-3">
                <div className="text-ink-500">{tx({ vi: 'Đơn tăng thêm đo được / công cụ tự nhận', en: 'Measured incr. / reported', zh: '实测增量 / 后台自报' })}</div>
                <div className="text-lg font-black tabular-nums">
                  {fmtNum(meas.measuredIncOrders)} / {fmtNum(attributedOrders)}
                </div>
                <div className="text-[10.5px] text-ink-500">{tx({ vi: 'Giá phải trả: bỏ lỡ', en: 'Opportunity cost:', zh: '机会成本：' })} {fmtM((outcome.incProfitM + outcome.automationM) * (holdoutPct / (100 - holdoutPct)), 1)}</div>
              </div>
            </div>
            <p className="text-[11px] text-ink-500 leading-relaxed">
              {tx({
                vi: 'Đây là thiết kế thử nghiệm ngẫu nhiên: chia ngẫu nhiên khách trong mỗi nhóm được gửi tin thành nhóm nhận và nhóm đối chứng. Holdout càng lớn, khoảng tin cậy càng hẹp nhưng càng bỏ lỡ nhiều đơn. Nhiều doanh nghiệp giữ 5–10% và luân phiên đổi người trong nhóm đối chứng mỗi quý.',
                en: 'Randomization splits each active segment into treatment and holdout. Larger holdouts tighten confidence intervals at a higher short-term revenue cost; teams commonly rotate 5–10% quarterly.',
                zh: '随机对照将各分群拆分为实验组与留出组。留出越大置信区间越窄，但短期损失订单越多；行业常按季轮换 5–10%。',
              })}
            </p>
          </>
        ) : (
          <p className="text-xs text-ink-500">{tx({ vi: 'Đặt holdout lớn hơn 0% (và gửi tin cho ít nhất một nhóm) để đo phần đơn tăng thêm thật thay vì tin vào báo cáo của công cụ.', en: 'Set holdout > 0% (with at least one active segment) to measure true incremental orders.', zh: '将留出比例设为 > 0% 并启用至少一个分群即可测算真实增量。' })}</p>
        )}
      </section>
    </div>
  );
};
