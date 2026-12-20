import React, { useMemo } from 'react';
import { Gavel, Info, Search, Sparkles } from 'lucide-react';
import { INTENT_LABEL, MATCH_PROFILE, type MatchType } from '../../../services/semSeo/presets';
import {
  adRankThreshold,
  bidLandscape,
  levelOf,
  rivalBids,
  type KeywordPlan,
  type KeywordResult,
  type Outcome,
  type SemContext,
} from '../../../services/semSeo/engine';
import { useTranslation } from '../../../i18n';
import { SEM_INTENT_TEXT, SEM_LEVEL_TEXT, SEM_MATCH_TEXT, semRivalName } from '../simText';
import { Kpi } from '../budget/SandboxPanel';
import { XYChart } from '../budget/charts';
import { fmtM, fmtNum, fmtPct, fmtVnd, fmtX } from '../budget/format';

export type ReportView = 'platform' | 'incremental';

const MATCHES: MatchType[] = ['exact', 'phrase', 'broad'];

const QsDots: React.FC<{ r: KeywordResult }> = ({ r }) => {
  const { tx } = useTranslation();
  const parts = [
    { k: tx({ vi: 'CTR dự kiến', en: 'Exp. CTR', zh: '预期 CTR' }), v: r.quality.expCtr },
    { k: tx({ vi: 'Mức liên quan', en: 'Relevance', zh: '相关性' }), v: r.quality.relevance },
    { k: tx({ vi: 'Trang đích', en: 'Landing page', zh: '着陆页' }), v: r.quality.landing },
  ];
  return (
    <span className="inline-flex gap-0.5 ml-1 align-middle" aria-hidden="true">
      {parts.map((p) => {
        const lv = levelOf(p.v);
        return (
          <span
            key={p.k}
            title={`${p.k}: ${tx(SEM_LEVEL_TEXT[lv])}`}
            className={`w-1.5 h-1.5 rounded-full ${lv === 'above' ? 'bg-emerald-500' : lv === 'average' ? 'bg-amber-400' : 'bg-rose-500'}`}
          />
        );
      })}
    </span>
  );
};

