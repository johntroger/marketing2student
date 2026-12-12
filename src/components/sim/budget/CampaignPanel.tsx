import React, { useMemo } from 'react';
import { CalendarRange, Flag, Lock, Play, Trophy } from 'lucide-react';
import { CHANNEL_IDS, CHANNEL_MAP, EVENT_MAP, type IndustryModel } from '../../../services/budgetMmm/presets';
import { channelLabel, zeroVector, type ChannelVector } from '../../../services/budgetMmm/engine';
import {
  CAMPAIGN_MONTHS,
  MONTH_LABELS,
  simulateHorizon,
  type HorizonResult,
  type MonthDecision,
  type OraclePlan,
} from '../../../services/budgetMmm/campaign';
import { SIM_COSTS } from '../../../services/simEconomyService';
import { XYChart } from './charts';
import { fmtM } from './format';

export interface CampaignState {
  seed: number;
  noiseSeed: number;
  calendar: string[];
  poolM: number;
  decisions: MonthDecision[];
}

export interface CampaignReport {
  student: HorizonResult;
  oracle: OraclePlan;
  oracleHorizon: HorizonResult;
  zeroM: number;
  grade: string;
  score: number;
  rewardVne: number;
}

const sumVec = (v: ChannelVector) => CHANNEL_IDS.reduce((s, id) => s + v[id], 0);

