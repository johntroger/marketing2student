import React, { useMemo, useState } from 'react';
import { BookOpen, Calculator, CheckCircle2, Circle, ExternalLink, GraduationCap, Lock, MessagesSquare } from 'lucide-react';
import { CHANNEL_IDS, INDUSTRIES, STP_SOURCES, type IndustryModel } from '../../../services/stp4p/presets';
import { ALPHA, snapPrice, weightedDistance, type Pos } from '../../../services/stp4p/engine';
import type { Mission } from '../budget/TheoryPanel';
import { fmtNum, fmtPct, fmtVnd } from '../budget/format';

const CONCEPTS: { title: string; formula?: string; body: string }[] = [
  {
    title: '1. Phân khúc thị trường',
    formula: 'Biến phân khúc: nhân khẩu • địa lý • tâm lý • hành vi (lợi ích tìm kiếm, nơi mua, mức sử dụng)',
    body:
      'Phân khúc tốt phải đo lường được, đủ lớn, tiếp cận được, khác biệt trong cách phản ứng và hành động được. Trong lab, mỗi phân khúc khác nhau ở điểm lý tưởng, độ nhạy giá, nơi mua và kênh tiếp nhận thông tin.',
  },
  {
    title: '2. Đánh giá và chọn thị trường mục tiêu',
    formula: 'Điểm hấp dẫn = Σ trọng số × điểm tiêu chí (quy mô, tăng trưởng, cạnh tranh, biên lợi nhuận, phù hợp năng lực)',
    body:
      'Ba cách phủ thị trường: tập trung một phân khúc, chuyên môn hóa vài phân khúc, hoặc đại trà. Phân khúc lớn nhất thường đã có người dẫn đầu; khoảng trống (white space) hấp dẫn khi đủ lớn và đủ biên.',
  },
  {
    title: '3. Bản đồ nhận thức và điểm lý tưởng',
    formula: 'd = √(w₁(x₁ − x₁*)² + w₂(x₂ − x₂*)²)',
    body:
      'Bản đồ nhận thức đặt thương hiệu theo cách khách cảm nhận trên hai thuộc tính quan trọng. Điểm lý tưởng là tổ hợp thuộc tính phân khúc mong muốn; trọng số w cho biết thuộc tính nào khách để ý hơn.',
  },
  {
    title: '4. Mô hình lựa chọn logit',
    formula: 'Uⱼ = −α·dⱼ − β·ln(Pⱼ / P_ref)   •   Thị phần ⱼ = Aⱼ·Dⱼ·e^Uⱼ / (e^U₀ + Σₖ Aₖ·Dₖ·e^Uₖ)',
    body:
      'Khách chọn phương án có độ hữu dụng cao, nhưng có yếu tố ngẫu nhiên nên không ai lấy hết thị trường. A là nhận biết, D là độ phủ: thương hiệu không ai biết hoặc không có trên kệ thì không được cân nhắc, dù sản phẩm tốt.',
  },
  {
    title: '5. Định vị: POP, POD và tuyên bố định vị',
    formula: 'Dành cho [mục tiêu], [thương hiệu] là [loại sản phẩm] [điểm khác biệt] vì [lý do tin]',
    body:
      'Điểm tương đồng (POP) để được đưa vào danh sách cân nhắc, điểm khác biệt (POD) để được chọn. Định vị sát đối thủ mạnh hơn mà không có POD là đối đầu trực diện; không gần phân khúc nào là mắc kẹt ở giữa.',
  },
  {
    title: '6. Price: giá theo giá trị',
    formula: 'Độ co giãn giá của thương hiệu ε ≈ β·(1 − thị phần)   •   Lợi nhuận tối đa khi (P − c)/P ≈ 1/ε',
    body:
      'Phân khúc nhạy giá (β cao) chỉ chấp nhận biên mỏng; phân khúc ít nhạy giá cho phép định giá cao nếu sản phẩm thật sự khớp nhu cầu. Giá cũng là một tín hiệu định vị: giá rẻ hơn hẳn có thể làm loãng hình ảnh cao cấp.',
  },
  {
    title: '7. Place và Promotion: hai loại “sẵn có”',
    formula: 'Nhận biết = A_max · Eʰ / (Kʰ + Eʰ)   •   Độ phủ có trọng số = Σ thói quen mua kênh × độ phủ^0,7',
    body:
      'Theo Ehrenberg-Bass, thương hiệu tăng trưởng nhờ “sẵn có trong tâm trí” (dễ được nghĩ tới) và “sẵn có ở điểm bán” (dễ mua). Phủ kênh và quảng cáo đều có lợi suất giảm dần, nên chọn đúng kênh của khách mục tiêu quan trọng hơn phủ mọi nơi.',
  },
  {
    title: '8. Tái định vị cần thời gian',
    formula: 'Nhận thứcₜ = Nhận thứcₜ₋₁ + (Sản phẩm − Nhận thứcₜ₋₁) × tốc độ (0,25–0,75)',
    body:
      'Đổi sản phẩm tốn chi phí một lần và khách không cập nhật ngay. Truyền thông mạnh, nhất quán, nhắm đúng mục tiêu giúp nhận thức dịch nhanh hơn. Đổi hướng liên tục khiến nhận thức luôn đuổi theo sản phẩm.',
  },
];

