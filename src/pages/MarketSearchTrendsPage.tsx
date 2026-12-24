import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from '../i18n';
import { DataStamp, MarketShell, Panel } from '../components/market/MarketShell';
import { TrendsPlaceholder } from '../components/market/SearchTrendTables';
import { TrendExplorer } from '../components/market/trends/TrendExplorer';
import { KeywordResearch, type ResearchRequest } from '../components/market/trends/KeywordResearch';
import { SeasonPlanner } from '../components/market/trends/SeasonPlanner';
import { useSearchTrends } from '../services/market/searchTrends';
import { formatClock, formatVnDate } from '../services/market/format';

const KEYWORDS = ['xu hướng tìm kiếm', 'google trends việt nam', 'từ khóa hot hôm nay', 'trending searches vietnam'];

/** YYYY-MM-DD theo giờ Việt Nam. */
const vnToday = () => new Date(Date.now() + 7 * 3_600_000).toISOString().slice(0, 10);

export const MarketSearchTrendsPage: React.FC = () => {
  const { lang, tx } = useTranslation();
  const trends = useSearchTrends();
  const [request, setRequest] = useState<ResearchRequest | null>(null);
  const data = trends.status === 'ready' ? trends.data : null;

  const research = (next: Omit<ResearchRequest, 'id'>) => {
    setRequest((old) => ({ ...next, id: (old?.id ?? 0) + 1 }));
    document.getElementById('tra-cuu')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <MarketShell
      page="search"
      title={tx({ vi: 'Xu hướng tìm kiếm tại Việt Nam', en: 'Search trends in Vietnam', zh: '越南搜索趋势' })}
      intro={tx({
        vi: 'Xem từ khóa nào đang tăng trên Google, từ khóa nào thương hiệu dùng được, tra xu hướng dài hạn và lên lịch nội dung theo mùa.',
        en: 'See which Google searches are rising, which ones a brand can use, check long-term interest and plan seasonal content. Keywords and headlines stay in their original language.',
        zh: '了解 Google 上升关键词及品牌可用性，查询长期趋势并规划季节内容。关键词与新闻标题保留原文。',
      })}
      seoTitle={tx({
        vi: 'Xu hướng tìm kiếm Việt Nam hôm nay và trong tuần',
        en: 'Vietnam Search Trends: Today and This Week',
        zh: '越南搜索趋势：今日与本周',
      })}
      seoDescription={tx({
        vi: 'Từ khóa đang tăng trên Google tại Việt Nam, Hà Nội, TP.HCM, Đà Nẵng. Lọc theo chủ đề, so sánh từ khóa 5 năm, lịch mùa vụ và tải CSV miễn phí.',
        en: 'Rising Google searches in Vietnam, Hanoi, Ho Chi Minh City and Da Nang. Filter by topic, compare keywords over 5 years, plan seasons and export CSV.',
        zh: '查看越南全国、河内、胡志明市与岘港的 Google 上升关键词，按主题筛选、对比 5 年趋势、规划营销节点并导出 CSV。',
      })}
      keywords={KEYWORDS}
    >
      {data ? (
        <>
          <DataStamp
            items={[
              {
                label: tx({ vi: 'Cập nhật', en: 'Updated', zh: '更新时间' }),
                value: `${formatClock(data.updatedAt, lang)}, ${formatVnDate(data.updatedAt, lang)}`,
              },
              {
                label: tx({ vi: 'Nhịp cập nhật', en: 'Frequency', zh: '更新频率' }),
                value: tx({ vi: 'Khoảng mỗi giờ', en: 'About every hour', zh: '约每小时一次' }),
              },
              { label: tx({ vi: 'Nguồn', en: 'Source', zh: '来源' }), value: 'Google Trends' },
            ]}
          />
          <TrendExplorer data={data} onResearch={(keyword, geo) => research({ terms: [keyword], geo, range: 'today 12-m' })} />
        </>
      ) : (
        <TrendsPlaceholder status={trends.status === 'empty' ? 'empty' : 'loading'} />
      )}

      <KeywordResearch request={request} />
      <SeasonPlanner today={vnToday()} onResearch={(terms) => research({ terms, geo: 'VN', range: 'today 5-y' })} />

      <Panel title={tx({ vi: 'Dùng số liệu này thế nào', en: 'How to use this data', zh: '如何使用这些数据' })} className="max-w-4xl">
        <ul className="list-disc pl-5 space-y-2 text-sm text-ink-700 leading-relaxed">
          <li>
            {tx({
              vi: 'Xem xu hướng dài hạn trước khi viết bài hay chạy quảng cáo. Từ khóa tăng vọt rồi tắt hợp với bài mạng xã hội; từ khóa lặp lại mỗi năm hợp với bài SEO.',
              en: 'Check the long-term pattern before writing or advertising. One-off spikes suit social posts; searches that return every year suit SEO articles.',
              zh: '制作内容或投放广告前先查看长期走势。一次性热点适合社交帖文，每年重复的搜索适合 SEO 文章。',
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
        {'. '}
        {tx({
          vi: 'Google chỉ công bố 10 từ khóa mới nhất mỗi lần, nên danh sách gom lại qua từng giờ và có thể sót từ khóa.',
          en: 'Google publishes only the 10 latest keywords at a time, so this list is collected hour by hour and may miss some.',
          zh: 'Google 每次仅公布最新 10 个关键词，本列表按小时累积，可能有遗漏。',
        })}
      </p>
    </MarketShell>
  );
};