export const CampaignPanel: React.FC<{
  industry: IndustryModel;
  scaleMult: number;
  campaign: CampaignState | null;
  currentSpend: ChannelVector;
  currentVoucher: number;
  intelUnlocked: boolean;
  computing: boolean;
  report: CampaignReport | null;
  onStart: () => void;
  onCommit: () => void;
}> = ({ industry, scaleMult, campaign, currentSpend, currentVoucher, intelUnlocked, computing, report, onStart, onCommit }) => {
  const monthIndex = campaign ? campaign.decisions.length : 0;
  const usedM = campaign ? campaign.decisions.reduce((s, d) => s + sumVec(d.spend), 0) : 0;
  const remainingM = campaign ? campaign.poolM - usedM : 0;

  const forecast = useMemo(() => {
    if (!campaign || monthIndex >= CAMPAIGN_MONTHS) return null;
    const withPlan = simulateHorizon({
      industry,
      scaleMult,
      calendar: campaign.calendar,
      decisions: [...campaign.decisions, { spend: currentSpend, voucherPct: currentVoucher }],
      includeTail: false,
    });
    const withoutSpend = simulateHorizon({
      industry,
      scaleMult,
      calendar: campaign.calendar,
      decisions: [...campaign.decisions, { spend: zeroVector(), voucherPct: currentVoucher }],
      includeTail: false,
    });
    const now = withPlan.months[monthIndex].expected;
    const idle = withoutSpend.months[monthIndex].expected;
    const history = campaign.decisions.length
      ? simulateHorizon({
          industry,
          scaleMult,
          calendar: campaign.calendar,
          decisions: campaign.decisions,
          noiseSeed: campaign.noiseSeed,
          includeTail: false,
        })
      : null;
    return { now, idle, carriedAdstock: withoutSpend.months[monthIndex].adstock, history };
  }, [campaign, industry, scaleMult, currentSpend, currentVoucher, monthIndex]);

  if (!campaign && !report) {
    return (
      <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-6 space-y-4">
        <h3 className="text-sm font-extrabold text-ink-900 flex items-center gap-2">
          <CalendarRange className="w-4 h-4 text-brand-600" />
          Chiến dịch CMO 6 tháng: từ tháng 8 đến Tết
        </h3>
        <ul className="text-xs text-ink-700 space-y-1.5 list-disc pl-4 leading-relaxed">
          <li>
            Bạn được cấp một <b>quỹ 6 tháng = 6 × ngân sách tháng đang đặt</b>. Mỗi tháng tự chọn chi bao nhiêu, phân bổ thế
            nào, voucher bao nhiêu. Có thể dồn tiền cho mùa cao điểm hoặc để dư (tiền không tiêu không bị phạt).
          </li>
          <li>
            Lịch có các mùa cố định (9.9, 11.11, Tết) và <b>2 biến cố ngẫu nhiên</b>. Chỉ thấy biến cố của tháng hiện tại,
            trừ khi mua Nghiên cứu thị trường.
          </li>
          <li>
            Hiệu ứng quảng cáo <b>tồn đọng sang tháng sau</b> (adstock), và còn kéo dài 3 tháng sau chiến dịch: phần này cũng
            được tính.
          </li>
          <li>
            Kết quả thực tế có <b>nhiễu ngẫu nhiên</b> như ngoài đời. Điểm được chấm theo <b>chất lượng quyết định</b>: lợi
            nhuận kỳ vọng của bạn so với một kế hoạch gần tối ưu biết trước lịch, không phải theo may rủi.
          </li>
        </ul>
        <button
          type="button"
          onClick={onStart}
          className="px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-extrabold inline-flex items-center gap-1.5"
        >
          <Play className="w-3.5 h-3.5" />
          Bắt đầu chiến dịch (-{SIM_COSTS.CAMPAIGN_ENTRY} VNE)
        </button>
      </section>
    );
  }

  const calendar = campaign?.calendar ?? report?.student.months.slice(0, CAMPAIGN_MONTHS).map((m) => m.eventId) ?? [];

  return (
    <div className="space-y-6">
      <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-4">
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900 flex items-center gap-2">
          <CalendarRange className="w-4 h-4 text-brand-600" />
          Lịch thị trường
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-2">
          {calendar.map((eventId, i) => {
            const ev = EVENT_MAP[eventId];
            const visible = report || i <= monthIndex || intelUnlocked;
            const isNow = !report && i === monthIndex;
            return (
              <div
                key={MONTH_LABELS[i]}
                className={`rounded-xl border p-2.5 text-[11px] space-y-1 ${
                  isNow ? 'border-brand-500 bg-brand-50' : i < monthIndex || report ? 'border-slate-200 bg-slate-50' : 'border-dashed border-slate-300'
                }`}
              >
                <div className="font-extrabold text-ink-900">{MONTH_LABELS[i]}</div>
                {visible ? (
                  <div className="text-ink-700 leading-snug">{ev?.titleVi}</div>
                ) : (
                  <div className="text-ink-400 inline-flex items-center gap-1">
                    <Lock className="w-3 h-3" /> Chưa rõ
                  </div>
                )}
              </div>
            );
          })}
        </div>
        {campaign && (
          <div className="space-y-1">
            <div className="flex justify-between text-[11px] font-semibold text-ink-600">
              <span>Đã dùng {fmtM(usedM)} / quỹ {fmtM(campaign.poolM)}</span>
              <span>Còn {fmtM(remainingM)}</span>
            </div>
            <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
              <div className="h-full bg-brand-600" style={{ width: `${Math.min(100, (usedM / campaign.poolM) * 100)}%` }} />
            </div>
          </div>
        )}
      </section>

      {campaign && forecast && monthIndex < CAMPAIGN_MONTHS && (
        <section className="bg-brand-50 border border-brand-200 rounded-2xl p-5 space-y-3">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="space-y-1 max-w-2xl">
              <div className="text-xs font-extrabold text-brand-900">
                {MONTH_LABELS[monthIndex]} ({monthIndex + 1}/{CAMPAIGN_MONTHS}): {EVENT_MAP[campaign.calendar[monthIndex]].titleVi}
              </div>
              <p className="text-xs text-brand-800">{EVENT_MAP[campaign.calendar[monthIndex]].descVi}</p>
            </div>
            <button
              type="button"
              onClick={onCommit}
              disabled={sumVec(currentSpend) > remainingM + 0.01 || computing}
              className="px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 disabled:opacity-50 text-white text-xs font-extrabold inline-flex items-center gap-1.5"
            >
              <Flag className="w-3.5 h-3.5" />
              {monthIndex < CAMPAIGN_MONTHS - 1 ? `Chốt ${MONTH_LABELS[monthIndex]}` : 'Chốt tháng cuối và chấm điểm'}
            </button>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
            <div className="bg-white rounded-xl p-3 border border-brand-100">
              <div className="text-ink-500">Chi tháng này</div>
              <div className="font-black text-ink-900 text-base">{fmtM(sumVec(currentSpend))}</div>
            </div>
            <div className="bg-white rounded-xl p-3 border border-brand-100">
              <div className="text-ink-500">Doanh thu dự báo</div>
              <div className="font-black text-brand-700 text-base">{fmtM(forecast.now.totalRevenueM)}</div>
            </div>
            <div className="bg-white rounded-xl p-3 border border-brand-100">
              <div className="text-ink-500">Lợi nhuận góp dự báo</div>
              <div className={`font-black text-base ${forecast.now.contributionM >= 0 ? 'text-emerald-700' : 'text-rose-600'}`}>
                {fmtM(forecast.now.contributionM)}
              </div>
            </div>
            <div className="bg-white rounded-xl p-3 border border-brand-100">
              <div className="text-ink-500">Nếu tháng này không chi</div>
              <div className="font-black text-ink-700 text-base">{fmtM(forecast.idle.contributionM)}</div>
              <div className="text-[10.5px] text-ink-500">nhờ adstock tồn đọng từ các tháng trước</div>
            </div>
          </div>
          {sumVec(currentSpend) > remainingM + 0.01 && (
            <p className="text-xs font-bold text-rose-600">Vượt quỹ còn lại: giảm ngân sách tháng này ở cột bên trái.</p>
          )}
          {monthIndex > 0 && (
            <div className="text-[11px] text-brand-900 flex flex-wrap gap-x-4 gap-y-1">
              <span className="font-bold">Áp lực truyền thông tồn đọng:</span>
              {CHANNEL_IDS.filter((id) => industry.channels[id] && forecast.carriedAdstock[id] > 0.05).map((id) => (
                <span key={id}>
                  {CHANNEL_MAP[id].shortVi} {fmtM(forecast.carriedAdstock[id], 1)}
                </span>
              ))}
            </div>
          )}
          <p className="text-[11px] text-brand-800">
            Điều chỉnh ngân sách tháng, phân bổ và voucher ở cột bên trái; các tab Phân tích và Attribution đang dùng bối cảnh
            của tháng này.
          </p>
        </section>
      )}

      {computing && (
        <div className="bg-white rounded-2xl border border-slate-200 p-5 text-xs text-ink-600">
          Đang dựng kế hoạch tham chiếu tối ưu để chấm điểm…
        </div>
      )}

      {forecast?.history && campaign && (
        <HistoryTable history={forecast.history} />
      )}

      {report && <ReportView industry={industry} report={report} />}
    </div>
  );
};

