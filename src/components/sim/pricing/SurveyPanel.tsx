import React, { useState } from 'react';
import { ClipboardList, Play } from 'lucide-react';
import type { IndustryModel } from '../../../services/pricingPsych/presets';
import type { TierIdx, VwResult } from '../../../services/pricingPsych/engine';
import { XYChart } from '../budget/charts';
import { fmtNum } from '../budget/format';
import { fmtPrice } from '../pricing/format';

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
  const [tier, setTier] = useState<TierIdx>(survey?.tier ?? 1);
  const [n, setN] = useState(150);
  const r = survey && survey.tier === tier ? survey.result : null;
  const k = (v: number) => v / 1000;
  const pts = (ys: number[]) => (r ? r.grid.map((x, i) => ({ x: k(x), y: ys[i] })) : []);
  const price = prices[tier];
  const inRange = r && r.pmc !== null && r.pme !== null ? price >= r.pmc && price <= r.pme : null;
  const snapP = (v: number | null) => (v === null ? null : Math.round(v / ind.priceStep) * ind.priceStep);

  return (
    <div className="space-y-5">
      <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-4">
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900 flex items-center gap-2">
          <ClipboardList className="w-4 h-4 text-brand-600" />
          Khảo sát độ nhạy giá Van Westendorp
        </h3>
        <p className="text-xs text-ink-700 leading-relaxed">
          Hỏi khách 4 câu về một gói: ở mức giá nào bạn thấy <b>rẻ quá</b> tới mức nghi ngờ chất lượng, <b>rẻ</b> (hời), <b>đắt</b> nhưng vẫn cân nhắc, và <b>đắt quá</b> không mua.
          Người trả lời được chọn ngẫu nhiên theo quy mô 3 phân khúc. Mẫu nhỏ thì đường cong răng cưa và giao điểm dao động giữa các lần chạy.
        </p>
        <div className="flex flex-wrap items-end gap-3">
          <label className="text-xs">
            <span className="block font-semibold text-ink-600 mb-1">Gói khảo sát</span>
            <select value={tier} onChange={(e) => setTier(Number(e.target.value) as TierIdx)} className="px-2.5 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs font-semibold">
              {ind.tiers.map((t, i) => (
                <option key={t.titleVi} value={i}>
                  {t.titleVi} ({t.detailVi})
                </option>
              ))}
            </select>
          </label>
          <div className="text-xs">
            <span className="block font-semibold text-ink-600 mb-1">Cỡ mẫu</span>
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
            <Play className="w-3.5 h-3.5" /> Chạy khảo sát
          </button>
        </div>
      </section>

      {r ? (
        <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-4">
          <XYChart
            title={`Đường cong Van Westendorp: ${ind.tiers[tier].titleVi} (n = ${r.n})`}
            subtitle="Trục ngang: giá (nghìn đồng). Trục dọc: % người trả lời."
            series={[
              { name: 'Rẻ quá', color: '#0ea5e9', points: pts(r.tooCheap), dashed: true },
              { name: 'Rẻ (hời)', color: '#10b981', points: pts(r.cheap) },
              { name: 'Đắt', color: '#f59e0b', points: pts(r.expensive) },
              { name: 'Đắt quá', color: '#e11d48', points: pts(r.tooExpensive), dashed: true },
            ]}
            vLines={[
              ...(r.pmc !== null ? [{ x: k(r.pmc), color: '#0f766e', label: 'PMC' }] : []),
              ...(r.opp !== null ? [{ x: k(r.opp), color: '#4338ca', label: 'OPP' }] : []),
              ...(r.pme !== null ? [{ x: k(r.pme), color: '#be123c', label: 'PME' }] : []),
              { x: k(price), color: '#111827', label: 'Giá bạn' },
            ]}
            xLabel="nghìn đ"
            yLabel="%"
            height={260}
          />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
            {[
              { k: 'PMC', v: r.pmc, d: 'Điểm rẻ biên: dưới mức này nhiều người nghi chất lượng hơn là thấy hời', c: 'text-teal-700' },
              { k: 'OPP', v: r.opp, d: 'Giá tối ưu: số người thấy rẻ quá bằng số người thấy đắt quá', c: 'text-indigo-700' },
              { k: 'IPP', v: r.ipp, d: 'Giá trung lập: số người thấy rẻ bằng số người thấy đắt', c: 'text-ink-800' },
              { k: 'PME', v: r.pme, d: 'Điểm đắt biên: trên mức này khách thấy đắt quá nhiều hơn chấp nhận', c: 'text-rose-700' },
            ].map((x) => (
              <div key={x.k} className="rounded-xl border border-slate-200 p-3">
                <div className="text-ink-500 font-bold">{x.k}</div>
                <div className={`text-lg font-black tabular-nums ${x.c}`}>{x.v !== null ? fmtPrice(snapP(x.v) ?? 0) : '–'}</div>
                <div className="text-[10.5px] text-ink-500 leading-snug">{x.d}</div>
              </div>
            ))}
          </div>
          <div className={`rounded-xl p-3 text-xs ${inRange ? 'bg-emerald-50 border border-emerald-200 text-emerald-900' : 'bg-amber-50 border border-amber-200 text-amber-900'}`}>
            Giá hiện tại của {ind.tiers[tier].titleVi}: <b>{fmtPrice(price)}</b>.{' '}
            {inRange === null
              ? 'Mẫu chưa đủ để xác định khoảng giá chấp nhận được.'
              : inRange
                ? `Nằm trong khoảng giá chấp nhận được (${fmtPrice(snapP(r.pmc) ?? 0)} – ${fmtPrice(snapP(r.pme) ?? 0)}).`
                : `Nằm ngoài khoảng giá chấp nhận được (${fmtPrice(snapP(r.pmc) ?? 0)} – ${fmtPrice(snapP(r.pme) ?? 0)}).`}
            {r.opp !== null && (
              <button type="button" onClick={() => onApply(tier, snapP(r.opp) ?? price)} className="ml-2 underline font-bold">
                Đặt giá bằng OPP
              </button>
            )}
          </div>
          <p className="text-[11px] text-ink-500 leading-relaxed">
            Cơ cấu mẫu: {ind.segments.map((s, i) => `${s.titleVi} ${fmtNum(r.bySegment[i])}`).join(', ')}. Van Westendorp cho biết khoảng giá khách thấy hợp lý, không cho biết giá lãi
            nhất: nó không biết giá vốn, đối thủ và việc khách chuyển giữa các gói. Hãy so OPP với giá tối ưu lợi nhuận ở tab Đường cầu.
          </p>
        </section>
      ) : (
        <p className="text-xs text-ink-500 px-1">Chưa có dữ liệu khảo sát cho gói này. Chọn cỡ mẫu rồi bấm Chạy khảo sát.</p>
      )}
    </div>
  );
};
