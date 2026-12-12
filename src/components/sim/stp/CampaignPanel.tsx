import React from 'react';
import { CalendarRange, Flag, Loader2, Lock, Play, Trophy } from 'lucide-react';
import { EVENT_MAP, eventText, TARGET_MODES, type IndustryModel } from '../../../services/stp4p/presets';
import type { Outcome, Plan } from '../../../services/stp4p/engine';
import { QUARTERS, QUARTER_LABELS, type CampaignResult, type CampaignSetup, type OraclePlan } from '../../../services/stp4p/campaign';
import { XYChart } from '../budget/charts';
import { fmtM, fmtPct, fmtVnd } from '../budget/format';

export interface StpCampaignState {
  seed: number;
  noiseSeed: number;
  setup: CampaignSetup;
  plans: Plan[];
}

export interface StpCampaignReport {
  expected: CampaignResult;
  realized: CampaignResult;
  oracle: OraclePlan;
  baseM: number;
  grade: string;
  score: number;
  rewardVne: number;
}

export const planSummary = (ind: IndustryModel, p: Plan) => {
  const who =
    p.targeting === 'mass'
      ? 'Đại trà'
      : p.targeting === 'focus'
        ? ind.segments[p.primary].titleVi
        : `${ind.segments[p.primary].titleVi} + ${ind.segments[p.secondary].titleVi}`;
  return `${who} • vị trí (${p.pos[0]}; ${p.pos[1]}) • ${fmtVnd(p.priceVnd)} • phủ ${p.cov.trad}/${p.cov.modern}/${p.cov.online}% • QC ${fmtM(p.promoM)}`;
};