const QUESTIONS = [
  'Ma trận hấp dẫn của bạn xếp phân khúc nào đứng đầu? Phân khúc đó có phải là nơi lab cho lợi nhuận cao nhất không? Giải thích chênh lệch.',
  'Vì sao một thương hiệu nhỏ không nên đối đầu trực diện với người dẫn đầu ở phân khúc lớn nhất, kể cả khi sản phẩm tốt bằng?',
  'Khi đối thủ bắt chước đúng vị trí của bạn với giá rẻ hơn 10%, bạn nên giảm giá, dời vị trí hay tăng nhận biết? Lập luận bằng công thức thị phần.',
  '(Ngành trà) Một bạn chọn mục tiêu “Người chăm sóc sức khỏe” nhưng vẫn phủ tạp hóa 90% và quảng cáo TV là chính. Các chỉ số nhất quán nào sẽ thấp và vì sao?',
  'Trong ngành xe máy điện, chính sách vùng phát thải thấp làm phân khúc nào hấp dẫn hơn? Doanh nghiệp nên định vị trước hay chờ chính sách có hiệu lực?',
  'Mô hình này bỏ qua những gì so với thực tế? (gợi ý: nhiều dòng sản phẩm, hình ảnh thương hiệu ngoài hai thuộc tính, phản ứng đối thủ phức tạp, dữ liệu khảo sát nhiễu)',
];

