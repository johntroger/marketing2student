import React, { useMemo, useState } from 'react';
import { AlertTriangle, Calculator, Dices, FlaskConical, Rocket, Shuffle, Timer } from 'lucide-react';
import { normInv, powerAt, runPeekingStudy, sampleSizePerArm, simulateTest, type PeekingStudy, type TestSetup } from '../../../services/crmRetention/abtest';
import { XYChart } from '../budget/charts';
import { fmtNum, fmtPct } from '../budget/format';

export interface CampaignAbTest {
  monthLabel: string;
  variantTitle: string;
  variantDetail: string;
  setup: TestSetup;
  ship: boolean | null;
  onShip: (ship: boolean) => void;
}

const MAX_DAYS = 28;

const Stat: React.FC<{ label: string; value: string; sub?: string; tone?: string }> = ({ label, value, sub, tone }) => (
  <div className="rounded-xl border border-slate-200 p-3">
    <div className="text-ink-500">{label}</div>
    <div className={`text-lg font-black tabular-nums ${tone ?? ''}`}>{value}</div>
    {sub && <div className="text-[10.5px] text-ink-500">{sub}</div>}
  </div>
);

const NumField: React.FC<{ label: string; value: number; step: number; min: number; max: number; suffix?: string; disabled?: boolean; onChange: (v: number) => void }> = ({
  label,
  value,
  step,
  min,
  max,
  suffix,
  disabled,
  onChange,
}) => (
  <label className="block">
    <span className="text-[11px] font-semibold text-ink-600 block mb-1">{label}</span>
    <span className="flex items-center gap-1">
      <input
        type="number"
        value={value}
        step={step}
        min={min}
        max={max}
        disabled={disabled}
        onChange={(e) => {
          const v = Number(e.target.value);
          if (Number.isFinite(v)) onChange(Math.min(max, Math.max(min, v)));
        }}
        className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50 text-xs font-semibold tabular-nums disabled:opacity-60"
      />
      {suffix && <span className="text-[11px] text-ink-500">{suffix}</span>}
    </span>
  </label>
);

