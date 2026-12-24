import React from 'react';
import { useTranslation } from '../../i18n';
import { Bar } from './MarketShell';
import { CONSUMER_KPIS, CONSUMER_META, RETAIL_BY_MONTH, RETAIL_GROUPS, RETAIL_YTD } from '../../services/market/consumer';
import { formatChange, formatMillions, formatMonth, formatNumber } from '../../services/market/format';

const headClass = 'py-2 text-xs font-semibold text-ink-500';

export const ConsumerKpis: React.FC = () => {
  const { lang, tx } = useTranslation();
  const latest = RETAIL_BY_MONTH[RETAIL_BY_MONTH.length - 1];
  const { cpi, visitors } = CONSUMER_KPIS;
  const yoy = tx({ vi: 'so với cùng kỳ', en: 'year on year', zh: '同比' });
  const months = CONSUMER_META.period.month;
  const tiles = [
    {
      label: tx({ vi: 'Bán lẻ và dịch vụ tiêu dùng', en: 'Retail and consumer services', zh: '零售与消费服务' }),
      value: formatNumber(latest.value, lang, 1, 1),
      unit: tx({ vi: 'nghìn tỷ đồng', en: 'trillion VND', zh: '万亿越南盾' }),
      note: `${formatChange(latest.yoy, lang)} ${yoy}`,
    },
    {
      label: tx({ vi: `Tăng thực ${months} tháng`, en: `Real growth, first ${months} months`, zh: `前 ${months} 个月实际增长` }),
      value: formatChange(RETAIL_YTD.realChange, lang),
      unit: '',
      note: tx({
        vi: `đã loại trừ tăng giá, cùng kỳ ${formatChange(RETAIL_YTD.realChangeBefore, lang)}`,
        en: `excluding price rises, ${formatChange(RETAIL_YTD.realChangeBefore, lang)} a year earlier`,
        zh: `已剔除价格因素，去年同期 ${formatChange(RETAIL_YTD.realChangeBefore, lang)}`,
      }),
    },
    {
      label: tx({ vi: 'Giá tiêu dùng (CPI)', en: 'Consumer prices (CPI)', zh: '消费者价格指数（CPI）' }),
      value: formatChange(cpi.yoy, lang, 2),
      unit: yoy,
      note: tx({
        vi: `${formatChange(cpi.mom, lang, 2)} so với tháng trước`,
        en: `${formatChange(cpi.mom, lang, 2)} on the previous month`,
        zh: `环比 ${formatChange(cpi.mom, lang, 2)}`,
      }),
    },
    {
      label: tx({ vi: 'Khách quốc tế', en: 'International visitors', zh: '国际游客' }),
      value: formatMillions(visitors.value, lang, 2),
      unit: tx({ vi: 'lượt', en: '', zh: '人次' }),
      note: `${formatChange(visitors.yoy, lang)} ${yoy}`,
    },
  ];
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {tiles.map((tile) => (
        <div key={tile.label} className="rounded-2xl border border-slate-200 bg-white p-4 space-y-1">
          <div className="text-xs font-semibold text-ink-600">{tile.label}</div>
          <div className="text-2xl font-black text-ink-900">
            {tile.value} {tile.unit && <span className="text-xs font-semibold text-ink-600">{tile.unit}</span>}
          </div>
          <div className="text-xs font-medium text-ink-500">{tile.note}</div>
        </div>
      ))}
    </div>
  );
};

export const RetailByMonthChart: React.FC = () => {
  const { lang, tx } = useTranslation();
  const max = Math.max(...RETAIL_BY_MONTH.map((m) => m.value));
  return (
    <table className="w-full text-sm">
      <thead>
        <tr>
          <th scope="col" className={`${headClass} text-left`}>{tx({ vi: 'Tháng', en: 'Month', zh: '月份' })}</th>
          <th scope="col" className={`${headClass} text-right pr-3`}>{tx({ vi: 'Tổng mức', en: 'Total', zh: '总额' })}</th>
          <th scope="col" className="w-1/3 hidden sm:table-cell"><span className="sr-only">{tx({ vi: 'Biểu đồ', en: 'Chart', zh: '图表' })}</span></th>
          <th scope="col" className={`${headClass} text-right pl-3`}>{tx({ vi: 'So tháng trước', en: 'vs last month', zh: '环比' })}</th>
          <th scope="col" className={`${headClass} text-right pl-3`}>{tx({ vi: 'So cùng kỳ', en: 'vs last year', zh: '同比' })}</th>
        </tr>
      </thead>
      <tbody>
        {RETAIL_BY_MONTH.map((m) => (
          <tr key={`${m.year}-${m.month}`} className="border-t border-slate-100">
            <td className="py-2.5 font-semibold text-ink-900 whitespace-nowrap">{`${String(m.month).padStart(2, '0')}/${m.year}`}</td>
            <td className="py-2.5 pr-3 text-right font-semibold text-ink-900 tabular-nums">{formatNumber(m.value, lang, 1, 1)}</td>
            <td className="hidden sm:table-cell" aria-hidden><Bar width={(m.value / max) * 100} /></td>
            <td className="py-2.5 pl-3 text-right text-ink-700 tabular-nums">{formatChange(m.mom, lang)}</td>
            <td className="py-2.5 pl-3 text-right font-semibold text-emerald-700 tabular-nums">{formatChange(m.yoy, lang)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export const RetailGroupsTable: React.FC = () => {
  const { lang, tx } = useTranslation();
  const total = RETAIL_GROUPS.reduce((sum, g) => sum + g.value, 0);
  return (
    <table className="w-full text-sm">
      <thead>
        <tr>
          <th scope="col" className={`${headClass} text-left`}>{tx({ vi: 'Nhóm', en: 'Group', zh: '类别' })}</th>
          <th scope="col" className={`${headClass} text-right pl-3`}>{tx({ vi: 'Giá trị', en: 'Value', zh: '金额' })}</th>
          <th scope="col" className={`${headClass} text-right pl-3`}>{tx({ vi: 'Tỷ trọng', en: 'Share', zh: '占比' })}</th>
          <th scope="col" className={`${headClass} text-right pl-3`}>{tx({ vi: 'So cùng kỳ', en: 'vs last year', zh: '同比' })}</th>
        </tr>
      </thead>
      <tbody>
        {RETAIL_GROUPS.map((g) => (
          <tr key={g.id} className="border-t border-slate-100">
            <td className="py-2.5 font-semibold text-ink-900">{tx(g.label)}</td>
            <td className="py-2.5 pl-3 text-right text-ink-900 tabular-nums">{formatNumber(g.value, lang, 1, 1)}</td>
            <td className="py-2.5 pl-3 text-right text-ink-700 tabular-nums">{formatNumber((g.value / total) * 100, lang, 1, 1)}%</td>
            <td className="py-2.5 pl-3 text-right font-semibold text-emerald-700 tabular-nums">{formatChange(g.change, lang)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export function consumerPeriod(lang: Parameters<typeof formatMonth>[2]) {
  return formatMonth(CONSUMER_META.period.month, CONSUMER_META.period.year, lang);
}
