import { EVENT_MAP, INDUSTRIES, type SeoIndustry } from '../../../../services/semSeo/presets';
import {
  authorityAfter, evaluate, neutralMarket, seoTrajectory, startAuthority, type Authority, type Market, type PaidPlan, type SeoPlan,
} from '../../../../services/semSeo/engine';
import { TAIL_MONTHS, gradeCampaign, simulateCampaign, type QuarterDecision } from '../../../../services/semSeo/campaign';
import type { SimLabMeta } from '../../../../services/simEconomyService';
import type { SemCampaignReport } from '../../semseo/CampaignPanel';
import { fmtM, fmtPct, fmtVnd, fmtX } from '../../budget/format';
import { SEM_CLUSTER_TEXT, SEM_INDUSTRY_TEXT, SEM_MATCH_TEXT, semEventLesson, semEventTitle, semQuarterLabel, simL } from '../../simText';
import { tx } from '../../../../i18n/i18nService';
import { findCampaignScope, topDiffs } from '../analyze';
import { buildReport, kpi, numCell } from '../buildReport';
import type { CampaignInput, Finding, Knob, Lever, ProcessInfo } from '../types';

const content = (s: SeoPlan) => Object.values(s.contentM).reduce((a, b) => a + b, 0);
const bidding = (p: PaidPlan) => (p.strategy === 'troas' ? `tROAS ${p.troasPct}%` : simL('CPC thủ công', 'manual CPC', '手动 CPC'));

