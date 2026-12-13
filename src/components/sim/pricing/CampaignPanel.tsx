import React from 'react';
import { CalendarRange, Flag, Loader2, Lock, Play, Trophy } from 'lucide-react';
import { EVENT_MAP, type IndustryModel } from '../../../services/pricingPsych/presets';
import type { Outcome, Plan, PriceState } from '../../../services/pricingPsych/engine';
import { MONTHS, MONTH_LABELS, type CampaignResult, type CampaignSetup, type OraclePlan } from '../../../services/pricingPsych/campaign';
import { XYChart } from '../budget/charts';
import { fmtM, fmtPct } from '../budget/format';
import { fmtPrice } from '../pricing/format';

export interface PricingCampaignState {
  seed: number;
  noiseSeed: number;
  setup: CampaignSetup;
  plans: Plan[];
}

export interface PricingCampaignReport {
  expected: CampaignResult;
  realized: CampaignResult;
  oracle: OraclePlan;
  baseM: number;
  grade: string;
  score: number;
  rawScore: number;
  capped: boolean;
  rewardVne: number;
}

export const planSummary = (ind: IndustryModel, p: Plan) => {
  const parts = [p.prices.map((v) => fmtPrice(v)).join(' / ')];
  if (p.decoy.on) parts.push(`chim mồi ${fmtPrice(p.decoy.price)} đẩy ${ind.tiers[p.decoy.target].titleVi}`);
  if (p.anchor.on) parts.push(`mỏ neo ${fmtPrice(p.anchor.price)}`);
  parts.push(p.promoPct > 0 ? `giảm ${p.promoPct}%` : 'không giảm giá');
  return parts.join(' • ');
};

const avgRef = (ind: IndustryModel, s: PriceState) => s.ref.reduce((a, r, i) => a + r * ind.segments[i].size, 0) / ind.segments.reduce((a, x) => a + x.size, 0);

