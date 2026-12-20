import React, { useState } from 'react';
import { BookOpen, Calculator, CheckCircle2, Circle, ExternalLink, GraduationCap, Lock, MessagesSquare } from 'lucide-react';
import { CHANNELS, CHANNEL_IDS, CRM_SOURCES, INDUSTRIES, SEGMENT_IDS, type IndustryModel } from '../../../services/crmRetention/presets';
import { sampleSizePerArm } from '../../../services/crmRetention/abtest';
import { useTranslation } from '../../../i18n';
import { CRM_CHANNEL_TEXT, CRM_INDUSTRY_TEXT, CRM_SOURCE_NOTES } from '../simText';
import type { Mission } from '../budget/TheoryPanel';
import { fmtNum, fmtPct, fmtVnd } from '../budget/format';

const CONCEPTS: { title: { vi: string; en: string; zh: string }; formula?: { vi: string; en: string; zh: string }; body: { vi: string; en: string; zh: string } }[] = [
  {
    title: { vi: '1. Phân khúc RFM', en: '1. RFM Segmentation', zh: '1. RFM 客户分群' },
    formula: { vi: 'R = số ngày từ lần mua cuối • F = số lần mua • M = tổng chi tiêu', en: 'R = Recency • F = Frequency • M = Monetary', zh: 'R = 最近消费 • F = 消费频次 • M = 消费金额' },
    body: {
      vi: 'Chấm điểm từng khách theo ba trục rồi gom thành nhóm hành động: Champions, Loyal, khách mới, At Risk, Ngủ đông. RFM mô tả quá khứ; quyết định gửi gì phải dựa trên việc nhóm đó phản hồi ra sao với liên hệ.',
      en: 'Score customers along R, F, and M into actionable groups. RFM describes past behavior; outreach decisions depend on how each group responds incrementally.',
      zh: '沿三个维度将客户分为核心、忠诚、新客、流失预警与沉睡。RFM 描述过去，触达策略则取决于增量响应率。',
    },
  },
  {
    title: { vi: '2. Vòng đời khách hàng và CLV', en: '2. Customer Lifecycle & CLV', zh: '2. 生命周期与 CLV' },
    formula: { vi: 'CLV = Σₜ Biên × P(mua ở tháng t) / (1 + d)ᵗ   •   gần đúng: CLV ≈ m · r / (1 + d − r)', en: 'CLV = Σₜ Margin × P(buyₜ) / (1 + d)ᵗ   •   approx. m · r / (1 + d − r)', zh: 'CLV = Σₜ 毛利 × P(购ₜ) / (1 + d)ᵗ   •   近似 m · r / (1 + d − r)' },
    body: {
      vi: 'Khách không đứng yên trong một nhóm: mua thì lên hạng, không mua thì trượt xuống At Risk, Ngủ đông rồi mất hẳn. CRM tạo giá trị bằng cách thay đổi xác suất dịch chuyển, không chỉ bằng đơn của tháng này.',
      en: 'Customers migrate across segments each month based on purchasing. CRM compounds value by improving transition probabilities, not just single-month sales.',
      zh: '客户在各分群间动态迁移。CRM 真正的价值在于改善状态转移概率，而不只是当月流水。',
    },
  },
  {
    title: { vi: '3. Tính tăng thêm và mô hình uplift', en: '3. Incrementality & Uplift Quadrants', zh: '3. 增量逻辑与 Uplift 四象限' },
    formula: { vi: 'Uplift = P(mua | nhận tin) − P(mua | không nhận tin)', en: 'Uplift = P(buy | treated) − P(buy | holdout)', zh: 'Uplift = P(购 | 触达) − P(购 | 对照)' },
    body: {
      vi: 'Bốn nhóm phản ứng: Persuadables (chỉ mua khi được nhắc), Sure things (đằng nào cũng mua), Lost causes (gửi gì cũng không mua), Sleeping dogs (bị làm phiền thì mua ít đi). Chỉ nên chi tiền cho nhóm có uplift dương đủ lớn.',
      en: 'Four response groups: Persuadables, Sure things, Lost causes, and Sleeping dogs. Invest only where incremental uplift exceeds contact cost.',
      zh: '四类人群：可说服、必买、难挽回、休眠犬。仅在正向增量覆盖成本的群体上投入。',
    },
  },
  {
    title: { vi: '4. Voucher: trợ giá và thói quen chờ mã', en: '4. Vouchers: Subsidy & Deal Dependency', zh: '4. 优惠券补贴与等券依赖' },
    formula: { vi: 'Chi phí voucher = (Khách sẵn mua + Khách tăng thêm) × Tỷ lệ dùng × % giảm × AOV', en: 'Cost = (Organic + Incr.) × Redemption × % Off × AOV', zh: '券成本 = (自然 + 增量) × 核销率 × 折扣% × AOV' },
    body: {
      vi: 'Voucher gửi cho Champions phần lớn rơi vào đơn đằng nào cũng có. Phát mã dày còn dạy khách chờ mã: tỷ lệ tự mua khi không có ưu đãi giảm dần ở các tháng sau.',
      en: 'Coupons sent to Champions largely subsidize baseline sales and train shoppers to wait for discounts in future months.',
      zh: '向核心客发券主要补贴自然订单，并培养其“无券不买”的等待习惯。',
    },
  },
  {
    title: { vi: '5. Tần suất, sự đồng ý và quyền liên hệ', en: '5. Frequency, Consent & Deliverability', zh: '5. 频次上限与合规授权' },
    body: {
      vi: 'Mỗi tin thêm có hiệu quả giảm dần, còn rủi ro bị chặn, hủy đăng ký tăng nhanh khi vượt ngưỡng chịu đựng của nhóm. Khách đã chặn OA hay hủy email không quay lại. Tin quảng cáo phải có đồng ý trước, có cách từ chối, giới hạn tần suất và khung giờ (Nghị định 91/2020).',
      en: 'Extra messages face diminishing returns while opt-outs spike past comfort caps. Churned reach is permanent; promotional sends require prior consent and opt-out options.',
      zh: '超过耐受频次后边际递减且拉黑退订激增，渠道失联不可逆。营销消息必须事前授权并提供退订方式。',
    },
  },
  {
    title: { vi: '6. Holdout: đo thay vì tin báo cáo', en: '6. Holdout Measurement', zh: '6. 对照组 (Holdout) 实测' },
    formula: { vi: 'Đơn tăng thêm = (Tỷ lệ mua nhóm nhận − Tỷ lệ mua nhóm đối chứng) × Số khách nhận', en: 'Incr. orders = (Treatment rate − Holdout rate) × Treated N', zh: '增量单 = (实验购买率 − 对照购买率) × 触达人数' },
    body: {
      vi: 'Công cụ CRM gán mọi đơn của người đã nhận tin cho chiến dịch (last-touch). Giữ ngẫu nhiên 5–10% khách không gửi là cách rẻ nhất để biết chiến dịch tạo thêm bao nhiêu, đổi lại phải chấp nhận bỏ lỡ một phần đơn.',
      en: 'Last-touch dashboards over-claim organic orders. Holding out 5–10% randomly is the cleanest way to isolate true lift.',
      zh: '后台末次点击报表高估真实增量。随机留出 5–10% 对照组是最经济的因果检验方法。',
    },
  },
  {
    title: { vi: '7. Cỡ mẫu, MDE và độ mạnh thống kê', en: '7. Sample Size, MDE & Power', zh: '7. 样本量、MDE 与统计检验力' },
    formula: { vi: 'n mỗi nhóm = (z₁₋α/₂ + z₁₋β)² · [p₁(1 − p₁) + p₂(1 − p₂)] / (p₂ − p₁)²', en: 'n/arm = (z₁₋α/₂ + z₁₋β)² · [p₁(1 − p₁) + p₂(1 − p₂)] / (p₂ − p₁)²', zh: '每组样本 = (z₁₋α/₂ + z₁₋β)² · [p₁(1 − p₁) + p₂(1 − p₂)] / (p₂ − p₁)²' },
    body: {
      vi: 'Lập kế hoạch trước khi chạy: chọn mức tăng nhỏ nhất đáng để phát hiện (MDE), α (thường 5%) và power (thường 80%). MDE giảm một nửa thì cỡ mẫu tăng khoảng bốn lần. Chạy đủ tuần để không lệch theo thứ trong tuần.',
      en: 'Plan before launching: pick MDE, α (5%), and power (80%). Halving MDE roughly quadruples sample size. Run full weekly cycles.',
      zh: '上线前设定 MDE、α (5%) 与检验力 (80%)。MDE 减半，样本量约翻 4 倍。建议跑满整周以抵消周期波动。',
    },
  },
  {
    title: { vi: '8. Peeking, kiểm định tuần tự, SRM và hiệu ứng mới lạ', en: '8. Peeking, Sequential Bounds & SRM', zh: '8. 偷看陷阱、序贯检验与 SRM' },
    formula: { vi: 'Ranh giới O’Brien–Fleming: dừng sớm khi |zₖ| ≥ c · √(K / k)', en: 'O’Brien–Fleming bound: stop early when |zₖ| ≥ c · √(K / k)', zh: 'O’Brien–Fleming 边界：|zₖ| ≥ c · √(K / k) 方可提前终止' },
    body: {
      vi: 'Xem p-value mỗi ngày và dừng ngay khi p < 0,05 đẩy tỷ lệ dương tính giả lên 20–30%. Muốn dừng sớm thì dùng ranh giới tuần tự. Trước khi đọc kết quả, kiểm tra tỷ lệ chia nhóm (SRM); với thay đổi giao diện, chờ hiệu ứng mới lạ qua đi.',
      en: 'Stopping as soon as p < 0.05 inflates false positives to 20–30%. Use sequential boundaries for early stopping, check SRM first, and allow novelty effects to fade.',
      zh: '每天偷看并见 p < 0.05 即停会将假阳性推高至 20–30%。如需早停应采用序贯边界，并先核查 SRM 与新奇效应。',
    },
  },
];

