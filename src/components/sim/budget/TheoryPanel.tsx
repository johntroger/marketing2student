import React from 'react';
import { BookOpen, CheckCircle2, Circle, ExternalLink, GraduationCap, Lock, MessagesSquare } from 'lucide-react';
import { BENCHMARK_SOURCES, CHANNEL_IDS, type IndustryModel } from '../../../services/budgetMmm/presets';
import { useTranslation } from '../../../i18n';
import { mmmChannelName, MMM_BENCHMARK_NOTES, MMM_INDUSTRY_TITLE } from '../simText';
import { fmtPct } from './format';

export interface Mission {
  id: string;
  title: string;
  detail: string;
  done: boolean;
}

const CONCEPTS: {
  title: { vi: string; en: string; zh: string };
  formula?: { vi: string; en: string; zh: string };
  body: { vi: string; en: string; zh: string };
}[] = [
  {
    title: {
      vi: '1. Doanh thu nền và doanh thu tăng thêm',
      en: '1. Baseline vs. Incremental Revenue',
      zh: '1. 自然基线与增量营收',
    },
    formula: {
      vi: 'Doanh thu = Nền + Σ Tăng thêm(kênh)',
      en: 'Revenue = Baseline + Σ Incremental(channel)',
      zh: '总营收 = 基线 + Σ 增量(渠道)',
    },
    body: {
      vi: 'Marketing Mix Modeling (MMM) tách phần doanh thu vẫn có khi dừng quảng cáo (thương hiệu, khách quen, tìm kiếm tự nhiên) khỏi phần do từng kênh tạo ra. Chỉ phần tăng thêm mới dùng để đánh giá hiệu quả chi tiêu.',
      en: 'Marketing Mix Modeling (MMM) separates revenue that happens without ads (brand, repeat buyers, organic search) from incremental sales driven by each channel. Only incremental lift should evaluate ad spend.',
      zh: '营销组合模型 (MMM) 将停投广告后依然存在的自然营收（品牌、老客、自然搜索）与各渠道带来的增量营收拆开。唯有增量部分才用于评估投放效率。',
    },
  },
  {
    title: {
      vi: '2. Đường cong bão hòa Hill',
      en: '2. Hill Saturation Curve',
      zh: '2. Hill 饱和曲线',
    },
    formula: {
      vi: 'R(x) = β · xˢ / (Kˢ + xˢ)',
      en: 'R(x) = β · xˢ / (Kˢ + xˢ)',
      zh: 'R(x) = β · xˢ / (Kˢ + xˢ)',
    },
    body: {
      vi: 'β là doanh thu tối đa kênh có thể tạo, K là mức chi đạt một nửa β, S là độ dốc. S > 1 tạo đường cong chữ S: chi quá ít chưa đủ tần suất để tạo hiệu ứng (ngưỡng kích hoạt), chi quá nhiều thì bão hòa.',
      en: 'β is max incremental revenue, K is half-saturation spend, and S controls steepness. S > 1 produces an S-curve: too little spend fails to reach the activation threshold; too much saturates.',
      zh: 'β 为渠道最大增量营收，K 为半饱和投入，S 为陡峭度。S > 1 呈 S 形曲线：投太少达不到激活阈值，投太多则边际递减至饱和。',
    },
  },
  {
    title: {
      vi: '3. Adstock: hiệu ứng tồn đọng',
      en: '3. Adstock Carry-over Effect',
      zh: '3. Adstock 广告存量滞后效应',
    },
    formula: {
      vi: 'Aₜ = (1 − λ) · xₜ + λ · Aₜ₋₁',
      en: 'Aₜ = (1 − λ) · xₜ + λ · Aₜ₋₁',
      zh: 'Aₜ = (1 − λ) · xₜ + λ · Aₜ₋₁',
    },
    body: {
      vi: 'Một phần tác động của quảng cáo tháng này còn kéo sang tháng sau. λ càng cao (SEO ≈ 0,85, CRM ≈ 0,4) thì kết quả càng đến chậm nhưng kéo dài. Đo hiệu quả SEO bằng một tháng đầu là đánh giá sai.',
      en: 'Part of this month’s media effect carries over into future months. Higher λ (SEO ≈ 0.85, CRM ≈ 0.4) means slower ramp-up but longer-lasting returns. Judging SEO on month 1 alone understates it.',
      zh: '本月广告的部分效果会延续至下月。λ 越高（SEO ≈ 0.85，CRM ≈ 0.4），起效越慢但长尾越久。仅用首月表现评估 SEO 会严重低估其价值。',
    },
  },
  {
    title: {
      vi: '4. Hiệu quả biên và nguyên lý cân bằng biên',
      en: '4. Marginal Return & Equimarginal Principle',
      zh: '4. 边际回报与边际均衡原理',
    },
    formula: {
      vi: 'mPOAS = ∂(Lợi nhuận góp trước QC) / ∂(Chi phí)   •   Tối ưu khi mPOAS₁ = mPOAS₂ = … ≥ 1',
      en: 'mPOAS = ∂(Pre-ad profit) / ∂(Spend)   •   Optimal when mPOAS₁ = mPOAS₂ = … ≥ 1',
      zh: 'mPOAS = ∂(广告前毛利) / ∂(投入)   •   最优条件：mPOAS₁ = mPOAS₂ = … ≥ 1',
    },
    body: {
      vi: 'ROAS trung bình cho biết quá khứ, hiệu quả biên cho biết đồng tiền tiếp theo. Dời tiền từ kênh có mPOAS thấp sang kênh có mPOAS cao cho tới khi bằng nhau. Tăng tổng ngân sách chừng nào mPOAS chung còn lớn hơn 1.',
      en: 'Average ROAS tells you about the past; marginal return guides the next dollar. Move spend from low-mPOAS channels to high-mPOAS ones until equal. Grow total budget while marginal POAS stays above 1.',
      zh: '平均 ROAS 反映过去，边际效率指导下一块钱。把预算从低 mPOAS 渠道移至高 mPOAS 渠道直至相等；只要综合 mPOAS > 1，就值得扩充总预算。',
    },
  },
  {
    title: { vi: '5. ROAS và POAS', en: '5. ROAS vs. POAS', zh: '5. ROAS 与 POAS' },
    formula: {
      vi: 'POAS = (Doanh thu − Giá vốn − Phí sàn) / Chi phí quảng cáo',
      en: 'POAS = (Revenue − COGS − Platform Fees) / Ad Spend',
      zh: 'POAS = (营收 − 成本 − 平台费) / 广告投入',
    },
    body: {
      vi: 'Sàn TMĐT có thể cho ROAS cao nhất nhưng phí sàn 20–29% (2026) khiến lợi nhuận thấp. Quyết định ngân sách theo lợi nhuận, không theo doanh thu.',
      en: 'Marketplaces may display the highest ROAS, yet 20–29% platform fees (2026) compress actual profit. Allocate by profit, not top-line revenue.',
      zh: '电商平台可能拥有最高 ROAS，但 20–29% 的平台费率（2026）会大幅压缩真实利润。预算应按利润而非流水决策。',
    },
  },
  {
    title: {
      vi: '6. Attribution và incrementality',
      en: '6. Attribution & Incrementality',
      zh: '6. 归因与增量实验',
    },
    formula: {
      vi: 'Shapley φᵢ = Σ |S|!(n−|S|−1)!/n! · [v(S ∪ {i}) − v(S)]',
      en: 'Shapley φᵢ = Σ |S|!(n−|S|−1)!/n! · [v(S ∪ {i}) − v(S)]',
      zh: 'Shapley φᵢ = Σ |S|!(n−|S|−1)!/n! · [v(S ∪ {i}) − v(S)]',
    },
    body: {
      vi: 'Mô hình last-click chia công cho điểm chạm cuối, các nền tảng quảng cáo lại tự nhận công cả khách đằng nào cũng mua. Shapley chia đều phần cộng hưởng giữa các kênh; thí nghiệm holdout đo phần mất đi khi tắt một kênh.',
      en: 'Last-click credits only the final touchpoint, while ad platforms claim organic buyers too. Shapley shares synergy fairly across channels; holdout tests measure the lift lost when a channel is paused.',
      zh: 'Last-click 仅把功劳记在最后触点，广告平台还会抢认自然买家。Shapley 公平拆分协同贡献；留出实验（holdout）则衡量关停某渠道造成的真实损失。',
    },
  },
  {
    title: {
      vi: '7. Voucher và hiện tượng trợ giá khách nền',
      en: '7. Vouchers & Baseline Subsidization',
      zh: '7. 优惠券与自然客流补贴效应',
    },
    formula: {
      vi: 'Lượng mua mới × p⁻ᵉ ; khách nền dùng voucher 60%',
      en: 'New demand × p⁻ᵉ ; 60% of baseline buyers redeem vouchers',
      zh: '新客需求 × p⁻ᵉ ；60% 自然老客同样会用券',
    },
    body: {
      vi: 'Giảm giá kéo thêm khách mới (độ co giãn e), nhưng khách quen cũng dùng voucher nên doanh nghiệp mất biên trên doanh thu nền. Mùa sale người mua nhạy giá hơn nên voucher dễ có lãi hơn.',
      en: 'Discounts attract new demand (elasticity e), yet loyal buyers also redeem coupons, eroding baseline margin. Vouchers pay off better during peak sales when price elasticity rises.',
      zh: '降价能拉动新需求（弹性 e），但老客也会领券导致基线毛利受损。大促期间消费者价格敏感度更高，优惠券更容易实现正向收益。',
    },
  },
  {
    title: {
      vi: '8. Always-on và pulsing',
      en: '8. Always-on vs. Pulsing',
      zh: '8. 持续投放 (Always-on) 与脉冲投放 (Pulsing)',
    },
    body: {
      vi: 'Với đường cong chữ S, chi dàn đều có thể nằm mãi dưới ngưỡng kích hoạt. Dồn ngân sách theo đợt vào tháng cầu cao, giá thầu rẻ (pulsing) và để adstock giữ hiệu ứng giữa các đợt thường tốt hơn.',
      en: 'Under S-curve responses, spreading budget evenly can keep spend trapped below the activation threshold. Bursting into high-demand or low-CPM months (pulsing) while adstock bridges the gaps often outperforms.',
      zh: '在 S 形曲线下，平均分配预算可能长期低于激活阈值。在高需求或低成本月份脉冲式集中投放，并用 adstock 承接空档期，通常效果更佳。',
    },
  },
];

