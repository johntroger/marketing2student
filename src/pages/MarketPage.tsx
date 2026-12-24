import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useTranslation } from '../i18n';
import { DataStamp, MarketShell, Panel } from '../components/market/MarketShell';
import { TrendDayTable, TrendsPlaceholder, TrendWeekTable, weekLabel } from '../components/market/SearchTrendTables';
import { EcommerceKpis, GmvByQuarterChart } from '../components/market/EcommerceCharts';
import { ECOMMERCE_META } from '../services/market/ecommerce';
import { useSearchTrends } from '../services/market/searchTrends';
import { formatClock, formatDay, formatQuarter, formatVnDate } from '../services/market/format';

type Frame = 'day' | 'week' | 'quarter';

const KEYWORDS = ['số liệu thị trường marketing', 'xu hướng tìm kiếm việt nam', 'thương mại điện tử việt nam', 'market data vietnam'];

export const MarketPage: React.FC = () => {
  const { lang, tx } = useTranslation();
  const [frame, setFrame] = useState<Frame>('day');
  const trends = useSearchTrends();

  const frames: { id: Frame; label: string }[] = [
    { id: 'day', label: tx({ vi: 'Theo ngày', en: 'Daily', zh: '每日' }) },
    { id: 'week', label: tx({ vi: 'Theo tuần', en: 'Weekly', zh: '每周' }) },
    { id: 'quarter', label: tx({ vi: 'Theo quý', en: 'Quarterly', zh: '每季度' }) },
  ];
  const more = (to: string, label: string) => (
    <Link to={to} className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-700 hover:underline">
      {label} <ArrowRight className="w-4 h-4" />
    </Link>
  );
  const updatedLabel = tx({ vi: 'Cập nhật', en: 'Updated', zh: '更新时间' });

  return (
    <MarketShell
      page="overview"
      title={tx({ vi: 'Số liệu thị trường marketing Việt Nam', en: 'Vietnam marketing market data', zh: '越南营销市场数据' })}
      intro={tx({
        vi: 'Người Việt đang tìm gì, mua gì trên mạng. Mỗi số liệu ghi rõ thuộc kỳ nào, lấy từ đâu và cập nhật khi nào.',
        en: 'What people in Vietnam are searching for and buying online. Every figure shows its period, source and last update.',
        zh: '越南用户正在搜索什么、在线购买什么。每项数据均标注统计周期、来源与更新时间。',
      })}
      seoTitle={tx({
        vi: 'Số liệu thị trường marketing Việt Nam theo ngày, tuần, quý',
        en: 'Vietnam Marketing Market Data: Daily, Weekly, Quarterly',
        zh: '越南营销市场数据：每日、每周、每季度',
      })}
      seoDescription={tx({
        vi: 'Theo dõi từ khóa đang tăng trên Google tại Việt Nam theo ngày, tuần và số liệu thương mại điện tử theo quý, có nguồn và ngày cập nhật.',
        en: 'Track rising Google searches in Vietnam by day and week, plus quarterly e-commerce figures, each with its source and update date.',
        zh: '按日、按周追踪越南 Google 热门搜索，并查看每季度电商数据，均附来源与更新日期。',
      })}
      keywords={KEYWORDS}
    >
      <div
        role="group"
        aria-label={tx({ vi: 'Chọn khung thời gian', en: 'Choose a time frame', zh: '选择时间范围' })}
        className="inline-flex rounded-xl bg-slate-100 p-1"
      >
        {frames.map((f) => (
          <button
            key={f.id}
            type="button"
            aria-pressed={frame === f.id}
            onClick={() => setFrame(f.id)}
            className={`px-4 py-2 rounded-lg text-sm transition-colors ${
              frame === f.id ? 'bg-white text-brand-700 font-bold shadow-xs' : 'text-ink-600 font-semibold hover:text-ink-900'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {frame === 'quarter' ? (
        <div className="space-y-5">
          <DataStamp
            items={[
              {
                label: tx({ vi: 'Kỳ dữ liệu', en: 'Period', zh: '统计周期' }),
                value: formatQuarter(ECOMMERCE_META.period.quarter, ECOMMERCE_META.period.year, lang),
              },
              { label: tx({ vi: 'Kỳ tiếp theo', en: 'Next update', zh: '下次更新' }), value: tx(ECOMMERCE_META.nextUpdate) },
              { label: tx({ vi: 'Nguồn', en: 'Source', zh: '来源' }), value: 'metric.vn' },
            ]}
          />
          <EcommerceKpis />
          <Panel
            title={tx({
              vi: 'Doanh số thương mại điện tử theo quý (nghìn tỷ đồng)',
              en: 'E-commerce GMV by quarter (trillion VND)',
              zh: '每季度电商 GMV（万亿越南盾）',
            })}
          >
            <GmvByQuarterChart />
          </Panel>
          {more('/thi-truong/thuong-mai-dien-tu', tx({ vi: 'Xem số liệu thương mại điện tử', en: 'See e-commerce data', zh: '查看电商数据' }))}
        </div>
      ) : trends.status !== 'ready' ? (
        <TrendsPlaceholder status={trends.status} />
      ) : (
        <div className="space-y-5 max-w-4xl">
          <DataStamp
            items={[
              {
                label: tx({ vi: 'Kỳ dữ liệu', en: 'Period', zh: '统计周期' }),
                value: frame === 'day' ? formatDay(trends.data.days[0].date, lang) : weekLabel(trends.data.weeks[0], lang),
              },
              { label: updatedLabel, value: `${formatClock(trends.data.updatedAt, lang)}, ${formatVnDate(trends.data.updatedAt, lang)}` },
              { label: tx({ vi: 'Nguồn', en: 'Source', zh: '来源' }), value: 'Google Trends' },
            ]}
          />
          <Panel
            title={
              frame === 'day'
                ? tx({ vi: 'Từ khóa đang tăng trong ngày', en: 'Rising searches today', zh: '今日上升关键词' })
                : tx({ vi: 'Từ khóa nổi bật trong tuần', en: 'Top rising searches this week', zh: '本周热门上升关键词' })
            }
          >
            {frame === 'day' ? (
              <TrendDayTable day={trends.data.days[0]} limit={10} />
            ) : (
              <TrendWeekTable week={trends.data.weeks[0]} limit={10} />
            )}
          </Panel>
          {more('/thi-truong/xu-huong-tim-kiem', tx({ vi: 'Xem toàn bộ xu hướng tìm kiếm', en: 'See all search trends', zh: '查看全部搜索趋势' }))}
        </div>
      )}
    </MarketShell>
  );
};
