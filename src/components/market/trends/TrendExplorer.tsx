import React, { useMemo, useState } from 'react';
import { ChevronDown, Download, ExternalLink, LineChart, Search } from 'lucide-react';
import { useTranslation } from '../../../i18n';
import type { LocalText } from '../../../services/market/ecommerce';
import { formatClock, formatDay, formatNumber } from '../../../services/market/format';
import type { PlaceTrends, SearchTrends } from '../../../services/market/searchTrends';
import { TOPICS, topicOf, type Safety, type TopicId } from '../../../services/market/trendTopics';
import { buildRows, defaultPeriod, filterRows, toCsv, type GeoId, type Period, type SortId, type TrendRow } from '../../../services/market/trendView';
import { WeekChange, weekLabel } from '../SearchTrendTables';

export const GEO_LABEL: Record<GeoId, LocalText> = {
  VN: { vi: 'Cả nước', en: 'Vietnam', zh: '越南全国' },
  'VN-HN': { vi: 'Hà Nội', en: 'Hanoi', zh: '河内' },
  'VN-SG': { vi: 'TP.HCM', en: 'Ho Chi Minh City', zh: '胡志明市' },
  'VN-DN': { vi: 'Đà Nẵng', en: 'Da Nang', zh: '岘港' },
};
const SAFETY: Record<Safety, { label: LocalText; cls: string }> = {
  ok: { label: { vi: 'Có thể dùng', en: 'Usable', zh: '可用' }, cls: 'bg-emerald-50 text-emerald-800' },
  care: { label: { vi: 'Cân nhắc', en: 'Use with care', zh: '谨慎使用' }, cls: 'bg-amber-50 text-amber-900' },
  avoid: { label: { vi: 'Nên tránh', en: 'Avoid', zh: '建议避开' }, cls: 'bg-rose-50 text-rose-800' },
};
const FIRST = 15;

const pill = (active: boolean) =>
  `px-3 py-2 rounded-lg border text-xs whitespace-nowrap transition-colors ${active ? 'border-brand-600 bg-brand-600 text-white font-bold' : 'border-slate-200 bg-white text-ink-700 font-semibold hover:border-brand-400'}`;

const Badge: React.FC<{ safety: Safety }> = ({ safety }) => {
  const { tx } = useTranslation();
  return <span className={`px-2 py-0.5 rounded-md text-[11px] font-bold whitespace-nowrap ${SAFETY[safety].cls}`}>{tx(SAFETY[safety].label)}</span>;
};

