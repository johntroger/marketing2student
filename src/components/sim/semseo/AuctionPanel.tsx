import React, { useMemo } from 'react';
import { Gavel, Info, Search, Sparkles } from 'lucide-react';
import { INTENT_LABEL, MATCH_LABEL, MATCH_PROFILE, type MatchType } from '../../../services/semSeo/presets';
import {
  LEVEL_LABEL,
  adRankThreshold,
  bidLandscape,
  levelOf,
  rivalBids,
  type KeywordPlan,
  type KeywordResult,
  type Outcome,
  type SemContext,
} from '../../../services/semSeo/engine';
import { Kpi } from '../budget/SandboxPanel';
import { XYChart } from '../budget/charts';
import { fmtM, fmtNum, fmtPct, fmtVnd, fmtX } from '../budget/format';

export type ReportView = 'platform' | 'incremental';

const MATCHES: MatchType[] = ['exact', 'phrase', 'broad'];

const QsDots: React.FC<{ r: KeywordResult }> = ({ r }) => {
  const parts = [
    { k: 'CTR dự kiến', v: r.quality.expCtr },
    { k: 'Mức liên quan', v: r.quality.relevance },
    { k: 'Trang đích', v: r.quality.landing },
  ];
  return (
    <span className="inline-flex gap-0.5 ml-1 align-middle" aria-hidden="true">
      {parts.map((p) => {
        const lv = levelOf(p.v);
        return (
          <span
            key={p.k}
            title={`${p.k}: ${LEVEL_LABEL[lv].vi}`}
            className={`w-1.5 h-1.5 rounded-full ${lv === 'above' ? 'bg-emerald-500' : lv === 'average' ? 'bg-amber-400' : 'bg-rose-500'}`}
          />
        );
      })}
    </span>
  );
};

