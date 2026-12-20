import React, { useState } from 'react';
import { BookOpen, Calculator, CheckCircle2, Circle, ExternalLink, GraduationCap, Lock, MessagesSquare } from 'lucide-react';
import {
  CATEGORIES,
  FEE_SOURCES,
  HOLDING_PCT,
  OPS_VND_PER_LEVEL,
  PACKING_VND,
  PLATFORMS,
  RETURN_SHIP_VND,
  type CategorySpec,
  type PlatformId,
} from '../../../services/ecomLive/presets';
import { useTranslation } from '../../../i18n';
import { ECOM_CATEGORY_TEXT, ECOM_FEE_NOTES, ECOM_PLATFORM_TEXT, simLocale } from '../simText';
import type { Mission } from '../budget/TheoryPanel';
import { fmtPct, fmtVnd } from '../budget/format';

const CONCEPTS: { title: { vi: string; en: string; zh: string }; formula?: { vi: string; en: string; zh: string }; body: { vi: string; en: string; zh: string } }[] = [
  {
    title: { vi: '1. Waterfall P&L: GMV không phải doanh thu', en: '1. Waterfall P&L: GMV ≠ Revenue', zh: '1. 损益瀑布：GMV 不等于营收' },
    formula: {
      vi: 'Lợi nhuận = GMV − Giảm giá − Hoàn hủy − Giá vốn − Phí sàn − Hoa hồng − QC − Live − Vận hành − Tồn kho',
      en: 'Profit = GMV − Discounts − Returns − COGS − Fees − Comm. − Ads − Live − Ops − Stock',
      zh: '利润 = GMV − 折扣 − 退货 − 成本 − 平台费 − 佣金 − 广告 − 直播 − 履约 − 库存',
    },
    body: {
      vi: 'Sàn báo cáo GMV theo giá khách đặt, trước hoàn hủy. Doanh nghiệp chỉ giữ lại phần còn sau mọi khoản trừ. Một đợt sale "phá kỷ lục GMV" vẫn có thể lỗ.',
      en: 'Marketplaces report GMV before returns and costs. You only keep what survives every deduction — record GMV can still lose money.',
      zh: '平台按退货与扣费前口径汇报 GMV，企业真正赚到的是扣除全部费用后的净利润，破纪录 GMV 同样可能亏损。',
    },
  },
  {
    title: { vi: '2. Take rate: phí sàn cộng dồn', en: '2. Stacked Platform Take Rate', zh: '2. 综合平台费率 (Take Rate)' },
    formula: {
      vi: 'Take rate = Phí cố định theo ngành + Phí giao dịch 6% + Phí gói Xtra (+ phí/đơn)',
      en: 'Take rate = Category commission + 6% txn fee + Xtra fee (+ flat order fee)',
      zh: '综合费率 = 类目佣金 + 6% 交易费 + Xtra 费率 (+ 单笔固定费)',
    },
    body: {
      vi: 'Năm 2026 tổng phí sàn với ngành mỹ phẩm, thời trang khoảng 23–29% giá trị đơn. TikTok Shop thu thêm 3.000đ/đơn nên đơn giá thấp chịu tỷ lệ phí cao hơn.',
      en: 'In 2026 total take rates for beauty/fashion run ~23–29%. TikTok’s flat 3,000 VND/order fee hurts low-ticket baskets disproportionately.',
      zh: '2026 年美妆服饰综合费率约 23–29%。TikTok 每单另收 3,000 VND，对低客单价冲击尤甚。',
    },
  },
  {
    title: { vi: '3. Chồng mã và mức giảm giá hòa vốn', en: '3. Stacked Discounts & Breakeven', zh: '3. 折扣叠加与盈亏平衡点' },
    formula: {
      vi: 'Giảm tổng = 1 − (1 − Flash Sale)(1 − Voucher)   •   p* = Chi phí biến đổi/đơn ÷ [(1 − take rate) × số SP/đơn]',
      en: 'Stacked = 1 − (1 − Flash)(1 − Voucher)   •   p* = Var. cost/order ÷ [(1 − take rate) × units/order]',
      zh: '叠降 = 1 − (1 − 秒杀)(1 − 券)   •   p* = 单均变动成本 ÷ [(1 − 费率) × 连带件数]',
    },
    body: {
      vi: 'Flash Sale 30% chồng voucher 10% là giảm 37%, không phải 40%. Mức giảm hòa vốn là mức mà một đơn thường không còn đóng góp gì; mọi chi phí cố định (QC, live) phải được bù từ phần biên trên mức đó.',
      en: 'Stacking 30% Flash + 10% voucher equals 37% off, not 40%. Below breakeven price, extra orders widen losses rather than covering fixed ads/live.',
      zh: '秒杀 30% 叠券 10% 实降 37% 而非 40%。跌破盈亏平衡价后，订单越多越亏，无法摊薄固定广告与直播成本。',
    },
  },
  {
    title: { vi: '4. Giá tương đối và độ co giãn', en: '4. Relative Price & Elasticity', zh: '4. 相对价格与弹性' },
    formula: {
      vi: 'Chuyển đổi ∝ (Giá của bạn / Giá đối thủ)^(−e)',
      en: 'Conversion ∝ (Your price / Rival price)^(−e)',
      zh: '转化率 ∝ (己方价 / 竞品价)^(−e)',
    },
    body: {
      vi: 'Trong mùa sale khách so giá giữa các shop, độ co giãn tăng 20–35%. Không giảm giá khi đối thủ giảm 28% thì chuyển đổi rơi mạnh; giảm sâu hơn đối thủ thì thêm đơn nhưng mỏng lãi và trợ giá cả khách đằng nào cũng mua.',
      en: 'Price comparison lifts elasticity 20–35% during mega sales. Holding full price when rivals drop 28% crushes CVR; undercutting deeply subsidizes organic buyers.',
      zh: '大促比价使弹性上升 20–35%。竞品降 28% 若死守原价会丢单；盲目杀价则补贴老客压缩毛利。',
    },
  },
  {
    title: { vi: '5. ROAS báo cáo, POAS và tính tăng thêm', en: '5. ROAS, POAS & Incrementality', zh: '5. ROAS、POAS 与增量逻辑' },
    formula: {
      vi: 'ROAS = GMV / Chi phí   •   POAS = Lợi nhuận gộp sau phí / Chi phí   •   Lãi tăng thêm = Biên × % tăng thêm − Chi phí',
      en: 'ROAS = GMV / Spend   •   POAS = Post-fee GP / Spend   •   Incr. profit = Margin × Incr.% − Cost',
      zh: 'ROAS = GMV / 费用   •   POAS = 扣费毛利 / 费用   •   增量利润 = 边际贡献 × 增量% − 成本',
    },
    body: {
      vi: 'Dashboard sàn gán cả khách cũ, khách tìm kiếm tự nhiên cho quảng cáo, KOC và livestream. Quyết định ngân sách theo lãi tăng thêm, không theo ROAS.',
      en: 'Dashboards credit organic repeat buyers to paid ads, KOCs, and live streams. Allocate budget by incremental profit, not surface ROAS.',
      zh: '平台后台会把自然复购一并归因给广告与达人。预算应看真实增量利润而非表观 ROAS。',
    },
  },
  {
    title: { vi: '6. Kinh tế livestream và affiliate (CPS)', en: '6. Livestream & Affiliate Economics', zh: '6. 直播与联盟分销 (CPS) 经济' },
    formula: {
      vi: 'Người xem × Tỷ lệ chốt × (Biên đơn − Hoa hồng host) − Booking',
      en: 'Viewers × CVR × (Order margin − Host comm.) − Booking fee',
      zh: '观看 × 转化率 × (单毛利 − 佣金) − 坑位费',
    },
    body: {
      vi: 'KOL lớn có reach rất cao nhưng đòi giá độc quyền, hoa hồng và booking, khách săn deal hoàn nhiều. Affiliate trả theo đơn (cost per sale) nên ít rủi ro hơn, nhưng hoa hồng trả cả trên đơn không tăng thêm.',
      en: 'Mega KOLs bring huge reach plus steep fees, deep discounts, and returns. CPS affiliate cuts upfront risk, yet still taxes organic buyers who click links.',
      zh: '头部达人流量大但坑位费高、折扣深且退货多；CPS 联盟风险低，但仍需为部分自然单支付佣金。',
    },
  },
  {
    title: { vi: '7. Bài toán người bán báo (newsvendor)', en: '7. Newsvendor Inventory Model', zh: '7. 报童备货模型 (Newsvendor)' },
    formula: {
      vi: 'Tỷ lệ tới hạn CR = Cu / (Cu + Co)   •   Nhập Q* sao cho P(Cầu ≤ Q*) = CR',
      en: 'Critical ratio CR = Cu / (Cu + Co)   •   Order Q* where P(Demand ≤ Q*) = CR',
      zh: '临界比例 CR = Cu / (Cu + Co)   •   按 P(需求 ≤ Q*) = CR 备货',
    },
    body: {
      vi: 'Cu là biên mất đi khi thiếu một sản phẩm, Co là chi phí khi thừa một sản phẩm (xả kho 50% giá vốn, hoặc lưu kho 3% nếu còn đợt sau). Biên càng dày so với chi phí tồn, càng nên nhập dư.',
      en: 'Cu is lost margin per stockout; Co is overage cost per leftover unit (50% clearance or 3% carry-over). Higher margins justify deeper safety stock.',
      zh: 'Cu 为缺货损失毛利，Co 为滞销成本（清仓亏 50% 或结转付 3%）。毛利相对滞销风险越厚，越应适当多备。',
    },
  },
  {
    title: { vi: '8. Hoàn hủy, điểm shop và vòng lặp hiển thị', en: '8. Returns, Rating & Visibility Loop', zh: '8. 退货率、店铺评分与流量飞轮' },
    body: {
      vi: 'Đơn hoàn mất phí ship hai chiều và một phần hàng hỏng. Tỷ lệ hoàn cao kéo điểm đánh giá shop xuống, làm giảm chuyển đổi các đợt sau. Đầu tư vận hành (xác nhận đơn COD, đóng gói, CSKH) đáng giá nhất ở ngành hoàn nhiều như thời trang.',
      en: 'Returns cost two-way shipping and damaged stock while dragging shop rating and future conversion down. Ops investments pay off most in high-return categories like fashion.',
      zh: '退单产生双向运费与货损，并拉低评分影响后续转化。在服饰等高退货类目，履约与客服投入回报最高。',
    },
  },
];

