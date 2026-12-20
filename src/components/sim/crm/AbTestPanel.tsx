import React, { useMemo, useState } from 'react';
import { AlertTriangle, Calculator, Dices, FlaskConical, Rocket, Shuffle, Timer } from 'lucide-react';
import { normInv, powerAt, runPeekingStudy, sampleSizePerArm, simulateTest, type PeekingStudy, type TestSetup } from '../../../services/crmRetention/abtest';
import { useTranslation } from '../../../i18n';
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
  const { tx } = useTranslation();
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
      text: tx({
        vi: `Cảnh báo SRM: tỷ lệ chia ${fmtNum(today.nA)} / ${fmtNum(today.nB)} lệch khỏi 50/50 (p = ${today.srmP.toExponential(1)}). Dữ liệu có lỗi tracking hoặc chia nhóm: không đọc kết quả, sửa lỗi rồi chạy lại.`,
        en: `SRM Alert: traffic split ${fmtNum(today.nA)} / ${fmtNum(today.nB)} deviates from 50/50 (p = ${today.srmP.toExponential(1)}). Tracking or randomization is broken — fix it before interpreting results.`,
        zh: `SRM 警告：分流比例 ${fmtNum(today.nA)} / ${fmtNum(today.nB)} 显著偏离 50/50（p = ${today.srmP.toExponential(1)}）。埋点或分桶存在异常，请先修复再重跑。`,
      }),
    };
  } else if (!enough) {
    verdict = {
      tone: 'bg-amber-50 border-amber-200 text-amber-900',
      text: tx({
        vi: `Mới ngày ${day}/${Number.isFinite(needDays) ? needDays : '∞'} theo kế hoạch. ${sig ? 'p < ' + alpha + ' lúc này chưa đáng tin: dừng sớm khi thấy “có ý nghĩa” là bẫy peeking.' : 'Chưa đủ cỡ mẫu để kết luận gì, kể cả “không có khác biệt”.'}`,
        en: `Day ${day} of ${Number.isFinite(needDays) ? needDays : '∞'} planned. ${sig ? `p < ${alpha} right now is unreliable — stopping early is the peeking trap.` : 'Not enough sample yet to call a win or no difference.'}`,
        zh: `当前仅第 ${day}/${Number.isFinite(needDays) ? needDays : '∞'} 天。${sig ? `此时 p < ${alpha} 不可信，提前叫停属于偷看陷阱。` : '样本量尚不足以得出任何结论。'}`,
      }),
    };
  } else if (sig) {
    verdict = {
      tone: today.relLift > 0 ? 'bg-emerald-50 border-emerald-200 text-emerald-900' : 'bg-rose-50 border-rose-200 text-rose-800',
      text: tx({
        vi: `Đủ cỡ mẫu và p = ${today.pValue.toFixed(4)} < ${alpha}: B ${today.relLift > 0 ? 'tốt hơn' : 'kém hơn'} A khoảng ${fmtPct(Math.abs(today.relLift) * 100, 1)} (khoảng tin cậy ${fmtPct(today.ciLowRel * 100, 1)} đến ${fmtPct(today.ciHighRel * 100, 1)}).`,
        en: `Sample reached & p = ${today.pValue.toFixed(4)} < ${alpha}: B is ${today.relLift > 0 ? 'better' : 'worse'} than A by ${fmtPct(Math.abs(today.relLift) * 100, 1)} (95% CI: ${fmtPct(today.ciLowRel * 100, 1)} to ${fmtPct(today.ciHighRel * 100, 1)}).`,
        zh: `样本达标且 p = ${today.pValue.toFixed(4)} < ${alpha}：B 较 A ${today.relLift > 0 ? '提升' : '下降'} ${fmtPct(Math.abs(today.relLift) * 100, 1)}（95% CI：${fmtPct(today.ciLowRel * 100, 1)} 至 ${fmtPct(today.ciHighRel * 100, 1)}）。`,
      }),
    };
  } else {
    verdict = {
      tone: 'bg-slate-50 border-slate-200 text-ink-800',
      text: tx({
        vi: `Đủ cỡ mẫu nhưng p = ${today.pValue.toFixed(3)}: không phát hiện khác biệt lớn hơn mức MDE ${mdePct}%. Giữ A (hoặc chọn B nếu rẻ hơn, dễ vận hành hơn).`,
        en: `Sample reached but p = ${today.pValue.toFixed(3)}: no difference ≥ MDE ${mdePct}% detected. Keep A (or ship B only if cheaper/simpler).`,
        zh: `样本达标但 p = ${today.pValue.toFixed(3)}：未检测到 ≥ ${mdePct}% (MDE) 的显著差异。建议保留 A。`,
      }),
    };
  }

  return (
    <div className="space-y-5">
      {campaignTest && (
        <section className="bg-brand-50 border border-brand-200 rounded-2xl p-5 space-y-3">
          <h3 className="text-sm font-extrabold text-brand-900 flex items-center gap-2">
            <FlaskConical className="w-4 h-4" />
            {tx({ vi: `Thử nghiệm ${campaignTest.monthLabel}: ${campaignTest.variantTitle}`, en: `Test (${campaignTest.monthLabel}): ${campaignTest.variantTitle}`, zh: `实验（${campaignTest.monthLabel}）：${campaignTest.variantTitle}` })}
          </h3>
          <p className="text-xs text-brand-900 leading-relaxed">
            {campaignTest.variantDetail}{' '}
            {tx({
              vi: `Chỉ số: tỷ lệ bấm vào tin (A hiện tại ≈ ${fmtPct(campaignTest.setup.baseRate * 100)}), ${fmtNum(campaignTest.setup.dailyPerArm)} tin mỗi nhóm mỗi ngày, tối đa ${MAX_DAYS} ngày. Mức tác động thật của B được giấu. Nếu triển khai, B thay A cho mọi tin từ tháng sau.`,
              en: `Metric: CTR (control A ≈ ${fmtPct(campaignTest.setup.baseRate * 100)}), ${fmtNum(campaignTest.setup.dailyPerArm)}/arm/day up to ${MAX_DAYS} days. True lift is hidden. Shipping B applies to all future months.`,
              zh: `核心指标：点击率（A 基准 ≈ ${fmtPct(campaignTest.setup.baseRate * 100)}），每组每日 ${fmtNum(campaignTest.setup.dailyPerArm)}，最长 ${MAX_DAYS} 天。B 真实效果已隐藏，上线后将应用于后续全部月份。`,
            })}
          </p>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => campaignTest.onShip(true)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 border ${
                campaignTest.ship === true ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-white border-slate-200 text-ink-700'
              }`}
            >
              <Rocket className="w-3.5 h-3.5" /> {tx({ vi: 'Triển khai B', en: 'Ship B', zh: '上线 B' })}
            </button>
            <button
              type="button"
              onClick={() => campaignTest.onShip(false)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 border ${
                campaignTest.ship === false ? 'bg-ink-900 text-white border-ink-900' : 'bg-white border-slate-200 text-ink-700'
              }`}
            >
              {tx({ vi: 'Giữ A', en: 'Keep A', zh: '保留 A' })}
            </button>
            {campaignTest.ship === null && <span className="text-[11px] text-brand-800 self-center">{tx({ vi: 'Chọn trước khi chốt tháng.', en: 'Choose before locking this month.', zh: '锁定本月前请选择。' })}</span>}
          </div>
        </section>
      )}

      <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-4">
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900 flex items-center gap-2">
          <Calculator className="w-4 h-4 text-brand-600" />
          {tx({ vi: '1. Lập kế hoạch: cần bao nhiêu mẫu?', en: '1. Planning: how much sample do you need?', zh: '1. 实验规划：需要多少样本量？' })}
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          <NumField label={tx({ vi: 'Tỷ lệ nền của A', en: 'Baseline rate (A)', zh: 'A 组基准率' })} value={locked ? base * 100 : baseRatePct} step={0.5} min={0.5} max={50} suffix="%" disabled={locked} onChange={setBaseRatePct} />
          <NumField label={tx({ vi: 'MDE tương đối', en: 'Min. detectable effect (rel.)', zh: '最小可检测效应 (MDE)' })} value={mdePct} step={1} min={2} max={60} suffix="%" onChange={setMdePct} />
          <NumField label={tx({ vi: 'Mức ý nghĩa α', en: 'Significance α', zh: '显著性 α' })} value={alphaPct} step={1} min={1} max={20} suffix="%" onChange={setAlphaPct} />
          <NumField label={tx({ vi: 'Độ mạnh (power) 1 − β', en: 'Power (1 − β)', zh: '检验力 (1 − β)' })} value={powerPct} step={5} min={50} max={95} suffix="%" onChange={setPowerPct} />
          <NumField label={tx({ vi: 'Lượt mỗi nhóm mỗi ngày', en: 'Daily traffic / arm', zh: '每组日均流量' })} value={dailyPerArm} step={50} min={50} max={20000} disabled={locked} onChange={setDaily} />
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 text-xs">
          <Stat label={tx({ vi: 'Cỡ mẫu mỗi nhóm', en: 'Sample / arm', zh: '每组样本量' })} value={Number.isFinite(need) ? fmtNum(need) : '∞'} sub={`z(1−α/2) = ${normInv(1 - alpha / 2).toFixed(2)} • z(1−β) = ${normInv(powerPct / 100).toFixed(2)}`} />
          <Stat
            label={tx({ vi: 'Số ngày chạy', en: 'Runtime needed', zh: '所需天数' })}
            value={Number.isFinite(needDays) ? `${needDays} ${tx({ vi: 'ngày', en: 'days', zh: '天' })}` : '∞'}
            sub={Number.isFinite(weeksDays) ? tx({ vi: `Làm tròn đủ tuần: ${weeksDays} ngày (gồm đủ thứ 7, chủ nhật)`, en: `Full weeks: ${weeksDays} days`, zh: `完整周：${weeksDays} 天` }) : undefined}
            tone={needDays > MAX_DAYS ? 'text-rose-600' : 'text-brand-600'}
          />
          <Stat label={tx({ vi: 'Tổng lượt cần', en: 'Total sample', zh: '总样本需求' })} value={Number.isFinite(need) ? fmtNum(need * 2) : '∞'} sub={needDays > MAX_DAYS ? tx({ vi: `Vượt ${MAX_DAYS} ngày: tăng MDE, tăng traffic hoặc đổi chỉ số`, en: `Exceeds ${MAX_DAYS}d: raise MDE, traffic, or proxy metric`, zh: `超 ${MAX_DAYS} 天：请调高 MDE 或流量` }) : undefined} />
        </div>
        <XYChart
          title={tx({ vi: `Độ mạnh thống kê theo số ngày chạy (để phát hiện mức tăng ${mdePct}%)`, en: `Statistical power over runtime (for +${mdePct}% MDE)`, zh: `检验力随运行天数变化（目标 MDE +${mdePct}%）` })}
          series={[{ name: 'Power', color: '#7c3aed', points: powerCurve }]}
          vLines={Number.isFinite(needDays) && needDays <= MAX_DAYS ? [{ x: needDays, color: '#059669', label: `${powerPct}%` }] : []}
          xLabel={tx({ vi: 'Ngày', en: 'Day', zh: '天数' })}
          yLabel="%"
          height={170}
        />
      </section>

      <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900 flex items-center gap-2">
            <Timer className="w-4 h-4 text-brand-600" />
            {tx({ vi: '2. Chạy thử nghiệm và đọc kết quả theo ngày', en: '2. Run experiment & inspect daily readout', zh: '2. 运行实验并逐日查看结果' })}
          </h3>
          {!locked && (
            <button
              type="button"
              onClick={() => setSeed((s) => s + 1)}
              className="px-3 py-1.5 rounded-lg border border-slate-200 hover:border-brand-500 text-[11px] font-bold text-ink-700 inline-flex items-center gap-1"
            >
              <Shuffle className="w-3.5 h-3.5" /> {tx({ vi: 'Dữ liệu ngẫu nhiên mới', en: 'Resample data', zh: '重新随机抽样' })}
            </button>
          )}
        </div>
        {!locked && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
            <label className="block space-y-1">
              <span className="flex justify-between font-semibold">
                <span>{tx({ vi: 'Tác động thật của B (giáo viên đặt)', en: 'True lift of B (instructor)', zh: 'B 组真实效应' })}</span>
                <span className="text-brand-600 tabular-nums">{trueLiftPct > 0 ? '+' : ''}{trueLiftPct}%</span>
              </span>
              <input type="range" min={-20} max={30} value={trueLiftPct} onChange={(e) => setTrueLiftPct(Number(e.target.value))} className="w-full accent-brand-600" aria-label={tx({ vi: 'Tác động thật của B', en: 'True lift of B', zh: 'B 真实效应' })} />
              <span className="text-[10.5px] text-ink-500">{tx({ vi: 'Đặt 0% để chạy thí nghiệm A/A: mọi “khác biệt” đều là nhiễu.', en: 'Set 0% for an A/A test: all differences are pure noise.', zh: '设为 0% 即 A/A 测试：一切波动皆为噪声。' })}</span>
            </label>
            <label className="flex items-start gap-2 font-semibold cursor-pointer">
              <input type="checkbox" checked={novelty} onChange={(e) => setNovelty(e.target.checked)} className="accent-brand-600 mt-0.5" />
              <span>
                {tx({ vi: 'Hiệu ứng mới lạ', en: 'Novelty effect', zh: '新奇效应' })}
                <span className="block text-[10.5px] text-ink-500 font-normal">{tx({ vi: 'B được chú ý thêm 18% trong mấy ngày đầu chỉ vì lạ, rồi giảm dần.', en: '+18% temporary lift on early days that decays over time.', zh: '初期因新鲜感虚高 +18%，随后逐渐衰减。' })}</span>
              </span>
            </label>
            <label className="flex items-start gap-2 font-semibold cursor-pointer">
              <input type="checkbox" checked={srmBug} onChange={(e) => setSrmBug(e.target.checked)} className="accent-brand-600 mt-0.5" />
              <span>
                {tx({ vi: 'Lỗi tracking ở nhóm B', en: 'SRM tracking bug (B)', zh: 'B 组埋点丢失 (SRM)' })}
                <span className="block text-[10.5px] text-ink-500 font-normal">{tx({ vi: '6% lượt của B không được ghi nhận (sample ratio mismatch).', en: '6% of B events fail to log (sample ratio mismatch).', zh: '6% 的 B 组事件漏报（样本比例失衡）。' })}</span>
              </span>
            </label>
          </div>
        )}
        <label className="block space-y-1">
          <span className="flex justify-between text-xs font-semibold">
            <span>{tx({ vi: 'Xem kết quả tại ngày', en: 'Readout at day', zh: '查看第几天结果' })}</span>
            <span className="text-brand-600 tabular-nums">
              {tx({ vi: 'Ngày', en: 'Day', zh: '第' })} {day}/{MAX_DAYS}
            </span>
          </span>
          <input type="range" min={1} max={MAX_DAYS} value={day} onChange={(e) => handleDay(Number(e.target.value))} className="w-full accent-brand-600" aria-label={tx({ vi: 'Ngày xem kết quả', en: 'Readout day', zh: '查看天数' })} />
        </label>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
          <Stat label="A / B" value={`${fmtPct(today.pA * 100, 2)} / ${fmtPct(today.pB * 100, 2)}`} sub={`${fmtNum(today.nA)} / ${fmtNum(today.nB)} ${tx({ vi: 'lượt', en: 'n', zh: '样本' })}`} />
          <Stat
            label={tx({ vi: 'Chênh lệch tương đối (KTC 95%)', en: 'Relative lift (95% CI)', zh: '相对提升 (95% CI)' })}
            value={`${today.relLift >= 0 ? '+' : ''}${fmtPct(today.relLift * 100, 1)}`}
            sub={`[${fmtPct(today.ciLowRel * 100, 1)}; ${fmtPct(today.ciHighRel * 100, 1)}]`}
          />
          <Stat label="p-value" value={today.pValue < 0.0001 ? '< 0.0001' : today.pValue.toFixed(4)} tone={sig ? 'text-emerald-600' : 'text-ink-900'} sub={`z = ${today.z.toFixed(2)}`} />
          <Stat label={tx({ vi: 'Xác suất B tốt hơn A (Bayes)', en: 'P(B > A) (Bayesian)', zh: 'B 优于 A 概率（贝叶斯）' })} value={fmtPct(today.probBBetter * 100, 1)} sub={`SRM p = ${today.srmP < 0.001 ? today.srmP.toExponential(1) : today.srmP.toFixed(3)}`} />
        </div>
        <div className={`rounded-xl border p-3 text-xs leading-relaxed flex gap-2 ${verdict.tone}`}>
          <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{verdict.text}</span>
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
          <XYChart
            title={tx({ vi: 'p-value theo ngày', en: 'p-value by day', zh: 'p 值逐日走势' })}
            subtitle={tx({ vi: `Đường xanh: ngưỡng α = ${alpha}. p-value đi lên đi xuống tự nhiên; chạm ngưỡng một lần chưa phải là kết luận.`, en: `Green line: α = ${alpha}. Touching α once mid-test is not valid proof.`, zh: `绿线：α = ${alpha}。中途偶触阈值不可直接下结论。` })}
            series={[
              { name: 'p-value', color: '#2563eb', points: shown.map((d) => ({ x: d.day, y: d.pValue })) },
              { name: `α = ${alpha}`, color: '#059669', dashed: true, width: 1.6, points: [{ x: 1, y: alpha }, { x: Math.max(2, day), y: alpha }] },
            ]}
            vLines={Number.isFinite(needDays) && needDays <= MAX_DAYS ? [{ x: needDays, color: '#059669', label: tx({ vi: 'Đủ cỡ mẫu', en: 'Target N', zh: '样本达标' }) }] : []}
            xLabel={tx({ vi: 'Ngày', en: 'Day', zh: '天数' })}
            yLabel="p"
            height={190}
          />
          <XYChart
            title={tx({ vi: 'Chênh lệch quan sát và khoảng tin cậy 95%', en: 'Observed lift & 95% CI', zh: '观测提升与 95% 置信区间' })}
            subtitle={locked ? tx({ vi: 'Khoảng tin cậy hẹp dần khi có thêm dữ liệu.', en: 'Confidence band narrows as data accumulates.', zh: '随样本增多置信区间不断收窄。' }) : tx({ vi: 'Đường đứt: tác động thật mà giáo viên đặt.', en: 'Dashed line: true lift set above.', zh: '虚线：上方设定的真实效应。' })}
            series={[
              { name: tx({ vi: 'Chênh lệch quan sát', en: 'Observed lift', zh: '观测值' }), color: '#7c3aed', points: shown.map((d) => ({ x: d.day, y: d.relLift * 100 })) },
              { name: tx({ vi: 'Cận trên', en: 'Upper CI', zh: '上限' }), color: '#c4b5fd', width: 1.4, points: shown.map((d) => ({ x: d.day, y: d.ciHighRel * 100 })) },
              { name: tx({ vi: 'Cận dưới', en: 'Lower CI', zh: '下限' }), color: '#c4b5fd', width: 1.4, points: shown.map((d) => ({ x: d.day, y: d.ciLowRel * 100 })) },
              ...(locked ? [] : [{ name: tx({ vi: 'Tác động thật', en: 'True lift', zh: '真实值' }), color: '#059669', dashed: true, points: shown.map((d) => ({ x: d.day, y: trueLiftPct })) }]),
            ]}
            xLabel={tx({ vi: 'Ngày', en: 'Day', zh: '天数' })}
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
            {tx({ vi: '3. Bẫy “nhìn trộm” (peeking): chạy 1.000 thí nghiệm', en: '3. The peeking trap: 1,000-test Monte Carlo', zh: '3. 偷看陷阱：1,000 次蒙特卡洛模拟' })}
          </h3>
          <button type="button" onClick={handleStudy} className="px-3.5 py-2 rounded-xl bg-ink-900 text-white text-xs font-bold">
            {tx({ vi: 'Chạy mô phỏng Monte Carlo', en: 'Run Monte Carlo simulation', zh: '运行蒙特卡洛模拟' })}
          </button>
        </div>
        <p className="text-xs text-ink-600 leading-relaxed">
          {tx({
            vi: `Mỗi thí nghiệm chạy ${MAX_DAYS} ngày, xem kết quả mỗi ngày. So sánh ba cách ra quyết định trên 1.000 thí nghiệm A/A (không có khác biệt thật) và 1.000 thí nghiệm có mức tăng thật bằng MDE ${mdePct}%: dừng ngay khi p < ${alpha}; chỉ kiểm định một lần ở ngày đã lập kế hoạch; dùng ranh giới tuần tự kiểu O’Brien–Fleming.`,
            en: `Each test runs up to ${MAX_DAYS} days with daily peeks. Compare 3 stopping rules over 1,000 A/A nulls and 1,000 +${mdePct}% MDE wins: peek daily, fixed-horizon single check, and O’Brien–Fleming sequential bounds.`,
            zh: `每次实验最长 ${MAX_DAYS} 天且每日查看。对比 1,000 次 A/A 与 1,000 次真实提升 ${mdePct}% 实验下三种规则：见 p < ${alpha} 即停、固定到期检验一次、O’Brien–Fleming 序贯边界。`,
          })}
        </p>
        {study && (
          <>
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left [&_td]:whitespace-nowrap [&_th]:whitespace-nowrap min-w-[620px]">
                <thead>
                  <tr className="border-b border-slate-200 text-ink-500">
                    <th className="py-2 pr-2">{tx({ vi: 'Cách ra quyết định', en: 'Stopping rule', zh: '决策规则' })}</th>
                    <th className="py-2 px-2 text-right">{tx({ vi: 'Dương tính giả (A/A)', en: 'False pos. (A/A)', zh: '假阳性率 (A/A)' })}</th>
                    <th className="py-2 px-2 text-right">{tx({ vi: 'Phát hiện được mức tăng thật', en: 'True lift power', zh: '真实检出率' })}</th>
                    <th className="py-2 pl-2 text-right">{tx({ vi: 'Ngày dừng trung bình', en: 'Avg stop day', zh: '平均终止天数' })}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <tr>
                    <td className="py-2 pr-2 font-bold">{tx({ vi: `Nhìn mỗi ngày, dừng khi p < ${alpha}`, en: `Daily peek (stop if p < ${alpha})`, zh: `每日偷看（p < ${alpha} 即停）` })}</td>
                    <td className="py-2 px-2 text-right tabular-nums font-black text-rose-600">{fmtPct(study.fprPeek * 100, 1)}</td>
                    <td className="py-2 px-2 text-right tabular-nums">{fmtPct(study.powerPeek * 100, 1)}</td>
                    <td className="py-2 pl-2 text-right tabular-nums">{study.avgStopPeek.toFixed(1)}</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-2 font-bold">{tx({ vi: `Kiểm định một lần ở ngày ${study.fixedDay}`, en: `Single check on day ${study.fixedDay}`, zh: `第 ${study.fixedDay} 天单次检验` })}</td>
                    <td className="py-2 px-2 text-right tabular-nums font-black text-emerald-700">{fmtPct(study.fprFixed * 100, 1)}</td>
                    <td className="py-2 px-2 text-right tabular-nums">{fmtPct(study.powerFixed * 100, 1)}</td>
                    <td className="py-2 pl-2 text-right tabular-nums">{study.fixedDay}</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-2 font-bold">{tx({ vi: `Ranh giới tuần tự |z| ≥ ${study.boundaryC.toFixed(2)}·√(K/k)`, en: `Sequential |z| ≥ ${study.boundaryC.toFixed(2)}·√(K/k)`, zh: `序贯边界 |z| ≥ ${study.boundaryC.toFixed(2)}·√(K/k)` })}</td>
                    <td className="py-2 px-2 text-right tabular-nums font-black text-emerald-700">{fmtPct(study.fprSeq * 100, 1)}</td>
                    <td className="py-2 px-2 text-right tabular-nums">{fmtPct(study.powerSeq * 100, 1)}</td>
                    <td className="py-2 pl-2 text-right tabular-nums">{study.avgStopSeq.toFixed(1)}</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <XYChart
              title={tx({ vi: 'Tỷ lệ thí nghiệm A/A đã từng “có ý nghĩa” ít nhất một lần, theo số ngày nhìn trộm', en: 'Cumulative false-positive rate in A/A tests by peek day', zh: 'A/A 实验中累计假阳性率随偷看天数变化' })}
              series={[
                { name: tx({ vi: 'Nhìn mỗi ngày', en: 'Daily peek', zh: '每日偷看' }), color: '#e11d48', points: study.peekCurve.map((v, i) => ({ x: i + 1, y: v * 100 })) },
                { name: tx({ vi: `Mức α danh nghĩa ${alphaPct}%`, en: `Nominal α = ${alphaPct}%`, zh: `名义 α = ${alphaPct}%` }), color: '#059669', dashed: true, points: [{ x: 1, y: 5 }, { x: MAX_DAYS, y: 5 }] },
              ]}
              xLabel={tx({ vi: 'Ngày', en: 'Day', zh: '天数' })}
              yLabel="%"
              height={180}
            />
            <p className="text-[11px] text-ink-500 leading-relaxed">
              {tx({
                vi: `Ranh giới tuần tự đòi bằng chứng rất mạnh ở những ngày đầu và nới dần về cuối; hằng số c được hiệu chỉnh trên chính 1.000 thí nghiệm A/A để tỷ lệ dương tính giả còn đúng ${alphaPct}%. Đổi lại, nó cần nhiều dữ liệu hơn một chút so với kiểm định một lần nếu thí nghiệm chạy hết thời gian.`,
                en: `Sequential boundaries demand extreme early evidence and relax toward the end, calibrated to hold false positives at ${alphaPct}%.`,
                zh: `序贯边界在初期要求极强证据、后期逐步放宽，可将假阳性率严格控制在 ${alphaPct}%。`,
              })}
            </p>
          </>
        )}
      </section>
    </div>
  );
};