function quizFor(ind: IndustryModel) {
  const s = ind.segments[1];
  const pos: Pos = [Math.min(10, s.ideal[0] + 1), Math.max(0, s.ideal[1] - 1)];
  const price = snapPrice(ind, s.refPriceVnd * 1.2);
  const comps = ind.competitors.map((c) => ({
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
  const [answer, setAnswer] = useState('');
  const [feedback, setFeedback] = useState<string | null>(null);
  const q = useMemo(() => quizFor(ind), [ind]);

  const check = () => {
    const v = Number(answer.replace(',', '.').replace('%', ''));
    if (!Number.isFinite(v) || v <= 0 || v >= 100) {
      setFeedback('Nhập thị phần dạng phần trăm, ví dụ 23,5.');
      return;
    }
    const truth = q.share * 100;
    if (Math.abs(v - truth) <= 1.5) {
      setFeedback(`Chính xác: U của bạn ≈ ${q.uYou.toFixed(2)}, thị phần ≈ ${fmtPct(truth, 1)}.`);
      onQuizSolved();
    } else if (v > truth) {
      setFeedback('Cao quá: kiểm tra dấu âm của khoảng cách và của phần giá (giá cao hơn giá quen trả làm U giảm), và nhớ mẫu số có e⁰ = 1 của phương án không mua.');
    } else {
      setFeedback('Thấp quá: khoảng cách có trọng số lấy căn bậc hai của tổng w × chênh lệch², và ln(1,2) ≈ 0,18 chứ không phải 0,2 × β.');
    }
  };

  return (
    <div className="space-y-6">
      <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-3">
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900 flex items-center gap-2">
          <GraduationCap className="w-4 h-4 text-brand-600" />
          Nhiệm vụ thực hành (tự kiểm tra theo phương án đang đặt)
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
          Bài tập: tính thị phần bằng mô hình logit
        </h3>
        <div className="text-xs text-ink-700 leading-relaxed space-y-1.5">
          <p>
            Phân khúc <b>{q.s.titleVi}</b> có điểm lý tưởng ({q.s.ideal[0]}; {q.s.ideal[1]}), trọng số w = ({q.s.weights[0]}; {q.s.weights[1]}), β = {q.s.priceSens}, giá quen trả{' '}
            {fmtVnd(q.s.refPriceVnd)}. Hệ số khoảng cách α = {ALPHA}.
          </p>
          <p>
            Sản phẩm của bạn đặt ở ({q.pos[0]}; {q.pos[1]}), giá {fmtVnd(q.price)}. Độ hữu dụng của ba đối thủ: {q.comps.map((c) => `${c.title} U = ${c.u.toFixed(2).replace('.', ',')}`).join('; ')}.
            Phương án không mua có U₀ = 0. Giả sử mọi thương hiệu đều được biết đến và có mặt đầy đủ (A = D = 1).
          </p>
          <p>Hỏi: thị phần của bạn trong phân khúc này là bao nhiêu phần trăm?</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <input
            type="text"
            inputMode="decimal"
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            placeholder="Ví dụ 23,5"
            className="w-32 px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs font-semibold"
            aria-label="Thị phần của bạn (%)"
          />
          <span className="text-xs text-ink-600">%</span>
          <button type="button" onClick={check} className="px-3 py-2 rounded-xl bg-ink-900 text-white text-xs font-bold">
            Kiểm tra
          </button>
          {quizSolved && <span className="text-xs font-bold text-emerald-700">Đã giải</span>}
        </div>
        {feedback && <p className="text-xs text-ink-700">{feedback}</p>}
        <p className="text-[11px] text-ink-500">Sai số cho phép ±1,5 điểm %. Đổi ngành là đổi đề.</p>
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
              {c.formula && (
                <div className="font-mono text-[11px] bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-brand-800 overflow-x-auto">{c.formula}</div>
              )}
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
                  {i.titleVi}: giá vốn nền {fmtVnd(i.baseCostVnd)}, +{fmtVnd(i.attrs[0].costAt10)} / +{fmtVnd(i.attrs[1].costAt10)} ở mức 10; biên kênh{' '}
                  {CHANNEL_IDS.map((c) => `${i.channels[c].titleVi} ${i.channels[c].marginPct}%`).join(', ')}
                </div>
                <table className="w-full text-[11px] text-left [&_td]:whitespace-nowrap [&_th]:whitespace-nowrap min-w-[640px]">
                  <thead>
                    <tr className="text-ink-500">
                      <th className="py-1 pr-2">Phân khúc</th>
                      <th className="py-1 px-2 text-right">Điểm lý tưởng</th>
                      <th className="py-1 px-2 text-right">Trọng số</th>
                      <th className="py-1 px-2 text-right">β</th>
                      <th className="py-1 px-2 text-right">Giá quen trả</th>
                      <th className="py-1 pl-2 text-right">Nhu cầu/quý</th>
                    </tr>
                  </thead>
                  <tbody>
                    {i.segments.map((s) => (
                      <tr key={s.id}>
                        <td className="py-0.5 pr-2">{s.titleVi}</td>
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
            Mở Nghiên cứu thị trường (miễn phí ở Sandbox, tính phí nếu dùng cho chiến dịch) để xem điểm lý tưởng chính xác, độ nhạy giá của cả 4 ngành, bản đồ nhiệt lợi nhuận và lịch biến cố của chiến dịch.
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
          {STP_SOURCES.map((s) => (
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
          Khoảng giá bán lẻ, biên kênh và bối cảnh thị trường lấy theo mức phổ biến năm 2026. Quy mô phân khúc, điểm lý tưởng, độ nhạy giá, chi phí và đối thủ là giả định giảng
          dạy (tên đối thủ là tên mô phỏng), không phải dữ liệu của doanh nghiệp thật. Mô hình giả định mỗi thương hiệu chỉ có một sản phẩm và khách cảm nhận thương hiệu chỉ qua hai
          thuộc tính.
        </p>
      </section>
    </div>
  );
};
