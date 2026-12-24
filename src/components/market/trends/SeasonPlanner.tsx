import React from 'react';
import { useTranslation } from '../../../i18n';
import { formatDay } from '../../../services/market/format';
import { upcomingSeasons } from '../../../services/market/seasons';

/** Lịch các dịp sắp tới và thời điểm nên bắt đầu làm nội dung. */
export const SeasonPlanner: React.FC<{ today: string; onResearch: (keywords: string[]) => void }> = ({ today, onResearch }) => {
  const { lang, tx } = useTranslation();
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 space-y-4">
      <div className="space-y-1">
        <h2 className="text-base font-extrabold text-ink-900">{tx({ vi: 'Lịch mùa vụ sắp tới', en: 'Upcoming seasonal dates', zh: '即将到来的营销节点' })}</h2>
        <p className="text-xs text-ink-600 leading-relaxed max-w-3xl">
          {tx({
            vi: 'Nội dung cần thời gian để lên Google, nên hãy làm trước khi mọi người bắt đầu tìm. Mốc bắt đầu là gợi ý của Marketing2Student; bấm xem 5 năm qua để biết lượt tìm thường tăng từ khi nào.',
            en: 'Content needs time to rank, so publish before people start searching. Start dates are Marketing2Student suggestions; open the 5-year chart to see when searches usually rise.',
            zh: '内容需要时间获得排名，应在用户开始搜索前发布。起始日期为 Marketing2Student 的建议；可查看 5 年图表了解搜索通常何时上升。',
          })}
        </p>
      </div>
      <ul className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
        {upcomingSeasons(today, 8).map(({ season, date, start, daysLeft, started }) => (
          <li key={season.id} className="rounded-xl border border-slate-200 p-4 flex flex-col gap-2">
            <div className="flex items-baseline justify-between gap-2">
              <h3 className="text-sm font-bold text-ink-900">{tx(season.label)}</h3>
              <span className="text-xs text-ink-600 tabular-nums whitespace-nowrap">{formatDay(date, lang)}</span>
            </div>
            <p className="text-xs text-ink-600">
              {daysLeft === 0 ? tx({ vi: 'Hôm nay', en: 'Today', zh: '今天' }) : tx({ vi: `Còn ${daysLeft} ngày`, en: daysLeft === 1 ? '1 day left' : `${daysLeft} days left`, zh: `还有 ${daysLeft} 天` })}
              {'. '}
              {started ? (
                <span className="font-bold text-amber-800">{tx({ vi: 'Nên làm nội dung ngay', en: 'Start content now', zh: '应立即制作内容' })}</span>
              ) : (
                tx({ vi: `Bắt đầu làm nội dung từ ${formatDay(start, 'vi', false)}`, en: `Start content from ${formatDay(start, 'en', false)}`, zh: `建议 ${formatDay(start, 'zh', false)} 开始制作内容` })
              )}
            </p>
            <button type="button" onClick={() => onResearch(season.keywords)} className="mt-auto self-start text-xs font-bold text-brand-700 hover:underline">
              {tx({ vi: 'Xem lượt tìm 5 năm qua', en: 'See the past 5 years', zh: '查看过去 5 年搜索' })}
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
};
