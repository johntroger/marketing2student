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
import { useTranslation } from '../../../i18n';
import { semEventDesc, semEventLesson, semEventTitle, SEM_INDUSTRY_TEXT, semQuarterLabel } from '../simText';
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

const QuarterRow: React.FC<{ q: QuarterResult; idx: number }> = ({ q, idx }) => (
  <tr>
    <td className="py-2 pr-2 font-bold">{semQuarterLabel(idx, q.label)}</td>
    <td className="py-2 px-2">{EVENT_MAP[q.eventId] ? semEventTitle(q.eventId, EVENT_MAP[q.eventId].titleVi) : ''}</td>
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
  const { tx } = useTranslation();
  const qIndex = campaign ? campaign.decisions.length : 0;
  const active = campaign !== null && qIndex < QUARTERS;

  if (computing) {
    return (
      <div className="bg-white rounded-2xl shadow-soft border border-slate-200 p-8 flex items-center justify-center gap-2 text-sm font-semibold text-ink-700">
        <Loader2 className="w-4 h-4 animate-spin" /> {tx({ vi: 'Đang chạy 12 tháng và tính kế hoạch tham chiếu…', en: 'Simulating 12 months & computing oracle plan…', zh: '正在模拟 12 个月并计算参考方案…' })}
      </div>
    );
  }

  if (!active && !report) {
    return (
      <div className="bg-white rounded-2xl shadow-soft border border-slate-200 p-6 space-y-4">
        <h3 className="text-sm font-extrabold text-ink-900 flex items-center gap-2">
          <CalendarRange className="w-4 h-4 text-brand-600" />
          {tx({ vi: 'Chiến dịch Search 4 quý (12 tháng)', en: '4-quarter Search campaign (12 months)', zh: '4 季度搜索营销战役（12 个月）' })}
        </h3>
        <ul className="text-xs text-ink-700 space-y-1.5 list-disc pl-5 leading-relaxed">
          <li>{tx({ vi: 'Mỗi quý bạn chỉnh giá thầu, đối sánh, ngân sách, chất lượng quảng cáo và kế hoạch SEO/GEO rồi bấm Chốt.', en: 'Each quarter you tune bids, match types, budget, ad quality, and SEO/GEO spend, then lock it in.', zh: '每季度调整出价、匹配方式、预算、广告质量及 SEO/GEO 计划并锁定。' })}</li>
          <li>{tx({ vi: 'Mỗi quý có một biến cố: đối thủ đấu thầu thương hiệu, Core Update, AI Overviews mở rộng, cuộc chiến CPC; Quý 4 là mùa cao điểm.', en: 'Each quarter triggers an event: brand bidding, Core Update, AI Overviews expansion, CPC war, and Q4 peak season.', zh: '每季度触发市场事件：竞品抢品牌词、核心算法更新、AI Overview 扩面、CPC 价格战及 Q4 旺季。' })}</li>
          <li>{tx({ vi: 'Đối thủ phản ứng: nếu bạn chiếm vị trí 1 quá lâu, họ tăng giá thầu ở quý sau.', en: 'Rivals adapt: holding #1 too aggressively pushes them to raise bids next quarter.', zh: '竞品会反击：若你长期霸占第 1 位，次季对方将提高出价。' })}</li>
          <li>{tx({ vi: `SEO tích lũy qua các quý; sau quý 4 độ uy tín bạn xây được còn tạo lợi nhuận thêm ${TAIL_MONTHS} tháng và được tính vào điểm.`, en: `SEO compounds across quarters; built authority keeps paying off for ${TAIL_MONTHS} tail months included in your grade.`, zh: `SEO 跨季累积，第 4 季结束后仍贡献 ${TAIL_MONTHS} 个月长尾收益并计入评分。` })}</li>
          <li>{tx({ vi: 'Điểm = phần lợi nhuận bạn tạo thêm so với “không làm gì”, chia cho phần mà kế hoạch tham chiếu tạo được. Kết quả thực tế có nhiễu ±8%.', en: 'Score = incremental profit over doing nothing ÷ oracle incremental profit. Realized numbers carry ±8% noise.', zh: '得分 = 对比零投入的增量利润 ÷ 参考方案增量利润。实际数据含 ±8% 噪声。' })}</li>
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
    const event = EVENT_MAP[campaign.calendar[qIndex]];
    return (
      <div className="space-y-5">
        <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-sm font-extrabold text-ink-900">
              {semQuarterLabel(qIndex, QUARTER_LABELS[qIndex])} / {QUARTERS}: {semEventTitle(event.id, event.titleVi)}
            </h3>
            <button
              type="button"
              onClick={onCommit}
              className="px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold inline-flex items-center gap-1.5"
            >
              <Flag className="w-3.5 h-3.5" />
              {qIndex < QUARTERS - 1
                ? tx({ vi: `Chốt ${QUARTER_LABELS[qIndex]}`, en: `Lock ${semQuarterLabel(qIndex, QUARTER_LABELS[qIndex])}`, zh: `锁定${semQuarterLabel(qIndex, QUARTER_LABELS[qIndex])}` })
                : tx({ vi: 'Chốt Quý 4 và tổng kết', en: 'Lock Q4 & finish', zh: '锁定 Q4 并结算' })}
            </button>
          </div>
          <p className="text-xs text-ink-600 leading-relaxed">
            {semEventDesc(event.id, event.descVi)} <i>{semEventLesson(event.id, event.lessonVi)}</i>
          </p>
          {preview && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
              <div className="rounded-xl border border-slate-200 p-3">
                <div className="text-ink-500">{tx({ vi: 'Dự báo lợi nhuận quý', en: 'Projected qtr profit', zh: '本季预计利润' })}</div>
                <div className={`text-lg font-black tabular-nums ${preview.profitM >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                  {fmtM(preview.profitM)}
                </div>
              </div>
              <div className="rounded-xl border border-slate-200 p-3">
                <div className="text-ink-500">{tx({ vi: 'Chi quảng cáo quý', en: 'Quarterly ad spend', zh: '本季广告花费' })}</div>
                <div className="text-lg font-black tabular-nums">{fmtM(preview.adSpendM)}</div>
              </div>
              <div className="rounded-xl border border-slate-200 p-3">
                <div className="text-ink-500">{tx({ vi: 'Click trả phí / tự nhiên', en: 'Paid / organic clicks', zh: '付费 / 自然点击' })}</div>
                <div className="text-lg font-black tabular-nums">
                  {fmtNum(preview.paidClicks)} / <span className="text-emerald-600">{fmtNum(preview.orgClicks)}</span>
                </div>
              </div>
              <div className="rounded-xl border border-slate-200 p-3">
                <div className="text-ink-500">{SEM_INDUSTRY_TEXT[ind.id] ? tx(SEM_INDUSTRY_TEXT[ind.id].conv) : ind.convLabel}</div>
                <div className="text-lg font-black tabular-nums">{fmtNum(preview.conversions)}</div>
              </div>
            </div>
          )}
          <div className="text-[11px] text-ink-500">
            {tx({ vi: 'Lịch biến cố:', en: 'Event calendar:', zh: '事件日历：' })}{' '}
            {campaign.calendar.map((id, i) => (
              <span key={i} className={`mr-2 ${i === qIndex ? 'font-bold text-ink-900' : ''}`}>
                {semQuarterLabel(i, QUARTER_LABELS[i])}: {i <= qIndex || intelUnlocked ? semEventTitle(id, EVENT_MAP[id].titleVi) : <Lock className="inline w-3 h-3" />}
              </span>
            ))}
            {!intelUnlocked && <span>{tx({ vi: '(mở Nghiên cứu thị trường để xem trước; chiến dịch sẽ bị trừ chi phí nghiên cứu)', en: '(unlock Market Research to peek ahead; billed to campaign)', zh: '（解锁市场调研可提前查看，战役会扣除调研费）' })}</span>}
          </div>
        </section>
        {history && history.quarters.length > 0 && (
          <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-3">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900">{tx({ vi: 'Kết quả thực tế các quý đã chốt', en: 'Completed quarters', zh: '已完成季度实绩' })}</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left [&_td]:whitespace-nowrap [&_th]:whitespace-nowrap min-w-[640px]">
                <thead>
                  <tr className="border-b border-slate-200 text-ink-500">
                    <th className="py-2 pr-2">{tx({ vi: 'Quý', en: 'Quarter', zh: '季度' })}</th>
                    <th className="py-2 px-2">{tx({ vi: 'Bối cảnh', en: 'Event', zh: '事件' })}</th>
                    <th className="py-2 px-2 text-right">{tx({ vi: 'Chi QC', en: 'Ad spend', zh: '广告费' })}</th>
                    <th className="py-2 px-2 text-right">{tx({ vi: 'SEO & tối ưu', en: 'SEO & opt.', zh: 'SEO 与优化' })}</th>
                    <th className="py-2 px-2 text-right">{tx({ vi: 'Click trả phí', en: 'Paid clicks', zh: '付费点击' })}</th>
                    <th className="py-2 px-2 text-right">{tx({ vi: 'Click tự nhiên', en: 'Organic clicks', zh: '自然点击' })}</th>
                    <th className="py-2 pl-2 text-right">{tx({ vi: 'Lợi nhuận', en: 'Profit', zh: '利润' })}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {history.quarters.map((q, idx) => (
                    <QuarterRow key={q.label} q={q} idx={idx} />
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
          {tx({ vi: `Tổng kết: hạng ${report.grade} (${report.score}/100)`, en: `Summary: Grade ${report.grade} (${report.score}/100)`, zh: `结算：评级 ${report.grade}（${report.score}/100）` })}
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="rounded-xl border border-slate-200 p-3">
            <div className="text-ink-500">{tx({ vi: `Giá trị của bạn (12 tháng + ${TAIL_MONTHS} tháng đuôi)`, en: `Your value (12 mo + ${TAIL_MONTHS} tail mo)`, zh: `你的总价值（12 月 + ${TAIL_MONTHS} 月长尾）` })}</div>
            <div className="text-lg font-black tabular-nums text-brand-600">{fmtM(report.expected.totalM)}</div>
            <div className="text-[10.5px] text-ink-500">{tx({ vi: `Thực tế có nhiễu: ${fmtM(report.realized.totalM)}`, en: `Realized (w/ noise): ${fmtM(report.realized.totalM)}`, zh: `含噪声实际值：${fmtM(report.realized.totalM)}` })}</div>
          </div>
          <div className="rounded-xl border border-slate-200 p-3">
            <div className="text-ink-500">{tx({ vi: 'Kế hoạch tham chiếu', en: 'Oracle benchmark', zh: '参考最优方案' })}</div>
            <div className="text-lg font-black tabular-nums text-emerald-600">{fmtM(report.oracle.result.totalM)}</div>
          </div>
          <div className="rounded-xl border border-slate-200 p-3">
            <div className="text-ink-500">{tx({ vi: 'Không quảng cáo, không SEO', en: 'Zero ads, zero SEO', zh: '零广告、零 SEO' })}</div>
            <div className="text-lg font-black tabular-nums text-ink-700">{fmtM(report.zeroM)}</div>
          </div>
        </div>
        <XYChart
          title={tx({ vi: 'Lợi nhuận tích lũy theo quý (chưa tính phần đuôi)', en: 'Cumulative quarterly profit (excl. tail)', zh: '季度累计利润（不含长尾）' })}
          series={[
            { name: tx({ vi: 'Của bạn', en: 'Yours', zh: '你的方案' }), color: '#2563eb', points: [{ x: 0, y: 0 }, ...cumStudent] },
            { name: tx({ vi: 'Tham chiếu', en: 'Oracle', zh: '参考最优' }), color: '#059669', dashed: true, points: [{ x: 0, y: 0 }, ...cumOracle] },
          ]}
          xLabel={tx({ vi: 'Quý', en: 'Quarter', zh: '季度' })}
          yLabel={tx({ vi: 'Triệu đ', en: 'M VND', zh: 'M VND' })}
          height={200}
        />
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left [&_td]:whitespace-nowrap [&_th]:whitespace-nowrap min-w-[560px]">
            <thead>
              <tr className="border-b border-slate-200 text-ink-500">
                <th className="py-2 pr-2">{tx({ vi: 'Quý', en: 'Quarter', zh: '季度' })}</th>
                <th className="py-2 px-2">{tx({ vi: 'Bối cảnh', en: 'Event', zh: '事件' })}</th>
                <th className="py-2 px-2 text-right">{tx({ vi: 'Lợi nhuận của bạn', en: 'Your profit', zh: '你的利润' })}</th>
                <th className="py-2 px-2 text-right">{tx({ vi: 'Tham chiếu', en: 'Oracle', zh: '参考' })}</th>
                <th className="py-2 pl-2 text-right">{tx({ vi: 'Chi QC tham chiếu', en: 'Oracle ad spend', zh: '参考广告费' })}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {studentQ.map((q, i) => (
                <tr key={q.label}>
                  <td className="py-2 pr-2 font-bold">{semQuarterLabel(i, q.label)}</td>
                  <td className="py-2 px-2">{EVENT_MAP[q.eventId] ? semEventTitle(q.eventId, EVENT_MAP[q.eventId].titleVi) : ''}</td>
                  <td className="py-2 px-2 text-right tabular-nums">{fmtM(q.profitM)}</td>
                  <td className="py-2 px-2 text-right tabular-nums">{fmtM(oracleQ[i]?.profitM ?? 0)}</td>
                  <td className="py-2 pl-2 text-right tabular-nums">{fmtM(oracleQ[i]?.adSpendM ?? 0)}</td>
                </tr>
              ))}
              <tr>
                <td className="py-2 pr-2 font-bold">{tx({ vi: `Đuôi ${TAIL_MONTHS} tháng`, en: `${TAIL_MONTHS}-mo tail`, zh: `${TAIL_MONTHS} 个月长尾` })}</td>
                <td className="py-2 px-2">{tx({ vi: 'Chỉ còn SEO tích lũy', en: 'SEO carry-over only', zh: '仅剩 SEO 累积收益' })}</td>
                <td className="py-2 px-2 text-right tabular-nums">{fmtM(report.expected.tailProfitM)}</td>
                <td className="py-2 px-2 text-right tabular-nums">{fmtM(report.oracle.result.tailProfitM)}</td>
                <td className="py-2 pl-2 text-right">–</td>
              </tr>
            </tbody>
          </table>
        </div>
        {oSeo && oPaid && (
          <p className="text-[11px] text-ink-600 leading-relaxed">
            {tx({
              vi: `Kế hoạch tham chiếu: mức liên quan quảng cáo ${oPaid.adRelevance}/10, trang đích ${oPaid.landing}/10, ${oPaid.assets ? 'có' : 'không'} tiện ích; SEO ${fmtM(Object.values(oSeo.contentM)[0] ?? 0)}/cụm/tháng, liên kết ${fmtM(oSeo.linksM)}, GEO ${oSeo.geo}/10; giá thầu tính lại mỗi quý theo CPC biên. Đây là mốc mạnh nhưng không phải tối ưu tuyệt đối.`,
              en: `Oracle setup: relevance ${oPaid.adRelevance}/10, landing ${oPaid.landing}/10, assets ${oPaid.assets ? 'on' : 'off'}; SEO ${fmtM(Object.values(oSeo.contentM)[0] ?? 0)}/cluster/mo, links ${fmtM(oSeo.linksM)}, GEO ${oSeo.geo}/10; bids re-optimized quarterly by marginal CPC.`,
              zh: `参考方案设定：相关性 ${oPaid.adRelevance}/10、着陆页 ${oPaid.landing}/10、附加信息 ${oPaid.assets ? '开' : '关'}；SEO ${fmtM(Object.values(oSeo.contentM)[0] ?? 0)}/集群/月、外链 ${fmtM(oSeo.linksM)}、GEO ${oSeo.geo}/10；每季按边际 CPC 重算最优出价。`,
            })}
          </p>
        )}
        <button
          type="button"
          onClick={onStart}
          className="px-4 py-2 rounded-xl border border-slate-200 hover:border-brand-500 text-xs font-bold text-ink-700 inline-flex items-center gap-1.5"
        >
          <Play className="w-3.5 h-3.5" /> {tx({ vi: 'Chơi lại chiến dịch mới', en: 'Play another campaign', zh: '重新开始战役' })}
        </button>
      </section>
    </div>
  );
};
