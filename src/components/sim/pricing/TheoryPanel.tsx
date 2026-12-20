import React, { useMemo, useState } from 'react';
import { BookOpen, Calculator, CheckCircle2, Circle, ExternalLink, GraduationCap, Lock, MessagesSquare } from 'lucide-react';
import { INDUSTRIES, PRICING_SOURCES, type IndustryModel } from '../../../services/pricingPsych/presets';
import { REF_ADAPT, REF_OWN_WEIGHT } from '../../../services/pricingPsych/engine';
import type { Mission } from '../budget/TheoryPanel';
import { fmtNum, fmtPct } from '../budget/format';
import { fmtPrice } from '../pricing/format';
import { useTranslation } from '../../../i18n';
import {
  PRICING_SOURCE_NOTES,
  prIndTitle,
  prIndUnit,
  prRivalTitle,
  prSegTitle,
  prTierTitle,
} from '../simText';

const CONCEPTS_I18N: { title: { vi: string; en: string; zh: string }; formula?: { vi: string; en: string; zh: string }; body: { vi: string; en: string; zh: string } }[] = [
  {
    title: { vi: '1. Ba căn cứ định giá', en: '1. Three Pricing Anchors', zh: '1. 定价三大锚点' },
    formula: {
      vi: 'Sàn = giá vốn • Trần = giá trị khách cảm nhận • Giữa = giá đối thủ và mục tiêu',
      en: 'Floor = COGS • Ceiling = perceived value • Band = rivals & goals',
      zh: '底线 = 成本 • 上限 = 顾客感知价值 • 区间 = 竞品与目标',
    },
    body: {
      vi: 'Định giá cộng chi phí (giá vốn × hệ số) dễ làm nhưng bỏ qua khách và đối thủ. Định giá theo giá trị hỏi khách sẵn sàng trả bao nhiêu cho lợi ích nhận được. Bảng giá cũ của mọi ngành trong lab đều đặt theo kiểu cộng chi phí rồi làm tròn.',
      en: 'Cost-plus pricing ignores buyers and rivals. Value-based pricing anchors on willingness to pay. Legacy prices across all lab industries use cost-plus.',
      zh: '成本加成忽略客户与竞品；价值定价着眼支付意愿。实验室各行业旧定价均采用成本加成取整。',
    },
  },
  {
    title: { vi: '2. Độ co giãn và quy tắc Lerner', en: '2. Elasticity & Lerner Rule', zh: '2. 弹性与勒纳法则' },
    formula: {
      vi: 'ε = %ΔQ / %ΔP   •   Lợi nhuận tối đa khi (P − c)/P = 1/|ε|',
      en: 'ε = %ΔQ / %ΔP   •   Profit peaks at (P − c)/P = 1/|ε|',
      zh: 'ε = %ΔQ / %ΔP   •   利润峰值满足 (P − c)/P = 1/|ε|',
    },
    body: {
      vi: 'Khi |ε| lớn, khách bỏ đi nhanh nên biên phải mỏng. Với nhiều gói, phải phân biệt co giãn riêng của gói (khách đổi gói) và co giãn của cả bảng giá (khách bỏ đi hẳn).',
      en: 'High |ε| demands thinner margins. In multi-tier lines, separate own-tier elasticity (tier switching) from lineup elasticity (churn).',
      zh: '高 |ε| 意味着薄利多销。多档产品线需区分单档弹性（换档）与整线弹性（流失）。',
    },
  },
  {
    title: { vi: '3. Giá tham chiếu và lý thuyết triển vọng', en: '3. Reference Price & Prospect Theory', zh: '3. 参考价与前景理论' },
    formula: {
      vi: 'U = … − η·L(ln(P / R_ref)), L(x) = λ·x nếu x > 0 (mất), = x nếu x < 0 (được), λ ≈ 2',
      en: 'U = … − η·L(ln(P / R_ref)), L(x) = λ·x if x > 0 (loss), x if x < 0 (gain), λ ≈ 2',
      zh: 'U = … − η·L(ln(P / R_ref))，x>0 损失放大 λ 倍（λ ≈ 2）',
    },
    body: {
      vi: 'Khách không đánh giá giá tuyệt đối mà so với một mức trong đầu: giá đã trả lần trước, giá đối thủ, giá niêm yết. Trả cao hơn bị cảm nhận như mất, đau gấp khoảng hai lần niềm vui khi được giảm cùng mức.',
      en: 'Buyers judge prices against a mental benchmark: past paid prices and rivals. Paying more feels like a loss — roughly twice as painful as an equal gain.',
      zh: '顾客对照心理参考价做判断。多付触发的损失痛感约为等额省钱快感的两倍。',
    },
  },
  {
    title: { vi: '4. Bẫy khuyến mãi triền miên', en: '4. The Constant-Promo Trap', zh: '4. 常年促销陷阱' },
    formula: {
      vi: `R_ref(t+1) = (1 − ${REF_ADAPT})·R_ref(t) + ${REF_ADAPT}·[${REF_OWN_WEIGHT}·giá đã trả + ${1 - REF_OWN_WEIGHT}·giá đối thủ]`,
      en: `R_ref(t+1) = (1 − ${REF_ADAPT})·R_ref(t) + ${REF_ADAPT}·[${REF_OWN_WEIGHT}·paid + ${1 - REF_OWN_WEIGHT}·rival]`,
      zh: `R_ref(t+1) = (1 − ${REF_ADAPT})·R_ref(t) + ${REF_ADAPT}·[${REF_OWN_WEIGHT}·实付价 + ${1 - REF_OWN_WEIGHT}·竞品价]`,
    },
    body: {
      vi: 'Giảm giá liên tục kéo giá tham chiếu xuống mức giá giảm. Khi ngừng khuyến mãi, giá niêm yết bị cảm nhận như tăng giá. Thoát bẫy bằng cách giảm dần mức khuyến mãi, chuyển sang khuyến mãi theo đợt có lý do, và tái cấu trúc bảng giá.',
      en: 'Endless promos pull reference prices down to discounted levels, so ending them feels like a hike. Exit gradually with justified pulse promos.',
      zh: '持续打折会拉低心理参考价，停促即被感知为涨价。应分步退出并改为限时有理由的脉冲促销。',
    },
  },
  {
    title: { vi: '5. Giá lẻ và hiệu ứng chữ số bên trái', en: '5. Charm Pricing & Left-Digit Effect', zh: '5. 尾数定价与左位数效应' },
    formula: {
      vi: '49.000đ được cảm nhận rẻ hơn 50.000đ nhiều hơn 2%',
      en: '49,000 VND feels much more than 2% cheaper than 50,000 VND',
      zh: '49,000 盾的便宜感知远高于相对 50,000 盾的 2% 差价',
    },
    body: {
      vi: 'Khách đọc từ trái sang phải và neo vào chữ số đầu (Thomas & Morwitz, 2005). Hiệu ứng mạnh khi chữ số đầu đổi (49 → 50), yếu khi không đổi (47 → 48). Với hàng cao cấp, đuôi 9 lại gợi cảm giác hàng giảm giá, nên giá tròn hợp hơn.',
      en: 'Buyers anchor on the leftmost digit when it drops (49 vs. 50). On premium tiers, 9-endings signal discounts, so round prices fit better.',
      zh: '左位数发生跳变时（49 → 50）锚定效应最强。高端档用 9 尾数易显廉价，取整更佳。',
    },
  },
  {
    title: { vi: '6. Chim mồi: ưu thế bất đối xứng', en: '6. Decoy: Asymmetric Dominance', zh: '6. 诱饵：非对称占优' },
    formula: {
      vi: 'Chim mồi D kém gói mục tiêu T về chất lượng, giá bằng hoặc cao hơn T',
      en: 'Decoy D < Target T in quality, priced ≥ T',
      zh: '诱饵 D 品质低于目标 T，且价格 ≥ T',
    },
    body: {
      vi: 'Thêm một phương án bị T lấn át rõ ràng làm T trông hời hơn hẳn (Huber, Payne & Puto, 1982). Chim mồi tốt gần như không ai mua. Nếu D rẻ hơn T, nó không còn bị lấn át và chỉ là một gói bình thường ăn mòn doanh thu.',
      en: 'Adding a clearly dominated option makes the target shine (Huber et al., 1982). A true decoy rarely sells; if cheaper, it just cannibalizes.',
      zh: '加入明显被压制的选项凸显目标性价比。好诱饵几乎无人购买；若更便宜则会蚕食主力档。',
    },
  },
  {
    title: { vi: '7. Thỏa hiệp và mỏ neo giá cao', en: '7. Compromise & High-Price Anchors', zh: '7. 折衷效应与高价锚点' },
    formula: {
      vi: 'Khách ngại hai cực: gói ở giữa được chọn nhiều hơn • Mỏ neo: R_ref × (1 + ρ·ln(giá mỏ neo / gói cao nhất))',
      en: 'Middle bonus • Anchor: R_ref × (1 + ρ·ln(anchor / top tier))',
      zh: '折衷偏好居中 • 锚点：R_ref × (1 + ρ·ln(锚点价 / 最高档))',
    },
    body: {
      vi: 'Khi có 3 lựa chọn trở lên, khách nghiêng về lựa chọn ở giữa (Simonson, 1989). Một món rất đắt đứng đầu bảng giá vừa kéo giá tham chiếu lên, vừa biến gói cao nhất cũ thành gói “ở giữa”. Mỏ neo phải là sản phẩm thật, có bán, không phải giá ảo.',
      en: 'With 3+ choices, buyers lean middle (Simonson, 1989). A real top-end anchor raises reference prices and turns the old flagship into the middle option.',
      zh: '三个及以上选项时客户偏向中间档。真实高价锚点可拉高参考价，并使原旗舰成为新的“中间档”。',
    },
  },
  {
    title: { vi: '8. Khảo sát giá Van Westendorp', en: '8. Van Westendorp Price Survey', zh: '8. Van Westendorp 价格调研' },
    formula: {
      vi: 'Khoảng giá chấp nhận được = [PMC; PME]   •   OPP = Rẻ quá ∩ Đắt quá',
      en: 'Acceptable range = [PMC; PME]   •   OPP = Too Cheap ∩ Too Expensive',
      zh: '可接受区间 = [PMC; PME]   •   OPP = 太便宜 ∩ 太贵',
    },
    body: {
      vi: 'Bốn câu hỏi cho biết khoảng giá khách thấy hợp lý trước khi ra mắt. Phương pháp không tính tới giá vốn, đối thủ và việc khách chuyển gói, nên dùng để khoanh vùng rồi kiểm chứng bằng thử nghiệm giá hoặc mô hình lựa chọn.',
      en: 'Four survey questions sketch perceived price bounds before launch, ignoring COGS, rivals, and tier cannibalization.',
      zh: '四道问题用于上线前界定心理合理价带，但不含成本、竞品与换档因素，需结合实验验证。',
    },
  },
];