export function semLevers(ind: SeoIndustry): Lever<QuarterDecision>[] {
  const ids = ind.keywords.map((k) => k.id);
  const bid = (d: QuarterDecision, id: string) => (d.paid.keywords[id]?.on ? d.paid.keywords[id].bidVnd : 0);
  const kwText = (d: QuarterDecision) => (id: string) => {
    const spec = ind.keywords.find((k) => k.id === id)!;
    const p = d.paid.keywords[id];
    if (!p?.on) return `${spec.keyword}: ${simL('tắt', 'off', '关闭')}`;
    return `${spec.keyword}: ${d.paid.strategy === 'troas' ? `tROAS ${d.paid.troasPct}%` : fmtVnd(p.bidVnd)}, ${tx(SEM_MATCH_TEXT[p.match]).toLowerCase()}`;
  };
  return [
    {
      id: 'bids',
      label: simL('Từ khóa & giá thầu', 'Keywords & bids', '关键词与出价'),
      swap: (d, r) => ({ ...d, paid: { ...d.paid, keywords: r.paid.keywords, strategy: r.paid.strategy, troasPct: r.paid.troasPct } }),
      describe: (d) => `${ids.filter((id) => bid(d, id) > 0).length}/${ids.length} ${simL('từ khóa bật', 'keywords on', '个关键词开启')}, ${bidding(d.paid)}`,
      compare: (d, r) => topDiffs(ids, (id) => (bid(d, id) - bid(r, id)) / (ind.keywords.find((k) => k.id === id)?.cpcVnd ?? 1), kwText(d), kwText(r)),
      advice: simL(
        'đặt giá thầu tới khi CPC biên bằng giá trị tăng thêm của một click; tắt từ khóa mà trang của bạn đã đứng đầu kết quả tự nhiên.',
        'bid until marginal CPC equals the incremental value of a click; pause terms where you already rank at the top organically.',
        '出价至边际 CPC 等于每次点击的增量价值；自然排名已居首的关键词可暂停。',
      ),
      theory: simL('CPC biên, Ad Rank, Incrementality', 'Marginal CPC, Ad Rank, Incrementality', '边际 CPC、Ad Rank、增量性'),
    },
    {
      id: 'budget',
      label: simL('Trần ngân sách quảng cáo', 'Ad budget cap', '广告预算上限'),
      swap: (d, r) => ({ ...d, paid: { ...d.paid, budgetM: r.paid.budgetM } }),
      describe: (d) => `${fmtM(d.paid.budgetM)}/${simL('tháng', 'month', '月')}`,
      advice: simL('đừng để ngân sách chặn các từ khóa còn lãi; nếu thiếu tiền thì hạ giá thầu thay vì để hết ngân sách giữa ngày.', 'do not let the cap choke profitable terms; if cash is short, lower bids rather than run out mid-day.', '勿让预算限制仍盈利的关键词；资金不足时应降低出价而非提前耗尽。'),
      theory: 'Impression Share (lost to budget)',
    },
    {
      id: 'quality',
      label: simL('Chất lượng quảng cáo', 'Ad quality', '广告质量'),
      swap: (d, r) => ({ ...d, paid: { ...d.paid, adRelevance: r.paid.adRelevance, landing: r.paid.landing, assets: r.paid.assets } }),
      describe: (d) => `${simL('liên quan', 'relevance', '相关性')} ${d.paid.adRelevance}, ${simL('trang đích', 'landing', '落地页')} ${d.paid.landing}, ${simL('tiện ích', 'assets', '附加信息')} ${d.paid.assets ? simL('có', 'on', '开') : simL('không', 'off', '关')}`,
      advice: simL('đầu tư mức liên quan và trang đích tới khi phần CPC tiết kiệm được không còn bù chi phí tối ưu.', 'invest in relevance and landing page until the CPC saved no longer covers the optimisation cost.', '提升相关性与落地页，直至节省的 CPC 不再覆盖优化成本。'),
      theory: 'Quality Score',
    },
    {
      id: 'content',
      label: simL('Nội dung SEO & liên kết', 'SEO content & links', 'SEO 内容与外链'),
      swap: (d, r) => ({ ...d, seo: { ...d.seo, contentM: r.seo.contentM, linksM: r.seo.linksM } }),
      describe: (d) => `${simL('nội dung', 'content', '内容')} ${fmtM(content(d.seo))}, ${simL('liên kết', 'links', '外链')} ${fmtM(d.seo.linksM)}`,
      advice: simL('đầu tư đều ngay từ quý đầu: SEO sinh lời theo đường chữ J nên đầu tư muộn không kịp thu.', 'invest steadily from the first quarter: SEO pays back on a J-curve, so late spending never recovers.', '从第一季起持续投入：SEO 呈 J 型回报，投入过晚难以回收。'),
      theory: 'Topic Cluster',
    },
    {
      id: 'geo',
      label: 'GEO & E-E-A-T',
      swap: (d, r) => ({ ...d, seo: { ...d.seo, geo: r.seo.geo } }),
      describe: (d) => `${d.seo.geo}/10`,
      advice: simL('giữ mức GEO đủ để được AI Overviews trích dẫn và không bị mất uy tín khi Google cập nhật thuật toán.', 'keep GEO high enough to be cited in AI Overviews and to survive core updates.', '保持足够的 GEO 水平以获得 AI Overviews 引用并抵御核心更新。'),
      theory: 'GEO & AI Overviews',
    },
  ];
}

export function semCampaign(current: SeoIndustry, report: SemCampaignReport): CampaignInput<QuarterDecision> | null {
  const calendar = report.expected.quarters.map((q) => q.eventId);
  // Kết quả đã lưu không kèm quyết định của sinh viên theo quý, chỉ có trong từng tháng của quý.
  const mine = report.expected.quarters.map((q) => q.decision).filter((d): d is QuarterDecision => Boolean(d));
  if (mine.length !== calendar.length) return null;
  const run = (ind: SeoIndustry, decisions: QuarterDecision[], noiseSeed?: number) => simulateCampaign({ ind, calendar, decisions, noiseSeed }).totalM;
  const same = (ind: SeoIndustry) => ind.keywords.every((k) => k.id in mine[0].paid.keywords);
  const ind = findCampaignScope([current, ...INDUSTRIES].filter(same), (i) => run(i, mine), report.expected.totalM);
  if (!ind) return null;
  return {
    scope: tx(SEM_INDUSTRY_TEXT[ind.id].title),
    periodWord: simL('quý', 'quarter', '季度'),
    valueLabel: simL('tổng lợi nhuận', 'total profit', '总利润'),
    baseLabel: simL('Không quảng cáo, không SEO', 'No ads, no SEO', '无广告、无 SEO'),
    tailLabel: simL(`${TAIL_MONTHS} tháng sau (SEO tích lũy)`, `${TAIL_MONTHS} months after (accumulated SEO)`, `之后 ${TAIL_MONTHS} 个月（SEO 积累）`),
    periods: report.expected.quarters.map((q, i) => ({
      label: semQuarterLabel(i, q.label),
      event: semEventTitle(q.eventId, EVENT_MAP[q.eventId].titleVi),
      lesson: q.eventId === 'normal' ? '' : semEventLesson(q.eventId, EVENT_MAP[q.eventId].lessonVi),
      mineM: q.profitM,
      refM: report.oracle.result.quarters[i].profitM,
    })),
    mine,
    ref: report.oracle.decisions,
    levers: semLevers(ind),
    simulate: (ds) => run(ind, ds),
    simulateNoisy: (seed) => run(ind, mine, seed),
    realizedM: report.realized.totalM,
    expectedM: report.expected.totalM,
    baseM: report.zeroM,
    grade: report.grade,
    score: report.score,
    gradeFn: gradeCampaign,
  };
}