export const StpCampaignPanel: React.FC<{
  ind: IndustryModel;
  campaign: StpCampaignState | null;
  history: CampaignResult | null;
  preview: Outcome | null;
  intelUnlocked: boolean;
  computing: boolean;
  report: StpCampaignReport | null;
  onStart: () => void;
  onCommit: () => void;
}> = ({ ind, campaign, history, preview, intelUnlocked, computing, report, onStart, onCommit }) => {
  const qIndex = campaign ? campaign.plans.length : 0;
  const active = campaign !== null && qIndex < QUARTERS;

  if (computing) {
    return (
      <div className="bg-white rounded-2xl shadow-soft border border-slate-200 p-8 flex items-center justify-center gap-2 text-sm font-semibold text-ink-700">
        <Loader2 className="w-4 h-4 animate-spin" /> Đang chạy 4 quý và tính kế hoạch tham chiếu…
      </div>
    );
  }

  if (!active && !report) {
    return (
      <div className="bg-white rounded-2xl shadow-soft border border-slate-200 p-6 space-y-4">
        <h3 className="text-sm font-extrabold text-ink-900 flex items-center gap-2">
          <CalendarRange className="w-4 h-4 text-brand-600" />
          Chiến dịch tái định vị 4 quý: {ind.brandVi}
        </h3>
        <p className="text-xs text-ink-700 leading-relaxed">{ind.storyVi}</p>
        <ul className="text-xs text-ink-700 space-y-1.5 list-disc pl-5 leading-relaxed">
          <li>Mỗi quý bạn chọn mục tiêu, vị trí sản phẩm, giá, độ phủ kênh và truyền thông rồi bấm Chốt.</li>
          <li>
            Nhận thức không đổi ngay: khách chỉ dần nhận ra sản phẩm mới, nhanh hơn khi truyền thông đủ mạnh và tập trung. Nhận biết cũng tích lũy dần qua các quý. Đổi công thức
            hay thiết kế tốn chi phí một lần.
          </li>
          <li>Mỗi quý có một biến cố: mùa cao điểm, đối thủ giảm giá, hàng bắt chước, giá nguyên liệu, xu hướng mới, phí kênh tăng… Một số biến cố giữ tác động tới cuối chiến dịch.</li>
          <li>Đối thủ phản ứng: nếu bạn vượt họ ở phân khúc sân nhà với thị phần trên 15%, họ giảm giá 7% từ quý sau.</li>
          <li>
            Điểm = phần giá trị (lợi nhuận 4 quý + giá trị vị thế thương hiệu cuối kỳ) bạn tạo thêm so với giữ nguyên chiến lược cũ, chia cho phần kế hoạch tham chiếu tạo được.
          </li>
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
    const ev = EVENT_MAP[campaign.setup.events[qIndex]];
    const lastReactions = history?.quarters[history.quarters.length - 1]?.reactions ?? [];
    return (
      <div className="space-y-5">
        <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-sm font-extrabold text-ink-900">
              {QUARTER_LABELS[qIndex]} / {QUARTERS}: {ev.titleVi}
            </h3>
            <button
              type="button"
              onClick={onCommit}
              className="px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold inline-flex items-center gap-1.5"
            >
              <Flag className="w-3.5 h-3.5" />
              {qIndex < QUARTERS - 1 ? `Chốt ${QUARTER_LABELS[qIndex]}` : 'Chốt quý 4 và tổng kết'}
            </button>
          </div>
          <p className="text-xs text-ink-600 leading-relaxed">
            {eventText(ind, ev.descVi)} <i>{ev.lessonVi}</i>
          </p>
          {lastReactions.length > 0 && (
            <div className="rounded-xl bg-amber-50 border border-amber-200 p-3 text-xs text-amber-900">
              Đối thủ phản ứng sau quý trước: {lastReactions.map((r) => `${r.competitor} giảm giá 7% để giữ ${r.segment.toLowerCase()}`).join('; ')}.
            </div>
          )}
          {preview && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
              <div className="rounded-xl border border-slate-200 p-3">
                <div className="text-ink-500">Dự báo lợi nhuận quý</div>
                <div className={`text-lg font-black tabular-nums ${preview.profitM >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>{fmtM(preview.profitM)}</div>
              </div>
              <div className="rounded-xl border border-slate-200 p-3">
                <div className="text-ink-500">Thị phần giá trị</div>
                <div className="text-lg font-black tabular-nums">{fmtPct(preview.valueSharePct, 1)}</div>
              </div>
              <div className="rounded-xl border border-slate-200 p-3">
                <div className="text-ink-500">Khách nhận thức bạn ở</div>
                <div className="text-lg font-black tabular-nums">
                  ({preview.perceived[0].toFixed(1)}; {preview.perceived[1].toFixed(1)})
                </div>
              </div>
              <div className="rounded-xl border border-slate-200 p-3">
                <div className="text-ink-500">Chi phí đổi sản phẩm</div>
                <div className={`text-lg font-black tabular-nums ${preview.reformM > 0 ? 'text-rose-600' : ''}`}>{fmtM(preview.reformM)}</div>
              </div>
            </div>
          )}
          <div className="text-[11px] text-ink-500">
            Lịch biến cố:{' '}
            {campaign.setup.events.map((id, i) => (
              <span key={i} className={`mr-2 ${i === qIndex ? 'font-bold text-ink-900' : ''}`}>
                {QUARTER_LABELS[i]}: {i <= qIndex || intelUnlocked ? EVENT_MAP[id].titleVi : <Lock className="inline w-3 h-3" />}
              </span>
            ))}
            {!intelUnlocked && <span>(mua Nghiên cứu thị trường để xem trước)</span>}
          </div>
        </section>
        {history && history.quarters.length > 0 && (
          <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-3">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900">Kết quả thực tế các quý đã chốt</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left [&_td]:whitespace-nowrap [&_th]:whitespace-nowrap min-w-[700px]">
                <thead>
                  <tr className="border-b border-slate-200 text-ink-500">
                    <th className="py-2 pr-2">Quý</th>
                    <th className="py-2 px-2">Biến cố</th>
                    <th className="py-2 px-2 text-right">Nhận thức (x; y)</th>
                    <th className="py-2 px-2 text-right">Nhận biết TB</th>
                    <th className="py-2 px-2 text-right">Thị phần giá trị</th>
                    <th className="py-2 pl-2 text-right">Lợi nhuận</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {history.quarters.map((q) => (
                    <tr key={q.label}>
                      <td className="py-2 pr-2 font-bold">{q.label}</td>
                      <td className="py-2 px-2">{EVENT_MAP[q.eventId].titleVi}</td>
                      <td className="py-2 px-2 text-right tabular-nums">
                        ({q.outcome.perceived[0].toFixed(1)}; {q.outcome.perceived[1].toFixed(1)})
                      </td>
                      <td className="py-2 px-2 text-right tabular-nums">{fmtPct((q.outcome.rows.reduce((a, r) => a + r.awareness, 0) / q.outcome.rows.length) * 100)}</td>
                      <td className="py-2 px-2 text-right tabular-nums">{fmtPct(q.outcome.valueSharePct, 1)}</td>
                      <td className={`py-2 pl-2 text-right tabular-nums font-bold ${q.outcome.profitM >= 0 ? '' : 'text-rose-600'}`}>{fmtM(q.outcome.profitM)}</td>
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
  const sq = report.expected.quarters;
  const oq = report.oracle.result.quarters;
  let cs = 0;
  let co = 0;
  const cumStudent = sq.map((q, i) => ({ x: i + 1, y: (cs += q.outcome.profitM) }));
  const cumOracle = oq.map((q, i) => ({ x: i + 1, y: (co += q.outcome.profitM) }));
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
            <div className="text-ink-500">Giá trị của bạn (lợi nhuận + vị thế cuối kỳ)</div>
            <div className="text-lg font-black tabular-nums text-brand-600">{fmtM(report.expected.valueM)}</div>
            <div className="text-[10.5px] text-ink-500">
              Vị thế cuối kỳ {fmtM(report.expected.terminalM)} • thực tế có nhiễu thị trường: {fmtM(report.realized.valueM)}
            </div>
          </div>
          <div className="rounded-xl border border-slate-200 p-3">
            <div className="text-ink-500">Kế hoạch tham chiếu</div>
            <div className="text-lg font-black tabular-nums text-emerald-600">{fmtM(report.oracle.result.valueM)}</div>
            <div className="text-[10.5px] text-ink-500">Vị thế cuối kỳ {fmtM(report.oracle.result.terminalM)}</div>
          </div>
          <div className="rounded-xl border border-slate-200 p-3">
            <div className="text-ink-500">Giữ nguyên chiến lược cũ</div>
            <div className="text-lg font-black tabular-nums text-ink-700">{fmtM(report.baseM)}</div>
          </div>
        </div>
        <XYChart
          title="Lợi nhuận tích lũy qua các quý"
          series={[
            { name: 'Của bạn', color: '#2563eb', points: [{ x: 0, y: 0 }, ...cumStudent] },
            { name: 'Tham chiếu', color: '#059669', dashed: true, points: [{ x: 0, y: 0 }, ...cumOracle] },
          ]}
          xLabel="Quý"
          yLabel="Triệu đ"
          zeroLine
          height={200}
        />
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left [&_td]:whitespace-nowrap [&_th]:whitespace-nowrap min-w-[820px]">
            <thead>
              <tr className="border-b border-slate-200 text-ink-500">
                <th className="py-2 pr-2">Quý</th>
                <th className="py-2 px-2">Biến cố</th>
                <th className="py-2 px-2 text-right">Của bạn</th>
                <th className="py-2 px-2 text-right">Tham chiếu</th>
                <th className="py-2 pl-2">Tham chiếu đã làm gì</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {sq.map((q, i) => (
                <tr key={q.label}>
                  <td className="py-2 pr-2 font-bold">{q.label}</td>
                  <td className="py-2 px-2">{EVENT_MAP[q.eventId].titleVi}</td>
                  <td className="py-2 px-2 text-right tabular-nums">{fmtM(q.outcome.profitM)}</td>
                  <td className="py-2 px-2 text-right tabular-nums">{fmtM(oq[i]?.outcome.profitM ?? 0)}</td>
                  <td className="py-2 pl-2 text-[11px] text-ink-600 !whitespace-normal min-w-[360px]">
                    {oq[i] ? `${TARGET_MODES[oq[i].plan.targeting].titleVi}: ${planSummary(ind, oq[i].plan)}` : '–'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-[11px] text-ink-600 leading-relaxed">
          Kế hoạch tham chiếu biết trước mọi biến cố và tối ưu từng quý theo giá trị cả chiến dịch. Đây là mốc mạnh nhưng không phải tối ưu tuyệt đối. Điểm tính trên kết quả không
          nhiễu để may rủi của thị trường không ảnh hưởng tới hạng.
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
