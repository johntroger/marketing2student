import React, { useMemo, useState } from 'react';
import { AlertTriangle, ShoppingBag, Sliders } from 'lucide-react';
import { simulateEcommerceMegaSale } from '../../../services/simLabsEngine';
import {
  buyMarketResearchIntel,
  completeSimCampaign,
  enterSimCampaign,
  exportCapstoneAppendix,
  type SimGrade,
  type SimLabMeta,
} from '../../../services/simEconomyService';
import { SimBreadcrumbBar, SimVneActionBar } from '../SimShared';

const MEGA_WAVES = ['Đợt 9.9', 'Đợt 10.10', 'Siêu Sale 11.11', 'Chốt Năm 12.12'];

export const EcommerceLiveLab: React.FC<{ lab: SimLabMeta }> = ({ lab }) => {
  const [platform, setPlatform] = useState<'shopee' | 'tiktok_shop'>('shopee');
  const [listPriceVnd, setListPriceVnd] = useState(450000);
  const [cogsVnd, setCogsVnd] = useState(165000);
  const [flashSaleDiscountPct, setFlashSaleDiscountPct] = useState(15);
  const [shopVoucherPct, setShopVoucherPct] = useState(10);
  const [kocCommissionPct, setKocCommissionPct] = useState(12);
  const [platformAdsBudgetM, setPlatformAdsBudgetM] = useState(25);
  const [livestreamMode, setLivestreamMode] = useState<'inhouse' | 'mega_agency'>('inhouse');
  const [livestreamFixedCostM, setLivestreamFixedCostM] = useState(8);
  const [inventoryUnits, setInventoryUnits] = useState(1500);
  const [returnCancelRatePct, setReturnCancelRatePct] = useState(9);

  const [campaignActive, setCampaignActive] = useState(false);
  const [campaignFinished, setCampaignFinished] = useState(false);
  const [waveIndex, setWaveIndex] = useState(0);
  const [waveProfits, setWaveProfits] = useState<number[]>([]);
  const [intelUnlocked, setIntelUnlocked] = useState(false);
  const [notice, setNotice] = useState<{ ok: boolean; msg: string } | null>(null);
  const [gradeResult, setGradeResult] = useState<{
    grade: SimGrade;
    score: number;
    rewardVne: number;
  } | null>(null);

  const sim = useMemo(
    () =>
      simulateEcommerceMegaSale({
        platform,
        listPriceVnd,
        cogsVnd,
        flashSaleDiscountPct,
        shopVoucherPct,
        kocCommissionPct,
        platformAdsBudgetM,
        livestreamMode,
        livestreamFixedCostM,
        inventoryUnits,
        returnCancelRatePct,
      }),
    [
      platform,
      listPriceVnd,
      cogsVnd,
      flashSaleDiscountPct,
      shopVoucherPct,
      kocCommissionPct,
      platformAdsBudgetM,
      livestreamMode,
      livestreamFixedCostM,
      inventoryUnits,
      returnCancelRatePct,
    ],
  );

  const handleStartCampaign = () => {
    const res = enterSimCampaign(lab.slug);
    if (!res.ok) {
      setNotice({ ok: false, msg: res.message });
      return;
    }
    setCampaignActive(true);
    setCampaignFinished(false);
    setWaveIndex(0);
    setWaveProfits([]);
    setGradeResult(null);
    setNotice({
      ok: true,
      msg: 'Đã mở Chiến dịch 4 Đợt Mega Sale (-20 VNE). Hãy tối ưu P&L thực nhận, tránh bẫy GMV ảo!',
    });
  };

  const handleCommitWave = () => {
    const nextProfits = [...waveProfits, sim.netOperatingProfitM];
    setWaveProfits(nextProfits);

    if (waveIndex >= 3) {
      const avgProfit = nextProfits.reduce((a, b) => a + b, 0) / 4;
      const score = Math.min(100, Math.max(0, Math.round(45 + avgProfit * 0.9 + sim.netMarginPct * 1.1)));
      const grade: SimGrade = score >= 85 ? 'S' : score >= 70 ? 'A' : score >= 55 ? 'B' : 'C';
      const reward = completeSimCampaign({ labSlug: lab.slug, grade, score });
      setCampaignActive(false);
      setCampaignFinished(true);
      setGradeResult({ grade, score, rewardVne: reward.rewardVne });
      setNotice({ ok: true, msg: reward.message });
    } else {
      setWaveIndex((w) => w + 1);
      setNotice({
        ok: true,
        msg: `Đã chốt ${MEGA_WAVES[waveIndex]}: Lợi nhuận ròng ${sim.netOperatingProfitM} Tr (Biên ${sim.netMarginPct}%).`,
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
      msg: 'Đã mở khóa Báo cáo Cấu trúc Phí Sàn & Điểm Hòa vốn: Xem công thức tối ưu mức chồng Voucher an toàn!',
    });
  };

  const handleExport = () => {
    const md = [
      `# PHỤ LỤC ĐỒ ÁN: BÁO CÁO WATERFALL P&L SÀN TMĐT (${platform.toUpperCase()})`,
      `- Giá niêm yết: ${listPriceVnd.toLocaleString('vi-VN')}đ → Giá sau chồng mã: ${sim.sellingPriceVnd.toLocaleString('vi-VN')}đ`,
      `- Đơn đặt: ${sim.demandedOrders} | Đơn giao thành công: ${sim.fulfilledOrders} | Mất đơn do hết hàng: ${sim.stockoutLostOrders}`,
      `\n## Bảng Waterfall P&L (Triệu VNĐ)`,
      `- Gross GMV: ${sim.grossGmvM} Tr`,
      `- Trừ Voucher & Flash Sale: -${sim.voucherDiscountM} Tr`,
      `- Trừ Hoàn hủy (${returnCancelRatePct}%): -${sim.returnLossM} Tr`,
      `- **Doanh thu thuần (Net Revenue)**: ${sim.netRevenueM} Tr`,
      `- Trừ Giá vốn COGS: -${sim.cogsTotalM} Tr`,
      `- Trừ Phí sàn (${sim.platformTakeRatePct}%): -${sim.platformFeeM} Tr`,
      `- Trừ Hoa hồng Affiliate KOC (${kocCommissionPct}%): -${sim.kocCommissionM} Tr`,
      `- Trừ Ads + Livestream + Hoàn hàng: -${sim.adsAndLiveCostM} Tr`,
      `- **Lợi nhuận hoạt động ròng**: ${sim.netOperatingProfitM} Tr (${sim.netMarginPct}%)`,
    ].join('\n');
    const res = exportCapstoneAppendix(lab.slug, `phu-luc-tmdt-${platform}.md`, md);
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
            Chiến dịch Mega Sale: {MEGA_WAVES[waveIndex]} (Vòng {waveIndex + 1}/4)
          </div>
          <button
            type="button"
            onClick={handleCommitWave}
            className="px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold"
          >
            {waveIndex < 3 ? `Chốt ${MEGA_WAVES[waveIndex]} → Đợt tiếp theo` : 'Chốt 12.12 & Tổng kết P&L'}
          </button>
        </div>
      )}

      {sim.isVanityGmvTrap && (
        <div className="bg-rose-50 border border-rose-200 rounded-2xl p-4 flex items-start gap-3 text-xs text-rose-800">
          <AlertTriangle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
          <div>
            <div className="font-extrabold">Cảnh báo Bẫy Doanh thu ảo (Vanity GMV Trap)!</div>
            <p>
              Gross GMV đạt {sim.grossGmvM} Triệu nhưng Lợi nhuận ròng đang âm ({sim.netOperatingProfitM} Tr). Nguyên nhân: chồng Flash Sale + Voucher + Phí sàn + KOC Affiliate ăn mòn hết biên lợi nhuận gộp.
            </p>
          </div>
        </div>
      )}

      {intelUnlocked && (
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 text-xs text-amber-900">
          <strong>Market Intel:</strong> Để giữ biên ròng dương, tổng tỷ lệ (Flash Sale + Voucher Shop + Phí sàn {sim.platformTakeRatePct}% + KOC {kocCommissionPct}%) không nên vượt quá biên gộp gốc ({Math.round(((listPriceVnd - cogsVnd) / listPriceVnd) * 100)}%).
        </div>
      )}

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-soft">
          <div className="text-[11px] font-semibold text-ink-500">Gross GMV</div>
          <div className="text-xl font-black text-ink-900 mt-1">{sim.grossGmvM} Tr</div>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-soft">
          <div className="text-[11px] font-semibold text-ink-500">Doanh thu thuần</div>
          <div className="text-xl font-black text-brand-600 mt-1">{sim.netRevenueM} Tr</div>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-soft">
          <div className="text-[11px] font-semibold text-ink-500">Lợi nhuận ròng (Net P&L)</div>
          <div className={`text-xl font-black mt-1 ${sim.netOperatingProfitM >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
            {sim.netOperatingProfitM} Tr
          </div>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-soft">
          <div className="text-[11px] font-semibold text-ink-500">Biên ròng / Đơn thành công</div>
          <div className="text-xl font-black text-amber-600 mt-1">
            {sim.netMarginPct}% ({sim.fulfilledOrders} đơn)
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <section className="lg:col-span-5 bg-white rounded-2xl shadow-soft border border-slate-200 p-6 space-y-4">
          <h2 className="text-sm font-extrabold uppercase tracking-wider text-ink-900 flex items-center gap-2">
            <Sliders className="w-4 h-4 text-brand-600" />
            <span>Cấu hình Chiến dịch Sàn TMĐT</span>
          </h2>

          <div className="grid grid-cols-2 gap-2">
            {(['shopee', 'tiktok_shop'] as const).map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setPlatform(p)}
                className={`py-2 rounded-xl text-xs font-bold border ${
                  platform === p
                    ? 'border-brand-600 bg-brand-50 text-brand-700'
                    : 'border-slate-200 text-ink-700'
                }`}
              >
                {p === 'shopee' ? 'Shopee Mall (Phí 11.5%)' : 'TikTok Shop (Phí 10%)'}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs">
            <div>
              <label className="text-ink-500 block mb-1">Giá niêm yết (VNĐ)</label>
              <input
                type="number"
                step={10000}
                value={listPriceVnd}
                onChange={(e) => setListPriceVnd(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 font-semibold"
              />
            </div>
            <div>
              <label className="text-ink-500 block mb-1">Giá vốn COGS (VNĐ)</label>
              <input
                type="number"
                step={5000}
                value={cogsVnd}
                onChange={(e) => setCogsVnd(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 font-semibold"
              />
            </div>
          </div>

          <div className="space-y-2.5 text-xs">
            <div>
              <div className="flex justify-between font-semibold">
                <span>Flash Sale:</span>
                <span className="text-brand-600">{flashSaleDiscountPct}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={40}
                value={flashSaleDiscountPct}
                onChange={(e) => setFlashSaleDiscountPct(Number(e.target.value))}
                className="w-full accent-brand-600"
              />
            </div>
            <div>
              <div className="flex justify-between font-semibold">
                <span>Voucher Shop:</span>
                <span className="text-brand-600">{shopVoucherPct}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={25}
                value={shopVoucherPct}
                onChange={(e) => setShopVoucherPct(Number(e.target.value))}
                className="w-full accent-brand-600"
              />
            </div>
            <div>
              <div className="flex justify-between font-semibold">
                <span>Hoa hồng Affiliate KOC:</span>
                <span className="text-amber-600">{kocCommissionPct}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={25}
                value={kocCommissionPct}
                onChange={(e) => setKocCommissionPct(Number(e.target.value))}
                className="w-full accent-amber-500"
              />
            </div>
            <div>
              <div className="flex justify-between font-semibold">
                <span>Ngân sách Ads Nội sàn (Tr):</span>
                <span className="text-brand-600">{platformAdsBudgetM} Tr</span>
              </div>
              <input
                type="range"
                min={0}
                max={80}
                step={5}
                value={platformAdsBudgetM}
                onChange={(e) => setPlatformAdsBudgetM(Number(e.target.value))}
                className="w-full accent-brand-600"
              />
            </div>
            <div className="grid grid-cols-2 gap-3 pt-1">
              <div>
                <label className="text-ink-500 block mb-1">Tồn kho (SP)</label>
                <input
                  type="number"
                  step={100}
                  value={inventoryUnits}
                  onChange={(e) => setInventoryUnits(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 font-semibold"
                />
              </div>
              <div>
                <label className="text-ink-500 block mb-1">Tỷ lệ hoàn hủy (%)</label>
                <input
                  type="number"
                  min={2}
                  max={30}
                  value={returnCancelRatePct}
                  onChange={(e) => setReturnCancelRatePct(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 font-semibold"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 pt-1">
              <button
                type="button"
                onClick={() => {
                  setLivestreamMode('inhouse');
                  setLivestreamFixedCostM(8);
                }}
                className={`py-2 px-2 rounded-xl border font-bold ${
                  livestreamMode === 'inhouse'
                    ? 'border-brand-600 bg-brand-50 text-brand-700'
                    : 'border-slate-200'
                }`}
              >
                Live In-house (8 Tr)
              </button>
              <button
                type="button"
                onClick={() => {
                  setLivestreamMode('mega_agency');
                  setLivestreamFixedCostM(35);
                }}
                className={`py-2 px-2 rounded-xl border font-bold ${
                  livestreamMode === 'mega_agency'
                    ? 'border-brand-600 bg-brand-50 text-brand-700'
                    : 'border-slate-200'
                }`}
              >
                Mega Live Agency (35 Tr)
              </button>
            </div>
          </div>
        </section>

        <section className="lg:col-span-7 bg-white rounded-2xl shadow-soft border border-slate-200 p-6 space-y-4">
          <h2 className="text-sm font-extrabold uppercase tracking-wider text-ink-900 flex items-center gap-2">
            <ShoppingBag className="w-4 h-4 text-brand-600" />
            <span>Báo cáo Waterfall P&L (Bóc tách từng khoản phí)</span>
          </h2>

          <div className="space-y-2.5 text-xs">
            {[
              { label: '1. Gross GMV (Theo giá niêm yết)', val: sim.grossGmvM, color: 'text-ink-900', pct: 100 },
              { label: '2. Trừ Flash Sale & Voucher Shop', val: -sim.voucherDiscountM, color: 'text-rose-600', pct: sim.grossGmvM ? (sim.voucherDiscountM / sim.grossGmvM) * 100 : 0 },
              { label: `3. Trừ Đơn Hoàn / Hủy (${returnCancelRatePct}%)`, val: -sim.returnLossM, color: 'text-rose-600', pct: sim.grossGmvM ? (sim.returnLossM / sim.grossGmvM) * 100 : 0 },
              { label: '4. Doanh thu thuần (Net Revenue)', val: sim.netRevenueM, color: 'text-brand-700 font-extrabold', pct: sim.grossGmvM ? (sim.netRevenueM / sim.grossGmvM) * 100 : 0 },
              { label: '5. Trừ Giá vốn hàng bán (COGS)', val: -sim.cogsTotalM, color: 'text-rose-600', pct: sim.grossGmvM ? (sim.cogsTotalM / sim.grossGmvM) * 100 : 0 },
              { label: `6. Trừ Phí Sàn (${sim.platformTakeRatePct}%)`, val: -sim.platformFeeM, color: 'text-rose-600', pct: sim.grossGmvM ? (sim.platformFeeM / sim.grossGmvM) * 100 : 0 },
              { label: `7. Trừ Hoa hồng KOC (${kocCommissionPct}%)`, val: -sim.kocCommissionM, color: 'text-rose-600', pct: sim.grossGmvM ? (sim.kocCommissionM / sim.grossGmvM) * 100 : 0 },
              { label: '8. Trừ Ads + Livestream + Phí hoàn hàng', val: -sim.adsAndLiveCostM, color: 'text-rose-600', pct: sim.grossGmvM ? (sim.adsAndLiveCostM / sim.grossGmvM) * 100 : 0 },
            ].map((row) => (
              <div key={row.label} className="space-y-1">
                <div className="flex justify-between">
                  <span className="font-semibold text-ink-700">{row.label}</span>
                  <span className={`font-bold ${row.color}`}>
                    {row.val > 0 ? `${row.val} Tr` : `${row.val} Tr`}
                  </span>
                </div>
                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${row.val >= 0 ? 'bg-brand-500' : 'bg-rose-400'}`}
                    style={{ width: `${Math.min(100, Math.max(2, row.pct))}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between text-xs">
            <span className="font-bold text-ink-700">
              Giá bán thực thu sau mã: {sim.sellingPriceVnd.toLocaleString('vi-VN')}đ • Đơn mất do hết tồn kho: {sim.stockoutLostOrders}
            </span>
            <span className={`text-base font-black ${sim.netOperatingProfitM >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
              Ròng: {sim.netOperatingProfitM} Tr
            </span>
          </div>
        </section>
      </div>
    </div>
  );
};
