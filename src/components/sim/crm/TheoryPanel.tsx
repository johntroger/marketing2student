import React, { useState } from 'react';
import { BookOpen, Calculator, CheckCircle2, Circle, ExternalLink, GraduationCap, Lock, MessagesSquare } from 'lucide-react';
import { CHANNELS, CHANNEL_IDS, CRM_SOURCES, INDUSTRIES, SEGMENT_IDS, type IndustryModel } from '../../../services/crmRetention/presets';
import { sampleSizePerArm } from '../../../services/crmRetention/abtest';
import type { Mission } from '../budget/TheoryPanel';
import { fmtNum, fmtPct, fmtVnd } from '../budget/format';

const CONCEPTS: { title: string; formula?: string; body: string }[] = [
  {
    title: '1. Phân khúc RFM',
    formula: 'R = số ngày từ lần mua cuối • F = số lần mua • M = tổng chi tiêu',
    body:
      'Chấm điểm từng khách theo ba trục rồi gom thành nhóm hành động: Champions, Loyal, khách mới, At Risk, Ngủ đông. RFM mô tả quá khứ; quyết định gửi gì phải dựa trên việc nhóm đó phản hồi ra sao với liên hệ.',
  },
  {
    title: '2. Vòng đời khách hàng và CLV',
    formula: 'CLV = Σₜ Biên × P(mua ở tháng t) / (1 + d)ᵗ   •   gần đúng: CLV ≈ m · r / (1 + d − r)',
    body:
      'Khách không đứng yên trong một nhóm: mua thì lên hạng, không mua thì trượt xuống At Risk, Ngủ đông rồi mất hẳn. CRM tạo giá trị bằng cách thay đổi xác suất dịch chuyển, không chỉ bằng đơn của tháng này.',
  },
  {
    title: '3. Tính tăng thêm và mô hình uplift',
    formula: 'Uplift = P(mua | nhận tin) − P(mua | không nhận tin)',
    body:
      'Bốn nhóm phản ứng: Persuadables (chỉ mua khi được nhắc), Sure things (đằng nào cũng mua), Lost causes (gửi gì cũng không mua), Sleeping dogs (bị làm phiền thì mua ít đi). Chỉ nên chi tiền cho nhóm có uplift dương đủ lớn.',
  },
  {
    title: '4. Voucher: trợ giá và thói quen chờ mã',
    formula: 'Chi phí voucher = (Khách sẵn mua + Khách tăng thêm) × Tỷ lệ dùng × % giảm × AOV',
    body:
      'Voucher gửi cho Champions phần lớn rơi vào đơn đằng nào cũng có. Phát mã dày còn dạy khách chờ mã: tỷ lệ tự mua khi không có ưu đãi giảm dần ở các tháng sau.',
  },
  {
    title: '5. Tần suất, sự đồng ý và quyền liên hệ',
    body:
      'Mỗi tin thêm có hiệu quả giảm dần, còn rủi ro bị chặn, hủy đăng ký tăng nhanh khi vượt ngưỡng chịu đựng của nhóm. Khách đã chặn OA hay hủy email không quay lại. Tin quảng cáo phải có đồng ý trước, có cách từ chối, giới hạn tần suất và khung giờ (Nghị định 91/2020); dữ liệu cá nhân xử lý theo quy định bảo vệ dữ liệu cá nhân.',
  },
  {
    title: '6. Holdout: đo thay vì tin báo cáo',
    formula: 'Đơn tăng thêm = (Tỷ lệ mua nhóm nhận − Tỷ lệ mua nhóm đối chứng) × Số khách nhận',
    body:
      'Công cụ CRM gán mọi đơn của người đã nhận tin cho chiến dịch (last-touch). Giữ ngẫu nhiên 5–10% khách không gửi là cách rẻ nhất để biết chiến dịch tạo thêm bao nhiêu, đổi lại phải chấp nhận bỏ lỡ một phần đơn.',
  },
  {
    title: '7. Cỡ mẫu, MDE và độ mạnh thống kê',
    formula: 'n mỗi nhóm = (z₁₋α/₂ + z₁₋β)² · [p₁(1 − p₁) + p₂(1 − p₂)] / (p₂ − p₁)²',
    body:
      'Lập kế hoạch trước khi chạy: chọn mức tăng nhỏ nhất đáng để phát hiện (MDE), α (thường 5%) và power (thường 80%). MDE giảm một nửa thì cỡ mẫu tăng khoảng bốn lần. Chạy đủ tuần để không lệch theo thứ trong tuần.',
  },
  {
    title: '8. Peeking, kiểm định tuần tự, SRM và hiệu ứng mới lạ',
    formula: 'Ranh giới O’Brien–Fleming: dừng sớm khi |zₖ| ≥ c · √(K / k)',
    body:
      'Xem p-value mỗi ngày và dừng ngay khi p < 0,05 đẩy tỷ lệ dương tính giả lên 20–30%. Muốn dừng sớm thì dùng ranh giới tuần tự. Trước khi đọc kết quả, kiểm tra tỷ lệ chia nhóm (SRM); với thay đổi giao diện, chờ hiệu ứng mới lạ qua đi.',
  },
];

