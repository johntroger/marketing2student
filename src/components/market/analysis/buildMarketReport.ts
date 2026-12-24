import { divergingBars } from '../../sim/report/charts';
import type { Block, Cell, Finding, SimReportDoc } from '../../sim/report/types';
import { simL, simLocale } from '../../sim/simText';
import { getLanguage, tx } from '../../../i18n/i18nService';
import { fmtM } from '../../sim/budget/format';
import { formatChange, formatDay, formatMonth, formatNumber, formatQuarter } from '../../../services/market/format';
import { CONSUMER_META, CONSUMER_SOURCES, RETAIL_YTD } from '../../../services/market/consumer';
import { ECOMMERCE_META, ECOMMERCE_SOURCES } from '../../../services/market/ecommerce';
import { SOCIAL_META, SOCIAL_SOURCES } from '../../../services/market/social';
import { verdict, type Analysis } from '../../../services/market/analysis/model';
import { ageLabel, ASSUMPTION_LABEL, CERTAINTY_LABEL, GENDER_LABEL, GOAL_LABEL, SALES_LABEL } from './labels';

type Swot = 's' | 'w' | 'o' | 't';
interface Insight extends Finding {
  swot: Swot;
}

const n = (v: number, d = 1) => formatNumber(v, getLanguage(), d);
const pc = (v: number, d = 1) => `${n(v, d)}%`;
const ch = (v: number) => formatChange(v, getLanguage());
const dong = (v: number) => simL(`${n(v, 0)} đồng`, `VND ${n(v, 0)}`, `${n(v, 0)} 越南盾`);
const money = (m: number): Cell => ({ n: Math.round(m * 100) / 100, s: fmtM(m, 1) });
const low = (s: string) => (getLanguage() === 'zh' ? s : s.charAt(0).toLowerCase() + s.slice(1));

