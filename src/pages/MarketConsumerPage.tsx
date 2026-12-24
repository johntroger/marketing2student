import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from '../i18n';
import { DataStamp, MarketShell, Panel } from '../components/market/MarketShell';
import { ConsumerKpis, consumerPeriod, RetailByMonthChart, RetailGroupsTable } from '../components/market/ConsumerCharts';
import {
  CONSUMER_KPIS,
  CONSUMER_META,
  CONSUMER_SOURCES,
  RETAIL_BY_MONTH,
  RETAIL_GROUPS,
  RETAIL_YTD,
} from '../services/market/consumer';
import { formatChange, formatDay, formatMillions, formatNumber } from '../services/market/format';

const KEYWORDS = ['tổng mức bán lẻ hàng hóa', 'sức mua người tiêu dùng việt nam 2026', 'doanh thu dịch vụ tiêu dùng', 'vietnam retail sales'];

export const MarketConsumerPage: React.FC = () => {
  const { lang, tx } = useTranslation();
  const period = consumerPeriod(lang);
  const inText = lang === 'vi' ? period.toLowerCase() : period;
  const months = CONSUMER_META.period.month;
  const latest = RETAIL_BY_MONTH[RETAIL_BY_MONTH.length - 1];
  const group = (id: string) => formatChange(RETAIL_GROUPS.find((g) => g.id === id)?.change ?? 0, lang);
  const num = (value: number, digits = 1) => formatNumber(value, lang, digits);
  const { visitors } = CONSUMER_KPIS;

  return (
    <MarketShell
      page="consumer"
      title={tx({ vi: 'Sức mua người tiêu dùng Việt Nam', en: 'Consumer spending in Vietnam', zh: '越南消费者购买力' })}
      intro={tx({
        vi: 'Người Việt chi bao nhiêu cho hàng hóa, ăn uống và du lịch, cập nhật mỗi tháng theo số liệu Cục Thống kê.',
        en: 'How much people spend on goods, dining and travel, updated monthly from official statistics.',
        zh: '越南人在商品、餐饮与旅游上的支出，依据官方统计每月更新。',
      })}
      seoTitle={tx({
        vi: `Tổng mức bán lẻ ${inText}: sức mua người Việt`,
        en: `Vietnam Retail Sales, ${inText}: Consumer Spending`,
        zh: `越南零售总额 ${inText}：消费者购买力`,
      })}
      seoDescription={tx({
        vi: `Bán lẻ và dịch vụ tiêu dùng ${inText} đạt ${num(latest.value)} nghìn tỷ đồng, ${formatChange(latest.yoy, lang)} so với cùng kỳ. Xem từng tháng, từng nhóm chi tiêu và ý nghĩa với người làm marketing.`,
        en: `Retail and consumer services reached VND ${num(latest.value)} trillion in ${inText}, ${formatChange(latest.yoy, lang)} year on year. See each month, spending group and what it means for marketers.`,
        zh: `${inText}零售与消费服务达 ${num(latest.value)} 万亿越南盾，同比 ${formatChange(latest.yoy, lang)}。查看逐月数据、支出类别及对营销人的启示。`,
      })}
      keywords={KEYWORDS}
    >
      <DataStamp
        items={[
          { label: tx({ vi: 'Kỳ dữ liệu', en: 'Period', zh: '统计周期' }), value: period },
          { label: tx({ vi: 'Đối chiếu nguồn', en: 'Checked', zh: '核对日期' }), value: formatDay(CONSUMER_META.verifiedAt, lang) },
          { label: tx({ vi: 'Kỳ tiếp theo', en: 'Next update', zh: '下次更新' }), value: tx(CONSUMER_META.nextUpdate) },
          { label: tx({ vi: 'Nguồn', en: 'Source', zh: '来源' }), value: tx({ vi: 'Cục Thống kê', en: 'National Statistics Office', zh: '越南国家统计局' }) },
        ]}
      />

      <ConsumerKpis />

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 items-start">
        <Panel
          title={tx({
            vi: 'Bán lẻ và dịch vụ tiêu dùng theo tháng (nghìn tỷ đồng)',
            en: 'Retail and consumer services by month (trillion VND)',
            zh: '每月零售与消费服务总额（万亿越南盾）',
          })}
          note={tx({
            vi: 'Số ước tính công bố lần đầu của từng tháng. Tháng trước thường được chỉnh lại sau đó, nên mức tăng công bố có thể khác khi tự chia hai con số.',
            en: 'First estimates published for each month. Earlier months are often revised later, so published growth can differ from dividing the two figures.',
            zh: '各月首次公布的估算值。此前月份常被修订，因此公布的增幅可能与直接相除的结果不同。',
          })}
        >
          <RetailByMonthChart />
        </Panel>
        <Panel
          title={tx({
            vi: `Tiền chi vào đâu trong ${months} tháng (nghìn tỷ đồng)`,
            en: `Where the money went, first ${months} months (trillion VND)`,
            zh: `前 ${months} 个月支出去向（万亿越南盾）`,
          })}
          note={tx({
            vi: `Tổng ${num(RETAIL_YTD.value)} nghìn tỷ đồng, ${formatChange(RETAIL_YTD.change, lang)} so với cùng kỳ. Tỷ trọng do Marketing2Student tính.`,
            en: `VND ${num(RETAIL_YTD.value)} trillion in total, ${formatChange(RETAIL_YTD.change, lang)} year on year. Shares calculated by Marketing2Student.`,
            zh: `总额 ${num(RETAIL_YTD.value)} 万亿越南盾，同比 ${formatChange(RETAIL_YTD.change, lang)}。占比由 Marketing2Student 计算。`,
          })}
        >
          <RetailGroupsTable />
        </Panel>
      </div>

      <Panel title={tx({ vi: 'Ý nghĩa với người làm marketing', en: 'What this means for marketers', zh: '对营销人的启示' })} className="max-w-4xl">
        <ul className="list-disc pl-5 space-y-2 text-sm text-ink-700 leading-relaxed">
          <li>
            {tx({
              vi: `Doanh thu của bạn tăng dưới ${num(RETAIL_YTD.change)}% nghĩa là đang chậm hơn thị trường chung. Hãy so theo giá trị trước, rồi so theo mức tăng thực ${num(RETAIL_YTD.realChange)}% để biết có bán được nhiều hàng hơn không.`,
              en: `If your revenue grew less than ${num(RETAIL_YTD.change)}%, you are growing slower than the overall market. Compare value first, then the ${num(RETAIL_YTD.realChange)}% real growth to see whether you actually sold more.`,
              zh: `若您的营收增幅低于 ${num(RETAIL_YTD.change)}%，说明增速落后于整体市场。先比较金额，再对照 ${num(RETAIL_YTD.realChange)}% 的实际增长，判断销量是否真正提升。`,
            })}
          </li>
          <li>
            {tx({
              vi: `Chi tiêu cho trải nghiệm tăng nhanh hơn mua hàng: du lịch ${group('travel')}, lưu trú và ăn uống ${group('catering')}, trong khi hàng hóa ${group('goods')}.`,
              en: `Spending on experiences grew faster than on goods: travel ${group('travel')}, accommodation and dining ${group('catering')}, against ${group('goods')} for goods.`,
              zh: `体验型消费增速快于商品：旅游 ${group('travel')}，住宿与餐饮 ${group('catering')}，而商品为 ${group('goods')}。`,
            })}
          </li>
          <li>
            {tx({
              vi: `Khách quốc tế đạt ${formatMillions(visitors.ytd, lang)} lượt trong ${months} tháng (${formatChange(visitors.ytdChange, lang)}). Thương hiệu ở điểm du lịch nên có nội dung tiếng Anh và tiếng Trung.`,
              en: `International visitors reached ${formatMillions(visitors.ytd, lang)} in ${months} months (${formatChange(visitors.ytdChange, lang)}). Brands in tourist areas should offer content in English and Chinese.`,
              zh: `前 ${months} 个月国际游客达 ${formatMillions(visitors.ytd, lang)}人次（${formatChange(visitors.ytdChange, lang)}）。旅游区品牌应提供英文与中文内容。`,
            })}
          </li>
        </ul>
        <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-bold text-brand-700">
          <Link to="/thi-truong/thuong-mai-dien-tu" className="hover:underline">
            {tx({ vi: 'Số liệu thương mại điện tử', en: 'E-commerce data', zh: '电商数据' })}
          </Link>
          <Link to="/category/nghien-cuu-thi-truong" className="hover:underline">
            {tx({ vi: 'Bài viết nghiên cứu thị trường', en: 'Market research articles', zh: '市场研究文章' })}
          </Link>
        </div>
      </Panel>

      <section className="max-w-4xl space-y-2 text-xs text-ink-600 leading-relaxed">
        <h2 className="text-sm font-extrabold text-ink-900">{tx({ vi: 'Nguồn và cách đọc', en: 'Sources and notes', zh: '来源与说明' })}</h2>
        <p>
          {tx({
            vi: 'Tổng mức gồm bán lẻ hàng hóa, lưu trú, ăn uống, du lịch lữ hành và dịch vụ tiêu dùng khác, tính theo giá hiện hành. Đây là số chung cho cả nước, không tách theo độ tuổi hay thu nhập.',
            en: 'The total covers retail goods, accommodation, dining, travel and other consumer services at current prices. It is a national figure and is not split by age or income.',
            zh: '总额包括商品零售、住宿、餐饮、旅行社及其他消费服务，按现价计算。该数据为全国总量，未按年龄或收入细分。',
          })}
        </p>
        <ul className="space-y-1">
          {CONSUMER_SOURCES.map((s) => (
            <li key={s.url}>
              <a href={s.url} target="_blank" rel="noopener noreferrer" className="underline hover:text-brand-600">{tx(s.name)}</a>{' '}
              ({formatDay(s.published, lang)})
            </li>
          ))}
        </ul>
      </section>
    </MarketShell>
  );
};