const QUESTIONS_I18N: { vi: string; en: string; zh: string }[] = [
  {
    vi: 'Vì sao giá OPP của Van Westendorp thường khác mức giá lãi nhất trên đường cầu? Trong ngành bạn chọn, chênh lệch theo hướng nào và vì sao?',
    en: 'Why does Van Westendorp OPP usually differ from the profit-maximizing price? Which way did yours shift and why?',
    zh: '为何 Van Westendorp 的 OPP 常偏离利润曲线最优价？在你所选行业中偏离方向如何？',
  },
  {
    vi: 'Bỏ khuyến mãi 20% đột ngột và giảm dần 20% → 10% → 0% cho kết quả khác nhau thế nào trong chiến dịch? Giải thích bằng giá tham chiếu và λ.',
    en: 'Compare cutting a 20% promo abruptly vs. stepping 20% → 10% → 0%. Explain using reference prices and loss aversion λ.',
    zh: '突然取消 20% 折扣对比分步 20% → 10% → 0% 退出，结果有何差异？用参考价与 λ 解释。',
  },
  {
    vi: 'Một bạn đặt chim mồi rẻ hơn gói mục tiêu 5.000đ. Điều gì xảy ra với cơ cấu bán và lợi nhuận? Vì sao đó không còn là chim mồi?',
    en: 'A classmate prices a decoy 5,000 VND below the target. What happens to mix and profit, and why is it no longer a decoy?',
    zh: '若诱饵定价反比目标档低 5,000 盾，销量与利润会怎样？为何它不再是诱饵？',
  },
  {
    vi: 'Khi đối thủ giảm giá 10%, bạn nên đáp trả ở gói nào, hay không đáp trả? Lập luận bằng trò chơi ăn miếng trả miếng và biên lãi.',
    en: 'When a rival cuts price 10%, which tier (if any) should respond? Argue using tit-for-tat dynamics and unit margins.',
    zh: '竞品降价 10% 时应在哪个档位跟进或不跟进？结合博弈反击与毛利论证。',
  },
  {
    vi: 'Chi phí tăng 12%: nên tăng giá cả 3 gói như nhau, hay tăng nhiều ở gói khách ít nhạy giá? Dùng độ co giãn riêng từng gói để trả lời.',
    en: 'With 12% cost inflation, should all 3 tiers rise equally or load increases onto less elastic tiers?',
    zh: '成本上涨 12% 时应三档同幅涨价，还是优先上调低弹性档位？',
  },
  {
    vi: 'Nghị định 239/2026 bỏ trần giảm giá 50% và giới hạn số ngày khuyến mại. Điều này thay đổi gì trong chiến lược của doanh nghiệp, và vì sao luật không còn chặn không có nghĩa là nên giảm giá sâu?',
    en: 'Decree 239/2026 lifts legacy 50% discount caps and duration limits. Why does legality not automatically make deep discounting smart?',
    zh: '239/2026 法令放宽了折扣上限与时长限制，为何“合法”并不代表应当长期深折？',
  },
  {
    vi: 'Đâu là ranh giới giữa định giá tâm lý và thao túng? (gợi ý: giá gốc ảo, chim mồi không có thật, phí ẩn, Luật Bảo vệ quyền lợi người tiêu dùng 2023).',
    en: 'Where is the ethical line between psychological pricing and manipulation (fake anchor prices, phantom decoys, drip fees)?',
    zh: '心理定价与价格操纵的道德边界在哪里？（如虚假原价、空壳诱饵、隐藏收费）',
  },
];

