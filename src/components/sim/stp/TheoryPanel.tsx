import React, { useMemo, useState } from 'react';
import { BookOpen, Calculator, CheckCircle2, Circle, ExternalLink, GraduationCap, Lock, MessagesSquare } from 'lucide-react';
import { CHANNEL_IDS, INDUSTRIES, STP_SOURCES, type IndustryModel } from '../../../services/stp4p/presets';
import { ALPHA, snapPrice, weightedDistance, type Pos } from '../../../services/stp4p/engine';
import type { Mission } from '../budget/TheoryPanel';
import { fmtNum, fmtPct, fmtVnd } from '../budget/format';
import { useTranslation } from '../../../i18n';
import {
  STP_SOURCE_NOTES,
  stpChannelTitle,
  stpCompTitle,
  stpIndTitle,
  stpSegTitle,
} from '../simText';

const CONCEPTS_I18N: { title: { vi: string; en: string; zh: string }; formula?: { vi: string; en: string; zh: string }; body: { vi: string; en: string; zh: string } }[] = [
  {
    title: { vi: '1. Phân khúc thị trường', en: '1. Market Segmentation', zh: '1. 市场细分' },
    formula: {
      vi: 'Biến phân khúc: nhân khẩu • địa lý • tâm lý • hành vi (lợi ích tìm kiếm, nơi mua, mức sử dụng)',
      en: 'Variables: demographic • geographic • psychographic • behavioral (benefits, channel, usage)',
      zh: '细分维度：人口 • 地理 • 心理 • 行为（利益诉求、渠道习惯、使用频次）',
    },
    body: {
      vi: 'Phân khúc tốt phải đo lường được, đủ lớn, tiếp cận được, khác biệt trong cách phản ứng và hành động được. Trong lab, mỗi phân khúc khác nhau ở điểm lý tưởng, độ nhạy giá, nơi mua và kênh tiếp nhận thông tin.',
      en: 'Strong segments are measurable, substantial, accessible, differentiable, and actionable. In this lab they differ by ideal point, price sensitivity, shopping channel, and media habit.',
      zh: '有效细分需可衡量、够大、可触达、有差异且可执行。本实验室以理想点、价格敏感度、购买渠道与媒介习惯区分客群。',
    },
  },
  {
    title: { vi: '2. Đánh giá và chọn thị trường mục tiêu', en: '2. Targeting & Evaluation', zh: '2. 目标市场评估与选择' },
    formula: {
      vi: 'Điểm hấp dẫn = Σ trọng số × điểm tiêu chí (quy mô, tăng trưởng, cạnh tranh, biên lợi nhuận, phù hợp năng lực)',
      en: 'Attractiveness = Σ weight × score (size, growth, rivalry, margin, capability fit)',
      zh: '吸引力 = Σ 权重 × 得分（规模、增速、竞争、毛利、能力匹配）',
    },
    body: {
      vi: 'Ba cách phủ thị trường: tập trung một phân khúc, chuyên môn hóa vài phân khúc, hoặc đại trà. Phân khúc lớn nhất thường đã có người dẫn đầu; khoảng trống (white space) hấp dẫn khi đủ lớn và đủ biên.',
      en: 'Three coverage options: concentrated, selective, or undifferentiated. The biggest segment usually has a strong incumbent; white space works when big and profitable enough.',
      zh: '三种覆盖策略：集中单一、选择双细分、无差异大众。最大细分多有强龙头；容量与毛利兼具的空白地带更具吸引力。',
    },
  },
  {
    title: { vi: '3. Bản đồ nhận thức và điểm lý tưởng', en: '3. Perceptual Map & Ideal Points', zh: '3. 感知定位图与理想点' },
    formula: { vi: 'd = √(w₁(x₁ − x₁*)² + w₂(x₂ − x₂*)²)', en: 'd = √(w₁(x₁ − x₁*)² + w₂(x₂ − x₂*)²)', zh: 'd = √(w₁(x₁ − x₁*)² + w₂(x₂ − x₂*)²)' },
    body: {
      vi: 'Bản đồ nhận thức đặt thương hiệu theo cách khách cảm nhận trên hai thuộc tính quan trọng. Điểm lý tưởng là tổ hợp thuộc tính phân khúc mong muốn; trọng số w cho biết thuộc tính nào khách để ý hơn.',
      en: 'Perceptual maps chart brands on two key attributes. Ideal points capture what each segment wants; weights w reflect attribute importance.',
      zh: '感知图基于两项关键属性刻画品牌认知。理想点代表细分预期，权重 w 表示属性重要程度。',
    },
  },
  {
    title: { vi: '4. Mô hình lựa chọn logit', en: '4. Logit Choice Model', zh: '4. Logit 选择模型' },
    formula: {
      vi: 'Uⱼ = −α·dⱼ − β·ln(Pⱼ / P_ref)   •   Thị phần ⱼ = Aⱼ·Dⱼ·e^Uⱼ / (e^U₀ + Σₖ Aₖ·Dₖ·e^Uₖ)',
      en: 'Uⱼ = −α·dⱼ − β·ln(Pⱼ / P_ref)   •   Shareⱼ = Aⱼ·Dⱼ·e^Uⱼ / (e^U₀ + Σₖ Aₖ·Dₖ·e^Uₖ)',
      zh: 'Uⱼ = −α·dⱼ − β·ln(Pⱼ / P_ref)   •   份额ⱼ = Aⱼ·Dⱼ·e^Uⱼ / (e^U₀ + Σₖ Aₖ·Dₖ·e^Uₖ)',
    },
    body: {
      vi: 'Khách chọn phương án có độ hữu dụng cao, nhưng có yếu tố ngẫu nhiên nên không ai lấy hết thị trường. A là nhận biết, D là độ phủ: thương hiệu không ai biết hoặc không có trên kệ thì không được cân nhắc, dù sản phẩm tốt.',
      en: 'Buyers prefer higher utility with random taste shocks. A is awareness and D is availability: unknown or out-of-stock brands never enter the consideration set.',
      zh: '顾客偏好高实用度但存在随机偏好。A 为知名度、D 为渠道可得性：无人知晓或无货的品牌即便再好也不会被纳入考虑。',
    },
  },
  {
    title: { vi: '5. Định vị: POP, POD và tuyên bố định vị', en: '5. Positioning: POP, POD & Statement', zh: '5. 定位：POP、POD 与定位陈述' },
    formula: {
      vi: 'Dành cho [mục tiêu], [thương hiệu] là [loại sản phẩm] [điểm khác biệt] vì [lý do tin]',
      en: 'For [target], [brand] is the [frame] that [POD] because [RTB]',
      zh: '面向 [目标]，[品牌] 是 [品类] 中 [差异点] 的选择，因为 [信任状]',
    },
    body: {
      vi: 'Điểm tương đồng (POP) để được đưa vào danh sách cân nhắc, điểm khác biệt (POD) để được chọn. Định vị sát đối thủ mạnh hơn mà không có POD là đối đầu trực diện; không gần phân khúc nào là mắc kẹt ở giữa.',
      en: 'Points of parity (POP) earn consideration; points of difference (POD) win the choice. Sitting on a leader with no POD is head-on war; sitting near nobody leaves you stuck in the middle.',
      zh: '共同点 (POP) 赢得入围，差异点 (POD) 赢得成交。无差异紧贴龙头是正面硬刚，远离所有细分则是陷入中间地带。',
    },
  },
  {
    title: { vi: '6. Price: giá theo giá trị', en: '6. Price: Value-based Pricing', zh: '6. Price：基于价值的定价' },
    formula: {
      vi: 'Độ co giãn giá của thương hiệu ε ≈ β·(1 − thị phần)   •   Lợi nhuận tối đa khi (P − c)/P ≈ 1/ε',
      en: 'Brand elasticity ε ≈ β·(1 − share)   •   Profit peaks when (P − c)/P ≈ 1/ε',
      zh: '品牌价格弹性 ε ≈ β·(1 − 份额)   •   利润峰值满足 (P − c)/P ≈ 1/ε',
    },
    body: {
      vi: 'Phân khúc nhạy giá (β cao) chỉ chấp nhận biên mỏng; phân khúc ít nhạy giá cho phép định giá cao nếu sản phẩm thật sự khớp nhu cầu. Giá cũng là một tín hiệu định vị: giá rẻ hơn hẳn có thể làm loãng hình ảnh cao cấp.',
      en: 'Price-sensitive segments (high β) allow thin margins; less sensitive ones support premiums when fit is tight. Price also signals positioning.',
      zh: '高敏感客群只接受薄利；低敏感客群在高度匹配时愿付溢价。价格本身也是定位信号。',
    },
  },
  {
    title: { vi: '7. Place và Promotion: hai loại “sẵn có”', en: '7. Place & Promotion: Dual Availability', zh: '7. Place 与 Promotion：双重可得性' },
    formula: {
      vi: 'Nhận biết = A_max · Eʰ / (Kʰ + Eʰ)   •   Độ phủ có trọng số = Σ thói quen mua kênh × độ phủ^0,7',
      en: 'Awareness = A_max · Eʰ / (Kʰ + Eʰ)   •   Availability = Σ channel habit × cov^0.7',
      zh: '知名度 = A_max · Eʰ / (Kʰ + Eʰ)   •   加权可得性 = Σ 渠道习惯 × 覆盖率^0.7',
    },
    body: {
      vi: 'Theo Ehrenberg-Bass, thương hiệu tăng trưởng nhờ “sẵn có trong tâm trí” (dễ được nghĩ tới) và “sẵn có ở điểm bán” (dễ mua). Phủ kênh và quảng cáo đều có lợi suất giảm dần, nên chọn đúng kênh của khách mục tiêu quan trọng hơn phủ mọi nơi.',
      en: 'Per Ehrenberg-Bass, brands grow via mental availability and physical availability. Both face diminishing returns, so targeting beats spreading thin.',
      zh: '据 Ehrenberg-Bass 理论，品牌依靠心智可得性与实体可得性增长；二者均遵循边际递减，精准渠道优于盲目全铺。',
    },
  },
  {
    title: { vi: '8. Tái định vị cần thời gian', en: '8. Repositioning Takes Time', zh: '8. 再定位需要时间' },
    formula: {
      vi: 'Nhận thứcₜ = Nhận thứcₜ₋₁ + (Sản phẩm − Nhận thứcₜ₋₁) × tốc độ (0,25–0,75)',
      en: 'Perceptionₜ = Perceptionₜ₋₁ + (Product − Perceptionₜ₋₁) × speed (0.25–0.75)',
      zh: '认知ₜ = 认知ₜ₋₁ + (真实产品 − 认知ₜ₋₁) × 速率 (0.25–0.75)',
    },
    body: {
      vi: 'Đổi sản phẩm tốn chi phí một lần và khách không cập nhật ngay. Truyền thông mạnh, nhất quán, nhắm đúng mục tiêu giúp nhận thức dịch nhanh hơn. Đổi hướng liên tục khiến nhận thức luôn đuổi theo sản phẩm.',
      en: 'Product changes carry one-off costs and perception lags behind. Strong, consistent, focused media speeds convergence; frequent pivots keep perception chasing.',
      zh: '产品改造需一次性成本且认知滞后；持续聚焦的传播加速收敛，频繁摇摆会导致认知始终落后于产品。',
    },
  },
];

