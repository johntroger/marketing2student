import React from 'react';
import { CalendarRange, FlaskConical, Flag, Loader2, Lock, Play, Trophy } from 'lucide-react';
import { AB_VARIANTS, CHANNELS, EVENT_MAP, SEGMENTS, SEGMENT_IDS } from '../../../services/crmRetention/presets';
import type { MonthOutcome, Plan } from '../../../services/crmRetention/engine';
import { MONTHS, MONTH_LABELS, type CampaignResult, type CampaignSetup, type MonthDecision, type OraclePlan } from '../../../services/crmRetention/campaign';
import { XYChart } from '../budget/charts';
import { fmtM, fmtNum, fmtPct } from '../budget/format';

export interface CrmCampaignState {
  seed: number;
  noiseSeed: number;
  setup: CampaignSetup;
  decisions: MonthDecision[];
}

export interface CrmCampaignReport {
  expected: CampaignResult;
  realized: CampaignResult;
  graded: CampaignResult;
  oracle: OraclePlan;
  zeroM: number;
  grade: string;
  score: number;
  rewardVne: number;
}

export const planSummary = (p: Plan) =>
  SEGMENT_IDS.map((s) => {
    const sp = p.segments[s];
    const name = SEGMENTS[s].titleVi.split(' ')[0];
    return sp.freq === 0 ? `${name}: không gửi` : `${name}: ${CHANNELS[sp.channel].titleVi} ${sp.freq}×${sp.voucherPct ? ` −${sp.voucherPct}%` : ''}`;
  }).join(' • ') + (p.automation ? ' • automation' : '');

const variantTitle = (id: string) => AB_VARIANTS.find((v) => v.id === id)?.titleVi ?? id;