const QUESTIONS: { vi: string; en: string; zh: string }[] = [
  { vi: 'Vì sao một chiến dịch có “ROI 20x” theo báo cáo CRM vẫn có thể lỗ? Dùng số liệu tab Kịch bản RFM để minh họa.', en: 'How can a CRM campaign reporting 20× ROI still lose money? Cite figures from the RFM tab.', zh: '为什么后台汇报“ROI 20x”的营销活动依然可能亏损？请结合 RFM 页数据说明。' },
  { vi: 'Với ngành mẹ và bé, vì sao voucher 10% cho Champions làm giảm lợi nhuận dù số đơn tăng? Tính phần trợ giá trên một khách.', en: 'In Mom & Baby, why does a 10% voucher to Champions cut profit even as orders grow?', zh: '母婴行业中为何给核心客发 10% 券订单涨了利润却降了？请核算单客补贴。' },
  { vi: 'Nhóm Ngủ đông nên được xử lý thế nào: gửi ít, gửi một lần thật mạnh, hay ngừng gửi? Lập luận bằng khái niệm sleeping dogs và chi phí chặn kênh.', en: 'How should you treat Hibernating customers? Argue via sleeping dogs and opt-out cost.', zh: '沉睡客应轻触达、强召回还是直接停发？请用“休眠犬”与失联成本论证。' },
  { vi: 'Doanh nghiệp chỉ có 600 lượt mỗi nhóm mỗi ngày. Có nên A/B test một thay đổi kỳ vọng tăng 3%? Đề xuất cách làm khác.', en: 'With only 600 users/arm/day, should you A/B test a +3% expected lift? Propose an alternative.', zh: '每天每组仅 600 流量时，是否适合 A/B 测试预期仅 +3% 的改动？请给出替代方案。' },
  { vi: 'Một bạn trong nhóm dừng thí nghiệm ở ngày 4 vì p = 0,03. Bạn giải thích với cả nhóm thế nào, và đề xuất quy trình gì cho các thí nghiệm sau?', en: 'A teammate stopped a test on Day 4 at p = 0.03. How do you explain the error and fix the team process?', zh: '同事在第 4 天因 p = 0.03 提前终止实验，你该如何复盘并规范流程？' },
  { vi: 'Mô hình này bỏ qua những gì so với thực tế? (gợi ý: cá nhân hóa theo từng khách, thời điểm gửi, chất lượng nội dung, kênh offline, tương tác giữa các kênh)', en: 'What real-world factors are omitted? (hints: 1:1 personalization, send timing, creative quality, offline, cross-channel effects)', zh: '该模型忽略了哪些现实因素？（提示：千人千面、发送时机、文案质量、线下与跨渠道协同）' },
];

