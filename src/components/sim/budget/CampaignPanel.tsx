import React, { useMemo } from 'react';
import { CalendarRange, Flag, Lock, Play, Trophy } from 'lucide-react';
import { CHANNEL_IDS, EVENT_MAP, type IndustryModel } from '../../../services/budgetMmm/presets';
import { zeroVector, type ChannelVector } from '../../../services/budgetMmm/engine';
import {
  CAMPAIGN_MONTHS,
  MONTH_LABELS,
  simulateHorizon,
  type HorizonResult,
  type MonthDecision,
  type OraclePlan,
} from '../../../services/budgetMmm/campaign';
import { useTranslation } from '../../../i18n';
import { mmmChannelName, mmmChannelShort, mmmEventDesc, mmmEventTitle, mmmMonthLabel } from '../simText';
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
  const { tx } = useTranslation();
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
          {tx({
            vi: 'Chiến dịch CMO 6 tháng: từ tháng 8 đến Tết',
            en: '6-month CMO campaign: Aug through Tet peak',
            zh: '6 个月 CMO 战役：8 月至春节旺季',
          })}
        </h3>
        <ul className="text-xs text-ink-700 space-y-1.5 list-disc pl-4 leading-relaxed">
          <li>
            {tx({
              vi: (
                <>
                  Bạn được cấp một <b>quỹ 6 tháng = 6 × ngân sách tháng đang đặt</b>. Mỗi tháng tự chọn chi bao nhiêu, phân bổ thế
                  nào, voucher bao nhiêu. Có thể dồn tiền cho mùa cao điểm hoặc để dư (tiền không tiêu không bị phạt).
                </>
              ),
              en: (
                <>
                  You receive a <b>6-month budget pool = 6 × your current monthly budget</b>. Each month you choose spend,
                  channel mix, and voucher %. You may concentrate spend into peaks or hold reserves (unspent budget has no penalty).
                </>
              ),
              zh: (
                <>
                  你将获得 <b>6 个月总预算池 = 6 × 当前月预算</b>。每月自主决定花费、渠道配比与优惠券力度，可集中压注旺季或留存备用（未花完无惩罚）。
                </>
              ),
            })}
          </li>
          <li>
            {tx({
              vi: (
                <>
                  Lịch có các mùa cố định (9.9, 11.11, Tết) và <b>2 biến cố ngẫu nhiên</b>. Chỉ thấy biến cố của tháng hiện tại,
                  trừ khi mở Nghiên cứu thị trường (chiến dịch sẽ bị trừ chi phí nghiên cứu).
                </>
              ),
              en: (
                <>
                  The calendar mixes fixed peaks (9.9, 11.11, Tet) with <b>2 random market shocks</b>. Only the current month is visible
                  unless you unlock Market Research (deducted from campaign score).
                </>
              ),
              zh: (
                <>
                  日历包含固定大促（9.9、11.11、春节）与 <b>2 次随机市场冲击</b>。默认仅可见当月事件，解锁市场调研（将扣除相应成本）后可查看完整日历。
                </>
              ),
            })}
          </li>
          <li>
            {tx({
              vi: (
                <>
                  Hiệu ứng quảng cáo <b>tồn đọng sang tháng sau</b> (adstock), và còn kéo dài 3 tháng sau chiến dịch: phần này cũng
                  được tính.
                </>
              ),
              en: (
                <>
                  Advertising effects <b>carry over to subsequent months</b> (adstock), including 3 tail months after the campaign ends —
                  that tail value is counted in your score.
                </>
              ),
              zh: (
                <>
                  广告效果具有 <b>跨月滞后效应</b>（adstock），且在战役结束后延续 3 个月——这部分长尾收益同样计入评分。
                </>
              ),
            })}
          </li>
          <li>
            {tx({
              vi: (
                <>
                  Kết quả thực tế có <b>nhiễu ngẫu nhiên</b> như ngoài đời. Điểm được chấm theo <b>chất lượng quyết định</b>: lợi
                  nhuận kỳ vọng của bạn so với một kế hoạch gần tối ưu biết trước lịch, không phải theo may rủi.
                </>
              ),
              en: (
                <>
                  Realized results include <b>market noise</b>. Grading evaluates <b>decision quality</b>: your expected profit vs.
                  a near-optimal oracle plan with full hindsight, unaffected by luck.
                </>
              ),
              zh: (
                <>
                  实际营收带有真实世界的 <b>随机噪声</b>。评分衡量的是 <b>决策质量</b>（你的期望利润对比预知日历的参考最优方案），不受运气干扰。
                </>
              ),
            })}
          </li>
        </ul>
        <button
          type="button"
          onClick={onStart}
          className="px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-extrabold inline-flex items-center gap-1.5"
        >
          <Play className="w-3.5 h-3.5" />
          {tx({ vi: 'Bắt đầu chiến dịch', en: 'Start campaign', zh: '开始战役' })}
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
          {tx({ vi: 'Lịch thị trường', en: 'Market calendar', zh: '市场日历' })}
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
                <div className="font-extrabold text-ink-900">{mmmMonthLabel(i, MONTH_LABELS[i])}</div>
                {visible ? (
                  <div className="text-ink-700 leading-snug">{ev ? mmmEventTitle(eventId, ev.titleVi) : ''}</div>
                ) : (
                  <div className="text-ink-400 inline-flex items-center gap-1">
                    <Lock className="w-3 h-3" /> {tx({ vi: 'Chưa rõ', en: 'Hidden', zh: '未知' })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
        {campaign && (
          <div className="space-y-1">
            <div className="flex justify-between text-[11px] font-semibold text-ink-600">
              <span>{tx({ vi: `Đã dùng ${fmtM(usedM)} / quỹ ${fmtM(campaign.poolM)}`, en: `Used ${fmtM(usedM)} / pool ${fmtM(campaign.poolM)}`, zh: `已用 ${fmtM(usedM)} / 总池 ${fmtM(campaign.poolM)}` })}</span>
              <span>{tx({ vi: `Còn ${fmtM(remainingM)}`, en: `Remaining ${fmtM(remainingM)}`, zh: `剩余 ${fmtM(remainingM)}` })}</span>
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
                {mmmMonthLabel(monthIndex, MONTH_LABELS[monthIndex])} ({monthIndex + 1}/{CAMPAIGN_MONTHS}):{' '}
                {mmmEventTitle(campaign.calendar[monthIndex], EVENT_MAP[campaign.calendar[monthIndex]].titleVi)}
              </div>
              <p className="text-xs text-brand-800">
                {mmmEventDesc(campaign.calendar[monthIndex], EVENT_MAP[campaign.calendar[monthIndex]].descVi)}
              </p>
            </div>
            <button
              type="button"
              onClick={onCommit}
              disabled={sumVec(currentSpend) > remainingM + 0.01 || computing}
              className="px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 disabled:opacity-50 text-white text-xs font-extrabold inline-flex items-center gap-1.5"
            >
              <Flag className="w-3.5 h-3.5" />
              {monthIndex < CAMPAIGN_MONTHS - 1
                ? tx({
                    vi: `Chốt ${MONTH_LABELS[monthIndex]}`,
                    en: `Lock ${mmmMonthLabel(monthIndex, MONTH_LABELS[monthIndex])}`,
                    zh: `锁定${mmmMonthLabel(monthIndex, MONTH_LABELS[monthIndex])}`,
                  })
                : tx({
                    vi: 'Chốt tháng cuối và chấm điểm',
                    en: 'Lock final month & grade',
                    zh: '锁定末月并评分',
                  })}
            </button>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
            <div className="bg-white rounded-xl p-3 border border-brand-100">
              <div className="text-ink-500">{tx({ vi: 'Chi tháng này', en: 'Spend this month', zh: '本月花费' })}</div>
              <div className="font-black text-ink-900 text-base">{fmtM(sumVec(currentSpend))}</div>
            </div>
            <div className="bg-white rounded-xl p-3 border border-brand-100">
              <div className="text-ink-500">{tx({ vi: 'Doanh thu dự báo', en: 'Projected revenue', zh: '预计营收' })}</div>
              <div className="font-black text-brand-700 text-base">{fmtM(forecast.now.totalRevenueM)}</div>
            </div>
            <div className="bg-white rounded-xl p-3 border border-brand-100">
              <div className="text-ink-500">{tx({ vi: 'Lợi nhuận góp dự báo', en: 'Projected profit', zh: '预计边际利润' })}</div>
              <div className={`font-black text-base ${forecast.now.contributionM >= 0 ? 'text-emerald-700' : 'text-rose-600'}`}>
                {fmtM(forecast.now.contributionM)}
              </div>
            </div>
            <div className="bg-white rounded-xl p-3 border border-brand-100">
              <div className="text-ink-500">{tx({ vi: 'Nếu tháng này không chi', en: 'If spending zero now', zh: '若本月零投放' })}</div>
              <div className="font-black text-ink-700 text-base">{fmtM(forecast.idle.contributionM)}</div>
              <div className="text-[10.5px] text-ink-500">
                {tx({
                  vi: 'nhờ adstock tồn đọng từ các tháng trước',
                  en: 'from adstock carried over',
                  zh: '受益于前几个月存量效应',
                })}
              </div>
            </div>
          </div>
          {sumVec(currentSpend) > remainingM + 0.01 && (
            <p className="text-xs font-bold text-rose-600">
              {tx({
                vi: 'Vượt quỹ còn lại: giảm ngân sách tháng này ở cột bên trái.',
                en: 'Exceeds remaining pool: lower this month’s budget on the left panel.',
                zh: '超出剩余预算池：请在左侧调低本月预算。',
              })}
            </p>
          )}
          {monthIndex > 0 && (
            <div className="text-[11px] text-brand-900 flex flex-wrap gap-x-4 gap-y-1">
              <span className="font-bold">{tx({ vi: 'Áp lực truyền thông tồn đọng:', en: 'Carried-over media pressure:', zh: '结转广告存量压力：' })}</span>
              {CHANNEL_IDS.filter((id) => industry.channels[id] && forecast.carriedAdstock[id] > 0.05).map((id) => (
                <span key={id}>
                  {mmmChannelShort(id)} {fmtM(forecast.carriedAdstock[id], 1)}
                </span>
              ))}
            </div>
          )}
          <p className="text-[11px] text-brand-800">
            {tx({
              vi: 'Điều chỉnh ngân sách tháng, phân bổ và voucher ở cột bên trái; các tab Phân tích và Attribution đang dùng bối cảnh của tháng này.',
              en: 'Adjust monthly budget, channel mix, and voucher on the left panel; Analysis and Attribution tabs reflect this month’s event.',
              zh: '请在左侧调整本月预算、渠道配比与优惠券；分析与归因标签页已同步本月市场事件。',
            })}
          </p>
        </section>
      )}

      {computing && (
        <div className="bg-white rounded-2xl border border-slate-200 p-5 text-xs text-ink-600">
          {tx({
            vi: 'Đang dựng kế hoạch tham chiếu tối ưu để chấm điểm…',
            en: 'Building optimal oracle benchmark to score your campaign…',
            zh: '正在计算最优参考方案并评分…',
          })}
        </div>
      )}

      {forecast?.history && campaign && (
        <HistoryTable history={forecast.history} />
      )}

      {report && <ReportView industry={industry} report={report} />}
    </div>
  );
};

const HistoryTable: React.FC<{ history: HorizonResult }> = ({ history }) => {
  const { tx } = useTranslation();
  return (
    <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-3">
      <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900">
        {tx({ vi: 'Nhật ký chiến dịch', en: 'Campaign log', zh: '战役日志' })}
      </h3>
      <div className="overflow-x-auto">
        <table className="w-full text-xs text-left [&_td]:whitespace-nowrap [&_th]:whitespace-nowrap min-w-[620px]">
          <thead>
            <tr className="border-b border-slate-200 text-ink-500">
              <th className="py-2 pr-2">{tx({ vi: 'Tháng', en: 'Month', zh: '月份' })}</th>
              <th className="py-2 px-2">{tx({ vi: 'Bối cảnh', en: 'Event', zh: '市场事件' })}</th>
              <th className="py-2 px-2 text-right">{tx({ vi: 'Chi', en: 'Spend', zh: '花费' })}</th>
              <th className="py-2 px-2 text-right">{tx({ vi: 'Voucher', en: 'Voucher', zh: '优惠券' })}</th>
              <th className="py-2 px-2 text-right">{tx({ vi: 'Doanh thu thực tế', en: 'Realized rev.', zh: '实际营收' })}</th>
              <th className="py-2 px-2 text-right">{tx({ vi: 'Lợi nhuận thực tế', en: 'Realized profit', zh: '实际利润' })}</th>
              <th className="py-2 pl-2 text-right">{tx({ vi: 'Kỳ vọng mô hình', en: 'Model expected', zh: '模型期望' })}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {history.months.map((m) => (
              <tr key={m.index} className={m.isTail ? 'text-ink-500' : ''}>
                <td className="py-2 pr-2 font-bold">{mmmMonthLabel(m.index, m.label)}</td>
                <td className="py-2 px-2">{EVENT_MAP[m.eventId] ? mmmEventTitle(m.eventId, EVENT_MAP[m.eventId].titleVi) : ''}</td>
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
};

const ReportView: React.FC<{ industry: IndustryModel; report: CampaignReport }> = ({ industry, report }) => {
  const { tx } = useTranslation();
  const months = report.student.months.slice(0, CAMPAIGN_MONTHS);
  const oracleMonths = report.oracleHorizon.months.slice(0, CAMPAIGN_MONTHS);
  const studentSpend = months.map((m) => m.expected.totalSpendM);
  const oracleSpend = report.oracle.spends.map(sumVec);

  const lessons: string[] = [];
  const peakIdx = oracleSpend.indexOf(Math.max(...oracleSpend));
  const lowIdx = oracleSpend.indexOf(Math.min(...oracleSpend));
  const peakEv = EVENT_MAP[months[peakIdx].eventId];
  const lowEv = EVENT_MAP[months[lowIdx].eventId];
  lessons.push(
    tx({
      vi: `Kế hoạch tham chiếu chi nhiều nhất vào ${MONTH_LABELS[peakIdx]} (${peakEv.titleVi}) và ít nhất vào ${MONTH_LABELS[lowIdx]} (${lowEv.titleVi}).`,
      en: `The oracle spent most in ${mmmMonthLabel(peakIdx, MONTH_LABELS[peakIdx])} (${mmmEventTitle(months[peakIdx].eventId, peakEv.titleVi)}) and least in ${mmmMonthLabel(lowIdx, MONTH_LABELS[lowIdx])} (${mmmEventTitle(months[lowIdx].eventId, lowEv.titleVi)}).`,
      zh: `参考方案在 ${mmmMonthLabel(peakIdx, MONTH_LABELS[peakIdx])}（${mmmEventTitle(months[peakIdx].eventId, peakEv.titleVi)}）投入最多，在 ${mmmMonthLabel(lowIdx, MONTH_LABELS[lowIdx])}（${mmmEventTitle(months[lowIdx].eventId, lowEv.titleVi)}）投入最少。`,
    }),
  );
  const tailStudent = report.student.months.slice(CAMPAIGN_MONTHS).reduce((s, m) => s + m.expected.incrementalProfitM, 0);
  lessons.push(
    tx({
      vi: `Adstock của bạn còn tạo thêm ${fmtM(tailStudent)} lợi nhuận tăng thêm trong 3 tháng sau chiến dịch: đó là lý do SEO/CRM bị đánh giá thấp nếu chỉ đo theo tháng.`,
      en: `Your adstock generated an extra ${fmtM(tailStudent)} in incremental profit over the 3 post-campaign months — showing why SEO/CRM look undervalued in monthly snapshots.`,
      zh: `你的广告存量效应在战役结束后 3 个月继续贡献 ${fmtM(tailStudent)} 增量利润，这就是仅按单月考核会低估 SEO/CRM 的原因。`,
    }),
  );
  const luck = report.student.realizedContributionM - report.student.expectedContributionM;
  lessons.push(
    tx({
      vi: `Nhiễu thị trường làm kết quả thực tế ${luck >= 0 ? 'cao hơn' : 'thấp hơn'} kỳ vọng ${fmtM(Math.abs(luck))}. Điểm không bị ảnh hưởng bởi phần may rủi này.`,
      en: `Market noise shifted realized profit ${luck >= 0 ? 'above' : 'below'} expectation by ${fmtM(Math.abs(luck))}. Your grade ignores luck.`,
      zh: `市场噪声使实际利润较期望值${luck >= 0 ? '高出' : '低于'} ${fmtM(Math.abs(luck))}。你的评分已剔除运气影响。`,
    }),
  );
  const varSpend = Math.max(...oracleSpend) / Math.max(1, Math.min(...oracleSpend.filter((x) => x > 0)));
  if (varSpend > 1.6) {
    lessons.push(
      tx({
        vi: 'Kế hoạch tham chiếu không chia đều theo tháng (always-on) mà dồn theo đợt (pulsing): với đường cong chữ S, chi tập trung để vượt ngưỡng thường có lãi hơn rải mỏng.',
        en: 'The oracle favored pulsing over flat always-on pacing: under S-curves, concentrating spend to clear activation thresholds outperforms spreading it thin.',
        zh: '参考方案并未平均投放（always-on），而是采用脉冲投放（pulsing）：在 S 曲线下，集中预算越过激活阈值通常比摊薄更赚钱。',
      }),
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
            {tx({ vi: `Điểm ${report.score}/100`, en: `Score ${report.score}/100`, zh: `得分 ${report.score}/100` })}
          </div>
          <p className="text-xs text-ink-600 max-w-2xl">
            {tx({
              vi: `Bạn thu được ${report.score}% giá trị marketing có thể đạt (lợi nhuận kỳ vọng ${fmtM(report.student.expectedContributionM)} so với kế hoạch tham chiếu ${fmtM(report.oracle.expectedContributionM)}, mốc không làm marketing ${fmtM(report.zeroM)}; tính cả 3 tháng hiệu ứng kéo dài).`,
              en: `You captured ${report.score}% of achievable marketing value (expected profit ${fmtM(report.student.expectedContributionM)} vs. oracle ${fmtM(report.oracle.expectedContributionM)}, zero-ad baseline ${fmtM(report.zeroM)}, including 3 tail months).`,
              zh: `你获得了可达成营销价值的 ${report.score}%（期望利润 ${fmtM(report.student.expectedContributionM)}，参考最优 ${fmtM(report.oracle.expectedContributionM)}，零投放基线 ${fmtM(report.zeroM)}，含 3 个月长尾效应）。`,
            })}
          </p>
        </div>
      </div>

      <XYChart
        title={tx({
          vi: 'Lợi nhuận góp kỳ vọng theo tháng: bạn và kế hoạch tham chiếu',
          en: 'Expected monthly profit: you vs. oracle benchmark',
          zh: '月度期望边际利润：你的方案 vs 参考最优',
        })}
        xLabel={tx({
          vi: 'Tháng chiến dịch (7–9 = sau chiến dịch)',
          en: 'Campaign month (7–9 = post-campaign tail)',
          zh: '战役月份（7–9 = 结束后续存期）',
        })}
        yLabel={tx({ vi: 'Tr', en: 'M VND', zh: 'M VND' })}
        series={[
          {
            name: tx({ vi: 'Phương án của bạn', en: 'Your plan', zh: '你的方案' }),
            color: '#046bd2',
            points: report.student.months.map((m, i) => ({ x: i + 1, y: m.expected.contributionM })),
          },
          {
            name: tx({ vi: 'Kế hoạch tham chiếu', en: 'Oracle benchmark', zh: '参考最优' }),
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
              <th className="py-2 pr-2">{tx({ vi: 'Tháng', en: 'Month', zh: '月份' })}</th>
              <th className="py-2 px-2">{tx({ vi: 'Bối cảnh', en: 'Event', zh: '事件' })}</th>
              <th className="py-2 px-2 text-right">{tx({ vi: 'Chi của bạn', en: 'Your spend', zh: '你的花费' })}</th>
              <th className="py-2 px-2 text-right">{tx({ vi: 'Chi tham chiếu', en: 'Oracle spend', zh: '参考花费' })}</th>
              <th className="py-2 px-2 text-right">{tx({ vi: 'Voucher bạn / TC', en: 'Voucher (you / oracle)', zh: '优惠券 (你/参考)' })}</th>
              <th className="py-2 pl-2">{tx({ vi: 'Kênh chính của tham chiếu', en: 'Top oracle channels', zh: '参考主力渠道' })}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {months.map((m, i) => {
              const o = report.oracle.spends[i];
              const top = CHANNEL_IDS.filter((id) => industry.channels[id])
                .sort((a, b) => o[b] - o[a])
                .slice(0, 2)
                .filter((id) => o[id] > 0.5)
                .map((id) => `${mmmChannelName(industry, id)} ${Math.round((o[id] / Math.max(1, oracleSpend[i])) * 100)}%`)
                .join(', ');
              return (
                <tr key={m.index}>
                  <td className="py-2 pr-2 font-bold">{mmmMonthLabel(m.index, m.label)}</td>
                  <td className="py-2 px-2">{EVENT_MAP[m.eventId] ? mmmEventTitle(m.eventId, EVENT_MAP[m.eventId].titleVi) : ''}</td>
                  <td className="py-2 px-2 text-right tabular-nums">{fmtM(studentSpend[i])}</td>
                  <td className="py-2 px-2 text-right tabular-nums text-emerald-700 font-bold">{fmtM(oracleSpend[i])}</td>
                  <td className="py-2 px-2 text-right tabular-nums">
                    {m.voucherPct}% / {report.oracle.vouchers[i]}%
                  </td>
                  <td className="py-2 pl-2 text-ink-600">{top || tx({ vi: 'Không chi', en: 'None', zh: '未投放' })}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className="text-[11px] text-ink-500">
        {tx({ vi: 'Lợi nhuận kỳ vọng từng tháng của kế hoạch tham chiếu:', en: 'Oracle expected monthly profit:', zh: '参考方案月度期望利润：' })}{' '}
        {oracleMonths.map((m) => fmtM(m.expected.contributionM)).join(' · ')}.
      </p>

      <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 space-y-1.5">
        <div className="text-xs font-extrabold text-amber-900">{tx({ vi: 'Bài học rút ra', en: 'Key takeaways', zh: '复盘要点' })}</div>
        <ul className="list-disc pl-4 text-xs text-amber-900 space-y-1 leading-relaxed">
          {lessons.map((l) => (
            <li key={l}>{l}</li>
          ))}
        </ul>
      </div>
    </section>
  );
};