const QUESTIONS: { vi: string; en: string; zh: string }[] = [
  {
    vi: 'Vì sao kênh có ROAS trung bình cao nhất chưa chắc là kênh nên được thêm tiền?',
    en: 'Why might the channel with the highest average ROAS not deserve the next dollar of budget?',
    zh: '为什么平均 ROAS 最高的渠道不一定最值得追加下一笔预算？',
  },
  {
    vi: 'Trong ngành của bạn, kênh nào bị last-click đánh giá thấp nhất? Bạn sẽ thuyết phục giám đốc tài chính ra sao?',
    en: 'In your industry, which channel is most undervalued by last-click? How would you convince the CFO?',
    zh: '在你所选行业中，哪个渠道被 Last-click 低估最严重？你会如何说服 CFO？',
  },
  {
    vi: 'Nếu sàn tăng phí thêm 4 điểm %, điểm tối ưu của kênh Sàn TMĐT dịch chuyển thế nào? Giải thích bằng mPOAS.',
    en: 'If marketplace fees jump by +4pp, how does the optimal spend for Marketplace Ads shift? Explain using mPOAS.',
    zh: '若电商平台费率上调 4 个百分点，平台广告的最优投入会如何移动？请用 mPOAS 解释。',
  },
  {
    vi: 'Thiết kế một thí nghiệm holdout (geo-lift) để kiểm chứng hiệu quả thật của Paid Social tại 2 tỉnh/thành.',
    en: 'Design a geo-lift holdout experiment across two regions to verify Paid Social’s true incrementality.',
    zh: '请设计一个跨两地市的 geo-lift 留出实验，验证 Paid Social 的真实增量效果。',
  },
  {
    vi: 'Khi nào doanh nghiệp nên chấp nhận lợi nhuận tháng này âm (ví dụ đầu tư SEO, tăng trưởng thị phần)?',
    en: 'When should a business accept negative profit this month (e.g. investing in SEO or capturing market share)?',
    zh: '企业何时应该接受本月亏损（例如投入 SEO 或抢占市场份额）？',
  },
  {
    vi: 'Mô hình này giả định những gì không đúng với thực tế? (gợi ý: đối thủ, chất lượng creative, kênh offline, dữ liệu nhiễu)',
    en: 'Which assumptions of this model break down in reality? (hints: rival responses, creative quality, offline media, noisy data)',
    zh: '该模型有哪些假设与现实不符？（提示：竞品反击、创意质量、线下渠道、数据噪声）',
  },
];