/** Mock results page for one keyword: ads, AI Overview, organic listing. */
const SerpPreview: React.FC<{ ctx: SemContext; row: KeywordResult }> = ({ ctx, row }) => {
  const { tx } = useTranslation();
  const rivals = rivalBids(ctx.ind, row.kw, ctx.market).filter((r) => r.bidVnd > 0);
  const myRank = row.bidVnd * row.quality.qs * (ctx.paid.assets ? 1.08 : 1);
  const entries = [
    ...(row.plan.on && row.impShare > 0 ? [{ name: tx({ vi: 'Bạn', en: 'You', zh: '你' }), rank: myRank, me: true }] : []),
    ...rivals.map((r) => ({ name: semRivalName(r.name), rank: r.bidVnd * r.qs * 1.05, me: false })),
  ]
    .filter((e) => e.rank >= adRankThreshold(row.kw))
    .sort((a, b) => b.rank - a.rank)
    .slice(0, 4);
  const showAio = row.aio >= 0.5;
  const orgPos = Math.round(row.orgPos);
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-3 space-y-2 text-[11px]">
      <div className="flex items-center gap-2 rounded-full border border-slate-200 px-3 py-1.5 text-ink-700">
        <Search className="w-3.5 h-3.5 text-ink-400" />
        <span className="truncate">{row.kw.keyword}</span>
      </div>
      {entries.map((e, i) => (
        <div key={e.name} className={`rounded-lg px-2.5 py-1.5 ${e.me ? 'bg-brand-50 border border-brand-200' : 'bg-slate-50'}`}>
          <span className="font-bold text-ink-900">{tx({ vi: 'Được tài trợ', en: 'Sponsored', zh: '赞助广告' })} · #{i + 1}</span>{' '}
          <span className={e.me ? 'text-brand-700 font-bold' : 'text-ink-600'}>{e.name}</span>
          {e.me && ctx.paid.assets && <span className="text-ink-500"> · {tx({ vi: 'có sitelink, callout', en: 'sitelinks, callouts', zh: '含附加链接/标注' })}</span>}
        </div>
      ))}
      {showAio && (
        <div className="rounded-lg border border-violet-200 bg-violet-50 px-2.5 py-1.5 text-violet-900">
          <Sparkles className="inline w-3.5 h-3.5 mr-1" />
          {tx({
            vi: (
              <>
                <b>AI Overview</b> xuất hiện ở khoảng {fmtPct(row.aio * 100)} lượt tìm.{' '}
                {row.cite >= 0.3 ? 'Trang của bạn thường được trích dẫn.' : 'Trang của bạn hiếm khi được trích dẫn.'}
              </>
            ),
            en: (
              <>
                <b>AI Overview</b> appears on ~{fmtPct(row.aio * 100)} of searches.{' '}
                {row.cite >= 0.3 ? 'Your page is frequently cited.' : 'Your page is rarely cited.'}
              </>
            ),
            zh: (
              <>
                <b>AI Overview</b> 约在 {fmtPct(row.aio * 100)} 的搜索中出现。
                {row.cite >= 0.3 ? '你的站点常被引用。' : '你的站点很少被引用。'}
              </>
            ),
          })}
        </div>
      )}
      <div className="rounded-lg px-2.5 py-1.5 border border-dashed border-emerald-300 text-emerald-900">
        {tx({
          vi: `Kết quả tự nhiên của bạn: ${orgPos <= 10 ? `vị trí #${orgPos} (trang 1)` : `vị trí #${orgPos} (trang ${Math.ceil(orgPos / 10)})`}`,
          en: `Your organic ranking: #${orgPos} (page ${Math.ceil(orgPos / 10)})`,
          zh: `你的自然排名：第 #${orgPos} 位（第 ${Math.ceil(orgPos / 10)} 页）`,
        })}
      </div>
    </div>
  );
};