const HistoryTable: React.FC<{ history: HorizonResult }> = ({ history }) => (
  <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-3">
    <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900">Nhật ký chiến dịch</h3>
    <div className="overflow-x-auto">
      <table className="w-full text-xs text-left [&_td]:whitespace-nowrap [&_th]:whitespace-nowrap min-w-[620px]">
        <thead>
          <tr className="border-b border-slate-200 text-ink-500">
            <th className="py-2 pr-2">Tháng</th>
            <th className="py-2 px-2">Bối cảnh</th>
            <th className="py-2 px-2 text-right">Chi</th>
            <th className="py-2 px-2 text-right">Voucher</th>
            <th className="py-2 px-2 text-right">Doanh thu thực tế</th>
            <th className="py-2 px-2 text-right">Lợi nhuận thực tế</th>
            <th className="py-2 pl-2 text-right">Kỳ vọng mô hình</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {history.months.map((m) => (
            <tr key={m.index} className={m.isTail ? 'text-ink-500' : ''}>
              <td className="py-2 pr-2 font-bold">{m.label}</td>
              <td className="py-2 px-2">{EVENT_MAP[m.eventId]?.titleVi}</td>
              <td className="py-2 px-2 text-right tabular-nums">{fmtM(m.expected.totalSpendM)}</td>
              <td className="py-2 px-2 text-right tabular-nums">{m.voucherPct}%</td>
              <td className="py-2 px-2 text-right tabular-nums">{fmtM(m.realizedRevenueM)}</td>
              <td className={`py-2 px-2 text-right tabular-nums font-bold ${m.realizedContributionM >= 0 ? 'text-emerald-700' : 'text-rose-600'}`}>
                {fmtM(m.realizedContributionM)}
              </td>
              <td className="py-2 pl-2 text-right tabular-nums text-ink-500">{fmtM(m.expected.contributionM)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </section>
);

const ReportView: React.FC<{ industry: IndustryModel; report: CampaignReport }> = ({ industry, report }) => {
  const months = report.student.months.slice(0, CAMPAIGN_MONTHS);
  const oracleMonths = report.oracleHorizon.months.slice(0, CAMPAIGN_MONTHS);
  const studentSpend = months.map((m) => m.expected.totalSpendM);
  const oracleSpend = report.oracle.spends.map(sumVec);

  const lessons: string[] = [];
  const peakIdx = oracleSpend.indexOf(Math.max(...oracleSpend));
  const lowIdx = oracleSpend.indexOf(Math.min(...oracleSpend));
  lessons.push(
    `Kế hoạch tham chiếu chi nhiều nhất vào ${MONTH_LABELS[peakIdx]} (${EVENT_MAP[months[peakIdx].eventId].titleVi}) và ít nhất vào ${MONTH_LABELS[lowIdx]} (${EVENT_MAP[months[lowIdx].eventId].titleVi}).`,
  );
  const tailStudent = report.student.months.slice(CAMPAIGN_MONTHS).reduce((s, m) => s + m.expected.incrementalProfitM, 0);
  lessons.push(
    `Adstock của bạn còn tạo thêm ${fmtM(tailStudent)} lợi nhuận tăng thêm trong 3 tháng sau chiến dịch: đó là lý do SEO/CRM bị đánh giá thấp nếu chỉ đo theo tháng.`,
  );
  const luck = report.student.realizedContributionM - report.student.expectedContributionM;
  lessons.push(
    `Nhiễu thị trường làm kết quả thực tế ${luck >= 0 ? 'cao hơn' : 'thấp hơn'} kỳ vọng ${fmtM(Math.abs(luck))}. Điểm không bị ảnh hưởng bởi phần may rủi này.`,
  );
  const varSpend = Math.max(...oracleSpend) / Math.max(1, Math.min(...oracleSpend.filter((x) => x > 0)));
  if (varSpend > 1.6) {
    lessons.push(
      'Kế hoạch tham chiếu không chia đều theo tháng (always-on) mà dồn theo đợt (pulsing): với đường cong chữ S, chi tập trung để vượt ngưỡng thường có lãi hơn rải mỏng.',
    );
  }

  return (
    <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-5">
      <div className="flex flex-wrap items-center gap-4">
        <div className="w-16 h-16 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-center">
          <span className="text-3xl font-black text-amber-600">{report.grade}</span>
        </div>
        <div className="space-y-1">
          <div className="text-sm font-extrabold text-ink-900 flex items-center gap-2">
            <Trophy className="w-4 h-4 text-amber-500" />
            Điểm {report.score}/100 {report.rewardVne > 0 ? `• +${report.rewardVne} VNE` : ''}
          </div>
          <p className="text-xs text-ink-600 max-w-2xl">
            Bạn thu được {report.score}% giá trị marketing có thể đạt (lợi nhuận kỳ vọng {fmtM(report.student.expectedContributionM)} so với
            kế hoạch tham chiếu {fmtM(report.oracle.expectedContributionM)}, mốc không làm marketing {fmtM(report.zeroM)}; tính cả 3
            tháng hiệu ứng kéo dài).
          </p>
        </div>
      </div>

      <XYChart
        title="Lợi nhuận góp kỳ vọng theo tháng: bạn và kế hoạch tham chiếu"
        xLabel="Tháng chiến dịch (7–9 = sau chiến dịch)"
        yLabel="Tr"
        series={[
          { name: 'Phương án của bạn', color: '#046bd2', points: report.student.months.map((m, i) => ({ x: i + 1, y: m.expected.contributionM })) },
          {
            name: 'Kế hoạch tham chiếu',
            color: '#059669',
            dashed: true,
            points: report.oracleHorizon.months.map((m, i) => ({ x: i + 1, y: m.expected.contributionM })),
          },
        ]}
      />

      <div className="overflow-x-auto">
        <table className="w-full text-xs text-left [&_td]:whitespace-nowrap [&_th]:whitespace-nowrap min-w-[700px]">
          <thead>
            <tr className="border-b border-slate-200 text-ink-500">
              <th className="py-2 pr-2">Tháng</th>
              <th className="py-2 px-2">Bối cảnh</th>
              <th className="py-2 px-2 text-right">Chi của bạn</th>
              <th className="py-2 px-2 text-right">Chi tham chiếu</th>
              <th className="py-2 px-2 text-right">Voucher bạn / TC</th>
              <th className="py-2 pl-2">Kênh chính của tham chiếu</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {months.map((m, i) => {
              const o = report.oracle.spends[i];
              const top = CHANNEL_IDS.filter((id) => industry.channels[id])
                .sort((a, b) => o[b] - o[a])
                .slice(0, 2)
                .filter((id) => o[id] > 0.5)
                .map((id) => `${channelLabel(industry, id)} ${Math.round((o[id] / Math.max(1, oracleSpend[i])) * 100)}%`)
                .join(', ');
              return (
                <tr key={m.index}>
                  <td className="py-2 pr-2 font-bold">{m.label}</td>
                  <td className="py-2 px-2">{EVENT_MAP[m.eventId]?.titleVi}</td>
                  <td className="py-2 px-2 text-right tabular-nums">{fmtM(studentSpend[i])}</td>
                  <td className="py-2 px-2 text-right tabular-nums text-emerald-700 font-bold">{fmtM(oracleSpend[i])}</td>
                  <td className="py-2 px-2 text-right tabular-nums">
                    {m.voucherPct}% / {report.oracle.vouchers[i]}%
                  </td>
                  <td className="py-2 pl-2 text-ink-600">{top || 'Không chi'}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className="text-[11px] text-ink-500">
        Lợi nhuận kỳ vọng từng tháng của kế hoạch tham chiếu: {oracleMonths.map((m) => fmtM(m.expected.contributionM)).join(' · ')}.
      </p>

      <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 space-y-1.5">
        <div className="text-xs font-extrabold text-amber-900">Bài học rút ra</div>
        <ul className="list-disc pl-4 text-xs text-amber-900 space-y-1 leading-relaxed">
          {lessons.map((l) => (
            <li key={l}>{l}</li>
          ))}
        </ul>
      </div>
    </section>
  );
};
