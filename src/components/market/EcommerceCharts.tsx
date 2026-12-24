import React from 'react';
import { TrendingDown, TrendingUp } from 'lucide-react';
import { useTranslation } from '../../i18n';
import {
  CATEGORY_LEADERS,
  ECOMMERCE_KPIS,
  GMV_BY_QUARTER,
  PRICE_SEGMENTS,
  TOP_CATEGORIES,
} from '../../services/market/ecommerce';
import { formatChange, formatNumber, formatQuarter } from '../../services/market/format';

export const EcommerceKpis: React.FC = () => {
  const { lang, tx } = useTranslation();
  const { gmv, units, shops, gapPoints } = ECOMMERCE_KPIS;
  const yoy = tx({ vi: 'so với cùng kỳ', en: 'year on year', zh: '同比' });
  const tiles = [
    {
      label: tx({ vi: 'Doanh số 4 sàn', en: 'GMV, four platforms', zh: '四大平台 GMV' }),
      value: formatNumber(gmv.value, lang),
      unit: tx({ vi: 'nghìn tỷ đồng', en: 'trillion VND', zh: '万亿越南盾' }),
      change: gmv.change,
    },
    {
      label: tx({ vi: 'Sản phẩm bán ra', en: 'Units sold', zh: '销售件数' }),
      value: formatNumber(lang === 'zh' ? units.value / 100 : units.value, lang, 2),
      unit: tx({ vi: 'triệu sản phẩm', en: 'million', zh: '亿件' }),
      change: units.change,
    },
    {
      label: tx({ vi: 'Shop có đơn hàng', en: 'Shops with orders', zh: '有订单的店铺' }),
      value: formatNumber(lang === 'zh' ? shops.value / 10 : shops.value, lang, 2),
      unit: tx({ vi: 'nghìn shop', en: 'thousand', zh: '万家' }),
      change: shops.change,
    },
  ];
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {tiles.map((tile) => {
        const Icon = tile.change < 0 ? TrendingDown : TrendingUp;
        return (
          <div key={tile.label} className="rounded-2xl border border-slate-200 bg-white p-4 space-y-1">
            <div className="text-xs font-semibold text-ink-600">{tile.label}</div>
            <div className="text-2xl font-black text-ink-900">
              {tile.value} <span className="text-xs font-semibold text-ink-600">{tile.unit}</span>
            </div>
            <div className={`flex items-center gap-1 text-xs font-semibold ${tile.change < 0 ? 'text-rose-700' : 'text-emerald-700'}`}>
              <Icon className="w-3.5 h-3.5" aria-hidden />
              {formatChange(tile.change, lang)} <span className="font-medium text-ink-500">{yoy}</span>
            </div>
          </div>
        );
      })}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 space-y-1">
        <div className="text-xs font-semibold text-ink-600">
          {tx({ vi: 'Khoảng cách Shopee và TikTok Shop', en: 'Shopee vs TikTok Shop gap', zh: 'Shopee 与 TikTok Shop 差距' })}
        </div>
        <div className="text-2xl font-black text-ink-900">
          {tx({ vi: `Hơn ${gapPoints.now}`, en: `Just over ${gapPoints.now}`, zh: `略高于 ${gapPoints.now}` })}{' '}
          <span className="text-xs font-semibold text-ink-600">
            {tx({ vi: 'điểm % thị phần', en: 'point of market share', zh: '个百分点' })}
          </span>
        </div>
        <div className="text-xs font-medium text-ink-500">
          {tx({
            vi: `Cùng kỳ năm trước gần ${gapPoints.before} điểm %`,
            en: `Nearly ${gapPoints.before} points a year earlier`,
            zh: `去年同期近 ${gapPoints.before} 个百分点`,
          })}
        </div>
      </div>
    </div>
  );
};

