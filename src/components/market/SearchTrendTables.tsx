import React from 'react';
import { ArrowDown, ArrowUp, ExternalLink } from 'lucide-react';
import { useTranslation } from '../../i18n';
import type { SearchTrendsState, TrendDay, TrendWeek } from '../../services/market/searchTrends';
import { formatClock, formatDay, formatNumber } from '../../services/market/format';

function exploreUrl(keyword: string) {
  return `https://trends.google.com/trends/explore?geo=VN&q=${encodeURIComponent(keyword)}`;
}

const Keyword: React.FC<{ keyword: string }> = ({ keyword }) => (
  <a
    href={exploreUrl(keyword)}
    target="_blank"
    rel="noopener noreferrer"
    lang="vi"
    className="font-bold text-ink-900 hover:text-brand-600 break-words"
  >
    {keyword}
  </a>
);

const headClass = 'py-2 text-left text-xs font-semibold text-ink-500';
const rowClass = 'border-t border-slate-100 align-top';

export const TrendDayTable: React.FC<{ day: TrendDay; limit?: number }> = ({ day, limit }) => {
  const { lang, tx } = useTranslation();
  return (
    <table className="w-full text-sm">
      <thead>
        <tr>
          <th scope="col" className={`${headClass} w-8`}>#</th>
          <th scope="col" className={headClass}>{tx({ vi: 'Từ khóa', en: 'Keyword', zh: '关键词' })}</th>
          <th scope="col" className={`${headClass} text-right pl-3 whitespace-nowrap`}>
            {tx({ vi: 'Lượt tìm', en: 'Searches', zh: '搜索量' })}
          </th>
          <th scope="col" className={`${headClass} text-right pl-4 hidden sm:table-cell whitespace-nowrap`}>
            {tx({ vi: 'Bắt đầu tăng', en: 'Started', zh: '开始上升' })}
          </th>
        </tr>
      </thead>
      <tbody>
        {day.items.slice(0, limit).map((item, i) => (
          <tr key={item.keyword} className={rowClass}>
            <td className="py-2.5 text-ink-500 tabular-nums">{i + 1}</td>
            <td className="py-2.5 min-w-0">
              <Keyword keyword={item.keyword} />
              {item.news[0] && (
                <a
                  href={item.news[0].url}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  lang="vi"
                  className="mt-0.5 flex items-start gap-1 text-xs text-ink-500 hover:text-brand-600"
                >
                  <span className="line-clamp-2">
                    {item.news[0].title}
                    {item.news[0].source && ` (${item.news[0].source})`}
                  </span>
                  <ExternalLink className="w-3 h-3 mt-0.5 shrink-0" aria-hidden />
                </a>
              )}
            </td>
            <td className="py-2.5 pl-3 text-right font-semibold text-ink-900 tabular-nums whitespace-nowrap">
              {item.traffic > 0 ? `${formatNumber(item.traffic, lang)}+` : '–'}
            </td>
            <td className="py-2.5 pl-4 text-right text-ink-600 tabular-nums hidden sm:table-cell">
              {formatClock(item.firstSeen, lang)}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export const TrendWeekTable: React.FC<{ week: TrendWeek; limit?: number }> = ({ week, limit }) => {
  const { lang, tx } = useTranslation();
  return (
    <table className="w-full text-sm">
      <thead>
        <tr>
          <th scope="col" className={`${headClass} w-8`}>#</th>
          <th scope="col" className={headClass}>{tx({ vi: 'Từ khóa', en: 'Keyword', zh: '关键词' })}</th>
          <th scope="col" className={`${headClass} text-right pl-3 hidden sm:table-cell`}>
            {tx({ vi: 'Số ngày', en: 'Days', zh: '天数' })}
          </th>
          <th scope="col" className={`${headClass} text-right pl-3`}>{tx({ vi: 'Cao nhất', en: 'Peak', zh: '峰值' })}</th>
          {week.comparable && (
            <th scope="col" className={`${headClass} text-right pl-4`}>
              {tx({ vi: 'So tuần trước', en: 'vs last week', zh: '较上周' })}
            </th>
          )}
        </tr>
      </thead>
      <tbody>
        {week.items.slice(0, limit).map((item, i) => (
          <tr key={item.keyword} className={rowClass}>
            <td className="py-2.5 text-ink-500 tabular-nums">{i + 1}</td>
            <td className="py-2.5"><Keyword keyword={item.keyword} /></td>
            <td className="py-2.5 pl-3 text-right text-ink-600 tabular-nums hidden sm:table-cell">{item.days}</td>
            <td className="py-2.5 pl-3 text-right font-semibold text-ink-900 tabular-nums whitespace-nowrap">
              {item.traffic > 0 ? `${formatNumber(item.traffic, lang)}+` : '–'}
            </td>
            {week.comparable && (
              <td className="py-2.5 pl-4 text-right text-xs font-semibold whitespace-nowrap">
                <WeekChange now={item.traffic} before={item.previousTraffic} />
              </td>
            )}
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export const WeekChange: React.FC<{ now: number; before: number | null }> = ({ now, before }) => {
  const { lang, tx } = useTranslation();
  if (!before) return <span className="text-brand-700">{tx({ vi: 'Mới', en: 'New', zh: '新上榜' })}</span>;
  if (now === before) return <span className="text-ink-500">{tx({ vi: 'Không đổi', en: 'Same', zh: '持平' })}</span>;
  const Icon = now > before ? ArrowUp : ArrowDown;
  return (
    <span className={`inline-flex items-center gap-1 ${now > before ? 'text-emerald-700' : 'text-rose-700'}`}>
      <Icon className="w-3.5 h-3.5" aria-hidden />
      {tx({
        vi: `từ ${formatNumber(before, lang)}+`,
        en: `from ${formatNumber(before, lang)}+`,
        zh: `原为 ${formatNumber(before, lang)}+`,
      })}
    </span>
  );
};

export function weekLabel(week: TrendWeek, lang: 'vi' | 'en' | 'zh') {
  return `${formatDay(week.start, lang, false)} – ${formatDay(week.end, lang)}`;
}

/** Trạng thái đang tải hoặc chưa có dữ liệu. */
export const TrendsPlaceholder: React.FC<{ status: Exclude<SearchTrendsState['status'], 'ready'> }> = ({ status }) => {
  const { tx } = useTranslation();
  return (
    <p role="status" className="py-10 text-center text-sm text-ink-500">
      {status === 'loading'
        ? tx({ vi: 'Đang tải số liệu...', en: 'Loading data...', zh: '正在加载数据...' })
        : tx({
            vi: 'Chưa tải được số liệu xu hướng. Bạn thử tải lại trang sau ít phút.',
            en: 'Search trend data is not available right now. Please reload the page in a few minutes.',
            zh: '暂时无法获取搜索趋势数据，请几分钟后刷新页面。',
          })}
    </p>
  );
};
