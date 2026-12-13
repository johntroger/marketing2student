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
import type { Mission } from '../budget/TheoryPanel';
import { fmtPct, fmtVnd } from '../budget/format';

const CONCEPTS: { title: string; formula?: string; body: string }[] = [
  {
    title: '1. Waterfall P&L: GMV không phải doanh thu',
    formula: 'Lợi nhuận = GMV − Giảm giá − Hoàn hủy − Giá vốn − Phí sàn − Hoa hồng − QC − Live − Vận hành − Tồn kho',
    body:
      'Sàn báo cáo GMV theo giá khách đặt, trước hoàn hủy. Doanh nghiệp chỉ giữ lại phần còn sau mọi khoản trừ. Một đợt sale "phá kỷ lục GMV" vẫn có thể lỗ.',
  },
  {
    title: '2. Take rate: phí sàn cộng dồn',
    formula: 'Take rate = Phí cố định theo ngành + Phí giao dịch 6% + Phí gói Xtra (+ phí/đơn)',
    body:
      'Năm 2026 tổng phí sàn với ngành mỹ phẩm, thời trang khoảng 23–29% giá trị đơn. TikTok Shop thu thêm 3.000đ/đơn nên đơn giá thấp chịu tỷ lệ phí cao hơn.',
  },
  {
    title: '3. Chồng mã và mức giảm giá hòa vốn',
    formula: 'Giảm tổng = 1 − (1 − Flash Sale)(1 − Voucher)   •   p* = Chi phí biến đổi/đơn ÷ [(1 − take rate) × số SP/đơn]',
    body:
      'Flash Sale 30% chồng voucher 10% là giảm 37%, không phải 40%. Mức giảm hòa vốn là mức mà một đơn thường không còn đóng góp gì; mọi chi phí cố định (QC, live) phải được bù từ phần biên trên mức đó.',
  },
  {
    title: '4. Giá tương đối và độ co giãn',
    formula: 'Chuyển đổi ∝ (Giá của bạn / Giá đối thủ)^(−e)',
    body:
      'Trong mùa sale khách so giá giữa các shop, độ co giãn tăng 20–35%. Không giảm giá khi đối thủ giảm 28% thì chuyển đổi rơi mạnh; giảm sâu hơn đối thủ thì thêm đơn nhưng mỏng lãi và trợ giá cả khách đằng nào cũng mua.',
  },
  {
    title: '5. ROAS báo cáo, POAS và tính tăng thêm',
    formula: 'ROAS = GMV / Chi phí   •   POAS = Lợi nhuận gộp sau phí / Chi phí   •   Lãi tăng thêm = Biên × % tăng thêm − Chi phí',
    body:
      'Dashboard sàn gán cả khách cũ, khách tìm kiếm tự nhiên cho quảng cáo, KOC và livestream. Quyết định ngân sách theo lãi tăng thêm, không theo ROAS.',
  },
  {
    title: '6. Kinh tế livestream và affiliate (CPS)',
    formula: 'Người xem × Tỷ lệ chốt × (Biên đơn − Hoa hồng host) − Booking',
    body:
      'KOL lớn có reach rất cao nhưng đòi giá độc quyền, hoa hồng và booking, khách săn deal hoàn nhiều. Affiliate trả theo đơn (cost per sale) nên ít rủi ro hơn, nhưng hoa hồng trả cả trên đơn không tăng thêm.',
  },
  {
    title: '7. Bài toán người bán báo (newsvendor)',
    formula: 'Tỷ lệ tới hạn CR = Cu / (Cu + Co)   •   Nhập Q* sao cho P(Cầu ≤ Q*) = CR',
    body:
      'Cu là biên mất đi khi thiếu một sản phẩm, Co là chi phí khi thừa một sản phẩm (xả kho 50% giá vốn, hoặc lưu kho 3% nếu còn đợt sau). Biên càng dày so với chi phí tồn, càng nên nhập dư.',
  },
  {
    title: '8. Hoàn hủy, điểm shop và vòng lặp hiển thị',
    body:
      'Đơn hoàn mất phí ship hai chiều và một phần hàng hỏng. Tỷ lệ hoàn cao kéo điểm đánh giá shop xuống, làm giảm chuyển đổi các đợt sau. Đầu tư vận hành (xác nhận đơn COD, đóng gói, CSKH) đáng giá nhất ở ngành hoàn nhiều như thời trang.',
  },
];

