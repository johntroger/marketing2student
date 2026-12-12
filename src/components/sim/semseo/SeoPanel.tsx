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
  const geoCost = optimizationCostM({ adRelevance: 0, landing: 0, assets: false }, seo.geo, sizeMultOf(ind));
  const breakEven = trajectory?.find((p) => p.cumNetM >= 0)?.month ?? null;
  const at12 = trajectory?.[11];
  const nonBrand = outcome.rows.filter((r) => r.kw.intent !== 'brand');

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <Kpi label="Chi SEO + GEO / tháng" value={fmtM(outcome.seoCostM + geoCost, 1)} hint="Nội dung, liên kết, E-E-A-T" tone="brand" />
        <Kpi label="Click tự nhiên / tháng" value={fmtNum(outcome.orgClicks)} hint={`Tỷ trọng ${fmtPct(outcome.organicShare * 100)} tổng click`} tone="good" />
        <Kpi label="Được AI Overviews trích dẫn" value={fmtPct(outcome.aiCitationShare * 100)} hint="Trên các lượt tìm có AI Overview" />
        <Kpi
          label="Hòa vốn SEO"
          value={breakEven ? `Tháng ${breakEven}` : 'Chưa trong 24 tháng'}
          hint="Lãi tích lũy so với không làm SEO"
          tone={breakEven && breakEven <= 18 ? 'good' : 'bad'}
        />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-5 gap-5 items-start">
        <section className="xl:col-span-2 bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-4">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900 flex items-center gap-2">
            <Sprout className="w-4 h-4 text-emerald-600" />
            Đầu tư Topic Cluster (Tr/tháng)
          </h3>
          {ind.clusters.map((c) => (
            <div key={c.id} className="space-y-1">
              <div className="flex justify-between text-xs font-semibold gap-2">
                <span>{c.titleVi}</span>
                <span className="text-emerald-700 tabular-nums whitespace-nowrap">
                  {fmtM(seo.contentM[c.id] ?? 0)} • uy tín {Math.round(auth.clusters[c.id] ?? 0)}/100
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
                aria-label={`Đầu tư nội dung cụm ${c.titleVi}`}
              />
              <div className="text-[10.5px] text-ink-500">{c.descVi}</div>
            </div>
          ))}
          <div className="space-y-1 pt-2 border-t border-slate-100">
            <div className="flex justify-between text-xs font-semibold gap-2">
              <span className="inline-flex items-center gap-1">
                <Link2 className="w-3.5 h-3.5" /> Liên kết & PR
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
              aria-label="Đầu tư liên kết và PR"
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
              aria-label="Mức đầu tư GEO và E-E-A-T"
            />
            <div className="text-[10.5px] text-ink-500 leading-snug">
              Trả lời trực tiếp ở đầu bài (answer-first), dữ liệu có cấu trúc, tác giả có chuyên môn, số liệu gốc. Tăng khả năng được
              AI trích dẫn và chống chịu Core Update (hệ số hiện tại ×{coreUpdateFactor(seo.geo).toString().replace('.', ',')}).
            </div>
          </div>
          {!campaignActive && (
            <div className="space-y-1 pt-2 border-t border-slate-100">
              <div className="flex justify-between text-xs font-semibold">
                <span>Xem kết quả tại tháng thứ</span>
                <span className="text-brand-600 tabular-nums">{evalMonth}</span>
              </div>
              <input
                type="range"
                min={1}
                max={24}
                value={evalMonth}
                onChange={(e) => onEvalMonthChange(Number(e.target.value))}
                className="w-full accent-brand-600"
                aria-label="Tháng đánh giá"
              />
              <div className="text-[10.5px] text-ink-500">
                SEO tích lũy dần: giữ nguyên mức đầu tư trên từ tháng 1, toàn bộ phòng lab tính theo độ uy tín ở tháng này.
              </div>
            </div>
          )}
        </section>

        <section className="xl:col-span-3 bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-4">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900 flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-emerald-600" />
            Đường cong SEO 24 tháng (chưa tính quảng cáo)
          </h3>
          {trajectory ? (
            <>
              <XYChart
                title="Click tự nhiên mỗi tháng"
                subtitle={at12 ? `Tháng 12: ${fmtNum(at12.orgClicks)} click so với ${fmtNum(at12.orgClicksNoSeo)} nếu không làm SEO.` : undefined}
                series={[
                  { name: 'Có kế hoạch SEO', color: '#059669', points: trajectory.map((p) => ({ x: p.month, y: p.orgClicks })) },
                  { name: 'Không làm SEO', color: '#94a3b8', dashed: true, points: trajectory.map((p) => ({ x: p.month, y: p.orgClicksNoSeo })) },
                ]}
                vLines={campaignActive ? [] : [{ x: evalMonth, color: '#2563eb', label: `Tháng ${evalMonth}` }]}
                xLabel="Tháng"
                yLabel="Click"
                height={200}
              />
              <XYChart
                title="Lãi ròng tích lũy của SEO (đường cong chữ J)"
                subtitle="Lợi nhuận gộp tăng thêm nhờ SEO trừ chi phí SEO/GEO, cộng dồn từ tháng 1."
                series={[{ name: 'Lãi ròng tích lũy (Tr)', color: '#7c3aed', points: trajectory.map((p) => ({ x: p.month, y: p.cumNetM })) }]}
                xLabel="Tháng"
                yLabel="Triệu đ"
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
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900">Thứ hạng tự nhiên và AI Overviews theo từ khóa</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left [&_td]:whitespace-nowrap [&_th]:whitespace-nowrap min-w-[720px]">
            <thead>
              <tr className="border-b border-slate-200 text-ink-500">
                <th className="py-2 pr-2">Từ khóa</th>
                <th className="py-2 px-2 text-right">Độ khó</th>
                <th className="py-2 px-2 text-right">Vị trí</th>
                <th className="py-2 px-2 text-right">AI Overview</th>
                <th className="py-2 px-2 text-right">Được trích dẫn</th>
                <th className="py-2 px-2 text-right">Click tự nhiên</th>
                <th className="py-2 pl-2 text-right" title="Phần click quảng cáo là tăng thêm, theo vị trí tự nhiên">
                  QC tăng thêm
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {outcome.rows.map((r) => (
                <tr key={r.id}>
                  <td className="py-2 pr-2">
                    <span className="font-semibold text-ink-900">{r.kw.keyword}</span>{' '}
                    <span className={`px-1.5 py-px rounded border text-[10px] font-bold ${INTENT_LABEL[r.kw.intent].cls}`}>
                      {INTENT_LABEL[r.kw.intent].vi}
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
          Vị trí dự kiến = độ uy tín cụm chủ đề (60%) + uy tín domain (40%) + E-E-A-T, so với độ khó từ khóa. Trên trang có AI Overview,
          CTR tự nhiên giảm khoảng 58% (Ahrefs, 2025); trang được trích dẫn mất ít hơn. {nonBrand.filter((r) => r.orgPos <= 3).length}/
          {nonBrand.length} từ khóa ngoài thương hiệu đang ở top 3.
        </p>
      </section>
    </div>
  );
};