/** Mock results page for one keyword: ads, AI Overview, organic listing. */
const SerpPreview: React.FC<{ ctx: SemContext; row: KeywordResult }> = ({ ctx, row }) => {
  const rivals = rivalBids(ctx.ind, row.kw, ctx.market).filter((r) => r.bidVnd > 0);
  const myRank = row.bidVnd * row.quality.qs * (ctx.paid.assets ? 1.08 : 1);
  const entries = [
    ...(row.plan.on && row.impShare > 0 ? [{ name: 'Bạn', rank: myRank, me: true }] : []),
    ...rivals.map((r) => ({ name: r.name, rank: r.bidVnd * r.qs * 1.05, me: false })),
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
          <span className="font-bold text-ink-900">Được tài trợ · #{i + 1}</span>{' '}
          <span className={e.me ? 'text-brand-700 font-bold' : 'text-ink-600'}>{e.name}</span>
          {e.me && ctx.paid.assets && <span className="text-ink-500"> · có sitelink, callout</span>}
        </div>
      ))}
      {showAio && (
        <div className="rounded-lg border border-violet-200 bg-violet-50 px-2.5 py-1.5 text-violet-900">
          <Sparkles className="inline w-3.5 h-3.5 mr-1" />
          <b>AI Overview</b> xuất hiện ở khoảng {fmtPct(row.aio * 100)} lượt tìm.{' '}
          {row.cite >= 0.3 ? 'Trang của bạn thường được trích dẫn.' : 'Trang của bạn hiếm khi được trích dẫn.'}
        </div>
      )}
      <div className="rounded-lg px-2.5 py-1.5 border border-dashed border-emerald-300 text-emerald-900">
        Kết quả tự nhiên của bạn: {orgPos <= 10 ? `vị trí #${orgPos} (trang 1)` : `vị trí #${orgPos} (trang ${Math.ceil(orgPos / 10)})`}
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
        <Kpi label="Chi quảng cáo / tháng" value={fmtM(outcome.adSpendM, 1)} hint={`Ngân sách ${fmtM(paid.budgetM)}`} tone="brand" />
        <Kpi label="Click trả phí" value={fmtNum(outcome.paidClicks)} hint={`CPC TB ${fmtVnd(outcome.paidClicks > 0 ? (outcome.adSpendM * 1e6) / outcome.paidClicks : 0)}`} />
        <Kpi label="ROAS Google Ads báo cáo" value={fmtX(outcome.reportedRoas)} hint="Tính mọi chuyển đổi sau click quảng cáo" />
        <Kpi
          label="ROAS tăng thêm thật"
          value={fmtX(outcome.incrementalRoas)}
          hint="Trừ phần click tự nhiên đằng nào cũng có"
          tone={outcome.incrementalRoas * (ind.marginPct / 100) >= 1 ? 'good' : 'bad'}
        />
        <Kpi
          label="Lợi nhuận tăng thêm từ QC"
          value={fmtM(incProfitM, 1)}
          hint="Lợi nhuận gộp tăng thêm − chi QC"
          tone={incProfitM >= 0 ? 'good' : 'bad'}
        />
        <Kpi
          label="Mất hiển thị"
          value={`${fmtPct(outcome.lostBudgetIS * 100)} / ${fmtPct(outcome.lostRankIS * 100)}`}
          hint="do ngân sách / do Ad Rank"
          tone={outcome.lostBudgetIS > 0.05 ? 'bad' : 'plain'}
        />
      </div>

      <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900 flex items-center gap-2">
            <Gavel className="w-4 h-4 text-brand-600" />
            Bảng đấu thầu theo từ khóa
          </h3>
          <div className="inline-flex rounded-xl border border-slate-200 p-0.5 text-[11px] font-bold" role="group" aria-label="Cách đọc kết quả">
            {(['platform', 'incremental'] as ReportView[]).map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => onViewChange(v)}
                className={`px-2.5 py-1 rounded-lg ${view === v ? 'bg-ink-900 text-white' : 'text-ink-600'}`}
              >
                {v === 'platform' ? 'Báo cáo Google Ads' : 'Tăng thêm thật'}
              </button>
            ))}
          </div>
        </div>
        {troas && (
          <p className="text-[11px] text-ink-600 bg-sky-50 border border-sky-200 rounded-lg px-3 py-2">
            Đang dùng Target ROAS {paid.troasPct}%: hệ thống tự đặt giá thầu = doanh thu kỳ vọng mỗi click ÷ ROAS mục tiêu. Bạn chỉ
            chọn từ khóa và kiểu đối sánh.
          </p>
        )}
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left [&_td]:whitespace-nowrap [&_th]:whitespace-nowrap min-w-[880px]">
            <thead>
              <tr className="border-b border-slate-200 text-ink-500">
                <th className="py-2 pr-2">Bật</th>
                <th className="py-2 px-2">Từ khóa</th>
                <th className="py-2 px-2">Đối sánh</th>
                <th className="py-2 px-2 text-right">Max CPC</th>
                <th className="py-2 px-2 text-right">QS</th>
                <th className="py-2 px-2 text-right">Hiển thị</th>
                <th className="py-2 px-2 text-right">Vị trí</th>
                <th className="py-2 px-2 text-right">CPC TB</th>
                <th className="py-2 px-2 text-right" title="Chi phí thêm cho mỗi click thêm khi tăng giá thầu 10%">
                  CPC biên
                </th>
                <th className="py-2 px-2 text-right" title="Lợi nhuận gộp kỳ vọng của một click quảng cáo">
                  Giá trị/click
                </th>
                <th className="py-2 px-2 text-right">Click</th>
                {view === 'platform' ? (
                  <>
                    <th className="py-2 px-2 text-right">Chuyển đổi</th>
                    <th className="py-2 pl-2 text-right">ROAS</th>
                  </>
                ) : (
                  <>
                    <th className="py-2 px-2 text-right" title="Tỷ lệ click quảng cáo thật sự tăng thêm so với click tự nhiên">
                      % tăng thêm
                    </th>
                    <th className="py-2 pl-2 text-right">Lãi tăng thêm</th>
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
                        aria-label={`Bật từ khóa ${r.kw.keyword}`}
                        className="accent-brand-600"
                      />
                    </td>
                    <td className="py-2 px-2">
                      <div className="font-bold text-ink-900 max-w-[230px] truncate" title={r.kw.keyword}>
                        {r.kw.keyword}
                      </div>
                      <span className={`inline-block mt-0.5 px-1.5 py-px rounded border text-[10px] font-bold ${INTENT_LABEL[r.kw.intent].cls}`}>
                        {INTENT_LABEL[r.kw.intent].vi}
                      </span>
                      <span className="text-[10px] text-ink-500 ml-1.5">{fmtNum(r.kw.volume)} lượt/tháng</span>
                    </td>
                    <td className="py-2 px-2" onClick={(e) => e.stopPropagation()}>
                      <select
                        value={r.plan.match}
                        onChange={(e) => onKeywordChange(r.id, { match: e.target.value as MatchType })}
                        className="px-1.5 py-1 rounded-lg border border-slate-200 bg-slate-50 text-[11px] font-semibold"
                        aria-label={`Kiểu đối sánh ${r.kw.keyword}`}
                      >
                        {MATCHES.map((m) => (
                          <option key={m} value={m}>
                            {MATCH_LABEL[m]}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="py-2 px-2 text-right" onClick={(e) => e.stopPropagation()}>
                      {troas ? (
                        <span className="tabular-nums text-ink-600" title="Giá thầu do Target ROAS tự đặt">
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
                          aria-label={`Giá thầu tối đa ${r.kw.keyword}`}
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
                      {r.plan.on && r.paidClicks > 0 ? (Number.isFinite(mCpc) ? fmtVnd(mCpc) : 'đã tối đa') : '–'}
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
          Chấm QS: <span className="text-emerald-700 font-bold">xanh</span> trên trung bình,{' '}
          <span className="text-amber-600 font-bold">vàng</span> trung bình, <span className="text-rose-600 font-bold">đỏ</span> dưới trung
          bình (CTR dự kiến • mức liên quan • trang đích). CPC biên tô đỏ khi đắt hơn phần giá trị tăng thêm của một click: nên hạ giá
          thầu. Bấm một dòng để xem phiên đấu giá chi tiết.
        </p>
      </section>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
        <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-3">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900">Phiên đấu giá: “{row.kw.keyword}”</h3>
          <SerpPreview ctx={ctx} row={row} />
          <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 text-[11px] text-ink-700 space-y-1.5 leading-relaxed">
            <div>
              <b>Ad Rank của bạn</b> = {fmtNum(row.bidVnd)} đ × QS {row.quality.qs.toFixed(1)}
              {paid.assets ? ' × 1,08 (tiện ích)' : ''} ≈ <b>{fmtNum(row.bidVnd * row.quality.qs * (paid.assets ? 1.08 : 1))}</b>
            </div>
            <div>
              Ngưỡng Ad Rank tối thiểu: {fmtNum(adRankThreshold(row.kw))}. Mỗi phiên có nhiễu bối cảnh (thiết bị, vị trí, thời điểm)
              ±22%, nên vị trí là xác suất chứ không cố định.
            </div>
            <div>
              CPC thực ≈ Ad Rank của người ngay dưới ÷ QS của bạn + 100 đ, không vượt Max CPC. Kiểu đối sánh{' '}
              {MATCH_LABEL[row.plan.match].toLowerCase()}: phạm vi ×{MATCH_PROFILE[row.plan.match].reach.toString().replace('.', ',')}, tỷ lệ
              chuyển đổi ×{MATCH_PROFILE[row.plan.match].cvr.toString().replace('.', ',')}.
            </div>
            <ul className="pt-1 space-y-0.5">
              {rivals.map((rv) => (
                <li key={rv.name} className="flex justify-between gap-2">
                  <span>{rv.name}</span>
                  <span className="tabular-nums text-ink-500">
                    {intelUnlocked
                      ? rv.bidVnd > 0
                        ? `Max CPC ${fmtNum(rv.bidVnd)} đ • QS ${rv.qs.toFixed(1)} • Ad Rank ${fmtNum(rv.bidVnd * rv.qs * 1.05)}`
                        : 'không đấu thầu'
                      : 'Mua Nghiên cứu thị trường để xem'}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div className="grid grid-cols-3 gap-2 text-[11px]">
            {[
              { k: 'CTR dự kiến', v: row.quality.expCtr, tip: 'Viết mẫu quảng cáo hấp dẫn, thêm tiện ích' },
              { k: 'Mức liên quan', v: row.quality.relevance, tip: 'Nhóm quảng cáo chặt, đối sánh hẹp' },
              { k: 'Trải nghiệm trang đích', v: row.quality.landing, tip: 'Tốc độ, nội dung khớp ý định tìm kiếm' },
            ].map((c) => {
              const lv = levelOf(c.v);
              return (
                <div key={c.k} className="rounded-lg border border-slate-200 p-2">
                  <div className="text-ink-500">{c.k}</div>
                  <div className={`font-extrabold ${LEVEL_LABEL[lv].cls}`}>{LEVEL_LABEL[lv].vi}</div>
                  <div className="text-[10px] text-ink-500 leading-snug mt-0.5">{c.tip}</div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-3">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900">Mô phỏng giá thầu (bid landscape)</h3>
          <XYChart
            title="Lợi nhuận tăng thêm theo Max CPC"
            subtitle={`Giá thầu cho lãi cao nhất khoảng ${fmtVnd(best.bidVnd)} (${fmtM(best.incProfitM, 1)}/tháng, hiển thị ${fmtPct(best.impShare * 100)}).`}
            series={[
              { name: 'Lợi nhuận tăng thêm (Tr)', color: '#059669', points: landscape.map((p) => ({ x: p.bidVnd / 1000, y: p.incProfitM })) },
              { name: 'Chi phí (Tr)', color: '#94a3b8', dashed: true, points: landscape.map((p) => ({ x: p.bidVnd / 1000, y: p.costM })) },
            ]}
            markers={[
              { x: best.bidVnd / 1000, y: best.incProfitM, color: '#059669', label: 'Giá thầu tối ưu' },
              ...(row.plan.on
                ? [
                    {
                      x: row.bidVnd / 1000,
                      y: landscape.reduce((a, b) => (Math.abs(b.bidVnd - row.bidVnd) < Math.abs(a.bidVnd - row.bidVnd) ? b : a)).incProfitM,
                      color: '#0f172a',
                      label: 'Giá thầu hiện tại',
                      hollow: true,
                    },
                  ]
                : []),
            ]}
            xLabel="Max CPC (nghìn đ)"
            yLabel="Triệu đ/tháng"
            zeroLine
          />
          <XYChart
            title="Click và tỷ lệ hiển thị theo Max CPC"
            series={[
              { name: 'Click/tháng', color: '#2563eb', points: landscape.map((p) => ({ x: p.bidVnd / 1000, y: p.clicks })) },
            ]}
            xLabel="Max CPC (nghìn đ)"
            yLabel="Click"
            height={170}
          />
          <p className="text-[11px] text-ink-600 leading-relaxed flex gap-1.5">
            <Info className="w-3.5 h-3.5 shrink-0 mt-0.5 text-brand-600" />
            Lợi nhuận đạt đỉnh khi CPC biên bằng giá trị tăng thêm của một click, thường thấp hơn nhiều so với “giữ vị trí 1”. Với từ
            khóa bạn đã đứng top tự nhiên, phần lớn click quảng cáo chỉ thay thế click miễn phí.
          </p>
        </section>
      </div>
    </div>
  );
};