const QUESTIONS = [
  'Vì sao GMV 11.11 tăng gấp đôi nhưng lợi nhuận có thể thấp hơn ngày thường? Chỉ ra 3 khoản trong waterfall gây ra điều đó.',
  'Cùng một mức giảm 25%, vì sao ngành mỹ phẩm vẫn có lãi còn đồ gia dụng điện thì lỗ? Dùng công thức giá hòa vốn để giải thích.',
  'Một KOL báo cáo phiên live đạt ROAS 12x. Bạn cần thêm những số liệu nào trước khi ký hợp đồng cho đợt sau?',
  'Khi nào nên chọn TikTok Shop thay vì Shopee Mall cho cùng một sản phẩm? Liên hệ với cơ cấu phí và nguồn traffic của từng sàn.',
  'Tính tỷ lệ tới hạn cho đợt 12.12 (hàng thừa phải xả 50% giá vốn) và đợt 10.10 (hàng thừa chuyển sang đợt sau). Vì sao hai con số khác nhau?',
  'Mô hình này bỏ qua những gì so với thực tế? (gợi ý: thuế, voucher do sàn tài trợ, hiệu ứng thương hiệu dài hạn, khách mua lại sau sale)',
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
  const [answer, setAnswer] = useState('');
  const [feedback, setFeedback] = useState<string | null>(null);
  const pf = PLATFORMS[platform];

  const check = () => {
    const v = Number(answer.replace(',', '.'));
    if (!Number.isFinite(v)) {
      setFeedback('Nhập một con số, ví dụ 42,5.');
      return;
    }
    if (Math.abs(v - breakEvenPct) <= 1.5) {
      setFeedback(`Chính xác: mức giảm hòa vốn là ${fmtPct(breakEvenPct, 1)}.`);
      onQuizSolved();
    } else {
      setFeedback(
        v > breakEvenPct
          ? 'Cao quá: bạn có thể đã quên trừ phí sàn, phí đóng gói hoặc chi phí đơn hoàn.'
          : 'Thấp quá: kiểm tra lại số sản phẩm mỗi đơn và phần doanh thu còn lại sau phí sàn.',
      );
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
          Bài tập: tính mức giảm giá hòa vốn bằng tay
        </h3>
        <div className="text-xs text-ink-700 leading-relaxed space-y-1">
          <p>
            {cat.productVi} trên {pf.titleVi}: giá niêm yết {fmtVnd(cat.listPriceVnd)}, giá vốn {fmtVnd(cat.cogsVnd)}/sản phẩm. Dùng đúng các số đang hiển thị ở tab
            P&L: take rate, số sản phẩm mỗi đơn (tăng theo voucher), tỷ lệ hoàn của đơn tự nhiên. Chi phí mỗi đơn: đóng gói {fmtVnd(PACKING_VND)} + vận hành{' '}
            {fmtVnd(OPS_VND_PER_LEVEL)} × mức vận hành{pf.perOrderVnd ? ` + phí sàn ${fmtVnd(pf.perOrderVnd)}/đơn giao thành công` : ''}; đơn hoàn mất{' '}
            {fmtVnd(RETURN_SHIP_VND)} ship hai chiều và 25% số hàng bị hỏng.
          </p>
          <p>Hỏi: tổng mức giảm (Flash Sale chồng voucher) bao nhiêu % thì một đơn thường không còn lãi đồng nào?</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <input
            type="text"
            inputMode="decimal"
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            placeholder="Ví dụ 42,5"
            className="w-28 px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs font-semibold"
            aria-label="Mức giảm giá hòa vốn (%)"
          />
          <span className="text-xs text-ink-600">%</span>
          <button type="button" onClick={check} className="px-3 py-2 rounded-xl bg-ink-900 text-white text-xs font-bold">
            Kiểm tra
          </button>
          {quizSolved && <span className="text-xs font-bold text-emerald-700">Đã giải</span>}
        </div>
        {feedback && <p className="text-xs text-ink-700">{feedback}</p>}
        <p className="text-[11px] text-ink-500">Sai số cho phép ±1,5 điểm %. Đổi ngành, sàn hoặc voucher là đổi đáp án.</p>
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
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left [&_td]:whitespace-nowrap [&_th]:whitespace-nowrap min-w-[720px]">
              <thead>
                <tr className="border-b border-slate-200 text-ink-500">
                  <th className="py-2 pr-2">Ngành</th>
                  <th className="py-2 px-2 text-right">Giá / giá vốn</th>
                  <th className="py-2 px-2 text-right">Phí cố định Shopee / TikTok</th>
                  <th className="py-2 px-2 text-right">Lượt xem tự nhiên/đợt</th>
                  <th className="py-2 px-2 text-right">CVR Shopee / TikTok</th>
                  <th className="py-2 px-2 text-right">Độ co giãn</th>
                  <th className="py-2 pl-2 text-right">Hoàn hủy nền</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {CATEGORIES.map((c) => (
                  <tr key={c.id} className={c.id === cat.id ? 'bg-brand-50/60' : ''}>
                    <td className="py-2 pr-2 font-bold">{c.titleVi}</td>
                    <td className="py-2 px-2 text-right tabular-nums">
                      {fmtVnd(c.listPriceVnd)} / {fmtVnd(c.cogsVnd)}
                    </td>
                    <td className="py-2 px-2 text-right tabular-nums">
                      {fmtPct(c.commissionPct.shopee, 1)} / {fmtPct(c.commissionPct.tiktok, 1)}
                    </td>
                    <td className="py-2 px-2 text-right tabular-nums">
                      {c.organicSessions.shopee.toLocaleString('vi-VN')} / {c.organicSessions.tiktok.toLocaleString('vi-VN')}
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
              Phí giao dịch 6% cả hai sàn; TikTok Shop thêm 3.000đ/đơn và +1,5 điểm % hoàn hủy. Gói Xtra: Shopee {PLATFORMS.shopee.xtraFeePct}% (+
              {fmtPct(PLATFORMS.shopee.xtraLift * 100)} chuyển đổi), TikTok {PLATFORMS.tiktok.xtraFeePct}% (+{fmtPct(PLATFORMS.tiktok.xtraLift * 100)}). Lưu kho{' '}
              {HOLDING_PCT}% giá vốn mỗi đợt; cầu thực tế dao động lognormal σ = 0,25.
            </p>
          </div>
        ) : (
          <p className="text-xs text-ink-500 inline-flex items-center gap-1.5">
            <Lock className="w-3.5 h-3.5" />
            Mở Nghiên cứu thị trường (miễn phí ở Sandbox, tính phí nếu dùng cho chiến dịch) để xem tham số của cả 4 ngành và toàn bộ lịch biến cố mùa sale.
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
          {FEE_SOURCES.map((s) => (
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
          Phí sàn lấy theo các mốc công khai năm 2026 ở trên; phí gói Xtra của TikTok Shop, lượt xem, tỷ lệ chuyển đổi, độ co giãn, chi phí booking KOL và tỷ lệ
          hoàn hủy là giả định giảng dạy, không phải dữ liệu của doanh nghiệp thật. Mô hình bỏ qua thuế, voucher do sàn tài trợ, khách mua lại sau sale và hiệu
          ứng thương hiệu dài hạn.
        </p>
      </section>
    </div>
  );
};
