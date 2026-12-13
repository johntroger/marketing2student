import React, { useMemo, useState } from 'react';
import { BookOpen, Calculator, CheckCircle2, Circle, ExternalLink, GraduationCap, Lock, MessagesSquare } from 'lucide-react';
import { INDUSTRIES, PRICING_SOURCES, type IndustryModel } from '../../../services/pricingPsych/presets';
import { REF_ADAPT, REF_OWN_WEIGHT } from '../../../services/pricingPsych/engine';
import type { Mission } from '../budget/TheoryPanel';
import { fmtNum, fmtPct } from '../budget/format';
import { fmtPrice } from '../pricing/format';

const CONCEPTS: { title: string; formula?: string; body: string }[] = [
  {
    title: '1. Ba căn cứ định giá',
    formula: 'Sàn = giá vốn • Trần = giá trị khách cảm nhận • Giữa = giá đối thủ và mục tiêu',
    body:
      'Định giá cộng chi phí (giá vốn × hệ số) dễ làm nhưng bỏ qua khách và đối thủ. Định giá theo giá trị hỏi khách sẵn sàng trả bao nhiêu cho lợi ích nhận được. Bảng giá cũ của mọi ngành trong lab đều đặt theo kiểu cộng chi phí rồi làm tròn.',
  },
  {
    title: '2. Độ co giãn và quy tắc Lerner',
    formula: 'ε = %ΔQ / %ΔP   •   Lợi nhuận tối đa khi (P − c)/P = 1/|ε|',
    body:
      'Khi |ε| lớn, khách bỏ đi nhanh nên biên phải mỏng. Với nhiều gói, phải phân biệt co giãn riêng của gói (khách đổi gói) và co giãn của cả bảng giá (khách bỏ đi hẳn).',
  },
  {
    title: '3. Giá tham chiếu và lý thuyết triển vọng',
    formula: 'U = … − η·L(ln(P / R_ref)), L(x) = λ·x nếu x > 0 (mất), = x nếu x < 0 (được), λ ≈ 2',
    body:
      'Khách không đánh giá giá tuyệt đối mà so với một mức trong đầu: giá đã trả lần trước, giá đối thủ, giá niêm yết. Trả cao hơn bị cảm nhận như mất, đau gấp khoảng hai lần niềm vui khi được giảm cùng mức.',
  },
  {
    title: '4. Bẫy khuyến mãi triền miên',
    formula: `R_ref(t+1) = (1 − ${REF_ADAPT})·R_ref(t) + ${REF_ADAPT}·[${REF_OWN_WEIGHT}·giá đã trả + ${1 - REF_OWN_WEIGHT}·giá đối thủ]`,
    body:
      'Giảm giá liên tục kéo giá tham chiếu xuống mức giá giảm. Khi ngừng khuyến mãi, giá niêm yết bị cảm nhận như tăng giá. Thoát bẫy bằng cách giảm dần mức khuyến mãi, chuyển sang khuyến mãi theo đợt có lý do, và tái cấu trúc bảng giá.',
  },
  {
    title: '5. Giá lẻ và hiệu ứng chữ số bên trái',
    formula: '49.000đ được cảm nhận rẻ hơn 50.000đ nhiều hơn 2%',
    body:
      'Khách đọc từ trái sang phải và neo vào chữ số đầu (Thomas & Morwitz, 2005). Hiệu ứng mạnh khi chữ số đầu đổi (49 → 50), yếu khi không đổi (47 → 48). Với hàng cao cấp, đuôi 9 lại gợi cảm giác hàng giảm giá, nên giá tròn hợp hơn.',
  },
  {
    title: '6. Chim mồi: ưu thế bất đối xứng',
    formula: 'Chim mồi D kém gói mục tiêu T về chất lượng, giá bằng hoặc cao hơn T',
    body:
      'Thêm một phương án bị T lấn át rõ ràng làm T trông hời hơn hẳn (Huber, Payne & Puto, 1982). Chim mồi tốt gần như không ai mua. Nếu D rẻ hơn T, nó không còn bị lấn át và chỉ là một gói bình thường ăn mòn doanh thu.',
  },
  {
    title: '7. Thỏa hiệp và mỏ neo giá cao',
    formula: 'Khách ngại hai cực: gói ở giữa được chọn nhiều hơn • Mỏ neo: R_ref × (1 + ρ·ln(giá mỏ neo / gói cao nhất))',
    body:
      'Khi có 3 lựa chọn trở lên, khách nghiêng về lựa chọn ở giữa (Simonson, 1989). Một món rất đắt đứng đầu bảng giá vừa kéo giá tham chiếu lên, vừa biến gói cao nhất cũ thành gói “ở giữa”. Mỏ neo phải là sản phẩm thật, có bán, không phải giá ảo.',
  },
  {
    title: '8. Khảo sát giá Van Westendorp',
    formula: 'Khoảng giá chấp nhận được = [PMC; PME]   •   OPP = Rẻ quá ∩ Đắt quá',
    body:
      'Bốn câu hỏi cho biết khoảng giá khách thấy hợp lý trước khi ra mắt. Phương pháp không tính tới giá vốn, đối thủ và việc khách chuyển gói, nên dùng để khoanh vùng rồi kiểm chứng bằng thử nghiệm giá hoặc mô hình lựa chọn.',
  },
];

