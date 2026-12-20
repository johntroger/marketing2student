import React, { useState } from 'react';
import { ClipboardList, Play } from 'lucide-react';
import type { IndustryModel } from '../../../services/pricingPsych/presets';
import type { TierIdx, VwResult } from '../../../services/pricingPsych/engine';
import { XYChart } from '../budget/charts';
import { fmtNum } from '../budget/format';
import { fmtPrice } from '../pricing/format';
import { useTranslation } from '../../../i18n';
import { prSegTitle, prTierDetail, prTierTitle } from '../simText';

export interface SurveyState {
  tier: TierIdx;
  result: VwResult;
}

const SIZES = [50, 150, 400];

export const SurveyPanel: React.FC<{
  ind: IndustryModel;
  survey: SurveyState | null;
  prices: [number, number, number];
  onRun: (tier: TierIdx, n: number) => void;
  onApply: (tier: TierIdx, price: number) => void;
}> = ({ ind, survey, prices, onRun, onApply }) => {
  const { tx } = useTranslation();
  const [tier, setTier] = useState<TierIdx>(survey?.tier ?? 1);
  const [n, setN] = useState(150);
  const r = survey && survey.tier === tier ? survey.result : null;
  const k = (v: number) => v / 1000;
  const pts = (ys: number[]) => (r ? r.grid.map((x, i) => ({ x: k(x), y: ys[i] })) : []);
  const price = prices[tier];
  const inRange = r && r.pmc !== null && r.pme !== null ? price >= r.pmc && price <= r.pme : null;
  const snapP = (v: number | null) => (v === null ? null : Math.round(v / ind.priceStep) * ind.priceStep);
  const tTitle = prTierTitle(ind.id, tier, ind.tiers[tier].titleVi);

  return (
    <div className="space-y-5">
      <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-4">
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900 flex items-center gap-2">
          <ClipboardList className="w-4 h-4 text-brand-600" />
          {tx({ vi: 'Khảo sát độ nhạy giá Van Westendorp', en: 'Van Westendorp Price Sensitivity Survey', zh: 'Van Westendorp 价格敏感度调研' })}
        </h3>
        <p className="text-xs text-ink-700 leading-relaxed">
          {tx({
            vi: 'Hỏi khách 4 câu về một gói: ở mức giá nào bạn thấy rẻ quá tới mức nghi ngờ chất lượng, rẻ (hời), đắt nhưng vẫn cân nhắc, và đắt quá không mua. Người trả lời được chọn ngẫu nhiên theo quy mô 3 phân khúc. Mẫu nhỏ thì đường cong răng cưa và giao điểm dao động giữa các lần chạy.',
            en: 'Ask buyers 4 questions for a tier: too cheap (quality doubt), cheap (bargain), expensive (still considered), and too expensive (no buy). Respondents are sampled proportionally across segments; small samples show jagged curves.',
            zh: '针对单档位询问 4 个问题：太便宜（怀疑品质）、划算、偏贵但可接受、太贵不买。样本按客群规模随机抽样；样本量越小，曲线波动越大。',
          })}
        </p>
        <div className="flex flex-wrap items-end gap-3">
          <label className="text-xs">
            <span className="block font-semibold text-ink-600 mb-1">{tx({ vi: 'Gói khảo sát', en: 'Survey tier', zh: '调研档位' })}</span>
            <select value={tier} onChange={(e) => setTier(Number(e.target.value) as TierIdx)} className="px-2.5 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs font-semibold">
              {ind.tiers.map((t, i) => (
                <option key={t.titleVi} value={i}>
                  {prTierTitle(ind.id, i, t.titleVi)} ({prTierDetail(ind.id, i, t.detailVi)})
                </option>
              ))}
            </select>
          </label>
          <div className="text-xs">
            <span className="block font-semibold text-ink-600 mb-1">{tx({ vi: 'Cỡ mẫu', en: 'Sample size', zh: '样本量' })}</span>
            <div className="flex gap-1">
              {SIZES.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setN(s)}
                  className={`px-2.5 py-2 rounded-xl border text-xs font-bold ${n === s ? 'bg-ink-900 text-white border-ink-900' : 'bg-white border-slate-200'}`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
          <button type="button" onClick={() => onRun(tier, n)} className="px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold inline-flex items-center gap-1.5">
            <Play className="w-3.5 h-3.5" /> {tx({ vi: 'Chạy khảo sát', en: 'Run survey', zh: '运行调研' })}
          </button>
        </div>
      </section>

      {r ? (
        <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-4">
          <XYChart
            title={tx({ vi: `Đường cong Van Westendorp: ${tTitle} (n = ${r.n})`, en: `Van Westendorp curves: ${tTitle} (n = ${r.n})`, zh: `Van Westendorp 曲线：「${tTitle}」(n = ${r.n})` })}
            subtitle={tx({ vi: 'Trục ngang: giá (nghìn đồng). Trục dọc: % người trả lời.', en: 'X-axis: price (k VND). Y-axis: % of respondents.', zh: '横轴：价格（千盾）；纵轴：受访者占比 (%)' })}
            series={[
              { name: tx({ vi: 'Rẻ quá', en: 'Too cheap', zh: '太便宜' }), color: '#0ea5e9', points: pts(r.tooCheap), dashed: true },
              { name: tx({ vi: 'Rẻ (hời)', en: 'Cheap (bargain)', zh: '划算' }), color: '#10b981', points: pts(r.cheap) },
              { name: tx({ vi: 'Đắt', en: 'Expensive', zh: '偏贵' }), color: '#f59e0b', points: pts(r.expensive) },
              { name: tx({ vi: 'Đắt quá', en: 'Too expensive', zh: '太贵' }), color: '#e11d48', points: pts(r.tooExpensive), dashed: true },
            ]}
            vLines={[
              ...(r.pmc !== null ? [{ x: k(r.pmc), color: '#0f766e', label: 'PMC' }] : []),
              ...(r.opp !== null ? [{ x: k(r.opp), color: '#4338ca', label: 'OPP' }] : []),
              ...(r.pme !== null ? [{ x: k(r.pme), color: '#be123c', label: 'PME' }] : []),
              { x: k(price), color: '#111827', label: tx({ vi: 'Giá bạn', en: 'Yours', zh: '当前价' }) },
            ]}
            xLabel={tx({ vi: 'nghìn đ', en: 'k VND', zh: '千盾' })}
            yLabel="%"
            height={260}
          />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
            {[
              {
                k: 'PMC',
                v: r.pmc,
                d: tx({ vi: 'Điểm rẻ biên: dưới mức này nhiều người nghi chất lượng hơn là thấy hời', en: 'Point of marginal cheapness: below this, quality doubt exceeds bargain appeal', zh: '边际便宜点：低于此价怀疑品质者多于觉得划算者' }),
                c: 'text-teal-700',
              },
              {
                k: 'OPP',
                v: r.opp,
                d: tx({ vi: 'Giá tối ưu: số người thấy rẻ quá bằng số người thấy đắt quá', en: 'Optimal price point: too-cheap equals too-expensive', zh: '最优价格点：太便宜与太贵比例相等' }),
                c: 'text-indigo-700',
              },
              {
                k: 'IPP',
                v: r.ipp,
                d: tx({ vi: 'Giá trung lập: số người thấy rẻ bằng số người thấy đắt', en: 'Indifference price point: cheap equals expensive', zh: '无差异价格点：划算与偏贵比例相等' }),
                c: 'text-ink-800',
              },
              {
                k: 'PME',
                v: r.pme,
                d: tx({ vi: 'Điểm đắt biên: trên mức này khách thấy đắt quá nhiều hơn chấp nhận', en: 'Point of marginal expensiveness: above this, too-expensive dominates', zh: '边际昂贵点：高于此价太贵者占主导' }),
                c: 'text-rose-700',
              },
            ].map((x) => (
              <div key={x.k} className="rounded-xl border border-slate-200 p-3">
                <div className="text-ink-500 font-bold">{x.k}</div>
                <div className={`text-lg font-black tabular-nums ${x.c}`}>{x.v !== null ? fmtPrice(snapP(x.v) ?? 0) : '–'}</div>
                <div className="text-[10.5px] text-ink-500 leading-snug">{x.d}</div>
              </div>
            ))}
          </div>
          <div className={`rounded-xl p-3 text-xs ${inRange ? 'bg-emerald-50 border border-emerald-200 text-emerald-900' : 'bg-amber-50 border border-amber-200 text-amber-900'}`}>
            {tx({ vi: `Giá hiện tại của ${tTitle}: `, en: `Current price for ${tTitle}: `, zh: `「${tTitle}」当前价格：` })}
            <b>{fmtPrice(price)}</b>.{' '}
            {inRange === null
              ? tx({ vi: 'Mẫu chưa đủ để xác định khoảng giá chấp nhận được.', en: 'Sample too small to determine an acceptable range.', zh: '样本不足，无法确定可接受价格区间。' })
              : inRange
                ? tx({
                    vi: `Nằm trong khoảng giá chấp nhận được (${fmtPrice(snapP(r.pmc) ?? 0)} – ${fmtPrice(snapP(r.pme) ?? 0)}).`,
                    en: `Inside the acceptable range (${fmtPrice(snapP(r.pmc) ?? 0)} – ${fmtPrice(snapP(r.pme) ?? 0)}).`,
                    zh: `处于可接受价格区间内（${fmtPrice(snapP(r.pmc) ?? 0)} – ${fmtPrice(snapP(r.pme) ?? 0)}）。`,
                  })
                : tx({
                    vi: `Nằm ngoài khoảng giá chấp nhận được (${fmtPrice(snapP(r.pmc) ?? 0)} – ${fmtPrice(snapP(r.pme) ?? 0)}).`,
                    en: `Outside the acceptable range (${fmtPrice(snapP(r.pmc) ?? 0)} – ${fmtPrice(snapP(r.pme) ?? 0)}).`,
                    zh: `超出可接受价格区间（${fmtPrice(snapP(r.pmc) ?? 0)} – ${fmtPrice(snapP(r.pme) ?? 0)}）。`,
                  })}
            {r.opp !== null && (
              <button type="button" onClick={() => onApply(tier, snapP(r.opp) ?? price)} className="ml-2 underline font-bold">
                {tx({ vi: 'Đặt giá bằng OPP', en: 'Set to OPP', zh: '设为 OPP' })}
              </button>
            )}
          </div>
          <p className="text-[11px] text-ink-500 leading-relaxed">
            {tx({ vi: 'Cơ cấu mẫu: ', en: 'Sample mix: ', zh: '样本构成：' })}
            {ind.segments.map((s, i) => `${prSegTitle(ind.id, s.id, s.titleVi)} ${fmtNum(r.bySegment[i])}`).join(', ')}.{' '}
            {tx({
              vi: 'Van Westendorp cho biết khoảng giá khách thấy hợp lý, không cho biết giá lãi nhất: nó không biết giá vốn, đối thủ và việc khách chuyển giữa các gói. Hãy so OPP với giá tối ưu lợi nhuận ở tab Đường cầu.',
              en: 'Van Westendorp maps perceived fairness, not profit: it ignores COGS, rivals, and tier switching. Compare OPP with the Demand tab peak.',
              zh: 'Van Westendorp 反映心理合理区间而非最优利润：忽略了成本、竞品与跨档分流。请对比需求曲线峰值。',
            })}
          </p>
        </section>
      ) : (
        <p className="text-xs text-ink-500 px-1">
          {tx({ vi: 'Chưa có dữ liệu khảo sát cho gói này. Chọn cỡ mẫu rồi bấm Chạy khảo sát.', en: 'No survey data yet for this tier. Pick a sample size and click Run survey.', zh: '该档位暂无调研数据，请选择样本量并点击运行调研。' })}
        </p>
      )}
    </div>
  );
};
