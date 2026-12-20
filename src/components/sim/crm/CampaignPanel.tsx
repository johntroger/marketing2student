import React from 'react';
import { CalendarRange, FlaskConical, Flag, Loader2, Lock, Play, Trophy } from 'lucide-react';
import { AB_VARIANTS, CHANNELS, EVENT_MAP, SEGMENTS, SEGMENT_IDS } from '../../../services/crmRetention/presets';
import type { MonthOutcome, Plan } from '../../../services/crmRetention/engine';
import { MONTHS, MONTH_LABELS, type CampaignResult, type CampaignSetup, type MonthDecision, type OraclePlan } from '../../../services/crmRetention/campaign';
import { useTranslation } from '../../../i18n';
import { CRM_AB_VARIANTS, CRM_SEGMENT_TEXT, crmEventDesc, crmEventLesson, crmEventTitle, crmMonthLabel } from '../simText';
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
    const name = CRM_SEGMENT_TEXT[s] ? CRM_SEGMENT_TEXT[s].short.en : SEGMENTS[s].titleVi.split(' ')[0];
    return sp.freq === 0 ? `${name}: off` : `${name}: ${CHANNELS[sp.channel].titleVi} ${sp.freq}×${sp.voucherPct ? ` −${sp.voucherPct}%` : ''}`;
  }).join(' • ') + (p.automation ? ' • automation' : '');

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
  const { tx } = useTranslation();
  const variantTitle = (id: string) => {
    const t = CRM_AB_VARIANTS[id];
    return t ? tx(t.title) : AB_VARIANTS.find((v) => v.id === id)?.titleVi ?? id;
  };
  const mIndex = campaign ? campaign.decisions.length : 0;
  const active = campaign !== null && mIndex < MONTHS;

  if (computing) {
    return (
      <div className="bg-white rounded-2xl shadow-soft border border-slate-200 p-8 flex items-center justify-center gap-2 text-sm font-semibold text-ink-700">
        <Loader2 className="w-4 h-4 animate-spin" /> {tx({ vi: 'Đang chạy 6 tháng và tính kế hoạch tham chiếu…', en: 'Simulating 6 months & oracle plan…', zh: '正在模拟 6 个月并计算参考方案…' })}
      </div>
    );
  }

  if (!active && !report) {
    return (
      <div className="bg-white rounded-2xl shadow-soft border border-slate-200 p-6 space-y-4">
        <h3 className="text-sm font-extrabold text-ink-900 flex items-center gap-2">
          <CalendarRange className="w-4 h-4 text-brand-600" />
          {tx({ vi: 'Chiến dịch giữ chân 6 tháng', en: '6-month retention campaign', zh: '6 个月客户留存战役' })}
        </h3>
        <ul className="text-xs text-ink-700 space-y-1.5 list-disc pl-5 leading-relaxed">
          <li>{tx({ vi: 'Mỗi tháng bạn đặt kịch bản cho 5 nhóm RFM (kênh, tần suất, voucher), bật hay tắt automation rồi bấm Chốt.', en: 'Each month set channel, frequency, voucher for all 5 RFM segments and toggle automation, then lock in.', zh: '每月为 5 大 RFM 分群设置渠道、频次、券额及自动化开关后锁定。' })}</li>
          <li>{tx({ vi: 'Mỗi tháng có một bối cảnh: mùa Tết, Mega Sale, giá ZNS tăng, đối thủ ra chương trình thành viên, siết tin rác, Gmail siết xác thực…', en: 'Each month brings an event: Tet, Mega Sale, ZNS hike, rival loyalty, anti-spam crackdown, or email auth.', zh: '每月触发事件：春节、大促、ZNS 涨价、竞品会员、反垃圾整顿或邮箱认证。' })}</li>
          <li>{tx({ vi: 'Các tháng nối nhau: khách chuyển nhóm theo việc có mua hay không, khách đã chặn kênh không quay lại, voucher dày làm khách quen chờ mã.', en: 'State carries over: Markov transitions, permanent opt-outs, and growing voucher dependency.', zh: '状态跨月联动：马尔可夫迁移、永久退订以及等券依赖上升。' })}</li>
          <li>{tx({ vi: 'Tháng 2 và tháng 4 có một mẫu tin mới cần A/B test. Đọc kết quả ở tab A/B test rồi quyết định triển khai B hay giữ A; B tốt hay xấu thật sẽ ảnh hưởng mọi tháng sau.', en: 'Months 2 and 4 include an A/B test decision (Ship B vs. Keep A) that impacts all following months.', zh: '第 2 与第 4 月需完成 A/B 测试决策，结果将影响后续所有月份。' })}</li>
          <li>{tx({ vi: 'Điểm = phần giá trị (lợi nhuận 6 tháng + giá trị tệp khách cuối kỳ) bạn tạo thêm so với “không làm CRM”, chia cho phần kế hoạch tham chiếu tạo được. Holdout không bị trừ điểm.', en: 'Score = incremental value (6-mo profit + ending equity) vs. no CRM ÷ oracle incremental value. Holdout is not penalized.', zh: '得分 = 对比无 CRM 的增量总价值 ÷ 参考方案增量价值（对照组不扣分）。' })}</li>
        </ul>
        <button
          type="button"
          onClick={onStart}
          className="px-4 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold inline-flex items-center gap-1.5"
        >
          <Play className="w-3.5 h-3.5" /> {tx({ vi: 'Khởi chạy chiến dịch', en: 'Start campaign', zh: '启动战役' })}
        </button>
      </div>
    );
  }

  if (active && campaign) {
    const ev = EVENT_MAP[campaign.setup.events[mIndex]];
    const lesson = crmEventLesson(ev.id, ev.lessonVi ?? '');
    const ab = campaign.setup.ab.find((a) => a.month === mIndex);
    const blocked = ab !== undefined && pendingShip === null;
    return (
      <div className="space-y-5">
        <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-sm font-extrabold text-ink-900">
              {crmMonthLabel(mIndex, MONTH_LABELS[mIndex])} / {MONTHS}: {crmEventTitle(ev.id, ev.titleVi)}
            </h3>
            <button
              type="button"
              onClick={onCommit}
              disabled={blocked}
              className="px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 disabled:opacity-50 text-white text-xs font-bold inline-flex items-center gap-1.5"
            >
              <Flag className="w-3.5 h-3.5" />
              {mIndex < MONTHS - 1
                ? tx({ vi: `Chốt ${MONTH_LABELS[mIndex]}`, en: `Lock ${crmMonthLabel(mIndex, MONTH_LABELS[mIndex])}`, zh: `锁定${crmMonthLabel(mIndex, MONTH_LABELS[mIndex])}` })
                : tx({ vi: 'Chốt tháng 6 và tổng kết', en: 'Lock Month 6 & finish', zh: '锁定第 6 月并结算' })}
            </button>
          </div>
          <p className="text-xs text-ink-600 leading-relaxed">
            {crmEventDesc(ev.id, ev.descVi)} {lesson && <i>{lesson}</i>}
          </p>
          {ab && (
            <div className="rounded-xl bg-brand-50 border border-brand-200 p-3 text-xs text-brand-900 flex flex-wrap items-center justify-between gap-2">
              <span>
                <FlaskConical className="inline w-3.5 h-3.5 mr-1" />
                {tx({ vi: 'Tháng này cần quyết định mẫu tin mới:', en: 'A/B test decision due:', zh: '本月待决策测试方案：' })} <b>{variantTitle(ab.variantId)}</b>.{' '}
                {pendingShip === null
                  ? tx({ vi: 'Chưa quyết định.', en: 'Undecided.', zh: '尚未决策。' })
                  : pendingShip
                    ? tx({ vi: 'Bạn chọn triển khai B.', en: 'Selected: Ship B.', zh: '已选：上线 B。' })
                    : tx({ vi: 'Bạn chọn giữ A.', en: 'Selected: Keep A.', zh: '已选：保留 A。' })}
              </span>
              <button type="button" onClick={onOpenAb} className="px-3 py-1.5 rounded-lg bg-brand-600 text-white text-[11px] font-bold">
                {tx({ vi: 'Mở tab A/B test', en: 'Open A/B tab', zh: '打开 A/B 测试' })}
              </button>
            </div>
          )}
          {preview && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
              <div className="rounded-xl border border-slate-200 p-3">
                <div className="text-ink-500">{tx({ vi: 'Dự báo lợi nhuận góp tháng', en: 'Projected profit', zh: '本月预计利润' })}</div>
                <div className="text-lg font-black tabular-nums text-emerald-600">{fmtM(preview.profitM, 1)}</div>
              </div>
              <div className="rounded-xl border border-slate-200 p-3">
                <div className="text-ink-500">{tx({ vi: 'Lãi tăng thêm nhờ CRM', en: 'CRM incr. profit', zh: 'CRM 增量利润' })}</div>
                <div className={`text-lg font-black tabular-nums ${preview.incProfitM >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>{fmtM(preview.incProfitM, 1)}</div>
              </div>
              <div className="rounded-xl border border-slate-200 p-3">
                <div className="text-ink-500">{tx({ vi: 'Khách đang hoạt động', en: 'Active customers', zh: '活跃客户' })}</div>
                <div className="text-lg font-black tabular-nums">{fmtNum(preview.activeCustomers)}</div>
              </div>
              <div className="rounded-xl border border-slate-200 p-3">
                <div className="text-ink-500">{tx({ vi: 'Chặn / hủy trong tháng', en: 'Monthly opt-out', zh: '本月退订/拉黑' })}</div>
                <div className={`text-lg font-black tabular-nums ${preview.optOutPct > 2.5 ? 'text-rose-600' : ''}`}>{fmtPct(preview.optOutPct, 1)}</div>
              </div>
            </div>
          )}
          <div className="text-[11px] text-ink-500">
            {tx({ vi: 'Lịch bối cảnh:', en: 'Event calendar:', zh: '事件日历：' })}{' '}
            {campaign.setup.events.map((id, i) => (
              <span key={i} className={`mr-2 ${i === mIndex ? 'font-bold text-ink-900' : ''}`}>
                {crmMonthLabel(i, MONTH_LABELS[i])}: {i <= mIndex || intelUnlocked ? crmEventTitle(id, EVENT_MAP[id].titleVi) : <Lock className="inline w-3 h-3" />}
              </span>
            ))}
            {!intelUnlocked && <span>{tx({ vi: '(mở Nghiên cứu thị trường để xem trước; chiến dịch sẽ bị trừ chi phí nghiên cứu)', en: '(unlock Market Research to peek ahead; billed to campaign)', zh: '（解锁市场调研可提前查看，战役会扣除费用）' })}</span>}
          </div>
        </section>
        {history && history.months.length > 0 && (
          <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-3">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900">{tx({ vi: 'Kết quả thực tế các tháng đã chốt', en: 'Completed months', zh: '已完成月份实绩' })}</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left [&_td]:whitespace-nowrap [&_th]:whitespace-nowrap min-w-[640px]">
                <thead>
                  <tr className="border-b border-slate-200 text-ink-500">
                    <th className="py-2 pr-2">{tx({ vi: 'Tháng', en: 'Month', zh: '月份' })}</th>
                    <th className="py-2 px-2">{tx({ vi: 'Bối cảnh', en: 'Event', zh: '事件' })}</th>
                    <th className="py-2 px-2 text-right">{tx({ vi: 'Khách hoạt động', en: 'Active', zh: '活跃数' })}</th>
                    <th className="py-2 px-2 text-right">{tx({ vi: 'Chặn/hủy', en: 'Opt-out', zh: '退订率' })}</th>
                    <th className="py-2 px-2 text-right">{tx({ vi: 'Lãi tăng thêm', en: 'Incr. profit', zh: '增量利润' })}</th>
                    <th className="py-2 pl-2 text-right">{tx({ vi: 'Lợi nhuận góp', en: 'Profit', zh: '总利润' })}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {history.months.map((m, idx) => (
                    <tr key={m.label}>
                      <td className="py-2 pr-2 font-bold">{crmMonthLabel(idx, m.label)}</td>
                      <td className="py-2 px-2">
                        {crmEventTitle(m.eventId, EVENT_MAP[m.eventId].titleVi)}
                        {m.ab ? ` • ${m.decision.ship ? tx({ vi: 'triển khai B', en: 'Ship B', zh: '上线 B' }) : tx({ vi: 'giữ A', en: 'Keep A', zh: '保留 A' })}` : ''}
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
          {tx({ vi: `Tổng kết chiến dịch: hạng ${report.grade} (${report.score}/100)`, en: `Campaign summary: Grade ${report.grade} (${report.score}/100)`, zh: `战役结算：评级 ${report.grade}（${report.score}/100）` })}
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="rounded-xl border border-slate-200 p-3">
            <div className="text-ink-500">{tx({ vi: 'Giá trị của bạn (lợi nhuận + tệp khách cuối kỳ)', en: 'Your value (profit + ending equity)', zh: '你的总价值（利润+期末客资）' })}</div>
            <div className="text-lg font-black tabular-nums text-brand-600">{fmtM(report.graded.valueM)}</div>
            <div className="text-[10.5px] text-ink-500">
              {tx({ vi: 'Tệp khách cuối kỳ', en: 'Equity', zh: '期末客资' })} {fmtM(report.graded.equityEndM)} • {tx({ vi: 'thực tế:', en: 'realized:', zh: '实际：' })} {fmtM(report.realized.valueM)}
            </div>
          </div>
          <div className="rounded-xl border border-slate-200 p-3">
            <div className="text-ink-500">{tx({ vi: 'Kế hoạch tham chiếu', en: 'Oracle benchmark', zh: '参考最优方案' })}</div>
            <div className="text-lg font-black tabular-nums text-emerald-600">{fmtM(report.oracle.result.valueM)}</div>
            <div className="text-[10.5px] text-ink-500">{tx({ vi: 'Tệp khách cuối kỳ', en: 'Equity', zh: '期末客资' })} {fmtM(report.oracle.result.equityEndM)}</div>
          </div>
          <div className="rounded-xl border border-slate-200 p-3">
            <div className="text-ink-500">{tx({ vi: 'Không làm CRM', en: 'Zero CRM', zh: '无 CRM 基线' })}</div>
            <div className="text-lg font-black tabular-nums text-ink-700">{fmtM(report.zeroM)}</div>
          </div>
        </div>
        <XYChart
          title={tx({ vi: 'Lợi nhuận góp tích lũy qua các tháng', en: 'Cumulative monthly profit', zh: '月度累计利润' })}
          series={[
            { name: tx({ vi: 'Của bạn', en: 'Yours', zh: '你的方案' }), color: '#2563eb', points: [{ x: 0, y: 0 }, ...cumStudent] },
            { name: tx({ vi: 'Tham chiếu', en: 'Oracle', zh: '参考最优' }), color: '#059669', dashed: true, points: [{ x: 0, y: 0 }, ...cumOracle] },
          ]}
          xLabel={tx({ vi: 'Tháng', en: 'Month', zh: '月份' })}
          yLabel={tx({ vi: 'Triệu đ', en: 'M VND', zh: 'M VND' })}
          height={200}
        />
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left [&_td]:whitespace-nowrap [&_th]:whitespace-nowrap min-w-[760px]">
            <thead>
              <tr className="border-b border-slate-200 text-ink-500">
                <th className="py-2 pr-2">{tx({ vi: 'Tháng', en: 'Month', zh: '月份' })}</th>
                <th className="py-2 px-2">{tx({ vi: 'Bối cảnh', en: 'Event', zh: '事件' })}</th>
                <th className="py-2 px-2 text-right">{tx({ vi: 'Của bạn', en: 'Yours', zh: '你的利润' })}</th>
                <th className="py-2 px-2 text-right">{tx({ vi: 'Tham chiếu', en: 'Oracle', zh: '参考' })}</th>
                <th className="py-2 pl-2">{tx({ vi: 'Tham chiếu đã làm gì', en: 'Oracle strategy', zh: '参考配置' })}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {sm.map((m, i) => (
                <tr key={m.label}>
                  <td className="py-2 pr-2 font-bold">{crmMonthLabel(i, m.label)}</td>
                  <td className="py-2 px-2">{crmEventTitle(m.eventId, EVENT_MAP[m.eventId].titleVi)}</td>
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
                  <b>{crmMonthLabel(m.ab!.month, m.label)}</b> – {variantTitle(m.ab!.variantId)}: {tx({ vi: 'tác động thật', en: 'true lift', zh: '真实提升' })} {lift > 0 ? '+' : ''}
                  {fmtPct(lift * 100)}. {tx({ vi: 'Bạn chọn', en: 'You chose', zh: '你的选择：' })} {mine ? tx({ vi: 'triển khai B', en: 'Ship B', zh: '上线 B' }) : tx({ vi: 'giữ A', en: 'Keep A', zh: '保留 A' })}:{' '}
                  <span className={right ? 'text-emerald-700 font-bold' : 'text-rose-600 font-bold'}>
                    {right
                      ? tx({ vi: 'đúng', en: 'correct', zh: '正确' })
                      : lift === 0
                        ? tx({ vi: 'không sai về lợi nhuận, nhưng kết luận B tốt hơn là dương tính giả', en: 'neutral profit, false-positive win', zh: '利润持平，但属假阳性误判' })
                        : tx({ vi: 'sai', en: 'wrong', zh: '错误' })}
                  </span>.
                </p>
              );
            })}
        </div>
        <p className="text-[11px] text-ink-600 leading-relaxed">
          {tx({
            vi: 'Kế hoạch tham chiếu biết trước bối cảnh mọi tháng và tác động thật của từng mẫu tin, tối ưu từng nhóm theo giá trị cả chiến dịch. Đây là mốc mạnh nhưng không phải tối ưu tuyệt đối. Điểm tính trên phương án của bạn với holdout = 0% để không phạt việc đo lường.',
            en: 'The oracle knows future events and true A/B effects, optimizing every segment across the full horizon. Grading evaluates your plan with holdout set to 0% so testing is never penalized.',
            zh: '参考方案预知事件与真实测试效果并全局寻优。评分按对照组 0% 核算你的方案，避免惩罚实验行为。',
          })}
        </p>
        <button
          type="button"
          onClick={onStart}
          className="px-4 py-2 rounded-xl border border-slate-200 hover:border-brand-500 text-xs font-bold text-ink-700 inline-flex items-center gap-1.5"
        >
          <Play className="w-3.5 h-3.5" /> {tx({ vi: 'Chơi lại chiến dịch mới', en: 'Play another campaign', zh: '重开新战役' })}
        </button>
      </section>
    </div>
  );
};