const QUESTIONS = [
  'Vì sao giá OPP của Van Westendorp thường khác mức giá lãi nhất trên đường cầu? Trong ngành bạn chọn, chênh lệch theo hướng nào và vì sao?',
  'Bỏ khuyến mãi 20% đột ngột và giảm dần 20% → 10% → 0% cho kết quả khác nhau thế nào trong chiến dịch? Giải thích bằng giá tham chiếu và λ.',
  'Một bạn đặt chim mồi rẻ hơn gói mục tiêu 5.000đ. Điều gì xảy ra với cơ cấu bán và lợi nhuận? Vì sao đó không còn là chim mồi?',
  'Khi đối thủ giảm giá 10%, bạn nên đáp trả ở gói nào, hay không đáp trả? Lập luận bằng trò chơi ăn miếng trả miếng và biên lãi.',
  'Chi phí tăng 12%: nên tăng giá cả 3 gói như nhau, hay tăng nhiều ở gói khách ít nhạy giá? Dùng độ co giãn riêng từng gói để trả lời.',
  'Nghị định 239/2026 bỏ trần giảm giá 50% và giới hạn số ngày khuyến mại. Điều này thay đổi gì trong chiến lược của doanh nghiệp, và vì sao luật không còn chặn không có nghĩa là nên giảm giá sâu?',
  'Đâu là ranh giới giữa định giá tâm lý và thao túng? (gợi ý: giá gốc ảo, chim mồi không có thật, phí ẩn, Luật Bảo vệ quyền lợi người tiêu dùng 2023).',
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
  const [answer, setAnswer] = useState('');
  const [feedback, setFeedback] = useState<string | null>(null);
  const q = useMemo(() => quizFor(ind), [ind]);

  const check = () => {
    const v = Number(answer.replace(',', '.').replace('%', ''));
    if (!Number.isFinite(v) || v <= 0) {
      setFeedback('Nhập phần trăm sản lượng cần tăng, ví dụ 25,5.');
      return;
    }
    if (Math.abs(v - q.answer) <= 1) {
      setFeedback(`Chính xác: m ≈ ${fmtPct(q.m * 100, 1)}, sản lượng phải tăng ${fmtPct(q.answer, 1)} chỉ để giữ nguyên lợi nhuận gộp.`);
      onQuizSolved();
    } else if (v < q.answer) {
      setFeedback('Thấp quá: nhớ tách VAT khỏi giá trước khi tính biên, và mẫu số là (m − d), không phải m.');
    } else {
      setFeedback('Cao quá: biên lãi gộp m = (giá chưa VAT − giá vốn) / giá chưa VAT, tính trên giá trước khi giảm.');
    }
  };

  return (
    <div className="space-y-6">
      <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-3">
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900 flex items-center gap-2">
          <GraduationCap className="w-4 h-4 text-brand-600" />
          Nhiệm vụ thực hành (tự kiểm tra theo bảng giá đang đặt)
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
          Bài tập: sản lượng hòa vốn khi giảm giá
        </h3>
        <div className="text-xs text-ink-700 leading-relaxed space-y-1.5">
          <p>
            {ind.brandVi} bán gói <b>{q.t.titleVi}</b> giá {fmtPrice(q.price)} (đã gồm VAT {Math.round(ind.vat * 100)}%), giá vốn {fmtPrice(q.t.cost)}/{ind.unitVi}. Bộ phận bán hàng đề
            xuất giảm giá 10% cho gói này.
          </p>
          <p>Hỏi: sản lượng gói này phải tăng bao nhiêu phần trăm để lợi nhuận gộp không đổi?</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <input
            type="text"
            inputMode="decimal"
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            placeholder="Ví dụ 25,5"
            className="w-32 px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs font-semibold"
            aria-label="Sản lượng cần tăng (%)"
          />
          <span className="text-xs text-ink-600">%</span>
          <button type="button" onClick={check} className="px-3 py-2 rounded-xl bg-ink-900 text-white text-xs font-bold">
            Kiểm tra
          </button>
          {quizSolved && <span className="text-xs font-bold text-emerald-700">Đã giải</span>}
        </div>
        {feedback && <p className="text-xs text-ink-700">{feedback}</p>}
        <p className="text-[11px] text-ink-500">Sai số cho phép ±1 điểm %. Đổi ngành là đổi đề.</p>
      </section>

      <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-4">
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900 flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-brand-600" />
          Kiến thức nền của mô phỏng
        </h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {CONCEPTS.map((c) => (
            <div key={c.title} className="rounded-xl border border-slate-200 p-4 space-y-2">
              <div className="text-xs font-extrabold text-ink-900">{c.title}</div>
              {c.formula && <div className="font-mono text-[11px] bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-brand-800 overflow-x-auto">{c.formula}</div>}
              <p className="text-xs text-ink-600 leading-relaxed">{c.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-3">
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900">Tham số mô hình theo ngành</h3>
        {intelUnlocked ? (
          <div className="overflow-x-auto space-y-3">
            {INDUSTRIES.map((i) => (
              <div key={i.id} className={`rounded-xl border p-3 ${i.id === ind.id ? 'border-brand-300 bg-brand-50/40' : 'border-slate-200'}`}>
                <div className="text-xs font-extrabold text-ink-900 mb-1">
                  {i.titleVi}: chi phí cố định {fmtNum(i.fixedCostM)} Tr/tháng; đối thủ {i.rival.titleVi} {fmtPrice(i.rival.price)}, chất lượng {i.rival.q}
                </div>
                <table className="w-full text-[11px] text-left [&_td]:whitespace-nowrap [&_th]:whitespace-nowrap min-w-[760px]">
                  <thead>
                    <tr className="text-ink-500">
                      <th className="py-1 pr-2">Phân khúc</th>
                      <th className="py-1 px-2 text-right">Quy mô/tháng</th>
                      <th className="py-1 px-2 text-right">Giá quen trả</th>
                      <th className="py-1 px-2 text-right">w</th>
                      <th className="py-1 px-2 text-right">β</th>
                      <th className="py-1 px-2 text-right">η / λ</th>
                      <th className="py-1 px-2 text-right">θ giá lẻ</th>
                      <th className="py-1 px-2 text-right">κ</th>
                      <th className="py-1 px-2 text-right">δ chim mồi</th>
                      <th className="py-1 px-2 text-right">μ thỏa hiệp</th>
                      <th className="py-1 pl-2 text-right">ρ mỏ neo</th>
                    </tr>
                  </thead>
                  <tbody>
                    {i.segments.map((s) => (
                      <tr key={s.id}>
                        <td className="py-0.5 pr-2">{s.titleVi}</td>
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
            Mở Nghiên cứu thị trường (miễn phí ở Sandbox, tính phí nếu dùng cho chiến dịch) để xem quy mô, độ nhạy giá, hệ số ngại mất và cường độ từng hiệu ứng tâm lý của cả 4 ngành, cùng lịch biến cố chiến dịch.
          </p>
        )}
      </section>

      <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-3">
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900 flex items-center gap-2">
          <MessagesSquare className="w-4 h-4 text-brand-600" />
          Câu hỏi thảo luận trên lớp
        </h3>
        <ol className="list-decimal pl-5 space-y-1.5 text-xs text-ink-700 leading-relaxed">
          {QUESTIONS.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ol>
      </section>

      <section className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-3">
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900">Nguồn tham chiếu và giới hạn của mô hình</h3>
        <ul className="space-y-1.5 text-xs">
          {PRICING_SOURCES.map((s) => (
            <li key={s.url}>
              <a href={s.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-brand-700 hover:underline inline-flex items-center gap-1">
                {s.label}
                <ExternalLink className="w-3 h-3" />
              </a>
              <span className="text-ink-600"> — {s.noteVi}</span>
            </li>
          ))}
        </ul>
        <p className="text-[11px] text-ink-500 leading-relaxed">
          Mốc giá bán lẻ, thuế GTGT 8% và quy định khuyến mại lấy theo tình hình năm 2026. Quy mô phân khúc, độ nhạy giá, cường độ các hiệu ứng tâm lý, chi phí và đối thủ là giả định
          giảng dạy (tên thương hiệu là tên mô phỏng). Hướng tác động của các hiệu ứng theo các nghiên cứu ở trên; độ lớn thật thay đổi theo ngành, cách trình bày bảng giá và từng
          thị trường. Mô hình chưa tính khách trung thành nhiều kỳ, phí ẩn và kênh bán khác nhau.
        </p>
      </section>
    </div>
  );
};
