import React, { useMemo, useState } from 'react';
import { BarChart3, Users } from 'lucide-react';
import {
  generateLiveAbTimeline,
  RFM_SEGMENTS,
  simulateCrmRfmCohort,
  type RfmActionPlan,
  type RfmSegmentConfig,
} from '../../../services/simLabsEngine';
import { computeAbTestStatistics } from '../../../services/marketingModelsService';
import {
  buyMarketResearchIntel,
  completeSimCampaign,
  enterSimCampaign,
  exportCapstoneAppendix,
  type SimGrade,
  type SimLabMeta,
} from '../../../services/simEconomyService';
import { SimBreadcrumbBar, SimVneActionBar, SvgSimpleLineChart } from '../SimShared';

export const CrmAbTestLab: React.FC<{ lab: SimLabMeta }> = ({ lab }) => {
  const [plans, setPlans] = useState<Record<RfmSegmentConfig['id'], RfmActionPlan>>({
    champions: { channel: 'zalo_vip_voucher', frequencyPerMonth: 3, voucherPct: 5 },
    loyal: { channel: 'zalo_zns', frequencyPerMonth: 3, voucherPct: 8 },
    at_risk: { channel: 'zalo_vip_voucher', frequencyPerMonth: 2, voucherPct: 15 },
    hibernating: { channel: 'email', frequencyPerMonth: 2, voucherPct: 18 },
    new_buyers: { channel: 'zalo_zns', frequencyPerMonth: 3, voucherPct: 10 },
  });

  // Live 14-day A/B Test simulator
  const [dailyTraffic, setDailyTraffic] = useState(600);
  const [trueCvrPct, setTrueCvrPct] = useState(2.5);
  const [trueLiftPct, setTrueLiftPct] = useState(18);
  const [currentDay, setCurrentDay] = useState(14);

  const [campaignActive, setCampaignActive] = useState(false);
  const [campaignFinished, setCampaignFinished] = useState(false);
  const [intelUnlocked, setIntelUnlocked] = useState(false);
  const [notice, setNotice] = useState<{ ok: boolean; msg: string } | null>(null);
  const [gradeResult, setGradeResult] = useState<{
    grade: SimGrade;
    score: number;
    rewardVne: number;
  } | null>(null);

  const crmSim = useMemo(() => simulateCrmRfmCohort(plans), [plans]);
  const abTimeline = useMemo(
    () =>
      generateLiveAbTimeline({
        dailyTrafficPerVariant: dailyTraffic,
        trueCvrAPct: trueCvrPct,
        trueLiftPct,
      }),
    [dailyTraffic, trueCvrPct, trueLiftPct],
  );

  const visibleTimeline = abTimeline.slice(0, currentDay);
  const latestDay = visibleTimeline[visibleTimeline.length - 1];
  const abStatic = useMemo(
    () =>
      computeAbTestStatistics({
        visitorsA: dailyTraffic * currentDay,
        visitorsB: dailyTraffic * currentDay,
        baseCvrPct: trueCvrPct,
        liftRelativePct: trueLiftPct,
      }),
    [dailyTraffic, currentDay, trueCvrPct, trueLiftPct],
  );

  const handleStartCampaign = () => {
    const res = enterSimCampaign(lab.slug);
    if (!res.ok) {
      setNotice({ ok: false, msg: res.message });
      return;
    }
    setCampaignActive(true);
    setCampaignFinished(false);
    setGradeResult(null);
    setNotice({
      ok: true,
      msg: 'Đã mở Chiến dịch CRM & A/B Test (-20 VNE). Hãy tối ưu lợi nhuận RFM giữ Unsubscribe < 6% và bấm "Chốt Chiến dịch" khi Power >= 80%!',
    });
  };

  const handleFinishCampaign = () => {
    const powerBonus = abStatic.statisticalPowerPct >= 80 ? 18 : 0;
    const unsubPenalty = crmSim.avgUnsubscribeRatePct > 8 ? 15 : 0;
    const score = Math.min(
      100,
      Math.max(0, Math.round(40 + crmSim.netProfitM * 0.14 + powerBonus - unsubPenalty)),
    );
    const grade: SimGrade = score >= 85 ? 'S' : score >= 70 ? 'A' : score >= 55 ? 'B' : 'C';
    const reward = completeSimCampaign({ labSlug: lab.slug, grade, score });
    setCampaignActive(false);
    setCampaignFinished(true);
    setGradeResult({ grade, score, rewardVne: reward.rewardVne });
    setNotice({ ok: true, msg: reward.message });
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
      msg: 'Đã mở khóa Market Intel: Gửi > 4 tin/tháng làm tỷ lệ chặn OA tăng vọt +2.6%/tin. Hãy giữ tần suất 2–4 tin/tháng!',
    });
  };

  const handleExport = () => {
    const md = [
      `# PHỤ LỤC ĐỒ ÁN: CRM RFM RETENTION & A/B TESTING`,
      `- Doanh thu giữ chân (10.000 KH): ${crmSim.totalRevenueM} Tr | Lợi nhuận ròng: ${crmSim.netProfitM} Tr`,
      `- Tỷ lệ rời bỏ/chặn OA trung bình: ${crmSim.avgUnsubscribeRatePct}% | Tăng trưởng đơn lặp lại: +${crmSim.retentionLiftPct}%`,
      `- Kiểm định A/B (Ngày ${currentDay}): p-value = ${latestDay?.pValue}, Power = ${abStatic.statisticalPowerPct}%, Cỡ mẫu chuẩn/nhóm = ${abStatic.requiredSamplePerVariant}`,
    ].join('\n');
    const res = exportCapstoneAppendix(lab.slug, 'phu-luc-crm-ab-test.md', md);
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
        onExportCapstone={handleExport}
        notice={notice}
        gradeResult={gradeResult}
      />

      {campaignActive && (
        <div className="bg-brand-50 border border-brand-200 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs font-extrabold text-brand-800">
            Mục tiêu CMO: Tối ưu lợi nhuận RFM, giữ tỷ lệ chặn OA &lt; 6% và chạy A/B đủ Power &ge; 80%.
          </div>
          <button
            type="button"
            onClick={handleFinishCampaign}
            className="px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold"
          >
            Chốt Chiến dịch & Chấm Hạng
          </button>
        </div>
      )}

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-soft">
          <div className="text-[11px] font-semibold text-ink-500">Lợi nhuận ròng CRM</div>
          <div className="text-xl font-black text-emerald-600 mt-1">{crmSim.netProfitM} Tr</div>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-soft">
          <div className="text-[11px] font-semibold text-ink-500">Tăng trưởng giữ chân</div>
          <div className="text-xl font-black text-brand-600 mt-1">+{crmSim.retentionLiftPct}%</div>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-soft">
          <div className="text-[11px] font-semibold text-ink-500">Tỷ lệ chặn OA / Unsub</div>
          <div className={`text-xl font-black mt-1 ${crmSim.avgUnsubscribeRatePct > 7 ? 'text-rose-600' : 'text-ink-900'}`}>
            {crmSim.avgUnsubscribeRatePct}%
          </div>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-soft">
          <div className="text-[11px] font-semibold text-ink-500">A/B Statistical Power</div>
          <div className={`text-xl font-black mt-1 ${abStatic.statisticalPowerPct >= 80 ? 'text-emerald-600' : 'text-amber-600'}`}>
            {abStatic.statisticalPowerPct}%
          </div>
        </div>
      </div>

      {/* Part 1: RFM 5 Segments */}
      <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-6 space-y-4">
        <h2 className="text-sm font-extrabold uppercase tracking-wider text-ink-900 flex items-center gap-2">
          <Users className="w-4 h-4 text-brand-600" />
          <span>Phân bổ Kịch bản CRM theo 5 Nhóm RFM (Tệp 10.000 Khách hàng)</span>
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b border-slate-200 text-ink-500">
                <th className="py-2 pr-2">Nhóm RFM</th>
                <th className="py-2 px-2">Kênh gửi</th>
                <th className="py-2 px-2">Tần suất/tháng</th>
                <th className="py-2 px-2">Voucher (%)</th>
                <th className="py-2 px-2">Đơn lặp lại</th>
                <th className="py-2 pl-2">Chặn OA</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {RFM_SEGMENTS.map((seg) => {
                const plan = plans[seg.id];
                const detail = crmSim.segmentDetails.find((d) => d.id === seg.id);
                return (
                  <tr key={seg.id}>
                    <td className="py-2.5 pr-2">
                      <div className="font-bold text-ink-900">{seg.nameVi}</div>
                      <div className="text-[10px] text-ink-500">{seg.count.toLocaleString('vi-VN')} KH</div>
                    </td>
                    <td className="py-2.5 px-2">
                      <select
                        value={plan.channel}
                        onChange={(e) =>
                          setPlans({
                            ...plans,
                            [seg.id]: { ...plan, channel: e.target.value as RfmActionPlan['channel'] },
                          })
                        }
                        className="px-2 py-1.5 rounded-lg border border-slate-200 bg-slate-50 font-semibold"
                      >
                        <option value="none">Không gửi</option>
                        <option value="email">Email (80đ)</option>
                        <option value="zalo_zns">Zalo ZNS (350đ)</option>
                        <option value="zalo_vip_voucher">Zalo VIP (550đ)</option>
                      </select>
                    </td>
                    <td className="py-2.5 px-2">
                      <input
                        type="number"
                        min={1}
                        max={10}
                        value={plan.frequencyPerMonth}
                        onChange={(e) =>
                          setPlans({
                            ...plans,
                            [seg.id]: { ...plan, frequencyPerMonth: Number(e.target.value) },
                          })
                        }
                        className="w-16 px-2 py-1 rounded-lg border border-slate-200 bg-slate-50 font-semibold"
                      />
                    </td>
                    <td className="py-2.5 px-2">
                      <input
                        type="number"
                        min={0}
                        max={25}
                        value={plan.voucherPct}
                        onChange={(e) =>
                          setPlans({
                            ...plans,
                            [seg.id]: { ...plan, voucherPct: Number(e.target.value) },
                          })
                        }
                        className="w-16 px-2 py-1 rounded-lg border border-slate-200 bg-slate-50 font-semibold"
                      />
                    </td>
                    <td className="py-2.5 px-2 font-bold text-brand-600">{detail?.orders || 0} đơn</td>
                    <td className={`py-2.5 pl-2 font-bold ${(detail?.unsubscribePct || 0) > 8 ? 'text-rose-600' : 'text-ink-700'}`}>
                      {detail?.unsubscribePct || 0}%
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Part 2: Live 14-Day A/B Test */}
      <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-sm font-extrabold uppercase tracking-wider text-ink-900 flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-brand-600" />
            <span>Mô phỏng A/B Test 14 Ngày (Tránh bẫy Peeking Problem)</span>
          </h2>
          <div className="text-xs font-bold text-brand-700">
            Ngày {currentDay} / 14 • Cỡ mẫu cần: {abStatic.requiredSamplePerVariant.toLocaleString('vi-VN')} / nhóm
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <div>
            <label className="text-ink-500 block mb-1">Traffic mỗi ngày / nhóm</label>
            <input
              type="number"
              step={100}
              min={100}
              value={dailyTraffic}
              onChange={(e) => setDailyTraffic(Number(e.target.value))}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 font-semibold"
            />
          </div>
          <div>
            <label className="text-ink-500 block mb-1">CVR gốc A (%)</label>
            <input
              type="number"
              step={0.1}
              value={trueCvrPct}
              onChange={(e) => setTrueCvrPct(Number(e.target.value))}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 font-semibold"
            />
          </div>
          <div>
            <label className="text-ink-500 block mb-1">Mức tăng thật B (%)</label>
            <input
              type="number"
              value={trueLiftPct}
              onChange={(e) => setTrueLiftPct(Number(e.target.value))}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 font-semibold"
            />
          </div>
          <div>
            <label className="text-ink-500 block mb-1">Quan sát đến Ngày ({currentDay})</label>
            <input
              type="range"
              min={1}
              max={14}
              value={currentDay}
              onChange={(e) => setCurrentDay(Number(e.target.value))}
              className="w-full accent-brand-600 mt-2"
            />
          </div>
        </div>

        <SvgSimpleLineChart
          title="Diễn biến p-value theo từng ngày (Ngưỡng ý nghĩa < 0.05)"
          points={visibleTimeline.map((pt) => ({ label: `N${pt.day}`, value: pt.pValue }))}
          primaryLabel="p-value"
        />
      </section>
    </div>
  );
};
