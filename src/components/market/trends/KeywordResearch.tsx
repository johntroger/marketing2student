import React, { useEffect, useState } from 'react';
import { ExternalLink, LineChart } from 'lucide-react';
import { useTranslation } from '../../../i18n';
import type { LocalText } from '../../../services/market/ecommerce';
import { embedUrl, exploreUrl, MAX_TERMS, parseTerms, type GeoId, type RangeId } from '../../../services/market/trendView';
import { GEO_LABEL } from './TrendExplorer';

const RANGE_LABEL: Record<RangeId, LocalText> = {
  'now 7-d': { vi: '7 ngày qua', en: 'Past 7 days', zh: '过去 7 天' },
  'today 3-m': { vi: '3 tháng qua', en: 'Past 3 months', zh: '过去 3 个月' },
  'today 12-m': { vi: '12 tháng qua', en: 'Past 12 months', zh: '过去 12 个月' },
  'today 5-y': { vi: '5 năm qua', en: 'Past 5 years', zh: '过去 5 年' },
};
const EXAMPLES = ['kem chống nắng, serum', 'trà sữa, cà phê', 'tiếng anh, tiếng trung'];
const field = 'px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm';

export interface ResearchRequest {
  terms: string[];
  geo: GeoId;
  range: RangeId;
  /** Tăng mỗi lần bấm để cùng một từ khóa vẫn mở lại được. */
  id: number;
}

const Frame: React.FC<{ src: string; title: string; className?: string }> = ({ src, title, className = '' }) => (
  <iframe key={src} src={src} title={title} loading="lazy" referrerPolicy="strict-origin-when-cross-origin" className={`w-full h-[440px] rounded-xl border border-slate-200 bg-white ${className}`} />
);

