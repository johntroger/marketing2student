import React from 'react';
import { CalendarRange, Flag, Loader2, Lock, Play, Trophy } from 'lucide-react';
import { EVENT_MAP, type IndustryModel } from '../../../services/pricingPsych/presets';
import type { Outcome, Plan, PriceState } from '../../../services/pricingPsych/engine';
import { MONTHS, MONTH_LABELS, type CampaignResult, type CampaignSetup, type OraclePlan } from '../../../services/pricingPsych/campaign';
import { XYChart } from '../budget/charts';
import { fmtM, fmtPct } from '../budget/format';
import { fmtPrice } from '../pricing/format';
import { useTranslation } from '../../../i18n';
import {
  prEventDesc,
  prEventLesson,
  prEventTitle,
  prIndStory,
  prMonthLabel,
  prReactionText,
  prTierTitle,
  simL,
} from '../simText';

export interface PricingCampaignState {
  seed: number;
  noiseSeed: number;
  setup: CampaignSetup;
  plans: Plan[];
}

export interface PricingCampaignReport {
  expected: CampaignResult;
  realized: CampaignResult;
  oracle: OraclePlan;
  baseM: number;
  grade: string;
  score: number;
  rawScore: number;
  capped: boolean;
  rewardVne: number;
}

export const planSummary = (ind: IndustryModel, p: Plan) => {
  const parts = [p.prices.map((v) => fmtPrice(v)).join(' / ')];
  if (p.decoy.on) parts.push(`${simL('chim mồi', 'decoy', '诱饵')} ${fmtPrice(p.decoy.price)} → ${prTierTitle(ind.id, p.decoy.target, ind.tiers[p.decoy.target].titleVi)}`);
  if (p.anchor.on) parts.push(`${simL('mỏ neo', 'anchor', '锚点')} ${fmtPrice(p.anchor.price)}`);
  parts.push(p.promoPct > 0 ? `${simL('giảm', 'off', '折')} ${p.promoPct}%` : simL('không giảm giá', 'no promo', '无促销'));
  return parts.join(' • ');
};

const avgRef = (ind: IndustryModel, s: PriceState) => s.ref.reduce((a, r, i) => a + r * ind.segments[i].size, 0) / ind.segments.reduce((a, x) => a + x.size, 0);

