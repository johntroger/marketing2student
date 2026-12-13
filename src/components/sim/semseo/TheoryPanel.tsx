import React from 'react';
import { BookOpen, CheckCircle2, Circle, ExternalLink, GraduationCap, Lock, MessagesSquare } from 'lucide-react';
import { BENCHMARK_SOURCES, INTENT_LABEL, type SeoIndustry } from '../../../services/semSeo/presets';
import { LONG_TAIL_RIVAL } from '../../../services/semSeo/engine';
import type { Mission } from '../budget/TheoryPanel';
import { fmtNum, fmtPct, fmtVnd } from '../budget/format';

const CONCEPTS: { title: string; formula?: string; body: string }[] = [
  {
    title: '1. Phiên đấu giá và Ad Rank',
    formula: 'Ad Rank = Max CPC × Quality Score × tác động tiện ích × bối cảnh tìm kiếm',
    body:
      'Mỗi lượt tìm là một phiên đấu giá riêng. Quảng cáo phải vượt ngưỡng Ad Rank tối thiểu mới được hiển thị; thứ tự xếp theo Ad Rank chứ không theo giá thầu. Bối cảnh (thiết bị, vị trí, thời điểm) làm Ad Rank dao động nên vị trí là một xác suất.',
  },
  {
    title: '2. Giá thực trả (đấu giá giá thứ hai tổng quát)',
    formula: 'CPC thực ≈ Ad Rank người ngay dưới ÷ QS của bạn + 100 đ  (≤ Max CPC)',
    body:
      'Bạn chỉ trả đủ để giữ vị trí. QS cao giúp trả ít hơn cho cùng vị trí, nên nâng chất lượng quảng cáo thường rẻ hơn tăng giá thầu. Khi không có ai ngay dưới, ngưỡng Ad Rank quyết định giá.',
  },
  {
    title: '3. Quality Score 1–10',
    formula: 'QS ≈ f(CTR dự kiến, mức liên quan, trải nghiệm trang đích)',
    body:
      'Ba thành phần được chấm Dưới trung bình, Trung bình, Trên trung bình. Phân tích thực tế cho thấy CTR dự kiến và trang đích nặng hơn mức liên quan. Trong mô phỏng: 39%, 22%, 39%.',
  },
  {
    title: '4. Giá thầu tối ưu theo lợi nhuận biên',
    formula: 'Giá trị/click = CVR × giá trị đơn × biên gộp   •   Tối ưu khi CPC biên = giá trị tăng thêm/click',
    body:
      'CPC trung bình che giấu chi phí của những click cuối cùng. Tăng giá thầu để lên vị trí cao hơn làm mọi click đều đắt hơn, nên CPC biên tăng nhanh hơn CPC trung bình. Dừng tăng khi một click thêm tốn nhiều hơn giá trị nó mang lại.',
  },
  {
    title: '5. Kiểu đối sánh và AI Max',
    formula: 'Chính xác ×1 phạm vi • Cụm từ ×1,35 • Mở rộng ×1,9 (CVR ×0,7)',
    body:
      'Đối sánh rộng và AI Max for Search mở rộng sang các truy vấn gần nghĩa: thêm khối lượng nhưng chất lượng truy vấn và mức liên quan giảm. Cần danh sách từ khóa phủ định và trang đích tốt để bù lại.',
  },
  {
    title: '6. Smart Bidding: Target ROAS',
    formula: 'Giá thầu tự động = CVR dự đoán × giá trị đơn ÷ ROAS mục tiêu',
    body:
      'Thuật toán dùng tín hiệu thời điểm đấu giá nên chuyển đổi tốt hơn một chút. Nhưng nó tối ưu ROAS báo cáo, không phải lợi nhuận tăng thêm: mục tiêu quá cao làm mất khối lượng, và thuật toán rất thích từ khóa thương hiệu vốn ít tăng thêm.',
  },
  {
    title: '7. Tăng thêm (incrementality) và ăn thịt traffic tự nhiên',
    formula: 'Click tăng thêm = click QC × i(vị trí tự nhiên);  i ≈ 50% (#1), 82% (#2–4), 96% (thấp hơn)',
    body:
      'Nghiên cứu của Google (2012) cho thấy khi bạn đã đứng #1 tự nhiên, khoảng một nửa click quảng cáo vẫn là tăng thêm. Với từ khóa thương hiệu không có đối thủ chen vào, tỷ lệ này thấp hơn nhiều; khi đối thủ đấu thầu tên bạn, quảng cáo thương hiệu trở thành phòng thủ cần thiết.',
  },
  {
    title: '8. SEO là tài sản tích lũy',
    formula: 'Uy tínₜ₊₁ = 0,965 · Uy tínₜ + k·√(đầu tư) · (1 − Uy tínₜ/100)',
    body:
      'Topic cluster (trang trụ cột + bài vệ tinh liên kết nội bộ) xây uy tín cho cả cụm chủ đề. Hiệu quả đến chậm, có lợi suất giảm dần và vẫn còn sau khi ngừng chi, nên SEO thường lỗ những tháng đầu rồi lãi về sau: đường cong chữ J.',
  },
  {
    title: '9. AI Overviews và GEO',
    formula: 'CTR tự nhiên trên trang có AI Overview ≈ −58% (Ahrefs, 2025)',
    body:
      'Generative Engine Optimization: cấu trúc trả lời trước (answer-first), dữ liệu có cấu trúc, tác giả chuyên môn, số liệu gốc để được AI trích dẫn. Truy vấn thông tin bị ảnh hưởng nặng nhất; truy vấn mua hàng và thương hiệu ít bị ảnh hưởng.',
  },
  {
    title: '10. Phối hợp SEM và SEO',
    body:
      'Dùng quảng cáo cho từ khóa mua hàng có giá trị cao và cho những chủ đề SEO chưa lên top; dùng SEO cho truy vấn thông tin và để giảm dần phụ thuộc vào quảng cáo. Khi SEO đã đứng top, giảm giá thầu ở những từ khóa ít tăng thêm.',
  },
];