const QUESTIONS = [
  'Vì sao một chiến dịch có “ROI 20x” theo báo cáo CRM vẫn có thể lỗ? Dùng số liệu tab Kịch bản RFM để minh họa.',
  'Với ngành mẹ và bé, vì sao voucher 10% cho Champions làm giảm lợi nhuận dù số đơn tăng? Tính phần trợ giá trên một khách.',
  'Nhóm Ngủ đông nên được xử lý thế nào: gửi ít, gửi một lần thật mạnh, hay ngừng gửi? Lập luận bằng khái niệm sleeping dogs và chi phí chặn kênh.',
  'Doanh nghiệp chỉ có 600 lượt mỗi nhóm mỗi ngày. Có nên A/B test một thay đổi kỳ vọng tăng 3%? Đề xuất cách làm khác.',
  'Một bạn trong nhóm dừng thí nghiệm ở ngày 4 vì p = 0,03. Bạn giải thích với cả nhóm thế nào, và đề xuất quy trình gì cho các thí nghiệm sau?',
  'Mô hình này bỏ qua những gì so với thực tế? (gợi ý: cá nhân hóa theo từng khách, thời điểm gửi, chất lượng nội dung, kênh offline, tương tác giữa các kênh)',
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
  const [answer, setAnswer] = useState('');
  const [feedback, setFeedback] = useState<string | null>(null);
  const q = QUIZ[ind.id];
  const truth = sampleSizePerArm(q.p1, q.mde, 0.05, 0.8);
  const p2 = q.p1 * (1 + q.mde);

  const check = () => {
    const v = Number(answer.replace(/\./g, '').replace(',', '.'));
    if (!Number.isFinite(v) || v <= 0) {
      setFeedback('Nhập một số nguyên, ví dụ 8500.');
      return;
    }
    const err = (v - truth) / truth;
    if (Math.abs(err) <= 0.08) {
      setFeedback(`Chính xác: khoảng ${fmtNum(truth)} lượt mỗi nhóm, tổng ${fmtNum(truth * 2)} lượt.`);
      onQuizSolved();
    } else if (err > 0) {
      setFeedback('Cao quá: kiểm tra lại z (1,96 và 0,84) và việc bình phương mức chênh tuyệt đối p₂ − p₁.');
    } else {
      setFeedback('Thấp quá: MDE là tương đối, hãy đổi ra mức chênh tuyệt đối p₂ − p₁ = p₁ × MDE trước khi bình phương.');
    }
  };

  return (
    <div className="space-y-6">
      <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-3">
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900 flex items-center gap-2">
          <GraduationCap className="w-4 h-4 text-brand-600" />
          Nhiệm vụ thực hành (tự kiểm tra theo kịch bản đang đặt)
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
          Bài tập: tính cỡ mẫu A/B test bằng tay
        </h3>
        <div className="text-xs text-ink-700 leading-relaxed space-y-1">
          <p>
            {ind.titleVi}: tỷ lệ bấm vào tin ZNS hiện tại p₁ = {fmtPct(q.p1 * 100)}. Nhóm muốn phát hiện mẫu tin mới tăng ít nhất {fmtPct(q.mde * 100)} (tương đối), tức p₂ ={' '}
            {fmtPct(p2 * 100, 1)}. Kiểm định hai phía, α = 5% (z = 1,96), power = 80% (z = 0,84).
          </p>
          <p>Hỏi: mỗi nhóm A và B cần bao nhiêu lượt nhận tin?</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <input
            type="text"
            inputMode="numeric"
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            placeholder="Ví dụ 8500"
            className="w-32 px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs font-semibold"
            aria-label="Cỡ mẫu mỗi nhóm"
          />
          <span className="text-xs text-ink-600">lượt/nhóm</span>
          <button type="button" onClick={check} className="px-3 py-2 rounded-xl bg-ink-900 text-white text-xs font-bold">
            Kiểm tra
          </button>
          {quizSolved && <span className="text-xs font-bold text-emerald-700">Đã giải</span>}
        </div>
        {feedback && <p className="text-xs text-ink-700">{feedback}</p>}
        <p className="text-[11px] text-ink-500">Sai số cho phép ±8%. Đổi ngành là đổi đề. Kiểm tra lại bằng phần “Lập kế hoạch” ở tab A/B test.</p>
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
          <div className="overflow-x-auto space-y-2">
            <table className="w-full text-xs text-left [&_td]:whitespace-nowrap [&_th]:whitespace-nowrap min-w-[760px]">
              <thead>
                <tr className="border-b border-slate-200 text-ink-500">
                  <th className="py-2 pr-2">Ngành</th>
                  <th className="py-2 px-2 text-right">Khách • AOV • biên</th>
                  <th className="py-2 px-2 text-right">Tự mua lại/tháng (Ch • Lo • Mới • AR • NĐ)</th>
                  <th className="py-2 px-2 text-right">Uplift tối đa (điểm %)</th>
                  <th className="py-2 px-2 text-right">Nhạy voucher</th>
                  <th className="py-2 pl-2 text-right">Tới được: push • email • ZNS • SMS</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {INDUSTRIES.map((i) => (
                  <tr key={i.id} className={i.id === ind.id ? 'bg-brand-50/60' : ''}>
                    <td className="py-2 pr-2 font-bold">{i.titleVi}</td>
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
              Kênh: {CHANNEL_IDS.map((c) => `${CHANNELS[c].titleVi} ${fmtVnd(CHANNELS[c].costVnd)}/tin, mức chú ý ${CHANNELS[c].engagement}, chặn ${fmtPct(CHANNELS[c].optOutPerMsg * 100, 1)}/tin`).join('; ')}.
              Phản hồi = Uplift × (1 − e^(−số tin hiệu quả/1,5)) × (1 + độ nhạy × (1 − e^(−voucher/10))). Automation: mức chú ý ×1,45, tỷ lệ chặn ×0,8.
            </p>
          </div>
        ) : (
          <p className="text-xs text-ink-500 inline-flex items-center gap-1.5">
            <Lock className="w-3.5 h-3.5" />
            Mở Nghiên cứu thị trường (miễn phí ở Sandbox, tính phí nếu dùng cho chiến dịch) để xem tham số của cả 4 ngành và toàn bộ lịch bối cảnh của chiến dịch.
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
          {CRM_SOURCES.map((s) => (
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
          Giá ZNS lấy theo bảng giá công khai; giá email, push, SMS brandname là mức tham khảo phổ biến. Tỷ lệ mua lại, uplift, tỷ lệ chặn, độ nhạy voucher và ma trận dịch chuyển
          là giả định giảng dạy, không phải dữ liệu của doanh nghiệp thật. Mô hình coi mọi khách trong một nhóm như nhau, bỏ qua cá nhân hóa từng người, tương tác giữa các kênh và
          kênh offline.
        </p>
      </section>
    </div>
  );
};