export const PricingCampaignPanel: React.FC<{
  ind: IndustryModel;
  campaign: PricingCampaignState | null;
  history: CampaignResult | null;
  preview: Outcome | null;
  monthState: PriceState | null;
  intelUnlocked: boolean;
  computing: boolean;
  report: PricingCampaignReport | null;
  onStart: () => void;
  onCommit: () => void;
}> = ({ ind, campaign, history, preview, monthState, intelUnlocked, computing, report, onStart, onCommit }) => {
  const { tx } = useTranslation();
  const mIndex = campaign ? campaign.plans.length : 0;
  const active = campaign !== null && mIndex < MONTHS;
  const midTier = prTierTitle(ind.id, 1, ind.tiers[1].titleVi);

  if (computing) {
    return (
      <div className="bg-white rounded-2xl shadow-soft border border-slate-200 p-8 flex items-center justify-center gap-2 text-sm font-semibold text-ink-700">
        <Loader2 className="w-4 h-4 animate-spin" /> {tx({ vi: 'Đang chạy 6 tháng và tính kế hoạch tham chiếu…', en: 'Simulating 6 months and computing benchmark plan…', zh: '正在模拟 6 个月并计算基准方案…' })}
      </div>
    );
  }

  if (!active && !report) {
    return (
      <div className="bg-white rounded-2xl shadow-soft border border-slate-200 p-6 space-y-4">
        <h3 className="text-sm font-extrabold text-ink-900 flex items-center gap-2">
          <CalendarRange className="w-4 h-4 text-brand-600" />
          {tx({ vi: `Chiến dịch tái cấu trúc giá 6 tháng: ${ind.brandVi}`, en: `6-month pricing campaign: ${ind.brandVi}`, zh: `6 个月定价重构战役：${ind.brandVi}` })}
        </h3>
        <p className="text-xs text-ink-700 leading-relaxed">{prIndStory(ind.id, ind.storyVi)}</p>
        <ul className="text-xs text-ink-700 space-y-1.5 list-disc pl-5 leading-relaxed">
          <li>{tx({ vi: 'Mỗi tháng bạn đặt giá 3 gói, chim mồi, mỏ neo và mức giảm giá rồi bấm Chốt.', en: 'Each month set 3 tier prices, decoy, anchor, and discount %, then commit.', zh: '每月配置三档价格、诱饵、锚点与折扣后点击确认。' })}</li>
          <li>
            {tx({
              vi: 'Khách nhớ giá: giá tham chiếu tháng sau dịch về phía giá họ vừa trả (60%) và giá đối thủ (40%), mỗi tháng đi được 35% quãng đường. Bỏ khuyến mãi đột ngột khiến khách thấy như bị tăng giá.',
              en: 'Reference prices adapt toward paid prices (60%) and rival prices (40%) at 35% per month. Ending discounts abruptly feels like a hike.',
              zh: '顾客具有价格记忆：参考价每月向实付价 (60%) 与竞品价 (40%) 移动 35%。突然停促会引发涨价感。',
            })}
          </li>
          <li>
            {tx({
              vi: 'Mỗi tháng có một biến cố: chi phí tăng, đối thủ giảm giá, mùa cao điểm, mega sale, thuế GTGT, sức mua yếu. Chi phí, thuế và giá đối thủ giữ tác động tới cuối kỳ.',
              en: 'Each month brings an event: cost inflation, rival cut, peak demand, mega sale, VAT change, or downturn. Cost, VAT, and rival cuts persist.',
              zh: '每月触发一个事件：成本上涨、竞品降价、旺季、大促、税率变化或疲软。成本、税率与竞品降价持续生效。',
            })}
          </li>
          <li>
            {tx({
              vi: `Đối thủ ăn miếng trả miếng: nếu gói ${ind.tiers[1].titleVi} của bạn rẻ hơn họ trên 7% trong khi bạn bán nhiều hơn, tháng sau họ giảm 7% (tối đa 25%). Bạn giữ giá thì họ nâng dần trở lại.`,
              en: `Tit-for-tat rival: if your ${midTier} undercuts them by >7% while outselling them, they cut 7% next month (cap −25%). Hold price and they edge back up.`,
              zh: `竞品博弈：若你的「${midTier}」比对方低超 7% 且销量领先，对方下月降价 7%（上限 −25%）。你稳价则对方逐步回调。`,
            })}
          </li>
          <li>
            {tx({
              vi: 'Điểm = phần giá trị (lợi nhuận 6 tháng + giá trị vị thế giá cuối kỳ) bạn tạo thêm so với giữ nguyên bảng giá cũ, chia cho phần kế hoạch tham chiếu tạo được. Dùng nút gợi ý tối ưu trong phiên này thì hạng tối đa là B.',
              en: 'Score = incremental value (6-month profit + terminal equity) over legacy pricing divided by the benchmark’s gain. Using the optimizer hint caps grade at B.',
              zh: '得分 =（6 月利润 + 期末价值）相对旧定价的增量 ÷ 基准增量。使用优化提示最高评 B。',
            })}
          </li>
        </ul>
        <button type="button" onClick={onStart} className="px-4 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold inline-flex items-center gap-1.5">
          <Play className="w-3.5 h-3.5" /> {tx({ vi: 'Khởi chạy chiến dịch', en: 'Start campaign', zh: '启动战役' })}
        </button>
      </div>
    );
  }

  if (active && campaign) {
    const ev = EVENT_MAP[campaign.setup.events[mIndex]];
    const mLbl = prMonthLabel(mIndex, MONTH_LABELS[mIndex]);
    const lastReaction = history?.months[history.months.length - 1]?.reaction ?? null;
    return (
      <div className="space-y-5">
        <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-sm font-extrabold text-ink-900">
              {mLbl} / {MONTHS}: {prEventTitle(ev.id, ev.titleVi)}
            </h3>
            <button type="button" onClick={onCommit} className="px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold inline-flex items-center gap-1.5">
              <Flag className="w-3.5 h-3.5" />
              {mIndex < MONTHS - 1
                ? tx({ vi: `Chốt ${mLbl.toLowerCase()}`, en: `Commit ${mLbl}`, zh: `确认 ${mLbl}` })
                : tx({ vi: 'Chốt tháng 6 và tổng kết', en: 'Commit Month 6 & report', zh: '确认第 6 月并总结' })}
            </button>
          </div>
          <p className="text-xs text-ink-600 leading-relaxed">
            {prEventDesc(ev.id, ev.descVi)} <i>{prEventLesson(ev.id, ev.lessonVi)}</i>
          </p>
          {lastReaction && (
            <div className={`rounded-xl p-3 text-xs ${lastReaction.kind === 'cut' ? 'bg-rose-50 border border-rose-200 text-rose-900' : 'bg-emerald-50 border border-emerald-200 text-emerald-900'}`}>
              {tx({ vi: 'Sau tháng trước: ', en: 'After last month: ', zh: '上月之后：' })}
              {prReactionText(ind.id, ind.rival.titleVi, ind.tiers[1].titleVi, lastReaction)}
            </div>
          )}
          {preview && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
              <div className="rounded-xl border border-slate-200 p-3">
                <div className="text-ink-500">{tx({ vi: 'Dự báo lợi nhuận tháng', en: 'Projected monthly profit', zh: '预测月利润' })}</div>
                <div className={`text-lg font-black tabular-nums ${preview.profitM >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>{fmtM(preview.profitM)}</div>
              </div>
              <div className="rounded-xl border border-slate-200 p-3">
                <div className="text-ink-500">{tx({ vi: 'Thị phần so với đối thủ', en: 'Share vs. rival', zh: '相对竞品份额' })}</div>
                <div className="text-lg font-black tabular-nums">{fmtPct(preview.marketSharePct, 1)}</div>
              </div>
              <div className="rounded-xl border border-slate-200 p-3">
                <div className="text-ink-500">{tx({ vi: 'Giá tham chiếu trung bình', en: 'Avg reference index', zh: '平均参考价指数' })}</div>
                <div className="text-lg font-black tabular-nums">{monthState ? fmtPct(avgRef(ind, monthState) * 100) : '–'}</div>
                <div className="text-[10.5px] text-ink-500">{tx({ vi: 'so với giá khách quen trả trong ngành', en: 'vs. baseline category price', zh: '对比行业基准价' })}</div>
              </div>
              <div className="rounded-xl border border-slate-200 p-3">
                <div className="text-ink-500">{tx({ vi: 'Giá đối thủ', en: 'Rival price', zh: '竞品价格' })}</div>
                <div className="text-lg font-black tabular-nums">{fmtPrice(preview.rivalPaid)}</div>
              </div>
            </div>
          )}
          <div className="text-[11px] text-ink-500">
            {tx({ vi: 'Lịch biến cố: ', en: 'Event schedule: ', zh: '事件日程：' })}
            {campaign.setup.events.map((id, i) => (
              <span key={i} className={`mr-2 ${i === mIndex ? 'font-bold text-ink-900' : ''}`}>
                {tx({ vi: `T${i + 1}`, en: `M${i + 1}`, zh: `M${i + 1}` })}: {i <= mIndex || intelUnlocked ? prEventTitle(id, EVENT_MAP[id].titleVi) : <Lock className="inline w-3 h-3" />}
              </span>
            ))}
            {!intelUnlocked && (
              <span>
                {tx({
                  vi: '(mở Nghiên cứu thị trường để xem trước; chiến dịch sẽ bị trừ chi phí nghiên cứu)',
                  en: '(unlock Market Research to peek ahead; campaign applies research deduction)',
                  zh: '（解锁市场调研可提前查看；战役结算扣除调研费）',
                })}
              </span>
            )}
          </div>
        </section>
        {history && history.months.length > 0 && (
          <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-3">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900">{tx({ vi: 'Kết quả thực tế các tháng đã chốt', en: 'Committed monthly results', zh: '已确认月份实际结果' })}</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left [&_td]:whitespace-nowrap [&_th]:whitespace-nowrap min-w-[760px]">
                <thead>
                  <tr className="border-b border-slate-200 text-ink-500">
                    <th className="py-2 pr-2">{tx({ vi: 'Tháng', en: 'Month', zh: '月份' })}</th>
                    <th className="py-2 px-2">{tx({ vi: 'Biến cố', en: 'Event', zh: '事件' })}</th>
                    <th className="py-2 px-2">{tx({ vi: 'Bảng giá', en: 'Pricing', zh: '定价方案' })}</th>
                    <th className="py-2 px-2 text-right">{tx({ vi: 'Giá tham chiếu TB', en: 'Avg Ref', zh: '参考价均值' })}</th>
                    <th className="py-2 px-2 text-right">{tx({ vi: 'Thị phần', en: 'Share', zh: '份额' })}</th>
                    <th className="py-2 pl-2 text-right">{tx({ vi: 'Lợi nhuận', en: 'Profit', zh: '利润' })}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {history.months.map((m, mi) => (
                    <tr key={m.label}>
                      <td className="py-2 pr-2 font-bold">{prMonthLabel(mi, m.label)}</td>
                      <td className="py-2 px-2">{prEventTitle(m.eventId, EVENT_MAP[m.eventId].titleVi)}</td>
                      <td className="py-2 px-2 text-[11px] text-ink-600">{planSummary(ind, m.plan)}</td>
                      <td className="py-2 px-2 text-right tabular-nums">{fmtPct(avgRef(ind, m.stateStart) * 100)}</td>
                      <td className="py-2 px-2 text-right tabular-nums">{fmtPct(m.outcome.marketSharePct, 1)}</td>
                      <td className={`py-2 pl-2 text-right tabular-nums font-bold ${m.outcome.profitM >= 0 ? '' : 'text-rose-600'}`}>{fmtM(m.outcome.profitM)}</td>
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
  const sm = report.expected.months;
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
          {tx({
            vi: `Tổng kết chiến dịch: hạng ${report.grade} (${report.score}/100)`,
            en: `Campaign summary: Grade ${report.grade} (${report.score}/100)`,
            zh: `战役总结：评级 ${report.grade}（${report.score}/100）`,
          })}
        </h3>
        {report.capped && (
          <p className="text-xs text-amber-800">
            {tx({
              vi: `Điểm gốc ${report.rawScore}/100, giới hạn ở hạng B vì đã dùng gợi ý tối ưu trong phiên. Chơi lại mà không dùng gợi ý để được xếp hạng đầy đủ.`,
              en: `Raw score ${report.rawScore}/100, capped at B because the optimizer hint was used. Replay without hints for full ranking.`,
              zh: `原始得分 ${report.rawScore}/100，因使用优化提示封顶 B 级。不使用提示重玩可获得完整评级。`,
            })}
          </p>
        )}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="rounded-xl border border-slate-200 p-3">
            <div className="text-ink-500">{tx({ vi: 'Giá trị của bạn (lợi nhuận + vị thế cuối kỳ)', en: 'Your value (profit + terminal equity)', zh: '你的总价值（利润 + 期末资产）' })}</div>
            <div className="text-lg font-black tabular-nums text-brand-600">{fmtM(report.expected.valueM)}</div>
            <div className="text-[10.5px] text-ink-500">
              {tx({
                vi: `Vị thế cuối kỳ ${fmtM(report.expected.terminalM)} • thực tế có nhiễu: ${fmtM(report.realized.valueM)}`,
                en: `Terminal equity ${fmtM(report.expected.terminalM)} • realized w/ noise: ${fmtM(report.realized.valueM)}`,
                zh: `期末资产 ${fmtM(report.expected.terminalM)} • 含噪声实际值：${fmtM(report.realized.valueM)}`,
              })}
            </div>
          </div>
          <div className="rounded-xl border border-slate-200 p-3">
            <div className="text-ink-500">{tx({ vi: 'Kế hoạch tham chiếu', en: 'Benchmark plan', zh: '基准方案' })}</div>
            <div className="text-lg font-black tabular-nums text-emerald-600">{fmtM(report.oracle.result.valueM)}</div>
            <div className="text-[10.5px] text-ink-500">{tx({ vi: 'Vị thế cuối kỳ', en: 'Terminal equity', zh: '期末资产' })} {fmtM(report.oracle.result.terminalM)}</div>
          </div>
          <div className="rounded-xl border border-slate-200 p-3">
            <div className="text-ink-500">{tx({ vi: 'Giữ nguyên bảng giá cũ', en: 'Keep legacy pricing', zh: '维持原定价' })}</div>
            <div className="text-lg font-black tabular-nums text-ink-700">{fmtM(report.baseM)}</div>
          </div>
        </div>
        <XYChart
          title={tx({ vi: 'Lợi nhuận tích lũy qua các tháng', en: 'Cumulative profit by month', zh: '各月累计利润' })}
          series={[
            { name: tx({ vi: 'Của bạn', en: 'Yours', zh: '你的方案' }), color: '#2563eb', points: [{ x: 0, y: 0 }, ...cumStudent] },
            { name: tx({ vi: 'Tham chiếu', en: 'Benchmark', zh: '基准方案' }), color: '#059669', dashed: true, points: [{ x: 0, y: 0 }, ...cumOracle] },
          ]}
          xLabel={tx({ vi: 'Tháng', en: 'Month', zh: '月份' })}
          yLabel={tx({ vi: 'Triệu đ', en: 'M VND', zh: '百万盾' })}
          zeroLine
          height={200}
        />
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left [&_td]:whitespace-nowrap [&_th]:whitespace-nowrap min-w-[860px]">
            <thead>
              <tr className="border-b border-slate-200 text-ink-500">
                <th className="py-2 pr-2">{tx({ vi: 'Tháng', en: 'Month', zh: '月份' })}</th>
                <th className="py-2 px-2">{tx({ vi: 'Biến cố', en: 'Event', zh: '事件' })}</th>
                <th className="py-2 px-2 text-right">{tx({ vi: 'Của bạn', en: 'Yours', zh: '你的' })}</th>
                <th className="py-2 px-2 text-right">{tx({ vi: 'Tham chiếu', en: 'Benchmark', zh: '基准' })}</th>
                <th className="py-2 pl-2">{tx({ vi: 'Tham chiếu đã làm gì', en: 'What the benchmark did', zh: '基准策略动作' })}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {sm.map((m, i) => (
                <tr key={m.label}>
                  <td className="py-2 pr-2 font-bold">{prMonthLabel(i, m.label)}</td>
                  <td className="py-2 px-2">{prEventTitle(m.eventId, EVENT_MAP[m.eventId].titleVi)}</td>
                  <td className="py-2 px-2 text-right tabular-nums">{fmtM(m.outcome.profitM)}</td>
                  <td className="py-2 px-2 text-right tabular-nums">{fmtM(om[i]?.outcome.profitM ?? 0)}</td>
                  <td className="py-2 pl-2 text-[11px] text-ink-600 !whitespace-normal min-w-[380px]">
                    {om[i] ? planSummary(ind, om[i].plan) : '–'}
                    {om[i]?.reaction ? ` (${prReactionText(ind.id, ind.rival.titleVi, ind.tiers[1].titleVi, om[i].reaction!)})` : ''}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-[11px] text-ink-600 leading-relaxed">
          {tx({
            vi: 'Kế hoạch tham chiếu biết trước mọi biến cố và tối ưu từng tháng theo giá trị cả chiến dịch. Đây là mốc mạnh nhưng không phải tối ưu tuyệt đối. Điểm tính trên kết quả không nhiễu để may rủi của thị trường không ảnh hưởng tới hạng.',
            en: 'The benchmark knows every event ahead of time and optimizes for total campaign value. Grading uses noise-free outcomes so luck does not affect your grade.',
            zh: '基准方案预知所有事件并逐月优化战役总价值。评分采用去噪结果，避免市场运气影响评级。',
          })}
        </p>
        <button
          type="button"
          onClick={onStart}
          className="px-4 py-2 rounded-xl border border-slate-200 hover:border-brand-500 text-xs font-bold text-ink-700 inline-flex items-center gap-1.5"
        >
          <Play className="w-3.5 h-3.5" /> {tx({ vi: 'Chơi lại chiến dịch mới', en: 'Play a new campaign', zh: '开启新战役' })}
        </button>
      </section>
    </div>
  );
};
