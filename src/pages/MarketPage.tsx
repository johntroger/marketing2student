import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calculator } from 'lucide-react';
import { useTranslation } from '../i18n';
import { DataStamp, MarketShell, Panel } from '../components/market/MarketShell';
import { TrendDayTable, TrendsPlaceholder, TrendWeekTable, weekLabel } from '../components/market/SearchTrendTables';
import { EcommerceKpis, GmvByQuarterChart } from '../components/market/EcommerceCharts';
import { ChartsPlaceholder, DigitalKpis, PlatformUseChart, TopAppsTable } from '../components/market/SocialCharts';
import { ConsumerKpis, consumerPeriod, RetailByMonthChart } from '../components/market/ConsumerCharts';
import { CONSUMER_META } from '../services/market/consumer';
import { usePlatformCharts } from '../services/market/platformCharts';
import { SOCIAL_META } from '../services/market/social';
import { ECOMMERCE_META } from '../services/market/ecommerce';
import { useSearchTrends } from '../services/market/searchTrends';
import { formatClock, formatDay, formatMonth, formatQuarter, formatVnDate } from '../services/market/format';

type Frame = 'day' | 'week' | 'month' | 'quarter' | 'year';

const KEYWORDS = ['số liệu thị trường marketing', 'xu hướng tìm kiếm việt nam', 'thương mại điện tử việt nam', 'market data vietnam'];