/** Tra cứu và so sánh từ khóa bằng biểu đồ nhúng của Google Trends. Chỉ tải khi người dùng bấm. */
export const KeywordResearch: React.FC<{ request: ResearchRequest | null }> = ({ request }) => {
  const { lang, tx } = useTranslation();
  const [text, setText] = useState('');
  const [geo, setGeo] = useState<GeoId>('VN');
  const [range, setRange] = useState<RangeId>('today 12-m');
  const [active, setActive] = useState<Omit<ResearchRequest, 'id'> | null>(null);
  const [focus, setFocus] = useState(0);

  const run = (next: Omit<ResearchRequest, 'id'>) => {
    if (next.terms.length === 0) return;
    setText(next.terms.join(', '));
    setGeo(next.geo);
    setRange(next.range);
    setActive(next);
    setFocus(0);
  };
  useEffect(() => {
    if (request) run(request);
  }, [request]);

  const terms = parseTerms(text);
  const focused = active?.terms[focus] ?? active?.terms[0];

  return (
    <section id="tra-cuu" className="scroll-mt-32 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 space-y-4">
      <div className="space-y-1">
        <h2 className="text-base font-extrabold text-ink-900">{tx({ vi: 'Tra cứu và so sánh từ khóa', en: 'Research and compare keywords', zh: '关键词查询与对比' })}</h2>
        <p className="text-xs text-ink-600 leading-relaxed max-w-3xl">
          {tx({
            vi: `Nhập tối đa ${MAX_TERMS} từ khóa, cách nhau bằng dấu phẩy. Biểu đồ lấy trực tiếp từ Google Trends: 100 là lúc được tìm nhiều nhất, không phải số lượt tìm.`,
            en: `Enter up to ${MAX_TERMS} keywords separated by commas. Charts come straight from Google Trends: 100 marks peak interest, not a number of searches.`,
            zh: `最多输入 ${MAX_TERMS} 个关键词，用逗号分隔。图表直接来自 Google Trends：100 表示热度峰值，并非搜索次数。`,
          })}
        </p>
      </div>
      <form
        className="flex flex-wrap gap-3"
        onSubmit={(e) => {
          e.preventDefault();
          run({ terms, geo, range });
        }}
      >
        <input value={text} onChange={(e) => setText(e.target.value)} maxLength={300} aria-label={tx({ vi: 'Từ khóa cần tra cứu', en: 'Keywords to research', zh: '要查询的关键词' })} placeholder={tx({ vi: 'kem chống nắng, serum', en: 'sunscreen, serum', zh: '防晒霜, 精华' })} className={`${field} flex-1 min-w-[14rem]`} />
        <select value={geo} onChange={(e) => setGeo(e.target.value as GeoId)} aria-label={tx({ vi: 'Khu vực', en: 'Area', zh: '地区' })} className={field}>
          {(Object.keys(GEO_LABEL) as GeoId[]).map((g) => <option key={g} value={g}>{tx(GEO_LABEL[g])}</option>)}
        </select>
        <select value={range} onChange={(e) => setRange(e.target.value as RangeId)} aria-label={tx({ vi: 'Khoảng thời gian', en: 'Time range', zh: '时间范围' })} className={field}>
          {(Object.keys(RANGE_LABEL) as RangeId[]).map((r) => <option key={r} value={r}>{tx(RANGE_LABEL[r])}</option>)}
        </select>
        <button type="submit" disabled={terms.length === 0} className="inline-flex items-center gap-2 px-5 py-2 rounded-lg bg-brand-600 hover:bg-brand-700 disabled:opacity-50 text-white text-sm font-bold">
          <LineChart className="w-4 h-4" />
          {tx({ vi: 'Xem biểu đồ', en: 'Show charts', zh: '查看图表' })}
        </button>
      </form>
      {!active && (
        <div className="flex flex-wrap items-center gap-2 text-xs text-ink-600">
          {tx({ vi: 'Thử nhanh:', en: 'Try:', zh: '试试：' })}
          {EXAMPLES.map((x) => (
            <button key={x} type="button" lang="vi" onClick={() => run({ terms: parseTerms(x), geo, range })} className="px-3 py-1.5 rounded-lg border border-slate-200 font-semibold text-ink-700 hover:border-brand-500">{x}</button>
          ))}
        </div>
      )}
      {active && focused && (
        <div className="space-y-4">
          <Frame src={embedUrl('TIMESERIES', active.terms, active.geo, active.range, lang)} title={tx({ vi: 'Mức độ quan tâm theo thời gian', en: 'Interest over time', zh: '随时间变化的热度' })} />
          {active.terms.length > 1 && (
            <div role="group" aria-label={tx({ vi: 'Xem chi tiết từ khóa', en: 'Keyword details', zh: '关键词详情' })} className="flex flex-wrap items-center gap-2 text-xs text-ink-600">
              {tx({ vi: 'Xem chi tiết:', en: 'Details for:', zh: '查看详情：' })}
              {active.terms.map((t, i) => (
                <button key={t} type="button" lang="vi" aria-pressed={i === focus} onClick={() => setFocus(i)} className={`px-3 py-1.5 rounded-lg border font-semibold ${i === focus ? 'border-brand-600 bg-brand-50 text-brand-700' : 'border-slate-200 text-ink-700 hover:border-brand-500'}`}>{t}</button>
              ))}
            </div>
          )}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <Frame src={embedUrl('RELATED_QUERIES', [focused], active.geo, active.range, lang)} title={tx({ vi: `Cụm từ liên quan: ${focused}`, en: `Related queries: ${focused}`, zh: `相关查询：${focused}` })} className={active.geo === 'VN' ? '' : 'lg:col-span-2'} />
            {active.geo === 'VN' && <Frame src={embedUrl('GEO_MAP', [focused], active.geo, active.range, lang)} title={tx({ vi: `Mức quan tâm theo tỉnh thành: ${focused}`, en: `Interest by province: ${focused}`, zh: `各省市热度：${focused}` })} />}
          </div>
          <p className="text-xs text-ink-600 leading-relaxed">
            {tx({ vi: 'Biểu đồ trống nghĩa là từ khóa có quá ít lượt tìm, hoặc Google đang giới hạn lượt xem. Khi đó hãy ', en: 'An empty chart means too few searches, or that Google is limiting requests. In that case, ', zh: '图表为空表示搜索量过少，或 Google 暂时限制访问。此时可' })}
            <a href={exploreUrl(active.terms, active.geo, active.range)} target="_blank" rel="noopener noreferrer" className="font-bold text-brand-700 hover:underline inline-flex items-center gap-1">
              {tx({ vi: 'mở trên Google Trends', en: 'open it on Google Trends', zh: '在 Google Trends 中打开' })}
              <ExternalLink className="w-3 h-3" />
            </a>
            .
          </p>
        </div>
      )}
    </section>
  );
};