export const TheoryPanel: React.FC<{
  missions: Mission[];
  industry: IndustryModel;
  scaleMult: number;
  intelUnlocked: boolean;
}> = ({ missions, industry, scaleMult, intelUnlocked }) => {
  const { tx } = useTranslation();
  return (
    <div className="space-y-6">
      <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-3">
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900 flex items-center gap-2">
          <GraduationCap className="w-4 h-4 text-brand-600" />
          {tx({
            vi: 'Nhiệm vụ thực hành (tự kiểm tra theo phương án đang đặt)',
            en: 'Practice missions (auto-checked against your current plan)',
            zh: '实训任务（依据当前方案自动检测）',
          })}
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
          {tx({
            vi: 'Kiến thức nền của mô phỏng',
            en: 'Core concepts behind this simulation',
            zh: '模拟核心理论',
          })}
        </h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {CONCEPTS.map((c) => (
            <div key={c.title.en} className="rounded-xl border border-slate-200 p-4 space-y-2">
              <div className="text-xs font-extrabold text-ink-900">{tx(c.title)}</div>
              {c.formula && (
                <div className="font-mono text-[11px] bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-brand-800 overflow-x-auto">
                  {tx(c.formula)}
                </div>
              )}
              <p className="text-xs text-ink-600 leading-relaxed">{tx(c.body)}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-3">
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900">
          {tx({
            vi: `Tham số mô hình: ${industry.titleVi}`,
            en: `Model parameters: ${tx(MMM_INDUSTRY_TITLE[industry.id])}`,
            zh: `模型参数：${tx(MMM_INDUSTRY_TITLE[industry.id])}`,
          })}
        </h3>
        {intelUnlocked ? (
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left [&_td]:whitespace-nowrap [&_th]:whitespace-nowrap min-w-[620px]">
              <thead>
                <tr className="border-b border-slate-200 text-ink-500">
                  <th className="py-2 pr-2">{tx({ vi: 'Kênh', en: 'Channel', zh: '渠道' })}</th>
                  <th className="py-2 px-2 text-right">{tx({ vi: 'β (Tr/tháng)', en: 'β (M/mo)', zh: 'β (M/月)' })}</th>
                  <th className="py-2 px-2 text-right">{tx({ vi: 'K (Tr)', en: 'K (M)', zh: 'K (M)' })}</th>
                  <th className="py-2 px-2 text-right">S</th>
                  <th className="py-2 px-2 text-right">λ adstock</th>
                  <th className="py-2 px-2 text-right">{tx({ vi: 'Phí/hoa hồng', en: 'Fee / Comm.', zh: '费率/佣金' })}</th>
                  <th className="py-2 pl-2 text-right">{tx({ vi: 'Độ bất định', en: 'Uncertainty', zh: '不确定性' })}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {CHANNEL_IDS.map((id) => {
                  const p = industry.channels[id];
                  if (!p) return null;
                  return (
                    <tr key={id}>
                      <td className="py-2 pr-2 font-bold">{mmmChannelName(industry, id)}</td>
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
              {tx({
                vi: `Doanh thu nền ${Math.round(industry.baseRevenueM * scaleMult)} Tr/tháng, giá vốn ${industry.cogsPct}%, độ co giãn giá ${industry.elasticity}, tỷ lệ mua lại hàng tháng ${industry.repeatPct}%.`,
                en: `Baseline revenue ${Math.round(industry.baseRevenueM * scaleMult)}M VND/mo, COGS ${industry.cogsPct}%, price elasticity ${industry.elasticity}, monthly repeat rate ${industry.repeatPct}%.`,
                zh: `基线营收 ${Math.round(industry.baseRevenueM * scaleMult)}M VND/月，商品成本 ${industry.cogsPct}%，价格弹性 ${industry.elasticity}，月复购率 ${industry.repeatPct}%。`,
              })}
            </p>
          </div>
        ) : (
          <p className="text-xs text-ink-500 inline-flex items-center gap-1.5">
            <Lock className="w-3.5 h-3.5" />
            {tx({
              vi: 'Mở Nghiên cứu thị trường (miễn phí ở Sandbox, tính phí nếu dùng cho chiến dịch) để xem tham số thật của từng kênh và toàn bộ lịch biến cố chiến dịch.',
              en: 'Unlock Market Research (free in Sandbox, billed during Campaign) to reveal true channel parameters and the full event calendar.',
              zh: '解锁市场调研（沙盒免费，战役计费）即可查看各渠道真实参数与完整事件日历。',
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
          {tx({
            vi: 'Nguồn tham chiếu và giới hạn của mô hình',
            en: 'Reference benchmarks & model limitations',
            zh: '参考来源与模型局限',
          })}
        </h3>
        <ul className="space-y-1.5 text-xs">
          {BENCHMARK_SOURCES.map((s, idx) => (
            <li key={s.url}>
              <a href={s.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-brand-700 hover:underline inline-flex items-center gap-1">
                {s.label}
                <ExternalLink className="w-3 h-3" />
              </a>
              <span className="text-ink-600"> — {MMM_BENCHMARK_NOTES[idx] ? tx(MMM_BENCHMARK_NOTES[idx]) : s.noteVi}</span>
            </li>
          ))}
        </ul>
        <p className="text-[11px] text-ink-500 leading-relaxed">
          {tx({
            vi: 'Mọi tham số là giả định giảng dạy, hiệu chỉnh theo các mốc công khai ở trên (phí sàn, CPM/CPC Việt Nam 2026) và khung MMM của Google Meridian, Meta Robyn; không phải dữ liệu của doanh nghiệp thật. Mô hình bỏ qua phản ứng của đối thủ, chất lượng creative, kênh offline và chưa ước lượng tham số từ dữ liệu. Hành trình khách hàng dùng cho attribution theo luật là mô phỏng.',
            en: 'All parameters are teaching assumptions calibrated to the public benchmarks above (2026 platform fees, CPM/CPC) and the Google Meridian / Meta Robyn MMM frameworks, not real company data. Rival responses, creative quality, offline media, and statistical estimation from raw data are excluded. Journeys for rule-based attribution are simulated.',
            zh: '所有参数均为教学假设，参照上述公开基准（2026 平台费率、CPM/CPC）及 Google Meridian、Meta Robyn 框架校准，非真实企业数据。模型暂未纳入竞品反应、创意质量、线下媒体及真实数据估计；规则归因的用户路径亦为模拟。',
          })}
        </p>
      </section>
    </div>
  );
};