function insights(a: Analysis): Insight[] {
  const out: Insight[] = [];
  const i = a.input;
  const chance = a.simulation.profitChance;
  const s = a.simulation;
  const needShare = a.sensitivity.find((x) => x.id === 'share')!;
  const be = simL('Phân tích hòa vốn', 'Break-even analysis', '盈亏平衡分析');

  out.push({
    swot: chance >= 70 ? 's' : 'w',
    tone: chance >= 70 ? 'good' : chance >= 40 ? 'warn' : 'bad',
    title: simL(`Khả năng có lãi năm đầu: ${pc(chance, 0)}`, `Chance of a first-year profit: ${pc(chance, 0)}`, `首年盈利概率：${pc(chance, 0)}`),
    evidence: simL(
      `Trong ${n(s.runs, 0)} lần chạy thử, lãi ròng phổ biến từ ${fmtM(s.net.p10, 1)} đến ${fmtM(s.net.p90, 1)}. Để hòa vốn cần thị phần ${pc(needShare.required, 2)}, bạn đang đặt ${pc(needShare.value, 2)}.`,
      `Across ${n(s.runs, 0)} runs, net profit mostly falls between ${fmtM(s.net.p10, 1)} and ${fmtM(s.net.p90, 1)}. Break-even needs a ${pc(needShare.required, 2)} share; you assumed ${pc(needShare.value, 2)}.`,
      `在 ${n(s.runs, 0)} 次模拟中，净利润大多介于 ${fmtM(s.net.p10, 1)} 与 ${fmtM(s.net.p90, 1)} 之间。盈亏平衡需 ${pc(needShare.required, 2)} 份额，您假设为 ${pc(needShare.value, 2)}。`,
    ),
    action:
      chance >= 70
        ? undefined
        : simL('Giảm chi phí cố định, tăng lãi gộp hoặc tăng số lần mua lại trước khi tăng ngân sách quảng cáo.', 'Cut fixed cost, lift margin or increase repeat purchases before raising ad spend.', '在增加广告预算前，先降低固定成本、提高毛利或复购次数。'),
    theory: be,
  });

  const ratio = a.maxCac / a.cac;
  out.push({
    swot: ratio >= 3 ? 's' : 'w',
    tone: ratio >= 3 ? 'good' : ratio >= 1 ? 'warn' : 'bad',
    title:
      ratio >= 1
        ? simL('Chi phí có một khách thấp hơn lãi gộp khách mang lại', 'Acquisition cost is below gross profit per customer', '获客成本低于单客毛利')
        : simL('Chi phí có một khách cao hơn lãi gộp khách mang lại', 'Acquisition cost exceeds gross profit per customer', '获客成本高于单客毛利'),
    evidence: simL(
      `Ngân sách chia cho số khách dự kiến là ${dong(a.cac)} mỗi khách. Mỗi khách mang lại ${dong(a.maxCac)} lãi gộp trong năm đầu, gấp ${n(ratio)} lần.`,
      `Budget divided by expected customers is ${dong(a.cac)} each. A customer brings ${dong(a.maxCac)} gross profit in year one, ${n(ratio)} times that.`,
      `预算除以预计客户数为每人 ${dong(a.cac)}。每位客户首年贡献毛利 ${dong(a.maxCac)}，为其 ${n(ratio)} 倍。`,
    ),
    action:
      ratio >= 3
        ? undefined
        : simL(`Khi chạy quảng cáo, dừng nhóm có chi phí mỗi khách vượt ${dong(a.maxCac)}. Mốc an toàn thường dùng là lãi gộp gấp 3 lần chi phí.`, `When running ads, stop any group costing more than ${dong(a.maxCac)} per customer. A common safety mark is gross profit of three times cost.`, `投放广告时，停止单客成本超过 ${dong(a.maxCac)} 的组别。常用安全线为毛利达到成本的 3 倍。`),
    theory: simL('Giá trị khách hàng so với chi phí có khách (LTV:CAC)', 'Customer value to acquisition cost (LTV:CAC)', '客户价值与获客成本之比（LTV:CAC）'),
  });

  const riskiest = a.sensitivity[0];
  const label = tx(ASSUMPTION_LABEL[riskiest.id]);
  if (riskiest.certainty !== 'measured') {
    out.push({
      swot: 'w',
      tone: 'warn',
      title: simL(`Giả định cần kiểm chứng trước: ${low(label)}`, `Assumption to validate first: ${low(label)}`, `首先需验证的假设：${label}`),
      evidence: simL(
        `Trong khoảng dao động bạn chọn, riêng yếu tố này làm lãi ròng thay đổi ${fmtM(riskiest.upM - riskiest.downM, 1)}, nhiều nhất trong bốn giả định.`,
        `Within the range you chose, this factor alone moves net profit by ${fmtM(riskiest.upM - riskiest.downM, 1)}, the most of the four assumptions.`,
        `在您选定的波动范围内，仅此因素就使净利润变动 ${fmtM(riskiest.upM - riskiest.downM, 1)}，为四项假设中最大。`,
      ),
      action: validation(a, riskiest.id),
      theory: simL('Phân tích độ nhạy', 'Sensitivity analysis', '敏感性分析'),
    });
  }

  const growthName = a.benchmark === a.onlineGrowth ? (i.industry === 'grocery' ? simL('bách hóa & thực phẩm trên sàn', 'grocery and food on marketplaces', '平台日用百货与食品') : simL('thương mại điện tử', 'e-commerce', '电商')) : low(tx(a.group.label));
  if (a.shareShift !== null) {
    const up = a.shareShift >= 0;
    out.push({
      swot: up ? 's' : 'w',
      tone: up ? 'good' : 'bad',
      title: up ? simL('Bạn đang tăng nhanh hơn thị trường', 'You are growing faster than the market', '您的增速高于市场') : simL('Bạn đang tăng chậm hơn thị trường', 'You are growing slower than the market', '您的增速低于市场'),
      evidence: simL(
        `Doanh thu của bạn ${ch(i.growth!)}, mốc ${growthName} ${ch(a.benchmark)}. Phần thị trường của bạn thay đổi tương đối khoảng ${ch(a.shareShift)}.`,
        `Your revenue changed ${ch(i.growth!)} against ${ch(a.benchmark)} for ${growthName}. Your slice of the market moved by roughly ${ch(a.shareShift)} in relative terms.`,
        `您的营收变化 ${ch(i.growth!)}，${growthName}基准为 ${ch(a.benchmark)}。您的市场份额相对变动约 ${ch(a.shareShift)}。`,
      ),
      action: up ? undefined : simL('Xem lại kênh và sản phẩm nào đang giảm trước khi thêm sản phẩm mới.', 'Find which channels and products are slipping before adding new ones.', '先找出下滑的渠道与产品，再考虑新增。'),
      theory: simL('Tăng trưởng so với thị trường', 'Growth against the market', '相对市场增长'),
    });
  }
  const lang = getLanguage();
  const quarter = formatQuarter(ECOMMERCE_META.period.quarter, ECOMMERCE_META.period.year, lang);
  const months = CONSUMER_META.period.month;
  const year = CONSUMER_META.period.year;
  const since =
    a.benchmark === a.onlineGrowth
      ? simL(`So sánh ${low(quarter)} với cùng kỳ, theo Metric.`, `${quarter} against a year earlier, per Metric.`, `${quarter}同比，来源 Metric。`)
      : simL(`So sánh ${months} tháng đầu năm ${year} với cùng kỳ, theo Cục Thống kê.`, `First ${months} months of ${year} against a year earlier, per the National Statistics Office.`, `${year} 年前 ${months} 个月同比，来源越南国家统计局。`);
  out.push({
    swot: 'o',
    tone: 'good',
    title: simL(`Thị trường ${growthName} đang tăng ${pc(a.benchmark)}`, `The ${growthName} market is growing ${pc(a.benchmark)}`, `${growthName}市场增长 ${pc(a.benchmark)}`),
    evidence: simL(
      `${since} Tính chung bán lẻ và dịch vụ tiêu dùng, sau khi loại trừ tăng giá vẫn tăng ${pc(RETAIL_YTD.realChange)}, cao hơn mức ${pc(RETAIL_YTD.realChangeBefore)} của cùng kỳ.`,
      `${since} Total retail and consumer services still grew ${pc(RETAIL_YTD.realChange)} after removing price rises, above ${pc(RETAIL_YTD.realChangeBefore)} a year earlier.`,
      `${since}零售与消费服务整体在剔除涨价后仍增长 ${pc(RETAIL_YTD.realChange)}，高于去年同期的 ${pc(RETAIL_YTD.realChangeBefore)}。`,
    ),
  });

  if (a.band) {
    const d = a.band.now - a.band.before;
    out.push({
      swot: d >= 0 ? 'o' : 't',
      tone: d >= 0 ? 'good' : 'warn',
      title: d >= 0 ? simL('Mức giá của bạn thuộc nhóm đang mở rộng', 'Your price sits in a growing band', '您的价位属于扩大中的价格带') : simL('Mức giá của bạn thuộc nhóm đang thu hẹp', 'Your price sits in a shrinking band', '您的价位属于收缩中的价格带'),
      evidence: simL(
        `Nhóm ${low(a.band.label.vi)} chiếm ${pc(a.band.now)} doanh số 4 sàn, cùng kỳ năm trước ${pc(a.band.before)}.`,
        `The ${low(a.band.label.en).replace('vND', 'VND')} band holds ${pc(a.band.now)} of GMV on four platforms, against ${pc(a.band.before)} a year earlier.`,
        `${a.band.label.zh}价格带占四大平台 GMV 的 ${pc(a.band.now)}，去年同期为 ${pc(a.band.before)}。`,
      ),
      action: d >= 0 ? undefined : simL('Thử gộp combo hoặc thêm phiên bản giá cao hơn để nâng giá trị đơn.', 'Test bundles or a higher-priced version to lift order value.', '尝试组合套装或更高价版本以提升客单价。'),
    });
  }

  if (a.priceIndex !== null) {
    const x = a.priceIndex;
    const gap = pc(Math.abs(x - 1) * 100, 0);
    const near = x >= 0.9 && x <= 1.1;
    out.push({
      swot: x > 1.1 ? 'w' : 's',
      tone: x > 1.1 ? 'warn' : 'good',
      title: near
        ? simL('Giá ngang mặt bằng đối thủ', 'Price is in line with competitors', '价格与竞争对手持平')
        : x > 1
          ? simL(`Giá cao hơn mặt bằng đối thủ ${gap}`, `Price is ${gap} above competitors`, `价格高于竞争对手 ${gap}`)
          : simL(`Giá thấp hơn mặt bằng đối thủ ${gap}`, `Price is ${gap} below competitors`, `价格低于竞争对手 ${gap}`),
      evidence: simL(`So với trung vị của ${a.prices.length} mức giá bạn nhập.`, `Compared with the median of the ${a.prices.length} prices you entered.`, `与您输入的 ${a.prices.length} 个价格的中位数相比。`),
      action:
        x > 1.1
          ? simL('Nêu rõ lý do đáng trả thêm: chất lượng, bảo hành, dịch vụ hoặc bằng chứng từ khách cũ.', 'Make the reason to pay more explicit: quality, warranty, service or customer proof.', '清楚说明溢价理由：品质、保修、服务或客户评价。')
          : x < 0.9
            ? simL('Kiểm tra xem có thể tăng giá nhẹ mà không mất đơn, vì giá thấp ăn vào lãi gộp.', 'Check whether a small price rise keeps orders, since low prices eat into margin.', '测试小幅提价是否影响订单，因为低价会侵蚀毛利。')
            : undefined,
      theory: simL('Định giá theo cạnh tranh', 'Competition-based pricing', '竞争导向定价'),
    });
  }

  if (a.hhi) {
    const { low: lo, high: hi } = a.hhi;
    const tight = lo > 1800;
    const open = hi < 1000;
    out.push({
      swot: open ? 'o' : 't',
      tone: tight ? 'bad' : open ? 'good' : 'warn',
      title: tight ? simL('Thị trường tập trung cao vào vài đối thủ', 'The market is highly concentrated', '市场高度集中') : open ? simL('Thị trường còn phân tán', 'The market is fragmented', '市场较为分散') : simL('Mức tập trung của thị trường: trung bình hoặc chưa đủ dữ liệu', 'Market concentration: moderate or not enough data', '市场集中度：中等或数据不足'),
      evidence: simL(
        `Chỉ số HHI từ ${n(lo, 0)} đến ${n(hi, 0)} (tính từ ${pc(a.hhi.known, 0)} thị phần bạn nhập; dưới 1.000 là phân tán, trên 1.800 là tập trung cao).`,
        `HHI between ${n(lo, 0)} and ${n(hi, 0)} (from the ${pc(a.hhi.known, 0)} of share you entered; below 1,000 is fragmented, above 1,800 highly concentrated).`,
        `HHI 介于 ${n(lo, 0)} 与 ${n(hi, 0)} 之间（基于您输入的 ${pc(a.hhi.known, 0)} 份额；低于 1,000 为分散，高于 1,800 为高度集中）。`,
      ),
      action: tight ? simL('Chọn một nhóm khách hẹp mà đối thủ lớn chưa phục vụ tốt, thay vì đối đầu trên toàn thị trường.', 'Pick a narrow segment the big players serve poorly instead of competing across the market.', '选择大企业服务不足的细分人群，而非全面竞争。') : undefined,
      theory: simL('Chỉ số tập trung Herfindahl–Hirschman (HHI)', 'Herfindahl–Hirschman Index (HHI)', '赫芬达尔–赫希曼指数（HHI）'),
    });
  }

  if (a.leader) {
    out.push({
      swot: 'o',
      tone: 'plain',
      title: simL(`${a.leader.platform} dẫn đầu ngành ${low(a.leader.label.vi)}`, `${a.leader.platform} leads in ${low(a.leader.label.en)}`, `${a.leader.platform} 领先${a.leader.label.zh}品类`),
      evidence: simL(`Sàn này chiếm ${pc(a.leader.share)} doanh số ngành trên 4 sàn.`, `It holds ${pc(a.leader.share)} of category GMV across four platforms.`, `占该品类四大平台 GMV 的 ${pc(a.leader.share)}。`),
      action: simL(`Mở gian hàng trên ${a.leader.platform} trước, sàn còn lại sau.`, `Open on ${a.leader.platform} first and the other platform later.`, `先在 ${a.leader.platform} 开店，再拓展其他平台。`),
    });
  }
  if (a.categoryYearM && a.base.tamM > a.categoryYearM) {
    out.push({
      swot: 't',
      tone: 'warn',
      title: simL('Quy mô tính ra lớn hơn doanh số ngành trên sàn', 'Your market size exceeds category GMV on marketplaces', '测算规模大于平台品类 GMV'),
      evidence: simL(
        `Tổng thị trường theo giả định là ${fmtM(a.base.tamM, 1)}, trong khi doanh số ngành trên 4 sàn quy năm khoảng ${fmtM(a.categoryYearM, 1)}.`,
        `Your assumed total market is ${fmtM(a.base.tamM, 1)}, while annualised category GMV on four platforms is about ${fmtM(a.categoryYearM, 1)}.`,
        `按假设测算的总市场为 ${fmtM(a.base.tamM, 1)}，而四大平台该品类年化 GMV 约 ${fmtM(a.categoryYearM, 1)}。`,
      ),
      action: simL('Xem lại tỷ lệ có nhu cầu và số lần mua, vì có thể đang đặt quá cao.', 'Recheck the share with the need and purchase frequency; they may be too high.', '请复核需求占比与购买频次，可能偏高。'),
      theory: simL('Đối chiếu từ trên xuống và từ dưới lên', 'Top-down and bottom-up cross-check', '自上而下与自下而上交叉验证'),
    });
  }
  if (a.trend.hits.length) {
    const h = a.trend.hits[0];
    out.push({
      swot: 'o',
      tone: 'good',
      title: simL('Từ khóa của bạn đang tăng trên Google', 'Your keywords are rising on Google', '您的关键词在 Google 上升'),
      evidence: simL(`“${h.keyword}” có hơn ${n(h.traffic, 0)} lượt tìm vào ngày ${formatDay(h.date, 'vi')}.`, `“${h.keyword}” had over ${n(h.traffic, 0)} searches on ${formatDay(h.date, 'en')}.`, `“${h.keyword}”在 ${formatDay(h.date, 'zh')} 搜索量超过 ${n(h.traffic, 0)}。`),
      action: simL('Làm nội dung ngắn trong 24 đến 48 giờ, vì từ khóa tăng nhanh thường giảm nhanh.', 'Publish short content within 24 to 48 hours; fast-rising terms often fade quickly.', '在 24 至 48 小时内发布短内容，快速上升的关键词往往回落也快。'),
    });
  }
  return out;
}

