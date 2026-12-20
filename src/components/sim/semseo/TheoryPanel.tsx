import React from 'react';
import { BookOpen, CheckCircle2, Circle, ExternalLink, GraduationCap, Lock, MessagesSquare } from 'lucide-react';
import { BENCHMARK_SOURCES, type SeoIndustry } from '../../../services/semSeo/presets';
import { LONG_TAIL_RIVAL } from '../../../services/semSeo/engine';
import { useTranslation } from '../../../i18n';
import { SEM_BENCHMARK_NOTES, SEM_INDUSTRY_TEXT, SEM_INTENT_TEXT, semRivalName } from '../simText';
import type { Mission } from '../budget/TheoryPanel';
import { fmtNum, fmtPct, fmtVnd } from '../budget/format';

const CONCEPTS: { title: { vi: string; en: string; zh: string }; formula?: { vi: string; en: string; zh: string }; body: { vi: string; en: string; zh: string } }[] = [
  {
    title: { vi: '1. Phiên đấu giá và Ad Rank', en: '1. Auction & Ad Rank', zh: '1. 竞价机制与 Ad Rank' },
    formula: {
      vi: 'Ad Rank = Max CPC × Quality Score × tác động tiện ích × bối cảnh tìm kiếm',
      en: 'Ad Rank = Max CPC × Quality Score × Asset impact × Auction context',
      zh: 'Ad Rank = 最高 CPC × 质量得分 × 附加信息影响 × 搜索语境',
    },
    body: {
      vi: 'Mỗi lượt tìm là một phiên đấu giá riêng. Quảng cáo phải vượt ngưỡng Ad Rank tối thiểu mới được hiển thị; thứ tự xếp theo Ad Rank chứ không theo giá thầu. Bối cảnh (thiết bị, vị trí, thời điểm) làm Ad Rank dao động nên vị trí là một xác suất.',
      en: 'Every search triggers an auction. Ads must clear a minimum Ad Rank threshold to serve; ranking uses Ad Rank rather than raw bid. Context signals add variance, making position probabilistic.',
      zh: '每次搜索都是一场独立竞价。广告须达到最低 Ad Rank 门槛才可展示，排序依据 Ad Rank 而非单纯出价。上下文信号带来波动，因此排名呈概率分布。',
    },
  },
  {
    title: { vi: '2. Giá thực trả (đấu giá giá thứ hai tổng quát)', en: '2. Actual CPC (Generalized Second-Price)', zh: '2. 实际扣费（广义二价拍卖）' },
    formula: {
      vi: 'CPC thực ≈ Ad Rank người ngay dưới ÷ QS của bạn + 100 đ  (≤ Max CPC)',
      en: 'Actual CPC ≈ Rival Ad Rank below ÷ Your QS + 100 VND  (≤ Max CPC)',
      zh: '实际 CPC ≈ 下方竞品 Ad Rank ÷ 你的 QS + 100 VND（≤ 最高 CPC）',
    },
    body: {
      vi: 'Bạn chỉ trả đủ để giữ vị trí. QS cao giúp trả ít hơn cho cùng vị trí, nên nâng chất lượng quảng cáo thường rẻ hơn tăng giá thầu. Khi không có ai ngay dưới, ngưỡng Ad Rank quyết định giá.',
      en: 'You pay just enough to hold your rank. Higher QS lowers CPC for the same position, making quality gains cheaper than higher bids. Without a rival below, the threshold sets price.',
      zh: '你只需支付刚好守住排名的费用。高 QS 能在同位置享受更低 CPC，提升质量往往比盲目加价更划算。下方无竞品时则由门槛决定价格。',
    },
  },
  {
    title: { vi: '3. Quality Score 1–10', en: '3. Quality Score (1–10)', zh: '3. 质量得分 (Quality Score 1–10)' },
    formula: {
      vi: 'QS ≈ f(CTR dự kiến, mức liên quan, trải nghiệm trang đích)',
      en: 'QS ≈ f(Expected CTR, Ad relevance, Landing page experience)',
      zh: 'QS ≈ f(预期 CTR, 广告相关性, 着陆页体验)',
    },
    body: {
      vi: 'Ba thành phần được chấm Dưới trung bình, Trung bình, Trên trung bình. Phân tích thực tế cho thấy CTR dự kiến và trang đích nặng hơn mức liên quan. Trong mô phỏng: 39%, 22%, 39%.',
      en: 'Each factor is rated Below average, Average, or Above average. Expected CTR and landing page carry more weight than ad relevance (modeled here as 39%, 22%, 39%).',
      zh: '三项维度分为低于平均、平均、高于平均。预期点击率与着陆页体验权重高于广告相关性（本模拟权重：39%、22%、39%）。',
    },
  },
  {
    title: { vi: '4. Giá thầu tối ưu theo lợi nhuận biên', en: '4. Marginal-Profit Optimal Bidding', zh: '4. 边际利润最优出价' },
    formula: {
      vi: 'Giá trị/click = CVR × giá trị đơn × biên gộp   •   Tối ưu khi CPC biên = giá trị tăng thêm/click',
      en: 'Value/click = CVR × Order Value × Margin   •   Optimal when mCPC = Incremental value/click',
      zh: '单点击价值 = CVR × 客单价 × 毛利率   •   最优条件：边际 CPC = 增量点击价值',
    },
    body: {
      vi: 'CPC trung bình che giấu chi phí của những click cuối cùng. Tăng giá thầu để lên vị trí cao hơn làm mọi click đều đắt hơn, nên CPC biên tăng nhanh hơn CPC trung bình. Dừng tăng khi một click thêm tốn nhiều hơn giá trị nó mang lại.',
      en: 'Average CPC hides the cost of marginal clicks. Bidding higher raises prices across all clicks, so mCPC rises faster than average CPC. Stop bidding up once the next click costs more than it returns.',
      zh: '平均 CPC 掩盖了边际点击的真实成本。提价会抬升整体均价，边际 CPC 涨得比均价更快。当新增一次点击的成本超过其回报时应停止加价。',
    },
  },
  {
    title: { vi: '5. Kiểu đối sánh và AI Max', en: '5. Match Types & AI Max', zh: '5. 匹配方式与 AI Max' },
    formula: {
      vi: 'Chính xác ×1 phạm vi • Cụm từ ×1,35 • Mở rộng ×1,9 (CVR ×0,7)',
      en: 'Exact ×1 reach • Phrase ×1.35 • Broad ×1.9 (CVR ×0.7)',
      zh: '完全匹配 ×1 覆盖 • 词组 ×1.35 • 广泛 ×1.9 (CVR ×0.7)',
    },
    body: {
      vi: 'Đối sánh rộng và AI Max for Search mở rộng sang các truy vấn gần nghĩa: thêm khối lượng nhưng chất lượng truy vấn và mức liên quan giảm. Cần danh sách từ khóa phủ định và trang đích tốt để bù lại.',
      en: 'Broad match and AI Max expand into semantically related queries: more volume, lower relevance and CVR. Pair them with negative keywords and strong landing pages.',
      zh: '广泛匹配与 AI Max 会扩量至语义相近词：带来更多流量但相关性与转化率下降，需配合否定词与优质着陆页。',
    },
  },
  {
    title: { vi: '6. Smart Bidding: Target ROAS', en: '6. Smart Bidding: Target ROAS', zh: '6. 智能出价：Target ROAS' },
    formula: {
      vi: 'Giá thầu tự động = CVR dự đoán × giá trị đơn ÷ ROAS mục tiêu',
      en: 'Auto bid = Predicted CVR × Order Value ÷ Target ROAS',
      zh: '自动出价 = 预测转化率 × 客单价 ÷ 目标 ROAS',
    },
    body: {
      vi: 'Thuật toán dùng tín hiệu thời điểm đấu giá nên chuyển đổi tốt hơn một chút. Nhưng nó tối ưu ROAS báo cáo, không phải lợi nhuận tăng thêm: mục tiêu quá cao làm mất khối lượng, và thuật toán rất thích từ khóa thương hiệu vốn ít tăng thêm.',
      en: 'Auction-time signals lift conversion slightly, but the algorithm optimizes reported ROAS rather than incremental profit: overly high targets choke volume, and it favors low-incrementality brand terms.',
      zh: '实时信号可小幅提升转化率，但算法优化的是表观 ROAS 而非真实增量利润：目标过高会损失流量，且算法偏爱低增量的品牌词。',
    },
  },
  {
    title: { vi: '7. Tăng thêm (incrementality) và ăn thịt traffic tự nhiên', en: '7. Incrementality & Organic Cannibalization', zh: '7. 增量效应与自然流量蚕食' },
    formula: {
      vi: 'Click tăng thêm = click QC × i(vị trí tự nhiên);  i ≈ 50% (#1), 82% (#2–4), 96% (thấp hơn)',
      en: 'Incremental clicks = Paid clicks × i(organic rank);  i ≈ 50% (#1), 82% (#2–4), 96% (lower)',
      zh: '增量点击 = 广告点击 × i(自然排名)；i ≈ 50% (#1), 82% (#2–4), 96% (更低)',
    },
    body: {
      vi: 'Nghiên cứu của Google (2012) cho thấy khi bạn đã đứng #1 tự nhiên, khoảng một nửa click quảng cáo vẫn là tăng thêm. Với từ khóa thương hiệu không có đối thủ chen vào, tỷ lệ này thấp hơn nhiều; khi đối thủ đấu thầu tên bạn, quảng cáo thương hiệu trở thành phòng thủ cần thiết.',
      en: 'Google Research (2012) found that even at organic #1, roughly half of ad clicks remain incremental. Uncontested brand terms yield far less incrementality, but rival brand bidding makes defense essential.',
      zh: 'Google 研究（2012）指出即便自然排第 1，仍有约一半广告点击属增量；无竞品干扰的品牌词增量更低，但一旦竞品抢投则必须防守。',
    },
  },
  {
    title: { vi: '8. SEO là tài sản tích lũy', en: '8. SEO as a Compounding Asset', zh: '8. SEO 作为复利数字资产' },
    formula: {
      vi: 'Uy tínₜ₊₁ = 0,965 · Uy tínₜ + k·√(đầu tư) · (1 − Uy tínₜ/100)',
      en: 'Authₜ₊₁ = 0.965 · Authₜ + k·√(spend) · (1 − Authₜ/100)',
      zh: '权重ₜ₊₁ = 0.965 · 权重ₜ + k·√(投入) · (1 − 权重ₜ/100)',
    },
    body: {
      vi: 'Topic cluster (trang trụ cột + bài vệ tinh liên kết nội bộ) xây uy tín cho cả cụm chủ đề. Hiệu quả đến chậm, có lợi suất giảm dần và vẫn còn sau khi ngừng chi, nên SEO thường lỗ những tháng đầu rồi lãi về sau: đường cong chữ J.',
      en: 'Topic clusters build authority across subjects. Returns ramp slowly with diminishing marginal gains and persist after pausing spend — producing the classic J-curve payback.',
      zh: '主题集群（支柱页 + 内链卫星文）持续积累权重。见效慢但停投后仍保留价值，形成先亏后盈的典型 J 形曲线。',
    },
  },
  {
    title: { vi: '9. AI Overviews và GEO', en: '9. AI Overviews & GEO', zh: '9. AI Overview 与 GEO' },
    formula: {
      vi: 'CTR tự nhiên trên trang có AI Overview ≈ −58% (Ahrefs, 2025)',
      en: 'Organic CTR on AI Overview SERPs ≈ −58% (Ahrefs, 2025)',
      zh: '含 AI Overview 页面自然 CTR 约 −58%（Ahrefs 2025）',
    },
    body: {
      vi: 'Generative Engine Optimization: cấu trúc trả lời trước (answer-first), dữ liệu có cấu trúc, tác giả chuyên môn, số liệu gốc để được AI trích dẫn. Truy vấn thông tin bị ảnh hưởng nặng nhất; truy vấn mua hàng và thương hiệu ít bị ảnh hưởng.',
      en: 'Generative Engine Optimization uses answer-first formatting, schema, expert authorship, and original data to earn AI citations. Informational terms take the biggest hit; commercial and brand terms hold better.',
      zh: '生成式引擎优化 (GEO) 通过结论前置、结构化数据、专业作者与原创数据争取 AI 引用。信息词受冲击最大，交易词与品牌词影响较小。',
    },
  },
  {
    title: { vi: '10. Phối hợp SEM và SEO', en: '10. Coordinating SEM & SEO', zh: '10. SEM 与 SEO 协同' },
    body: {
      vi: 'Dùng quảng cáo cho từ khóa mua hàng có giá trị cao và cho những chủ đề SEO chưa lên top; dùng SEO cho truy vấn thông tin và để giảm dần phụ thuộc vào quảng cáo. Khi SEO đã đứng top, giảm giá thầu ở những từ khóa ít tăng thêm.',
      en: 'Use Paid Search for high-intent buying terms and topics where SEO has not yet ranked; use SEO for informational scale and lower ad dependency. Trim bids on low-incrementality terms once SEO reaches top rank.',
      zh: '用付费搜索承接高价值交易词及 SEO 尚未排上的主题；用 SEO 覆盖信息词并降低广告依赖。自然排名登顶后可下调低增量词出价。',
    },
  },
];