export const PricingCampaignPanel: React.FC<{
  ind: IndustryModel;
  campaign: PricingCampaignState | null;
  history: CampaignResult | null;
  preview: Outcome | null;
  monthState: PriceState | null;
  intelUnlocked: boolean;
  computing: boolean;
  report: PricingCampaignReport | null;
  onStart: () => void;
  onCommit: () => void;
}> = ({ ind, campaign, history, preview, monthState, intelUnlocked, computing, report, onStart, onCommit }) => {
  const mIndex = campaign ? campaign.plans.length : 0;
  const active = campaign !== null && mIndex < MONTHS;

  if (computing) {
    return (
      <div className="bg-white rounded-2xl shadow-soft border border-slate-200 p-8 flex items-center justify-center gap-2 text-sm font-semibold text-ink-700">
        <Loader2 className="w-4 h-4 animate-spin" /> Đang chạy 6 tháng và tính kế hoạch tham chiếu…
      </div>
    );
  }

  if (!active && !report) {
    return (
      <div className="bg-white rounded-2xl shadow-soft border border-slate-200 p-6 space-y-4">
        <h3 className="text-sm font-extrabold text-ink-900 flex items-center gap-2">
          <CalendarRange className="w-4 h-4 text-brand-600" />
          Chiến dịch tái cấu trúc giá 6 tháng: {ind.brandVi}
        </h3>
        <p className="text-xs text-ink-700 leading-relaxed">{ind.storyVi}</p>
        <ul className="text-xs text-ink-700 space-y-1.5 list-disc pl-5 leading-relaxed">
          <li>Mỗi tháng bạn đặt giá 3 gói, chim mồi, mỏ neo và mức giảm giá rồi bấm Chốt.</li>
          <li>
            Khách nhớ giá: giá tham chiếu tháng sau dịch về phía giá họ vừa trả (60%) và giá đối thủ (40%), mỗi tháng đi được 35% quãng đường. Bỏ khuyến mãi đột ngột khiến khách thấy
            như bị tăng giá.
          </li>
          <li>Mỗi tháng có một biến cố: chi phí tăng, đối thủ giảm giá, mùa cao điểm, mega sale, thuế GTGT, sức mua yếu. Chi phí, thuế và giá đối thủ giữ tác động tới cuối kỳ.</li>
          <li>
            Đối thủ ăn miếng trả miếng: nếu gói {ind.tiers[1].titleVi} của bạn rẻ hơn họ trên 7% trong khi bạn bán nhiều hơn, tháng sau họ giảm 7% (tối đa 25%). Bạn giữ giá thì họ
            nâng dần trở lại.
          </li>
          <li>
            Điểm = phần giá trị (lợi nhuận 6 tháng + giá trị vị thế giá cuối kỳ) bạn tạo thêm so với giữ nguyên bảng giá cũ, chia cho phần kế hoạch tham chiếu tạo được. Dùng nút gợi ý
            tối ưu trong phiên này thì hạng tối đa là B.
          </li>
        </ul>
        <button type="button" onClick={onStart} className="px-4 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold inline-flex items-center gap-1.5">
          <Play className="w-3.5 h-3.5" /> Khởi chạy chiến dịch (-20 VNE)
        </button>
      </div>
    );
  }

  if (active && campaign) {
    const ev = EVENT_MAP[campaign.setup.events[mIndex]];
    const lastReaction = history?.months[history.months.length - 1]?.reaction ?? null;
    return (
      <div className="space-y-5">
        <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-sm font-extrabold text-ink-900">
              {MONTH_LABELS[mIndex]} / {MONTHS}: {ev.titleVi}
            </h3>
            <button type="button" onClick={onCommit} className="px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold inline-flex items-center gap-1.5">
              <Flag className="w-3.5 h-3.5" />
              {mIndex < MONTHS - 1 ? `Chốt ${MONTH_LABELS[mIndex].toLowerCase()}` : 'Chốt tháng 6 và tổng kết'}
            </button>
          </div>
          <p className="text-xs text-ink-600 leading-relaxed">
            {ev.descVi} <i>{ev.lessonVi}</i>
          </p>
          {lastReaction && (
            <div className={`rounded-xl p-3 text-xs ${lastReaction.kind === 'cut' ? 'bg-rose-50 border border-rose-200 text-rose-900' : 'bg-emerald-50 border border-emerald-200 text-emerald-900'}`}>
              Sau tháng trước: {lastReaction.textVi}
            </div>
          )}
          {preview && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
              <div className="rounded-xl border border-slate-200 p-3">
                <div className="text-ink-500">Dự báo lợi nhuận tháng</div>
                <div className={`text-lg font-black tabular-nums ${preview.profitM >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>{fmtM(preview.profitM)}</div>
              </div>
              <div className="rounded-xl border border-slate-200 p-3">
                <div className="text-ink-500">Thị phần so với đối thủ</div>
                <div className="text-lg font-black tabular-nums">{fmtPct(preview.marketSharePct, 1)}</div>
              </div>
              <div className="rounded-xl border border-slate-200 p-3">
                <div className="text-ink-500">Giá tham chiếu trung bình</div>
                <div className="text-lg font-black tabular-nums">{monthState ? fmtPct(avgRef(ind, monthState) * 100) : '–'}</div>
                <div className="text-[10.5px] text-ink-500">so với giá khách quen trả trong ngành</div>
              </div>
              <div className="rounded-xl border border-slate-200 p-3">
                <div className="text-ink-500">Giá đối thủ</div>
                <div className="text-lg font-black tabular-nums">{fmtPrice(preview.rivalPaid)}</div>
              </div>
            </div>
          )}
          <div className="text-[11px] text-ink-500">
            Lịch biến cố:{' '}
            {campaign.setup.events.map((id, i) => (
              <span key={i} className={`mr-2 ${i === mIndex ? 'font-bold text-ink-900' : ''}`}>
                T{i + 1}: {i <= mIndex || intelUnlocked ? EVENT_MAP[id].titleVi : <Lock className="inline w-3 h-3" />}
              </span>
            ))}
            {!intelUnlocked && <span>(mua Nghiên cứu thị trường để xem trước)</span>}
          </div>
        </section>
        {history && history.months.length > 0 && (
          <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-3">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900">Kết quả thực tế các tháng đã chốt</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left [&_td]:whitespace-nowrap [&_th]:whitespace-nowrap min-w-[760px]">
                <thead>
                  <tr className="border-b border-slate-200 text-ink-500">
                    <th className="py-2 pr-2">Tháng</th>
                    <th className="py-2 px-2">Biến cố</th>
                    <th className="py-2 px-2">Bảng giá</th>
                    <th className="py-2 px-2 text-right">Giá tham chiếu TB</th>
                    <th className="py-2 px-2 text-right">Thị phần</th>
                    <th className="py-2 pl-2 text-right">Lợi nhuận</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {history.months.map((m) => (
                    <tr key={m.label}>
                      <td className="py-2 pr-2 font-bold">{m.label}</td>
                      <td className="py-2 px-2">{EVENT_MAP[m.eventId].titleVi}</td>
                      <td className="py-2 px-2 text-[11px] text-ink-600">{planSummary(ind, m.plan)}</td>
                      <td className="py-2 px-2 text-right tabular-nums">{fmtPct(avgRef(ind, m.stateStart) * 100)}</td>
                      <td className="py-2 px-2 text-right tabular-nums">{fmtPct(m.outcome.marketSharePct, 1)}</td>
                      <td className={`py-2 pl-2 text-right tabular-nums font-bold ${m.outcome.profitM >= 0 ? '' : 'text-rose-600'}`}>{fmtM(m.outcome.profitM)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}
      </div>
    );
  }

  if (!report) return null;
  const sm = report.expected.months;
  const om = report.oracle.result.months;
  let cs = 0;
  let co = 0;
  const cumStudent = sm.map((m, i) => ({ x: i + 1, y: (cs += m.outcome.profitM) }));
  const cumOracle = om.map((m, i) => ({ x: i + 1, y: (co += m.outcome.profitM) }));
  return (
    <div className="space-y-5">
      <section className="bg-white rounded-2xl shadow-soft border border-amber-200 p-5 space-y-3">
        <h3 className="text-sm font-extrabold text-ink-900 flex items-center gap-2">
          <Trophy className="w-4 h-4 text-amber-500" />
          Tổng kết chiến dịch: hạng {report.grade} ({report.score}/100)
          {report.rewardVne > 0 ? ` • +${report.rewardVne} VNE` : ''}
        </h3>
        {report.capped && (
          <p className="text-xs text-amber-800">
            Điểm gốc {report.rawScore}/100, giới hạn ở hạng B vì đã dùng gợi ý tối ưu trong phiên. Chơi lại mà không dùng gợi ý để được xếp hạng đầy đủ.
          </p>
        )}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="rounded-xl border border-slate-200 p-3">
            <div className="text-ink-500">Giá trị của bạn (lợi nhuận + vị thế cuối kỳ)</div>
            <div className="text-lg font-black tabular-nums text-brand-600">{fmtM(report.expected.valueM)}</div>
            <div className="text-[10.5px] text-ink-500">
              Vị thế cuối kỳ {fmtM(report.expected.terminalM)} • thực tế có nhiễu: {fmtM(report.realized.valueM)}
            </div>
          </div>
          <div className="rounded-xl border border-slate-200 p-3">
            <div className="text-ink-500">Kế hoạch tham chiếu</div>
            <div className="text-lg font-black tabular-nums text-emerald-600">{fmtM(report.oracle.result.valueM)}</div>
            <div className="text-[10.5px] text-ink-500">Vị thế cuối kỳ {fmtM(report.oracle.result.terminalM)}</div>
          </div>
          <div className="rounded-xl border border-slate-200 p-3">
            <div className="text-ink-500">Giữ nguyên bảng giá cũ</div>
            <div className="text-lg font-black tabular-nums text-ink-700">{fmtM(report.baseM)}</div>
          </div>
        </div>
        <XYChart
          title="Lợi nhuận tích lũy qua các tháng"
          series={[
            { name: 'Của bạn', color: '#2563eb', points: [{ x: 0, y: 0 }, ...cumStudent] },
            { name: 'Tham chiếu', color: '#059669', dashed: true, points: [{ x: 0, y: 0 }, ...cumOracle] },
          ]}
          xLabel="Tháng"
          yLabel="Triệu đ"
          zeroLine
          height={200}
        />
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left [&_td]:whitespace-nowrap [&_th]:whitespace-nowrap min-w-[860px]">
            <thead>
              <tr className="border-b border-slate-200 text-ink-500">
                <th className="py-2 pr-2">Tháng</th>
                <th className="py-2 px-2">Biến cố</th>
                <th className="py-2 px-2 text-right">Của bạn</th>
                <th className="py-2 px-2 text-right">Tham chiếu</th>
                <th className="py-2 pl-2">Tham chiếu đã làm gì</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {sm.map((m, i) => (
                <tr key={m.label}>
                  <td className="py-2 pr-2 font-bold">{m.label}</td>
                  <td className="py-2 px-2">{EVENT_MAP[m.eventId].titleVi}</td>
                  <td className="py-2 px-2 text-right tabular-nums">{fmtM(m.outcome.profitM)}</td>
                  <td className="py-2 px-2 text-right tabular-nums">{fmtM(om[i]?.outcome.profitM ?? 0)}</td>
                  <td className="py-2 pl-2 text-[11px] text-ink-600 !whitespace-normal min-w-[380px]">
                    {om[i] ? planSummary(ind, om[i].plan) : '–'}
                    {om[i]?.reaction ? ` (${om[i].reaction?.textVi})` : ''}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-[11px] text-ink-600 leading-relaxed">
          Kế hoạch tham chiếu biết trước mọi biến cố và tối ưu từng tháng theo giá trị cả chiến dịch. Đây là mốc mạnh nhưng không phải tối ưu tuyệt đối. Điểm tính trên kết quả không
          nhiễu để may rủi của thị trường không ảnh hưởng tới hạng.
        </p>
        <button
          type="button"
          onClick={onStart}
          className="px-4 py-2 rounded-xl border border-slate-200 hover:border-brand-500 text-xs font-bold text-ink-700 inline-flex items-center gap-1.5"
        >
          <Play className="w-3.5 h-3.5" /> Chơi lại chiến dịch mới (-20 VNE)
        </button>
      </section>
    </div>
  );
};