export interface SemArgs {
  ind: SeoIndustry;
  paid: PaidPlan;
  seo: SeoPlan;
  auth: Authority;
  market: Market;
  evalMonth: number;
  campaignActive: boolean;
  report: SemCampaignReport | null;
  process: ProcessInfo;
}

export function buildSemReport(lab: SimLabMeta, a: SemArgs) {
  const { ind, paid, seo, market } = a;
  const o = evaluate({ ind, paid, seo, auth: a.auth, market });
  const breakEven = seoTrajectory(ind, paid, seo, neutralMarket(market.event.id)).find((p) => p.cumNetM >= 0)?.month;
  const on = o.rows.filter((r) => r.plan.on && r.costVnd > 0);

  const findings: Finding[] = [];
  if (on.length)
    findings.push(
      o.avgQs >= 7
        ? { tone: 'good', title: simL('Quality Score tốt', 'Strong Quality Score', '质量得分良好'), evidence: `QS ${o.avgQs.toFixed(1)}/10`, theory: 'Quality Score' }
        : {
            tone: o.avgQs < 5 ? 'bad' : 'warn',
            title: simL('Quality Score còn thấp nên phải trả CPC cao', 'Low Quality Score means higher CPC', '质量得分偏低，CPC 偏高'),
            evidence: `QS ${o.avgQs.toFixed(1)}/10; ${simL('mất hiển thị do Ad Rank', 'impressions lost to rank', '因排名损失展示')} ${fmtPct(o.lostRankIS * 100)}`,
            action: simL('Tăng mức liên quan của quảng cáo và trang đích trước khi tăng giá thầu.', 'Improve ad relevance and the landing page before raising bids.', '先提升广告相关性与落地页，再考虑加价。'),
            theory: 'Ad Rank, Quality Score',
          },
    );
  if (o.lostBudgetIS > 0.1)
    findings.push({
      tone: 'warn',
      title: simL('Hết ngân sách trước khi hết nhu cầu', 'Budget runs out before demand does', '预算先于需求耗尽'),
      evidence: `${simL('Mất hiển thị do ngân sách', 'Impressions lost to budget', '因预算损失展示')} ${fmtPct(o.lostBudgetIS * 100)}`,
      action: simL('Tắt từ khóa có lãi tăng thêm âm để nhường ngân sách cho từ khóa lãi.', 'Pause terms with negative incremental profit to free budget for profitable ones.', '暂停增量利润为负的关键词，把预算让给盈利词。'),
      theory: 'Impression Share',
    });
  const losers = on.filter((r) => r.incProfit < -50_000).sort((x, y) => x.incProfit - y.incProfit);
  if (losers.length)
    findings.push({
      tone: 'bad',
      title: simL('Có từ khóa đang lỗ khi tính phần tăng thêm thật', 'Some keywords lose money on true incrementality', '部分关键词按真实增量计算亏损'),
      evidence: losers.slice(0, 3).map((r) => `${r.kw.keyword}: ${simL('ROAS báo cáo', 'reported ROAS', '报告 ROAS')} ${fmtX(r.reportedRoas)}, ${simL('lãi tăng thêm', 'incremental profit', '增量利润')} ${fmtM(r.incProfit / 1e6, 1)}`).join('; '),
      action: simL('Hạ giá thầu hoặc tắt; phần lớn người bấm đã có thể vào từ kết quả tự nhiên.', 'Lower bids or pause; many of these clicks would have come organically.', '降低出价或暂停；其中许多点击本可来自自然结果。'),
      theory: 'Incrementality',
    });
  findings.push({
    tone: breakEven && breakEven <= 18 ? 'good' : 'warn',
    title: breakEven ? simL(`SEO hòa vốn ở tháng ${breakEven}`, `SEO breaks even in month ${breakEven}`, `SEO 于第 ${breakEven} 个月回本`) : simL('SEO chưa hòa vốn trong 24 tháng', 'SEO does not break even within 24 months', 'SEO 在 24 个月内未回本'),
    evidence: `${simL('Tỷ trọng click tự nhiên', 'Organic click share', '自然点击占比')} ${fmtPct(o.organicShare * 100)}; ${simL('được AI Overviews trích dẫn', 'AI Overview citations', 'AI Overview 引用率')} ${fmtPct(o.aiCitationShare * 100)}`,
    action: breakEven && breakEven <= 18 ? undefined : simL('Dồn nội dung vào cụm chủ đề có từ khóa giá trị cao thay vì rải đều.', 'Concentrate content on the cluster with the most valuable keywords.', '将内容集中于高价值关键词所在的主题集群。'),
    theory: 'Topic Cluster',
  });

  const value = (p: PaidPlan, s: SeoPlan = seo) => evaluate({ ind, paid: p, seo: s, auth: s === seo ? a.auth : authorityAfter(ind, startAuthority(ind), s, a.evalMonth), market }).profitM;
  const bids = (k: number): PaidPlan => ({ ...paid, keywords: Object.fromEntries(Object.entries(paid.keywords).map(([id, v]) => [id, { ...v, bidVnd: v.bidVnd * k }])) });
  const around = (v: number, d: number, lo: number, hi: number) => [v - d, v + d].filter((q) => q >= lo && q <= hi);
  const knobs: Knob[] = [
    { label: simL('Ngân sách quảng cáo', 'Ad budget', '广告预算'), current: fmtM(paid.budgetM), options: [0.8, 1.2].map((k) => ({ label: fmtM(paid.budgetM * k), valueM: value({ ...paid, budgetM: paid.budgetM * k }) })) },
    paid.strategy === 'troas'
      ? { label: 'Target ROAS', current: `${paid.troasPct}%`, options: around(paid.troasPct, 50, 150, 1000).map((v) => ({ label: `${v}%`, valueM: value({ ...paid, troasPct: v }) })) }
      : { label: simL('Mọi giá thầu', 'All bids', '全部出价'), current: '100%', options: [0.85, 1.15].map((k) => ({ label: `${Math.round(k * 100)}%`, valueM: value(bids(k)) })) },
    { label: simL('Mức liên quan quảng cáo', 'Ad relevance', '广告相关性'), current: `${paid.adRelevance}/10`, options: around(paid.adRelevance, 1, 3, 10).map((v) => ({ label: `${v}/10`, valueM: value({ ...paid, adRelevance: v }) })) },
    { label: simL('Trang đích', 'Landing page', '落地页'), current: `${paid.landing}/10`, options: around(paid.landing, 1, 3, 10).map((v) => ({ label: `${v}/10`, valueM: value({ ...paid, landing: v }) })) },
    ...ind.clusters.map((c) => ({
      label: `SEO: ${SEM_CLUSTER_TEXT[c.id] ? tx(SEM_CLUSTER_TEXT[c.id].title) : c.titleVi}`,
      current: fmtM(seo.contentM[c.id] ?? 0),
      options: around(seo.contentM[c.id] ?? 0, 3, 0, 30).map((v) => ({ label: fmtM(v), valueM: value(paid, { ...seo, contentM: { ...seo.contentM, [c.id]: v } }) })),
    })),
    { label: simL('Liên kết (backlink)', 'Links', '外链'), current: fmtM(seo.linksM), options: around(seo.linksM, 2, 0, 20).map((v) => ({ label: fmtM(v), valueM: value(paid, { ...seo, linksM: v }) })) },
    { label: 'GEO', current: `${seo.geo}/10`, options: around(seo.geo, 2, 0, 10).map((v) => ({ label: `${v}/10`, valueM: value(paid, { ...seo, geo: v }) })) },
  ];

  return buildReport(lab, {
    fileBase: `bao-cao-sem-seo-${ind.id}`,
    process: a.process,
    campaign: a.report ? (semCampaign(ind, a.report) ?? 'unavailable') : null,
    plan: {
      context: [
        [simL('Ngành', 'Industry', '行业'), tx(SEM_INDUSTRY_TEXT[ind.id].title)],
        [simL('Bối cảnh', 'Event', '市场背景'), semEventTitle(market.event.id, market.event.titleVi)],
        [simL('Quảng cáo', 'Ads', '广告'), `${fmtM(paid.budgetM)}/${simL('tháng', 'month', '月')}, ${bidding(paid)}`],
        ['SEO', `${simL('nội dung', 'content', '内容')} ${fmtM(content(seo))}, ${simL('liên kết', 'links', '外链')} ${fmtM(seo.linksM)}, GEO ${seo.geo}/10${a.campaignActive ? '' : ` (${simL(`xem tại tháng ${a.evalMonth}`, `viewed at month ${a.evalMonth}`, `第 ${a.evalMonth} 个月`)})`}`],
      ],
      objectiveLabel: simL('lợi nhuận tháng', 'monthly profit', '月利润'),
      objectiveM: o.profitM,
      kpis: [
        kpi(simL('Lợi nhuận tháng', 'Monthly profit', '月利润'), fmtM(o.profitM, 1), o.profitM >= 0 ? 'good' : 'bad'),
        kpi(simL('ROAS báo cáo', 'Reported ROAS', '报告 ROAS'), fmtX(o.reportedRoas)),
        kpi(simL('ROAS tăng thêm', 'Incremental ROAS', '增量 ROAS'), fmtX(o.incrementalRoas)),
        kpi(simL('QS trung bình', 'Average QS', '平均 QS'), o.avgQs.toFixed(1)),
      ],
      tables: [
        {
          title: simL('Từng từ khóa', 'By keyword', '各关键词'),
          cols: [
            { label: simL('Từ khóa', 'Keyword', '关键词') },
            { label: simL('Đối sánh', 'Match', '匹配') },
            { label: simL('Giá thầu (đ)', 'Bid (VND)', '出价（盾）'), num: true },
            { label: 'QS', num: true },
            { label: simL('CPC TB (đ)', 'Avg CPC (VND)', '平均 CPC（盾）'), num: true },
            { label: simL('% tăng thêm', 'Incremental %', '增量 %'), num: true },
            { label: simL('Lãi tăng thêm', 'Incremental profit', '增量利润'), num: true },
            { label: simL('Hạng tự nhiên', 'Organic rank', '自然排名'), num: true },
          ],
          rows: o.rows.map((r) => [
            r.kw.keyword,
            r.plan.on ? tx(SEM_MATCH_TEXT[r.plan.match]) : simL('tắt', 'off', '关闭'),
            numCell(r.bidVnd, fmtVnd(r.bidVnd)),
            numCell(r.quality.qs, r.quality.qs.toFixed(1)),
            numCell(r.avgCpc, fmtVnd(r.avgCpc)),
            numCell(r.incrementality * 100, fmtPct(r.incrementality * 100)),
            numCell(r.incProfit / 1e6, fmtM(r.incProfit / 1e6, 1)),
            numCell(Math.round(r.orgPos), `#${Math.round(r.orgPos)}`),
          ]),
        },
      ],
      findings,
      knobs: a.campaignActive ? null : knobs,
    },
    method: simL(
      'Đấu giá giá thứ hai tổng quát, Quality Score 3 thành phần, SEO tích lũy theo độ uy tín; tỷ lệ tăng thêm của quảng cáo phụ thuộc hạng tự nhiên.',
      'Generalised second-price auction, 3-part Quality Score, SEO accumulating through authority; ad incrementality depends on organic rank.',
      '广义第二价格拍卖、三要素质量得分、SEO 权重积累；广告增量性取决于自然排名。',
    ),
  });
}
