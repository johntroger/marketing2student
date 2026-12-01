import React, { useMemo, useState } from 'react';
import { Search, Sliders } from 'lucide-react';
import { SEM_KEYWORDS, simulateSemSeoQuarter } from '../../../services/simLabsEngine';
import {
  buyMarketResearchIntel,
  completeSimCampaign,
  enterSimCampaign,
  exportCapstoneAppendix,
  type SimGrade,
  type SimLabMeta,
} from '../../../services/simEconomyService';
import { SimBreadcrumbBar, SimVneActionBar } from '../SimShared';

export const SemSeoLab: React.FC<{ lab: SimLabMeta }> = ({ lab }) => {
  const [bidsVnd, setBidsVnd] = useState<Record<string, number>>(() =>
    Object.fromEntries(SEM_KEYWORDS.map((k) => [k.id, k.baseCpcVnd])),
  );
  const [adCopyRelevance, setAdCopyRelevance] = useState(7);
  const [landingSpeed, setLandingSpeed] = useState(7);
  const [seoBudgetM, setSeoBudgetM] = useState(15);
  const [geoEnabled, setGeoEnabled] = useState(true);

  const [campaignActive, setCampaignActive] = useState(false);
  const [campaignFinished, setCampaignFinished] = useState(false);
  const [quarter, setQuarter] = useState(1);
  const [organicAuthority, setOrganicAuthority] = useState(10);
  const [quarterProfits, setQuarterProfits] = useState<number[]>([]);
  const [intelUnlocked, setIntelUnlocked] = useState(false);
  const [notice, setNotice] = useState<{ ok: boolean; msg: string } | null>(null);
  const [gradeResult, setGradeResult] = useState<{
    grade: SimGrade;
    score: number;
    rewardVne: number;
  } | null>(null);

  const sim = useMemo(
    () =>
      simulateSemSeoQuarter({
        bidsVnd,
        adCopyRelevanceScore: adCopyRelevance,
        landingPageSpeedScore: landingSpeed,
        seoClusterBudgetM: seoBudgetM,
        geoAnswerFirstEnabled: geoEnabled,
        quarter,
        prevOrganicAuthority: organicAuthority,
      }),
    [bidsVnd, adCopyRelevance, landingSpeed, seoBudgetM, geoEnabled, quarter, organicAuthority],
  );

  const handleStartCampaign = () => {
    const res = enterSimCampaign(lab.slug);
    if (!res.ok) {
      setNotice({ ok: false, msg: res.message });
      return;
    }
    setCampaignActive(true);
    setCampaignFinished(false);
    setQuarter(1);
    setOrganicAuthority(10);
    setQuarterProfits([]);
    setGradeResult(null);
    setNotice({
      ok: true,
      msg: 'Đã mở Chiến dịch Search & SEO 4 Quý (-20 VNE). Hãy tối ưu Quality Score & Topic Cluster!',
    });
  };

  const handleCommitQuarter = () => {
    const nextProfits = [...quarterProfits, sim.netProfitM];
    setQuarterProfits(nextProfits);
    setOrganicAuthority(sim.nextOrganicAuthority);

    if (quarter >= 4) {
      const avgProfit = nextProfits.reduce((a, b) => a + b, 0) / 4;
      const score = Math.min(100, Math.max(0, Math.round(45 + avgProfit * 0.16 + sim.organicSharePct * 0.4)));
      const grade: SimGrade = score >= 85 ? 'S' : score >= 70 ? 'A' : score >= 55 ? 'B' : 'C';
      const reward = completeSimCampaign({ labSlug: lab.slug, grade, score });
      setCampaignActive(false);
      setCampaignFinished(true);
      setGradeResult({ grade, score, rewardVne: reward.rewardVne });
      setNotice({ ok: true, msg: reward.message });
    } else {
      setQuarter((q) => q + 1);
      setNotice({
        ok: true,
        msg: `Đã chốt Quý ${quarter}: Lợi nhuận ${sim.netProfitM} Tr • Organic Share ${sim.organicSharePct}%.`,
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
      msg: 'Đã mở khóa Báo cáo Đấu thầu Đối thủ: Hiện rõ Max CPC & Quality Score trung bình của đối thủ Top 1!',
    });
  };

  const handleExport = () => {
    const md = [
      `# PHỤ LỤC ĐỒ ÁN: ĐẤU THẦU SEM & KIẾN TRÚC SEO/GEO`,
      `- Quality Score: ${sim.qualityScore}/10 | SEO Budget: ${seoBudgetM} Tr/quý | GEO Answer-First: ${geoEnabled ? 'Có' : 'Không'}`,
      `- Blended ROAS: ${sim.blendedRoas}x | Tỷ trọng Organic Traffic: ${sim.organicSharePct}%`,
      `\n| Từ khóa | Intent | Vị trí | CPC thực | Paid Clicks | Organic Clicks | ROAS |`,
      `|---|---|---|---|---|---|---|`,
      ...sim.rows.map(
        (r) =>
          `| ${r.keyword} | ${r.intent} | #${r.position} | ${r.actualCpcVnd.toLocaleString('vi-VN')}đ | ${r.paidClicks} | ${r.organicClicks} | ${r.roas}x |`,
      ),
    ].join('\n');
    const res = exportCapstoneAppendix(lab.slug, 'phu-luc-sem-seo.md', md);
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
            Quý {quarter} / 4 • Độ uy tín SEO tích lũy: {organicAuthority}/100
          </div>
          <button
            type="button"
            onClick={handleCommitQuarter}
            className="px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold"
          >
            {quarter < 4 ? `Chốt Quý ${quarter} → Quý ${quarter + 1}` : 'Chốt Quý 4 & Tổng kết'}
          </button>
        </div>
      )}

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-soft">
          <div className="text-[11px] font-semibold text-ink-500">Quality Score</div>
          <div className="text-xl font-black text-brand-600 mt-1">{sim.qualityScore} / 10</div>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-soft">
          <div className="text-[11px] font-semibold text-ink-500">Organic Traffic Share</div>
          <div className="text-xl font-black text-emerald-600 mt-1">{sim.organicSharePct}%</div>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-soft">
          <div className="text-[11px] font-semibold text-ink-500">Blended ROAS</div>
          <div className="text-xl font-black text-ink-900 mt-1">{sim.blendedRoas}x</div>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-soft">
          <div className="text-[11px] font-semibold text-ink-500">Lợi nhuận ròng Quý</div>
          <div className={`text-xl font-black mt-1 ${sim.netProfitM >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
            {sim.netProfitM} Tr
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <section className="lg:col-span-4 bg-white rounded-2xl shadow-soft border border-slate-200 p-6 space-y-4">
          <h2 className="text-sm font-extrabold uppercase tracking-wider text-ink-900 flex items-center gap-2">
            <Sliders className="w-4 h-4 text-brand-600" />
            <span>Tối ưu Quality Score & SEO/GEO</span>
          </h2>

          <div className="space-y-1">
            <div className="flex justify-between text-xs font-semibold">
              <span>Độ khớp Ad Copy & Từ khóa:</span>
              <span className="text-brand-600 font-bold">{adCopyRelevance}/10</span>
            </div>
            <input
              type="range"
              min={3}
              max={10}
              value={adCopyRelevance}
              onChange={(e) => setAdCopyRelevance(Number(e.target.value))}
              className="w-full accent-brand-600"
            />
          </div>

          <div className="space-y-1">
            <div className="flex justify-between text-xs font-semibold">
              <span>Tốc độ & UX Landing Page:</span>
              <span className="text-brand-600 font-bold">{landingSpeed}/10</span>
            </div>
            <input
              type="range"
              min={3}
              max={10}
              value={landingSpeed}
              onChange={(e) => setLandingSpeed(Number(e.target.value))}
              className="w-full accent-brand-600"
            />
          </div>

          <div className="space-y-1">
            <div className="flex justify-between text-xs font-semibold">
              <span>Đầu tư SEO Topic Cluster (Quý):</span>
              <span className="text-emerald-600 font-bold">{seoBudgetM} Tr</span>
            </div>
            <input
              type="range"
              min={0}
              max={45}
              step={5}
              value={seoBudgetM}
              onChange={(e) => setSeoBudgetM(Number(e.target.value))}
              className="w-full accent-emerald-600"
            />
          </div>

          <label className="flex items-center gap-2 text-xs font-semibold text-ink-700 pt-1 cursor-pointer">
            <input
              type="checkbox"
              checked={geoEnabled}
              onChange={(e) => setGeoEnabled(e.target.checked)}
              className="rounded accent-brand-600"
            />
            <span>Kích hoạt chuẩn GEO (Answer-First cho AI Search)</span>
          </label>
        </section>

        <section className="lg:col-span-8 bg-white rounded-2xl shadow-soft border border-slate-200 p-6 space-y-4">
          <h2 className="text-sm font-extrabold uppercase tracking-wider text-ink-900 flex items-center gap-2">
            <Search className="w-4 h-4 text-brand-600" />
            <span>Bảng Đấu thầu Giá thầu Max CPC theo Từ khóa</span>
          </h2>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead>
                <tr className="border-b border-slate-200 text-ink-500">
                  <th className="py-2 pr-2">Từ khóa</th>
                  <th className="py-2 px-2">Max CPC (đ)</th>
                  <th className="py-2 px-2">Top</th>
                  <th className="py-2 px-2">CPC thực</th>
                  <th className="py-2 px-2">Paid / Org</th>
                  <th className="py-2 pl-2">ROAS</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {sim.rows.map((row) => {
                  const spec = SEM_KEYWORDS.find((k) => k.id === row.id);
                  return (
                    <tr key={row.id}>
                      <td className="py-2.5 pr-2">
                        <div className="font-bold text-ink-900">{row.keyword}</div>
                        <div className="text-[10px] text-ink-500">
                          {row.intent}
                          {intelUnlocked && spec
                            ? ` • Đối thủ Top 1: ${spec.rivalTopBidVnd.toLocaleString('vi-VN')}đ (QS ${spec.rivalAvgQs})`
                            : ''}
                        </div>
                      </td>
                      <td className="py-2.5 px-2">
                        <input
                          type="number"
                          step={500}
                          min={1000}
                          max={40000}
                          value={bidsVnd[row.id]}
                          onChange={(e) =>
                            setBidsVnd({ ...bidsVnd, [row.id]: Number(e.target.value) })
                          }
                          className="w-24 px-2 py-1 rounded-lg border border-slate-200 bg-slate-50 font-semibold"
                        />
                      </td>
                      <td className="py-2.5 px-2 font-black text-brand-600">#{row.position}</td>
                      <td className="py-2.5 px-2">{row.actualCpcVnd.toLocaleString('vi-VN')}đ</td>
                      <td className="py-2.5 px-2">
                        {row.paidClicks.toLocaleString('vi-VN')} /{' '}
                        <span className="text-emerald-600 font-semibold">
                          {row.organicClicks.toLocaleString('vi-VN')}
                        </span>
                      </td>
                      <td className="py-2.5 pl-2 font-bold">{row.roas}x</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
};