export const AbTestPanel: React.FC<{
  defaultDailyPerArm: number;
  campaignTest: CampaignAbTest | null;
  onMilestone: (id: 'peeking' | 'fixedRead') => void;
}> = ({ defaultDailyPerArm, campaignTest, onMilestone }) => {
  const locked = campaignTest !== null;
  const [baseRatePct, setBaseRatePct] = useState(8);
  const [mdePct, setMdePct] = useState(15);
  const [alphaPct, setAlphaPct] = useState(5);
  const [powerPct, setPowerPct] = useState(80);
  const [daily, setDaily] = useState(defaultDailyPerArm);
  const [trueLiftPct, setTrueLiftPct] = useState(10);
  const [novelty, setNovelty] = useState(false);
  const [srmBug, setSrmBug] = useState(false);
  const [seed, setSeed] = useState(7);
  const [day, setDay] = useState(7);
  const [study, setStudy] = useState<PeekingStudy | null>(null);

  const base = locked ? campaignTest.setup.baseRate : baseRatePct / 100;
  const dailyPerArm = locked ? campaignTest.setup.dailyPerArm : daily;
  const alpha = alphaPct / 100;
  const need = sampleSizePerArm(base, mdePct / 100, alpha, powerPct / 100);
  const needDays = Number.isFinite(need) ? Math.ceil(need / dailyPerArm) : Infinity;
  const weeksDays = Number.isFinite(needDays) ? Math.ceil(needDays / 7) * 7 : Infinity;

  const setup: TestSetup = locked
    ? campaignTest.setup
    : { seed, baseRate: base, trueLift: trueLiftPct / 100, dailyPerArm, days: MAX_DAYS, novelty, srmBug };
  const series = useMemo(() => simulateTest(setup), [setup.seed, setup.baseRate, setup.trueLift, setup.dailyPerArm, setup.novelty, setup.srmBug]); // eslint-disable-line react-hooks/exhaustive-deps
  const today = series[Math.min(day, series.length) - 1];
  const shown = series.slice(0, day);
  const enough = Number.isFinite(needDays) && day >= needDays;
  const sig = today.pValue < alpha;

  const powerCurve = useMemo(
    () => Array.from({ length: MAX_DAYS }, (_, i) => ({ x: i + 1, y: powerAt((i + 1) * dailyPerArm, base, mdePct / 100, alpha) * 100 })),
    [dailyPerArm, base, mdePct, alpha],
  );

  const handleDay = (d: number) => {
    setDay(d);
    if (Number.isFinite(needDays) && needDays <= MAX_DAYS && d >= needDays) onMilestone('fixedRead');
  };

  const handleStudy = () => {
    setStudy(
      runPeekingStudy({
        baseRate: base,
        dailyPerArm,
        days: MAX_DAYS,
        fixedDay: Number.isFinite(needDays) ? Math.min(MAX_DAYS, needDays) : MAX_DAYS,
        lift: mdePct / 100,
        sims: 1000,
        seed: seed * 7919 + 13,
      }),
    );
    onMilestone('peeking');
  };

  let verdict: { tone: string; text: string };
  if (today.srmP < 0.01) {
    verdict = {
      tone: 'bg-rose-50 border-rose-200 text-rose-800',
      text: `Cảnh báo SRM: tỷ lệ chia ${fmtNum(today.nA)} / ${fmtNum(today.nB)} lệch khỏi 50/50 (p = ${today.srmP.toExponential(1)}). Dữ liệu có lỗi tracking hoặc chia nhóm: không đọc kết quả, sửa lỗi rồi chạy lại.`,
    };
  } else if (!enough) {
    verdict = {
      tone: 'bg-amber-50 border-amber-200 text-amber-900',
      text: `Mới ngày ${day}/${Number.isFinite(needDays) ? needDays : '∞'} theo kế hoạch. ${
        sig ? 'p < ' + alpha + ' lúc này chưa đáng tin: dừng sớm khi thấy “có ý nghĩa” là bẫy peeking.' : 'Chưa đủ cỡ mẫu để kết luận gì, kể cả “không có khác biệt”.'
      }`,
    };
  } else if (sig) {
    verdict = {
      tone: today.relLift > 0 ? 'bg-emerald-50 border-emerald-200 text-emerald-900' : 'bg-rose-50 border-rose-200 text-rose-800',
      text: `Đủ cỡ mẫu và p = ${today.pValue.toFixed(4)} < ${alpha}: B ${today.relLift > 0 ? 'tốt hơn' : 'kém hơn'} A khoảng ${fmtPct(Math.abs(today.relLift) * 100, 1)} (khoảng tin cậy ${fmtPct(
        today.ciLowRel * 100,
        1,
      )} đến ${fmtPct(today.ciHighRel * 100, 1)}).`,
    };
  } else {
    verdict = {
      tone: 'bg-slate-50 border-slate-200 text-ink-800',
      text: `Đủ cỡ mẫu nhưng p = ${today.pValue.toFixed(3)}: không phát hiện khác biệt lớn hơn mức MDE ${mdePct}%. Giữ A (hoặc chọn B nếu rẻ hơn, dễ vận hành hơn).`,
    };
  }

  return (
    <div className="space-y-5">
      {campaignTest && (
        <section className="bg-brand-50 border border-brand-200 rounded-2xl p-5 space-y-3">
          <h3 className="text-sm font-extrabold text-brand-900 flex items-center gap-2">
            <FlaskConical className="w-4 h-4" />
            Thử nghiệm {campaignTest.monthLabel}: {campaignTest.variantTitle}
          </h3>
          <p className="text-xs text-brand-900 leading-relaxed">
            {campaignTest.variantDetail} Chỉ số: tỷ lệ bấm vào tin (A hiện tại ≈ {fmtPct(campaignTest.setup.baseRate * 100)}), {fmtNum(campaignTest.setup.dailyPerArm)} tin mỗi nhóm
            mỗi ngày, tối đa {MAX_DAYS} ngày. Mức tác động thật của B được giấu. Nếu triển khai, B thay A cho mọi tin từ tháng sau.
          </p>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => campaignTest.onShip(true)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 border ${
                campaignTest.ship === true ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-white border-slate-200 text-ink-700'
              }`}
            >
              <Rocket className="w-3.5 h-3.5" /> Triển khai B
            </button>
            <button
              type="button"
              onClick={() => campaignTest.onShip(false)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 border ${
                campaignTest.ship === false ? 'bg-ink-900 text-white border-ink-900' : 'bg-white border-slate-200 text-ink-700'
              }`}
            >
              Giữ A
            </button>
            {campaignTest.ship === null && <span className="text-[11px] text-brand-800 self-center">Chọn trước khi chốt tháng.</span>}
          </div>
        </section>
      )}

      <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-4">
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900 flex items-center gap-2">
          <Calculator className="w-4 h-4 text-brand-600" />
          1. Lập kế hoạch: cần bao nhiêu mẫu?
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          <NumField label="Tỷ lệ nền của A" value={locked ? base * 100 : baseRatePct} step={0.5} min={0.5} max={50} suffix="%" disabled={locked} onChange={setBaseRatePct} />
          <NumField label="Hiệu ứng tối thiểu cần phát hiện (MDE, tương đối)" value={mdePct} step={1} min={2} max={60} suffix="%" onChange={setMdePct} />
          <NumField label="Mức ý nghĩa α" value={alphaPct} step={1} min={1} max={20} suffix="%" onChange={setAlphaPct} />
          <NumField label="Độ mạnh (power) 1 − β" value={powerPct} step={5} min={50} max={95} suffix="%" onChange={setPowerPct} />
          <NumField label="Lượt mỗi nhóm mỗi ngày" value={dailyPerArm} step={50} min={50} max={20000} disabled={locked} onChange={setDaily} />
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 text-xs">
          <Stat label="Cỡ mẫu mỗi nhóm" value={Number.isFinite(need) ? fmtNum(need) : '∞'} sub={`z(1−α/2) = ${normInv(1 - alpha / 2).toFixed(2)} • z(1−β) = ${normInv(powerPct / 100).toFixed(2)}`} />
          <Stat
            label="Số ngày chạy"
            value={Number.isFinite(needDays) ? `${needDays} ngày` : '∞'}
            sub={Number.isFinite(weeksDays) ? `Làm tròn đủ tuần: ${weeksDays} ngày (gồm đủ thứ 7, chủ nhật)` : undefined}
            tone={needDays > MAX_DAYS ? 'text-rose-600' : 'text-brand-600'}
          />
          <Stat label="Tổng lượt cần" value={Number.isFinite(need) ? fmtNum(need * 2) : '∞'} sub={needDays > MAX_DAYS ? `Vượt ${MAX_DAYS} ngày: tăng MDE, tăng traffic hoặc đổi chỉ số` : undefined} />
        </div>
        <XYChart
          title={`Độ mạnh thống kê theo số ngày chạy (để phát hiện mức tăng ${mdePct}%)`}
          series={[{ name: 'Power', color: '#7c3aed', points: powerCurve }]}
          vLines={Number.isFinite(needDays) && needDays <= MAX_DAYS ? [{ x: needDays, color: '#059669', label: `Đủ ${powerPct}%` }] : []}
          xLabel="Ngày"
          yLabel="%"
          height={170}
        />
      </section>

      <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900 flex items-center gap-2">
            <Timer className="w-4 h-4 text-brand-600" />
            2. Chạy thử nghiệm và đọc kết quả theo ngày
          </h3>
          {!locked && (
            <button
              type="button"
              onClick={() => setSeed((s) => s + 1)}
              className="px-3 py-1.5 rounded-lg border border-slate-200 hover:border-brand-500 text-[11px] font-bold text-ink-700 inline-flex items-center gap-1"
            >
              <Shuffle className="w-3.5 h-3.5" /> Dữ liệu ngẫu nhiên mới
            </button>
          )}
        </div>
        {!locked && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
            <label className="block space-y-1">
              <span className="flex justify-between font-semibold">
                <span>Tác động thật của B (giáo viên đặt)</span>
                <span className="text-brand-600 tabular-nums">{trueLiftPct > 0 ? '+' : ''}{trueLiftPct}%</span>
              </span>
              <input type="range" min={-20} max={30} value={trueLiftPct} onChange={(e) => setTrueLiftPct(Number(e.target.value))} className="w-full accent-brand-600" aria-label="Tác động thật của B" />
              <span className="text-[10.5px] text-ink-500">Đặt 0% để chạy thí nghiệm A/A: mọi “khác biệt” đều là nhiễu.</span>
            </label>
            <label className="flex items-start gap-2 font-semibold cursor-pointer">
              <input type="checkbox" checked={novelty} onChange={(e) => setNovelty(e.target.checked)} className="accent-brand-600 mt-0.5" />
              <span>
                Hiệu ứng mới lạ
                <span className="block text-[10.5px] text-ink-500 font-normal">B được chú ý thêm 18% trong mấy ngày đầu chỉ vì lạ, rồi giảm dần.</span>
              </span>
            </label>
            <label className="flex items-start gap-2 font-semibold cursor-pointer">
              <input type="checkbox" checked={srmBug} onChange={(e) => setSrmBug(e.target.checked)} className="accent-brand-600 mt-0.5" />
              <span>
                Lỗi tracking ở nhóm B
                <span className="block text-[10.5px] text-ink-500 font-normal">6% lượt của B không được ghi nhận (sample ratio mismatch).</span>
              </span>
            </label>
          </div>
        )}
        <label className="block space-y-1">
          <span className="flex justify-between text-xs font-semibold">
            <span>Xem kết quả tại ngày</span>
            <span className="text-brand-600 tabular-nums">
              Ngày {day}/{MAX_DAYS}
            </span>
          </span>
          <input type="range" min={1} max={MAX_DAYS} value={day} onChange={(e) => handleDay(Number(e.target.value))} className="w-full accent-brand-600" aria-label="Ngày xem kết quả" />
        </label>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
          <Stat label="A / B" value={`${fmtPct(today.pA * 100, 2)} / ${fmtPct(today.pB * 100, 2)}`} sub={`${fmtNum(today.nA)} / ${fmtNum(today.nB)} lượt`} />
          <Stat
            label="Chênh lệch tương đối (KTC 95%)"
            value={`${today.relLift >= 0 ? '+' : ''}${fmtPct(today.relLift * 100, 1)}`}
            sub={`[${fmtPct(today.ciLowRel * 100, 1)}; ${fmtPct(today.ciHighRel * 100, 1)}]`}
          />
          <Stat label="p-value" value={today.pValue < 0.0001 ? '< 0,0001' : today.pValue.toFixed(4)} tone={sig ? 'text-emerald-600' : 'text-ink-900'} sub={`z = ${today.z.toFixed(2)}`} />
          <Stat label="Xác suất B tốt hơn A (Bayes)" value={fmtPct(today.probBBetter * 100, 1)} sub={`Kiểm tra SRM: p = ${today.srmP < 0.001 ? today.srmP.toExponential(1) : today.srmP.toFixed(3)}`} />
        </div>
        <div className={`rounded-xl border p-3 text-xs leading-relaxed flex gap-2 ${verdict.tone}`}>
          <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{verdict.text}</span>
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
          <XYChart
            title="p-value theo ngày"
            subtitle={`Đường xanh: ngưỡng α = ${alpha}. p-value đi lên đi xuống tự nhiên; chạm ngưỡng một lần chưa phải là kết luận.`}
            series={[
              { name: 'p-value', color: '#2563eb', points: shown.map((d) => ({ x: d.day, y: d.pValue })) },
              { name: `α = ${alpha}`, color: '#059669', dashed: true, width: 1.6, points: [{ x: 1, y: alpha }, { x: Math.max(2, day), y: alpha }] },
            ]}
            vLines={Number.isFinite(needDays) && needDays <= MAX_DAYS ? [{ x: needDays, color: '#059669', label: 'Đủ cỡ mẫu' }] : []}
            xLabel="Ngày"
            yLabel="p"
            height={190}
          />
          <XYChart
            title="Chênh lệch quan sát và khoảng tin cậy 95%"
            subtitle={locked ? 'Khoảng tin cậy hẹp dần khi có thêm dữ liệu.' : 'Đường đứt: tác động thật mà giáo viên đặt.'}
            series={[
              { name: 'Chênh lệch quan sát', color: '#7c3aed', points: shown.map((d) => ({ x: d.day, y: d.relLift * 100 })) },
              { name: 'Cận trên', color: '#c4b5fd', width: 1.4, points: shown.map((d) => ({ x: d.day, y: d.ciHighRel * 100 })) },
              { name: 'Cận dưới', color: '#c4b5fd', width: 1.4, points: shown.map((d) => ({ x: d.day, y: d.ciLowRel * 100 })) },
              ...(locked ? [] : [{ name: 'Tác động thật', color: '#059669', dashed: true, points: shown.map((d) => ({ x: d.day, y: trueLiftPct })) }]),
            ]}
            xLabel="Ngày"
            yLabel="%"
            zeroLine
            height={190}
          />
        </div>
      </section>

      <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900 flex items-center gap-2">
            <Dices className="w-4 h-4 text-brand-600" />
            3. Bẫy “nhìn trộm” (peeking): chạy 1.000 thí nghiệm
          </h3>
          <button type="button" onClick={handleStudy} className="px-3.5 py-2 rounded-xl bg-ink-900 text-white text-xs font-bold">
            Chạy mô phỏng Monte Carlo
          </button>
        </div>
        <p className="text-xs text-ink-600 leading-relaxed">
          Mỗi thí nghiệm chạy {MAX_DAYS} ngày, xem kết quả mỗi ngày. So sánh ba cách ra quyết định trên 1.000 thí nghiệm A/A (không có khác biệt thật) và 1.000 thí nghiệm có mức tăng thật
          bằng MDE {mdePct}%: dừng ngay khi p &lt; {alpha}; chỉ kiểm định một lần ở ngày đã lập kế hoạch; dùng ranh giới tuần tự kiểu O’Brien–Fleming.
        </p>
        {study && (
          <>
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left [&_td]:whitespace-nowrap [&_th]:whitespace-nowrap min-w-[620px]">
                <thead>
                  <tr className="border-b border-slate-200 text-ink-500">
                    <th className="py-2 pr-2">Cách ra quyết định</th>
                    <th className="py-2 px-2 text-right">Dương tính giả (A/A)</th>
                    <th className="py-2 px-2 text-right">Phát hiện được mức tăng thật</th>
                    <th className="py-2 pl-2 text-right">Ngày dừng trung bình</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <tr>
                    <td className="py-2 pr-2 font-bold">Nhìn mỗi ngày, dừng khi p &lt; {alpha}</td>
                    <td className="py-2 px-2 text-right tabular-nums font-black text-rose-600">{fmtPct(study.fprPeek * 100, 1)}</td>
                    <td className="py-2 px-2 text-right tabular-nums">{fmtPct(study.powerPeek * 100, 1)}</td>
                    <td className="py-2 pl-2 text-right tabular-nums">{study.avgStopPeek.toFixed(1)}</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-2 font-bold">Kiểm định một lần ở ngày {study.fixedDay}</td>
                    <td className="py-2 px-2 text-right tabular-nums font-black text-emerald-700">{fmtPct(study.fprFixed * 100, 1)}</td>
                    <td className="py-2 px-2 text-right tabular-nums">{fmtPct(study.powerFixed * 100, 1)}</td>
                    <td className="py-2 pl-2 text-right tabular-nums">{study.fixedDay}</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-2 font-bold">Ranh giới tuần tự |z| ≥ {study.boundaryC.toFixed(2)}·√(K/k)</td>
                    <td className="py-2 px-2 text-right tabular-nums font-black text-emerald-700">{fmtPct(study.fprSeq * 100, 1)}</td>
                    <td className="py-2 px-2 text-right tabular-nums">{fmtPct(study.powerSeq * 100, 1)}</td>
                    <td className="py-2 pl-2 text-right tabular-nums">{study.avgStopSeq.toFixed(1)}</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <XYChart
              title="Tỷ lệ thí nghiệm A/A đã từng “có ý nghĩa” ít nhất một lần, theo số ngày nhìn trộm"
              series={[
                { name: 'Nhìn mỗi ngày', color: '#e11d48', points: study.peekCurve.map((v, i) => ({ x: i + 1, y: v * 100 })) },
                { name: `Mức α danh nghĩa ${alphaPct}%`, color: '#059669', dashed: true, points: [{ x: 1, y: 5 }, { x: MAX_DAYS, y: 5 }] },
              ]}
              xLabel="Ngày"
              yLabel="%"
              height={180}
            />
            <p className="text-[11px] text-ink-500 leading-relaxed">
              Ranh giới tuần tự đòi bằng chứng rất mạnh ở những ngày đầu và nới dần về cuối; hằng số c được hiệu chỉnh trên chính 1.000 thí nghiệm A/A để tỷ lệ dương tính giả còn đúng
              {` ${alphaPct}%`}. Đổi lại, nó cần nhiều dữ liệu hơn một chút so với kiểm định một lần nếu thí nghiệm chạy hết thời gian.
            </p>
          </>
        )}
      </section>
    </div>
  );
};
