import React from 'react';
import { CalendarRange, Flag, Loader2, Lock, Play, Trophy } from 'lucide-react';
import { EVENT_MAP, TARGET_MODES, type IndustryModel } from '../../../services/stp4p/presets';
import type { Outcome, Plan } from '../../../services/stp4p/engine';
import { QUARTERS, QUARTER_LABELS, type CampaignResult, type CampaignSetup, type OraclePlan } from '../../../services/stp4p/campaign';
import { XYChart } from '../budget/charts';
import { fmtM, fmtPct, fmtVnd } from '../budget/format';
import { useTranslation } from '../../../i18n';
import {
  STP_TARGET_MODE_TEXT,
  simL,
  stpCompByTitle,
  stpEventDesc,
  stpEventLesson,
  stpEventTitle,
  stpIndStory,
  stpQuarterLabel,
  stpSegTitle,
} from '../simText';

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
      ? simL('Đại trà', 'Mass', '大众市场')
      : p.targeting === 'focus'
        ? stpSegTitle(ind.id, ind.segments[p.primary].id, ind.segments[p.primary].titleVi)
        : `${stpSegTitle(ind.id, ind.segments[p.primary].id, ind.segments[p.primary].titleVi)} + ${stpSegTitle(ind.id, ind.segments[p.secondary].id, ind.segments[p.secondary].titleVi)}`;
  return `${who} • (${p.pos[0]}; ${p.pos[1]}) • ${fmtVnd(p.priceVnd)} • ${simL('phủ', 'cov', '覆盖')} ${p.cov.trad}/${p.cov.modern}/${p.cov.online}% • ${simL('QC', 'promo', '传播')} ${fmtM(p.promoM)}`;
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
  const { tx } = useTranslation();
  const qIndex = campaign ? campaign.plans.length : 0;
  const active = campaign !== null && qIndex < QUARTERS;

  if (computing) {
    return (
      <div className="bg-white rounded-2xl shadow-soft border border-slate-200 p-8 flex items-center justify-center gap-2 text-sm font-semibold text-ink-700">
        <Loader2 className="w-4 h-4 animate-spin" /> {tx({ vi: 'Đang chạy 4 quý và tính kế hoạch tham chiếu…', en: 'Simulating 4 quarters and computing benchmark plan…', zh: '正在模拟 4 个季度并计算基准方案…' })}
      </div>
    );
  }

  if (!active && !report) {
    return (
      <div className="bg-white rounded-2xl shadow-soft border border-slate-200 p-6 space-y-4">
        <h3 className="text-sm font-extrabold text-ink-900 flex items-center gap-2">
          <CalendarRange className="w-4 h-4 text-brand-600" />
          {tx({ vi: `Chiến dịch tái định vị 4 quý: ${ind.brandVi}`, en: `4-quarter repositioning campaign: ${ind.brandVi}`, zh: `4 季度品牌再定位战役：${ind.brandVi}` })}
        </h3>
        <p className="text-xs text-ink-700 leading-relaxed">{stpIndStory(ind.id, ind.storyVi)}</p>
        <ul className="text-xs text-ink-700 space-y-1.5 list-disc pl-5 leading-relaxed">
          <li>{tx({ vi: 'Mỗi quý bạn chọn mục tiêu, vị trí sản phẩm, giá, độ phủ kênh và truyền thông rồi bấm Chốt.', en: 'Each quarter, set target, position, price, distribution, and promotion, then commit.', zh: '每季度设定目标、定位、价格、渠道覆盖与传播后点击确认。' })}</li>
          <li>
            {tx({
              vi: 'Nhận thức không đổi ngay: khách chỉ dần nhận ra sản phẩm mới, nhanh hơn khi truyền thông đủ mạnh và tập trung. Nhận biết cũng tích lũy dần qua các quý. Đổi công thức hay thiết kế tốn chi phí một lần.',
              en: 'Perception lags: buyers gradually notice the new product, faster with strong focused media. Awareness accumulates across quarters. Reformulation incurs a one-off cost.',
              zh: '认知不会瞬间改变：强而聚焦的传播可加速感知迁移。知名度跨季积累，改配方/设计需一次性费用。',
            })}
          </li>
          <li>
            {tx({
              vi: 'Mỗi quý có một biến cố: mùa cao điểm, đối thủ giảm giá, hàng bắt chước, giá nguyên liệu, xu hướng mới, phí kênh tăng… Một số biến cố giữ tác động tới cuối chiến dịch.',
              en: 'Each quarter brings an event: peak demand, rival price cuts, copycats, input cost hikes, trend shifts, or channel fee increases. Some persist to campaign end.',
              zh: '每季发生一个事件：旺季、竞品降价、模仿者切入、原料涨价、趋势迁移、渠道涨费等；部分事件将持续至战役结束。',
            })}
          </li>
          <li>
            {tx({
              vi: 'Đối thủ phản ứng: nếu bạn vượt họ ở phân khúc sân nhà với thị phần trên 15%, họ giảm giá 7% từ quý sau.',
              en: 'Rival reaction: if you beat them in their home segment with >15% share, they cut price 7% next quarter.',
              zh: '竞品反击：若你在其主力细分拿到超过 15% 份额并超越对方，对方下季将降价 7%。',
            })}
          </li>
          <li>
            {tx({
              vi: 'Điểm = phần giá trị (lợi nhuận 4 quý + giá trị vị thế thương hiệu cuối kỳ) bạn tạo thêm so với giữ nguyên chiến lược cũ, chia cho phần kế hoạch tham chiếu tạo được.',
              en: 'Score = incremental value (4-quarter profit + terminal brand equity) over legacy strategy, divided by the benchmark plan’s incremental value.',
              zh: '得分 =（4 季利润 + 期末品牌资产价值）相对旧方案的增量 ÷ 基准方案增量。',
            })}
          </li>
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
    const ev = EVENT_MAP[campaign.setup.events[qIndex]];
    const qLbl = stpQuarterLabel(qIndex, QUARTER_LABELS[qIndex]);
    const lastReactions = history?.quarters[history.quarters.length - 1]?.reactions ?? [];
    return (
      <div className="space-y-5">
        <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-sm font-extrabold text-ink-900">
              {qLbl} / {QUARTERS}: {stpEventTitle(ev.id, ev.titleVi)}
            </h3>
            <button
              type="button"
              onClick={onCommit}
              className="px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold inline-flex items-center gap-1.5"
            >
              <Flag className="w-3.5 h-3.5" />
              {qIndex < QUARTERS - 1
                ? tx({ vi: `Chốt ${qLbl}`, en: `Commit ${qLbl}`, zh: `确认 ${qLbl}` })
                : tx({ vi: 'Chốt quý 4 và tổng kết', en: 'Commit Q4 & view report', zh: '确认第 4 季并总结' })}
            </button>
          </div>
          <p className="text-xs text-ink-600 leading-relaxed">
            {stpEventDesc(ind.id, ev.id, ev.descVi, ind.attrs[0].titleVi, ind.attrs[1].titleVi)} <i>{stpEventLesson(ev.id, ev.lessonVi)}</i>
          </p>
          {lastReactions.length > 0 && (
            <div className="rounded-xl bg-amber-50 border border-amber-200 p-3 text-xs text-amber-900">
              {tx({ vi: 'Đối thủ phản ứng sau quý trước: ', en: 'Competitor reactions from last quarter: ', zh: '上季竞品反应：' })}
              {lastReactions
                .map((r) => {
                  const comp = stpCompByTitle(ind.id, r.competitor);
                  const segObj = ind.segments.find((s) => s.titleVi === r.segment);
                  const seg = segObj ? stpSegTitle(ind.id, segObj.id, segObj.titleVi) : r.segment;
                  return tx({
                    vi: `${comp} giảm giá 7% để giữ ${seg.toLowerCase()}`,
                    en: `${comp} cut price 7% to defend ${seg}`,
                    zh: `${comp} 降价 7% 以守住${seg}`,
                  });
                })
                .join('; ')}
              .
            </div>
          )}
          {preview && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
              <div className="rounded-xl border border-slate-200 p-3">
                <div className="text-ink-500">{tx({ vi: 'Dự báo lợi nhuận quý', en: 'Projected qtr profit', zh: '预测季度利润' })}</div>
                <div className={`text-lg font-black tabular-nums ${preview.profitM >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>{fmtM(preview.profitM)}</div>
              </div>
              <div className="rounded-xl border border-slate-200 p-3">
                <div className="text-ink-500">{tx({ vi: 'Thị phần giá trị', en: 'Value share', zh: '销售额份额' })}</div>
                <div className="text-lg font-black tabular-nums">{fmtPct(preview.valueSharePct, 1)}</div>
              </div>
              <div className="rounded-xl border border-slate-200 p-3">
                <div className="text-ink-500">{tx({ vi: 'Khách nhận thức bạn ở', en: 'Perceived position', zh: '当前认知坐标' })}</div>
                <div className="text-lg font-black tabular-nums">
                  ({preview.perceived[0].toFixed(1)}; {preview.perceived[1].toFixed(1)})
                </div>
              </div>
              <div className="rounded-xl border border-slate-200 p-3">
                <div className="text-ink-500">{tx({ vi: 'Chi phí đổi sản phẩm', en: 'Reformulation cost', zh: '产品改造费' })}</div>
                <div className={`text-lg font-black tabular-nums ${preview.reformM > 0 ? 'text-rose-600' : ''}`}>{fmtM(preview.reformM)}</div>
              </div>
            </div>
          )}
          <div className="text-[11px] text-ink-500">
            {tx({ vi: 'Lịch biến cố: ', en: 'Event schedule: ', zh: '事件日程：' })}
            {campaign.setup.events.map((id, i) => (
              <span key={i} className={`mr-2 ${i === qIndex ? 'font-bold text-ink-900' : ''}`}>
                {stpQuarterLabel(i, QUARTER_LABELS[i])}: {i <= qIndex || intelUnlocked ? stpEventTitle(id, EVENT_MAP[id].titleVi) : <Lock className="inline w-3 h-3" />}
              </span>
            ))}
            {!intelUnlocked && (
              <span>
                {tx({
                  vi: '(mở Nghiên cứu thị trường để xem trước; chiến dịch sẽ bị trừ chi phí nghiên cứu)',
                  en: '(unlock Market Research to peek ahead; campaign reward applies research deduction)',
                  zh: '（解锁市场调研可提前查看；战役结算将扣除调研费）',
                })}
              </span>
            )}
          </div>
        </section>
        {history && history.quarters.length > 0 && (
          <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-3">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900">{tx({ vi: 'Kết quả thực tế các quý đã chốt', en: 'Committed quarter results', zh: '已确认季度实际结果' })}</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left [&_td]:whitespace-nowrap [&_th]:whitespace-nowrap min-w-[700px]">
                <thead>
                  <tr className="border-b border-slate-200 text-ink-500">
                    <th className="py-2 pr-2">{tx({ vi: 'Quý', en: 'Quarter', zh: '季度' })}</th>
                    <th className="py-2 px-2">{tx({ vi: 'Biến cố', en: 'Event', zh: '事件' })}</th>
                    <th className="py-2 px-2 text-right">{tx({ vi: 'Nhận thức (x; y)', en: 'Perceived (x; y)', zh: '认知 (x; y)' })}</th>
                    <th className="py-2 px-2 text-right">{tx({ vi: 'Nhận biết TB', en: 'Avg awareness', zh: '平均知名度' })}</th>
                    <th className="py-2 px-2 text-right">{tx({ vi: 'Thị phần giá trị', en: 'Value share', zh: '销售额份额' })}</th>
                    <th className="py-2 pl-2 text-right">{tx({ vi: 'Lợi nhuận', en: 'Profit', zh: '利润' })}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {history.quarters.map((q, qi) => (
                    <tr key={q.label}>
                      <td className="py-2 pr-2 font-bold">{stpQuarterLabel(qi, q.label)}</td>
                      <td className="py-2 px-2">{stpEventTitle(q.eventId, EVENT_MAP[q.eventId].titleVi)}</td>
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
          {tx({
            vi: `Tổng kết chiến dịch: hạng ${report.grade} (${report.score}/100)`,
            en: `Campaign summary: Grade ${report.grade} (${report.score}/100)`,
            zh: `战役总结：评级 ${report.grade}（${report.score}/100）`,
          })}
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="rounded-xl border border-slate-200 p-3">
            <div className="text-ink-500">{tx({ vi: 'Giá trị của bạn (lợi nhuận + vị thế cuối kỳ)', en: 'Your value (profit + terminal equity)', zh: '你的总价值（利润 + 期末资产）' })}</div>
            <div className="text-lg font-black tabular-nums text-brand-600">{fmtM(report.expected.valueM)}</div>
            <div className="text-[10.5px] text-ink-500">
              {tx({
                vi: `Vị thế cuối kỳ ${fmtM(report.expected.terminalM)} • thực tế có nhiễu thị trường: ${fmtM(report.realized.valueM)}`,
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
            <div className="text-ink-500">{tx({ vi: 'Giữ nguyên chiến lược cũ', en: 'Keep legacy strategy', zh: '维持原策略' })}</div>
            <div className="text-lg font-black tabular-nums text-ink-700">{fmtM(report.baseM)}</div>
          </div>
        </div>
        <XYChart
          title={tx({ vi: 'Lợi nhuận tích lũy qua các quý', en: 'Cumulative profit by quarter', zh: '各季度累计利润' })}
          series={[
            { name: tx({ vi: 'Của bạn', en: 'Yours', zh: '你的方案' }), color: '#2563eb', points: [{ x: 0, y: 0 }, ...cumStudent] },
            { name: tx({ vi: 'Tham chiếu', en: 'Benchmark', zh: '基准方案' }), color: '#059669', dashed: true, points: [{ x: 0, y: 0 }, ...cumOracle] },
          ]}
          xLabel={tx({ vi: 'Quý', en: 'Quarter', zh: '季度' })}
          yLabel={tx({ vi: 'Triệu đ', en: 'M VND', zh: '百万盾' })}
          zeroLine
          height={200}
        />
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left [&_td]:whitespace-nowrap [&_th]:whitespace-nowrap min-w-[820px]">
            <thead>
              <tr className="border-b border-slate-200 text-ink-500">
                <th className="py-2 pr-2">{tx({ vi: 'Quý', en: 'Quarter', zh: '季度' })}</th>
                <th className="py-2 px-2">{tx({ vi: 'Biến cố', en: 'Event', zh: '事件' })}</th>
                <th className="py-2 px-2 text-right">{tx({ vi: 'Của bạn', en: 'Yours', zh: '你的' })}</th>
                <th className="py-2 px-2 text-right">{tx({ vi: 'Tham chiếu', en: 'Benchmark', zh: '基准' })}</th>
                <th className="py-2 pl-2">{tx({ vi: 'Tham chiếu đã làm gì', en: 'What the benchmark did', zh: '基准策略动作' })}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {sq.map((q, i) => (
                <tr key={q.label}>
                  <td className="py-2 pr-2 font-bold">{stpQuarterLabel(i, q.label)}</td>
                  <td className="py-2 px-2">{stpEventTitle(q.eventId, EVENT_MAP[q.eventId].titleVi)}</td>
                  <td className="py-2 px-2 text-right tabular-nums">{fmtM(q.outcome.profitM)}</td>
                  <td className="py-2 px-2 text-right tabular-nums">{fmtM(oq[i]?.outcome.profitM ?? 0)}</td>
                  <td className="py-2 pl-2 text-[11px] text-ink-600 !whitespace-normal min-w-[360px]">
                    {oq[i]
                      ? `${STP_TARGET_MODE_TEXT[oq[i].plan.targeting] ? tx(STP_TARGET_MODE_TEXT[oq[i].plan.targeting].title) : TARGET_MODES[oq[i].plan.targeting].titleVi}: ${planSummary(ind, oq[i].plan)}`
                      : '–'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-[11px] text-ink-600 leading-relaxed">
          {tx({
            vi: 'Kế hoạch tham chiếu biết trước mọi biến cố và tối ưu từng quý theo giá trị cả chiến dịch. Đây là mốc mạnh nhưng không phải tối ưu tuyệt đối. Điểm tính trên kết quả không nhiễu để may rủi của thị trường không ảnh hưởng tới hạng.',
            en: 'The benchmark knows every event in advance and optimizes each quarter for total campaign value. Grading uses noise-free results so market luck does not affect your grade.',
            zh: '基准方案预知所有事件并逐季优化战役总价值。评分采用去噪结果，确保市场运气不影响评级。',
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