const QUESTIONS: { vi: string; en: string; zh: string }[] = [
  { vi: 'Vì sao GMV 11.11 tăng gấp đôi nhưng lợi nhuận có thể thấp hơn ngày thường? Chỉ ra 3 khoản trong waterfall gây ra điều đó.', en: 'Why can doubled 11.11 GMV yield lower profit than a normal day? Name 3 waterfall lines driving it.', zh: '为什么双十一 GMV 翻倍利润却可能低于平日？指出瀑布图中的 3 个关键拖累项。' },
  { vi: 'Cùng một mức giảm 25%, vì sao ngành mỹ phẩm vẫn có lãi còn đồ gia dụng điện thì lỗ? Dùng công thức giá hòa vốn để giải thích.', en: 'Why does a 25% discount stay profitable in beauty yet lose money in appliances? Use the breakeven formula.', zh: '同样打 75 折，为何美妆仍盈利而小家电亏损？请用盈亏平衡公式解释。' },
  { vi: 'Một KOL báo cáo phiên live đạt ROAS 12x. Bạn cần thêm những số liệu nào trước khi ký hợp đồng cho đợt sau?', en: 'A KOL reports 12× live ROAS. What extra metrics do you need before re-booking next wave?', zh: '某 KOL 汇报直播 ROAS 达 12x，下次续签前你还需核查哪些指标？' },
  { vi: 'Khi nào nên chọn TikTok Shop thay vì Shopee Mall cho cùng một sản phẩm? Liên hệ với cơ cấu phí và nguồn traffic của từng sàn.', en: 'When does TikTok Shop beat Shopee Mall for the same SKU? Tie fees and traffic sources together.', zh: '同一单品何时更适合 TikTok Shop 而非 Shopee Mall？结合费率与流量结构说明。' },
  { vi: 'Tính tỷ lệ tới hạn cho đợt 12.12 (hàng thừa phải xả 50% giá vốn) và đợt 10.10 (hàng thừa chuyển sang đợt sau). Vì sao hai con số khác nhau?', en: 'Compare the newsvendor critical ratio for 12.12 (50% clearance) vs. 10.10 (3% carry-over). Why do they differ?', zh: '对比 12.12（50% 清仓）与 10.10（3% 结转）的临界服务水平 CR，为何差异巨大？' },
  { vi: 'Mô hình này bỏ qua những gì so với thực tế? (gợi ý: thuế, voucher do sàn tài trợ, hiệu ứng thương hiệu dài hạn, khách mua lại sau sale)', en: 'What real-world factors are simplified out? (hints: tax, platform-funded vouchers, brand lift, post-sale repeat)', zh: '该模型简化了哪些现实因素？（提示：税负、平台补贴券、长期品牌溢价、大促后复购）' },
];

