import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from '../i18n';
import { DataStamp, MarketShell, Panel } from '../components/market/MarketShell';
import { TrendDayTable, TrendsPlaceholder, TrendWeekTable, weekLabel } from '../components/market/SearchTrendTables';
import { useSearchTrends } from '../services/market/searchTrends';
import { formatClock, formatDay, formatVnDate } from '../services/market/format';

const KEYWORDS = ['xu hướng tìm kiếm', 'google trends việt nam', 'từ khóa hot hôm nay', 'trending searches vietnam'];

const pillClass = (active: boolean) =>
  `px-3 py-1.5 rounded-lg border text-xs whitespace-nowrap transition-colors ${
    active ? 'border-brand-600 bg-brand-600 text-white font-bold' : 'border-slate-200 bg-white text-ink-700 font-semibold hover:border-brand-400'
  }`;

export const MarketSearchTrendsPage: React.FC = () => {
  const { lang, tx } = useTranslation();
  const trends = useSearchTrends();
  const [date, setDate] = useState<string | null>(null);
  const [start, setStart] = useState<string | null>(null);

  const data = trends.status === 'ready' ? trends.data : null;
  const day = data && (data.days.find((d) => d.date === date) ?? data.days[0]);
  const week = data && (data.weeks.find((w) => w.start === start) ?? data.weeks[0]);

  return (
    <MarketShell
      page="search"
      title={tx({ vi: 'Xu hướng tìm kiếm tại Việt Nam', en: 'Search trends in Vietnam', zh: '越南搜索趋势' })}
      intro={tx({
        vi: 'Những từ khóa có lượt tìm trên Google tăng mạnh tại Việt Nam, tổng hợp theo ngày và theo tuần.',
        en: 'Google searches rising fast in Vietnam, grouped by day and by week. Keywords and headlines are shown in their original Vietnamese.',
        zh: '越南 Google 搜索量快速上升的关键词，按日与按周汇总。关键词与新闻标题保留原文。',
      })}
      seoTitle={tx({
        vi: 'Xu hướng tìm kiếm Việt Nam hôm nay và trong tuần',
        en: 'Vietnam Search Trends: Today and This Week',
        zh: '越南搜索趋势：今日与本周',
      })}
      seoDescription={tx({
        vi: 'Từ khóa đang tăng trên Google tại Việt Nam theo ngày và tuần, kèm tin liên quan và cách dùng để lên ý tưởng nội dung.',
        en: 'Rising Google searches in Vietnam by day and week, with related news and tips for turning them into content ideas.',
        zh: '按日与按周查看越南 Google 上升关键词，附相关新闻与内容选题方法。',
      })}
      keywords={KEYWORDS}
    >
      {!data || !day || !week ? (
        <TrendsPlaceholder status={trends.status === 'empty' ? 'empty' : 'loading'} />
      ) : (
        <>
          <DataStamp
            items={[
              {
                label: tx({ vi: 'Cập nhật', en: 'Updated', zh: '更新时间' }),
                value: `${formatClock(data.updatedAt, lang)}, ${formatVnDate(data.updatedAt, lang)}`,
              },
              {
                label: tx({ vi: 'Nhịp cập nhật', en: 'Frequency', zh: '更新频率' }),
                value: tx({ vi: 'Sáng và tối mỗi ngày', en: 'Every morning and evening (Vietnam time)', zh: '每天早晚各一次（越南时间）' }),
              },
              { label: tx({ vi: 'Nguồn', en: 'Source', zh: '来源' }), value: 'Google Trends' },
            ]}
          />
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 items-start">
            <Panel
              title={tx({ vi: 'Theo ngày', en: 'By day', zh: '按日' })}
              note={tx({
                vi: 'Lượt tìm là mức tối thiểu do Google công bố: 500+ nghĩa là từ 500 lượt trở lên.',
                en: 'Searches are minimums reported by Google: 500+ means at least 500 searches.',
                zh: '搜索量为 Google 公布的下限：500+ 表示至少 500 次。',
              })}
            >
              <div className="flex gap-2 overflow-x-auto pb-1">
                {data.days.map((d) => (
                  <button key={d.date} type="button" aria-pressed={d === day} onClick={() => setDate(d.date)} className={pillClass(d === day)}>
                    {formatDay(d.date, lang, false)}
                  </button>
                ))}
              </div>
              <TrendDayTable day={day} />
            </Panel>
            <Panel
              title={tx({ vi: 'Theo tuần', en: 'By week', zh: '按周' })}
              note={
                week.comparable
                  ? tx({
                      vi: 'Xếp theo lượt tìm cao nhất trong tuần, so với tuần liền trước.',
                      en: 'Ranked by peak searches in the week, compared with the week before.',
                      zh: '按当周搜索峰值排序，并与前一周比较。',
                    })
                  : tx({
                      vi: 'Xếp theo lượt tìm cao nhất trong tuần. Phần so sánh hiện khi tuần liền trước có từ 5 ngày dữ liệu.',
                      en: 'Ranked by peak searches in the week. Comparison appears once the previous week has at least 5 days of data.',
                      zh: '按当周搜索峰值排序。前一周数据满 5 天后显示对比。',
                    })
              }
            >
              <div className="flex gap-2 overflow-x-auto pb-1">
                {data.weeks.map((w) => (
                  <button key={w.start} type="button" aria-pressed={w === week} onClick={() => setStart(w.start)} className={pillClass(w === week)}>
                    {weekLabel(w, lang)}
                  </button>
                ))}
              </div>
              {week.daysCovered < 7 && (
                <p className="text-xs text-ink-600">
                  {tx({
                    vi: `Tuần này đang có ${week.daysCovered}/7 ngày dữ liệu.`,
                    en: `This week has ${week.daysCovered} of 7 days of data.`,
                    zh: `本周已有 ${week.daysCovered}/7 天数据。`,
                  })}
                </p>
              )}
              <TrendWeekTable week={week} />
            </Panel>
          </div>
        </>
      )}

      <Panel title={tx({ vi: 'Dùng số liệu này thế nào', en: 'How to use this data', zh: '如何使用这些数据' })} className="max-w-4xl">
        <ul className="list-disc pl-5 space-y-2 text-sm text-ink-700 leading-relaxed">
          <li>
            {tx({
              vi: 'Bấm vào từ khóa để mở Google Trends, xem xu hướng dài hạn trước khi quyết định viết bài hay chạy quảng cáo.',
              en: 'Click a keyword to open Google Trends and check the long-term pattern before writing content or running ads.',
              zh: '点击关键词可打开 Google Trends，先查看长期走势，再决定是否制作内容或投放广告。',
            })}
          </li>
          <li>
            {tx({
              vi: 'Từ khóa lặp lại nhiều ngày thường đáng làm nội dung hơn từ khóa chỉ nổi lên một buổi.',
              en: 'Keywords that return on several days are usually better content topics than one-off spikes.',
              zh: '连续多日出现的关键词通常比昙花一现的热点更值得做内容。',
            })}
          </li>
          <li>
            {tx({
              vi: 'Tránh bắt trend theo tin tai nạn, thiên tai hoặc mất mát: rủi ro cho thương hiệu lớn hơn lượt xem nhận được.',
              en: 'Avoid newsjacking accidents, disasters or loss: the brand risk outweighs the views.',
              zh: '避免借事故、灾害或逝世新闻蹭热点：品牌风险远大于流量收益。',
            })}
          </li>
        </ul>
        <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-bold text-brand-700">
          <Link to="/cong-cu/google-trends" className="hover:underline">
            {tx({ vi: 'Hướng dẫn dùng Google Trends', en: 'Google Trends guide', zh: 'Google Trends 使用指南' })}
          </Link>
          <Link to="/mo-phong-marketing/dau-thau-tim-kiem-seo" className="hover:underline">
            {tx({ vi: 'Thực hành SEM & SEO', en: 'Practise SEM & SEO', zh: 'SEM 与 SEO 实践' })}
          </Link>
        </div>
      </Panel>

      <p className="text-xs text-ink-500">
        {tx({ vi: 'Nguồn dữ liệu:', en: 'Data source:', zh: '数据来源：' })}{' '}
        <a href="https://www.google.com/trends" target="_blank" rel="noopener noreferrer" className="underline hover:text-brand-600">
          Google Trends
        </a>
      </p>
    </MarketShell>
  );
};