function validation(a: Analysis, id: Analysis['sensitivity'][number]['id']): string {
  const s = a.sensitivity.find((x) => x.id === id)!;
  switch (id) {
    case 'need':
      return simL(
        `Khảo sát ít nhất ${n(a.sampleSize, 0)} người đúng nhóm tuổi, chọn ngẫu nhiên. Kế hoạch cần ít nhất ${pc(s.required)} có nhu cầu để hòa vốn.`,
        `Survey at least ${n(a.sampleSize, 0)} randomly chosen people in the target ages. The plan needs at least ${pc(s.required)} with the need to break even.`,
        `随机调查至少 ${n(a.sampleSize, 0)} 名目标年龄人群。计划需至少 ${pc(s.required)} 有需求才能盈亏平衡。`,
      );
    case 'freq':
      return simL(
        `Lấy từ lịch sử đơn hàng, hoặc hỏi khách lần mua gần nhất. Cần ít nhất ${n(s.required)} lần mỗi năm để hòa vốn.`,
        `Take it from order history or ask customers about their last purchase. At least ${n(s.required)} purchases a year are needed to break even.`,
        `根据订单记录，或询问客户最近一次购买时间。每年至少需 ${n(s.required)} 次才能盈亏平衡。`,
      );
    case 'share':
      return simL(
        `Chạy thử với 10% ngân sách (${fmtM(a.input.budgetM * 0.1, 1)}). Tiếp tục nếu chi phí mỗi khách không quá ${dong(a.maxCac)}.`,
        `Run a pilot with 10% of the budget (${fmtM(a.input.budgetM * 0.1, 1)}). Continue if cost per customer stays at or below ${dong(a.maxCac)}.`,
        `用 10% 预算（${fmtM(a.input.budgetM * 0.1, 1)}）试投。若单客成本不超过 ${dong(a.maxCac)} 则继续。`,
      );
    case 'margin':
      return simL(
        `Lập bảng giá vốn đủ phí sàn, giao hàng, hoàn trả. Cần lãi gộp ít nhất ${pc(s.required)} để hòa vốn.`,
        `Build a full cost sheet with platform fees, delivery and returns. Gross margin of at least ${pc(s.required)} is needed to break even.`,
        `编制包含平台费、配送与退货的完整成本表。毛利率至少需 ${pc(s.required)} 才能盈亏平衡。`,
      );
  }
}

