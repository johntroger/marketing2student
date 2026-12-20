import React, { useMemo, useState } from 'react';
import { Compass, Lock, Quote } from 'lucide-react';
import type { IndustryModel } from '../../../services/stp4p/presets';
import {
  positioningPoints,
  profitGrid,
  targetSegments,
  unitCost,
  type Ctx,
  type Outcome,
  type Plan,
  type Pos,
} from '../../../services/stp4p/engine';
import { fmtM, fmtPct, fmtVnd } from '../budget/format';
import { useTranslation } from '../../../i18n';
import {
  stpAttrHigh,
  stpAttrLow,
  stpAttrPod,
  stpAttrTitle,
  stpCompTitle,
  stpIndProduct,
  stpIndUnit,
  stpSegNeed,
  stpSegTitle,
} from '../simText';

const SIZE = 420;
const PAD = 40;
const toX = (v: number) => PAD + (v / 10) * (SIZE - 2 * PAD);
const toY = (v: number) => SIZE - PAD - (v / 10) * (SIZE - 2 * PAD);
const fromPx = (px: number, py: number): Pos => [
  Math.min(10, Math.max(0, Math.round((((px - PAD) / (SIZE - 2 * PAD)) * 10) * 2) / 2)),
  Math.min(10, Math.max(0, Math.round((((SIZE - PAD - py) / (SIZE - 2 * PAD)) * 10) * 2) / 2)),
];

/** Deterministic survey error so the "quick survey" ideal points are wrong by up to ~1 point. */
function surveyNoise(id: string, k: number): number {
  let h = 2166136261;
  for (const ch of `${id}:${k}`) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  return (((h >>> 0) % 1000) / 1000 - 0.5) * 2;
}

const SEG_COLORS = ['#8b5cf6', '#0ea5e9', '#f97316', '#14b8a6'];

