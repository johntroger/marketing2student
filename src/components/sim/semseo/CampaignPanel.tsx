import React from 'react';
import { CalendarRange, Flag, Loader2, Lock, Play, Trophy } from 'lucide-react';
import { EVENT_MAP, type SeoIndustry } from '../../../services/semSeo/presets';
import {
  QUARTERS,
  QUARTER_LABELS,
  TAIL_MONTHS,
  type CampaignResult,
  type OraclePlan,
  type QuarterDecision,
  type QuarterResult,
} from '../../../services/semSeo/campaign';
import { XYChart } from '../budget/charts';
import { fmtM, fmtNum } from '../budget/format';

export interface SemCampaignState {
  seed: number;
  noiseSeed: number;
  calendar: string[];
  decisions: QuarterDecision[];
}

export interface SemCampaignReport {
  expected: CampaignResult;
  realized: CampaignResult;
  oracle: OraclePlan;
  zeroM: number;
  grade: string;
  score: number;
  rewardVne: number;
}

const QuarterRow: React.FC<{ q: QuarterResult }> = ({ q }) => (
  <tr>
    <td className="py-2 pr-2 font-bold">{q.label}</td>
    <td className="py-2 px-2">{EVENT_MAP[q.eventId]?.titleVi}</td>
    <td className="py-2 px-2 text-right tabular-nums">{fmtM(q.adSpendM)}</td>
    <td className="py-2 px-2 text-right tabular-nums">{fmtM(q.seoCostM + q.optCostM)}</td>
    <td className="py-2 px-2 text-right tabular-nums">{fmtNum(q.paidClicks)}</td>
    <td className="py-2 px-2 text-right tabular-nums">{fmtNum(q.orgClicks)}</td>
    <td className={`py-2 pl-2 text-right tabular-nums font-bold ${q.profitM >= 0 ? 'text-emerald-700' : 'text-rose-600'}`}>{fmtM(q.profitM)}</td>
  </tr>
);