export const AuctionPanel: React.FC<{
  ctx: SemContext;
  outcome: Outcome;
  selectedId: string;
  onSelect: (id: string) => void;
  onKeywordChange: (id: string, patch: Partial<KeywordPlan>) => void;
  view: ReportView;
  onViewChange: (v: ReportView) => void;
  intelUnlocked: boolean;
}> = ({ ctx, outcome, selectedId, onSelect, onKeywordChange, view, onViewChange, intelUnlocked }) => {
  const { tx } = useTranslation();
  const { ind, paid } = ctx;
  const row = outcome.rows.find((r) => r.id === selectedId) ?? outcome.rows[0];
  const landscape = useMemo(() => bidLandscape(ctx, row.kw, row.plan.match), [ctx, row.kw, row.plan.match]);
  const best = landscape.reduce((a, b) => (b.incProfitM > a.incProfitM ? b : a), landscape[0]);
  const rivals = rivalBids(ind, row.kw, ctx.market);
  const troas = paid.strategy === 'troas';
  const incProfitM = outcome.rows.reduce((s, r) => s + r.incProfit, 0) / 1e6;

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3">
        <Kpi label={tx({ vi: 'Chi quảng cáo / tháng', en: 'Ad spend / mo', zh: '月广告花费' })} value={fmtM(outcome.adSpendM, 1)} hint={tx({ vi: `Ngân sách ${fmtM(paid.budgetM)}`, en: `Budget ${fmtM(paid.budgetM)}`, zh: `预算 ${fmtM(paid.budgetM)}` })} tone="brand" />
        <Kpi label={tx({ vi: 'Click trả phí', en: 'Paid clicks', zh: '付费点击' })} value={fmtNum(outcome.paidClicks)} hint={`${tx({ vi: 'CPC TB', en: 'Avg CPC', zh: '平均 CPC' })} ${fmtVnd(outcome.paidClicks > 0 ? (outcome.adSpendM * 1e6) / outcome.paidClicks : 0)}`} />
        <Kpi label={tx({ vi: 'ROAS Google Ads báo cáo', en: 'Reported ROAS', zh: '后台自报 ROAS' })} value={fmtX(outcome.reportedRoas)} hint={tx({ vi: 'Tính mọi chuyển đổi sau click quảng cáo', en: 'Counts all post-click conversions', zh: '计入所有广告点击后转化' })} />
        <Kpi
          label={tx({ vi: 'ROAS tăng thêm thật', en: 'True incremental ROAS', zh: '真实增量 ROAS' })}
          value={fmtX(outcome.incrementalRoas)}
          hint={tx({ vi: 'Trừ phần click tự nhiên đằng nào cũng có', en: 'Excludes clicks organic would capture', zh: '剔除自然流量本可获得的点击' })}
          tone={outcome.incrementalRoas * (ind.marginPct / 100) >= 1 ? 'good' : 'bad'}
        />
        <Kpi
          label={tx({ vi: 'Lợi nhuận tăng thêm từ QC', en: 'Incremental ad profit', zh: '广告增量利润' })}
          value={fmtM(incProfitM, 1)}
          hint={tx({ vi: 'Lợi nhuận gộp tăng thêm − chi QC', en: 'Incremental gross profit − ad spend', zh: '增量毛利 − 广告费' })}
          tone={incProfitM >= 0 ? 'good' : 'bad'}
        />
        <Kpi
          label={tx({ vi: 'Mất hiển thị', en: 'Lost impression share', zh: '损失展示份额' })}
          value={`${fmtPct(outcome.lostBudgetIS * 100)} / ${fmtPct(outcome.lostRankIS * 100)}`}
          hint={tx({ vi: 'do ngân sách / do Ad Rank', en: 'budget / Ad Rank', zh: '因预算 / 因 Ad Rank' })}
          tone={outcome.lostBudgetIS > 0.05 ? 'bad' : 'plain'}
        />
      </div>

      <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900 flex items-center gap-2">
            <Gavel className="w-4 h-4 text-brand-600" />
            {tx({ vi: 'Bảng đấu thầu theo từ khóa', en: 'Keyword auction table', zh: '关键词竞价表' })}
          </h3>
          <div className="inline-flex rounded-xl border border-slate-200 p-0.5 text-[11px] font-bold" role="group" aria-label={tx({ vi: 'Cách đọc kết quả', en: 'Reporting view', zh: '报表视图' })}>
            {(['platform', 'incremental'] as ReportView[]).map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => onViewChange(v)}
                className={`px-2.5 py-1 rounded-lg ${view === v ? 'bg-ink-900 text-white' : 'text-ink-600'}`}
              >
                {v === 'platform'
                  ? tx({ vi: 'Báo cáo Google Ads', en: 'Google Ads report', zh: 'Google Ads 报表' })
                  : tx({ vi: 'Tăng thêm thật', en: 'True incremental', zh: '真实增量' })}
              </button>
            ))}
          </div>
        </div>
        {troas && (
          <p className="text-[11px] text-ink-600 bg-sky-50 border border-sky-200 rounded-lg px-3 py-2">
            {tx({
              vi: `Đang dùng Target ROAS ${paid.troasPct}%: hệ thống tự đặt giá thầu = doanh thu kỳ vọng mỗi click ÷ ROAS mục tiêu. Bạn chỉ chọn từ khóa và kiểu đối sánh.`,
              en: `Target ROAS ${paid.troasPct}% active: bids are auto-set to expected revenue per click ÷ target ROAS. You control keywords and match types.`,
              zh: `当前启用 Target ROAS ${paid.troasPct}%：系统自动按“预期单次点击营收 ÷ 目标 ROAS”出价，你只需选择关键词与匹配方式。`,
            })}
          </p>
        )}
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left [&_td]:whitespace-nowrap [&_th]:whitespace-nowrap min-w-[880px]">
            <thead>
              <tr className="border-b border-slate-200 text-ink-500">
                <th className="py-2 pr-2">{tx({ vi: 'Bật', en: 'On', zh: '启用' })}</th>
                <th className="py-2 px-2">{tx({ vi: 'Từ khóa', en: 'Keyword', zh: '关键词' })}</th>
                <th className="py-2 px-2">{tx({ vi: 'Đối sánh', en: 'Match', zh: '匹配' })}</th>
                <th className="py-2 px-2 text-right">Max CPC</th>
                <th className="py-2 px-2 text-right">QS</th>
                <th className="py-2 px-2 text-right">{tx({ vi: 'Hiển thị', en: 'IS', zh: '展示份额' })}</th>
                <th className="py-2 px-2 text-right">{tx({ vi: 'Vị trí', en: 'Pos.', zh: '排名' })}</th>
                <th className="py-2 px-2 text-right">{tx({ vi: 'CPC TB', en: 'Avg CPC', zh: '均价 CPC' })}</th>
                <th className="py-2 px-2 text-right" title={tx({ vi: 'Chi phí thêm cho mỗi click thêm khi tăng giá thầu 10%', en: 'Incremental cost per extra click when raising bid 10%', zh: '出价上调 10% 时每新增一次点击的边际成本' })}>
                  {tx({ vi: 'CPC biên', en: 'mCPC', zh: '边际 CPC' })}
                </th>
                <th className="py-2 px-2 text-right" title={tx({ vi: 'Lợi nhuận gộp kỳ vọng của một click quảng cáo', en: 'Expected gross profit per ad click', zh: '单次广告点击预期毛利' })}>
                  {tx({ vi: 'Giá trị/click', en: 'Val/click', zh: '单点击价值' })}
                </th>
                <th className="py-2 px-2 text-right">Click</th>
                {view === 'platform' ? (
                  <>
                    <th className="py-2 px-2 text-right">{tx({ vi: 'Chuyển đổi', en: 'Conv.', zh: '转化' })}</th>
                    <th className="py-2 pl-2 text-right">ROAS</th>
                  </>
                ) : (
                  <>
                    <th className="py-2 px-2 text-right" title={tx({ vi: 'Tỷ lệ click quảng cáo thật sự tăng thêm so với click tự nhiên', en: 'Share of paid clicks truly incremental over organic', zh: '广告点击中真正属于新增的比例' })}>
                      {tx({ vi: '% tăng thêm', en: 'Incr. %', zh: '增量 %' })}
                    </th>
                    <th className="py-2 pl-2 text-right">{tx({ vi: 'Lãi tăng thêm', en: 'Incr. profit', zh: '增量利润' })}</th>
                  </>
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {outcome.rows.map((r) => {
                const sel = r.id === row.id;
                const mCpc = r.mCpc;
                return (
                  <tr
                    key={r.id}
                    onClick={() => onSelect(r.id)}
                    className={`cursor-pointer ${sel ? 'bg-brand-50/60' : 'hover:bg-slate-50'} ${r.plan.on ? '' : 'opacity-50'}`}
                  >
                    <td className="py-2 pr-2" onClick={(e) => e.stopPropagation()}>
                      <input
                        type="checkbox"
                        checked={r.plan.on}
                        onChange={(e) => onKeywordChange(r.id, { on: e.target.checked })}
                        aria-label={tx({ vi: `Bật từ khóa ${r.kw.keyword}`, en: `Enable ${r.kw.keyword}`, zh: `启用 ${r.kw.keyword}` })}
                        className="accent-brand-600"
                      />
                    </td>
                    <td className="py-2 px-2">
                      <div className="font-bold text-ink-900 max-w-[230px] truncate" title={r.kw.keyword}>
                        {r.kw.keyword}
                      </div>
                      <span className={`inline-block mt-0.5 px-1.5 py-px rounded border text-[10px] font-bold ${INTENT_LABEL[r.kw.intent].cls}`}>
                        {tx(SEM_INTENT_TEXT[r.kw.intent])}
                      </span>
                      <span className="text-[10px] text-ink-500 ml-1.5">{fmtNum(r.kw.volume)} {tx({ vi: 'lượt/tháng', en: '/mo', zh: '/月' })}</span>
                    </td>
                    <td className="py-2 px-2" onClick={(e) => e.stopPropagation()}>
                      <select
                        value={r.plan.match}
                        onChange={(e) => onKeywordChange(r.id, { match: e.target.value as MatchType })}
                        className="px-1.5 py-1 rounded-lg border border-slate-200 bg-slate-50 text-[11px] font-semibold"
                        aria-label={tx({ vi: `Kiểu đối sánh ${r.kw.keyword}`, en: `Match type ${r.kw.keyword}`, zh: `匹配方式 ${r.kw.keyword}` })}
                      >
                        {MATCHES.map((m) => (
                          <option key={m} value={m}>
                            {tx(SEM_MATCH_TEXT[m])}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="py-2 px-2 text-right" onClick={(e) => e.stopPropagation()}>
                      {troas ? (
                        <span className="tabular-nums text-ink-600" title={tx({ vi: 'Giá thầu do Target ROAS tự đặt', en: 'Bid set by Target ROAS', zh: '由 Target ROAS 自动出价' })}>
                          {fmtNum(r.bidVnd)} đ
                        </span>
                      ) : (
                        <input
                          type="number"
                          step={500}
                          min={0}
                          max={r.kw.cpcVnd * 5}
                          value={r.plan.bidVnd}
                          onChange={(e) => onKeywordChange(r.id, { bidVnd: Math.max(0, Number(e.target.value) || 0) })}
                          className="w-24 px-2 py-1 rounded-lg border border-slate-200 bg-slate-50 font-semibold text-right tabular-nums"
                          aria-label={tx({ vi: `Giá thầu tối đa ${r.kw.keyword}`, en: `Max CPC ${r.kw.keyword}`, zh: `最高 CPC ${r.kw.keyword}` })}
                        />
                      )}
                    </td>
                    <td className="py-2 px-2 text-right tabular-nums font-bold">
                      {r.quality.qs.toFixed(1)}
                      <QsDots r={r} />
                    </td>
                    <td className="py-2 px-2 text-right tabular-nums">{r.plan.on ? fmtPct(r.impShare * 100) : '–'}</td>
                    <td className="py-2 px-2 text-right tabular-nums">{r.plan.on && r.avgPos > 0 ? r.avgPos.toFixed(1) : '–'}</td>
                    <td className="py-2 px-2 text-right tabular-nums">{r.paidClicks > 0 ? fmtVnd(r.avgCpc) : '–'}</td>
                    <td
                      className={`py-2 px-2 text-right tabular-nums ${
                        r.plan.on && Number.isFinite(mCpc) && mCpc > r.valuePerClick * r.incrementality ? 'text-rose-600 font-bold' : ''
                      }`}
                    >
                      {r.plan.on && r.paidClicks > 0 ? (Number.isFinite(mCpc) ? fmtVnd(mCpc) : tx({ vi: 'đã tối đa', en: 'maxed', zh: '已封顶' })) : '–'}
                    </td>
                    <td className="py-2 px-2 text-right tabular-nums">{fmtVnd(r.valuePerClick)}</td>
                    <td className="py-2 px-2 text-right tabular-nums">{fmtNum(r.paidClicks)}</td>
                    {view === 'platform' ? (
                      <>
                        <td className="py-2 px-2 text-right tabular-nums">{r.paidConv.toFixed(r.paidConv < 10 ? 1 : 0)}</td>
                        <td className="py-2 pl-2 text-right tabular-nums font-bold">{r.costVnd > 0 ? fmtX(r.reportedRoas) : '–'}</td>
                      </>
                    ) : (
                      <>
                        <td className="py-2 px-2 text-right tabular-nums">{fmtPct(r.incrementality * 100)}</td>
                        <td className={`py-2 pl-2 text-right tabular-nums font-bold ${r.incProfit >= 0 ? 'text-emerald-700' : 'text-rose-600'}`}>
                          {r.costVnd > 0 ? fmtM(r.incProfit / 1e6, 1) : '–'}
                        </td>
                      </>
                    )}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="text-[11px] text-ink-500 leading-relaxed">
          {tx({
            vi: (
              <>
                Chấm QS: <span className="text-emerald-700 font-bold">xanh</span> trên trung bình,{' '}
                <span className="text-amber-600 font-bold">vàng</span> trung bình, <span className="text-rose-600 font-bold">đỏ</span> dưới trung
                bình (CTR dự kiến • mức liên quan • trang đích). CPC biên tô đỏ khi đắt hơn phần giá trị tăng thêm của một click: nên hạ giá
                thầu. Bấm một dòng để xem phiên đấu giá chi tiết.
              </>
            ),
            en: (
              <>
                QS dots: <span className="text-emerald-700 font-bold">green</span> above avg,{' '}
                <span className="text-amber-600 font-bold">amber</span> average, <span className="text-rose-600 font-bold">red</span> below avg
                (exp. CTR • relevance • landing page). Red mCPC exceeds incremental click value: consider lowering your bid. Click any row to inspect the auction.
              </>
            ),
            zh: (
              <>
                QS 圆点：<span className="text-emerald-700 font-bold">绿</span>高于平均，
                <span className="text-amber-600 font-bold">黄</span>平均，<span className="text-rose-600 font-bold">红</span>低于平均（预期 CTR • 相关性 • 着陆页）。边际 CPC 标红表示高于单次点击增量价值，建议下调出价。点击任意行查看竞价详情。
              </>
            ),
          })}
        </p>
      </section>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
        <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-3">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900">
            {tx({ vi: `Phiên đấu giá: “${row.kw.keyword}”`, en: `Auction: “${row.kw.keyword}”`, zh: `竞价详情：“${row.kw.keyword}”` })}
          </h3>
          <SerpPreview ctx={ctx} row={row} />
          <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 text-[11px] text-ink-700 space-y-1.5 leading-relaxed">
            <div>
              <b>{tx({ vi: 'Ad Rank của bạn', en: 'Your Ad Rank', zh: '你的 Ad Rank' })}</b> = {fmtNum(row.bidVnd)} VND × QS {row.quality.qs.toFixed(1)}
              {paid.assets ? tx({ vi: ' × 1,08 (tiện ích)', en: ' × 1.08 (assets)', zh: ' × 1.08 (附加信息)' }) : ''} ≈ <b>{fmtNum(row.bidVnd * row.quality.qs * (paid.assets ? 1.08 : 1))}</b>
            </div>
            <div>
              {tx({
                vi: `Ngưỡng Ad Rank tối thiểu: ${fmtNum(adRankThreshold(row.kw))}. Mỗi phiên có nhiễu bối cảnh (thiết bị, vị trí, thời điểm) ±22%, nên vị trí là xác suất chứ không cố định.`,
                en: `Minimum Ad Rank threshold: ${fmtNum(adRankThreshold(row.kw))}. Auction context (device, location, time) adds ±22% noise, making rank probabilistic.`,
                zh: `最低 Ad Rank 门槛：${fmtNum(adRankThreshold(row.kw))}。每次竞价含 ±22% 上下文噪声（设备、地域、时段），因此排名呈概率分布。`,
              })}
            </div>
            <div>
              {tx({
                vi: `CPC thực ≈ Ad Rank của người ngay dưới ÷ QS của bạn + 100 đ, không vượt Max CPC. Kiểu đối sánh ${tx(SEM_MATCH_TEXT[row.plan.match]).toLowerCase()}: phạm vi ×${MATCH_PROFILE[row.plan.match].reach}, tỷ lệ chuyển đổi ×${MATCH_PROFILE[row.plan.match].cvr}.`,
                en: `Actual CPC ≈ rival Ad Rank below ÷ your QS + 100 VND, capped at Max CPC. ${tx(SEM_MATCH_TEXT[row.plan.match])} match: reach ×${MATCH_PROFILE[row.plan.match].reach}, CVR ×${MATCH_PROFILE[row.plan.match].cvr}.`,
                zh: `实际 CPC ≈ 下方竞品 Ad Rank ÷ 你的 QS + 100 VND（不超过最高 CPC）。${tx(SEM_MATCH_TEXT[row.plan.match])}：流量覆盖 ×${MATCH_PROFILE[row.plan.match].reach}，转化率 ×${MATCH_PROFILE[row.plan.match].cvr}。`,
              })}
            </div>
            <ul className="pt-1 space-y-0.5">
              {rivals.map((rv) => (
                <li key={rv.name} className="flex justify-between gap-2">
                  <span>{semRivalName(rv.name)}</span>
                  <span className="tabular-nums text-ink-500">
                    {intelUnlocked
                      ? rv.bidVnd > 0
                        ? `Max CPC ${fmtNum(rv.bidVnd)} VND • QS ${rv.qs.toFixed(1)} • Ad Rank ${fmtNum(rv.bidVnd * rv.qs * 1.05)}`
                        : tx({ vi: 'không đấu thầu', en: 'not bidding', zh: '未出价' })
                      : tx({ vi: 'Mở Nghiên cứu thị trường để xem', en: 'Unlock Market Research to view', zh: '解锁市场调研查看' })}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div className="grid grid-cols-3 gap-2 text-[11px]">
            {[
              { k: tx({ vi: 'CTR dự kiến', en: 'Exp. CTR', zh: '预期 CTR' }), v: row.quality.expCtr, tip: tx({ vi: 'Viết mẫu quảng cáo hấp dẫn, thêm tiện ích', en: 'Compelling copy & assets', zh: '优化文案吸引力与附加信息' }) },
              { k: tx({ vi: 'Mức liên quan', en: 'Relevance', zh: '相关性' }), v: row.quality.relevance, tip: tx({ vi: 'Nhóm quảng cáo chặt, đối sánh hẹp', en: 'Tight ad groups & narrower match', zh: '精细分组与收窄匹配' }) },
              { k: tx({ vi: 'Trải nghiệm trang đích', en: 'Landing page', zh: '着陆页体验' }), v: row.quality.landing, tip: tx({ vi: 'Tốc độ, nội dung khớp ý định tìm kiếm', en: 'Speed & intent alignment', zh: '加载速度与意图匹配' }) },
            ].map((c) => {
              const lv = levelOf(c.v);
              return (
                <div key={c.k} className="rounded-lg border border-slate-200 p-2">
                  <div className="text-ink-500">{c.k}</div>
                  <div className={`font-extrabold ${lv === 'above' ? 'text-emerald-700' : lv === 'average' ? 'text-amber-600' : 'text-rose-600'}`}>{tx(SEM_LEVEL_TEXT[lv])}</div>
                  <div className="text-[10px] text-ink-500 leading-snug mt-0.5">{c.tip}</div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-3">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900">
            {tx({ vi: 'Mô phỏng giá thầu (bid landscape)', en: 'Bid landscape simulation', zh: '出价曲线模拟 (Bid Landscape)' })}
          </h3>
          <XYChart
            title={tx({ vi: 'Lợi nhuận tăng thêm theo Max CPC', en: 'Incremental profit vs. Max CPC', zh: '增量利润随最高 CPC 变化' })}
            subtitle={tx({
              vi: `Giá thầu cho lãi cao nhất khoảng ${fmtVnd(best.bidVnd)} (${fmtM(best.incProfitM, 1)}/tháng, hiển thị ${fmtPct(best.impShare * 100)}).`,
              en: `Profit-maximizing bid ≈ ${fmtVnd(best.bidVnd)} (${fmtM(best.incProfitM, 1)}/mo, IS ${fmtPct(best.impShare * 100)}).`,
              zh: `最优出价约 ${fmtVnd(best.bidVnd)}（${fmtM(best.incProfitM, 1)}/月，展示份额 ${fmtPct(best.impShare * 100)}）。`,
            })}
            series={[
              { name: tx({ vi: 'Lợi nhuận tăng thêm (Tr)', en: 'Incr. profit (M)', zh: '增量利润 (M)' }), color: '#059669', points: landscape.map((p) => ({ x: p.bidVnd / 1000, y: p.incProfitM })) },
              { name: tx({ vi: 'Chi phí (Tr)', en: 'Spend (M)', zh: '花费 (M)' }), color: '#94a3b8', dashed: true, points: landscape.map((p) => ({ x: p.bidVnd / 1000, y: p.costM })) },
            ]}
            markers={[
              { x: best.bidVnd / 1000, y: best.incProfitM, color: '#059669', label: tx({ vi: 'Giá thầu tối ưu', en: 'Optimal bid', zh: '最优出价' }) },
              ...(row.plan.on
                ? [
                    {
                      x: row.bidVnd / 1000,
                      y: landscape.reduce((a, b) => (Math.abs(b.bidVnd - row.bidVnd) < Math.abs(a.bidVnd - row.bidVnd) ? b : a)).incProfitM,
                      color: '#0f172a',
                      label: tx({ vi: 'Giá thầu hiện tại', en: 'Current bid', zh: '当前出价' }),
                      hollow: true,
                    },
                  ]
                : []),
            ]}
            xLabel={tx({ vi: 'Max CPC (nghìn đ)', en: 'Max CPC (k VND)', zh: '最高 CPC (千 VND)' })}
            yLabel={tx({ vi: 'Triệu đ/tháng', en: 'M VND/mo', zh: 'M VND/月' })}
            zeroLine
          />
          <XYChart
            title={tx({ vi: 'Click và tỷ lệ hiển thị theo Max CPC', en: 'Clicks vs. Max CPC', zh: '点击量随最高 CPC 变化' })}
            series={[
              { name: tx({ vi: 'Click/tháng', en: 'Clicks/mo', zh: '月点击量' }), color: '#2563eb', points: landscape.map((p) => ({ x: p.bidVnd / 1000, y: p.clicks })) },
            ]}
            xLabel={tx({ vi: 'Max CPC (nghìn đ)', en: 'Max CPC (k VND)', zh: '最高 CPC (千 VND)' })}
            yLabel={tx({ vi: 'Click', en: 'Clicks', zh: '点击' })}
            height={170}
          />
          <p className="text-[11px] text-ink-600 leading-relaxed flex gap-1.5">
            <Info className="w-3.5 h-3.5 shrink-0 mt-0.5 text-brand-600" />
            {tx({
              vi: 'Lợi nhuận đạt đỉnh khi CPC biên bằng giá trị tăng thêm của một click, thường thấp hơn nhiều so với “giữ vị trí 1”. Với từ khóa bạn đã đứng top tự nhiên, phần lớn click quảng cáo chỉ thay thế click miễn phí.',
              en: 'Profit peaks when marginal CPC equals incremental value per click — often far below #1 rank. When you already rank organically on top, paid clicks mostly cannibalize free ones.',
              zh: '当边际 CPC 等于单次点击增量价值时利润见顶，通常远低于死守第 1 位的出价。若自然排名已居首，付费点击大多只是替代了免费点击。',
            })}
          </p>
        </section>
      </div>
    </div>
  );
};