const QUESTIONS: { vi: string; en: string; zh: string }[] = [
  { vi: 'Vì sao giữ vị trí 1 trên mọi từ khóa thường làm giảm lợi nhuận? Giải thích bằng CPC biên.', en: 'Why does chasing rank #1 on every keyword usually hurt profit? Explain using marginal CPC.', zh: '为什么在所有关键词上死守第 1 位通常会降低利润？请用边际 CPC 解释。' },
  { vi: 'Báo cáo Google Ads cho thấy từ khóa thương hiệu có ROAS rất cao. Bạn sẽ thuyết phục giám đốc giảm ngân sách cho nó thế nào, và khi nào thì không nên giảm?', en: 'Google Ads shows sky-high brand ROAS. How would you argue to trim brand budget — and when should you defend it instead?', zh: 'Google Ads 报表显示品牌词 ROAS 极高。你如何说服老板缩减预算？什么情况下反而必须防守？' },
  { vi: 'Tăng QS từ 5 lên 8 thay đổi CPC thực và vị trí ra sao? So sánh chi phí nâng chất lượng trang đích với việc tăng giá thầu.', en: 'How does lifting QS from 5 to 8 impact actual CPC and rank? Compare landing-page cost vs. raising bids.', zh: '质量得分从 5 提到 8 会如何影响实际 CPC 与排名？对比优化着陆页与直接加价的成本。' },
  { vi: 'Thiết kế một thí nghiệm tắt quảng cáo theo vùng (geo holdout) để đo tỷ lệ tăng thêm của từ khóa thương hiệu.', en: 'Design a geo-holdout test to measure true incrementality of brand search ads.', zh: '设计一个按区域关停广告的留出实验，验证品牌词广告的真实增量。' },
  { vi: 'Với ngành của bạn, cụm chủ đề nào nên đầu tư SEO trước? Dựa vào độ khó, lượng tìm và mức độ bị AI Overviews trả lời.', en: 'Which topic cluster should your industry invest in first, based on difficulty, volume, and AI Overview coverage?', zh: '结合难度、搜索量与 AI Overview 覆盖率，你所在行业应优先投入哪个主题集群？' },
  { vi: 'Target ROAS 600% và 300% khác nhau thế nào về khối lượng và lợi nhuận? Mục tiêu nào hợp với doanh nghiệp đang cần tăng trưởng?', en: 'How do 600% vs. 300% Target ROAS differ in volume and profit? Which fits a growth-stage brand?', zh: 'Target ROAS 设 600% 与 300% 在流量与利润上有何差异？成长期企业适合哪种？' },
  { vi: 'Mô hình này bỏ qua những gì so với thực tế? (gợi ý: điểm chất lượng thay đổi theo thời gian, truy vấn tìm kiếm thật, Performance Max, kết quả địa phương, mạng tìm kiếm đối tác)', en: 'What real-world factors does this simulation simplify? (hints: dynamic QS, real query logs, PMax, Local Pack, search partners)', zh: '该模型忽略了哪些现实因素？（提示：历史动态 QS、真实搜索词、PMax、本地地图包、搜索伙伴网络）' },
];

