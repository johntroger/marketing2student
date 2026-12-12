import React from 'react';
import { CalendarRange, Flag, Loader2, Lock, Play, Trophy } from 'lucide-react';
import { EVENT_MAP, LIVE_MODES, PLATFORMS, SHOCK_MAP } from '../../../services/ecomLive/presets';
import type { Outcome, Plan } from '../../../services/ecomLive/engine';
import { WAVES, WAVE_EVENTS, WAVE_LABELS, type CampaignResult, type OraclePlan, type WaveResult } from '../../../services/ecomLive/campaign';
import { XYChart } from '../budget/charts';
import { fmtM, fmtNum, fmtPct } from '../budget/format';

export interface EcomCampaignState {
  seed: number;
  noiseSeed: number;
  shocks: string[];
  decisions: Plan[];
}

export interface EcomCampaignReport {
  expected: CampaignResult;
  realized: CampaignResult;
  oracle: OraclePlan;
  zeroM: number;
  grade: string;
  score: number;
  rewardVne: number;
}

const planSummary = (p: Plan) =>
  `${PLATFORMS[p.platform].shortVi} • giảm ${p.flashPct}%+${p.voucherPct}% • QC ${fmtM(p.adsM)} • KOC ${p.affiliatePct}% • ${LIVE_MODES[p.liveMode].titleVi}${
    p.liveMode === 'inhouse' ? ` ${p.liveHours}h` : ''
  } • nhập ${fmtNum(p.stockUnits)}`;

const WaveRow: React.FC<{ w: WaveResult }> = ({ w }) => (
  <tr>
    <td className="py-2 pr-2 font-bold">{w.label}</td>
    <td className="py-2 px-2">{SHOCK_MAP[w.shockId]?.titleVi}</td>
    <td className="py-2 px-2 text-right tabular-nums">{fmtM(w.outcome.gmvM)}</td>
    <td className="py-2 px-2 text-right tabular-nums">{fmtPct(w.outcome.returnRate * 100, 1)}</td>
    <td className="py-2 px-2 text-right tabular-nums">{fmtNum(w.outcome.leftoverUnits)}</td>
    <td className="py-2 px-2 text-right tabular-nums">{w.outcome.nextState.rating.toFixed(2)}★</td>
    <td className={`py-2 pl-2 text-right tabular-nums font-bold ${w.outcome.profitM >= 0 ? 'text-emerald-700' : 'text-rose-600'}`}>{fmtM(w.outcome.profitM, 1)}</td>
  </tr>
);

