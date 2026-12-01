import React, { useMemo, useState } from 'react';
import { BarChart3, Calendar, Sliders, TrendingUp } from 'lucide-react';
import {
  computeHillResponse,
  computeMultiTouchAttribution,
  computeUnitEconomicsCohort,
  INDUSTRY_PRESETS,
  MARKETING_CHANNELS,
  MARKETING_CRISIS_SCENARIOS,
  optimizeBudgetMarginalRoas,
  simulateMmmPortfolio,
  type IndustryPresetId,
  type MarketingChannelId,
  type MarketingCrisisId,
} from '../../../services/marketingModelsService';
import {
  gradeMmmCampaign,
  simulateMmmMonthStep,
  type MultiRoundMmmMonth,
} from '../../../services/simLabsEngine';
import {
  buyMarketResearchIntel,
  buyQuantHint,
  completeSimCampaign,
  enterSimCampaign,
  exportCapstoneAppendix,
  type SimGrade,
  type SimLabMeta,
} from '../../../services/simEconomyService';
import { SimBreadcrumbBar, SimVneActionBar, SvgSimpleLineChart } from '../SimShared';

const CAMPAIGN_CRISIS_SCHEDULE: MarketingCrisisId[] = [
  'baseline',
  'ai_creative_boom',
  'mega_sale',
  'ios_cookieless',
  'marketplace_fee_hike',
  'consumer_tightening',
];