export const SemCampaignPanel: React.FC<{
  ind: SeoIndustry;
  campaign: SemCampaignState | null;
  history: CampaignResult | null;
  preview: QuarterResult | null;
  intelUnlocked: boolean;
  computing: boolean;
  report: SemCampaignReport | null;
  onStart: () => void;
  onCommit: () => void;
}> = ({ ind, campaign, history, preview, intelUnlocked, computing, report, onStart, onCommit }) => {
  const qIndex = campaign ? campaign.decisions.length : 0;
  const active = campaign !== null && qIndex < QUARTERS;

  if (computing) {
    return (
      <div className="bg-white rounded-2xl shadow-soft border border-slate-200 p-8 flex items-center justify-center gap-2 text-sm font-semibold text-ink-700">
        <Loader2 className="w-4 h-4 animate-spin" /> Đang chạy 12 tháng và tính kế hoạch tham chiếu…
      </div>
    );
  }

  if (!active && !report) {
    return (
      <div className="bg-white rounded-2xl shadow-soft border border-slate-200 p-6 space-y-4">
        <h3 className="text-sm font-extrabold text-ink-900 flex items-center gap-2">
          <CalendarRange className="w-4 h-4 text-brand-600" />
          Chiến dịch Search 4 quý (12 tháng)
        </h3>
        <ul className="text-xs text-ink-700 space-y-1.5 list-disc pl-5 leading-relaxed">
          <li>Mỗi quý bạn chỉnh giá thầu, đối sánh, ngân sách, chất lượng quảng cáo và kế hoạch SEO/GEO rồi bấm Chốt.</li>
          <li>Mỗi quý có một biến cố: đối thủ đấu thầu thương hiệu, Core Update, AI Overviews mở rộng, cuộc chiến CPC; Quý 4 là mùa cao điểm.</li>
          <li>Đối thủ phản ứng: nếu bạn chiếm vị trí 1 quá lâu, họ tăng giá thầu ở quý sau.</li>
          <li>SEO tích lũy qua các quý; sau quý 4 độ uy tín bạn xây được còn tạo lợi nhuận thêm {TAIL_MONTHS} tháng và được tính vào điểm.</li>
          <li>Điểm = phần lợi nhuận bạn tạo thêm so với “không làm gì”, chia cho phần mà kế hoạch tham chiếu tạo được. Kết quả thực tế có nhiễu ±8%.</li>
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
    const event = EVENT_MAP[campaign.calendar[qIndex]];
    return (
      <div className="space-y-5">
        <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-sm font-extrabold text-ink-900">
              {QUARTER_LABELS[qIndex]} / {QUARTERS}: {event.titleVi}
            </h3>
            <button
              type="button"
              onClick={onCommit}
              className="px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold inline-flex items-center gap-1.5"
            >
              <Flag className="w-3.5 h-3.5" />
              {qIndex < QUARTERS - 1 ? `Chốt ${QUARTER_LABELS[qIndex]}` : 'Chốt Quý 4 và tổng kết'}
            </button>
          </div>
          <p className="text-xs text-ink-600 leading-relaxed">
            {event.descVi} <i>{event.lessonVi}</i>
          </p>
          {preview && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
              <div className="rounded-xl border border-slate-200 p-3">
                <div className="text-ink-500">Dự báo lợi nhuận quý</div>
                <div className={`text-lg font-black tabular-nums ${preview.profitM >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                  {fmtM(preview.profitM)}
                </div>
              </div>
              <div className="rounded-xl border border-slate-200 p-3">
                <div className="text-ink-500">Chi quảng cáo quý</div>
                <div className="text-lg font-black tabular-nums">{fmtM(preview.adSpendM)}</div>
              </div>
              <div className="rounded-xl border border-slate-200 p-3">
                <div className="text-ink-500">Click trả phí / tự nhiên</div>
                <div className="text-lg font-black tabular-nums">
                  {fmtNum(preview.paidClicks)} / <span className="text-emerald-600">{fmtNum(preview.orgClicks)}</span>
                </div>
              </div>
              <div className="rounded-xl border border-slate-200 p-3">
                <div className="text-ink-500">{ind.convLabel[0].toUpperCase() + ind.convLabel.slice(1)}</div>
                <div className="text-lg font-black tabular-nums">{fmtNum(preview.conversions)}</div>
              </div>
            </div>
          )}
          <div className="text-[11px] text-ink-500">
            Lịch biến cố:{' '}
            {campaign.calendar.map((id, i) => (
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
              <table className="w-full text-xs text-left [&_td]:whitespace-nowrap [&_th]:whitespace-nowrap min-w-[640px]">
                <thead>
                  <tr className="border-b border-slate-200 text-ink-500">
                    <th className="py-2 pr-2">Quý</th>
                    <th className="py-2 px-2">Bối cảnh</th>
                    <th className="py-2 px-2 text-right">Chi QC</th>
                    <th className="py-2 px-2 text-right">SEO & tối ưu</th>
                    <th className="py-2 px-2 text-right">Click trả phí</th>
                    <th className="py-2 px-2 text-right">Click tự nhiên</th>
                    <th className="py-2 pl-2 text-right">Lợi nhuận</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {history.quarters.map((q) => (
                    <QuarterRow key={q.label} q={q} />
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
  const studentQ = report.expected.quarters;
  const oracleQ = report.oracle.result.quarters;
  let cs = 0;
  let co = 0;
  const cumStudent = studentQ.map((q, i) => ({ x: i + 1, y: (cs += q.profitM) }));
  const cumOracle = oracleQ.map((q, i) => ({ x: i + 1, y: (co += q.profitM) }));
  const oSeo = report.oracle.decisions[0]?.seo;
  const oPaid = report.oracle.decisions[0]?.paid;
  return (
    <div className="space-y-5">
      <section className="bg-white rounded-2xl shadow-soft border border-amber-200 p-5 space-y-3">
        <h3 className="text-sm font-extrabold text-ink-900 flex items-center gap-2">
          <Trophy className="w-4 h-4 text-amber-500" />
          Tổng kết: hạng {report.grade} ({report.score}/100)
          {report.rewardVne > 0 ? ` • +${report.rewardVne} VNE` : ''}
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="rounded-xl border border-slate-200 p-3">
            <div className="text-ink-500">Giá trị của bạn (12 tháng + {TAIL_MONTHS} tháng đuôi)</div>
            <div className="text-lg font-black tabular-nums text-brand-600">{fmtM(report.expected.totalM)}</div>
            <div className="text-[10.5px] text-ink-500">Thực tế có nhiễu: {fmtM(report.realized.totalM)}</div>
          </div>
          <div className="rounded-xl border border-slate-200 p-3">
            <div className="text-ink-500">Kế hoạch tham chiếu</div>
            <div className="text-lg font-black tabular-nums text-emerald-600">{fmtM(report.oracle.result.totalM)}</div>
          </div>
          <div className="rounded-xl border border-slate-200 p-3">
            <div className="text-ink-500">Không quảng cáo, không SEO</div>
            <div className="text-lg font-black tabular-nums text-ink-700">{fmtM(report.zeroM)}</div>
          </div>
        </div>
        <XYChart
          title="Lợi nhuận tích lũy theo quý (chưa tính phần đuôi)"
          series={[
            { name: 'Của bạn', color: '#2563eb', points: [{ x: 0, y: 0 }, ...cumStudent] },
            { name: 'Tham chiếu', color: '#059669', dashed: true, points: [{ x: 0, y: 0 }, ...cumOracle] },
          ]}
          xLabel="Quý"
          yLabel="Triệu đ"
          height={200}
        />
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left [&_td]:whitespace-nowrap [&_th]:whitespace-nowrap min-w-[560px]">
            <thead>
              <tr className="border-b border-slate-200 text-ink-500">
                <th className="py-2 pr-2">Quý</th>
                <th className="py-2 px-2">Bối cảnh</th>
                <th className="py-2 px-2 text-right">Lợi nhuận của bạn</th>
                <th className="py-2 px-2 text-right">Tham chiếu</th>
                <th className="py-2 pl-2 text-right">Chi QC tham chiếu</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {studentQ.map((q, i) => (
                <tr key={q.label}>
                  <td className="py-2 pr-2 font-bold">{q.label}</td>
                  <td className="py-2 px-2">{EVENT_MAP[q.eventId]?.titleVi}</td>
                  <td className="py-2 px-2 text-right tabular-nums">{fmtM(q.profitM)}</td>
                  <td className="py-2 px-2 text-right tabular-nums">{fmtM(oracleQ[i]?.profitM ?? 0)}</td>
                  <td className="py-2 pl-2 text-right tabular-nums">{fmtM(oracleQ[i]?.adSpendM ?? 0)}</td>
                </tr>
              ))}
              <tr>
                <td className="py-2 pr-2 font-bold">Đuôi {TAIL_MONTHS} tháng</td>
                <td className="py-2 px-2">Chỉ còn SEO tích lũy</td>
                <td className="py-2 px-2 text-right tabular-nums">{fmtM(report.expected.tailProfitM)}</td>
                <td className="py-2 px-2 text-right tabular-nums">{fmtM(report.oracle.result.tailProfitM)}</td>
                <td className="py-2 pl-2 text-right">–</td>
              </tr>
            </tbody>
          </table>
        </div>
        {oSeo && oPaid && (
          <p className="text-[11px] text-ink-600 leading-relaxed">
            Kế hoạch tham chiếu: mức liên quan quảng cáo {oPaid.adRelevance}/10, trang đích {oPaid.landing}/10,{' '}
            {oPaid.assets ? 'có' : 'không'} tiện ích; SEO {fmtM(Object.values(oSeo.contentM)[0] ?? 0)}/cụm/tháng, liên kết {fmtM(oSeo.linksM)},
            GEO {oSeo.geo}/10; giá thầu tính lại mỗi quý theo CPC biên. Đây là mốc mạnh nhưng không phải tối ưu tuyệt đối.
          </p>
        )}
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
