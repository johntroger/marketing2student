import React, { useMemo, useState } from 'react';
import { DollarSign, Layers, Swords } from 'lucide-react';
import {
  simulateDecoyPricing,
  simulatePriceElasticity,
  simulatePriceWarRound,
  type PriceWarMove,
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

export const PricingLab: React.FC<{ lab: SimLabMeta }> = ({ lab }) => {
  // Module 1: Elasticity
  const [priceK, setPriceK] = useState(320);
  const [unitCostK] = useState(140);
  const [elasticity, setElasticity] = useState(1.45);

  // Module 2: Decoy Effect
  const [decoyEnabled, setDecoyEnabled] = useState(true);
  const [basicPriceK, setBasicPriceK] = useState(199);
  const [decoyPriceK, setDecoyPriceK] = useState(479);
  const [proPriceK, setProPriceK] = useState(499);

  // Module 3: 5-Round Price War
  const [warRound, setWarRound] = useState(1);
  const [prevRivalMove, setPrevRivalMove] = useState<PriceWarMove>('hold_value');
  const [warHistory, setWarHistory] = useState<
    Array<{ round: number; player: PriceWarMove; rival: PriceWarMove; playerProfit: number; rivalProfit: number; note: string }>
  >([]);

  const [campaignActive, setCampaignActive] = useState(false);
  const [campaignFinished, setCampaignFinished] = useState(false);
  const [intelUnlocked, setIntelUnlocked] = useState(false);
  const [notice, setNotice] = useState<{ ok: boolean; msg: string } | null>(null);
  const [gradeResult, setGradeResult] = useState<{
    grade: SimGrade;
    score: number;
    rewardVne: number;
  } | null>(null);

  const elastSim = useMemo(
    () =>
      simulatePriceElasticity({
        priceK,
        unitCostK,
        elasticity,
        refPriceK: 300,
        baseDemand: 1200,
      }),
    [priceK, unitCostK, elasticity],
  );

  const decoySim = useMemo(
    () =>
      simulateDecoyPricing({
        basicPriceK,
        decoyPriceK,
        proPriceK,
        decoyEnabled,
      }),
    [basicPriceK, decoyPriceK, proPriceK, decoyEnabled],
  );

  const handlePlayWarRound = (move: PriceWarMove) => {
    if (warRound > 5) return;
    const res = simulatePriceWarRound({ playerMove: move, prevRivalMove });
    setWarHistory([
      ...warHistory,
      {
        round: warRound,
        player: move,
        rival: res.rivalMove,
        playerProfit: res.playerProfitM,
        rivalProfit: res.rivalProfitM,
        note: res.explanationVi,
      },
    ]);
    setPrevRivalMove(move);
    setWarRound((r) => r + 1);
  };

  const handleStartCampaign = () => {
    const res = enterSimCampaign(lab.slug);
    if (!res.ok) {
      setNotice({ ok: false, msg: res.message });
      return;
    }
    setCampaignActive(true);
    setCampaignFinished(false);
    setWarRound(1);
    setWarHistory([]);
    setPrevRivalMove('hold_value');
    setGradeResult(null);
    setNotice({
      ok: true,
      msg: 'Đã mở Chiến dịch Chiến lược Giá (-20 VNE). Hãy hoàn thành đủ 5 vòng Price War, tối ưu đường cầu & bảng giá Decoy rồi bấm Tổng kết!',
    });
  };

  const handleFinishCampaign = () => {
    const elastEfficiency = elastSim.optimalProfitM > 0 ? (elastSim.profitM / elastSim.optimalProfitM) * 40 : 0;
    const decoyBonus = decoySim.shareProPct >= 60 ? 25 : 10;
    const warTotal = warHistory.reduce((s, w) => s + w.playerProfit, 0);
    const warScore = Math.min(35, Math.round((warTotal / 240) * 35));
    const score = Math.min(100, Math.max(0, Math.round(elastEfficiency + decoyBonus + warScore)));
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
      msg: 'Market Intel: Đối thủ sử dụng chiến lược Tit-for-Tat (ăn miếng trả miếng). Nếu bạn giữ giá trị, đối thủ sẽ giữ giá trị để cùng đạt 48 Tr/vòng!',
    });
  };

  const handleQuantHint = () => {
    const res = buyQuantHint(lab.slug);
    if (!res.ok) {
      setNotice({ ok: false, msg: res.message });
      return;
    }
    setPriceK(elastSim.optimalPriceK);
    setNotice({
      ok: true,
      msg: `Bộ giải MR = MC đã đặt giá tối ưu ${elastSim.optimalPriceK}k VNĐ (-10 VNE), đạt lợi nhuận cực đại ${elastSim.optimalProfitM} Tr.`,
    });
  };

  const handleExport = () => {
    const md = [
      `# PHỤ LỤC ĐỒ ÁN: CHIẾN LƯỢC ĐỊNH GIÁ & TÂM LÝ HỌC GIÁ`,
      `- Độ co giãn giá: ${elasticity} | Giá chọn: ${priceK}k | Giá tối ưu (MR=MC): ${elastSim.optimalPriceK}k`,
      `- Hiệu ứng Chim mồi (${decoyEnabled ? 'Bật' : 'Tắt'}): Tỷ lệ chọn Pro = ${decoySim.shareProPct}% | ARPU = ${decoySim.avgArpuK}k`,
      `- Tổng lợi nhuận 5 vòng Price War: ${warHistory.reduce((s, w) => s + w.playerProfit, 0)} Tr`,
    ].join('\n');
    const res = exportCapstoneAppendix(lab.slug, 'phu-luc-dinh-gia.md', md);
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
        onExportCapstone={handleExport}
        notice={notice}
        gradeResult={gradeResult}
      />

      {campaignActive && (
        <div className="bg-brand-50 border border-brand-200 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs font-extrabold text-brand-800">
            Tiến độ Price War: {Math.min(5, warHistory.length)} / 5 vòng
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

      {/* Module 1: Elasticity */}
      <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-6 space-y-4">
        <h2 className="text-sm font-extrabold uppercase tracking-wider text-ink-900 flex items-center gap-2">
          <DollarSign className="w-4 h-4 text-brand-600" />
          <span>1. Đường cầu & Tìm điểm Cực đại Lợi nhuận (MR = MC)</span>
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-5 space-y-3 text-xs">
            <div>
              <div className="flex justify-between font-semibold">
                <span>Giá bán (Nghìn VNĐ):</span>
                <span className="text-brand-600 font-bold">{priceK}k (Giá vốn MC: {unitCostK}k)</span>
              </div>
              <input
                type="range"
                min={150}
                max={600}
                step={10}
                value={priceK}
                onChange={(e) => setPriceK(Number(e.target.value))}
                className="w-full accent-brand-600"
              />
            </div>
            <div>
              <div className="flex justify-between font-semibold">
                <span>Độ co giãn giá của cầu (|Ed|):</span>
                <span className="text-amber-600 font-bold">{elasticity}</span>
              </div>
              <input
                type="range"
                min={0.7}
                max={2.4}
                step={0.05}
                value={elasticity}
                onChange={(e) => setElasticity(Number(e.target.value))}
                className="w-full accent-amber-500"
              />
            </div>
            <div className="grid grid-cols-3 gap-2 pt-2">
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <div className="text-ink-500">Sản lượng</div>
                <div className="text-sm font-black">{elastSim.demandUnits}</div>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <div className="text-ink-500">Doanh thu</div>
                <div className="text-sm font-black text-brand-600">{elastSim.revenueM} Tr</div>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <div className="text-ink-500">Lợi nhuận</div>
                <div className="text-sm font-black text-emerald-600">{elastSim.profitM} Tr</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <SvgSimpleLineChart
              title="Đường cong Lợi nhuận & Doanh thu theo Mức giá"
              points={elastSim.curve.map((c) => ({
                label: `${c.priceK}k`,
                value: c.profitM,
                secondary: c.revenueM,
              }))}
              primaryLabel="Lợi nhuận (Tr)"
              secondaryLabel="Doanh thu (Tr)"
              unit="Tr"
            />
          </div>
        </div>
      </section>

      {/* Module 2 & 3 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-extrabold uppercase tracking-wider text-ink-900 flex items-center gap-2">
              <Layers className="w-4 h-4 text-brand-600" />
              <span>2. Hiệu ứng Chim mồi (Decoy Pricing)</span>
            </h2>
            <label className="text-xs font-bold flex items-center gap-1.5 cursor-pointer">
              <input
                type="checkbox"
                checked={decoyEnabled}
                onChange={(e) => setDecoyEnabled(e.target.checked)}
                className="accent-brand-600"
              />
              <span>Bật gói Chim mồi</span>
            </label>
          </div>

          <div className="grid grid-cols-3 gap-2 text-xs">
            <div className="p-3 rounded-xl border border-slate-200 bg-slate-50">
              <div className="font-bold">Gói Basic</div>
              <input
                type="number"
                value={basicPriceK}
                onChange={(e) => setBasicPriceK(Number(e.target.value))}
                className="w-full mt-1 px-2 py-1 rounded border border-slate-200 bg-white font-semibold"
              />
              <div className="mt-2 text-ink-600">Chọn: <strong>{decoySim.shareBasicPct}%</strong></div>
            </div>
            <div className={`p-3 rounded-xl border ${decoyEnabled ? 'border-amber-300 bg-amber-50' : 'border-slate-200 opacity-50'}`}>
              <div className="font-bold text-amber-800">Gói Decoy</div>
              <input
                type="number"
                disabled={!decoyEnabled}
                value={decoyPriceK}
                onChange={(e) => setDecoyPriceK(Number(e.target.value))}
                className="w-full mt-1 px-2 py-1 rounded border border-slate-200 bg-white font-semibold"
              />
              <div className="mt-2 text-amber-800">Chọn: <strong>{decoySim.shareDecoyPct}%</strong></div>
            </div>
            <div className="p-3 rounded-xl border border-brand-300 bg-brand-50">
              <div className="font-bold text-brand-800">Gói Pro (Mục tiêu)</div>
              <input
                type="number"
                value={proPriceK}
                onChange={(e) => setProPriceK(Number(e.target.value))}
                className="w-full mt-1 px-2 py-1 rounded border border-slate-200 bg-white font-semibold"
              />
              <div className="mt-2 text-brand-700">Chọn: <strong>{decoySim.shareProPct}%</strong></div>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs flex justify-between">
            <span>ARPU Trung bình: <strong>{decoySim.avgArpuK}k</strong></span>
            <span>Doanh thu 1.000 KH: <strong className="text-emerald-600">{decoySim.monthlyRevenueM} Tr</strong></span>
          </div>
        </section>

        <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-6 space-y-4">
          <h2 className="text-sm font-extrabold uppercase tracking-wider text-ink-900 flex items-center gap-2">
            <Swords className="w-4 h-4 text-brand-600" />
            <span>3. Đấu trí Chiến tranh Giá 5 Vòng (Oligopoly)</span>
          </h2>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              disabled={warRound > 5}
              onClick={() => handlePlayWarRound('hold_value')}
              className="px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white text-xs font-bold"
            >
              Giữ Giá trị Thương hiệu
            </button>
            <button
              type="button"
              disabled={warRound > 5}
              onClick={() => handlePlayWarRound('mild_promo')}
              className="px-3 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 disabled:opacity-50 text-white text-xs font-bold"
            >
              Khuyến mãi Nhẹ (-10%)
            </button>
            <button
              type="button"
              disabled={warRound > 5}
              onClick={() => handlePlayWarRound('slash_price')}
              className="px-3 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 disabled:opacity-50 text-white text-xs font-bold"
            >
              Phá Giá Khô máu (-30%)
            </button>
          </div>

          {warHistory.length > 0 && (
            <div className="space-y-1.5 text-xs">
              {warHistory.map((h) => (
                <div key={h.round} className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 flex justify-between items-center">
                  <span>
                    <strong>Vòng {h.round}:</strong> Bạn ({h.player}) vs Đối thủ ({h.rival})
                  </span>
                  <span className="font-bold text-brand-700">
                    +{h.playerProfit} Tr (Đối thủ: +{h.rivalProfit} Tr)
                  </span>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