export const BudgetMmmLab: React.FC<{ lab: SimLabMeta }> = ({ lab }) => {
  const [industryId, setIndustryId] = useState<IndustryPresetId>('d2c_beauty');
  const [crisisId, setCrisisId] = useState<MarketingCrisisId>('baseline');
  const [totalBudgetM, setTotalBudgetM] = useState<number>(120);
  const [voucherPct, setVoucherPct] = useState<number>(8);
  const [weights, setWeights] = useState<Record<MarketingChannelId, number>>(
    () => INDUSTRY_PRESETS[0].recommendedWeights,
  );
  const [selectedCurveChannel, setSelectedCurveChannel] = useState<MarketingChannelId>('paid_social');

  // Campaign 6-Month Mode state
  const [campaignActive, setCampaignActive] = useState(false);
  const [campaignFinished, setCampaignFinished] = useState(false);
  const [currentMonth, setCurrentMonth] = useState(1);
  const [monthHistory, setMonthHistory] = useState<MultiRoundMmmMonth[]>([]);
  const [carryover, setCarryover] = useState<Record<MarketingChannelId, number>>({
    sem: 0,
    paid_social: 0,
    seo: 0,
    kol: 0,
    marketplace: 0,
    crm: 0,
  });
  const [intelUnlocked, setIntelUnlocked] = useState(false);
  const [notice, setNotice] = useState<{ ok: boolean; msg: string } | null>(null);
  const [gradeResult, setGradeResult] = useState<{
    grade: SimGrade;
    score: number;
    rewardVne: number;
  } | null>(null);

  const industry = useMemo(
    () => INDUSTRY_PRESETS.find((i) => i.id === industryId) || INDUSTRY_PRESETS[0],
    [industryId],
  );
  const activeCrisisId = campaignActive
    ? CAMPAIGN_CRISIS_SCHEDULE[Math.min(5, currentMonth - 1)]
    : crisisId;
  const crisis = useMemo(
    () =>
      MARKETING_CRISIS_SCENARIOS.find((c) => c.id === activeCrisisId) ||
      MARKETING_CRISIS_SCENARIOS[0],
    [activeCrisisId],
  );

  const sim = useMemo(
    () =>
      simulateMmmPortfolio({
        totalBudgetM,
        weights,
        industry,
        crisis,
        cogsPct: industry.cogsPct,
        voucherPct,
      }),
    [totalBudgetM, weights, industry, crisis, voucherPct],
  );

  const unitEcon = useMemo(
    () =>
      computeUnitEconomicsCohort({
        aovVnd: industry.aovVnd,
        cogsPct: industry.cogsPct,
        voucherPct,
        monthlyRetentionPct: industry.defaultRetentionPct,
        cacVnd: sim.blendedCacVnd || 150000,
        blendedRoas: sim.blendedRoas,
        blendedPoas: sim.blendedPoas,
      }),
    [industry, voucherPct, sim],
  );

  const attribution = useMemo(() => computeMultiTouchAttribution(sim), [sim]);

  // SVG Hill curve for selected channel
  const hillCurvePoints = useMemo(() => {
    const ch =
      MARKETING_CHANNELS.find((c) => c.id === selectedCurveChannel) || MARKETING_CHANNELS[0];
    const pts = [];
    for (let spend = 0; spend <= 100; spend += 10) {
      const rev = computeHillResponse(spend, ch.alphaMultiplier, ch.halfSaturationM, ch.hillSlope);
      pts.push({ label: `${spend}Tr`, value: Number(rev.toFixed(1)) });
    }
    return pts;
  }, [selectedCurveChannel]);

  const cashflowCurvePoints = useMemo(
    () =>
      unitEcon.cashflowSeries.map((c) => ({
        label: `T${c.month}`,
        value: Number((c.cumulativeNetVnd / 1000).toFixed(0)),
      })),
    [unitEcon],
  );

  const handleStartCampaign = () => {
    const res = enterSimCampaign(lab.slug);
    if (!res.ok) {
      setNotice({ ok: false, msg: res.message });
      return;
    }
    setCampaignActive(true);
    setCampaignFinished(false);
    setCurrentMonth(1);
    setMonthHistory([]);
    setCarryover({ sem: 0, paid_social: 0, seo: 0, kol: 0, marketplace: 0, crm: 0 });
    setGradeResult(null);
    setNotice({
      ok: true,
      msg: 'Đã khởi chạy Chiến dịch CMO 6 Tháng (-20 VNE)! Hãy phân bổ ngân sách và bấm "Chốt Tháng" qua 6 kỳ.',
    });
  };

  const handleCommitMonth = () => {
    const step = simulateMmmMonthStep({
      month: currentMonth,
      totalBudgetM,
      weights,
      industry,
      crisisId: activeCrisisId,
      voucherPct,
      prevCarryover: carryover,
    });
    const nextHistory = [...monthHistory, step.result];
    setMonthHistory(nextHistory);
    setCarryover(step.nextCarryover);

    if (currentMonth >= 6) {
      const totalProfit = nextHistory.reduce((s, m) => s + m.grossProfitM, 0);
      const totalBud = nextHistory.reduce((s, m) => s + m.budgetM, 0);
      const { grade, score } = gradeMmmCampaign(totalProfit, totalBud);
      const reward = completeSimCampaign({ labSlug: lab.slug, grade, score });
      setCampaignActive(false);
      setCampaignFinished(true);
      setGradeResult({ grade, score, rewardVne: reward.rewardVne });
      setNotice({ ok: true, msg: reward.message });
    } else {
      setCurrentMonth((m) => m + 1);
      setNotice({
        ok: true,
        msg: `Đã chốt Tháng ${currentMonth}: Lợi nhuận ròng ${step.result.grossProfitM} Tr • SEO Carryover tích lũy +${step.result.seoCarryoverM} Tr.`,
      });
    }
  };

  const handleBuyIntel = () => {
    const res = buyMarketResearchIntel(lab.slug);
    if (!res.ok) {
      setNotice({ ok: false, msg: res.message });
      return;
    }
    setIntelUnlocked(true);
    setNotice({
      ok: true,
      msg: 'Đã mở khóa Báo cáo Thị trường: Bạn có thể xem trước lịch biến cố 6 tháng & ngưỡng bão hòa K_i của từng kênh!',
    });
  };

  const handleQuantHint = () => {
    const res = buyQuantHint(lab.slug);
    if (!res.ok) {
      setNotice({ ok: false, msg: res.message });
      return;
    }
    const opt = optimizeBudgetMarginalRoas({
      totalBudgetM,
      industry,
      crisis,
      cogsPct: industry.cogsPct,
      voucherPct,
    });
    setWeights(opt.optimalWeights);
    setNotice({
      ok: true,
      msg: `Thuật toán Marginal ROAS đã cân bằng tỷ trọng tối ưu (-10 VNE): ROAS dự kiến tăng từ ${opt.baselineRoas}x lên ${opt.optimizedRoas}x.`,
    });
  };

  const handleExportCapstone = () => {
    const md = [
      `# PHỤ LỤC ĐỒ ÁN: MÔ PHỎNG NGÂN SÁCH ĐA KÊNH (MMM & ATTRIBUTION)`,
      `- Ngành hàng: ${industry.titleVi} | Ngân sách: ${totalBudgetM} Tr/tháng | Voucher: ${voucherPct}%`,
      `- Blended ROAS: ${sim.blendedRoas}x | POAS: ${sim.blendedPoas}x | LTV/CAC: ${unitEcon.ltvCacRatio}x`,
      `\n## Bảng Hiệu quả Kênh & Shapley Attribution`,
      `| Kênh | Chi (Tr) | Doanh thu (Tr) | ROAS | mROAS | Shapley % |`,
      `|---|---|---|---|---|---|`,
      ...sim.channels.map((c) => {
        const attr = attribution.find((a) => a.id === c.id);
        return `| ${c.id} | ${c.spendM} | ${c.revenueM} | ${c.roas}x | ${c.marginalRoas}x | ${attr?.shapleyPct ?? 0}% |`;
      }),
    ].join('\n');

    const res = exportCapstoneAppendix(lab.slug, `phu-luc-mmm-${industryId}.md`, md);
    setNotice({ ok: res.ok, msg: res.message });
  };

  return (
    <div className="space-y-6">
      <SimBreadcrumbBar lab={lab} mode={campaignActive ? 'campaign' : 'sandbox'} />

      <SimVneActionBar
        campaignActive={campaignActive}
        campaignFinished={campaignFinished}
        intelUnlocked={intelUnlocked}
        onStartCampaign={handleStartCampaign}
        onBuyIntel={handleBuyIntel}
        onBuyQuantHint={handleQuantHint}
        onExportCapstone={handleExportCapstone}
        notice={notice}
        gradeResult={gradeResult}
      />

      {campaignActive && (
        <div className="bg-brand-50 border border-brand-200 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-0.5">
            <div className="text-xs font-extrabold text-brand-800 flex items-center gap-1.5">
              <Calendar className="w-4 h-4" />
              <span>Tháng {currentMonth} / 6 — Sự kiện hiện tại: {crisis.titleVi}</span>
            </div>
            <p className="text-xs text-brand-700">{crisis.descVi}</p>
          </div>
          <button
            type="button"
            onClick={handleCommitMonth}
            className="px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-extrabold shadow-xs"
          >
            {currentMonth < 6 ? `Chốt Tháng ${currentMonth} → Sang Tháng ${currentMonth + 1}` : 'Chốt Tháng 6 & Tổng kết Hạng'}
          </button>
        </div>
      )}

      {intelUnlocked && (
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 text-xs text-amber-900 space-y-1">
          <div className="font-extrabold">Báo cáo Nghiên cứu Thị trường (Market Intel):</div>
          <p>
            • Kênh SEO (λ=0.78) và CRM (λ=0.65) tích lũy Adstock sang các tháng sau rất mạnh. Ngược lại Paid Social bão hòa nhanh sau 45 Tr/tháng.
          </p>
          <p>
            • Dự báo lịch biến cố 6 kỳ: T1 Tiêu chuẩn → T2 AI Creative Boom → T3 Mega Sale → T4 iOS Cookieless → T5 Sàn tăng phí → T6 Thắt chặt chi tiêu.
          </p>
        </div>
      )}

      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-soft">
          <div className="text-[11px] font-semibold text-ink-500">Doanh thu dự kiến</div>
          <div className="text-xl font-black text-brand-600 mt-1">{sim.totalRevenueM} Tr</div>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-soft">
          <div className="text-[11px] font-semibold text-ink-500">Lợi nhuận ròng sau Ads</div>
          <div className={`text-xl font-black mt-1 ${sim.totalGrossProfitM >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
            {sim.totalGrossProfitM} Tr
          </div>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-soft">
          <div className="text-[11px] font-semibold text-ink-500">Blended ROAS / POAS</div>
          <div className="text-xl font-black text-ink-900 mt-1">
            {sim.blendedRoas}x / {sim.blendedPoas}x
          </div>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-soft">
          <div className="text-[11px] font-semibold text-ink-500">LTV / CAC Ratio</div>
          <div className="text-xl font-black text-amber-600 mt-1">{unitEcon.ltvCacRatio}x</div>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-soft">
          <div className="text-[11px] font-semibold text-ink-500">Hoàn vốn CAC</div>
          <div className="text-xl font-black text-ink-900 mt-1">
            {unitEcon.paybackMonths !== null ? `${unitEcon.paybackMonths} tháng` : '> 12 tháng'}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <section className="lg:col-span-5 bg-white rounded-2xl shadow-soft border border-slate-200 p-6 space-y-4">
          <h2 className="text-sm font-extrabold uppercase tracking-wider text-ink-900 flex items-center gap-2">
            <Sliders className="w-4 h-4 text-brand-600" />
            <span>Thiết lập Ngân sách & Kịch bản</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-ink-600 block mb-1">Ngành hàng</label>
              <select
                value={industryId}
                disabled={campaignActive}
                onChange={(e) => {
                  const nextId = e.target.value as IndustryPresetId;
                  setIndustryId(nextId);
                  const preset = INDUSTRY_PRESETS.find((p) => p.id === nextId);
                  if (preset) setWeights(preset.recommendedWeights);
                }}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs font-semibold"
              >
                {INDUSTRY_PRESETS.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.titleVi}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-xs font-semibold text-ink-600 block mb-1">Cú sốc thị trường</label>
              <select
                value={activeCrisisId}
                disabled={campaignActive}
                onChange={(e) => setCrisisId(e.target.value as MarketingCrisisId)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs font-semibold"
              >
                {MARKETING_CRISIS_SCENARIOS.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.titleVi}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-1">
            <div className="flex justify-between text-xs font-semibold">
              <span>Tổng ngân sách tháng:</span>
              <span className="text-brand-600 font-bold">{totalBudgetM} Triệu VNĐ</span>
            </div>
            <input
              type="range"
              min={20}
              max={500}
              step={10}
              value={totalBudgetM}
              onChange={(e) => setTotalBudgetM(Number(e.target.value))}
              className="w-full accent-brand-600"
            />
          </div>

          <div className="space-y-1">
            <div className="flex justify-between text-xs font-semibold">
              <span>Mức giảm giá / Voucher:</span>
              <span className="text-amber-600 font-bold">{voucherPct}%</span>
            </div>
            <input
              type="range"
              min={0}
              max={35}
              step={1}
              value={voucherPct}
              onChange={(e) => setVoucherPct(Number(e.target.value))}
              className="w-full accent-amber-500"
            />
          </div>

          <div className="pt-2 border-t border-slate-100 space-y-2.5">
            <div className="text-xs font-bold text-ink-700">Tỷ trọng phân bổ 6 kênh:</div>
            {MARKETING_CHANNELS.map((ch) => (
              <div key={ch.id} className="space-y-1">
                <div className="flex justify-between text-[11px] font-semibold">
                  <span>{ch.nameVi}</span>
                  <span>{weights[ch.id]}%</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={60}
                  value={weights[ch.id]}
                  onChange={(e) => setWeights({ ...weights, [ch.id]: Number(e.target.value) })}
                  className="w-full accent-brand-600"
                />
              </div>
            ))}
          </div>
        </section>

        <div className="lg:col-span-7 space-y-6">
          {/* Charts */}
          <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-sm font-extrabold uppercase tracking-wider text-ink-900 flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-brand-600" />
                <span>Đồ thị Đường cong Bão hòa Hill & Hoàn vốn Cohort 12T</span>
              </h2>
              <select
                value={selectedCurveChannel}
                onChange={(e) => setSelectedCurveChannel(e.target.value as MarketingChannelId)}
                className="px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold bg-slate-50"
              >
                {MARKETING_CHANNELS.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.shortVi}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <SvgSimpleLineChart
                title="Đường cong Bão hòa Hill (Doanh thu theo Chi tiêu)"
                points={hillCurvePoints}
                primaryLabel="Doanh thu (Tr)"
                unit="Tr"
              />
              <SvgSimpleLineChart
                title="Dòng tiền Tích lũy Cohort 12 Tháng (k VNĐ)"
                points={cashflowCurvePoints}
                primaryLabel="Lãi/Lỗ tích lũy (k)"
                unit="k"
                zeroLine
              />
            </div>
          </section>

          {/* Channel + Attribution Table */}
          <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-6 space-y-4">
            <h2 className="text-sm font-extrabold uppercase tracking-wider text-ink-900 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-brand-600" />
              <span>Đối chiếu Hiệu quả & 5 Mô hình Attribution</span>
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead>
                  <tr className="border-b border-slate-200 text-ink-500">
                    <th className="py-2 pr-2">Kênh</th>
                    <th className="py-2 px-2">Chi</th>
                    <th className="py-2 px-2">ROAS</th>
                    <th className="py-2 px-2">mROAS</th>
                    <th className="py-2 px-2">Last-Click</th>
                    <th className="py-2 px-2">Shapley %</th>
                    <th className="py-2 pl-2">Trạng thái</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {sim.channels.map((ch) => {
                    const spec = MARKETING_CHANNELS.find((m) => m.id === ch.id);
                    const attr = attribution.find((a) => a.id === ch.id);
                    return (
                      <tr key={ch.id}>
                        <td className="py-2.5 pr-2 font-bold text-ink-900">{spec?.shortVi}</td>
                        <td className="py-2.5 px-2">{ch.spendM}Tr</td>
                        <td className="py-2.5 px-2">{ch.roas}x</td>
                        <td className="py-2.5 px-2 font-mono">{ch.marginalRoas}x</td>
                        <td className="py-2.5 px-2 text-ink-500">{attr?.lastClickPct ?? 0}%</td>
                        <td className="py-2.5 px-2 font-bold text-brand-600">{attr?.shapleyPct ?? 0}%</td>
                        <td className="py-2.5 pl-2">
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                              ch.status === 'saturated'
                                ? 'bg-rose-50 text-rose-700'
                                : ch.status === 'underfunded'
                                  ? 'bg-amber-50 text-amber-700'
                                  : 'bg-emerald-50 text-emerald-700'
                            }`}
                          >
                            {ch.status === 'saturated' ? 'Bão hòa' : ch.status === 'underfunded' ? 'Thiếu vốn' : 'Tối ưu'}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>

          {monthHistory.length > 0 && (
            <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-6 space-y-3">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900">
                Nhật ký Chiến dịch 6 Tháng
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left">
                  <thead>
                    <tr className="border-b border-slate-200 text-ink-500">
                      <th className="py-1.5">Tháng</th>
                      <th className="py-1.5">Biến cố</th>
                      <th className="py-1.5">Doanh thu</th>
                      <th className="py-1.5">Lợi nhuận</th>
                      <th className="py-1.5">POAS</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {monthHistory.map((m) => (
                      <tr key={m.month}>
                        <td className="py-2 font-bold">Tháng {m.month}</td>
                        <td className="py-2">{m.crisisTitleVi}</td>
                        <td className="py-2">{m.revenueM} Tr</td>
                        <td className={`py-2 font-bold ${m.grossProfitM >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                          {m.grossProfitM} Tr
                        </td>
                        <td className="py-2">{m.blendedPoas}x</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
};