export const SemTheoryPanel: React.FC<{ missions: Mission[]; ind: SeoIndustry; intelUnlocked: boolean }> = ({ missions, ind, intelUnlocked }) => {
  const { tx } = useTranslation();
  return (
    <div className="space-y-6">
      <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-3">
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900 flex items-center gap-2">
          <GraduationCap className="w-4 h-4 text-brand-600" />
          {tx({ vi: 'Nhiệm vụ thực hành (tự kiểm tra theo phương án đang đặt)', en: 'Practice missions (auto-checked)', zh: '实训任务（自动检测）' })}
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
          {tx({ vi: `Tham số thị trường: ${ind.titleVi}`, en: `Market parameters: ${SEM_INDUSTRY_TEXT[ind.id] ? tx(SEM_INDUSTRY_TEXT[ind.id].title) : ind.titleVi}`, zh: `市场参数：${SEM_INDUSTRY_TEXT[ind.id] ? tx(SEM_INDUSTRY_TEXT[ind.id].title) : ind.titleVi}` })}
        </h3>
        {intelUnlocked ? (
          <div className="space-y-3">
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left [&_td]:whitespace-nowrap [&_th]:whitespace-nowrap min-w-[680px]">
                <thead>
                  <tr className="border-b border-slate-200 text-ink-500">
                    <th className="py-2 pr-2">{tx({ vi: 'Từ khóa', en: 'Keyword', zh: '关键词' })}</th>
                    <th className="py-2 px-2">{tx({ vi: 'Ý định', en: 'Intent', zh: '意图' })}</th>
                    <th className="py-2 px-2 text-right">{tx({ vi: 'Lượt tìm', en: 'Volume', zh: '搜索量' })}</th>
                    <th className="py-2 px-2 text-right">{tx({ vi: 'CPC phổ biến', en: 'Typical CPC', zh: '参考 CPC' })}</th>
                    <th className="py-2 px-2 text-right">CVR</th>
                    <th className="py-2 px-2 text-right">{tx({ vi: 'Độ khó SEO', en: 'SEO diff.', zh: 'SEO 难度' })}</th>
                    <th className="py-2 pl-2 text-right">AI Overview</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {ind.keywords.map((k) => (
                    <tr key={k.id}>
                      <td className="py-2 pr-2 font-semibold">{k.keyword}</td>
                      <td className="py-2 px-2">{tx(SEM_INTENT_TEXT[k.intent])}</td>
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
              {tx({
                vi: `Giá trị mỗi ${ind.convLabel}: ${fmtVnd(ind.valuePerConvVnd)}, biên gộp ${ind.marginPct}%. Đối thủ: `,
                en: `Value per ${SEM_INDUSTRY_TEXT[ind.id] ? tx(SEM_INDUSTRY_TEXT[ind.id].conv) : ind.convLabel}: ${fmtVnd(ind.valuePerConvVnd)}, gross margin ${ind.marginPct}%. Rivals: `,
                zh: `每${SEM_INDUSTRY_TEXT[ind.id] ? tx(SEM_INDUSTRY_TEXT[ind.id].conv) : ind.convLabel}价值：${fmtVnd(ind.valuePerConvVnd)}，毛利率 ${ind.marginPct}%。竞品：`,
              })}
              {[...ind.rivals, LONG_TAIL_RIVAL].map((r) => `${semRivalName(r.name)} (×${r.bidMult} CPC, QS ≈ ${r.qs})`).join('; ')}.
            </p>
          </div>
        ) : (
          <p className="text-xs text-ink-500 inline-flex items-center gap-1.5">
            <Lock className="w-3.5 h-3.5" />
            {tx({
              vi: 'Mở Nghiên cứu thị trường (miễn phí ở Sandbox, tính phí nếu dùng cho chiến dịch) để xem lượt tìm, CVR, độ khó, giá thầu và QS của đối thủ, cùng toàn bộ lịch biến cố chiến dịch.',
              en: 'Unlock Market Research (free in Sandbox, billed during Campaign) to view volumes, CVR, difficulty, rival bids & QS, and the full event calendar.',
              zh: '解锁市场调研（沙盒免费，战役计费）即可查看搜索量、CVR、难度、竞品出价与质量得分及完整事件日历。',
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
          {tx({ vi: 'Nguồn tham chiếu và giới hạn của mô hình', en: 'Reference benchmarks & model limitations', zh: '参考来源与模型局限' })}
        </h3>
        <ul className="space-y-1.5 text-xs">
          {BENCHMARK_SOURCES.map((s, idx) => (
            <li key={s.url}>
              <a href={s.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-brand-700 hover:underline inline-flex items-center gap-1">
                {s.label}
                <ExternalLink className="w-3 h-3" />
              </a>
              <span className="text-ink-600"> — {SEM_BENCHMARK_NOTES[idx] ? tx(SEM_BENCHMARK_NOTES[idx]) : s.noteVi}</span>
            </li>
          ))}
        </ul>
        <p className="text-[11px] text-ink-500 leading-relaxed">
          {tx({
            vi: 'Lượt tìm, CPC, tỷ lệ chuyển đổi và độ khó là giả định giảng dạy cho thị trường Việt Nam, không phải dữ liệu của doanh nghiệp thật. Google không công bố công thức Quality Score và Ad Rank; mô hình dùng dạng đơn giản hóa theo tài liệu chính thức. Tỷ lệ tăng thêm lấy từ nghiên cứu năm 2012 và có thể khác với thị trường hiện nay. Mô hình chưa có Performance Max, kết quả địa phương (Local Pack) và thay đổi QS theo lịch sử tài khoản.',
            en: 'Search volume, CPC, CVR, and difficulty are teaching assumptions rather than real advertiser data. Google does not publish exact Quality Score or Ad Rank formulas; this lab uses a simplified version based on official docs. Incrementality figures reference 2012 research and may vary today. PMax, Local Pack, and historical QS drift are omitted.',
            zh: '搜索量、CPC、转化率与难度均为教学假设，非真实广告主数据。Google 未公开质量得分与 Ad Rank 精确公式，本模拟采用基于官方文档的简化模型。增量比例参考 2012 年研究，当前市场可能有所差异。暂未纳入 PMax、本地包及历史 QS 波动。',
          })}
        </p>
      </section>
    </div>
  );
};
