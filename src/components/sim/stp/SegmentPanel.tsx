import React, { useMemo } from 'react';
import { Crosshair, Grid3x3, Users } from 'lucide-react';
import { CHANNEL_IDS, MEDIA, MEDIA_IDS, TARGET_MODES, type IndustryModel, type TargetMode } from '../../../services/stp4p/presets';
import { segmentFacts, type Outcome, type Plan } from '../../../services/stp4p/engine';
import { fmtM, fmtNum, fmtPct, fmtVnd } from '../budget/format';
import { useTranslation } from '../../../i18n';
import {
  STP_MEDIA_TEXT,
  STP_TARGET_MODE_TEXT,
  simL,
  stpChannelTitle,
  stpCompByTitle,
  stpIndProduct,
  stpIndUnit,
  stpSegNeed,
  stpSegProfile,
  stpSegTitle,
} from '../simText';

export type CriterionId = 'size' | 'growth' | 'rivalry' | 'margin' | 'fit';

export const CRITERIA: { id: CriterionId; titleVi: string; hintVi: string }[] = [
  { id: 'size', titleVi: 'Quy mô', hintVi: 'Giá trị thị trường mỗi quý = số lượng × giá tham chiếu' },
  { id: 'growth', titleVi: 'Tăng trưởng', hintVi: 'Tốc độ tăng nhu cầu mỗi năm' },
  { id: 'rivalry', titleVi: 'Ít cạnh tranh', hintVi: 'Phần khách đối thủ hiện chưa giữ được' },
  { id: 'margin', titleVi: 'Biên lợi nhuận', hintVi: 'Biên gộp nếu làm đúng sản phẩm lý tưởng ở giá tham chiếu' },
  { id: 'fit', titleVi: 'Gần năng lực hiện tại', hintVi: 'Sản phẩm hiện tại càng gần điểm lý tưởng thì tái định vị càng rẻ' },
];

export const DEFAULT_WEIGHTS: Record<CriterionId, number> = { size: 3, growth: 2, rivalry: 3, margin: 3, fit: 1 };

export function attractiveness(ind: IndustryModel, weights: Record<CriterionId, number>) {
  const facts = segmentFacts(ind);
  const maxOf = (f: (x: (typeof facts)[number]) => number) => Math.max(...facts.map(f));
  const maxGap = maxOf((f) => f.gap) || 1;
  const parts = facts.map((f) => ({
    size: (100 * f.valuePoolM) / maxOf((x) => x.valuePoolM),
    growth: (100 * f.growthPct) / maxOf((x) => x.growthPct),
    rivalry: (100 * (1 - f.rivalShare)) / maxOf((x) => 1 - x.rivalShare),
    margin: (100 * Math.max(0, f.marginPct)) / Math.max(1, maxOf((x) => x.marginPct)),
    fit: 100 * (1 - (0.8 * f.gap) / maxGap),
  }));
  const wSum = CRITERIA.reduce((a, c) => a + weights[c.id], 0) || 1;
  const scores = parts.map((p) => CRITERIA.reduce((a, c) => a + p[c.id] * weights[c.id], 0) / wSum);
  const rank = scores.map((s) => scores.filter((x) => x > s).length + 1);
  return { facts, parts, scores, rank };
}

const sensLabel = (b: number) =>
  b >= 3.5
    ? simL('rất cao', 'very high', '极高')
    : b >= 2.6
      ? simL('cao', 'high', '较高')
      : b >= 1.9
        ? simL('vừa', 'moderate', '中等')
        : simL('thấp', 'low', '较低');

