import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from '../i18n';
import { DataStamp, MarketShell, Panel } from '../components/market/MarketShell';
import {
  ChartsPlaceholder,
  DigitalKpis,
  PlatformReachTable,
  PlatformUseChart,
  PopularVideosTable,
  TopAppsTable,
} from '../components/market/SocialCharts';
import { PLATFORM_USE, SOCIAL_META, SOCIAL_SOURCES } from '../services/market/social';
import { usePlatformCharts } from '../services/market/platformCharts';
import { formatClock, formatDay, formatMonth, formatNumber, formatVnDate } from '../services/market/format';

const KEYWORDS = ['top ứng dụng việt nam', 'người dùng mạng xã hội việt nam 2026', 'người dùng tiktok zalo facebook việt nam', 'vietnam social media statistics'];

export const MarketSocialPage: React.FC = () => {
  const { lang, tx } = useTranslation();
  const charts = usePlatformCharts();
  const period = formatMonth(SOCIAL_META.period.month, SOCIAL_META.period.year, lang);
  const share = (name: string) => `${formatNumber(PLATFORM_USE.find((p) => p.name === name)?.share ?? 0, lang)}%`;
  const updated = tx({ vi: 'Cập nhật', en: 'Updated', zh: '更新时间' });
  const source = tx({ vi: 'Nguồn', en: 'Source', zh: '来源' });
  const stamp = (iso: string) => `${formatClock(iso, lang)}, ${formatVnDate(iso, lang)}`;

  return (
    <MarketShell
      page="social"
      title={tx({ vi: 'Mạng xã hội & ứng dụng tại Việt Nam', en: 'Social media and apps in Vietnam', zh: '越南社交媒体与应用' })}
      intro={tx({
        vi: 'Ứng dụng được tải nhiều nhất mỗi ngày và quy mô người dùng từng mạng xã hội theo năm.',
        en: 'The most downloaded apps each day and the yearly audience size of each social platform.',
        zh: '每日下载量最高的应用，以及各社交平台的年度用户规模。',
      })}
      seoTitle={tx({
        vi: 'Mạng xã hội Việt Nam 2026: người dùng, top ứng dụng hôm nay',
        en: 'Vietnam Social Media 2026: Users and Top Apps Today',
        zh: '2026 越南社交媒体：用户规模与今日热门应用',
      })}
      seoDescription={tx({
        vi: `Facebook ${share('Facebook')}, Zalo ${share('Zalo')}, TikTok ${share('TikTok')} người dùng internet sử dụng mỗi tháng. Xem top ứng dụng iPhone hôm nay và tệp quảng cáo từng nền tảng tại Việt Nam.`,
        en: `Facebook ${share('Facebook')}, Zalo ${share('Zalo')} and TikTok ${share('TikTok')} of internet users each month. See today's top iPhone apps and each platform's ad reach in Vietnam.`,
        zh: `每月使用率：Facebook ${share('Facebook')}、Zalo ${share('Zalo')}、TikTok ${share('TikTok')}。查看越南今日热门 iPhone 应用及各平台广告覆盖。`,
      })}
      keywords={KEYWORDS}
    >
      <section className="space-y-4">
        <h2 className="text-lg font-black text-ink-900">{tx({ vi: 'Cập nhật mỗi ngày', en: 'Updated daily', zh: '每日更新' })}</h2>
        {charts.status !== 'ready' ? (
          <ChartsPlaceholder status={charts.status} />
        ) : (
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 items-start">
            <Panel
              title={tx({ vi: 'Ứng dụng iPhone miễn phí được tải nhiều nhất', en: 'Top free iPhone apps', zh: 'iPhone 免费应用排行榜' })}
              className={charts.data.videos ? '' : 'xl:col-span-2 max-w-4xl w-full'}
            >
              <DataStamp
                items={[
                  { label: updated, value: stamp(charts.data.apps.updatedAt) },
                  { label: source, value: 'Apple App Store' },
                ]}
              />
              <TopAppsTable apps={charts.data.apps.items} />
            </Panel>
            {charts.data.videos && (
              <Panel
                title={tx({ vi: 'Video phổ biến trên YouTube tại Việt Nam', en: 'Popular on YouTube in Vietnam', zh: 'YouTube 越南热门视频' })}
                note={tx({
                  vi: 'YouTube chỉ còn xếp hạng âm nhạc, phim và trò chơi, nên danh sách không gồm chủ đề khác.',
                  en: 'YouTube now only ranks music, movies and gaming, so other topics are not covered.',
                  zh: 'YouTube 目前仅对音乐、电影和游戏进行排名，因此不包含其他主题。',
                })}
              >
                <DataStamp
                  items={[
                    { label: updated, value: stamp(charts.data.videos.updatedAt) },
                    { label: source, value: 'YouTube' },
                  ]}
                />
                <PopularVideosTable videos={charts.data.videos.items} />
              </Panel>
            )}
          </div>
        )}
      </section>

      <section className="space-y-4">
        <h2 className="text-lg font-black text-ink-900">{tx({ vi: 'Cập nhật mỗi năm', en: 'Updated yearly', zh: '每年更新' })}</h2>
        <DataStamp
          items={[
            { label: tx({ vi: 'Kỳ dữ liệu', en: 'Period', zh: '统计周期' }), value: period },
            { label: tx({ vi: 'Đối chiếu nguồn', en: 'Checked', zh: '核对日期' }), value: formatDay(SOCIAL_META.verifiedAt, lang) },
            { label: tx({ vi: 'Kỳ tiếp theo', en: 'Next update', zh: '下次更新' }), value: tx(SOCIAL_META.nextUpdate) },
            { label: source, value: 'DataReportal' },
          ]}
        />
        <DigitalKpis />
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 items-start">
          <Panel
            title={tx({ vi: 'Người Việt dùng mạng xã hội nào', en: 'Which platforms people use', zh: '越南人使用哪些平台' })}
            note={tx({
              vi: 'Tỷ lệ người dùng internet từ 16 tuổi nói có dùng nền tảng trong tháng qua. Khảo sát GWI, quý II/2026.',
              en: 'Share of internet users aged 16+ who say they used the platform in the past month. GWI survey, Q2 2026.',
              zh: '16 岁以上网民中表示过去一个月使用过该平台的比例。GWI 调查，2026 年第二季度。',
            })}
          >
            <PlatformUseChart />
          </Panel>
          <Panel
            title={tx({ vi: 'Quy mô do nền tảng công bố', en: 'Audience size reported by platforms', zh: '平台公布的规模' })}
            note={tx({
              vi: 'Mỗi nền tảng đo một kiểu, vì vậy không nên so trực tiếp các dòng với nhau.',
              en: 'Each platform measures differently, so the rows should not be compared directly.',
              zh: '各平台统计口径不同，各行数据不宜直接比较。',
            })}
          >
            <PlatformReachTable />
          </Panel>
        </div>
      </section>

      <Panel title={tx({ vi: 'Ý nghĩa với người làm marketing', en: 'What this means for marketers', zh: '对营销人的启示' })} className="max-w-4xl">
        <ul className="list-disc pl-5 space-y-2 text-sm text-ink-700 leading-relaxed">
          <li>
            {tx({
              vi: `Muốn phủ rộng thì chọn trong nhóm Facebook, Zalo, TikTok, YouTube: mỗi nền tảng đều có hơn 70% người dùng internet sử dụng hằng tháng.`,
              en: 'For broad reach, start with Facebook, Zalo, TikTok and YouTube: each is used monthly by more than 70% of internet users.',
              zh: '若要广泛触达，可从 Facebook、Zalo、TikTok 与 YouTube 入手：每个平台每月都有超过 70% 的网民使用。',
            })}
          </li>
          <li>
            {tx({
              vi: 'Tệp quảng cáo không phải số người thật. Tệp TikTok báo cáo lớn hơn cả số người trưởng thành ở Việt Nam, có thể do một người dùng nhiều tài khoản. Dùng con số này để lập kế hoạch chạy quảng cáo, không dùng làm quy mô thị trường.',
              en: "Ad reach is not a count of people. TikTok's reported reach is larger than Vietnam's adult population, possibly because one person can hold several accounts. Use it to plan ads, not to size a market.",
              zh: '广告覆盖并非真实人数。TikTok 公布的覆盖量超过越南成年人口，可能是因为一人拥有多个账号。该数字适合规划广告投放，不宜用作市场规模。',
            })}
          </li>
          <li>
            {tx({
              vi: 'Bảng ứng dụng hằng ngày cho biết thương hiệu nào đang đẩy mạnh quảng cáo tải ứng dụng hoặc khuyến mãi. Hạng nhảy mạnh là lúc nên xem họ đang chạy chiến dịch gì.',
              en: 'The daily app chart hints at which brands are pushing app installs or promotions. A sharp jump is a good moment to look at their campaign.',
              zh: '每日应用榜可反映哪些品牌正在加大应用推广或促销。排名骤升时，值得研究其营销活动。',
            })}
          </li>
        </ul>
        <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-bold text-brand-700">
          <Link to="/mo-phong-marketing/ngan-sach-da-kenh" className="hover:underline">
            {tx({ vi: 'Thực hành chia ngân sách đa kênh', en: 'Practise multi-channel budgeting', zh: '多渠道预算分配实践' })}
          </Link>
          <Link to="/thi-truong/xu-huong-tim-kiem" className="hover:underline">
            {tx({ vi: 'Xu hướng tìm kiếm hôm nay', en: "Today's search trends", zh: '今日搜索趋势' })}
          </Link>
        </div>
      </Panel>

      <section className="max-w-4xl space-y-2 text-xs text-ink-600 leading-relaxed">
        <h2 className="text-sm font-extrabold text-ink-900">{tx({ vi: 'Nguồn và cách đọc', en: 'Sources and notes', zh: '来源与说明' })}</h2>
        <p>
          {tx({
            vi: 'Bảng ứng dụng lấy từ bảng xếp hạng công khai của App Store Việt Nam, chỉ tính iPhone và không gồm Android. Tài khoản mạng xã hội có thể trùng người nên tổng số gần bằng dân số. DataReportal lưu ý một phần thay đổi qua các năm đến từ việc nền tảng chỉnh lại cách đo.',
            en: "The app chart comes from Apple's public App Store ranking for Vietnam and covers iPhone only, not Android. One person can hold several social media identities, so the total is close to the population. DataReportal notes that some yearly changes come from platforms revising how they measure.",
            zh: '应用榜来自 Apple 公开的越南 App Store 排行榜，仅含 iPhone，不含 Android。同一人可能拥有多个社交身份，因此总数接近人口。DataReportal 指出，部分年度变化源于平台调整统计口径。',
          })}
        </p>
        <ul className="space-y-1">
          {SOCIAL_SOURCES.map((s) => (
            <li key={s.url}>
              <a href={s.url} target="_blank" rel="noopener noreferrer" className="underline hover:text-brand-600">{tx(s.name)}</a>{' '}
              ({formatDay(s.published, lang)})
            </li>
          ))}
          <li>
            <a href="https://apps.apple.com/vn/charts/iphone" target="_blank" rel="noopener noreferrer" className="underline hover:text-brand-600">
              {tx({ vi: 'Bảng xếp hạng App Store Việt Nam', en: 'App Store charts, Vietnam', zh: 'App Store 越南排行榜' })}
            </a>
          </li>
          {charts.status === 'ready' && charts.data.videos && (
            <li>
              {tx({ vi: 'Video: YouTube. Xem ', en: 'Videos: YouTube. See the ', zh: '视频：YouTube。参见 ' })}
              <a href="https://www.youtube.com/t/terms" target="_blank" rel="noopener noreferrer" className="underline hover:text-brand-600">
                {tx({ vi: 'Điều khoản dịch vụ của YouTube', en: 'YouTube Terms of Service', zh: 'YouTube 服务条款' })}
              </a>
            </li>
          )}
        </ul>
      </section>
    </MarketShell>
  );
};
