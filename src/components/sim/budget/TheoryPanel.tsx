import React from 'react';
import { BookOpen, CheckCircle2, Circle, ExternalLink, GraduationCap, Lock, MessagesSquare } from 'lucide-react';
import { BENCHMARK_SOURCES, CHANNEL_IDS, type IndustryModel } from '../../../services/budgetMmm/presets';
import { channelLabel } from '../../../services/budgetMmm/engine';
import { fmtPct } from './format';

export interface Mission {
  id: string;
  title: string;
  detail: string;
  done: boolean;
}

const CONCEPTS: { title: string; formula?: string; body: string }[] = [
  {
    title: '1. Doanh thu nền và doanh thu tăng thêm',
    formula: 'Doanh thu = Nền + Σ Tăng thêm(kênh)',
    body:
      'Marketing Mix Modeling (MMM) tách phần doanh thu vẫn có khi dừng quảng cáo (thương hiệu, khách quen, tìm kiếm tự nhiên) khỏi phần do từng kênh tạo ra. Chỉ phần tăng thêm mới dùng để đánh giá hiệu quả chi tiêu.',
  },
  {
    title: '2. Đường cong bão hòa Hill',
    formula: 'R(x) = β · xˢ / (Kˢ + xˢ)',
    body:
      'β là doanh thu tối đa kênh có thể tạo, K là mức chi đạt một nửa β, S là độ dốc. S > 1 tạo đường cong chữ S: chi quá ít chưa đủ tần suất để tạo hiệu ứng (ngưỡng kích hoạt), chi quá nhiều thì bão hòa.',
  },
  {
    title: '3. Adstock: hiệu ứng tồn đọng',
    formula: 'Aₜ = (1 − λ) · xₜ + λ · Aₜ₋₁',
    body:
      'Một phần tác động của quảng cáo tháng này còn kéo sang tháng sau. λ càng cao (SEO ≈ 0,85, CRM ≈ 0,4) thì kết quả càng đến chậm nhưng kéo dài. Đo hiệu quả SEO bằng một tháng đầu là đánh giá sai.',
  },
  {
    title: '4. Hiệu quả biên và nguyên lý cân bằng biên',
    formula: 'mPOAS = ∂(Lợi nhuận góp trước QC) / ∂(Chi phí)   •   Tối ưu khi mPOAS₁ = mPOAS₂ = … ≥ 1',
    body:
      'ROAS trung bình cho biết quá khứ, hiệu quả biên cho biết đồng tiền tiếp theo. Dời tiền từ kênh có mPOAS thấp sang kênh có mPOAS cao cho tới khi bằng nhau. Tăng tổng ngân sách chừng nào mPOAS chung còn lớn hơn 1.',
  },
  {
    title: '5. ROAS và POAS',
    formula: 'POAS = (Doanh thu − Giá vốn − Phí sàn) / Chi phí quảng cáo',
    body:
      'Sàn TMĐT có thể cho ROAS cao nhất nhưng phí sàn 20–29% (2026) khiến lợi nhuận thấp. Quyết định ngân sách theo lợi nhuận, không theo doanh thu.',
  },
  {
    title: '6. Attribution và incrementality',
    formula: 'Shapley φᵢ = Σ |S|!(n−|S|−1)!/n! · [v(S ∪ {i}) − v(S)]',
    body:
      'Mô hình last-click chia công cho điểm chạm cuối, các nền tảng quảng cáo lại tự nhận công cả khách đằng nào cũng mua. Shapley chia đều phần cộng hưởng giữa các kênh; thí nghiệm holdout đo phần mất đi khi tắt một kênh.',
  },
  {
    title: '7. Voucher và hiện tượng trợ giá khách nền',
    formula: 'Lượng mua mới × p⁻ᵉ ; khách nền dùng voucher 60%',
    body:
      'Giảm giá kéo thêm khách mới (độ co giãn e), nhưng khách quen cũng dùng voucher nên doanh nghiệp mất biên trên doanh thu nền. Mùa sale người mua nhạy giá hơn nên voucher dễ có lãi hơn.',
  },
  {
    title: '8. Always-on và pulsing',
    body:
      'Với đường cong chữ S, chi dàn đều có thể nằm mãi dưới ngưỡng kích hoạt. Dồn ngân sách theo đợt vào tháng cầu cao, giá thầu rẻ (pulsing) và để adstock giữ hiệu ứng giữa các đợt thường tốt hơn.',
  },
];

const QUESTIONS = [
  'Vì sao kênh có ROAS trung bình cao nhất chưa chắc là kênh nên được thêm tiền?',
  'Trong ngành của bạn, kênh nào bị last-click đánh giá thấp nhất? Bạn sẽ thuyết phục giám đốc tài chính ra sao?',
  'Nếu sàn tăng phí thêm 4 điểm %, điểm tối ưu của kênh Sàn TMĐT dịch chuyển thế nào? Giải thích bằng mPOAS.',
  'Thiết kế một thí nghiệm holdout (geo-lift) để kiểm chứng hiệu quả thật của Paid Social tại 2 tỉnh/thành.',
  'Khi nào doanh nghiệp nên chấp nhận lợi nhuận tháng này âm (ví dụ đầu tư SEO, tăng trưởng thị phần)?',
  'Mô hình này giả định những gì không đúng với thực tế? (gợi ý: đối thủ, chất lượng creative, kênh offline, dữ liệu nhiễu)',
];