const QUESTIONS_I18N: { vi: string; en: string; zh: string }[] = [
  {
    vi: 'Ma trận hấp dẫn của bạn xếp phân khúc nào đứng đầu? Phân khúc đó có phải là nơi lab cho lợi nhuận cao nhất không? Giải thích chênh lệch.',
    en: 'Which segment topped your attractiveness matrix? Did it also deliver the highest lab profit? Explain any gap.',
    zh: '吸引力矩阵排第一的是哪个细分？它是否带来最高利润？解释差异原因。',
  },
  {
    vi: 'Vì sao một thương hiệu nhỏ không nên đối đầu trực diện với người dẫn đầu ở phân khúc lớn nhất, kể cả khi sản phẩm tốt bằng?',
    en: 'Why shouldn’t a small brand clash head-on with the leader in the largest segment, even with an equal product?',
    zh: '为什么小品牌即使产品不输，也不应在最大细分与龙头正面硬刚？',
  },
  {
    vi: 'Khi đối thủ bắt chước đúng vị trí của bạn với giá rẻ hơn 10%, bạn nên giảm giá, dời vị trí hay tăng nhận biết? Lập luận bằng công thức thị phần.',
    en: 'When a copycat matches your position 10% cheaper, should you cut price, reposition, or raise awareness? Use the share formula.',
    zh: '当模仿者以低 10% 的价格贴身复制时，你应降价、移位还是提知名度？结合份额公式论证。',
  },
  {
    vi: '(Ngành trà) Một bạn chọn mục tiêu “Người chăm sóc sức khỏe” nhưng vẫn phủ tạp hóa 90% và quảng cáo TV là chính. Các chỉ số nhất quán nào sẽ thấp và vì sao?',
    en: '(RTD Tea) A student targets “Health-conscious 30+” yet keeps 90% general-trade coverage and mostly TV ads. Which consistency scores drop and why?',
    zh: '（即饮茶）若目标选“30+ 健康人群”却仍铺 90% 杂货店并主投电视，哪些一致性得分会偏低？',
  },
  {
    vi: 'Trong ngành xe máy điện, chính sách vùng phát thải thấp làm phân khúc nào hấp dẫn hơn? Doanh nghiệp nên định vị trước hay chờ chính sách có hiệu lực?',
    en: 'In electric motorbikes, which segment benefits most from low-emission zones? Should brands position ahead of enforcement or wait?',
    zh: '在电摩行业，低排放区政策利好哪个细分？企业应提前卡位还是等政策落地？',
  },
  {
    vi: 'Mô hình này bỏ qua những gì so với thực tế? (gợi ý: nhiều dòng sản phẩm, hình ảnh thương hiệu ngoài hai thuộc tính, phản ứng đối thủ phức tạp, dữ liệu khảo sát nhiễu)',
    en: 'What real-world factors does this model omit? (hint: multi-SKU portfolios, brand equity beyond two axes, strategic rivals, noisy surveys)',
    zh: '相比现实商业环境，该模型忽略了哪些因素？（如多 SKU 矩阵、双轴之外的品牌资产、博弈反击、调研误差）',
  },
];