const QUESTIONS = [
  'Vì sao giữ vị trí 1 trên mọi từ khóa thường làm giảm lợi nhuận? Giải thích bằng CPC biên.',
  'Báo cáo Google Ads cho thấy từ khóa thương hiệu có ROAS rất cao. Bạn sẽ thuyết phục giám đốc giảm ngân sách cho nó thế nào, và khi nào thì không nên giảm?',
  'Tăng QS từ 5 lên 8 thay đổi CPC thực và vị trí ra sao? So sánh chi phí nâng chất lượng trang đích với việc tăng giá thầu.',
  'Thiết kế một thí nghiệm tắt quảng cáo theo vùng (geo holdout) để đo tỷ lệ tăng thêm của từ khóa thương hiệu.',
  'Với ngành của bạn, cụm chủ đề nào nên đầu tư SEO trước? Dựa vào độ khó, lượng tìm và mức độ bị AI Overviews trả lời.',
  'Target ROAS 600% và 300% khác nhau thế nào về khối lượng và lợi nhuận? Mục tiêu nào hợp với doanh nghiệp đang cần tăng trưởng?',
  'Mô hình này bỏ qua những gì so với thực tế? (gợi ý: điểm chất lượng thay đổi theo thời gian, truy vấn tìm kiếm thật, Performance Max, kết quả địa phương, mạng tìm kiếm đối tác)',
];

export const SemTheoryPanel: React.FC<{ missions: Mission[]; ind: SeoIndustry; intelUnlocked: boolean }> = ({ missions, ind, intelUnlocked }) => (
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
      <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900">Tham số thị trường: {ind.titleVi}</h3>
      {intelUnlocked ? (
        <div className="space-y-3">
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left [&_td]:whitespace-nowrap [&_th]:whitespace-nowrap min-w-[680px]">
              <thead>
                <tr className="border-b border-slate-200 text-ink-500">
                  <th className="py-2 pr-2">Từ khóa</th>
                  <th className="py-2 px-2">Ý định</th>
                  <th className="py-2 px-2 text-right">Lượt tìm</th>
                  <th className="py-2 px-2 text-right">CPC phổ biến</th>
                  <th className="py-2 px-2 text-right">CVR</th>
                  <th className="py-2 px-2 text-right">Độ khó SEO</th>
                  <th className="py-2 pl-2 text-right">AI Overview</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {ind.keywords.map((k) => (
                  <tr key={k.id}>
                    <td className="py-2 pr-2 font-semibold">{k.keyword}</td>
                    <td className="py-2 px-2">{INTENT_LABEL[k.intent].vi}</td>
                    <td className="py-2 px-2 text-right tabular-nums">{fmtNum(k.volume)}</td>
                    <td className="py-2 px-2 text-right tabular-nums">{fmtVnd(k.cpcVnd)}</td>
                    <td className="py-2 px-2 text-right tabular-nums">{fmtPct(k.cvrPct, 1)}</td>
                    <td className="py-2 px-2 text-right tabular-nums">{k.difficulty}</td>
                    <td className="py-2 pl-2 text-right tabular-nums">{fmtPct(k.aioPct)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-[11px] text-ink-500 leading-relaxed">
            Giá trị mỗi {ind.convLabel}: {fmtVnd(ind.valuePerConvVnd)}, biên gộp {ind.marginPct}%. Đối thủ:{' '}
            {[...ind.rivals, LONG_TAIL_RIVAL].map((r) => `${r.name} (giá thầu ×${r.bidMult.toString().replace('.', ',')} CPC phổ biến, QS ≈ ${r.qs.toString().replace('.', ',')})`).join('; ')}.
          </p>
        </div>
      ) : (
        <p className="text-xs text-ink-500 inline-flex items-center gap-1.5">
          <Lock className="w-3.5 h-3.5" />
          Mở Nghiên cứu thị trường (miễn phí ở Sandbox, tính phí nếu dùng cho chiến dịch) để xem lượt tìm, CVR, độ khó, giá thầu và QS của đối thủ, cùng toàn bộ lịch biến cố chiến dịch.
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
        Lượt tìm, CPC, tỷ lệ chuyển đổi và độ khó là giả định giảng dạy cho thị trường Việt Nam, không phải dữ liệu của doanh nghiệp
        thật. Google không công bố công thức Quality Score và Ad Rank; mô hình dùng dạng đơn giản hóa theo tài liệu chính thức. Tỷ lệ
        tăng thêm lấy từ nghiên cứu năm 2012 và có thể khác với thị trường hiện nay. Mô hình chưa có Performance Max, kết quả địa
        phương (Local Pack) và thay đổi QS theo lịch sử tài khoản.
      </p>
    </section>
  </div>
);