export const EcomTheoryPanel: React.FC<{
  missions: Mission[];
  cat: CategorySpec;
  platform: PlatformId;
  breakEvenPct: number;
  onQuizSolved: () => void;
  quizSolved: boolean;
  intelUnlocked: boolean;
}> = ({ missions, cat, platform, breakEvenPct, onQuizSolved, quizSolved, intelUnlocked }) => {
  const { tx } = useTranslation();
  const [answer, setAnswer] = useState('');
  const [feedback, setFeedback] = useState<string | null>(null);
  const pf = PLATFORMS[platform];

  const check = () => {
    const v = Number(answer.replace(',', '.'));
    if (!Number.isFinite(v)) {
      setFeedback(tx({ vi: 'Nhập một con số, ví dụ 42,5.', en: 'Enter a number, e.g. 42.5.', zh: '请输入数字，例如 42.5。' }));
      return;
    }
    if (Math.abs(v - breakEvenPct) <= 1.5) {
      setFeedback(tx({ vi: `Chính xác: mức giảm hòa vốn là ${fmtPct(breakEvenPct, 1)}.`, en: `Correct: breakeven discount is ${fmtPct(breakEvenPct, 1)}.`, zh: `正确：盈亏平衡折扣约为 ${fmtPct(breakEvenPct, 1)}。` }));
      onQuizSolved();
    } else {
      setFeedback(
        v > breakEvenPct
          ? tx({ vi: 'Cao quá: bạn có thể đã quên trừ phí sàn, phí đóng gói hoặc chi phí đơn hoàn.', en: 'Too high: check platform fees, packing, or return costs.', zh: '偏高：可能漏扣了平台费、打包费或退货损耗。' })
          : tx({ vi: 'Thấp quá: kiểm tra lại số sản phẩm mỗi đơn và phần doanh thu còn lại sau phí sàn.', en: 'Too low: double-check units per order and net revenue after fees.', zh: '偏低：请核对连带件数及扣费后净额。' }),
      );
    }
  };

  return (
    <div className="space-y-6">
      <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-3">
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900 flex items-center gap-2">
          <GraduationCap className="w-4 h-4 text-brand-600" />
          {tx({ vi: 'Nhiệm vụ thực hành (tự kiểm tra theo phương án đang đặt)', en: 'Practice missions (auto-checked)', zh: '实训任务（自动检测）' })}
        </h3>
        <ul className="space-y-2">
          {missions.map((m) => (
            <li key={m.id} className="flex items-start gap-2.5 text-xs">
              {m.done ? <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" /> : <Circle className="w-4 h-4 text-slate-300 shrink-0 mt-0.5" />}
              <div>
                <div className={`font-bold ${m.done ? 'text-emerald-800' : 'text-ink-900'}`}>{m.title}</div>
                <div className="text-ink-500">{m.detail}</div>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-3">
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900 flex items-center gap-2">
          <Calculator className="w-4 h-4 text-brand-600" />
          {tx({ vi: 'Bài tập: tính mức giảm giá hòa vốn bằng tay', en: 'Exercise: compute breakeven discount manually', zh: '练习：手动计算盈亏平衡折扣' })}
        </h3>
        <div className="text-xs text-ink-700 leading-relaxed space-y-1">
          <p>
            {tx({
              vi: `${cat.productVi} trên ${pf.titleVi}: giá niêm yết ${fmtVnd(cat.listPriceVnd)}, giá vốn ${fmtVnd(cat.cogsVnd)}/sản phẩm. Dùng đúng các số đang hiển thị ở tab P&L: take rate, số sản phẩm mỗi đơn (tăng theo voucher), tỷ lệ hoàn của đơn tự nhiên. Chi phí mỗi đơn: đóng gói ${fmtVnd(PACKING_VND)} + vận hành ${fmtVnd(OPS_VND_PER_LEVEL)} × mức vận hành${pf.perOrderVnd ? ` + phí sàn ${fmtVnd(pf.perOrderVnd)}/đơn giao thành công` : ''}; đơn hoàn mất ${fmtVnd(RETURN_SHIP_VND)} ship hai chiều và 25% số hàng bị hỏng.`,
              en: `${ECOM_CATEGORY_TEXT[cat.id] ? tx(ECOM_CATEGORY_TEXT[cat.id].product) : cat.productVi} on ${tx(ECOM_PLATFORM_TEXT[platform].title)}: list price ${fmtVnd(cat.listPriceVnd)}, COGS ${fmtVnd(cat.cogsVnd)}/unit. Use live P&L numbers (take rate, units/order, organic return rate). Per-order ops: ${fmtVnd(PACKING_VND)} packing + ${fmtVnd(OPS_VND_PER_LEVEL)} × ops level${pf.perOrderVnd ? ` + ${fmtVnd(pf.perOrderVnd)}/delivered order` : ''}; returns cost ${fmtVnd(RETURN_SHIP_VND)} shipping + 25% damaged goods.`,
              zh: `${ECOM_CATEGORY_TEXT[cat.id] ? tx(ECOM_CATEGORY_TEXT[cat.id].product) : cat.productVi}（${tx(ECOM_PLATFORM_TEXT[platform].title)}）：吊牌价 ${fmtVnd(cat.listPriceVnd)}，成本 ${fmtVnd(cat.cogsVnd)}/件。使用损益页实时费率、连带件数与自然退货率；单均费用：打包 ${fmtVnd(PACKING_VND)} + 履约 ${fmtVnd(OPS_VND_PER_LEVEL)} × 等级${pf.perOrderVnd ? ` + ${fmtVnd(pf.perOrderVnd)}/签收单` : ''}；退单损失双向运费 ${fmtVnd(RETURN_SHIP_VND)} 及 25% 货损。`,
            })}
          </p>
          <p>{tx({ vi: 'Hỏi: tổng mức giảm (Flash Sale chồng voucher) bao nhiêu % thì một đơn thường không còn lãi đồng nào?', en: 'Question: at what stacked discount (%) does an organic order hit zero contribution profit?', zh: '问：总叠加折扣达到多少 % 时，一笔自然订单利润刚好归零？' })}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <input
            type="text"
            inputMode="decimal"
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            placeholder={tx({ vi: 'Ví dụ 42,5', en: 'e.g. 42.5', zh: '例如 42.5' })}
            className="w-28 px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs font-semibold"
            aria-label={tx({ vi: 'Mức giảm giá hòa vốn (%)', en: 'Breakeven discount (%)', zh: '盈亏平衡折扣 (%)' })}
          />
          <span className="text-xs text-ink-600">%</span>
          <button type="button" onClick={check} className="px-3 py-2 rounded-xl bg-ink-900 text-white text-xs font-bold">
            {tx({ vi: 'Kiểm tra', en: 'Check', zh: '校验' })}
          </button>
          {quizSolved && <span className="text-xs font-bold text-emerald-700">{tx({ vi: 'Đã giải', en: 'Solved', zh: '已完成' })}</span>}
        </div>
        {feedback && <p className="text-xs text-ink-700">{feedback}</p>}
        <p className="text-[11px] text-ink-500">{tx({ vi: 'Sai số cho phép ±1,5 điểm %. Đổi ngành, sàn hoặc voucher là đổi đáp án.', en: 'Tolerance ±1.5pp. Changing category, platform, or voucher updates the answer.', zh: '允许误差 ±1.5%。更换类目、平台或券额答案随之更新。' })}</p>
      </section>

      <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-4">
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900 flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-brand-600" />
          {tx({ vi: 'Kiến thức nền của mô phỏng', en: 'Core simulation concepts', zh: '模拟核心理论' })}
        </h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {CONCEPTS.map((c) => (
            <div key={c.title.en} className="rounded-xl border border-slate-200 p-4 space-y-2">
              <div className="text-xs font-extrabold text-ink-900">{tx(c.title)}</div>
              {c.formula && (
                <div className="font-mono text-[11px] bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-brand-800 overflow-x-auto">{tx(c.formula)}</div>
              )}
              <p className="text-xs text-ink-600 leading-relaxed">{tx(c.body)}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-3">
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900">{tx({ vi: 'Tham số mô hình theo ngành', en: 'Category model parameters', zh: '各品类模型参数' })}</h3>
        {intelUnlocked ? (
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left [&_td]:whitespace-nowrap [&_th]:whitespace-nowrap min-w-[720px]">
              <thead>
                <tr className="border-b border-slate-200 text-ink-500">
                  <th className="py-2 pr-2">{tx({ vi: 'Ngành', en: 'Category', zh: '类目' })}</th>
                  <th className="py-2 px-2 text-right">{tx({ vi: 'Giá / giá vốn', en: 'Price / COGS', zh: '价格 / 成本' })}</th>
                  <th className="py-2 px-2 text-right">{tx({ vi: 'Phí cố định Shopee / TikTok', en: 'Shopee / TikTok fixed fee', zh: 'Shopee / TikTok 固定费' })}</th>
                  <th className="py-2 px-2 text-right">{tx({ vi: 'Lượt xem tự nhiên/đợt', en: 'Organic sessions/wave', zh: '自然流量/波' })}</th>
                  <th className="py-2 px-2 text-right">CVR Shopee / TikTok</th>
                  <th className="py-2 px-2 text-right">{tx({ vi: 'Độ co giãn', en: 'Elasticity', zh: '弹性' })}</th>
                  <th className="py-2 pl-2 text-right">{tx({ vi: 'Hoàn hủy nền', en: 'Base returns', zh: '基线退货率' })}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {CATEGORIES.map((c) => (
                  <tr key={c.id} className={c.id === cat.id ? 'bg-brand-50/60' : ''}>
                    <td className="py-2 pr-2 font-bold">{ECOM_CATEGORY_TEXT[c.id] ? tx(ECOM_CATEGORY_TEXT[c.id].title) : c.titleVi}</td>
                    <td className="py-2 px-2 text-right tabular-nums">
                      {fmtVnd(c.listPriceVnd)} / {fmtVnd(c.cogsVnd)}
                    </td>
                    <td className="py-2 px-2 text-right tabular-nums">
                      {fmtPct(c.commissionPct.shopee, 1)} / {fmtPct(c.commissionPct.tiktok, 1)}
                    </td>
                    <td className="py-2 px-2 text-right tabular-nums">
                      {c.organicSessions.shopee.toLocaleString(simLocale())} / {c.organicSessions.tiktok.toLocaleString(simLocale())}
                    </td>
                    <td className="py-2 px-2 text-right tabular-nums">
                      {fmtPct(c.cvrPct.shopee, 1)} / {fmtPct(c.cvrPct.tiktok, 1)}
                    </td>
                    <td className="py-2 px-2 text-right tabular-nums">{c.elasticity}</td>
                    <td className="py-2 pl-2 text-right tabular-nums">{fmtPct(c.baseReturnPct, 1)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="text-[11px] text-ink-500 mt-2">
              {tx({
                vi: `Phí giao dịch 6% cả hai sàn; TikTok Shop thêm 3.000đ/đơn và +1,5 điểm % hoàn hủy. Gói Xtra: Shopee ${PLATFORMS.shopee.xtraFeePct}% (+${fmtPct(PLATFORMS.shopee.xtraLift * 100)} chuyển đổi), TikTok ${PLATFORMS.tiktok.xtraFeePct}% (+${fmtPct(PLATFORMS.tiktok.xtraLift * 100)}). Lưu kho ${HOLDING_PCT}% giá vốn mỗi đợt; cầu thực tế dao động lognormal σ = 0,25.`,
                en: `6% transaction fee on both; TikTok adds 3,000 VND/order and +1.5pp returns. Xtra: Shopee ${PLATFORMS.shopee.xtraFeePct}% (+${fmtPct(PLATFORMS.shopee.xtraLift * 100)} CVR), TikTok ${PLATFORMS.tiktok.xtraFeePct}% (+${fmtPct(PLATFORMS.tiktok.xtraLift * 100)}). Holding cost ${HOLDING_PCT}% COGS/wave; demand σ = 0.25.`,
                zh: `双平台交易费均为 6%；TikTok 另收 3,000 VND/单及 +1.5pp 退货。Xtra 计划：Shopee ${PLATFORMS.shopee.xtraFeePct}%（+${fmtPct(PLATFORMS.shopee.xtraLift * 100)} 转化），TikTok ${PLATFORMS.tiktok.xtraFeePct}%（+${fmtPct(PLATFORMS.tiktok.xtraLift * 100)}）。结转仓储费 ${HOLDING_PCT}%/波；需求波动 σ = 0.25。`,
              })}
            </p>
          </div>
        ) : (
          <p className="text-xs text-ink-500 inline-flex items-center gap-1.5">
            <Lock className="w-3.5 h-3.5" />
            {tx({
              vi: 'Mở Nghiên cứu thị trường (miễn phí ở Sandbox, tính phí nếu dùng cho chiến dịch) để xem tham số của cả 4 ngành và toàn bộ lịch biến cố mùa sale.',
              en: 'Unlock Market Research (free in Sandbox, billed during season) to inspect all 4 category parameters and the full shock schedule.',
              zh: '解锁市场调研（沙盒免费，赛季计费）即可查看全部 4 个品类参数及完整冲击日历。',
            })}
          </p>
        )}
      </section>

      <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-3">
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900 flex items-center gap-2">
          <MessagesSquare className="w-4 h-4 text-brand-600" />
          {tx({ vi: 'Câu hỏi thảo luận trên lớp', en: 'Class discussion questions', zh: '课堂讨论题' })}
        </h3>
        <ol className="list-decimal pl-5 space-y-1.5 text-xs text-ink-700 leading-relaxed">
          {QUESTIONS.map((q) => (
            <li key={q.en}>{tx(q)}</li>
          ))}
        </ol>
      </section>

      <section className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-3">
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900">
          {tx({ vi: 'Nguồn tham chiếu và giới hạn của mô hình', en: 'Reference benchmarks & model limitations', zh: '参考来源与模型局限' })}
        </h3>
        <ul className="space-y-1.5 text-xs">
          {FEE_SOURCES.map((s, idx) => (
            <li key={s.url}>
              <a href={s.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-brand-700 hover:underline inline-flex items-center gap-1">
                {s.label}
                <ExternalLink className="w-3 h-3" />
              </a>
              <span className="text-ink-600"> — {ECOM_FEE_NOTES[idx] ? tx(ECOM_FEE_NOTES[idx]) : s.noteVi}</span>
            </li>
          ))}
        </ul>
        <p className="text-[11px] text-ink-500 leading-relaxed">
          {tx({
            vi: 'Phí sàn lấy theo các mốc công khai năm 2026 ở trên; phí gói Xtra của TikTok Shop, lượt xem, tỷ lệ chuyển đổi, độ co giãn, chi phí booking KOL và tỷ lệ hoàn hủy là giả định giảng dạy, không phải dữ liệu của doanh nghiệp thật. Mô hình bỏ qua thuế, voucher do sàn tài trợ, khách mua lại sau sale và hiệu ứng thương hiệu dài hạn.',
            en: 'Platform fees reflect 2026 public announcements above; TikTok Xtra fee, traffic, CVR, elasticity, KOL fees, and return rates are teaching assumptions. Taxes, platform-funded vouchers, post-sale repeats, and long-term brand equity are omitted.',
            zh: '平台费率参照上述 2026 公开标准；TikTok Xtra 费率、流量、转化率、弹性、达人报价及退货率为教学假设。模型暂未计入税负、平台补贴券、大促后复购及长期品牌效应。',
          })}
        </p>
      </section>
    </div>
  );
};