const QUIZ: Record<string, { p1: number; mde: number }> = {
  beauty: { p1: 0.08, mde: 0.15 },
  fashion: { p1: 0.06, mde: 0.2 },
  fnb: { p1: 0.12, mde: 0.1 },
  mombaby: { p1: 0.1, mde: 0.15 },
};

export const CrmTheoryPanel: React.FC<{
  missions: Mission[];
  ind: IndustryModel;
  quizSolved: boolean;
  onQuizSolved: () => void;
  intelUnlocked: boolean;
}> = ({ missions, ind, quizSolved, onQuizSolved, intelUnlocked }) => {
  const { tx } = useTranslation();
  const [answer, setAnswer] = useState('');
  const [feedback, setFeedback] = useState<string | null>(null);
  const q = QUIZ[ind.id];
  const truth = sampleSizePerArm(q.p1, q.mde, 0.05, 0.8);
  const p2 = q.p1 * (1 + q.mde);

  const check = () => {
    const v = Number(answer.replace(/\./g, '').replace(',', '.'));
    if (!Number.isFinite(v) || v <= 0) {
      setFeedback(tx({ vi: 'Nhập một số nguyên, ví dụ 8500.', en: 'Enter a whole number, e.g. 8500.', zh: '请输入整数，例如 8500。' }));
      return;
    }
    const err = (v - truth) / truth;
    if (Math.abs(err) <= 0.08) {
      setFeedback(tx({ vi: `Chính xác: khoảng ${fmtNum(truth)} lượt mỗi nhóm, tổng ${fmtNum(truth * 2)} lượt.`, en: `Correct: ~${fmtNum(truth)} per arm (${fmtNum(truth * 2)} total).`, zh: `正确：每组约 ${fmtNum(truth)}，总计 ${fmtNum(truth * 2)}。` }));
      onQuizSolved();
    } else if (err > 0) {
      setFeedback(tx({ vi: 'Cao quá: kiểm tra lại z (1,96 và 0,84) và việc bình phương mức chênh tuyệt đối p₂ − p₁.', en: 'Too high: check z (1.96 & 0.84) and squaring p₂ − p₁.', zh: '偏高：请核对 z 值（1.96 与 0.84）及绝对差平方。' }));
    } else {
      setFeedback(tx({ vi: 'Thấp quá: MDE là tương đối, hãy đổi ra mức chênh tuyệt đối p₂ − p₁ = p₁ × MDE trước khi bình phương.', en: 'Too low: convert relative MDE into absolute delta p₂ − p₁ = p₁ × MDE first.', zh: '偏低：MDE 为相对增幅，须先算绝对差 p₂ − p₁ = p₁ × MDE 再平方。' }));
    }
  };

  return (
    <div className="space-y-6">
      <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-3">
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900 flex items-center gap-2">
          <GraduationCap className="w-4 h-4 text-brand-600" />
          {tx({ vi: 'Nhiệm vụ thực hành (tự kiểm tra theo kịch bản đang đặt)', en: 'Practice missions (auto-checked)', zh: '实训任务（自动检测）' })}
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
          {tx({ vi: 'Bài tập: tính cỡ mẫu A/B test bằng tay', en: 'Exercise: calculate A/B sample size manually', zh: '练习：手动计算 A/B 测试样本量' })}
        </h3>
        <div className="text-xs text-ink-700 leading-relaxed space-y-1">
          <p>
            {tx({
              vi: `${ind.titleVi}: tỷ lệ bấm vào tin ZNS hiện tại p₁ = ${fmtPct(q.p1 * 100)}. Nhóm muốn phát hiện mẫu tin mới tăng ít nhất ${fmtPct(q.mde * 100)} (tương đối), tức p₂ = ${fmtPct(p2 * 100, 1)}. Kiểm định hai phía, α = 5% (z = 1,96), power = 80% (z = 0,84).`,
              en: `${CRM_INDUSTRY_TEXT[ind.id] ? tx(CRM_INDUSTRY_TEXT[ind.id].title) : ind.titleVi}: baseline ZNS CTR p₁ = ${fmtPct(q.p1 * 100)}. Target relative MDE = ${fmtPct(q.mde * 100)} (p₂ = ${fmtPct(p2 * 100, 1)}). Two-sided test, α = 5% (z = 1.96), power = 80% (z = 0.84).`,
              zh: `${CRM_INDUSTRY_TEXT[ind.id] ? tx(CRM_INDUSTRY_TEXT[ind.id].title) : ind.titleVi}：当前 ZNS 点击率 p₁ = ${fmtPct(q.p1 * 100)}，拟检验相对增幅 MDE = ${fmtPct(q.mde * 100)}（即 p₂ = ${fmtPct(p2 * 100, 1)}）。双侧检验，α = 5% (z = 1.96)，检验力 = 80% (z = 0.84)。`,
            })}
          </p>
          <p>{tx({ vi: 'Hỏi: mỗi nhóm A và B cần bao nhiêu lượt nhận tin?', en: 'Question: how many users are needed per arm (A and B)?', zh: '问：A 组与 B 组各自需要多少样本？' })}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <input
            type="text"
            inputMode="numeric"
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            placeholder={tx({ vi: 'Ví dụ 8500', en: 'e.g. 8500', zh: '例如 8500' })}
            className="w-32 px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs font-semibold"
            aria-label={tx({ vi: 'Cỡ mẫu mỗi nhóm', en: 'Sample size per arm', zh: '每组样本量' })}
          />
          <span className="text-xs text-ink-600">{tx({ vi: 'lượt/nhóm', en: 'users/arm', zh: '人/组' })}</span>
          <button type="button" onClick={check} className="px-3 py-2 rounded-xl bg-ink-900 text-white text-xs font-bold">
            {tx({ vi: 'Kiểm tra', en: 'Check', zh: '校验' })}
          </button>
          {quizSolved && <span className="text-xs font-bold text-emerald-700">{tx({ vi: 'Đã giải', en: 'Solved', zh: '已完成' })}</span>}
        </div>
        {feedback && <p className="text-xs text-ink-700">{feedback}</p>}
        <p className="text-[11px] text-ink-500">{tx({ vi: 'Sai số cho phép ±8%. Đổi ngành là đổi đề. Kiểm tra lại bằng phần “Lập kế hoạch” ở tab A/B test.', en: 'Tolerance ±8%. Switch industries for a new prompt. Verify with the Planner on the A/B tab.', zh: '允许误差 ±8%。切换行业即换题，可在 A/B 页规划器中验算。' })}</p>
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
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900">{tx({ vi: 'Tham số mô hình theo ngành', en: 'Industry model parameters', zh: '各行业模型参数' })}</h3>
        {intelUnlocked ? (
          <div className="overflow-x-auto space-y-2">
            <table className="w-full text-xs text-left [&_td]:whitespace-nowrap [&_th]:whitespace-nowrap min-w-[760px]">
              <thead>
                <tr className="border-b border-slate-200 text-ink-500">
                  <th className="py-2 pr-2">{tx({ vi: 'Ngành', en: 'Industry', zh: '行业' })}</th>
                  <th className="py-2 px-2 text-right">{tx({ vi: 'Khách • AOV • biên', en: 'Customers • AOV • margin', zh: '客户 • 客单 • 毛利' })}</th>
                  <th className="py-2 px-2 text-right">{tx({ vi: 'Tự mua lại/tháng (Ch • Lo • Mới • AR • NĐ)', en: 'Base buy/mo (Ch • Lo • New • AR • Hib)', zh: '自然复购% (核心•忠诚•新•预警•沉睡)' })}</th>
                  <th className="py-2 px-2 text-right">{tx({ vi: 'Uplift tối đa (điểm %)', en: 'Max uplift (pp)', zh: '最大提升 (pp)' })}</th>
                  <th className="py-2 px-2 text-right">{tx({ vi: 'Nhạy voucher', en: 'Voucher sens.', zh: '券敏感度' })}</th>
                  <th className="py-2 pl-2 text-right">{tx({ vi: 'Tới được: push • email • ZNS • SMS', en: 'Reach: push • email • ZNS • SMS', zh: '触达率：推送•邮件•ZNS•短信' })}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {INDUSTRIES.map((i) => (
                  <tr key={i.id} className={i.id === ind.id ? 'bg-brand-50/60' : ''}>
                    <td className="py-2 pr-2 font-bold">{CRM_INDUSTRY_TEXT[i.id] ? tx(CRM_INDUSTRY_TEXT[i.id].title) : i.titleVi}</td>
                    <td className="py-2 px-2 text-right tabular-nums">
                      {fmtNum(i.customers)} • {fmtVnd(i.aovVnd)} • {i.marginPct}%
                    </td>
                    <td className="py-2 px-2 text-right tabular-nums">{SEGMENT_IDS.map((s) => i.baseBuyPct[s]).join(' • ')}</td>
                    <td className="py-2 px-2 text-right tabular-nums">{SEGMENT_IDS.map((s) => i.upliftPp[s]).join(' • ')}</td>
                    <td className="py-2 px-2 text-right tabular-nums">{i.voucherSens}</td>
                    <td className="py-2 pl-2 text-right tabular-nums">{CHANNEL_IDS.map((c) => fmtPct(i.reach[c] * 100)).join(' • ')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="text-[11px] text-ink-500">
              {tx({ vi: 'Kênh:', en: 'Channels:', zh: '渠道：' })}{' '}
              {CHANNEL_IDS.map((c) => `${CRM_CHANNEL_TEXT[c] ? tx(CRM_CHANNEL_TEXT[c].title) : CHANNELS[c].titleVi} ${fmtVnd(CHANNELS[c].costVnd)} (attn ${CHANNELS[c].engagement}, opt-out ${fmtPct(CHANNELS[c].optOutPerMsg * 100, 1)})`).join('; ')}.
            </p>
          </div>
        ) : (
          <p className="text-xs text-ink-500 inline-flex items-center gap-1.5">
            <Lock className="w-3.5 h-3.5" />
            {tx({
              vi: 'Mở Nghiên cứu thị trường (miễn phí ở Sandbox, tính phí nếu dùng cho chiến dịch) để xem tham số của cả 4 ngành và toàn bộ lịch bối cảnh của chiến dịch.',
              en: 'Unlock Market Research (free in Sandbox, billed during campaign) to view all 4 industry parameters and the full event schedule.',
              zh: '解锁市场调研（沙盒免费，战役计费）即可查看全部 4 个行业参数及完整事件日历。',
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
          {QUESTIONS.map((x) => (
            <li key={x.en}>{tx(x)}</li>
          ))}
        </ol>
      </section>

      <section className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-3">
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900">
          {tx({ vi: 'Nguồn tham chiếu và giới hạn của mô hình', en: 'Reference benchmarks & model limitations', zh: '参考来源与模型局限' })}
        </h3>
        <ul className="space-y-1.5 text-xs">
          {CRM_SOURCES.map((s, idx) => (
            <li key={s.url}>
              <a href={s.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-brand-700 hover:underline inline-flex items-center gap-1">
                {s.label}
                <ExternalLink className="w-3 h-3" />
              </a>
              <span className="text-ink-600"> — {CRM_SOURCE_NOTES[idx] ? tx(CRM_SOURCE_NOTES[idx]) : s.noteVi}</span>
            </li>
          ))}
        </ul>
        <p className="text-[11px] text-ink-500 leading-relaxed">
          {tx({
            vi: 'Giá ZNS lấy theo bảng giá công khai; giá email, push, SMS brandname là mức tham khảo phổ biến. Tỷ lệ mua lại, uplift, tỷ lệ chặn, độ nhạy voucher và ma trận dịch chuyển là giả định giảng dạy, không phải dữ liệu của doanh nghiệp thật. Mô hình coi mọi khách trong một nhóm như nhau, bỏ qua cá nhân hóa từng người, tương tác giữa các kênh và kênh offline.',
            en: 'ZNS pricing follows public 2025 rate cards; email, push, and SMS are common market benchmarks. Repurchase rates, uplift, opt-outs, elasticity, and transitions are teaching assumptions. Individual-level personalization, cross-channel effects, and offline touchpoints are omitted.',
            zh: 'ZNS 报价依据公开价目表；邮件/推送/短信为市场参考价。复购率、uplift、退订率及转移矩阵均为教学假设。暂未纳入单客个性化、跨渠道协同及线下触点。',
          })}
        </p>
      </section>
    </div>
  );
};