export const PositionPanel: React.FC<{
  ind: IndustryModel;
  plan: Plan;
  outcome: Outcome;
  ctx: Ctx;
  intelUnlocked: boolean;
  campaignActive: boolean;
  onPos: (pos: Pos) => void;
}> = ({ ind, plan, outcome, ctx, intelUnlocked, campaignActive, onPos }) => {
  const { tx } = useTranslation();
  const [heat, setHeat] = useState(false);
  const targets = targetSegments(plan);
  const maxPot = Math.max(...ind.segments.map((s) => s.potential));
  const grid = useMemo(() => (heat && intelUnlocked ? profitGrid(ctx) : null), [heat, intelUnlocked, ctx]);
  const gridMax = grid ? Math.max(1, ...grid.map((g) => Math.abs(g.profitM))) : 1;
  const bestCell = grid ? grid.reduce((a, b) => (b.profitM > a.profitM ? b : a)) : null;
  const pp = positioningPoints(ind, plan, outcome.competitors, outcome.ideals);
  const rivalName = stpCompTitle(ind.id, pp.rival.id, pp.rival.titleVi);
  const targetSeg = ind.segments[pp.target];
  const targetSegTitle = stpSegTitle(ind.id, targetSeg.id, targetSeg.titleVi);
  const targetSegNeed = stpSegNeed(ind.id, targetSeg.id, targetSeg.needVi);
  const pods = pp.points.filter((p) => p.kind === 'pod').map((p) => stpAttrPod(ind.id, p.k, ind.attrs[p.k].podVi));
  const productLabel = stpIndProduct(ind.id, ind.productVi);
  const statement = tx({
    vi: `Dành cho ${plan.targeting === 'mass' ? 'mọi người tiêu dùng' : `${targetSegTitle.toLowerCase()}, những người ${targetSegNeed}`}, ${ind.brandVi} là ${productLabel} ${pods.length ? pods.join(' và ') : `không khác biệt rõ so với ${rivalName}`}${
      pp.priceDiff <= -0.1
        ? `, với giá rẻ hơn ${rivalName} khoảng ${Math.round(-pp.priceDiff * 100)}%`
        : pp.priceDiff >= 0.1
          ? `, đáng giá hơn ${Math.round(pp.priceDiff * 100)}% so với ${rivalName}`
          : `, ngang giá ${rivalName}`
    }.`,
    en: `For ${plan.targeting === 'mass' ? 'all consumers' : `${targetSegTitle.toLowerCase()} who ${targetSegNeed}`}, ${ind.brandVi} is the ${productLabel} ${pods.length ? pods.join(' and ') : `with no clear differentiation versus ${rivalName}`}${
      pp.priceDiff <= -0.1
        ? `, priced ~${Math.round(-pp.priceDiff * 100)}% below ${rivalName}`
        : pp.priceDiff >= 0.1
          ? `, commanding ~${Math.round(pp.priceDiff * 100)}% more than ${rivalName}`
          : `, priced on par with ${rivalName}`
    }.`,
    zh: `面向${plan.targeting === 'mass' ? '所有消费者' : `${targetSegTitle}（${targetSegNeed}）`}，${ind.brandVi} 是一款${pods.length ? pods.join('且') : `与 ${rivalName} 无明显差异`}的${productLabel}${
      pp.priceDiff <= -0.1
        ? `，价格较 ${rivalName} 低约 ${Math.round(-pp.priceDiff * 100)}%`
        : pp.priceDiff >= 0.1
          ? `，溢价较 ${rivalName} 高约 ${Math.round(pp.priceDiff * 100)}%`
          : `，价格与 ${rivalName} 持平`
    }。`,
  });
  const unitLabel = stpIndUnit(ind.id, ind.unitVi);
  const noBuyLabel = tx({ vi: 'Không mua/hàng khác', en: 'No buy / others', zh: '不购买/其他' });

  const handleClick = (e: React.MouseEvent<SVGSVGElement>) => {
    const svg = e.currentTarget;
    const rect = svg.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * SIZE;
    const py = ((e.clientY - rect.top) / rect.height) * SIZE;
    onPos(fromPx(px, py));
  };

  const cell = (SIZE - 2 * PAD) / 20;

  return (
    <div className="space-y-5">
      <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900 flex items-center gap-2">
            <Compass className="w-4 h-4 text-brand-600" />
            {tx({
              vi: 'Bản đồ nhận thức: bấm lên bản đồ để đặt vị trí sản phẩm',
              en: 'Perceptual map: click to place your product',
              zh: '感知定位图：点击地图放置你的产品',
            })}
          </h3>
          <label className={`text-[11px] font-semibold inline-flex items-center gap-1.5 ${intelUnlocked ? 'text-ink-700 cursor-pointer' : 'text-ink-400'}`}>
            <input type="checkbox" disabled={!intelUnlocked} checked={heat && intelUnlocked} onChange={(e) => setHeat(e.target.checked)} className="accent-brand-600" />
            {tx({ vi: 'Bản đồ nhiệt lợi nhuận', en: 'Profit heatmap', zh: '利润热力图' })} {!intelUnlocked && <Lock className="w-3 h-3" />}
          </label>
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,440px)_1fr] gap-5 items-start">
          <div className="space-y-2">
            <svg
              viewBox={`0 0 ${SIZE} ${SIZE}`}
              className="w-full h-auto bg-slate-50 rounded-2xl border border-slate-200 cursor-crosshair select-none"
              onClick={handleClick}
              role="img"
              aria-label={tx({ vi: 'Bản đồ nhận thức hai thuộc tính', en: 'Two-attribute perceptual map', zh: '双属性感知定位图' })}
            >
              {grid &&
                grid.map((g) => {
                  const t = Math.min(1, Math.abs(g.profitM) / gridMax);
                  return (
                    <rect
                      key={`${g.x}-${g.y}`}
                      x={toX(g.x) - cell / 2}
                      y={toY(g.y) - cell / 2}
                      width={cell}
                      height={cell}
                      fill={g.profitM >= 0 ? `rgba(16,185,129,${0.08 + 0.5 * t})` : `rgba(244,63,94,${0.08 + 0.4 * t})`}
                    />
                  );
                })}
              {[0, 2, 4, 6, 8, 10].map((v) => (
                <g key={v}>
                  <line x1={toX(v)} x2={toX(v)} y1={toY(0)} y2={toY(10)} stroke="#e2e8f0" />
                  <line x1={toX(0)} x2={toX(10)} y1={toY(v)} y2={toY(v)} stroke="#e2e8f0" />
                  <text x={toX(v)} y={SIZE - PAD + 13} fontSize="9" fill="#94a3b8" textAnchor="middle">
                    {v}
                  </text>
                  <text x={PAD - 6} y={toY(v) + 3} fontSize="9" fill="#94a3b8" textAnchor="end">
                    {v}
                  </text>
                </g>
              ))}
              <text x={SIZE / 2} y={SIZE - 6} fontSize="10.5" fontWeight="bold" fill="#475569" textAnchor="middle">
                {stpAttrTitle(ind.id, 0, ind.attrs[0].titleVi)} →
              </text>
              <text x={12} y={SIZE / 2} fontSize="10.5" fontWeight="bold" fill="#475569" textAnchor="middle" transform={`rotate(-90 12 ${SIZE / 2})`}>
                {stpAttrTitle(ind.id, 1, ind.attrs[1].titleVi)} →
              </text>

              {ind.segments.map((s, i) => {
                const ideal = outcome.ideals[i];
                const est: Pos = intelUnlocked ? ideal : [ideal[0] + surveyNoise(s.id, 0), ideal[1] + surveyNoise(s.id, 1)];
                const r = 14 + 26 * Math.sqrt(s.potential / maxPot);
                const isT = targets.includes(i);
                const sTitle = stpSegTitle(ind.id, s.id, s.titleVi);
                return (
                  <g key={s.id}>
                    <circle
                      cx={toX(est[0])}
                      cy={toY(est[1])}
                      r={intelUnlocked ? r : r + 14}
                      fill={SEG_COLORS[i]}
                      fillOpacity={intelUnlocked ? 0.16 : 0.08}
                      stroke={SEG_COLORS[i]}
                      strokeWidth={isT ? 2.5 : 1.2}
                      strokeDasharray={intelUnlocked ? undefined : '4 3'}
                    />
                    <circle cx={toX(est[0])} cy={toY(est[1])} r="2.5" fill={SEG_COLORS[i]} />
                    <text x={toX(est[0])} y={toY(est[1]) + 13} fontSize="9" fill="#334155" textAnchor="middle" fontWeight={isT ? 'bold' : 'normal'}>
                      {sTitle.length > 22 ? `${sTitle.slice(0, 21)}…` : sTitle}
                    </text>
                  </g>
                );
              })}

              {outcome.competitors.map((c) => (
                <g key={c.id}>
                  <rect x={toX(c.pos[0]) - 5} y={toY(c.pos[1]) - 5} width="10" height="10" rx="2" fill={c.color} />
                  <text x={toX(c.pos[0])} y={toY(c.pos[1]) - 9} fontSize="9" fill="#334155" textAnchor="middle">
                    {stpCompTitle(ind.id, c.id, c.titleVi)} • {fmtVnd(c.priceVnd)}
                  </text>
                </g>
              ))}

              {bestCell && (
                <g>
                  <circle cx={toX(bestCell.x)} cy={toY(bestCell.y)} r="7" fill="none" stroke="#047857" strokeWidth="2" strokeDasharray="2 2" />
                </g>
              )}

              {campaignActive && (Math.abs(outcome.perceived[0] - plan.pos[0]) > 0.05 || Math.abs(outcome.perceived[1] - plan.pos[1]) > 0.05) && (
                <g>
                  <line x1={toX(outcome.perceived[0])} y1={toY(outcome.perceived[1])} x2={toX(plan.pos[0])} y2={toY(plan.pos[1])} stroke="#2563eb" strokeDasharray="3 3" />
                  <circle cx={toX(outcome.perceived[0])} cy={toY(outcome.perceived[1])} r="8" fill="#fff" stroke="#2563eb" strokeWidth="2.5" />
                  <text x={toX(outcome.perceived[0])} y={toY(outcome.perceived[1]) + 20} fontSize="9" fill="#1d4ed8" textAnchor="middle">
                    {tx({ vi: 'khách đang nghĩ', en: 'perceived', zh: '当前认知' })}
                  </text>
                </g>
              )}
              <circle cx={toX(plan.pos[0])} cy={toY(plan.pos[1])} r="9" fill="#2563eb" stroke="#fff" strokeWidth="2.5" />
              <text x={toX(plan.pos[0])} y={toY(plan.pos[1]) - 13} fontSize="10.5" fontWeight="bold" fill="#1d4ed8" textAnchor="middle">
                {ind.brandVi}
              </text>
            </svg>
            <p className="text-[10.5px] text-ink-500 leading-snug">
              {tx({
                vi: `Vòng tròn: điểm lý tưởng của từng phân khúc, to theo quy mô${intelUnlocked ? '' : ' (khảo sát nhanh n = 200, sai số tới ±1 điểm)'}. Ô vuông: đối thủ.${heat && intelUnlocked ? ' Nền xanh/đỏ: lợi nhuận quý nếu đặt sản phẩm ở ô đó (giữ nguyên giá, kênh, truyền thông); vòng đứt nét xanh là ô tốt nhất.' : ''}${campaignActive ? ' Vòng trắng: vị trí khách đang nhận thức, chỉ dịch dần về sản phẩm thật theo truyền thông.' : ''}`,
                en: `Circles: segment ideal points sized by volume${intelUnlocked ? '' : ' (quick survey n = 200, ±1 pt error)'}. Squares: competitors.${heat && intelUnlocked ? ' Green/red grid: quarterly profit at each coordinate (holding price, channels, and promo); dashed ring marks the peak.' : ''}${campaignActive ? ' Hollow ring: perceived position, drifting toward the actual product via media.' : ''}`,
                zh: `圆圈：各细分理想点，大小对应容量${intelUnlocked ? '' : '（快速调研 n = 200，误差 ±1 分）'}。方块：竞品。${heat && intelUnlocked ? '绿/红底色：固定价格与渠道下的季度利润；绿色虚线圆为最优坐标。' : ''}${campaignActive ? '空心圆：顾客当前认知位置，随传播逐步逼近真实产品。' : ''}`,
              })}
            </p>
          </div>

          <div className="space-y-4">
            {([0, 1] as const).map((k) => {
              const attrT = stpAttrTitle(ind.id, k, ind.attrs[k].titleVi);
              return (
                <div key={k} className="space-y-1">
                  <div className="flex justify-between text-xs font-semibold">
                    <span>{attrT}</span>
                    <span className="text-brand-600 tabular-nums">{plan.pos[k].toFixed(1)}/10</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={10}
                    step={0.5}
                    value={plan.pos[k]}
                    onChange={(e) => {
                      const pos: Pos = [...plan.pos] as Pos;
                      pos[k] = Number(e.target.value);
                      onPos(pos);
                    }}
                    className="w-full accent-brand-600"
                    aria-label={attrT}
                  />
                  <div className="flex justify-between text-[10.5px] text-ink-500">
                    <span>{stpAttrLow(ind.id, k, ind.attrs[k].lowVi)}</span>
                    <span>{stpAttrHigh(ind.id, k, ind.attrs[k].highVi)}</span>
                  </div>
                </div>
              );
            })}
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 text-[11px] space-y-1">
              <div className="flex justify-between">
                <span className="text-ink-600">{tx({ vi: `Giá vốn mỗi ${ind.unitVi}`, en: `Unit COGS (${unitLabel})`, zh: `单位成本（每${unitLabel}）` })}</span>
                <b className="tabular-nums">{fmtVnd(outcome.unitCostVnd)}</b>
              </div>
              <div className="flex justify-between">
                <span className="text-ink-600">{tx({ vi: 'So với sản phẩm cũ', en: 'Vs. legacy product', zh: '对比旧产品' })}</span>
                <b className="tabular-nums">{fmtVnd(unitCost(ind, plan.pos) - unitCost(ind, ind.legacy.pos))}</b>
              </div>
              <div className="flex justify-between">
                <span className="text-ink-600">{tx({ vi: 'Chi phí R&D, kiểm soát chất lượng/quý', en: 'R&D & QA cost / qtr', zh: '季度研发与质控费' })}</span>
                <b className="tabular-nums">{fmtM(outcome.rdM)}</b>
              </div>
              {campaignActive && (
                <div className="flex justify-between">
                  <span className="text-ink-600">{tx({ vi: 'Chi phí đổi công thức/thiết kế quý này', en: 'Reformulation / redesign cost', zh: '本季改配方/设计费' })}</span>
                  <b className={`tabular-nums ${outcome.reformM > 0 ? 'text-rose-600' : ''}`}>{fmtM(outcome.reformM)}</b>
                </div>
              )}
            </div>

            <div className="rounded-xl border border-brand-200 bg-brand-50/50 p-3 space-y-2">
              <div className="text-[11px] font-extrabold text-brand-900 flex items-center gap-1.5">
                <Quote className="w-3.5 h-3.5" /> {tx({ vi: 'Tuyên bố định vị (tự sinh từ quyết định của bạn)', en: 'Positioning statement (auto-generated)', zh: '定位陈述（由你的决策自动生成）' })}
              </div>
              <p className="text-xs text-ink-800 leading-relaxed">{statement}</p>
              <div className="flex flex-wrap gap-1.5">
                {pp.points.map((p) => (
                  <span
                    key={p.k}
                    className={`px-2 py-0.5 rounded-md text-[10.5px] font-bold ${
                      p.kind === 'pod' ? 'bg-emerald-100 text-emerald-800' : p.kind === 'pop' ? 'bg-slate-100 text-ink-700' : 'bg-rose-100 text-rose-700'
                    }`}
                    title={tx({
                      vi: `Bạn lệch ${p.youGap.toFixed(1)} điểm so với điểm lý tưởng, ${rivalName} lệch ${p.rivalGap.toFixed(1)} điểm`,
                      en: `You are ${p.youGap.toFixed(1)} pt from ideal vs. ${rivalName} at ${p.rivalGap.toFixed(1)} pt`,
                      zh: `你距理想点 ${p.youGap.toFixed(1)} 分，${rivalName} 距理想点 ${p.rivalGap.toFixed(1)} 分`,
                    })}
                  >
                    {stpAttrTitle(ind.id, p.k, ind.attrs[p.k].titleVi)}:{' '}
                    {p.kind === 'pod'
                      ? tx({ vi: 'điểm khác biệt (POD)', en: 'point of difference (POD)', zh: '差异点 (POD)' })
                      : p.kind === 'pop'
                        ? tx({ vi: 'điểm tương đồng (POP)', en: 'point of parity (POP)', zh: '共同点 (POP)' })
                        : tx({ vi: 'thua đối thủ', en: 'behind rival', zh: '落后竞品' })}
                  </span>
                ))}
              </div>
              <p className="text-[10.5px] text-ink-500">
                {tx({
                  vi: `So với đối thủ gần nhu cầu của ${targetSegTitle.toLowerCase()} nhất: ${rivalName}.`,
                  en: `Benchmarked against closest rival for ${targetSegTitle}: ${rivalName}.`,
                  zh: `对标最贴近「${targetSegTitle}」需求的竞品：${rivalName}。`,
                })}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-3">
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900">
          {tx({ vi: 'Thị phần lựa chọn trong từng phân khúc (kể cả không mua)', en: 'Choice share by segment (including no-buy)', zh: '各细分选择份额（含不购买）' })}
        </h3>
        <div className="space-y-3">
          {outcome.rows.map((r) => {
            const s = ind.segments[r.idx];
            const items = [
              ...r.brands.map((b) => ({
                ...b,
                label: b.isYou ? b.titleVi : stpCompTitle(ind.id, b.id, b.titleVi),
              })),
              { id: 'none', titleVi: noBuyLabel, label: noBuyLabel, color: '#e2e8f0', share: r.outside, isYou: false },
            ];
            return (
              <div key={s.id} className="space-y-1">
                <div className="flex justify-between text-[11px] gap-2 flex-wrap">
                  <span className="font-bold text-ink-800">
                    {stpSegTitle(ind.id, s.id, s.titleVi)}{' '}
                    {targets.includes(r.idx) && <span className="text-brand-600">• {tx({ vi: 'mục tiêu', en: 'target', zh: '目标' })}</span>}
                  </span>
                  <span className="text-ink-600">
                    {tx({ vi: 'Bạn: ', en: 'You: ', zh: '你：' })}
                    <b className="text-brand-700 tabular-nums">{fmtPct(r.share * 100, 1)}</b> • {tx({ vi: 'khoảng cách', en: 'dist', zh: '距离' })} {r.distance.toFixed(1)} •{' '}
                    {tx({ vi: 'nhận biết', en: 'aware', zh: '认知' })} {fmtPct(r.awareness * 100)} • {tx({ vi: 'độ phủ', en: 'avail', zh: '铺货' })} {fmtPct(r.availability * 100)}
                  </span>
                </div>
                <div className="flex h-4 w-full overflow-hidden rounded-md border border-slate-200">
                  {items.map((b) => (
                    <div key={b.id} title={`${b.label}: ${fmtPct(b.share * 100, 1)}`} style={{ width: `${b.share * 100}%`, background: b.color }} className="h-full" />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
        <div className="flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-ink-600">
          {[
            ...outcome.rows[0].brands.map((b) => ({
              id: b.id,
              label: b.isYou ? b.titleVi : stpCompTitle(ind.id, b.id, b.titleVi),
              color: b.color,
            })),
            { id: 'none', label: noBuyLabel, color: '#e2e8f0' },
          ].map((b) => (
            <span key={b.id} className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-sm" style={{ background: b.color }} />
              {b.label}
            </span>
          ))}
        </div>
        <p className="text-[11px] text-ink-500 leading-relaxed">
          {tx({
            vi: 'Khách chọn theo độ hữu dụng U = −0,55 × khoảng cách có trọng số tới điểm lý tưởng − β × ln(giá / giá quen trả). Một thương hiệu chỉ được cân nhắc khi khách biết đến nó (nhận biết) và tìm thấy nó ở nơi họ hay mua (độ phủ).',
            en: 'Buyers choose via utility U = −0.55 × weighted distance to ideal − β × ln(price / reference price). A brand is considered only if shoppers know it (awareness) and find it where they shop (availability).',
            zh: '顾客按效用 U = −0.55 × 距理想点加权距离 − β × ln(价格/参考价) 做选择。品牌唯有同时具备知名度与渠道可得性才会被纳入考虑集合。',
          })}
        </p>
      </section>
    </div>
  );
};
