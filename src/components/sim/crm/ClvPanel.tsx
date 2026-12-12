import React from 'react';
import { FlaskConical, LineChart } from 'lucide-react';
import { SEGMENTS, SEGMENT_IDS, TRANSITIONS, type SegmentId } from '../../../services/crmRetention/presets';
import type { MonthOutcome, Projection } from '../../../services/crmRetention/engine';
import { XYChart } from '../budget/charts';
import { fmtM, fmtNum, fmtPct, fmtVnd } from '../budget/format';

const destLabel = (d: string) => (d === 'lost' ? 'Mất hẳn' : SEGMENTS[d as SegmentId].titleVi.split(' ')[0]);

export const ClvPanel: React.FC<{
  plan: Projection;
  zero: Projection;
  clvPlan: Record<SegmentId, number>;
  clvZero: Record<SegmentId, number>;
  outcome: MonthOutcome;
  holdoutPct: number;
  onHoldout: (v: number) => void;
}> = ({ plan, zero, clvPlan, clvZero, outcome, holdoutPct, onHoldout }) => {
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
          Nếu lặp lại kịch bản này 12 tháng
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
          <div className="rounded-xl border border-slate-200 p-3">
            <div className="text-ink-500">Giá trị tạo thêm (lợi nhuận + tệp khách)</div>
            <div className={`text-lg font-black tabular-nums ${plan.valueM - zero.valueM >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
              {fmtM(plan.valueM - zero.valueM)}
            </div>
          </div>
          <div className="rounded-xl border border-slate-200 p-3">
            <div className="text-ink-500">Giá trị tệp khách cuối kỳ</div>
            <div className="text-lg font-black tabular-nums">{fmtM(plan.equityEndM)}</div>
            <div className="text-[10.5px] text-ink-500">không CRM: {fmtM(zero.equityEndM)}</div>
          </div>
          <div className="rounded-xl border border-slate-200 p-3">
            <div className="text-ink-500">Khách hoạt động tháng 12</div>
            <div className="text-lg font-black tabular-nums">{fmtNum(last.active)}</div>
            <div className="text-[10.5px] text-ink-500">không CRM: {fmtNum(lastZ.active)}</div>
          </div>
          <div className="rounded-xl border border-slate-200 p-3">
            <div className="text-ink-500">Đã chặn ZNS • chỉ số “chờ voucher”</div>
            <div className={`text-lg font-black tabular-nums ${plan.endState.dealIndex > 0.4 ? 'text-rose-600' : ''}`}>
              {fmtPct(plan.endState.optOut.zns * 100, 1)} • {plan.endState.dealIndex.toFixed(2)}
            </div>
            <div className="text-[10.5px] text-ink-500">Chỉ số càng cao, khách càng ít tự mua khi không có mã</div>
          </div>
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
          <XYChart
            title="Khách hàng đang hoạt động"
            subtitle="Khách mới vào đều mỗi tháng; CRM quyết định bao nhiêu người ở lại."
            series={[
              { name: 'Kịch bản của bạn', color: '#2563eb', points: plan.months.map((m) => ({ x: m.month, y: m.active })) },
              { name: 'Không làm CRM', color: '#94a3b8', dashed: true, points: zero.months.map((m) => ({ x: m.month, y: m.active })) },
            ]}
            xLabel="Tháng"
            yLabel="Khách"
            height={200}
          />
          <XYChart
            title="Lợi nhuận góp tích lũy"
            series={[
              { name: 'Kịch bản của bạn', color: '#059669', points: [{ x: 0, y: 0 }, ...cumPlan] },
              { name: 'Không làm CRM', color: '#94a3b8', dashed: true, points: [{ x: 0, y: 0 }, ...cumZero] },
            ]}
            xLabel="Tháng"
            yLabel="Triệu đ"
            height={200}
          />
        </div>
      </section>

      <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-3">
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900">CLV 12 tháng của một khách theo nhóm xuất phát</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left [&_td]:whitespace-nowrap [&_th]:whitespace-nowrap min-w-[560px]">
            <thead>
              <tr className="border-b border-slate-200 text-ink-500">
                <th className="py-2 pr-2">Nhóm</th>
                <th className="py-2 px-2 text-right">Không CRM</th>
                <th className="py-2 px-2 text-right">Với kịch bản</th>
                <th className="py-2 px-2 text-right">Chênh lệch</th>
                <th className="py-2 pl-2 text-right">Trần chi CRM/khách/tháng hợp lý</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {SEGMENT_IDS.map((s) => {
                const d = clvPlan[s] - clvZero[s];
                return (
                  <tr key={s}>
                    <td className="py-2 pr-2 font-bold">{SEGMENTS[s].titleVi}</td>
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
          CLV ở đây là biên đóng góp chiết khấu 1%/tháng, đã trừ voucher và chi phí tin. Cột cuối là giá trị một tháng của khách nếu không làm gì: chi cho một khách vượt
          mức này mà không kéo họ ở lại lâu hơn thì gần như chắc lỗ.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-[11px] text-left [&_td]:whitespace-nowrap [&_th]:whitespace-nowrap min-w-[560px]">
            <thead>
              <tr className="border-b border-slate-200 text-ink-500">
                <th className="py-1.5 pr-2">Dịch chuyển sang tháng sau</th>
                <th className="py-1.5 px-2">Nếu mua trong tháng</th>
                <th className="py-1.5 pl-2">Nếu không mua</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {SEGMENT_IDS.map((s) => (
                <tr key={s}>
                  <td className="py-1.5 pr-2 font-semibold">{SEGMENTS[s].titleVi}</td>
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
            Đo phần tăng thêm bằng nhóm đối chứng (holdout)
          </h3>
          <label className="flex items-center gap-2 text-xs font-semibold">
            Giữ lại không gửi
            <input type="range" min={0} max={30} step={5} value={holdoutPct} onChange={(e) => onHoldout(Number(e.target.value))} className="accent-brand-600" aria-label="Tỷ lệ holdout" />
            <span className="tabular-nums text-brand-600 w-8">{holdoutPct}%</span>
          </label>
        </div>
        {meas ? (
          <>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
              <div className="rounded-xl border border-slate-200 p-3">
                <div className="text-ink-500">Nhóm nhận tin mua</div>
                <div className="text-lg font-black tabular-nums">{fmtPct(meas.treatRate * 100, 2)}</div>
                <div className="text-[10.5px] text-ink-500">{fmtNum(meas.nTreat)} khách</div>
              </div>
              <div className="rounded-xl border border-slate-200 p-3">
                <div className="text-ink-500">Nhóm đối chứng mua</div>
                <div className="text-lg font-black tabular-nums">{fmtPct(meas.holdRate * 100, 2)}</div>
                <div className="text-[10.5px] text-ink-500">{fmtNum(meas.nHold)} khách</div>
              </div>
              <div className="rounded-xl border border-slate-200 p-3">
                <div className="text-ink-500">Chênh lệch (khoảng tin cậy 95%)</div>
                <div className={`text-lg font-black tabular-nums ${meas.significant ? 'text-emerald-600' : 'text-amber-600'}`}>
                  +{meas.liftPp.toFixed(2)} điểm
                </div>
                <div className="text-[10.5px] text-ink-500">
                  [{meas.ciLowPp.toFixed(2)}; {meas.ciHighPp.toFixed(2)}] {meas.significant ? '• có ý nghĩa thống kê' : '• chưa đủ chắc chắn'}
                </div>
              </div>
              <div className="rounded-xl border border-slate-200 p-3">
                <div className="text-ink-500">Đơn tăng thêm đo được / công cụ tự nhận</div>
                <div className="text-lg font-black tabular-nums">
                  {fmtNum(meas.measuredIncOrders)} / {fmtNum(attributedOrders)}
                </div>
                <div className="text-[10.5px] text-ink-500">Giá phải trả: bỏ lỡ {fmtM((outcome.incProfitM + outcome.automationM) * (holdoutPct / (100 - holdoutPct)), 1)} lãi tăng thêm</div>
              </div>
            </div>
            <p className="text-[11px] text-ink-500 leading-relaxed">
              Đây là thiết kế thử nghiệm ngẫu nhiên: chia ngẫu nhiên khách trong mỗi nhóm được gửi tin thành nhóm nhận và nhóm đối chứng. Holdout càng lớn, khoảng tin cậy càng hẹp
              nhưng càng bỏ lỡ nhiều đơn. Nhiều doanh nghiệp giữ 5–10% và luân phiên đổi người trong nhóm đối chứng mỗi quý.
            </p>
          </>
        ) : (
          <p className="text-xs text-ink-500">Đặt holdout lớn hơn 0% (và gửi tin cho ít nhất một nhóm) để đo phần đơn tăng thêm thật thay vì tin vào báo cáo của công cụ.</p>
        )}
      </section>
    </div>
  );
};