function quizFor(ind: IndustryModel) {
  const s = ind.segments[1];
  const pos: Pos = [Math.min(10, s.ideal[0] + 1), Math.max(0, s.ideal[1] - 1)];
  const price = snapPrice(ind, s.refPriceVnd * 1.2);
  const comps = ind.competitors.map((c) => ({
    id: c.id,
    title: c.titleVi,
    u: Math.round((-ALPHA * weightedDistance(c.pos, s.ideal, s.weights) - s.priceSens * Math.log(c.priceVnd / s.refPriceVnd)) * 100) / 100,
  }));
  const uYou = -ALPHA * weightedDistance(pos, s.ideal, s.weights) - s.priceSens * Math.log(price / s.refPriceVnd);
  const share = Math.exp(uYou) / (1 + Math.exp(uYou) + comps.reduce((a, c) => a + Math.exp(c.u), 0));
  return { s, pos, price, comps, uYou, share };
}

export const StpTheoryPanel: React.FC<{
  missions: Mission[];
  ind: IndustryModel;
  quizSolved: boolean;
  onQuizSolved: () => void;
  intelUnlocked: boolean;
}> = ({ missions, ind, quizSolved, onQuizSolved, intelUnlocked }) => {
  const { tx } = useTranslation();
  const [answer, setAnswer] = useState('');
  const [feedback, setFeedback] = useState<string | null>(null);
  const q = useMemo(() => quizFor(ind), [ind]);

  const check = () => {
    const v = Number(answer.replace(',', '.').replace('%', ''));
    if (!Number.isFinite(v) || v <= 0 || v >= 100) {
      setFeedback(tx({ vi: 'Nhập thị phần dạng phần trăm, ví dụ 23,5.', en: 'Enter market share as a percentage, e.g. 23.5.', zh: '请输入百分比形式的份额，例如 23.5。' }));
      return;
    }
    const truth = q.share * 100;
    if (Math.abs(v - truth) <= 1.5) {
      setFeedback(
        tx({
          vi: `Chính xác: U của bạn ≈ ${q.uYou.toFixed(2)}, thị phần ≈ ${fmtPct(truth, 1)}.`,
          en: `Correct: your utility U ≈ ${q.uYou.toFixed(2)}, share ≈ ${fmtPct(truth, 1)}.`,
          zh: `回答正确：你的效用 U ≈ ${q.uYou.toFixed(2)}，份额 ≈ ${fmtPct(truth, 1)}。`,
        }),
      );
      onQuizSolved();
    } else if (v > truth) {
      setFeedback(
        tx({
          vi: 'Cao quá: kiểm tra dấu âm của khoảng cách và của phần giá (giá cao hơn giá quen trả làm U giảm), và nhớ mẫu số có e⁰ = 1 của phương án không mua.',
          en: 'Too high: check the negative signs on distance and price ratio, and include e⁰ = 1 for the no-buy option in the denominator.',
          zh: '偏高：请检查距离项与价格项的负号，且分母需加上不购买选项 e⁰ = 1。',
        }),
      );
    } else {
      setFeedback(
        tx({
          vi: 'Thấp quá: khoảng cách có trọng số lấy căn bậc hai của tổng w × chênh lệch², và ln(1,2) ≈ 0,18 chứ không phải 0,2 × β.',
          en: 'Too low: weighted distance is the square root of Σw·Δ², and ln(1.2) ≈ 0.18 rather than 0.2.',
          zh: '偏低：加权距离是 Σw·Δ² 的平方根，且 ln(1.2) ≈ 0.18 而非 0.2。',
        }),
      );
    }
  };

  return (
    <div className="space-y-6">
      <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-3">
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900 flex items-center gap-2">
          <GraduationCap className="w-4 h-4 text-brand-600" />
          {tx({ vi: 'Nhiệm vụ thực hành (tự kiểm tra theo phương án đang đặt)', en: 'Practice missions (auto-checked)', zh: '实践任务（按当前方案自动校验）' })}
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
          {tx({ vi: 'Bài tập: tính thị phần bằng mô hình logit', en: 'Exercise: calculate logit market share', zh: '练习：用 Logit 模型计算份额' })}
        </h3>
        <div className="text-xs text-ink-700 leading-relaxed space-y-1.5">
          <p>
            {tx({
              vi: `Phân khúc ${q.s.titleVi} có điểm lý tưởng (${q.s.ideal[0]}; ${q.s.ideal[1]}), trọng số w = (${q.s.weights[0]}; ${q.s.weights[1]}), β = ${q.s.priceSens}, giá quen trả ${fmtVnd(q.s.refPriceVnd)}. Hệ số khoảng cách α = ${ALPHA}.`,
              en: `Segment ${stpSegTitle(ind.id, q.s.id, q.s.titleVi)} has ideal point (${q.s.ideal[0]}; ${q.s.ideal[1]}), weights w = (${q.s.weights[0]}; ${q.s.weights[1]}), β = ${q.s.priceSens}, reference price ${fmtVnd(q.s.refPriceVnd)}. Distance factor α = ${ALPHA}.`,
              zh: `细分「${stpSegTitle(ind.id, q.s.id, q.s.titleVi)}」理想点 (${q.s.ideal[0]}; ${q.s.ideal[1]})，权重 w = (${q.s.weights[0]}; ${q.s.weights[1]})，β = ${q.s.priceSens}，参考价 ${fmtVnd(q.s.refPriceVnd)}，距离系数 α = ${ALPHA}。`,
            })}
          </p>
          <p>
            {tx({
              vi: `Sản phẩm của bạn đặt ở (${q.pos[0]}; ${q.pos[1]}), giá ${fmtVnd(q.price)}. Độ hữu dụng của ba đối thủ: ${q.comps.map((c) => `${c.title} U = ${c.u.toFixed(2).replace('.', ',')}`).join('; ')}. Phương án không mua có U₀ = 0. Giả sử mọi thương hiệu đều được biết đến và có mặt đầy đủ (A = D = 1).`,
              en: `Your product is placed at (${q.pos[0]}; ${q.pos[1]}) priced at ${fmtVnd(q.price)}. Competitor utilities: ${q.comps.map((c) => `${stpCompTitle(ind.id, c.id, c.title)} U = ${c.u.toFixed(2)}`).join('; ')}. No-buy utility U₀ = 0. Assume full awareness and availability (A = D = 1).`,
              zh: `你的产品坐标为 (${q.pos[0]}; ${q.pos[1]})，定价 ${fmtVnd(q.price)}。三家竞品效用：${q.comps.map((c) => `${stpCompTitle(ind.id, c.id, c.title)} U = ${c.u.toFixed(2)}`).join('；')}。不购买效用 U₀ = 0。假设所有品牌知名度与铺货均为 100%（A = D = 1）。`,
            })}
          </p>
          <p>{tx({ vi: 'Hỏi: thị phần của bạn trong phân khúc này là bao nhiêu phần trăm?', en: 'Question: what is your market share (%) in this segment?', zh: '问题：你在该细分市场的份额是多少（%）？' })}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <input
            type="text"
            inputMode="decimal"
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            placeholder={tx({ vi: 'Ví dụ 23,5', en: 'e.g. 23.5', zh: '例如 23.5' })}
            className="w-32 px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs font-semibold"
            aria-label={tx({ vi: 'Thị phần của bạn (%)', en: 'Your share (%)', zh: '你的市场份额 (%)' })}
          />
          <span className="text-xs text-ink-600">%</span>
          <button type="button" onClick={check} className="px-3 py-2 rounded-xl bg-ink-900 text-white text-xs font-bold">
            {tx({ vi: 'Kiểm tra', en: 'Check', zh: '检查' })}
          </button>
          {quizSolved && <span className="text-xs font-bold text-emerald-700">{tx({ vi: 'Đã giải', en: 'Solved', zh: '已通过' })}</span>}
        </div>
        {feedback && <p className="text-xs text-ink-700">{feedback}</p>}
        <p className="text-[11px] text-ink-500">{tx({ vi: 'Sai số cho phép ±1,5 điểm %. Đổi ngành là đổi đề.', en: 'Tolerance ±1.5pp. Switching industries generates a new problem.', zh: '允许误差 ±1.5 个百分点，切换行业将生成新题。' })}</p>
      </section>

      <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-4">
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900 flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-brand-600" />
          {tx({ vi: 'Kiến thức nền của mô phỏng', en: 'Core theory behind this simulation', zh: '模拟核心理论' })}
        </h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {CONCEPTS_I18N.map((c) => (
            <div key={c.title.vi} className="rounded-xl border border-slate-200 p-4 space-y-2">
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
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900">{tx({ vi: 'Tham số mô hình theo ngành', en: 'Model parameters by industry', zh: '各行业模型参数' })}</h3>
        {intelUnlocked ? (
          <div className="overflow-x-auto space-y-3">
            {INDUSTRIES.map((i) => (
              <div key={i.id} className={`rounded-xl border p-3 ${i.id === ind.id ? 'border-brand-300 bg-brand-50/40' : 'border-slate-200'}`}>
                <div className="text-xs font-extrabold text-ink-900 mb-1">
                  {stpIndTitle(i.id, i.titleVi)}: {tx({ vi: 'giá vốn nền', en: 'base COGS', zh: '基础成本' })} {fmtVnd(i.baseCostVnd)}, +{fmtVnd(i.attrs[0].costAt10)} / +{fmtVnd(i.attrs[1].costAt10)} {tx({ vi: 'ở mức 10; biên kênh', en: 'at level 10; margins', zh: '满分附加；渠道扣点' })}{' '}
                  {CHANNEL_IDS.map((c) => `${stpChannelTitle(i.id, c, i.channels[c].titleVi)} ${i.channels[c].marginPct}%`).join(', ')}
                </div>
                <table className="w-full text-[11px] text-left [&_td]:whitespace-nowrap [&_th]:whitespace-nowrap min-w-[640px]">
                  <thead>
                    <tr className="text-ink-500">
                      <th className="py-1 pr-2">{tx({ vi: 'Phân khúc', en: 'Segment', zh: '细分市场' })}</th>
                      <th className="py-1 px-2 text-right">{tx({ vi: 'Điểm lý tưởng', en: 'Ideal point', zh: '理想点' })}</th>
                      <th className="py-1 px-2 text-right">{tx({ vi: 'Trọng số', en: 'Weights', zh: '权重' })}</th>
                      <th className="py-1 px-2 text-right">β</th>
                      <th className="py-1 px-2 text-right">{tx({ vi: 'Giá quen trả', en: 'Ref price', zh: '参考价' })}</th>
                      <th className="py-1 pl-2 text-right">{tx({ vi: 'Nhu cầu/quý', en: 'Demand/qtr', zh: '季度需求' })}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {i.segments.map((s) => (
                      <tr key={s.id}>
                        <td className="py-0.5 pr-2">{stpSegTitle(i.id, s.id, s.titleVi)}</td>
                        <td className="py-0.5 px-2 text-right tabular-nums">
                          ({s.ideal[0]}; {s.ideal[1]})
                        </td>
                        <td className="py-0.5 px-2 text-right tabular-nums">
                          {s.weights[0]} / {s.weights[1]}
                        </td>
                        <td className="py-0.5 px-2 text-right tabular-nums">{s.priceSens}</td>
                        <td className="py-0.5 px-2 text-right tabular-nums">{fmtVnd(s.refPriceVnd)}</td>
                        <td className="py-0.5 pl-2 text-right tabular-nums">{fmtNum(s.potential)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-xs text-ink-500 inline-flex items-center gap-1.5">
            <Lock className="w-3.5 h-3.5" />
            {tx({
              vi: 'Mở Nghiên cứu thị trường (miễn phí ở Sandbox, tính phí nếu dùng cho chiến dịch) để xem điểm lý tưởng chính xác, độ nhạy giá của cả 4 ngành, bản đồ nhiệt lợi nhuận và lịch biến cố của chiến dịch.',
              en: 'Unlock Market Research (free in Sandbox, paid deduction in Campaign) to inspect exact ideal points, price sensitivities across all 4 industries, the profit heatmap, and event schedule.',
              zh: '解锁市场调研（沙盒免费，战役模式扣费）可查看精确理想点、4 大行业敏感度、利润热力图与战役事件日程。',
            })}
          </p>
        )}
      </section>

      <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-3">
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900 flex items-center gap-2">
          <MessagesSquare className="w-4 h-4 text-brand-600" />
          {tx({ vi: 'Câu hỏi thảo luận trên lớp', en: 'Classroom discussion questions', zh: '课堂讨论题' })}
        </h3>
        <ol className="list-decimal pl-5 space-y-1.5 text-xs text-ink-700 leading-relaxed">
          {QUESTIONS_I18N.map((x) => (
            <li key={x.vi}>{tx(x)}</li>
          ))}
        </ol>
      </section>

      <section className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-3">
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900">{tx({ vi: 'Nguồn tham chiếu và giới hạn của mô hình', en: 'References & model limitations', zh: '参考来源与模型局限' })}</h3>
        <ul className="space-y-1.5 text-xs">
          {STP_SOURCES.map((s, idx) => (
            <li key={s.url}>
              <a href={s.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-brand-700 hover:underline inline-flex items-center gap-1">
                {s.label}
                <ExternalLink className="w-3 h-3" />
              </a>
              <span className="text-ink-600"> — {STP_SOURCE_NOTES[idx] ? tx(STP_SOURCE_NOTES[idx]) : s.noteVi}</span>
            </li>
          ))}
        </ul>
        <p className="text-[11px] text-ink-500 leading-relaxed">
          {tx({
            vi: 'Khoảng giá bán lẻ, biên kênh và bối cảnh thị trường lấy theo mức phổ biến năm 2026. Quy mô phân khúc, điểm lý tưởng, độ nhạy giá, chi phí và đối thủ là giả định giảng dạy (tên đối thủ là tên mô phỏng), không phải dữ liệu của doanh nghiệp thật. Mô hình giả định mỗi thương hiệu chỉ có một sản phẩm và khách cảm nhận thương hiệu chỉ qua hai thuộc tính.',
            en: 'Retail price ranges, channel margins, and market context reflect typical 2026 Vietnam benchmarks. Segment sizes, ideal points, sensitivities, costs, and rival names are teaching assumptions, not real company data. Each brand offers a single SKU judged on two attributes.',
            zh: '零售价格区间、渠道扣点与市场背景参考 2026 年越南典型水平；细分规模、理想点、敏感度、成本与竞品均为教学假设。模型假设每品牌仅单一产品且由双属性刻画。',
          })}
        </p>
      </section>
    </div>
  );
};