export const GmvByQuarterChart: React.FC = () => {
  const { lang, tx } = useTranslation();
  const max = Math.max(...GMV_BY_QUARTER.map((q) => q.gmv));
  return (
    <ol className="grid grid-cols-4 gap-3 sm:gap-6 max-w-2xl">
      {GMV_BY_QUARTER.map((q) => (
        <li key={`${q.year}-${q.quarter}`} className="flex flex-col items-center text-center">
          <div className="h-48 w-full flex flex-col items-center justify-end gap-1.5 border-b border-slate-300">
            <span className="text-sm font-bold text-ink-900">{formatNumber(q.gmv, lang, 1, 1)}</span>
            <div
              className={`w-full max-w-[3.5rem] rounded-t ${
                q.forecast ? 'border-2 border-b-0 border-dashed border-brand-600 bg-brand-50' : 'bg-brand-600'
              }`}
              style={{ height: `${(q.gmv / max) * 80}%` }}
            />
          </div>
          <span className="mt-2 text-xs font-semibold text-ink-700">{formatQuarter(q.quarter, q.year, lang)}</span>
          {q.forecast && <span className="text-xs text-ink-500">{tx({ vi: 'Dự báo', en: 'Forecast', zh: '预测' })}</span>}
        </li>
      ))}
    </ol>
  );
};

const Bar: React.FC<{ width: number; muted?: boolean }> = ({ width, muted }) => (
  <div className="h-3 flex-1">
    <div className={`h-full rounded-r ${muted ? 'bg-slate-400' : 'bg-brand-600'}`} style={{ width: `${width}%` }} />
  </div>
);

export const PriceSegmentChart: React.FC = () => {
  const { lang, tx } = useTranslation();
  const max = Math.max(...PRICE_SEGMENTS.flatMap((s) => [s.before, s.now]));
  const now = formatQuarter(3, 2026, lang);
  const before = formatQuarter(3, 2025, lang);
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-4 text-xs text-ink-700" aria-hidden>
        <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-sm bg-brand-600" />{now}</span>
        <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-sm bg-slate-400" />{before}</span>
      </div>
      {PRICE_SEGMENTS.map((segment) => (
        <div key={segment.id} className="space-y-1">
          <div className="text-sm font-semibold text-ink-900">{tx(segment.label)}</div>
          {[
            { period: now, value: segment.now, muted: false },
            { period: before, value: segment.before, muted: true },
          ].map((row) => (
            <div key={row.period} className="flex items-center gap-3">
              <span className="sr-only">{row.period}</span>
              <Bar width={(row.value / max) * 100} muted={row.muted} />
              <span className="w-12 text-right text-xs font-semibold text-ink-700 tabular-nums">{formatNumber(row.value, lang, 1, 1)}%</span>
            </div>
          ))}
        </div>
      ))}
      <p className="text-xs text-ink-500">
        {tx({
          vi: 'Nhóm giữa do Marketing2Student tính bằng phần còn lại của 100%.',
          en: 'The middle band is calculated by Marketing2Student as the remainder of 100%.',
          zh: '中间价位由 Marketing2Student 按 100% 的剩余部分计算。',
        })}
      </p>
    </div>
  );
};

export const TopCategoriesChart: React.FC = () => {
  const { lang, tx } = useTranslation();
  const max = TOP_CATEGORIES[0].gmv;
  return (
    <ul className="space-y-3">
      {TOP_CATEGORIES.map((c) => (
        <li key={c.id} className="space-y-1">
          <div className="text-sm font-semibold text-ink-900">{tx(c.label)}</div>
          <div className="flex items-center gap-3">
            <Bar width={(c.gmv / max) * 100} />
            <span className="w-12 text-right text-xs font-semibold text-ink-700 tabular-nums">{formatNumber(c.gmv, lang, 1, 1)}</span>
          </div>
        </li>
      ))}
    </ul>
  );
};

export const CategoryLeadersTable: React.FC = () => {
  const { lang, tx } = useTranslation();
  return (
    <table className="w-full text-sm">
      <thead>
        <tr className="text-left text-xs text-ink-500">
          <th scope="col" className="py-2 font-semibold">{tx({ vi: 'Ngành hàng', en: 'Category', zh: '品类' })}</th>
          <th scope="col" className="py-2 font-semibold">{tx({ vi: 'Sàn dẫn đầu', en: 'Leader', zh: '领先平台' })}</th>
          <th scope="col" className="py-2 font-semibold text-right">{tx({ vi: 'Tỷ trọng', en: 'Share', zh: '占比' })}</th>
        </tr>
      </thead>
      <tbody>
        {CATEGORY_LEADERS.map((row) => (
          <tr key={row.label.en} className="border-t border-slate-100">
            <td className="py-2.5 pr-3 font-semibold text-ink-900">{tx(row.label)}</td>
            <td className="py-2.5 pr-3 text-ink-700">{row.platform}</td>
            <td className="py-2.5 text-right font-semibold text-ink-900 tabular-nums">{formatNumber(row.share, lang, 1, 1)}%</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};