export const CrmCampaignPanel: React.FC<{
  campaign: CrmCampaignState | null;
  history: CampaignResult | null;
  preview: MonthOutcome | null;
  intelUnlocked: boolean;
  computing: boolean;
  report: CrmCampaignReport | null;
  pendingShip: boolean | null;
  onStart: () => void;
  onCommit: () => void;
  onOpenAb: () => void;
}> = ({ campaign, history, preview, intelUnlocked, computing, report, pendingShip, onStart, onCommit, onOpenAb }) => {
  const mIndex = campaign ? campaign.decisions.length : 0;
  const active = campaign !== null && mIndex < MONTHS;

  if (computing) {
    return (
      <div className="bg-white rounded-2xl shadow-soft border border-slate-200 p-8 flex items-center justify-center gap-2 text-sm font-semibold text-ink-700">
        <Loader2 className="w-4 h-4 animate-spin" /> Đang chạy 6 tháng và tính kế hoạch tham chiếu…
      </div>
    );
  }

  if (!active && !report) {
    return (
      <div className="bg-white rounded-2xl shadow-soft border border-slate-200 p-6 space-y-4">
        <h3 className="text-sm font-extrabold text-ink-900 flex items-center gap-2">
          <CalendarRange className="w-4 h-4 text-brand-600" />
          Chiến dịch giữ chân 6 tháng
        </h3>
        <ul className="text-xs text-ink-700 space-y-1.5 list-disc pl-5 leading-relaxed">
          <li>Mỗi tháng bạn đặt kịch bản cho 5 nhóm RFM (kênh, tần suất, voucher), bật hay tắt automation rồi bấm Chốt.</li>
          <li>Mỗi tháng có một bối cảnh: mùa Tết, Mega Sale, giá ZNS tăng, đối thủ ra chương trình thành viên, siết tin rác, Gmail siết xác thực…</li>
          <li>Các tháng nối nhau: khách chuyển nhóm theo việc có mua hay không, khách đã chặn kênh không quay lại, voucher dày làm khách quen chờ mã.</li>
          <li>Tháng 2 và tháng 4 có một mẫu tin mới cần A/B test. Đọc kết quả ở tab A/B test rồi quyết định triển khai B hay giữ A; B tốt hay xấu thật sẽ ảnh hưởng mọi tháng sau.</li>
          <li>Điểm = phần giá trị (lợi nhuận 6 tháng + giá trị tệp khách cuối kỳ) bạn tạo thêm so với “không làm CRM”, chia cho phần kế hoạch tham chiếu tạo được. Holdout không bị trừ điểm.</li>
        </ul>
        <button
          type="button"
          onClick={onStart}
          className="px-4 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold inline-flex items-center gap-1.5"
        >
          <Play className="w-3.5 h-3.5" /> Khởi chạy chiến dịch (-20 VNE)
        </button>
      </div>
    );
  }

  if (active && campaign) {
    const ev = EVENT_MAP[campaign.setup.events[mIndex]];
    const ab = campaign.setup.ab.find((a) => a.month === mIndex);
    const blocked = ab !== undefined && pendingShip === null;
    return (
      <div className="space-y-5">
        <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-sm font-extrabold text-ink-900">
              {MONTH_LABELS[mIndex]} / {MONTHS}: {ev.titleVi}
            </h3>
            <button
              type="button"
              onClick={onCommit}
              disabled={blocked}
              className="px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 disabled:opacity-50 text-white text-xs font-bold inline-flex items-center gap-1.5"
            >
              <Flag className="w-3.5 h-3.5" />
              {mIndex < MONTHS - 1 ? `Chốt ${MONTH_LABELS[mIndex]}` : 'Chốt tháng 6 và tổng kết'}
            </button>
          </div>
          <p className="text-xs text-ink-600 leading-relaxed">
            {ev.descVi} {ev.lessonVi && <i>{ev.lessonVi}</i>}
          </p>
          {ab && (
            <div className="rounded-xl bg-brand-50 border border-brand-200 p-3 text-xs text-brand-900 flex flex-wrap items-center justify-between gap-2">
              <span>
                <FlaskConical className="inline w-3.5 h-3.5 mr-1" />
                Tháng này cần quyết định mẫu tin mới: <b>{variantTitle(ab.variantId)}</b>.{' '}
                {pendingShip === null ? 'Chưa quyết định.' : pendingShip ? 'Bạn chọn triển khai B.' : 'Bạn chọn giữ A.'}
              </span>
              <button type="button" onClick={onOpenAb} className="px-3 py-1.5 rounded-lg bg-brand-600 text-white text-[11px] font-bold">
                Mở tab A/B test
              </button>
            </div>
          )}
          {preview && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
              <div className="rounded-xl border border-slate-200 p-3">
                <div className="text-ink-500">Dự báo lợi nhuận góp tháng</div>
                <div className="text-lg font-black tabular-nums text-emerald-600">{fmtM(preview.profitM, 1)}</div>
              </div>
              <div className="rounded-xl border border-slate-200 p-3">
                <div className="text-ink-500">Lãi tăng thêm nhờ CRM</div>
                <div className={`text-lg font-black tabular-nums ${preview.incProfitM >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>{fmtM(preview.incProfitM, 1)}</div>
              </div>
              <div className="rounded-xl border border-slate-200 p-3">
                <div className="text-ink-500">Khách đang hoạt động</div>
                <div className="text-lg font-black tabular-nums">{fmtNum(preview.activeCustomers)}</div>
              </div>
              <div className="rounded-xl border border-slate-200 p-3">
                <div className="text-ink-500">Chặn / hủy trong tháng</div>
                <div className={`text-lg font-black tabular-nums ${preview.optOutPct > 2.5 ? 'text-rose-600' : ''}`}>{fmtPct(preview.optOutPct, 1)}</div>
              </div>
            </div>
          )}
          <div className="text-[11px] text-ink-500">
            Lịch bối cảnh:{' '}
            {campaign.setup.events.map((id, i) => (
              <span key={i} className={`mr-2 ${i === mIndex ? 'font-bold text-ink-900' : ''}`}>
                {MONTH_LABELS[i]}: {i <= mIndex || intelUnlocked ? EVENT_MAP[id].titleVi : <Lock className="inline w-3 h-3" />}
              </span>
            ))}
            {!intelUnlocked && <span>(mua Nghiên cứu thị trường để xem trước)</span>}
          </div>
        </section>
        {history && history.months.length > 0 && (
          <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-3">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900">Kết quả thực tế các tháng đã chốt</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left [&_td]:whitespace-nowrap [&_th]:whitespace-nowrap min-w-[640px]">
                <thead>
                  <tr className="border-b border-slate-200 text-ink-500">
                    <th className="py-2 pr-2">Tháng</th>
                    <th className="py-2 px-2">Bối cảnh</th>
                    <th className="py-2 px-2 text-right">Khách hoạt động</th>
                    <th className="py-2 px-2 text-right">Chặn/hủy</th>
                    <th className="py-2 px-2 text-right">Lãi tăng thêm</th>
                    <th className="py-2 pl-2 text-right">Lợi nhuận góp</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {history.months.map((m) => (
                    <tr key={m.label}>
                      <td className="py-2 pr-2 font-bold">{m.label}</td>
                      <td className="py-2 px-2">
                        {EVENT_MAP[m.eventId].titleVi}
                        {m.ab ? ` • ${m.decision.ship ? 'triển khai B' : 'giữ A'}` : ''}
                      </td>
                      <td className="py-2 px-2 text-right tabular-nums">{fmtNum(m.outcome.activeCustomers)}</td>
                      <td className="py-2 px-2 text-right tabular-nums">{fmtPct(m.outcome.optOutPct, 1)}</td>
                      <td className={`py-2 px-2 text-right tabular-nums ${m.outcome.incProfitM >= 0 ? 'text-emerald-700' : 'text-rose-600'}`}>{fmtM(m.outcome.incProfitM, 1)}</td>
                      <td className="py-2 pl-2 text-right tabular-nums font-bold">{fmtM(m.outcome.profitM, 1)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}
      </div>
    );
  }

  if (!report) return null;
  const sm = report.graded.months;
  const om = report.oracle.result.months;
  let cs = 0;
  let co = 0;
  const cumStudent = sm.map((m, i) => ({ x: i + 1, y: (cs += m.outcome.profitM) }));
  const cumOracle = om.map((m, i) => ({ x: i + 1, y: (co += m.outcome.profitM) }));
  return (
    <div className="space-y-5">
      <section className="bg-white rounded-2xl shadow-soft border border-amber-200 p-5 space-y-3">
        <h3 className="text-sm font-extrabold text-ink-900 flex items-center gap-2">
          <Trophy className="w-4 h-4 text-amber-500" />
          Tổng kết chiến dịch: hạng {report.grade} ({report.score}/100)
          {report.rewardVne > 0 ? ` • +${report.rewardVne} VNE` : ''}
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="rounded-xl border border-slate-200 p-3">
            <div className="text-ink-500">Giá trị của bạn (lợi nhuận + tệp khách cuối kỳ)</div>
            <div className="text-lg font-black tabular-nums text-brand-600">{fmtM(report.graded.valueM)}</div>
            <div className="text-[10.5px] text-ink-500">
              Tệp khách cuối kỳ {fmtM(report.graded.equityEndM)} • thực tế có nhiễu và holdout: {fmtM(report.realized.valueM)}
            </div>
          </div>
          <div className="rounded-xl border border-slate-200 p-3">
            <div className="text-ink-500">Kế hoạch tham chiếu</div>
            <div className="text-lg font-black tabular-nums text-emerald-600">{fmtM(report.oracle.result.valueM)}</div>
            <div className="text-[10.5px] text-ink-500">Tệp khách cuối kỳ {fmtM(report.oracle.result.equityEndM)}</div>
          </div>
          <div className="rounded-xl border border-slate-200 p-3">
            <div className="text-ink-500">Không làm CRM</div>
            <div className="text-lg font-black tabular-nums text-ink-700">{fmtM(report.zeroM)}</div>
          </div>
        </div>
        <XYChart
          title="Lợi nhuận góp tích lũy qua các tháng"
          series={[
            { name: 'Của bạn', color: '#2563eb', points: [{ x: 0, y: 0 }, ...cumStudent] },
            { name: 'Tham chiếu', color: '#059669', dashed: true, points: [{ x: 0, y: 0 }, ...cumOracle] },
          ]}
          xLabel="Tháng"
          yLabel="Triệu đ"
          height={200}
        />
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left [&_td]:whitespace-nowrap [&_th]:whitespace-nowrap min-w-[760px]">
            <thead>
              <tr className="border-b border-slate-200 text-ink-500">
                <th className="py-2 pr-2">Tháng</th>
                <th className="py-2 px-2">Bối cảnh</th>
                <th className="py-2 px-2 text-right">Của bạn</th>
                <th className="py-2 px-2 text-right">Tham chiếu</th>
                <th className="py-2 pl-2">Tham chiếu đã làm gì</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {sm.map((m, i) => (
                <tr key={m.label}>
                  <td className="py-2 pr-2 font-bold">{m.label}</td>
                  <td className="py-2 px-2">{EVENT_MAP[m.eventId].titleVi}</td>
                  <td className="py-2 px-2 text-right tabular-nums">{fmtM(m.outcome.profitM, 1)}</td>
                  <td className="py-2 px-2 text-right tabular-nums">{fmtM(om[i]?.outcome.profitM ?? 0, 1)}</td>
                  <td className="py-2 pl-2 text-[11px] text-ink-600 !whitespace-normal min-w-[340px]">{om[i] ? planSummary(om[i].decision.plan) : '–'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="space-y-1 text-xs text-ink-700">
          {report.oracle.result.months
            .filter((m) => m.ab)
            .map((m) => {
              const mine = report.expected.months[m.ab!.month]?.decision.ship;
              const lift = m.ab!.trueLift;
              const right = mine === lift > 0;
              return (
                <p key={m.label}>
                  <b>{m.label}</b> – {variantTitle(m.ab!.variantId)}: tác động thật {lift > 0 ? '+' : ''}
                  {fmtPct(lift * 100)}. Bạn chọn {mine ? 'triển khai B' : 'giữ A'}:{' '}
                  <span className={right ? 'text-emerald-700 font-bold' : 'text-rose-600 font-bold'}>{right ? 'đúng' : lift === 0 ? 'không sai về lợi nhuận, nhưng kết luận B tốt hơn là dương tính giả' : 'sai'}</span>.
                </p>
              );
            })}
        </div>
        <p className="text-[11px] text-ink-600 leading-relaxed">
          Kế hoạch tham chiếu biết trước bối cảnh mọi tháng và tác động thật của từng mẫu tin, tối ưu từng nhóm theo giá trị cả chiến dịch. Đây là mốc mạnh nhưng không phải tối ưu
          tuyệt đối. Điểm tính trên phương án của bạn với holdout = 0% để không phạt việc đo lường.
        </p>
        <button
          type="button"
          onClick={onStart}
          className="px-4 py-2 rounded-xl border border-slate-200 hover:border-brand-500 text-xs font-bold text-ink-700 inline-flex items-center gap-1.5"
        >
          <Play className="w-3.5 h-3.5" /> Chơi lại chiến dịch mới (-20 VNE)
        </button>
      </section>
    </div>
  );
};