export const TheoryPanel: React.FC<{
  missions: Mission[];
  industry: IndustryModel;
  scaleMult: number;
  intelUnlocked: boolean;
}> = ({ missions, industry, scaleMult, intelUnlocked }) => (
  <div className="space-y-6">
    <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-3">
      <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900 flex items-center gap-2">
        <GraduationCap className="w-4 h-4 text-brand-600" />
        Nhiệm vụ thực hành (tự kiểm tra theo phương án đang đặt)
      </h3>
      <ul className="space-y-2">
        {missions.map((m) => (
          <li key={m.id} className="flex items-start gap-2.5 text-xs">
            {m.done ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            ) : (
              <Circle className="w-4 h-4 text-slate-300 shrink-0 mt-0.5" />
            )}
            <div>
              <div className={`font-bold ${m.done ? 'text-emerald-800' : 'text-ink-900'}`}>{m.title}</div>
              <div className="text-ink-500">{m.detail}</div>
            </div>
          </li>
        ))}
      </ul>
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
              <div className="font-mono text-[11px] bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-brand-800 overflow-x-auto">
                {c.formula}
              </div>
            )}
            <p className="text-xs text-ink-600 leading-relaxed">{c.body}</p>
          </div>
        ))}
      </div>
    </section>

    <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-3">
      <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900">
        Tham số mô hình: {industry.titleVi}
      </h3>
      {intelUnlocked ? (
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left [&_td]:whitespace-nowrap [&_th]:whitespace-nowrap min-w-[620px]">
            <thead>
              <tr className="border-b border-slate-200 text-ink-500">
                <th className="py-2 pr-2">Kênh</th>
                <th className="py-2 px-2 text-right">β (Tr/tháng)</th>
                <th className="py-2 px-2 text-right">K (Tr)</th>
                <th className="py-2 px-2 text-right">S</th>
                <th className="py-2 px-2 text-right">λ adstock</th>
                <th className="py-2 px-2 text-right">Phí/hoa hồng</th>
                <th className="py-2 pl-2 text-right">Độ bất định</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {CHANNEL_IDS.map((id) => {
                const p = industry.channels[id];
                if (!p) return null;
                return (
                  <tr key={id}>
                    <td className="py-2 pr-2 font-bold">{channelLabel(industry, id)}</td>
                    <td className="py-2 px-2 text-right tabular-nums">{Math.round(p.beta * scaleMult)}</td>
                    <td className="py-2 px-2 text-right tabular-nums">{Math.round(p.K * scaleMult)}</td>
                    <td className="py-2 px-2 text-right tabular-nums">{p.S}</td>
                    <td className="py-2 px-2 text-right tabular-nums">{p.lambda}</td>
                    <td className="py-2 px-2 text-right tabular-nums">{fmtPct(p.feePct, 1)}</td>
                    <td className="py-2 pl-2 text-right tabular-nums">±{fmtPct(p.uncertainty * 100)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <p className="text-[11px] text-ink-500 mt-2">
            Doanh thu nền {Math.round(industry.baseRevenueM * scaleMult)} Tr/tháng, giá vốn {industry.cogsPct}%, độ co giãn giá{' '}
            {industry.elasticity}, tỷ lệ mua lại hàng tháng {industry.repeatPct}%.
          </p>
        </div>
      ) : (
        <p className="text-xs text-ink-500 inline-flex items-center gap-1.5">
          <Lock className="w-3.5 h-3.5" />
          Mở Nghiên cứu thị trường (miễn phí ở Sandbox, tính phí nếu dùng cho chiến dịch) để xem tham số thật của từng kênh và toàn bộ lịch biến cố chiến dịch.
        </p>
      )}
    </section>

    <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-3">
      <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900 flex items-center gap-2">
        <MessagesSquare className="w-4 h-4 text-brand-600" />
        Câu hỏi thảo luận trên lớp
      </h3>
      <ol className="list-decimal pl-5 space-y-1.5 text-xs text-ink-700 leading-relaxed">
        {QUESTIONS.map((q) => (
          <li key={q}>{q}</li>
        ))}
      </ol>
    </section>

    <section className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-3">
      <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900">Nguồn tham chiếu và giới hạn của mô hình</h3>
      <ul className="space-y-1.5 text-xs">
        {BENCHMARK_SOURCES.map((s) => (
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
        Mọi tham số là giả định giảng dạy, hiệu chỉnh theo các mốc công khai ở trên (phí sàn, CPM/CPC Việt Nam 2026) và khung
        MMM của Google Meridian, Meta Robyn; không phải dữ liệu của doanh nghiệp thật. Mô hình bỏ qua phản ứng của đối thủ,
        chất lượng creative, kênh offline và chưa ước lượng tham số từ dữ liệu. Hành trình khách hàng dùng cho attribution
        theo luật là mô phỏng.
      </p>
    </section>
  </div>
);
