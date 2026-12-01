import React, { useMemo, useState } from 'react';
import { BarChart3, FlaskConical, Sliders, Sparkles, TrendingUp } from 'lucide-react';
import { useSEO } from '../utils/useSEO';
import { useTranslation } from '../i18n';
import {
  computeAbTestStatistics,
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
} from '../services/marketingModelsService';

export const MarketingSimPage: React.FC = () => {
  const { isEn } = useTranslation();
  useSEO({
    title: isEn
      ? 'Marketing Mix Budget Simulator (MMM, POAS, A/B Test) | Marketing2Student'
      : 'Phòng Lab Mô phỏng Ngân sách Marketing (MMM, POAS, A/B Test) | Marketing2Student',
    description: isEn
      ? 'Simulate multi-channel Hill saturation curves, optimize Marginal ROAS, calculate LTV/CAC, and test Frequentist/Bayesian A/B significance.'
      : 'Thực hành phân bổ ngân sách đa kênh theo đường cong bão hòa Hill, tối ưu Marginal ROAS, tính LTV/CAC, kiểm định A/B Test và Shapley Attribution.',
    canonicalUrl: 'https://marketing2student.com/mo-phong-marketing',
  });

  const [industryId, setIndustryId] = useState<IndustryPresetId>('d2c_beauty');
  const [crisisId, setCrisisId] = useState<MarketingCrisisId>('baseline');
  const [totalBudgetM, setTotalBudgetM] = useState<number>(120);
  const [voucherPct, setVoucherPct] = useState<number>(8);
  const [weights, setWeights] = useState<Record<MarketingChannelId, number>>(
    () => INDUSTRY_PRESETS[0].recommendedWeights,
  );

  // A/B Test state
  const [visitorsA, setVisitorsA] = useState(5000);
  const [visitorsB, setVisitorsB] = useState(5000);
  const [baseCvrPct, setBaseCvrPct] = useState(2.4);
  const [liftRelPct, setLiftRelPct] = useState(18);

  const industry = useMemo(
    () => INDUSTRY_PRESETS.find((i) => i.id === industryId) || INDUSTRY_PRESETS[0],
    [industryId],
  );
  const crisis = useMemo(
    () => MARKETING_CRISIS_SCENARIOS.find((c) => c.id === crisisId) || MARKETING_CRISIS_SCENARIOS[0],
    [crisisId],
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

  const abResult = useMemo(
    () =>
      computeAbTestStatistics({
        visitorsA,
        visitorsB,
        baseCvrPct,
        liftRelativePct: liftRelPct,
      }),
    [visitorsA, visitorsB, baseCvrPct, liftRelPct],
  );

  const handleAutoOptimize = () => {
    const res = optimizeBudgetMarginalRoas({
      totalBudgetM,
      industry,
      crisis,
      cogsPct: industry.cogsPct,
      voucherPct,
    });
    setWeights(res.optimalWeights);
  };

  return (
    <div className="bg-surface-100 min-h-screen py-8 text-ink-900">
      <div className="w-full px-4 sm:px-6 lg:px-10 space-y-6">
        <div className="bg-white rounded-2xl shadow-soft border border-slate-200 p-6 space-y-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-50 text-brand-700 border border-brand-200 text-xs font-bold">
            <FlaskConical className="w-3.5 h-3.5" />
            <span>Marketing Quant Lab • MMM + Unit Economics + A/B Test</span>
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-ink-900">
            {isEn
              ? 'Marketing Budget & Attribution Simulator (MMM)'
              : 'Phòng Lab Mô phỏng Ngân sách & Đo lường Marketing'}
          </h1>
          <p className="text-xs sm:text-sm text-ink-600 max-w-3xl">
            {isEn
              ? 'Interactive quantitative lab for Digital Marketing capstones: simulate Hill saturation curves, optimize Marginal ROAS, check LTV/CAC unit economics, and run A/B significance tests.'
              : 'Công cụ thực hành dành cho sinh viên làm Đồ án Digital Marketing: mô phỏng đường cong bão hòa Hill, tối ưu Marginal ROAS, kiểm tra sức khỏe LTV/CAC và tính ý nghĩa thống kê A/B Testing.'}
          </p>
        </div>

        {/* KPI Summary */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-soft">
            <div className="text-[11px] font-semibold text-ink-500">
              {isEn ? 'Projected Revenue' : 'Doanh thu dự kiến'}
            </div>
            <div className="text-xl font-black text-brand-600 mt-1">
              {sim.totalRevenueM} {isEn ? 'M VND' : 'Tr'}
            </div>
          </div>
          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-soft">
            <div className="text-[11px] font-semibold text-ink-500">
              {isEn ? 'Net Profit after Ads' : 'Lợi nhuận ròng sau Ads'}
            </div>
            <div className={`text-xl font-black mt-1 ${sim.totalGrossProfitM >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
              {sim.totalGrossProfitM} {isEn ? 'M VND' : 'Tr'}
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
            <div className="text-[11px] font-semibold text-ink-500">
              {isEn ? 'CAC Payback' : 'Hoàn vốn (Payback)'}
            </div>
            <div className="text-xl font-black text-ink-900 mt-1">
              {unitEcon.paybackMonths !== null
                ? `${unitEcon.paybackMonths} ${isEn ? 'mo' : 'tháng'}`
                : isEn
                  ? '> 12 mo'
                  : '> 12 tháng'}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Controls */}
          <section className="lg:col-span-5 bg-white rounded-2xl shadow-soft border border-slate-200 p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-extrabold uppercase tracking-wider text-ink-900 flex items-center gap-2">
                <Sliders className="w-4 h-4 text-brand-600" />
                <span>{isEn ? 'Scenario & Budget Allocation' : 'Thiết lập Kịch bản & Ngân sách'}</span>
              </h2>
              <button
                type="button"
                onClick={handleAutoOptimize}
                className="px-3 py-1.5 rounded-lg bg-brand-600 hover:bg-brand-700 text-white text-[11px] font-bold inline-flex items-center gap-1"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>{isEn ? 'Optimize Marginal ROAS' : 'Tối ưu Marginal ROAS'}</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-semibold text-ink-600 block mb-1">Ngành hàng</label>
                <select
                  value={industryId}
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
                  value={crisisId}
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

          {/* Right: Channel Table + Shapley Attribution + A/B Testing */}
          <div className="lg:col-span-7 space-y-6">
            <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-6 space-y-4">
              <h2 className="text-sm font-extrabold uppercase tracking-wider text-ink-900 flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-brand-600" />
                <span>Hiệu quả từng Kênh & Độ bão hòa (Hill + Shapley)</span>
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left">
                  <thead>
                    <tr className="border-b border-slate-200 text-ink-500">
                      <th className="py-2 pr-3">Kênh</th>
                      <th className="py-2 px-2">Chi (Tr)</th>
                      <th className="py-2 px-2">Doanh thu</th>
                      <th className="py-2 px-2">ROAS</th>
                      <th className="py-2 px-2">mROAS</th>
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
                          <td className="py-2.5 pr-3 font-bold text-ink-900">{spec?.shortVi}</td>
                          <td className="py-2.5 px-2">{ch.spendM}</td>
                          <td className="py-2.5 px-2 font-semibold">{ch.revenueM}</td>
                          <td className="py-2.5 px-2">{ch.roas}x</td>
                          <td className="py-2.5 px-2 font-mono">{ch.marginalRoas}x</td>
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

            <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-6 space-y-4">
              <h2 className="text-sm font-extrabold uppercase tracking-wider text-ink-900 flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-brand-600" />
                <span>Máy tính Kiểm định A/B Testing (Frequentist & Bayesian)</span>
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                <div>
                  <label className="text-ink-500 block mb-1">Traffic Nhóm A</label>
                  <input
                    type="number"
                    value={visitorsA}
                    onChange={(e) => setVisitorsA(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 font-semibold"
                  />
                </div>
                <div>
                  <label className="text-ink-500 block mb-1">Traffic Nhóm B</label>
                  <input
                    type="number"
                    value={visitorsB}
                    onChange={(e) => setVisitorsB(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 font-semibold"
                  />
                </div>
                <div>
                  <label className="text-ink-500 block mb-1">CVR gốc A (%)</label>
                  <input
                    type="number"
                    step="0.1"
                    value={baseCvrPct}
                    onChange={(e) => setBaseCvrPct(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 font-semibold"
                  />
                </div>
                <div>
                  <label className="text-ink-500 block mb-1">Mức tăng kỳ vọng (%)</label>
                  <input
                    type="number"
                    value={liftRelPct}
                    onChange={(e) => setLiftRelPct(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 font-semibold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs pt-2">
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="text-ink-500">p-value</div>
                  <div className={`text-base font-black ${abResult.isSignificant ? 'text-emerald-600' : 'text-rose-600'}`}>
                    {abResult.pValue}
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="text-ink-500">Xác suất B thắng</div>
                  <div className="text-base font-black text-brand-600">{abResult.bayesianWinProbPct}%</div>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="text-ink-500">Power (80% chuẩn)</div>
                  <div className="text-base font-black text-ink-900">{abResult.statisticalPowerPct}%</div>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="text-ink-500">Cỡ mẫu cần / nhóm</div>
                  <div className="text-base font-black text-ink-900">{abResult.requiredSamplePerVariant.toLocaleString('vi-VN')}</div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};
