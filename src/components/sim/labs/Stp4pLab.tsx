import React, { useMemo, useState } from 'react';
import { AlertTriangle, Compass, Sliders } from 'lucide-react';
import {
  simulateStp4pQuarter,
  STP_COMPETITORS,
  STP_SEGMENTS,
} from '../../../services/simLabsEngine';
import {
  buyMarketResearchIntel,
  completeSimCampaign,
  enterSimCampaign,
  exportCapstoneAppendix,
  type SimGrade,
  type SimLabMeta,
} from '../../../services/simEconomyService';
import { SimBreadcrumbBar, SimVneActionBar } from '../SimShared';

export const Stp4pLab: React.FC<{ lab: SimLabMeta }> = ({ lab }) => {
  const [targetSegmentId, setTargetSegmentId] = useState<string>('office_minimal');
  const [productQuality, setProductQuality] = useState(76);
  const [pricePositioning, setPricePositioning] = useState(66);
  const [channelMix, setChannelMix] = useState({ gt: 20, mt: 50, d2c: 30 });
  const [imcBudgetM, setImcBudgetM] = useState(35);

  const [campaignActive, setCampaignActive] = useState(false);
  const [campaignFinished, setCampaignFinished] = useState(false);
  const [quarter, setQuarter] = useState(1);
  const [quarterScores, setQuarterScores] = useState<number[]>([]);
  const [intelUnlocked, setIntelUnlocked] = useState(false);
  const [notice, setNotice] = useState<{ ok: boolean; msg: string } | null>(null);
  const [gradeResult, setGradeResult] = useState<{
    grade: SimGrade;
    score: number;
    rewardVne: number;
  } | null>(null);

  const sim = useMemo(
    () =>
      simulateStp4pQuarter({
        targetSegmentId,
        productQuality,
        pricePositioning,
        channelMix,
        imcBudgetM,
      }),
    [targetSegmentId, productQuality, pricePositioning, channelMix, imcBudgetM],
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
    setQuarterScores([]);
    setGradeResult(null);
    setNotice({
      ok: true,
      msg: 'Đã khởi chạy Chiến dịch STP & 4Ps 4 Quý (-20 VNE). Hãy định vị sát Ideal Point và tránh bẫy Stuck-in-the-Middle!',
    });
  };

  const handleCommitQuarter = () => {
    const qScore = Math.min(
      100,
      Math.max(0, Math.round(35 + sim.targetSegmentSharePct * 0.9 + sim.netProfitM * 0.04)),
    );
    const nextScores = [...quarterScores, qScore];
    setQuarterScores(nextScores);

    if (quarter >= 4) {
      const avgScore = Math.round(nextScores.reduce((a, b) => a + b, 0) / 4);
      const grade: SimGrade = avgScore >= 85 ? 'S' : avgScore >= 70 ? 'A' : avgScore >= 55 ? 'B' : 'C';
      const reward = completeSimCampaign({ labSlug: lab.slug, grade, score: avgScore });
      setCampaignActive(false);
      setCampaignFinished(true);
      setGradeResult({ grade, score: avgScore, rewardVne: reward.rewardVne });
      setNotice({ ok: true, msg: reward.message });
    } else {
      setQuarter((q) => q + 1);
      setNotice({
        ok: true,
        msg: `Đã chốt Quý ${quarter}: Thị phần phân khúc mục tiêu ${sim.targetSegmentSharePct}% • Lợi nhuận ${sim.netProfitM} Tr.`,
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
      msg: 'Đã mở khóa Bản đồ Nghiên cứu STP: Hiển thị tọa độ Ideal Point của 4 phân khúc khách hàng trên Bản đồ Nhận thức 2D!',
    });
  };

  const handleExport = () => {
    const target = STP_SEGMENTS.find((s) => s.id === targetSegmentId);
    const md = [
      `# PHỤ LỤC ĐỒ ÁN: CHIẾN LƯỢC STP, ĐỊNH VỊ & PHỐI THỨC 4Ps`,
      `- Phân khúc mục tiêu: ${target?.nameVi}`,
      `- Tọa độ Định vị: Chất lượng R&D = ${productQuality}/100 | Mức giá = ${pricePositioning}/100`,
      `- Phân phối (GT/MT/D2C): ${channelMix.gt}% / ${channelMix.mt}% / ${channelMix.d2c}% | IMC: ${imcBudgetM} Tr`,
      `- Thị phần toàn thị trường: ${sim.marketSharePct}% | Thị phần phân khúc mục tiêu: ${sim.targetSegmentSharePct}%`,
      `- Doanh thu: ${sim.revenueM} Tr | Lợi nhuận ròng: ${sim.netProfitM} Tr | Brand Equity: ${sim.brandEquityScore}/100`,
    ].join('\n');
    const res = exportCapstoneAppendix(lab.slug, 'phu-luc-stp-4ps.md', md);
    setNotice({ ok: res.ok, msg: res.message });
  };

  // SVG Perceptual Map coordinates (0..100 -> 30..370)
  const mapSize = 360;
  const pad = 36;
  const toCoord = (v: number) => pad + (v / 100) * (mapSize - pad * 2);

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
            Quý Cạnh tranh {quarter} / 4 • Brand Equity: {sim.brandEquityScore}/100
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

      {sim.stuckInMiddleWarning && (
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex items-start gap-3 text-xs text-amber-900">
          <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0" />
          <div>
            <strong>Cảnh báo "Stuck-in-the-Middle" (Mắc kẹt ở giữa):</strong> Sản phẩm của bạn đang nằm ở vùng trung tính không nổi trội về giá rẻ lẫn cao cấp, trong khi ngân sách IMC còn mỏng. Hãy chọn rõ vị thế khác biệt!
          </div>
        </div>
      )}

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-soft">
          <div className="text-[11px] font-semibold text-ink-500">Thị phần Phân khúc Mục tiêu</div>
          <div className="text-xl font-black text-brand-600 mt-1">{sim.targetSegmentSharePct}%</div>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-soft">
          <div className="text-[11px] font-semibold text-ink-500">Thị phần Toàn ngành</div>
          <div className="text-xl font-black text-ink-900 mt-1">{sim.marketSharePct}%</div>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-soft">
          <div className="text-[11px] font-semibold text-ink-500">Lợi nhuận ròng Quý</div>
          <div className={`text-xl font-black mt-1 ${sim.netProfitM >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
            {sim.netProfitM} Tr
          </div>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-soft">
          <div className="text-[11px] font-semibold text-ink-500">Brand Equity Score</div>
          <div className="text-xl font-black text-amber-600 mt-1">{sim.brandEquityScore}/100</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <section className="lg:col-span-5 bg-white rounded-2xl shadow-soft border border-slate-200 p-6 space-y-4">
          <h2 className="text-sm font-extrabold uppercase tracking-wider text-ink-900 flex items-center gap-2">
            <Sliders className="w-4 h-4 text-brand-600" />
            <span>Quyết định STP & Phối thức 4Ps</span>
          </h2>

          <div>
            <label className="text-xs font-semibold text-ink-600 block mb-1">1. Phân khúc Mục tiêu (Targeting)</label>
            <select
              value={targetSegmentId}
              onChange={(e) => setTargetSegmentId(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs font-semibold"
            >
              {STP_SEGMENTS.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.nameVi} ({s.sizeUsers.toLocaleString('vi-VN')} KH • Kênh ưa thích: {s.preferredChannel.toUpperCase()})
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2 text-xs">
            <div>
              <div className="flex justify-between font-semibold">
                <span>Product — Chất lượng & R&D:</span>
                <span className="text-brand-600">{productQuality}/100</span>
              </div>
              <input
                type="range"
                min={20}
                max={98}
                value={productQuality}
                onChange={(e) => setProductQuality(Number(e.target.value))}
                className="w-full accent-brand-600"
              />
            </div>
            <div>
              <div className="flex justify-between font-semibold">
                <span>Price — Định vị Giá (Thấp → Cao cấp):</span>
                <span className="text-brand-600">{pricePositioning}/100</span>
              </div>
              <input
                type="range"
                min={15}
                max={98}
                value={pricePositioning}
                onChange={(e) => setPricePositioning(Number(e.target.value))}
                className="w-full accent-brand-600"
              />
            </div>
            <div>
              <div className="flex justify-between font-semibold">
                <span>Promotion — Ngân sách IMC (Tr):</span>
                <span className="text-amber-600">{imcBudgetM} Tr</span>
              </div>
              <input
                type="range"
                min={10}
                max={120}
                step={5}
                value={imcBudgetM}
                onChange={(e) => setImcBudgetM(Number(e.target.value))}
                className="w-full accent-amber-500"
              />
            </div>
          </div>

          <div className="pt-2 border-t border-slate-100 space-y-2 text-xs">
            <div className="font-bold text-ink-700">Place — Phân bổ Kênh & Chiết khấu Thương mại:</div>
            <div className="grid grid-cols-3 gap-2">
              <div>
                <label className="text-[11px] text-ink-500 block">GT Tạp hóa (18%)</label>
                <input
                  type="number"
                  min={0}
                  max={100}
                  value={channelMix.gt}
                  onChange={(e) => setChannelMix({ ...channelMix, gt: Number(e.target.value) })}
                  className="w-full px-2 py-1.5 rounded-lg border border-slate-200 bg-slate-50 font-semibold"
                />
              </div>
              <div>
                <label className="text-[11px] text-ink-500 block">MT Siêu thị (26%)</label>
                <input
                  type="number"
                  min={0}
                  max={100}
                  value={channelMix.mt}
                  onChange={(e) => setChannelMix({ ...channelMix, mt: Number(e.target.value) })}
                  className="w-full px-2 py-1.5 rounded-lg border border-slate-200 bg-slate-50 font-semibold"
                />
              </div>
              <div>
                <label className="text-[11px] text-ink-500 block">D2C Online (6%)</label>
                <input
                  type="number"
                  min={0}
                  max={100}
                  value={channelMix.d2c}
                  onChange={(e) => setChannelMix({ ...channelMix, d2c: Number(e.target.value) })}
                  className="w-full px-2 py-1.5 rounded-lg border border-slate-200 bg-slate-50 font-semibold"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="lg:col-span-7 bg-white rounded-2xl shadow-soft border border-slate-200 p-6 space-y-4">
          <h2 className="text-sm font-extrabold uppercase tracking-wider text-ink-900 flex items-center gap-2">
            <Compass className="w-4 h-4 text-brand-600" />
            <span>Bản đồ Nhận thức Thương hiệu 2D (Perceptual Map)</span>
          </h2>

          <div className="flex flex-col md:flex-row gap-4 items-center">
            <svg viewBox={`0 0 ${mapSize} ${mapSize}`} className="w-full max-w-[360px] bg-slate-50 rounded-2xl border border-slate-200">
              {/* Axes */}
              <line x1={pad} y1={mapSize / 2} x2={mapSize - pad} y2={mapSize / 2} stroke="#cbd5e1" strokeWidth="1.5" />
              <line x1={mapSize / 2} y1={pad} x2={mapSize / 2} y2={mapSize - pad} stroke="#cbd5e1" strokeWidth="1.5" />
              <text x={mapSize / 2} y={20} textAnchor="middle" fontSize="10" fontWeight="bold" fill="#475569">
                Chất lượng R&amp;D Cao
              </text>
              <text x={mapSize / 2} y={mapSize - 10} textAnchor="middle" fontSize="10" fontWeight="bold" fill="#475569">
                Chất lượng Cơ bản
              </text>
              <text x={mapSize - 10} y={mapSize / 2 - 6} textAnchor="end" fontSize="10" fontWeight="bold" fill="#475569">
                Giá Cao cấp
              </text>
              <text x={10} y={mapSize / 2 - 6} textAnchor="start" fontSize="10" fontWeight="bold" fill="#475569">
                Giá Bình dân
              </text>

              {/* Ideal Points (if intel unlocked) */}
              {intelUnlocked &&
                STP_SEGMENTS.map((seg) => (
                  <g key={seg.id}>
                    <circle
                      cx={toCoord(seg.idealPriceValue)}
                      cy={mapSize - toCoord(seg.idealQuality)}
                      r="14"
                      fill="rgba(16, 185, 129, 0.14)"
                      stroke="#10b981"
                      strokeDasharray="3 2"
                    />
                    <text
                      x={toCoord(seg.idealPriceValue)}
                      y={mapSize - toCoord(seg.idealQuality) + 22}
                      textAnchor="middle"
                      fontSize="9"
                      fill="#047857"
                    >
                      {seg.nameVi}
                    </text>
                  </g>
                ))}

              {/* Competitors */}
              {STP_COMPETITORS.map((comp) => (
                <g key={comp.name}>
                  <circle
                    cx={toCoord(comp.pricePos)}
                    cy={mapSize - toCoord(comp.quality)}
                    r="6"
                    fill={comp.color}
                  />
                  <text
                    x={toCoord(comp.pricePos)}
                    y={mapSize - toCoord(comp.quality) - 9}
                    textAnchor="middle"
                    fontSize="9"
                    fill="#334155"
                  >
                    {comp.name.split(' ')[0]} {comp.name.split(' ')[1]}
                  </text>
                </g>
              ))}

              {/* Player Brand */}
              <circle
                cx={toCoord(pricePositioning)}
                cy={mapSize - toCoord(productQuality)}
                r="9"
                fill="#0284c7"
                stroke="#ffffff"
                strokeWidth="2.5"
              />
              <text
                x={toCoord(pricePositioning)}
                y={mapSize - toCoord(productQuality) - 13}
                textAnchor="middle"
                fontSize="10.5"
                fontWeight="bold"
                fill="#0369a1"
              >
                BẠN
              </text>
            </svg>

            <div className="space-y-2 text-xs text-ink-600 flex-1">
              <div className="font-bold text-ink-900">Tóm tắt Tài chính Quý:</div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                <div>Sản lượng bán: <strong>{sim.unitsSold.toLocaleString('vi-VN')} SP</strong></div>
                <div>Doanh thu: <strong>{sim.revenueM} Tr</strong></div>
                <div>Chi phí R&amp;D + COGS: <strong className="text-rose-600">-{sim.cogsAndRdM} Tr</strong></div>
                <div>Chiết khấu Kênh (Trade Margin): <strong className="text-rose-600">-{sim.tradeMarginCostM} Tr</strong></div>
                <div>Chi phí IMC: <strong className="text-rose-600">-{imcBudgetM} Tr</strong></div>
              </div>
              {!intelUnlocked && (
                <p className="text-[11px] text-ink-500">
                  Mẹo: Bấm <strong>"Mua Nghiên cứu Thị trường (-10 VNE)"</strong> ở trên để hiển thị tọa độ Điểm Lý tưởng (Ideal Point) của 4 phân khúc trên bản đồ!
                </p>
              )}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