const Detail: React.FC<{ row: TrendRow; places: GeoId[]; onResearch: (keyword: string) => void }> = ({ row, places, onResearch }) => {
  const { lang, tx } = useTranslation();
  const topic = topicOf(row.topic);
  const max = Math.max(1, ...row.history.map((h) => h.traffic));
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 rounded-xl bg-slate-50 p-4">
      <div className="space-y-3 min-w-0">
        <div className="space-y-1">
          <h4 className="text-xs font-bold text-ink-900">{tx({ vi: 'Gợi ý cách dùng', en: 'How to use it', zh: '使用建议' })}</h4>
          <p className="text-xs text-ink-700 leading-relaxed">{tx(row.safety === 'avoid' ? TOPICS[row.topic === 'lottery' ? 1 : 0].angle : topic.angle)}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={() => onResearch(row.keyword)} className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold">
            <LineChart className="w-3.5 h-3.5" />
            {tx({ vi: 'Xem xu hướng dài hạn', en: 'See long-term trend', zh: '查看长期趋势' })}
          </button>
          <a href={`https://www.google.com/search?gl=vn&hl=vi&q=${encodeURIComponent(row.keyword)}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-300 bg-white text-xs font-bold text-ink-700 hover:border-brand-500">
            <ExternalLink className="w-3.5 h-3.5" />
            {tx({ vi: 'Xem kết quả Google', en: 'See Google results', zh: '查看 Google 结果' })}
          </a>
        </div>
        {places.length > 1 && (
          <p className="text-xs text-ink-600">
            {tx({ vi: 'Đang tăng tại:', en: 'Also rising in:', zh: '上升地区：' })} <span className="font-semibold text-ink-900">{places.map((p) => tx(GEO_LABEL[p])).join(', ')}</span>
          </p>
        )}
        {row.history.length > 1 && (
          <div className="space-y-1.5">
            <h4 className="text-xs font-bold text-ink-900">{tx({ vi: 'Những ngày đã xuất hiện', en: 'Days it appeared', zh: '出现日期' })}</h4>
            {row.history.map((h) => (
              <div key={h.date} className="flex items-center gap-2 text-[11px] text-ink-600 tabular-nums">
                <span className="w-10">{formatDay(h.date, lang, false)}</span>
                <span className="flex-1 h-2.5"><span className="block h-full rounded-r bg-brand-600" style={{ width: `${Math.max(2, (h.traffic / max) * 100)}%` }} /></span>
                <span className="w-16 text-right">{h.traffic ? `${formatNumber(h.traffic, lang)}+` : '–'}</span>
              </div>
            ))}
          </div>
        )}
      </div>
      <div className="space-y-2 min-w-0">
        <h4 className="text-xs font-bold text-ink-900">{tx({ vi: 'Tin liên quan', en: 'Related news', zh: '相关新闻' })}</h4>
        {row.news.length === 0 && <p className="text-xs text-ink-600">{tx({ vi: 'Google không kèm tin cho từ khóa này.', en: 'Google lists no news for this keyword.', zh: 'Google 未提供相关新闻。' })}</p>}
        <ul className="space-y-2">
          {row.news.map((n) => (
            <li key={n.url}>
              <a href={n.url} target="_blank" rel="noopener noreferrer nofollow" lang="vi" className="text-xs text-ink-800 hover:text-brand-600 hover:underline break-words">
                {n.title}
                {n.source && <span className="text-ink-500"> ({n.source})</span>}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export const TrendExplorer: React.FC<{ data: SearchTrends; onResearch: (keyword: string, geo: GeoId) => void }> = ({ data, onResearch }) => {
  const { lang, tx } = useTranslation();
  const [geo, setGeo] = useState<GeoId>('VN');
  const [picked, setPicked] = useState<Period | null>(null);
  const [topic, setTopic] = useState<TopicId | null>(null);
  const [usableOnly, setUsableOnly] = useState(false);
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState<SortId>('traffic');
  const [open, setOpen] = useState<string | null>(null);
  const [all, setAll] = useState(false);

  const places = useMemo(() => {
    const out: [GeoId, PlaceTrends][] = [['VN', data]];
    (['VN-HN', 'VN-SG', 'VN-DN'] as const).forEach((id) => {
      const place = data.regions?.[id];
      if (place?.days.length) out.push([id, place]);
    });
    return out;
  }, [data]);
  const place = places.find(([id]) => id === geo)?.[1] ?? data;
  const period: Period = useMemo(() => {
    const valid = picked && (picked.kind === 'day' ? place.days.some((d) => d.date === picked.date) : place.weeks.some((w) => w.start === picked.start));
    if (valid) return picked;
    return picked?.kind === 'week' ? { kind: 'week', start: place.weeks[0].start } : defaultPeriod(place);
  }, [picked, place]);
  const week = period.kind === 'week' ? place.weeks.find((w) => w.start === period.start) : undefined;
  const rows = useMemo(() => buildRows(place, period), [place, period]);
  const base = useMemo(() => filterRows(rows, { topic: null, usableOnly, query, sort }), [rows, usableOnly, query, sort]);
  const shown = topic ? base.filter((r) => r.topic === topic) : base;
  const visible = all ? shown : shown.slice(0, FIRST);
  const counts = TOPICS.map((t) => ({ topic: t, count: base.filter((r) => r.topic === t.id).length })).filter((c) => c.count > 0 || c.topic.id === topic).sort((a, b) => b.count - a.count);
  const maxCount = Math.max(1, ...counts.map((c) => c.count));
  const top = rows.reduce<TrendRow | null>((a, b) => (!a || b.traffic > a.traffic ? b : a), null);
  const usable = rows.filter((r) => r.safety === 'ok').length;

  /** Nơi khác cũng có từ khóa này trong những ngày gần đây. */
  const placesOf = useMemo(() => {
    const map = new Map<string, GeoId[]>();
    for (const [id, p] of places) for (const k of new Set(p.days.flatMap((d) => d.items.map((i) => i.keyword.toLocaleLowerCase('vi'))))) map.set(k, [...(map.get(k) ?? []), id]);
    return map;
  }, [places]);

  const change = (fn: () => void) => {
    fn();
    setOpen(null);
    setAll(false);
  };

  const download = () => {
    const head = [
      tx({ vi: 'Từ khóa', en: 'Keyword', zh: '关键词' }),
      tx({ vi: 'Lượt tìm (từ)', en: 'Searches (at least)', zh: '搜索量（至少）' }),
      tx({ vi: 'Chủ đề', en: 'Topic', zh: '主题' }),
      tx({ vi: 'Mức an toàn', en: 'Brand safety', zh: '品牌安全' }),
      tx({ vi: 'Tin liên quan', en: 'Related news', zh: '相关新闻' }),
      'URL',
    ];
    const csv = toCsv([head, ...shown.map((r) => [r.keyword, r.traffic, tx(topicOf(r.topic).label), tx(SAFETY[r.safety].label), r.news[0]?.title ?? '', r.news[0]?.url ?? ''])]);
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = `google-trends-${geo}-${period.kind === 'day' ? period.date : `tuan-${period.start}`}.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 space-y-5">
      <div className="space-y-1">
        <h2 className="text-base font-extrabold text-ink-900">{tx({ vi: 'Từ khóa đang tăng', en: 'Rising searches', zh: '上升关键词' })}</h2>
        <p className="text-xs text-ink-600 leading-relaxed max-w-3xl">
          {tx({
            vi: 'Lượt tìm là mức tối thiểu do Google công bố: 500+ nghĩa là từ 500 lượt trở lên. Chủ đề và mức an toàn do hệ thống tự gắn theo từ khóa và tiêu đề tin, hãy đọc tin trước khi dùng.',
            en: 'Searches are minimums reported by Google: 500+ means at least 500. Topic and brand safety are tagged automatically from the keyword and headlines, so read the news before using a trend.',
            zh: '搜索量为 Google 公布的下限：500+ 表示至少 500 次。主题与品牌安全由系统根据关键词和新闻标题自动标注，使用前请阅读相关新闻。',
          })}
        </p>
      </div>

      <div className="space-y-3">
        {places.length > 1 && (
          <div role="group" aria-label={tx({ vi: 'Khu vực', en: 'Area', zh: '地区' })} className="flex gap-2 overflow-x-auto pb-1">
            {places.map(([id]) => (
              <button key={id} type="button" aria-pressed={id === geo} onClick={() => change(() => setGeo(id))} className={pill(id === geo)}>{tx(GEO_LABEL[id])}</button>
            ))}
          </div>
        )}
        <div role="group" aria-label={tx({ vi: 'Thời gian', en: 'Period', zh: '时间' })} className="flex gap-2 overflow-x-auto pb-1">
          {place.days.map((d) => {
            const on = period.kind === 'day' && period.date === d.date;
            return <button key={d.date} type="button" aria-pressed={on} onClick={() => change(() => setPicked({ kind: 'day', date: d.date }))} className={pill(on)}>{formatDay(d.date, lang, false)}</button>;
          })}
          <span className="w-px shrink-0 bg-slate-200" aria-hidden />
          {place.weeks.map((w) => {
            const on = period.kind === 'week' && period.start === w.start;
            return <button key={w.start} type="button" aria-pressed={on} onClick={() => change(() => setPicked({ kind: 'week', start: w.start }))} className={pill(on)}>{tx({ vi: 'Tuần', en: 'Week', zh: '周' })} {weekLabel(w, lang)}</button>;
          })}
        </div>
      </div>

      <dl className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {[
          { k: tx({ vi: 'Từ khóa nổi nhất', en: 'Top keyword', zh: '最热关键词' }), v: top ? <span lang="vi">{top.keyword}</span> : '–', n: top?.traffic ? tx({ vi: `${formatNumber(top.traffic, 'vi')}+ lượt tìm`, en: `${formatNumber(top.traffic, 'en')}+ searches`, zh: `${formatNumber(top.traffic, 'zh')}+ 次搜索` }) : '' },
          { k: tx({ vi: 'Số từ khóa trong danh sách', en: 'Keywords listed', zh: '关键词数量' }), v: String(rows.length), n: week && week.daysCovered < 7 ? tx({ vi: `Tuần này có ${week.daysCovered}/7 ngày dữ liệu`, en: `${week.daysCovered} of 7 days of data`, zh: `已有 ${week.daysCovered}/7 天数据` }) : '' },
          { k: tx({ vi: 'Có thể dùng cho nội dung thương hiệu', en: 'Usable for brand content', zh: '可用于品牌内容' }), v: `${usable}/${rows.length}`, n: tx({ vi: 'Theo phân loại tự động', en: 'By automatic tagging', zh: '根据自动标注' }) },
        ].map((x) => (
          <div key={x.k} className="rounded-xl bg-slate-50 px-4 py-3">
            <dt className="text-xs text-ink-600">{x.k}</dt>
            <dd className="text-lg font-extrabold text-ink-900 break-words">{x.v}</dd>
            {x.n && <dd className="text-[11px] text-ink-500">{x.n}</dd>}
          </div>
        ))}
      </dl>

      <div className="flex flex-wrap items-center gap-3">
        <label className="relative flex-1 min-w-[12rem]">
          <Search className="w-4 h-4 text-ink-500 absolute left-3 top-1/2 -translate-y-1/2" aria-hidden />
          <input type="search" value={query} onChange={(e) => change(() => setQuery(e.target.value))} aria-label={tx({ vi: 'Tìm trong danh sách', en: 'Search the list', zh: '在列表中搜索' })} placeholder={tx({ vi: 'Tìm từ khóa hoặc tiêu đề tin', en: 'Search keywords or headlines', zh: '搜索关键词或新闻标题' })} className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-300 text-sm" />
        </label>
        <select value={sort} onChange={(e) => change(() => setSort(e.target.value as SortId))} aria-label={tx({ vi: 'Sắp xếp', en: 'Sort', zh: '排序' })} className="px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm">
          <option value="traffic">{tx({ vi: 'Nhiều lượt tìm', en: 'Most searched', zh: '搜索量最高' })}</option>
          {period.kind === 'day' && <option value="latest">{tx({ vi: 'Mới tăng gần đây', en: 'Most recent', zh: '最新上升' })}</option>}
          <option value="repeat">{tx({ vi: 'Lặp lại nhiều ngày', en: 'Repeated on most days', zh: '重复天数最多' })}</option>
        </select>
        <label className="inline-flex items-center gap-2 text-xs font-semibold text-ink-700 cursor-pointer">
          <input type="checkbox" checked={usableOnly} onChange={(e) => change(() => setUsableOnly(e.target.checked))} />
          {tx({ vi: 'Chỉ hiện từ khóa có thể dùng', en: 'Usable keywords only', zh: '仅显示可用关键词' })}
        </label>
        <button type="button" onClick={download} disabled={shown.length === 0} className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-300 text-xs font-bold text-ink-700 hover:border-brand-500 disabled:opacity-50">
          <Download className="w-3.5 h-3.5" />
          {tx({ vi: 'Tải CSV', en: 'Download CSV', zh: '下载 CSV' })}
        </button>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-[260px_minmax(0,1fr)] gap-5 items-start">
        <div role="group" aria-label={tx({ vi: 'Lọc theo chủ đề', en: 'Filter by topic', zh: '按主题筛选' })} className="flex xl:flex-col gap-2 xl:gap-1 overflow-x-auto pb-1">
          <button type="button" aria-pressed={!topic} onClick={() => change(() => setTopic(null))} className={`shrink-0 text-left px-3 py-2 rounded-lg text-xs border xl:border-transparent ${!topic ? 'bg-brand-50 text-brand-700 font-bold border-brand-200' : 'border-slate-200 text-ink-700 font-semibold hover:bg-slate-50'}`}>
            {tx({ vi: 'Mọi chủ đề', en: 'All topics', zh: '全部主题' })} ({base.length})
          </button>
          {counts.map(({ topic: t, count }) => (
            <button key={t.id} type="button" aria-pressed={topic === t.id} onClick={() => change(() => setTopic(topic === t.id ? null : t.id))} className={`shrink-0 text-left px-3 py-2 rounded-lg text-xs border xl:border-transparent ${topic === t.id ? 'bg-brand-50 text-brand-700 font-bold border-brand-200' : 'border-slate-200 text-ink-700 font-semibold hover:bg-slate-50'}`}>
              <span className="flex justify-between gap-3 whitespace-nowrap xl:whitespace-normal">
                {tx(t.label)} <span className="tabular-nums">{count}</span>
              </span>
              <span className="hidden xl:block h-1.5 mt-1.5"><span className="block h-full rounded-r bg-brand-600" style={{ width: `${(count / maxCount) * 100}%` }} /></span>
            </button>
          ))}
        </div>

        <div className="min-w-0">
          {shown.length === 0 ? (
            <p className="py-10 text-center text-sm text-ink-600">{tx({ vi: 'Không có từ khóa nào khớp bộ lọc.', en: 'No keywords match these filters.', zh: '没有符合筛选条件的关键词。' })}</p>
          ) : (
            <ol className="divide-y divide-slate-100 border-t border-slate-100">
              {visible.map((r, i) => {
                const on = open === r.keyword;
                return (
                  <li key={r.keyword} className="py-1">
                    <button type="button" aria-expanded={on} onClick={() => setOpen(on ? null : r.keyword)} className="w-full text-left flex items-start gap-3 py-2 px-1 rounded-lg hover:bg-slate-50">
                      <span className="w-6 pt-0.5 text-xs text-ink-500 tabular-nums">{i + 1}</span>
                      <span className="flex-1 min-w-0 space-y-1">
                        <span lang="vi" className="block text-sm font-bold text-ink-900 break-words">{r.keyword}</span>
                        <span className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] text-ink-600">
                          <Badge safety={r.safety} />
                          {tx(topicOf(r.topic).label)}
                          {r.history.length > 1 && <span>· {tx({ vi: `${r.history.length} ngày`, en: `${r.history.length} days`, zh: `${r.history.length} 天` })}</span>}
                        </span>
                      </span>
                      <span className="text-right shrink-0">
                        <span className="block text-sm font-bold text-ink-900 tabular-nums">{r.traffic ? `${formatNumber(r.traffic, lang)}+` : '–'}</span>
                        <span className="block text-[11px] text-ink-500">
                          {r.firstSeen ? tx({ vi: `tăng từ ${formatClock(r.firstSeen, 'vi')}`, en: `since ${formatClock(r.firstSeen, 'en')}`, zh: `${formatClock(r.firstSeen, 'zh')} 起` }) : week?.comparable && <WeekChange now={r.traffic} before={r.previousTraffic} />}
                        </span>
                      </span>
                      <ChevronDown className={`w-4 h-4 mt-1 text-ink-500 shrink-0 transition-transform ${on ? 'rotate-180' : ''}`} aria-hidden />
                    </button>
                    {on && <Detail row={r} places={placesOf.get(r.keyword.toLocaleLowerCase('vi')) ?? []} onResearch={(k) => onResearch(k, geo)} />}
                  </li>
                );
              })}
            </ol>
          )}
          {shown.length > FIRST && (
            <button type="button" onClick={() => setAll((v) => !v)} className="mt-3 text-sm font-bold text-brand-700 hover:underline">
              {all ? tx({ vi: 'Thu gọn', en: 'Show less', zh: '收起' }) : tx({ vi: `Xem cả ${shown.length} từ khóa`, en: `Show all ${shown.length} keywords`, zh: `查看全部 ${shown.length} 个关键词` })}
            </button>
          )}
        </div>
      </div>
    </section>
  );
};