const criterionText = (id: CriterionId): { title: string; hint: string } => {
  switch (id) {
    case 'size':
      return {
        title: simL('Quy mô', 'Size', '规模'),
        hint: simL('Giá trị thị trường mỗi quý = số lượng × giá tham chiếu', 'Quarterly market value = volume × reference price', '季度市场容量 = 销量 × 参考价'),
      };
    case 'growth':
      return {
        title: simL('Tăng trưởng', 'Growth', '增速'),
        hint: simL('Tốc độ tăng nhu cầu mỗi năm', 'Annual demand growth rate', '年度需求增长率'),
      };
    case 'rivalry':
      return {
        title: simL('Ít cạnh tranh', 'Low rivalry', '低竞争度'),
        hint: simL('Phần khách đối thủ hiện chưa giữ được', 'Share not yet captured by rivals', '竞品尚未占据的份额'),
      };
    case 'margin':
      return {
        title: simL('Biên lợi nhuận', 'Margin', '毛利水平'),
        hint: simL('Biên gộp nếu làm đúng sản phẩm lý tưởng ở giá tham chiếu', 'Gross margin at ideal point and reference price', '理想点与参考价下的毛利率'),
      };
    case 'fit':
      return {
        title: simL('Gần năng lực hiện tại', 'Capability fit', '能力匹配'),
        hint: simL('Sản phẩm hiện tại càng gần điểm lý tưởng thì tái định vị càng rẻ', 'Closer to ideal means cheaper repositioning', '离理想点越近，再定位成本越低'),
      };
  }
};

const Bar: React.FC<{ value: number; color: string }> = ({ value, color }) => (
  <div className="h-1.5 rounded-full bg-slate-100 overflow-hidden">
    <div className="h-full rounded-full" style={{ width: `${Math.max(0, Math.min(100, value * 100))}%`, background: color }} />
  </div>
);