export function buildMarketReport(a: Analysis, now = new Date()): SimReportDoc {
  const lang = getLanguage();
  const i = a.input;
  const list = insights(a);
  const v = verdict(a);
  const name = i.product.trim() || tx(a.industry.label);
  const blocks: Block[] = [];
  const h = (vi: string, en: string, zh: string) => blocks.push({ t: 'h', text: simL(vi, en, zh) });
  const p = (text: string, muted = false) => blocks.push({ t: 'p', text, muted });
  const show = (id: Analysis['sensitivity'][number]['id'], x: number) => (id === 'freq' ? n(x, 2) : pc(x, 2));

  h('Tóm tắt', 'Summary', '摘要');
  blocks.push({
    t: 'finding',
    finding: {
      tone: v === 'go' ? 'good' : v === 'test' ? 'warn' : 'bad',
      title:
        v === 'go'
          ? simL('Có thể triển khai theo kế hoạch', 'Ready to proceed as planned', '可按计划推进')
          : v === 'test'
            ? simL('Nên thử nghiệm nhỏ trước khi chi hết ngân sách', 'Run a small pilot before spending the full budget', '建议先小规模试点再投入全部预算')
            : simL('Chưa nên triển khai với giả định hiện tại', 'Not ready to proceed on current assumptions', '基于当前假设暂不宜推进'),
      evidence: simL(
        `Khả năng có lãi năm đầu ${pc(a.simulation.profitChance, 0)}. Doanh thu dự kiến ${fmtM(a.base.somM, 1)}, từ khoảng ${n(a.base.customers, 0)} khách.`,
        `Chance of a first-year profit: ${pc(a.simulation.profitChance, 0)}. Expected revenue of ${fmtM(a.base.somM, 1)} from about ${n(a.base.customers, 0)} customers.`,
        `首年盈利概率 ${pc(a.simulation.profitChance, 0)}。预计营收 ${fmtM(a.base.somM, 1)}，约 ${n(a.base.customers, 0)} 位客户。`,
      ),
    },
  });
  if (a.untouched.length) {
    p(
      simL(
        `Lưu ý: ${a.untouched.map((id) => low(tx(ASSUMPTION_LABEL[id]))).join(', ')} đang dùng số ví dụ có sẵn. Hãy thay bằng số của bạn để kết luận có ý nghĩa.`,
        `Note: ${a.untouched.map((id) => low(tx(ASSUMPTION_LABEL[id]))).join(', ')} still use the example values. Replace them with your own for a meaningful conclusion.`,
        `注意：${a.untouched.map((id) => tx(ASSUMPTION_LABEL[id])).join('、')}仍为示例值，请替换为您的数据，结论才有意义。`,
      ),
    );
  }
  if (v === 'test' && a.simulation.profitChance >= 70) {
    p(
      simL(
        'Xác suất cao nhưng giả định quan trọng nhất vẫn là phỏng đoán hoặc số ví dụ, nên cần kiểm chứng trước.',
        'The odds look good, but the most important assumption is still a guess or an example value, so validate it first.',
        '概率虽高，但最关键的假设仍为猜测或示例值，应先验证。',
      ),
    );
  }
  p(simL('Mọi số tiền tính bằng đồng Việt Nam (Tr = triệu đồng, tỷ = tỷ đồng).', 'All amounts are in Vietnamese dong (M = million VND, B = billion VND).', '所有金额均为越南盾（百万 = 百万越南盾，十亿 = 十亿越南盾）。'), true);
  blocks.push({
    t: 'kpis',
    items: [
      { label: simL('Tổng thị trường (TAM)', 'Total market (TAM)', '总市场（TAM）'), value: fmtM(a.base.tamM, 1), note: simL('mỗi năm, cả nước', 'per year, nationwide', '每年，全国') },
      { label: simL('Phục vụ được (SAM)', 'Serviceable (SAM)', '可服务市场（SAM）'), value: fmtM(a.base.samM, 1), note: simL(`${pc(i.region, 0)} khách mục tiêu`, `${pc(i.region, 0)} of target customers`, `目标客户的 ${pc(i.region, 0)}`) },
      { label: simL('Có thể đạt (SOM)', 'Obtainable (SOM)', '可获得市场（SOM）'), value: fmtM(a.base.somM, 1), note: simL('doanh thu năm đầu', 'first-year revenue', '首年营收') },
      { label: simL('Lãi ròng dự kiến', 'Expected net profit', '预计净利润'), value: fmtM(a.base.netM, 1), note: simL('sau marketing và chi phí cố định', 'after marketing and fixed cost', '扣除营销与固定成本'), tone: a.base.netM >= 0 ? 'good' : 'bad' },
    ],
  });

  h('Đầu bài', 'Inputs', '输入条件');
  blocks.push({
    t: 'table',
    table: {
      title: simL('Thông tin bạn nhập', 'What you entered', '您输入的信息'),
      cols: [{ label: simL('Mục', 'Item', '项目') }, { label: simL('Giá trị', 'Value', '数值') }],
      rows: [
        [simL('Sản phẩm', 'Product', '产品'), name],
        [simL('Ngành', 'Industry', '行业'), tx(a.industry.label)],
        [simL('Kênh bán', 'Sales channel', '销售渠道'), tx(SALES_LABEL[i.sales])],
        [simL('Mục tiêu', 'Goal', '目标'), tx(GOAL_LABEL[i.goal])],
        [simL('Khách mục tiêu', 'Target customers', '目标客户'), `${i.ages.map((x) => tx(ageLabel(x))).join(', ')}; ${low(tx(GENDER_LABEL[i.gender]))}`],
        [simL('Giá bán', 'Price', '售价'), dong(i.price)],
        [simL('Ngân sách marketing một năm', 'Yearly marketing budget', '年度营销预算'), fmtM(i.budgetM, 1)],
        [simL('Chi phí cố định một năm', 'Yearly fixed cost', '年度固定成本'), fmtM(i.fixedM, 1)],
      ],
    },
  });

  h('Quy mô thị trường', 'Market size', '市场规模');
  p(
    simL(
      `Bắt đầu từ dân số, thuật toán lọc dần theo tuổi, giới tính${i.sales === 'online' ? ', tỷ lệ dùng internet' : ''}, nhu cầu, khu vực và thị phần kỳ vọng.`,
      `Starting from population, the algorithm filters by age, gender${i.sales === 'online' ? ', internet use' : ''}, need, area and expected share.`,
      `从人口出发，依次按年龄、性别${i.sales === 'online' ? '、互联网使用率' : ''}、需求、区域与预期份额筛选。`,
    ),
  );
  const people = (m: number): Cell => ({ n: Math.round(m * 1e6), s: n(m * 1e6, 0) });
  const dash = '–';
  blocks.push({
    t: 'table',
    table: {
      title: simL('Từng bước lọc', 'Step by step', '逐步筛选'),
      cols: [{ label: simL('Bước', 'Step', '步骤') }, { label: simL('Số người', 'People', '人数'), num: true }, { label: simL('Giá trị một năm', 'Yearly value', '年度金额'), num: true }],
      rows: [
        [simL('Đúng tuổi, giới tính và kênh', 'Right age, gender and channel', '符合年龄、性别与渠道'), people(a.peopleM), dash],
        [simL('Có nhu cầu (TAM)', 'Have the need (TAM)', '有需求（TAM）'), people(a.base.buyersM), money(a.base.tamM)],
        [simL('Trong khu vực phục vụ (SAM)', 'In your area (SAM)', '服务区域内（SAM）'), people(a.base.buyersM * (i.region / 100)), money(a.base.samM)],
        [simL('Chọn bạn trong năm đầu (SOM)', 'Choose you in year one (SOM)', '首年选择您（SOM）'), people(a.base.customers / 1e6), money(a.base.somM)],
      ],
    },
  });
  if (a.categoryYearM && a.category) {
    p(
      simL(
        `Đối chiếu từ trên xuống: ngành ${low(a.category.label.vi)} trên 4 sàn đạt ${n(a.category.gmv, 2)} nghìn tỷ đồng ${low(formatQuarter(a.latestQuarter.quarter, a.latestQuarter.year, 'vi'))}, nhân 4 được khoảng ${fmtM(a.categoryYearM, 1)} một năm (ước tính thô, chưa tính mùa vụ). Doanh thu dự kiến của bạn bằng ${pc((a.base.somM / a.categoryYearM) * 100, 3)} con số này.`,
        `Top-down check: ${low(a.category.label.en)} on four platforms reached VND ${n(a.category.gmv, 2)} trillion in ${formatQuarter(a.latestQuarter.quarter, a.latestQuarter.year, 'en')}; times four gives about ${fmtM(a.categoryYearM, 1)} a year (rough, ignoring seasonality). Your expected revenue equals ${pc((a.base.somM / a.categoryYearM) * 100, 3)} of that.`,
        `自上而下验证：${a.category.label.zh}品类在四大平台${formatQuarter(a.latestQuarter.quarter, a.latestQuarter.year, 'zh')}达 ${n(a.category.gmv, 2)} 万亿越南盾，乘以 4 约为每年 ${fmtM(a.categoryYearM, 1)}（粗略估算，未计季节性）。您的预计营收相当于其 ${pc((a.base.somM / a.categoryYearM) * 100, 3)}。`,
      ),
    );
  }

  h('Rủi ro và hòa vốn', 'Risk and break-even', '风险与盈亏平衡');
  const s = a.simulation;
  blocks.push({
    t: 'table',
    table: {
      title: simL('Ba kịch bản', 'Three scenarios', '三种情景'),
      cols: [
        { label: simL('Chỉ tiêu', 'Measure', '指标') },
        { label: simL('Thận trọng', 'Cautious', '保守'), num: true },
        { label: simL('Giữa', 'Middle', '中位'), num: true },
        { label: simL('Lạc quan', 'Optimistic', '乐观'), num: true },
      ],
      rows: [
        [simL('Doanh thu năm đầu', 'First-year revenue', '首年营收'), money(s.som.p10), money(s.som.p50), money(s.som.p90)],
        [simL('Lãi ròng năm đầu', 'First-year net profit', '首年净利润'), money(s.net.p10), money(s.net.p50), money(s.net.p90)],
      ],
      note: simL(
        `Lấy từ ${n(s.runs, 0)} lần chạy thử với giả định dao động ngẫu nhiên. 10% số lần thấp hơn mức thận trọng, 10% cao hơn mức lạc quan.`,
        `From ${n(s.runs, 0)} runs with randomly varied assumptions. 10% of runs fall below the cautious level and 10% above the optimistic one.`,
        `基于 ${n(s.runs, 0)} 次随机变动假设的模拟。10% 低于保守值，10% 高于乐观值。`,
      ),
    },
  });
  blocks.push({
    t: 'chart',
    title: simL('Giả định nào ảnh hưởng lãi ròng nhiều nhất', 'Which assumption moves net profit most', '哪项假设对净利润影响最大'),
    ...divergingBars(
      a.sensitivity.map((x) => ({
        label: tx(ASSUMPTION_LABEL[x.id]),
        bars: [
          { v: x.downM, good: false, tip: show(x.id, x.lo) },
          { v: x.upM, good: true, tip: show(x.id, x.hi) },
        ],
      })),
    ),
    alt: a.sensitivity.map((x) => `${tx(ASSUMPTION_LABEL[x.id])}: ${fmtM(x.downM, 1)} / ${fmtM(x.upM, 1)}`).join('; '),
  });
  blocks.push({
    t: 'table',
    table: {
      title: simL('Giả định và mức tối thiểu để hòa vốn', 'Assumptions and break-even minimums', '假设与盈亏平衡最低值'),
      cols: [
        { label: simL('Giả định', 'Assumption', '假设') },
        { label: simL('Bạn đặt', 'Your value', '您的取值'), num: true },
        { label: simL('Độ chắc chắn', 'Certainty', '确定程度') },
        { label: simL('Tối thiểu để hòa vốn', 'Minimum to break even', '盈亏平衡最低值'), num: true },
      ],
      rows: a.sensitivity.map((x) => [tx(ASSUMPTION_LABEL[x.id]), show(x.id, x.value), tx(CERTAINTY_LABEL[x.certainty]), show(x.id, x.required)]),
      note: simL('Mức tối thiểu tính cho từng dòng khi giữ nguyên các dòng còn lại. Tỷ lệ trên 100% nghĩa là không thể hòa vốn chỉ bằng yếu tố đó.', 'Each minimum holds the other rows constant. A percentage above 100% means that factor alone cannot reach break-even.', '各最低值在其他行不变时计算。超过 100% 表示仅靠该因素无法盈亏平衡。'),
    },
  });

  if (a.prices.length || a.shares.length) {
    h('Giá và đối thủ', 'Price and competitors', '价格与竞争对手');
    blocks.push({
      t: 'table',
      table: {
        title: simL('So sánh giá', 'Price comparison', '价格比较'),
        cols: [{ label: simL('Thương hiệu', 'Brand', '品牌') }, { label: simL('Giá (đồng)', 'Price (VND)', '价格（越南盾）'), num: true }, { label: simL('Thị phần', 'Share', '份额'), num: true }],
        rows: [
          [`${name} (${simL('bạn', 'you', '您')})`, { n: i.price, s: n(i.price, 0) }, dash],
          ...i.competitors.map((c, k): Cell[] => [
            c.name.trim() || `${simL('Đối thủ', 'Competitor', '竞争对手')} ${k + 1}`,
            c.price === null ? dash : { n: c.price, s: n(c.price, 0) },
            c.share === null ? dash : pc(c.share),
          ]),
        ],
      },
    });
  }

  h('Kênh tiếp cận', 'Channels', '触达渠道');
  blocks.push({
    t: 'table',
    table: {
      title: simL(`Xếp hạng kênh cho mục tiêu: ${low(tx(GOAL_LABEL[i.goal]))}`, `Channel ranking for goal: ${low(tx(GOAL_LABEL[i.goal]))}`, `目标“${tx(GOAL_LABEL[i.goal])}”的渠道排名`),
      cols: [
        { label: simL('Kênh', 'Channel', '渠道') },
        { label: simL('Người dùng internet sử dụng', 'Internet users on it', '网民使用率'), num: true },
        { label: simL('Độ phù hợp (1–3)', 'Fit (1–3)', '匹配度（1–3）'), num: true },
        { label: simL('Điểm', 'Score', '得分'), num: true },
        { label: simL('Ngân sách gợi ý', 'Suggested budget', '建议预算'), num: true },
      ],
      rows: a.channels.map((c, k) => [
        c.name,
        pc(c.reach),
        { n: c.fit, s: String(c.fit) },
        { n: Math.round(c.score * 10) / 10, s: n(c.score) },
        k < 3 ? `${a.split[k]}% (${fmtM((i.budgetM * a.split[k]) / 100, 1)})` : dash,
      ]),
      note: simL(
        'Điểm = tỷ lệ sử dụng nhân độ phù hợp. Độ phù hợp là đánh giá của Marketing2Student, tỷ lệ sử dụng tính trên mọi độ tuổi từ 16. Hãy điều chỉnh theo kết quả chạy thử của bạn.',
        'Score = usage times fit. Fit is a Marketing2Student judgement and usage covers everyone aged 16+. Adjust to your own pilot results.',
        '得分 = 使用率 × 匹配度。匹配度为 Marketing2Student 的判断，使用率涵盖 16 岁以上所有人群。请根据试投结果调整。',
      ),
    },
  });

  if (a.trend.terms.length) {
    h('Tín hiệu tìm kiếm', 'Search signals', '搜索信号');
    if (a.trend.hits.length) {
      blocks.push({
        t: 'table',
        table: {
          title: simL('Từ khóa liên quan đang tăng', 'Related rising searches', '相关上升关键词'),
          cols: [{ label: simL('Từ khóa', 'Keyword', '关键词') }, { label: simL('Ngày', 'Date', '日期') }, { label: simL('Lượt tìm (từ)', 'Searches (at least)', '搜索量（至少）'), num: true }],
          rows: a.trend.hits.slice(0, 15).map((x) => [x.keyword, formatDay(x.date, lang), { n: x.traffic, s: n(x.traffic, 0) }]),
        },
      });
    } else {
      p(
        simL(
          `Không thấy từ khóa nào chứa “${a.trend.terms.join('”, “')}” trong danh sách đang tăng của Google 7 ngày gần nhất. Điều này không có nghĩa là không ai tìm, chỉ là không tăng đột biến.`,
          `No keyword containing “${a.trend.terms.join('”, “')}” appears in Google's rising list over the last 7 days. People may still search for it; it is just not spiking.`,
          `最近 7 天 Google 上升榜中未出现包含“${a.trend.terms.join('”、“')}”的关键词。这并不代表无人搜索，只是没有突然上升。`,
        ),
      );
    }
  }

  h('Nhận định', 'Findings', '分析结论');
  // Cơ hội là chuyện của thị trường, và số ví dụ chưa nói được gì về người dùng: không gắn nhãn "Làm tốt".
  const praise = (x: Insight) => x.tone !== 'good' || (x.swot === 's' && a.untouched.length === 0);
  list.forEach((x) => {
    const { swot: _swot, ...finding } = x;
    blocks.push({ t: 'finding', finding: praise(x) ? finding : { ...finding, tone: 'plain' } });
  });

  h('SWOT', 'SWOT', 'SWOT');
  const cell = (k: Swot) => list.filter((x) => x.swot === k).map((x) => x.title).join('; ') || simL('Chưa đủ dữ liệu để kết luận', 'Not enough data to conclude', '数据不足，暂无结论');
  blocks.push({
    t: 'table',
    table: {
      title: simL('Tổng hợp từ các nhận định trên', 'Compiled from the findings above', '根据以上结论汇总'),
      cols: [{ label: simL('Nhóm', 'Group', '类别') }, { label: simL('Nội dung', 'Content', '内容') }],
      rows: [
        [simL('Điểm mạnh', 'Strengths', '优势'), cell('s')],
        [simL('Điểm yếu', 'Weaknesses', '劣势'), cell('w')],
        [simL('Cơ hội', 'Opportunities', '机会'), cell('o')],
        [simL('Thách thức', 'Threats', '威胁'), cell('t')],
      ],
      note: simL('Thuật toán chỉ thấy số liệu bạn nhập. Hãy bổ sung điểm mạnh, điểm yếu về đội ngũ, thương hiệu, nguồn hàng.', 'The algorithm only sees the numbers you entered. Add strengths and weaknesses in team, brand and supply.', '算法仅依据您输入的数据。请补充团队、品牌与供应链方面的优劣势。'),
    },
  });

  h('Việc cần làm tiếp', 'Next steps', '后续行动');
  blocks.push({ t: 'list', ordered: true, items: a.sensitivity.map((x) => `${tx(ASSUMPTION_LABEL[x.id])}: ${validation(a, x.id)}`) });

  h('Cách tính và giới hạn', 'Method and limits', '方法与局限');
  blocks.push({
    t: 'list',
    items: [
      simL('TAM = số người có nhu cầu × số lần mua mỗi năm × giá bán. SAM = TAM × khu vực phục vụ. SOM = SAM × thị phần kỳ vọng.', 'TAM = people with the need × purchases per year × price. SAM = TAM × service area. SOM = SAM × expected share.', 'TAM = 有需求人数 × 年购买次数 × 售价。SAM = TAM × 服务区域。SOM = SAM × 预期份额。'),
      simL('Lãi ròng = SOM × tỷ lệ lãi gộp − ngân sách marketing − chi phí cố định. Chưa tính thuế và lãi vay.', 'Net profit = SOM × gross margin − marketing budget − fixed cost, before tax and interest.', '净利润 = SOM × 毛利率 − 营销预算 − 固定成本，未计税费与利息。'),
      simL('Mô phỏng dùng phân phối tam giác quanh từng giả định, độ rộng theo mức chắc chắn bạn chọn. Ngân sách không tự làm tăng thị phần trong mô hình.', 'The simulation uses a triangular distribution around each assumption, with width set by your certainty. Budget does not raise share by itself in this model.', '模拟在每项假设周围采用三角分布，宽度取决于您选择的确定程度。模型中预算不会自动提升份额。'),
      simL('Kết quả chỉ đúng khi giả định đúng. Đây là công cụ học tập và lập kế hoạch, không phải dự báo hay tư vấn đầu tư.', 'Results are only as good as the assumptions. This is a learning and planning tool, not a forecast or investment advice.', '结果取决于假设是否准确。本工具用于学习与规划，并非预测或投资建议。'),
    ],
  });

  h('Nguồn số liệu thị trường', 'Market data sources', '市场数据来源');
  blocks.push({
    t: 'list',
    items: [
      ...SOCIAL_SOURCES.map((x) => `${tx(x.name)}, ${formatMonth(SOCIAL_META.period.month, SOCIAL_META.period.year, lang)}: ${x.url}`),
      ...CONSUMER_SOURCES.map((x) => `${tx(x.name)}, ${formatMonth(CONSUMER_META.period.month, CONSUMER_META.period.year, lang)}: ${x.url}`),
      ...ECOMMERCE_SOURCES.map((x) => `${tx(x.name)}, ${formatQuarter(ECOMMERCE_META.period.quarter, ECOMMERCE_META.period.year, lang)}: ${x.url}`),
      ...(a.trend.terms.length ? ['Google Trends: https://trends.google.com/trending?geo=VN'] : []),
    ],
  });

  return {
    title: simL(`Phân tích thị trường: ${name}`, `Market analysis: ${name}`, `市场分析：${name}`),
    subtitle: `${tx(a.industry.label)} · ${tx(SALES_LABEL[i.sales])} · ${simL('Việt Nam', 'Vietnam', '越南')}`,
    meta: [
      [simL('Thời điểm tạo', 'Created', '生成时间'), now.toLocaleString(simLocale(), { dateStyle: 'medium', timeStyle: 'short' })],
      [simL('Công cụ', 'Tool', '工具'), 'marketing2student.com/thi-truong/phan-tich'],
    ],
    fileBase: 'phan-tich-thi-truong',
    lang,
    sheetNote: simL('Số tiền tính bằng triệu đồng, trừ khi cột ghi khác.', 'Amounts are in million VND unless the column says otherwise.', '金额以百万越南盾计，另有标注除外。'),
    blocks,
  };
}