function quizFor(ind: IndustryModel) {
  const t = ind.tiers[1];
  const price = ind.legacy.prices[1];
  const net = price / (1 + ind.vat);
  const m = (net - t.cost) / net;
  const d = 0.1;
  return { t, price, net, m, d, answer: (d / (m - d)) * 100 };
}

export const PricingTheoryPanel: React.FC<{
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
  const tierName = prTierTitle(ind.id, 1, q.t.titleVi);
  const unitLabel = prIndUnit(ind.id, ind.unitVi);

  const check = () => {
    const v = Number(answer.replace(',', '.').replace('%', ''));
    if (!Number.isFinite(v) || v <= 0) {
      setFeedback(tx({ vi: 'Nhập phần trăm sản lượng cần tăng, ví dụ 25,5.', en: 'Enter the required volume lift percentage, e.g. 25.5.', zh: '请输入需增加的销量百分比，例如 25.5。' }));
      return;
    }
    if (Math.abs(v - q.answer) <= 1) {
      setFeedback(
        tx({
          vi: `Chính xác: m ≈ ${fmtPct(q.m * 100, 1)}, sản lượng phải tăng ${fmtPct(q.answer, 1)} chỉ để giữ nguyên lợi nhuận gộp.`,
          en: `Correct: m ≈ ${fmtPct(q.m * 100, 1)}, so volume must jump ${fmtPct(q.answer, 1)} just to hold gross profit flat.`,
          zh: `回答正确：m ≈ ${fmtPct(q.m * 100, 1)}，销量需增长 ${fmtPct(q.answer, 1)} 才能保住毛利额。`,
        }),
      );
      onQuizSolved();
    } else if (v < q.answer) {
      setFeedback(
        tx({
          vi: 'Thấp quá: nhớ tách VAT khỏi giá trước khi tính biên, và mẫu số là (m − d), không phải m.',
          en: 'Too low: strip VAT before computing gross margin, and divide by (m − d), not m.',
          zh: '偏低：请先剔除增值税计算毛利率，且分母应为 (m − d) 而非 m。',
        }),
      );
    } else {
      setFeedback(
        tx({
          vi: 'Cao quá: biên lãi gộp m = (giá chưa VAT − giá vốn) / giá chưa VAT, tính trên giá trước khi giảm.',
          en: 'Too high: m = (ex-VAT price − COGS) / ex-VAT price, calculated on the pre-discount price.',
          zh: '偏高：毛利率 m = (不含税价 − 成本) / 不含税价，按折前价计算。',
        }),
      );
    }
  };

  return (
    <div className="space-y-6">
      <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-3">
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900 flex items-center gap-2">
          <GraduationCap className="w-4 h-4 text-brand-600" />
          {tx({ vi: 'Nhiệm vụ thực hành (tự kiểm tra theo bảng giá đang đặt)', en: 'Practice missions (auto-checked)', zh: '实践任务（按当前定价自动校验）' })}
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
          {tx({ vi: 'Bài tập: sản lượng hòa vốn khi giảm giá', en: 'Exercise: breakeven volume for a discount', zh: '练习：降价保本销量增幅计算' })}
        </h3>
        <div className="text-xs text-ink-700 leading-relaxed space-y-1.5">
          <p>
            {tx({
              vi: `${ind.brandVi} bán gói ${q.t.titleVi} giá ${fmtPrice(q.price)} (đã gồm VAT ${Math.round(ind.vat * 100)}%), giá vốn ${fmtPrice(q.t.cost)}/${ind.unitVi}. Bộ phận bán hàng đề xuất giảm giá 10% cho gói này.`,
              en: `${ind.brandVi} sells ${tierName} at ${fmtPrice(q.price)} (incl. ${Math.round(ind.vat * 100)}% VAT) with COGS ${fmtPrice(q.t.cost)}/${unitLabel}. Sales proposes a 10% discount.`,
              zh: `${ind.brandVi} 的「${tierName}」含税售价 ${fmtPrice(q.price)}（含 ${Math.round(ind.vat * 100)}% 增值税），单位成本 ${fmtPrice(q.t.cost)}/${unitLabel}。销售提议降价 10%。`,
            })}
          </p>
          <p>{tx({ vi: 'Hỏi: sản lượng gói này phải tăng bao nhiêu phần trăm để lợi nhuận gộp không đổi?', en: 'Question: what % volume increase is needed to keep gross profit unchanged?', zh: '问题：销量需增加百分之多少才能保持毛利额不变？' })}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <input
            type="text"
            inputMode="decimal"
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            placeholder={tx({ vi: 'Ví dụ 25,5', en: 'e.g. 25.5', zh: '例如 25.5' })}
            className="w-32 px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs font-semibold"
            aria-label={tx({ vi: 'Sản lượng cần tăng (%)', en: 'Volume lift (%)', zh: '需增销量 (%)' })}
          />
          <span className="text-xs text-ink-600">%</span>
          <button type="button" onClick={check} className="px-3 py-2 rounded-xl bg-ink-900 text-white text-xs font-bold">
            {tx({ vi: 'Kiểm tra', en: 'Check', zh: '检查' })}
          </button>
          {quizSolved && <span className="text-xs font-bold text-emerald-700">{tx({ vi: 'Đã giải', en: 'Solved', zh: '已通过' })}</span>}
        </div>
        {feedback && <p className="text-xs text-ink-700">{feedback}</p>}
        <p className="text-[11px] text-ink-500">{tx({ vi: 'Sai số cho phép ±1 điểm %. Đổi ngành là đổi đề.', en: 'Tolerance ±1pp. Switching industries generates a new question.', zh: '允许误差 ±1 个百分点，切换行业将生成新题。' })}</p>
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
              {c.formula && <div className="font-mono text-[11px] bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-brand-800 overflow-x-auto">{tx(c.formula)}</div>}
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
                  {prIndTitle(i.id, i.titleVi)}: {tx({ vi: 'chi phí cố định', en: 'fixed cost', zh: '固定成本' })} {fmtNum(i.fixedCostM)} {tx({ vi: 'Tr/tháng', en: 'M/mo', zh: '百万/月' })};{' '}
                  {tx({ vi: 'đối thủ', en: 'rival', zh: '竞品' })} {prRivalTitle(i.id, i.rival.titleVi)} {fmtPrice(i.rival.price)}, {tx({ vi: 'chất lượng', en: 'quality', zh: '品质' })} {i.rival.q}
                </div>
                <table className="w-full text-[11px] text-left [&_td]:whitespace-nowrap [&_th]:whitespace-nowrap min-w-[760px]">
                  <thead>
                    <tr className="text-ink-500">
                      <th className="py-1 pr-2">{tx({ vi: 'Phân khúc', en: 'Segment', zh: '细分市场' })}</th>
                      <th className="py-1 px-2 text-right">{tx({ vi: 'Quy mô/tháng', en: 'Size/mo', zh: '月规模' })}</th>
                      <th className="py-1 px-2 text-right">{tx({ vi: 'Giá quen trả', en: 'Ref price', zh: '参考价' })}</th>
                      <th className="py-1 px-2 text-right">w</th>
                      <th className="py-1 px-2 text-right">β</th>
                      <th className="py-1 px-2 text-right">η / λ</th>
                      <th className="py-1 px-2 text-right">{tx({ vi: 'θ giá lẻ', en: 'θ charm', zh: 'θ 尾数' })}</th>
                      <th className="py-1 px-2 text-right">κ</th>
                      <th className="py-1 px-2 text-right">{tx({ vi: 'δ chim mồi', en: 'δ decoy', zh: 'δ 诱饵' })}</th>
                      <th className="py-1 px-2 text-right">{tx({ vi: 'μ thỏa hiệp', en: 'μ mid', zh: 'μ 折衷' })}</th>
                      <th className="py-1 pl-2 text-right">{tx({ vi: 'ρ mỏ neo', en: 'ρ anchor', zh: 'ρ 锚点' })}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {i.segments.map((s) => (
                      <tr key={s.id}>
                        <td className="py-0.5 pr-2">{prSegTitle(i.id, s.id, s.titleVi)}</td>
                        <td className="py-0.5 px-2 text-right tabular-nums">{fmtNum(s.size)}</td>
                        <td className="py-0.5 px-2 text-right tabular-nums">{fmtPrice(s.refPrice)}</td>
                        <td className="py-0.5 px-2 text-right tabular-nums">{s.w}</td>
                        <td className="py-0.5 px-2 text-right tabular-nums">{s.beta}</td>
                        <td className="py-0.5 px-2 text-right tabular-nums">
                          {s.eta} / {s.lambda}
                        </td>
                        <td className="py-0.5 px-2 text-right tabular-nums">{fmtPct(s.theta * 100, 1)}</td>
                        <td className="py-0.5 px-2 text-right tabular-nums">{s.kappa}</td>
                        <td className="py-0.5 px-2 text-right tabular-nums">{s.delta}</td>
                        <td className="py-0.5 px-2 text-right tabular-nums">{s.mu}</td>
                        <td className="py-0.5 pl-2 text-right tabular-nums">{s.rho}</td>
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
              vi: 'Mở Nghiên cứu thị trường (miễn phí ở Sandbox, tính phí nếu dùng cho chiến dịch) để xem quy mô, độ nhạy giá, hệ số ngại mất và cường độ từng hiệu ứng tâm lý của cả 4 ngành, cùng lịch biến cố chiến dịch.',
              en: 'Unlock Market Research (free in Sandbox, paid deduction in Campaign) to inspect segment sizes, elasticities, loss aversion, psychological coefficients for all 4 industries, and the event schedule.',
              zh: '解锁市场调研（沙盒免费，战役模式扣费）可查看 4 大行业的规模、弹性、损失厌恶系数、心理效应参数与战役事件日程。',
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
          {PRICING_SOURCES.map((s, idx) => (
            <li key={s.url}>
              <a href={s.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-brand-700 hover:underline inline-flex items-center gap-1">
                {s.label}
                <ExternalLink className="w-3 h-3" />
              </a>
              <span className="text-ink-600"> — {PRICING_SOURCE_NOTES[idx] ? tx(PRICING_SOURCE_NOTES[idx]) : s.noteVi}</span>
            </li>
          ))}
        </ul>
        <p className="text-[11px] text-ink-500 leading-relaxed">
          {tx({
            vi: 'Mốc giá bán lẻ, thuế GTGT 8% và quy định khuyến mại lấy theo tình hình năm 2026. Quy mô phân khúc, độ nhạy giá, cường độ các hiệu ứng tâm lý, chi phí và đối thủ là giả định giảng dạy (tên thương hiệu là tên mô phỏng). Hướng tác động của các hiệu ứng theo các nghiên cứu ở trên; độ lớn thật thay đổi theo ngành, cách trình bày bảng giá và từng thị trường. Mô hình chưa tính khách trung thành nhiều kỳ, phí ẩn và kênh bán khác nhau.',
            en: 'Retail price points, 8% VAT, and promotion rules reflect 2026 Vietnam context. Segment sizes, sensitivities, effect magnitudes, and brands are teaching assumptions grounded in the literature above. Multi-period loyalty, hidden fees, and channel differences are omitted.',
            zh: '零售价带、8% 增值税与促销政策参考 2026 年越南背景。细分规模、敏感度、效应强度与品牌均为基于上述文献的教学假设；模型未包含跨期忠诚度、隐性费用与渠道差异。',
          })}
        </p>
      </section>
    </div>
  );
};
