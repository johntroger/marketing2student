import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from '../i18n';
import { DataStamp, MarketShell, Panel } from '../components/market/MarketShell';
import {
  CategoryLeadersTable,
  EcommerceKpis,
  GmvByQuarterChart,
  PriceSegmentChart,
  TopCategoriesChart,
} from '../components/market/EcommerceCharts';
import { ECOMMERCE_KPIS, ECOMMERCE_META, ECOMMERCE_SOURCES, FASTEST_CATEGORY } from '../services/market/ecommerce';
import { formatChange, formatDay, formatNumber, formatQuarter } from '../services/market/format';

const KEYWORDS = ['thương mại điện tử việt nam 2026', 'doanh số shopee tiktok shop', 'thị phần sàn thương mại điện tử', 'vietnam ecommerce gmv'];

export const MarketEcommercePage: React.FC = () => {
  const { lang, tx } = useTranslation();
  const period = formatQuarter(ECOMMERCE_META.period.quarter, ECOMMERCE_META.period.year, lang);
  const { gmv, units, mall, nineMonthGmv } = ECOMMERCE_KPIS;
  const valuePerUnit = Math.round((gmv.value * 1e12) / (units.value * 1e6) / 1000) * 1000;
  const num = (value: number, digits?: number) => formatNumber(value, lang, digits);

  return (
    <MarketShell
      page="ecommerce"
      title={tx({ vi: 'Thương mại điện tử Việt Nam', en: 'E-commerce in Vietnam', zh: '越南电子商务' })}
      intro={tx({
        vi: 'Doanh số, ngành hàng và cạnh tranh giữa Shopee, TikTok Shop, Lazada, Tiki, cập nhật theo quý.',
        en: 'Sales, categories and competition across Shopee, TikTok Shop, Lazada and Tiki, updated every quarter.',
        zh: 'Shopee、TikTok Shop、Lazada 与 Tiki 的销售额、品类与竞争格局，每季度更新。',
      })}
      seoTitle={tx({
        vi: `Thương mại điện tử Việt Nam ${period}: doanh số, thị phần`,
        en: `Vietnam E-commerce ${period}: GMV and Platform Competition`,
        zh: `越南电商 ${period}：GMV 与平台竞争`,
      })}
      seoDescription={tx({
        vi: `Doanh số 4 sàn ${period} đạt ${num(gmv.value)} nghìn tỷ đồng, ${formatChange(gmv.change, lang)} so với cùng kỳ. Xem ngành hàng, mức giá và cạnh tranh giữa Shopee và TikTok Shop.`,
        en: `GMV across four platforms reached VND ${num(gmv.value)} trillion in ${period}, ${formatChange(gmv.change, lang)} year on year. See categories, price bands and Shopee vs TikTok Shop.`,
        zh: `${period}四大平台 GMV 达 ${num(gmv.value)} 万亿越南盾，同比 ${formatChange(gmv.change, lang)}。查看品类、价格带及 Shopee 与 TikTok Shop 的竞争。`,
      })}
      keywords={KEYWORDS}
    >
      <DataStamp
        items={[
          { label: tx({ vi: 'Kỳ dữ liệu', en: 'Period', zh: '统计周期' }), value: period },
          { label: tx({ vi: 'Đối chiếu nguồn', en: 'Checked', zh: '核对日期' }), value: formatDay(ECOMMERCE_META.verifiedAt, lang) },
          { label: tx({ vi: 'Kỳ tiếp theo', en: 'Next update', zh: '下次更新' }), value: tx(ECOMMERCE_META.nextUpdate) },
          { label: tx({ vi: 'Nguồn', en: 'Source', zh: '来源' }), value: 'metric.vn' },
        ]}
      />

      <EcommerceKpis />

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <Panel
          title={tx({ vi: 'Doanh số theo quý (nghìn tỷ đồng)', en: 'GMV by quarter (trillion VND)', zh: '每季度 GMV（万亿越南盾）' })}
          note={tx({
            vi: `9 tháng đầu năm 2026 đạt khoảng ${num(nineMonthGmv.value)} nghìn tỷ đồng, ${formatChange(nineMonthGmv.change, lang)} so với cùng kỳ.`,
            en: `The first nine months of 2026 reached about VND ${num(nineMonthGmv.value)} trillion, ${formatChange(nineMonthGmv.change, lang)} year on year.`,
            zh: `2026 年前九个月约 ${num(nineMonthGmv.value)} 万亿越南盾，同比 ${formatChange(nineMonthGmv.change, lang)}。`,
          })}
        >
          <GmvByQuarterChart />
        </Panel>
        <Panel
          title={tx({ vi: 'Tỷ trọng doanh số theo mức giá', en: 'Share of GMV by price band', zh: '各价格带 GMV 占比' })}
          note={tx({
            vi: 'Người mua chuyển dần sang sản phẩm giá cao hơn.',
            en: 'Buyers are moving toward higher-priced products.',
            zh: '消费者正转向更高价位的商品。',
          })}
        >
          <PriceSegmentChart />
        </Panel>
        <Panel
          title={tx({
            vi: `Ngành hàng lớn nhất ${period} (nghìn tỷ đồng)`,
            en: `Largest categories, ${period} (trillion VND)`,
            zh: `${period}最大品类（万亿越南盾）`,
          })}
          note={tx({
            vi: `Tăng nhanh nhất là ${FASTEST_CATEGORY.label.vi}: ${formatChange(FASTEST_CATEGORY.change, lang)} so với cùng kỳ.`,
            en: `Fastest growing: ${FASTEST_CATEGORY.label.en}, ${formatChange(FASTEST_CATEGORY.change, lang)} year on year.`,
            zh: `增长最快的是${FASTEST_CATEGORY.label.zh}：同比 ${formatChange(FASTEST_CATEGORY.change, lang)}。`,
          })}
        >
          <TopCategoriesChart />
        </Panel>
        <Panel
          title={tx({ vi: 'Sàn nào mạnh ở ngành nào', en: 'Which platform leads where', zh: '各品类领先平台' })}
          note={tx({
            vi: 'Tỷ trọng doanh số của sàn dẫn đầu trong từng ngành hàng.',
            en: "The leading platform's share of GMV in each category.",
            zh: '领先平台在各品类 GMV 中的占比。',
          })}
        >
          <CategoryLeadersTable />
        </Panel>
      </div>

      <Panel title={tx({ vi: 'Ý nghĩa với người làm marketing', en: 'What this means for marketers', zh: '对营销人的启示' })} className="max-w-4xl">
        <ul className="list-disc pl-5 space-y-2 text-sm text-ink-700 leading-relaxed">
          <li>
            {tx({
              vi: `Doanh số tăng ${num(gmv.change)}% nhưng số sản phẩm chỉ tăng ${num(units.change)}%: tăng trưởng đến chủ yếu từ giá trị mỗi sản phẩm. Trung bình khoảng ${num(valuePerUnit)} đồng mỗi sản phẩm (Marketing2Student tính từ doanh số chia sản lượng).`,
              en: `GMV grew ${num(gmv.change)}% while units grew only ${num(units.change)}%, so most growth came from value per item: about VND ${num(valuePerUnit)} on average (calculated by Marketing2Student as GMV divided by units).`,
              zh: `GMV 增长 ${num(gmv.change)}%，而件数仅增长 ${num(units.change)}%，增长主要来自单件价值：平均约 ${num(valuePerUnit)} 越南盾（由 Marketing2Student 以 GMV 除以件数计算）。`,
            })}
          </li>
          <li>
            {tx({
              vi: `Shop Mall chỉ chiếm ${num(mall.shopShare, 2)}% số gian hàng nhưng mang về ${num(mall.gmvShare)}% doanh số trên Shopee và TikTok Shop. Uy tín thương hiệu là lợi thế rõ rệt.`,
              en: `Mall shops are just ${num(mall.shopShare, 2)}% of stores yet bring in ${num(mall.gmvShare)}% of GMV on Shopee and TikTok Shop. Brand trust is a clear advantage.`,
              zh: `Mall 店铺仅占店铺数的 ${num(mall.shopShare, 2)}%，却贡献了 Shopee 与 TikTok Shop ${num(mall.gmvShare)}% 的 GMV，品牌信任优势明显。`,
            })}
          </li>
          <li>
            {tx({
              vi: 'Chọn sàn theo ngành hàng: thời trang nghiêng về TikTok Shop, điện thoại và đồ gia dụng nghiêng về Shopee.',
              en: 'Pick platforms by category: fashion leans to TikTok Shop, phones and appliances to Shopee.',
              zh: '按品类选择平台：时尚偏向 TikTok Shop，手机与家电偏向 Shopee。',
            })}
          </li>
        </ul>
        <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-bold text-brand-700">
          <Link to="/mo-phong-marketing/san-tmdt-livestream" className="hover:underline">
            {tx({ vi: 'Thực hành bán hàng trên sàn & livestream', en: 'Practise marketplace & livestream selling', zh: '平台与直播销售实践' })}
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
            vi: 'Doanh số (GMV) là tổng giá trị hàng bán qua Shopee, TikTok Shop, Lazada và Tiki do metric.vn ước tính, không phải doanh thu của các sàn. Số liệu được trích để phục vụ học tập. Metric chưa công bố rộng rãi thị phần chính xác từng sàn trong các nguồn dưới đây nên trang không nêu con số này.',
            en: 'GMV is the total value of goods sold on Shopee, TikTok Shop, Lazada and Tiki as estimated by metric.vn, not platform revenue. Figures are cited for educational use. The sources below do not give exact shares for each platform, so none are shown here.',
            zh: 'GMV 为 metric.vn 估算的 Shopee、TikTok Shop、Lazada 与 Tiki 商品销售总额，并非平台营收。数据仅供学习引用。以下来源未公布各平台的准确份额，因此本页不列出。',
          })}
        </p>
        <ul className="space-y-1">
          {ECOMMERCE_SOURCES.map((s) => (
            <li key={s.url}>
              <a href={s.url} target="_blank" rel="noopener noreferrer" className="underline hover:text-brand-600">
                {tx(s.name)}
              </a>{' '}
              ({formatDay(s.published, lang)})
            </li>
          ))}
        </ul>
      </section>
    </MarketShell>
  );
};