export const EcomCampaignPanel: React.FC<{
  campaign: EcomCampaignState | null;
  history: CampaignResult | null;
  preview: Outcome | null;
  intelUnlocked: boolean;
  computing: boolean;
  report: EcomCampaignReport | null;
  onStart: () => void;
  onCommit: () => void;
}> = ({ campaign, history, preview, intelUnlocked, computing, report, onStart, onCommit }) => {
  const wIndex = campaign ? campaign.decisions.length : 0;
  const active = campaign !== null && wIndex < WAVES;

  if (computing) {
    return (
      <div className="bg-white rounded-2xl shadow-soft border border-slate-200 p-8 flex items-center justify-center gap-2 text-sm font-semibold text-ink-700">
        <Loader2 className="w-4 h-4 animate-spin" /> Đang chạy 4 đợt sale và tính kế hoạch tham chiếu…
      </div>
    );
  }

  if (!active && !report) {
    return (
      <div className="bg-white rounded-2xl shadow-soft border border-slate-200 p-6 space-y-4">
        <h3 className="text-sm font-extrabold text-ink-900 flex items-center gap-2">
          <CalendarRange className="w-4 h-4 text-brand-600" />
          Mùa Mega Sale: 9.9 → 10.10 → 11.11 → 12.12
        </h3>
        <ul className="text-xs text-ink-700 space-y-1.5 list-disc pl-5 leading-relaxed">
          <li>Mỗi đợt bạn chọn sàn, mức giảm giá, quảng cáo, hoa hồng KOC, phương án livestream, mức đầu tư vận hành và số hàng nhập rồi bấm Chốt.</li>
          <li>Mỗi đợt có một biến cố: sàn tăng phí, đối thủ phá giá, khủng hoảng KOL, thuật toán ưu tiên LIVE, nghẽn vận chuyển…</li>
          <li>Các đợt nối nhau: hàng thừa chuyển sang đợt sau (lưu kho 3%), tỷ lệ hoàn hủy kéo điểm đánh giá shop lên xuống, livestream tích lũy người theo dõi.</li>
          <li>Sau 12.12 toàn bộ hàng tồn phải xả với giá bằng 50% giá vốn.</li>
          <li>
            Điểm = phần lợi nhuận bạn tạo thêm so với “không làm khuyến mãi gì”, chia cho phần kế hoạch tham chiếu tạo được. Kết quả thực tế có cầu dao động ±15%.
          </li>
        </ul>
        <button
          type="button"
          onClick={onStart}
          className="px-4 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold inline-flex items-center gap-1.5"
        >
          <Play className="w-3.5 h-3.5" /> Khởi chạy mùa sale (-20 VNE)
        </button>
      </div>
    );
  }

  if (active && campaign) {
    const event = EVENT_MAP[WAVE_EVENTS[wIndex]];
    const shock = SHOCK_MAP[campaign.shocks[wIndex]];
    return (
      <div className="space-y-5">
        <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-sm font-extrabold text-ink-900">
              {WAVE_LABELS[wIndex]} / {WAVES}: {shock.titleVi}
            </h3>
            <button
              type="button"
              onClick={onCommit}
              className="px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold inline-flex items-center gap-1.5"
            >
              <Flag className="w-3.5 h-3.5" />
              {wIndex < WAVES - 1 ? `Chốt ${WAVE_LABELS[wIndex]}` : 'Chốt 12.12 và tổng kết'}
            </button>
          </div>
          <p className="text-xs text-ink-600 leading-relaxed">
            <b>{event.titleVi}:</b> {event.descVi} <b>Biến cố:</b> {shock.descVi} {shock.lessonVi && <i>{shock.lessonVi}</i>}
          </p>
          {preview && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
              <div className="rounded-xl border border-slate-200 p-3">
                <div className="text-ink-500">Dự báo lợi nhuận đợt</div>
                <div className={`text-lg font-black tabular-nums ${preview.profitM >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>{fmtM(preview.profitM, 1)}</div>
              </div>
              <div className="rounded-xl border border-slate-200 p-3">
                <div className="text-ink-500">GMV dự báo</div>
                <div className="text-lg font-black tabular-nums">{fmtM(preview.gmvM)}</div>
              </div>
              <div className="rounded-xl border border-slate-200 p-3">
                <div className="text-ink-500">Hàng có sẵn / cầu kỳ vọng</div>
                <div className="text-lg font-black tabular-nums">
                  {fmtNum(preview.availableUnits)} / {fmtNum(preview.demandUnits)}
                </div>
              </div>
              <div className="rounded-xl border border-slate-200 p-3">
                <div className="text-ink-500">Điểm shop đầu đợt</div>
                <div className="text-lg font-black tabular-nums">{(history?.finalState.rating ?? 4.7).toFixed(2)}★</div>
              </div>
            </div>
          )}
          <div className="text-[11px] text-ink-500">
            Lịch biến cố:{' '}
            {campaign.shocks.map((id, i) => (
              <span key={i} className={`mr-2 ${i === wIndex ? 'font-bold text-ink-900' : ''}`}>
                {WAVE_LABELS[i]}: {i <= wIndex || intelUnlocked ? SHOCK_MAP[id].titleVi : <Lock className="inline w-3 h-3" />}
              </span>
            ))}
            {!intelUnlocked && <span>(mua Nghiên cứu thị trường để xem trước)</span>}
          </div>
        </section>
        {history && history.waves.length > 0 && (
          <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-3">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900">Kết quả thực tế các đợt đã chốt</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left [&_td]:whitespace-nowrap [&_th]:whitespace-nowrap min-w-[620px]">
                <thead>
                  <tr className="border-b border-slate-200 text-ink-500">
                    <th className="py-2 pr-2">Đợt</th>
                    <th className="py-2 px-2">Biến cố</th>
                    <th className="py-2 px-2 text-right">GMV</th>
                    <th className="py-2 px-2 text-right">Hoàn hủy</th>
                    <th className="py-2 px-2 text-right">Tồn chuyển đợt sau</th>
                    <th className="py-2 px-2 text-right">Điểm shop</th>
                    <th className="py-2 pl-2 text-right">Lợi nhuận</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {history.waves.map((w) => (
                    <WaveRow key={w.label} w={w} />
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
  const sw = report.expected.waves;
  const ow = report.oracle.result.waves;
  let cs = 0;
  let co = 0;
  const cumStudent = sw.map((w, i) => ({ x: i + 1, y: (cs += w.outcome.profitM) }));
  const cumOracle = ow.map((w, i) => ({ x: i + 1, y: (co += w.outcome.profitM) }));
  return (
    <div className="space-y-5">
      <section className="bg-white rounded-2xl shadow-soft border border-amber-200 p-5 space-y-3">
        <h3 className="text-sm font-extrabold text-ink-900 flex items-center gap-2">
          <Trophy className="w-4 h-4 text-amber-500" />
          Tổng kết mùa sale: hạng {report.grade} ({report.score}/100)
          {report.rewardVne > 0 ? ` • +${report.rewardVne} VNE` : ''}
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="rounded-xl border border-slate-200 p-3">
            <div className="text-ink-500">Lợi nhuận của bạn (4 đợt, sau xả kho)</div>
            <div className="text-lg font-black tabular-nums text-brand-600">{fmtM(report.expected.totalM)}</div>
            <div className="text-[10.5px] text-ink-500">
              GMV {fmtM(report.expected.gmvM)} • thực tế có nhiễu: {fmtM(report.realized.totalM)}
            </div>
          </div>
          <div className="rounded-xl border border-slate-200 p-3">
            <div className="text-ink-500">Kế hoạch tham chiếu</div>
            <div className="text-lg font-black tabular-nums text-emerald-600">{fmtM(report.oracle.result.totalM)}</div>
            <div className="text-[10.5px] text-ink-500">GMV {fmtM(report.oracle.result.gmvM)}</div>
          </div>
          <div className="rounded-xl border border-slate-200 p-3">
            <div className="text-ink-500">Không khuyến mãi, không quảng cáo</div>
            <div className="text-lg font-black tabular-nums text-ink-700">{fmtM(report.zeroM)}</div>
          </div>
        </div>
        <XYChart
          title="Lợi nhuận tích lũy qua các đợt"
          series={[
            { name: 'Của bạn', color: '#2563eb', points: [{ x: 0, y: 0 }, ...cumStudent] },
            { name: 'Tham chiếu', color: '#059669', dashed: true, points: [{ x: 0, y: 0 }, ...cumOracle] },
          ]}
          xLabel="Đợt"
          yLabel="Triệu đ"
          height={200}
        />
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left [&_td]:whitespace-nowrap [&_th]:whitespace-nowrap min-w-[720px]">
            <thead>
              <tr className="border-b border-slate-200 text-ink-500">
                <th className="py-2 pr-2">Đợt</th>
                <th className="py-2 px-2">Biến cố</th>
                <th className="py-2 px-2 text-right">Của bạn</th>
                <th className="py-2 px-2 text-right">Tham chiếu</th>
                <th className="py-2 pl-2">Tham chiếu đã làm gì</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {sw.map((w, i) => (
                <tr key={w.label}>
                  <td className="py-2 pr-2 font-bold">{w.label}</td>
                  <td className="py-2 px-2">{SHOCK_MAP[w.shockId]?.titleVi}</td>
                  <td className="py-2 px-2 text-right tabular-nums">{fmtM(w.outcome.profitM, 1)}</td>
                  <td className="py-2 px-2 text-right tabular-nums">{fmtM(ow[i]?.outcome.profitM ?? 0, 1)}</td>
                  <td className="py-2 pl-2 text-[11px] text-ink-600">{ow[i] ? planSummary(ow[i].plan) : '–'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-[11px] text-ink-600 leading-relaxed">
          Kế hoạch tham chiếu tối ưu từng đòn bẩy ở đầu mỗi đợt khi đã biết biến cố, rồi tinh chỉnh theo lợi nhuận cả mùa (tồn kho, điểm shop, người theo
          dõi). Đây là mốc mạnh nhưng không phải tối ưu tuyệt đối: bạn có thể vượt nó.
        </p>
        <button
          type="button"
          onClick={onStart}
          className="px-4 py-2 rounded-xl border border-slate-200 hover:border-brand-500 text-xs font-bold text-ink-700 inline-flex items-center gap-1.5"
        >
          <Play className="w-3.5 h-3.5" /> Chơi lại mùa sale mới (-20 VNE)
        </button>
      </section>
    </div>
  );
};