export const SegmentPanel: React.FC<{
  ind: IndustryModel;
  plan: Plan;
  outcome: Outcome;
  weights: Record<CriterionId, number>;
  onWeights: (w: Record<CriterionId, number>) => void;
  onTargeting: (patch: Partial<Pick<Plan, 'targeting' | 'primary' | 'secondary'>>) => void;
}> = ({ ind, plan, outcome, weights, onWeights, onTargeting }) => {
  const { tx } = useTranslation();
  const att = useMemo(() => attractiveness(ind, weights), [ind, weights]);
  const selectCls = 'w-full px-2.5 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs font-semibold';
  const isTarget = (i: number) => (plan.targeting === 'focus' ? i === plan.primary : plan.targeting === 'dual' ? i === plan.primary || i === plan.secondary : false);
  const unitLabel = stpIndUnit(ind.id, ind.unitVi);

  return (
    <div className="space-y-5">
      <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-4">
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900 flex items-center gap-2">
          <Users className="w-4 h-4 text-brand-600" />
          {tx({
            vi: `Bước 1 – Phân khúc: 4 nhóm khách của thị trường ${ind.productVi}`,
            en: `Step 1 – Segmentation: 4 buyer groups for ${stpIndProduct(ind.id, ind.productVi)}`,
            zh: `第 1 步 – 市场细分：${stpIndProduct(ind.id, ind.productVi)} 的 4 类客群`,
          })}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {ind.segments.map((s, i) => {
            const r = outcome.rows[i];
            const f = att.facts[i];
            const segTitle = stpSegTitle(ind.id, s.id, s.titleVi);
            const rivalName = stpCompByTitle(ind.id, f.nearestRival);
            return (
              <div key={s.id} className={`rounded-xl border p-3.5 space-y-2 text-xs ${isTarget(i) ? 'border-brand-500 bg-brand-50/40' : 'border-slate-200'}`}>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="font-extrabold text-ink-900">{segTitle}</div>
                    <div className="text-[11px] text-ink-500">{stpSegProfile(ind.id, s.id, s.profileVi)}</div>
                  </div>
                  {isTarget(i) && (
                    <span className="px-2 py-0.5 rounded-md bg-brand-600 text-white text-[10px] font-bold shrink-0">
                      {tx({ vi: 'Mục tiêu', en: 'Target', zh: '目标' })}
                    </span>
                  )}
                </div>
                <p className="text-ink-700 leading-snug">
                  {tx({ vi: 'Nhu cầu: ', en: 'Need: ', zh: '核心需求：' })}
                  <i>{stpSegNeed(ind.id, s.id, s.needVi)}</i>.
                </p>
                <div className="grid grid-cols-2 gap-x-3 gap-y-1 text-[11px]">
                  <span className="text-ink-500">{tx({ vi: 'Nhu cầu mỗi quý', en: 'Quarterly demand', zh: '季度需求量' })}</span>
                  <b className="text-right tabular-nums">
                    {fmtNum(s.potential)} {unitLabel}
                  </b>
                  <span className="text-ink-500">{tx({ vi: 'Giá quen trả', en: 'Reference price', zh: '参考心理价' })}</span>
                  <b className="text-right tabular-nums">{fmtVnd(s.refPriceVnd)}</b>
                  <span className="text-ink-500">{tx({ vi: 'Nhạy cảm về giá', en: 'Price sensitivity', zh: '价格敏感度' })}</span>
                  <b className="text-right">{sensLabel(s.priceSens)}</b>
                  <span className="text-ink-500">{tx({ vi: 'Tăng trưởng/năm', en: 'Annual growth', zh: '年增长率' })}</span>
                  <b className="text-right tabular-nums">{fmtPct(s.growthPctYear)}</b>
                  <span className="text-ink-500">{tx({ vi: 'Đối thủ gần nhất', en: 'Closest rival', zh: '最近竞品' })}</span>
                  <b className="text-right truncate" title={rivalName}>
                    {rivalName} ({f.nearestRivalDist.toFixed(1)} {tx({ vi: 'điểm', en: 'pt', zh: '分' })})
                  </b>
                  <span className="text-ink-500">{tx({ vi: 'Thị phần của bạn', en: 'Your share', zh: '你的份额' })}</span>
                  <b className="text-right tabular-nums text-brand-700">{fmtPct(r.share * 100, 1)}</b>
                </div>
                <div className="grid grid-cols-2 gap-3 pt-1">
                  <div className="space-y-1">
                    <div className="text-[10.5px] font-bold text-ink-600">{tx({ vi: 'Mua ở đâu', en: 'Where they buy', zh: '购买渠道' })}</div>
                    {CHANNEL_IDS.map((c) => (
                      <div key={c} className="text-[10.5px] space-y-0.5">
                        <div className="flex justify-between text-ink-600">
                          <span className="truncate">{stpChannelTitle(ind.id, c, ind.channels[c].titleVi)}</span>
                          <span className="tabular-nums">{fmtPct(s.channelHabit[c] * 100)}</span>
                        </div>
                        <Bar value={s.channelHabit[c]} color="#0ea5e9" />
                      </div>
                    ))}
                  </div>
                  <div className="space-y-1">
                    <div className="text-[10.5px] font-bold text-ink-600">{tx({ vi: 'Tiếp nhận thông tin qua', en: 'Media habits', zh: '媒介触达' })}</div>
                    {MEDIA_IDS.map((m) => (
                      <div key={m} className="text-[10.5px] space-y-0.5">
                        <div className="flex justify-between text-ink-600">
                          <span>{STP_MEDIA_TEXT[m] ? tx(STP_MEDIA_TEXT[m].title) : MEDIA[m].titleVi}</span>
                          <span className="tabular-nums">{fmtPct(s.mediaHabit[m] * 100)}</span>
                        </div>
                        <Bar value={s.mediaHabit[m]} color={MEDIA[m].color} />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-4">
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900 flex items-center gap-2">
          <Grid3x3 className="w-4 h-4 text-brand-600" />
          {tx({
            vi: 'Bước 2 – Ma trận mức hấp dẫn của phân khúc (tự đặt trọng số)',
            en: 'Step 2 – Segment attractiveness matrix (custom weights)',
            zh: '第 2 步 – 细分市场吸引力矩阵（自定义权重）',
          })}
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {CRITERIA.map((c) => {
            const ct = criterionText(c.id);
            return (
              <label key={c.id} className="block text-[11px]" title={ct.hint}>
                <span className="flex justify-between font-semibold text-ink-700">
                  {ct.title} <b className="text-brand-600 tabular-nums">{weights[c.id]}</b>
                </span>
                <input
                  type="range"
                  min={0}
                  max={5}
                  value={weights[c.id]}
                  onChange={(e) => onWeights({ ...weights, [c.id]: Number(e.target.value) })}
                  className="w-full accent-brand-600"
                  aria-label={`${tx({ vi: 'Trọng số', en: 'Weight', zh: '权重' })} ${ct.title}`}
                />
              </label>
            );
          })}
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left [&_td]:whitespace-nowrap [&_th]:whitespace-nowrap min-w-[720px]">
            <thead>
              <tr className="border-b border-slate-200 text-ink-500">
                <th className="py-2 pr-2">{tx({ vi: 'Phân khúc', en: 'Segment', zh: '细分市场' })}</th>
                <th className="py-2 px-2 text-right">{tx({ vi: 'Giá trị thị trường/quý', en: 'Market value/qtr', zh: '季度市场价值' })}</th>
                <th className="py-2 px-2 text-right">{tx({ vi: 'Tăng trưởng', en: 'Growth', zh: '增速' })}</th>
                <th className="py-2 px-2 text-right">{tx({ vi: 'Đối thủ đang giữ', en: 'Rival share', zh: '竞品份额' })}</th>
                <th className="py-2 px-2 text-right">{tx({ vi: 'Biên gộp lý tưởng', en: 'Ideal margin', zh: '理想毛利率' })}</th>
                <th className="py-2 px-2 text-right">{tx({ vi: 'Khoảng cách tái định vị', en: 'Reposition gap', zh: '再定位距离' })}</th>
                <th className="py-2 pl-2 text-right">{tx({ vi: 'Điểm hấp dẫn', en: 'Score', zh: '吸引力得分' })}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {ind.segments.map((s, i) => {
                const f = att.facts[i];
                return (
                  <tr key={s.id} className={isTarget(i) ? 'bg-brand-50/60' : ''}>
                    <td className="py-2 pr-2 font-bold">{stpSegTitle(ind.id, s.id, s.titleVi)}</td>
                    <td className="py-2 px-2 text-right tabular-nums">{fmtM(f.valuePoolM)}</td>
                    <td className="py-2 px-2 text-right tabular-nums">{fmtPct(f.growthPct)}</td>
                    <td className="py-2 px-2 text-right tabular-nums">{fmtPct(f.rivalShare * 100)}</td>
                    <td className="py-2 px-2 text-right tabular-nums">{fmtPct(f.marginPct)}</td>
                    <td className="py-2 px-2 text-right tabular-nums">{f.gap.toFixed(1)} {tx({ vi: 'điểm', en: 'pt', zh: '分' })}</td>
                    <td className="py-2 pl-2 text-right">
                      <b className="tabular-nums">{att.scores[i].toFixed(0)}</b>
                      <span className="ml-1.5 px-1.5 py-0.5 rounded-md bg-slate-100 text-[10px] font-bold">#{att.rank[i]}</span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="text-[11px] text-ink-500 leading-relaxed">
          {tx({
            vi: 'Mỗi tiêu chí được quy về thang 0–100 (phân khúc tốt nhất = 100) rồi lấy bình quân theo trọng số. “Đối thủ đang giữ” là phần khách của phân khúc đã mua 3 đối thủ hiện tại. Ma trận chỉ là công cụ sắp xếp: phân khúc lớn nhất thường cũng cạnh tranh gay gắt nhất, và biên lợi nhuận cao chưa chắc bù được chi phí tái định vị.',
            en: 'Each criterion is normalized to 0–100 (best segment = 100) then averaged by weight. “Rival share” is the fraction already buying the 3 incumbents. The matrix is only a ranking aid: the largest segment is often the fiercest, and high margin may not offset repositioning cost.',
            zh: '每项指标归一化至 0–100（最优细分 = 100）后按权重加权平均。“竞品份额”指已被 3 家现有竞品占据的比例。矩阵仅供排序参考：最大细分通常竞争最激烈，高毛利也未必能覆盖再定位成本。',
          })}
        </p>
      </section>

      <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-4">
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900 flex items-center gap-2">
          <Crosshair className="w-4 h-4 text-brand-600" />
          {tx({ vi: 'Bước 3 – Chọn thị trường mục tiêu', en: 'Step 3 – Choose target market', zh: '第 3 步 – 选择目标市场' })}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
          {(Object.keys(TARGET_MODES) as TargetMode[]).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => onTargeting({ targeting: m })}
              className={`text-left rounded-xl border p-3 text-xs space-y-1 ${plan.targeting === m ? 'border-brand-500 bg-brand-50' : 'border-slate-200 hover:border-brand-300'}`}
              aria-pressed={plan.targeting === m}
            >
              <div className="font-extrabold text-ink-900">{STP_TARGET_MODE_TEXT[m] ? tx(STP_TARGET_MODE_TEXT[m].title) : TARGET_MODES[m].titleVi}</div>
              <div className="text-[11px] text-ink-600 leading-snug">{STP_TARGET_MODE_TEXT[m] ? tx(STP_TARGET_MODE_TEXT[m].detail) : TARGET_MODES[m].detailVi}</div>
            </button>
          ))}
        </div>
        {plan.targeting !== 'mass' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <label className="block">
              <span className="text-xs font-semibold text-ink-600 block mb-1">{tx({ vi: 'Phân khúc chính', en: 'Primary segment', zh: '核心细分' })}</span>
              <select
                value={plan.primary}
                onChange={(e) => {
                  const v = Number(e.target.value);
                  onTargeting(v === plan.secondary ? { primary: v, secondary: plan.primary } : { primary: v });
                }}
                className={selectCls}
              >
                {ind.segments.map((s, i) => (
                  <option key={s.id} value={i}>
                    {stpSegTitle(ind.id, s.id, s.titleVi)}
                  </option>
                ))}
              </select>
            </label>
            {plan.targeting === 'dual' && (
              <label className="block">
                <span className="text-xs font-semibold text-ink-600 block mb-1">{tx({ vi: 'Phân khúc thứ hai', en: 'Secondary segment', zh: '次要细分' })}</span>
                <select value={plan.secondary} onChange={(e) => onTargeting({ secondary: Number(e.target.value) })} className={selectCls}>
                  {ind.segments.map((s, i) =>
                    i === plan.primary ? null : (
                      <option key={s.id} value={i}>
                        {stpSegTitle(ind.id, s.id, s.titleVi)}
                      </option>
                    ),
                  )}
                </select>
              </label>
            )}
          </div>
        )}
        <p className="text-[11px] text-ink-500">
          {tx({
            vi: 'Mục tiêu quyết định truyền thông của bạn tới ai hiệu quả nhất. Sản phẩm, giá, kênh vẫn do bạn đặt ở tab Định vị và tab 4P: chọn mục tiêu mà không đổi sản phẩm cho hợp thì chưa có gì thay đổi.',
            en: 'Targeting determines who your media reaches best. Product, price, and channels are still set in Positioning and 4P: picking a target without adapting your offer changes nothing.',
            zh: '目标决定你的传播对谁最有效。产品、价格与渠道仍在“定位”与“4P”页配置：只选目标不改产品将不会产生实质变化。',
          })}
        </p>
      </section>
    </div>
  );
};