export const MarketPage: React.FC = () => {
  const { lang, tx } = useTranslation();
  const [frame, setFrame] = useState<Frame>('day');
  const trends = useSearchTrends();
  const charts = usePlatformCharts();

  const frames: { id: Frame; label: string }[] = [
    { id: 'day', label: tx({ vi: 'Ngày', en: 'Day', zh: '日' }) },
    { id: 'week', label: tx({ vi: 'Tuần', en: 'Week', zh: '周' }) },
    { id: 'month', label: tx({ vi: 'Tháng', en: 'Month', zh: '月' }) },
    { id: 'quarter', label: tx({ vi: 'Quý', en: 'Quarter', zh: '季' }) },
    { id: 'year', label: tx({ vi: 'Năm', en: 'Year', zh: '年' }) },
  ];
  const more = (to: string, label: string) => (
    <Link to={to} className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-700 hover:underline">
      {label} <ArrowRight className="w-4 h-4" />
    </Link>
  );
  const periodLabel = tx({ vi: 'Kỳ dữ liệu', en: 'Period', zh: '统计周期' });
  const nextLabel = tx({ vi: 'Kỳ tiếp theo', en: 'Next update', zh: '下次更新' });
  const sourceLabel = tx({ vi: 'Nguồn', en: 'Source', zh: '来源' });
  const stamp = (iso: string) => `${formatClock(iso, lang)}, ${formatVnDate(iso, lang)}`;
  const updatedLabel = tx({ vi: 'Cập nhật', en: 'Updated', zh: '更新时间' });
  const moreTrends = more(
    '/thi-truong/xu-huong-tim-kiem',
    tx({ vi: 'Xem toàn bộ xu hướng tìm kiếm', en: 'See all search trends', zh: '查看全部搜索趋势' }),
  );

  return (
    <MarketShell
      page="overview"
      title={tx({ vi: 'Số liệu thị trường marketing Việt Nam', en: 'Vietnam marketing market data', zh: '越南营销市场数据' })}
      intro={tx({
        vi: 'Người Việt đang tìm gì, dùng ứng dụng nào, mua gì và chi bao nhiêu. Mỗi số liệu ghi rõ thuộc kỳ nào, lấy từ đâu và cập nhật khi nào.',
        en: 'What people in Vietnam search for, which apps they use, what they buy and how much they spend. Every figure shows its period, source and last update.',
        zh: '越南用户在搜索什么、使用哪些应用、购买什么以及花费多少。每项数据均标注统计周期、来源与更新时间。',
      })}
      seoTitle={tx({
        vi: 'Số liệu thị trường marketing Việt Nam theo ngày, tuần, tháng, quý',
        en: 'Vietnam Marketing Market Data: Daily to Yearly',
        zh: '越南营销市场数据：从每日到每年',
      })}
      seoDescription={tx({
        vi: 'Từ khóa đang tăng và top ứng dụng mỗi ngày, bán lẻ theo tháng, thương mại điện tử theo quý, mạng xã hội theo năm. Có nguồn và ngày cập nhật.',
        en: 'Rising searches and top apps daily, retail monthly, e-commerce quarterly and social media yearly in Vietnam, each with its source and update date.',
        zh: '越南每日热门搜索与应用、每月零售、每季度电商及每年社交媒体数据，均附来源与更新日期。',
      })}
      keywords={KEYWORDS}
    >
      <Link
        to="/thi-truong/phan-tich"
        className="group flex flex-wrap items-center gap-x-4 gap-y-2 max-w-4xl rounded-2xl border border-brand-200 bg-brand-50 px-5 py-4 hover:border-brand-500"
      >
        <Calculator className="w-5 h-5 text-brand-700 shrink-0" />
        <span className="flex-1 min-w-[14rem]">
          <span className="block text-sm font-extrabold text-ink-900">
            {tx({ vi: 'Phân tích thị trường cho sản phẩm của bạn', en: 'Analyse the market for your product', zh: '分析您产品的市场' })}
          </span>
          <span className="block text-xs text-ink-600 mt-0.5">
            {tx({ vi: 'Tính quy mô, hòa vốn, kênh nên chọn và lưu báo cáo Word, PDF, Excel về máy.', en: 'Estimate size, break-even and channels, then save a Word, PDF or Excel report.', zh: '测算规模、盈亏平衡与渠道，并保存 Word、PDF 或 Excel 报告。' })}
          </span>
        </span>
        <span className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-700 group-hover:underline">
          {tx({ vi: 'Mở công cụ', en: 'Open the tool', zh: '打开工具' })} <ArrowRight className="w-4 h-4" />
        </span>
      </Link>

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
            className={`px-3 sm:px-4 py-2 rounded-lg text-sm transition-colors ${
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
                label: periodLabel,
                value: formatQuarter(ECOMMERCE_META.period.quarter, ECOMMERCE_META.period.year, lang),
              },
              { label: nextLabel, value: tx(ECOMMERCE_META.nextUpdate) },
              { label: sourceLabel, value: 'metric.vn' },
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
      ) : frame === 'month' ? (
        <div className="space-y-5">
          <DataStamp
            items={[
              { label: periodLabel, value: consumerPeriod(lang) },
              { label: nextLabel, value: tx(CONSUMER_META.nextUpdate) },
              { label: sourceLabel, value: tx({ vi: 'Cục Thống kê', en: 'National Statistics Office', zh: '越南国家统计局' }) },
            ]}
          />
          <ConsumerKpis />
          <Panel
            className="max-w-4xl"
            title={tx({
              vi: 'Bán lẻ và dịch vụ tiêu dùng theo tháng (nghìn tỷ đồng)',
              en: 'Retail and consumer services by month (trillion VND)',
              zh: '每月零售与消费服务总额（万亿越南盾）',
            })}
          >
            <RetailByMonthChart />
          </Panel>
          {more('/thi-truong/nguoi-tieu-dung', tx({ vi: 'Xem số liệu người tiêu dùng', en: 'See consumer data', zh: '查看消费者数据' }))}
        </div>
      ) : frame === 'year' ? (
        <div className="space-y-5">
          <DataStamp
            items={[
              { label: periodLabel, value: formatMonth(SOCIAL_META.period.month, SOCIAL_META.period.year, lang) },
              { label: nextLabel, value: tx(SOCIAL_META.nextUpdate) },
              { label: sourceLabel, value: 'DataReportal' },
            ]}
          />
          <DigitalKpis />
          <Panel
            className="max-w-4xl"
            title={tx({
              vi: 'Tỷ lệ người dùng internet sử dụng mỗi tháng',
              en: 'Share of internet users on each platform monthly',
              zh: '每月使用各平台的网民比例',
            })}
          >
            <PlatformUseChart />
          </Panel>
          {more('/thi-truong/mang-xa-hoi', tx({ vi: 'Xem số liệu mạng xã hội', en: 'See social media data', zh: '查看社交媒体数据' }))}
        </div>
      ) : frame === 'week' ? (
        trends.status !== 'ready' ? (
          <TrendsPlaceholder status={trends.status} />
        ) : (
          <div className="space-y-5 max-w-4xl">
            <DataStamp
              items={[
                { label: periodLabel, value: weekLabel(trends.data.weeks[0], lang) },
                { label: updatedLabel, value: stamp(trends.data.updatedAt) },
                { label: sourceLabel, value: 'Google Trends' },
              ]}
            />
            <Panel title={tx({ vi: 'Từ khóa nổi bật trong tuần', en: 'Top rising searches this week', zh: '本周热门上升关键词' })}>
              <TrendWeekTable week={trends.data.weeks[0]} limit={10} />
            </Panel>
            {moreTrends}
          </div>
        )
      ) : (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 items-start">
          <Panel title={tx({ vi: 'Từ khóa đang tăng trong ngày', en: 'Rising searches today', zh: '今日上升关键词' })}>
            {trends.status !== 'ready' ? (
              <TrendsPlaceholder status={trends.status} />
            ) : (
              <>
                <DataStamp
                  items={[
                    { label: periodLabel, value: formatDay(trends.data.days[0].date, lang) },
                    { label: updatedLabel, value: stamp(trends.data.updatedAt) },
                    { label: sourceLabel, value: 'Google Trends' },
                  ]}
                />
                <TrendDayTable day={trends.data.days[0]} limit={10} />
              </>
            )}
            {moreTrends}
          </Panel>
          <Panel title={tx({ vi: 'Ứng dụng iPhone miễn phí được tải nhiều nhất', en: 'Top free iPhone apps', zh: 'iPhone 免费应用排行榜' })}>
            {charts.status !== 'ready' ? (
              <ChartsPlaceholder status={charts.status} />
            ) : (
              <>
                <DataStamp
                  items={[
                    { label: periodLabel, value: formatDay(charts.data.apps.date, lang) },
                    { label: updatedLabel, value: stamp(charts.data.apps.updatedAt) },
                    { label: sourceLabel, value: 'Apple App Store' },
                  ]}
                />
                <TopAppsTable apps={charts.data.apps.items} limit={10} />
              </>
            )}
            {more('/thi-truong/mang-xa-hoi', tx({ vi: 'Xem mạng xã hội & ứng dụng', en: 'See social media & apps', zh: '查看社交与应用' }))}
          </Panel>
        </div>
      )}
    </MarketShell>
  );
};
