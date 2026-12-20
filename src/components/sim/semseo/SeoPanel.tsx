import React from 'react';
import { Bot, Link2, Sprout, TrendingUp } from 'lucide-react';
import { INTENT_LABEL, type SeoIndustry } from '../../../services/semSeo/presets';
import {
  coreUpdateFactor,
  optimizationCostM,
  sizeMultOf,
  type Authority,
  type Outcome,
  type SeoPlan,
  type TrajectoryPoint,
} from '../../../services/semSeo/engine';
import { useTranslation } from '../../../i18n';
import { SEM_CLUSTER_TEXT, SEM_INTENT_TEXT } from '../simText';
import { Kpi } from '../budget/SandboxPanel';
import { XYChart } from '../budget/charts';
import { fmtM, fmtNum, fmtPct } from '../budget/format';

export const SeoPanel: React.FC<{
  ind: SeoIndustry;
  seo: SeoPlan;
  onSeoChange: (next: SeoPlan) => void;
  auth: Authority;
  outcome: Outcome;
  trajectory: TrajectoryPoint[] | null;
  evalMonth: number;
  onEvalMonthChange: (m: number) => void;
  campaignActive: boolean;
}> = ({ ind, seo, onSeoChange, auth, outcome, trajectory, evalMonth, onEvalMonthChange, campaignActive }) => {
  const { tx } = useTranslation();
  const geoCost = optimizationCostM({ adRelevance: 0, landing: 0, assets: false }, seo.geo, sizeMultOf(ind));
  const breakEven = trajectory?.find((p) => p.cumNetM >= 0)?.month ?? null;
  const at12 = trajectory?.[11];
  const nonBrand = outcome.rows.filter((r) => r.kw.intent !== 'brand');

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <Kpi label={tx({ vi: 'Chi SEO + GEO / tháng', en: 'SEO + GEO spend / mo', zh: 'SEO + GEO 月投入' })} value={fmtM(outcome.seoCostM + geoCost, 1)} hint={tx({ vi: 'Nội dung, liên kết, E-E-A-T', en: 'Content, links, E-E-A-T', zh: '内容、外链与 E-E-A-T' })} tone="brand" />
        <Kpi label={tx({ vi: 'Click tự nhiên / tháng', en: 'Organic clicks / mo', zh: '月自然点击' })} value={fmtNum(outcome.orgClicks)} hint={tx({ vi: `Tỷ trọng ${fmtPct(outcome.organicShare * 100)} tổng click`, en: `${fmtPct(outcome.organicShare * 100)} of total clicks`, zh: `占总点击 ${fmtPct(outcome.organicShare * 100)}` })} tone="good" />
        <Kpi label={tx({ vi: 'Được AI Overviews trích dẫn', en: 'AI Overview citation share', zh: 'AI Overview 引用率' })} value={fmtPct(outcome.aiCitationShare * 100)} hint={tx({ vi: 'Trên các lượt tìm có AI Overview', en: 'Across queries showing AI Overviews', zh: '在含 AI Overview 查询中' })} />
        <Kpi
          label={tx({ vi: 'Hòa vốn SEO', en: 'SEO payback', zh: 'SEO 回本周期' })}
          value={breakEven ? tx({ vi: `Tháng ${breakEven}`, en: `Month ${breakEven}`, zh: `第 ${breakEven} 月` }) : tx({ vi: 'Chưa trong 24 tháng', en: '> 24 months', zh: '24 个月内未回本' })}
          hint={tx({ vi: 'Lãi tích lũy so với không làm SEO', en: 'Cumulative profit vs. zero SEO', zh: '对比不做 SEO 的累计净利' })}
          tone={breakEven && breakEven <= 18 ? 'good' : 'bad'}
        />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-5 gap-5 items-start">
        <section className="xl:col-span-2 bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-4">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900 flex items-center gap-2">
            <Sprout className="w-4 h-4 text-emerald-600" />
            {tx({ vi: 'Đầu tư Topic Cluster (Tr/tháng)', en: 'Topic Cluster investment (M/mo)', zh: '主题集群投入 (M/月)' })}
          </h3>
          {ind.clusters.map((c) => {
            const cText = SEM_CLUSTER_TEXT[c.id];
            const cTitle = cText ? tx(cText.title) : c.titleVi;
            const cDesc = cText ? tx(cText.desc) : c.descVi;
            return (
              <div key={c.id} className="space-y-1">
                <div className="flex justify-between text-xs font-semibold gap-2">
                  <span>{cTitle}</span>
                  <span className="text-emerald-700 tabular-nums whitespace-nowrap">
                    {fmtM(seo.contentM[c.id] ?? 0)} • {tx({ vi: 'uy tín', en: 'auth.', zh: '权重' })} {Math.round(auth.clusters[c.id] ?? 0)}/100
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={30}
                  step={1}
                  value={seo.contentM[c.id] ?? 0}
                  onChange={(e) => onSeoChange({ ...seo, contentM: { ...seo.contentM, [c.id]: Number(e.target.value) } })}
                  className="w-full accent-emerald-600"
                  aria-label={cTitle}
                />
                <div className="text-[10.5px] text-ink-500">{cDesc}</div>
              </div>
            );
          })}
          <div className="space-y-1 pt-2 border-t border-slate-100">
            <div className="flex justify-between text-xs font-semibold gap-2">
              <span className="inline-flex items-center gap-1">
                <Link2 className="w-3.5 h-3.5" /> {tx({ vi: 'Liên kết & PR', en: 'Links & PR', zh: '外链与公关 PR' })}
              </span>
              <span className="text-emerald-700 tabular-nums">
                {fmtM(seo.linksM)} • domain {Math.round(auth.domain)}/100
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={20}
              step={1}
              value={seo.linksM}
              onChange={(e) => onSeoChange({ ...seo, linksM: Number(e.target.value) })}
              className="w-full accent-emerald-600"
              aria-label={tx({ vi: 'Đầu tư liên kết và PR', en: 'Links and PR investment', zh: '外链与 PR 投入' })}
            />
          </div>
          <div className="space-y-1">
            <div className="flex justify-between text-xs font-semibold gap-2">
              <span className="inline-flex items-center gap-1">
                <Bot className="w-3.5 h-3.5" /> GEO & E-E-A-T
              </span>
              <span className="text-violet-700 tabular-nums">
                {seo.geo}/10 • {fmtM(geoCost, 1)}
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={10}
              step={1}
              value={seo.geo}
              onChange={(e) => onSeoChange({ ...seo, geo: Number(e.target.value) })}
              className="w-full accent-violet-600"
              aria-label="GEO & E-E-A-T"
            />
            <div className="text-[10.5px] text-ink-500 leading-snug">
              {tx({
                vi: `Trả lời trực tiếp ở đầu bài (answer-first), dữ liệu có cấu trúc, tác giả có chuyên môn, số liệu gốc. Tăng khả năng được AI trích dẫn và chống chịu Core Update (hệ số hiện tại ×${coreUpdateFactor(seo.geo)}).`,
                en: `Answer-first structure, structured data, expert authorship, and original data. Lifts AI citations and Core Update resilience (current multiplier ×${coreUpdateFactor(seo.geo)}).`,
                zh: `结论前置 (answer-first)、结构化数据、专业作者与原创数据，可提升 AI 引用率与核心算法抗风险能力（当前系数 ×${coreUpdateFactor(seo.geo)}）。`,
              })}
            </div>
          </div>
          {!campaignActive && (
            <div className="space-y-1 pt-2 border-t border-slate-100">
              <div className="flex justify-between text-xs font-semibold">
                <span>{tx({ vi: 'Xem kết quả tại tháng thứ', en: 'Snapshot at month', zh: '查看第几月表现' })}</span>
                <span className="text-brand-600 tabular-nums">{evalMonth}</span>
              </div>
              <input
                type="range"
                min={1}
                max={24}
                value={evalMonth}
                onChange={(e) => onEvalMonthChange(Number(e.target.value))}
                className="w-full accent-brand-600"
                aria-label={tx({ vi: 'Tháng đánh giá', en: 'Evaluation month', zh: '评估月份' })}
              />
              <div className="text-[10.5px] text-ink-500">
                {tx({
                  vi: 'SEO tích lũy dần: giữ nguyên mức đầu tư trên từ tháng 1, toàn bộ phòng lab tính theo độ uy tín ở tháng này.',
                  en: 'SEO compounds over time: holding this spend from month 1, the entire lab uses authority at this month.',
                  zh: 'SEO 随时间复利累积：从第 1 月维持此投入，整个实验室按当前选中月份的权重计算。',
                })}
              </div>
            </div>
          )}
        </section>

        <section className="xl:col-span-3 bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-4">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900 flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-emerald-600" />
            {tx({ vi: 'Đường cong SEO 24 tháng (chưa tính quảng cáo)', en: '24-month SEO trajectory (excl. paid ads)', zh: '24 个月 SEO 趋势（不含付费广告）' })}
          </h3>
          {trajectory ? (
            <>
              <XYChart
                title={tx({ vi: 'Click tự nhiên mỗi tháng', en: 'Monthly organic clicks', zh: '月度自然点击量' })}
                subtitle={at12 ? tx({
                  vi: `Tháng 12: ${fmtNum(at12.orgClicks)} click so với ${fmtNum(at12.orgClicksNoSeo)} nếu không làm SEO.`,
                  en: `Month 12: ${fmtNum(at12.orgClicks)} clicks vs. ${fmtNum(at12.orgClicksNoSeo)} without SEO.`,
                  zh: `第 12 月：${fmtNum(at12.orgClicks)} 次点击（对比不做 SEO 的 ${fmtNum(at12.orgClicksNoSeo)} 次）。`,
                }) : undefined}
                series={[
                  { name: tx({ vi: 'Có kế hoạch SEO', en: 'With SEO plan', zh: '含 SEO 计划' }), color: '#059669', points: trajectory.map((p) => ({ x: p.month, y: p.orgClicks })) },
                  { name: tx({ vi: 'Không làm SEO', en: 'No SEO', zh: '不做 SEO' }), color: '#94a3b8', dashed: true, points: trajectory.map((p) => ({ x: p.month, y: p.orgClicksNoSeo })) },
                ]}
                vLines={campaignActive ? [] : [{ x: evalMonth, color: '#2563eb', label: tx({ vi: `Tháng ${evalMonth}`, en: `M${evalMonth}`, zh: `${evalMonth}月` }) }]}
                xLabel={tx({ vi: 'Tháng', en: 'Month', zh: '月份' })}
                yLabel={tx({ vi: 'Click', en: 'Clicks', zh: '点击' })}
                height={200}
              />
              <XYChart
                title={tx({ vi: 'Lãi ròng tích lũy của SEO (đường cong chữ J)', en: 'Cumulative net SEO profit (J-curve)', zh: 'SEO 累计净利润（J 曲线）' })}
                subtitle={tx({ vi: 'Lợi nhuận gộp tăng thêm nhờ SEO trừ chi phí SEO/GEO, cộng dồn từ tháng 1.', en: 'Incremental gross profit from SEO minus SEO/GEO spend, summed from month 1.', zh: '自第 1 月起累计“SEO 增量毛利 − SEO/GEO 投入”。' })}
                series={[{ name: tx({ vi: 'Lãi ròng tích lũy (Tr)', en: 'Cumulative net (M)', zh: '累计净利 (M)' }), color: '#7c3aed', points: trajectory.map((p) => ({ x: p.month, y: p.cumNetM })) }]}
                xLabel={tx({ vi: 'Tháng', en: 'Month', zh: '月份' })}
                yLabel={tx({ vi: 'Triệu đ', en: 'M VND', zh: 'M VND' })}
                zeroLine
                height={190}
              />
            </>
          ) : (
            <div className="h-40 rounded-xl bg-slate-50 animate-pulse" />
          )}
        </section>
      </div>

      <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-3">
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900">
          {tx({ vi: 'Thứ hạng tự nhiên và AI Overviews theo từ khóa', en: 'Organic rankings & AI Overviews by keyword', zh: '各关键词自然排名与 AI Overview 表现' })}
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left [&_td]:whitespace-nowrap [&_th]:whitespace-nowrap min-w-[720px]">
            <thead>
              <tr className="border-b border-slate-200 text-ink-500">
                <th className="py-2 pr-2">{tx({ vi: 'Từ khóa', en: 'Keyword', zh: '关键词' })}</th>
                <th className="py-2 px-2 text-right">{tx({ vi: 'Độ khó', en: 'Difficulty', zh: '难度' })}</th>
                <th className="py-2 px-2 text-right">{tx({ vi: 'Vị trí', en: 'Rank', zh: '排名' })}</th>
                <th className="py-2 px-2 text-right">AI Overview</th>
                <th className="py-2 px-2 text-right">{tx({ vi: 'Được trích dẫn', en: 'Cited %', zh: '引用率' })}</th>
                <th className="py-2 px-2 text-right">{tx({ vi: 'Click tự nhiên', en: 'Organic clicks', zh: '自然点击' })}</th>
                <th className="py-2 pl-2 text-right" title={tx({ vi: 'Phần click quảng cáo là tăng thêm, theo vị trí tự nhiên', en: 'Incremental share of paid clicks given organic rank', zh: '基于自然排名计算的广告点击增量比例' })}>
                  {tx({ vi: 'QC tăng thêm', en: 'Ad incr. %', zh: '广告增量 %' })}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {outcome.rows.map((r) => (
                <tr key={r.id}>
                  <td className="py-2 pr-2">
                    <span className="font-semibold text-ink-900">{r.kw.keyword}</span>{' '}
                    <span className={`px-1.5 py-px rounded border text-[10px] font-bold ${INTENT_LABEL[r.kw.intent].cls}`}>
                      {tx(SEM_INTENT_TEXT[r.kw.intent])}
                    </span>
                  </td>
                  <td className="py-2 px-2 text-right tabular-nums">{r.kw.difficulty}</td>
                  <td className={`py-2 px-2 text-right tabular-nums font-bold ${r.orgPos <= 3 ? 'text-emerald-700' : r.orgPos <= 10 ? 'text-ink-900' : 'text-ink-400'}`}>
                    #{Math.round(r.orgPos)}
                  </td>
                  <td className="py-2 px-2 text-right tabular-nums">{fmtPct(r.aio * 100)}</td>
                  <td className="py-2 px-2 text-right tabular-nums">{r.aio > 0 ? fmtPct(r.cite * 100) : '–'}</td>
                  <td className="py-2 px-2 text-right tabular-nums">{fmtNum(r.orgClicks)}</td>
                  <td className="py-2 pl-2 text-right tabular-nums">{fmtPct(r.incrementality * 100)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-[11px] text-ink-500 leading-relaxed">
          {tx({
            vi: `Vị trí dự kiến = độ uy tín cụm chủ đề (60%) + uy tín domain (40%) + E-E-A-T, so với độ khó từ khóa. Trên trang có AI Overview, CTR tự nhiên giảm khoảng 58% (Ahrefs, 2025); trang được trích dẫn mất ít hơn. ${nonBrand.filter((r) => r.orgPos <= 3).length}/${nonBrand.length} từ khóa ngoài thương hiệu đang ở top 3.`,
            en: `Expected rank blends cluster authority (60%) + domain authority (40%) + E-E-A-T against keyword difficulty. AI Overviews cut organic CTR by ~58% (Ahrefs, 2025); cited pages lose less. ${nonBrand.filter((r) => r.orgPos <= 3).length}/${nonBrand.length} non-brand terms currently rank in the top 3.`,
            zh: `预期排名综合主题权重 (60%) + 域名权重 (40%) + E-E-A-T 对比关键词难度。出现 AI Overview 时自然 CTR 约降 58%（Ahrefs 2025），被引用的页面受损更小。当前 ${nonBrand.filter((r) => r.orgPos <= 3).length}/${nonBrand.length} 个非品牌词位居前 3。`,
          })}
        </p>
      </section>
    </div>
  );
};
