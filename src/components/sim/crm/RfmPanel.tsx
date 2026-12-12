import React from 'react';
import { Info, Users } from 'lucide-react';
import { CHANNELS, CHANNEL_IDS, SEGMENTS, type IndustryModel, type SegmentId } from '../../../services/crmRetention/presets';
import { QUADRANT_LABELS, type MonthOutcome, type SegmentPlan } from '../../../services/crmRetention/engine';
import { fmtM, fmtNum, fmtPct, fmtVnd } from '../budget/format';

const Row: React.FC<{ label: string; value: string; strong?: boolean; tone?: 'pos' | 'neg' | 'muted' }> = ({ label, value, strong, tone }) => (
  <div className="flex justify-between gap-2">
    <span className={tone === 'muted' ? 'text-ink-500' : 'text-ink-600'}>{label}</span>
    <span
      className={`tabular-nums ${strong ? 'font-black' : 'font-semibold'} ${
        tone === 'pos' ? 'text-emerald-700' : tone === 'neg' ? 'text-rose-600' : 'text-ink-900'
      }`}
    >
      {value}
    </span>
  </div>
);

export const RfmPanel: React.FC<{
  ind: IndustryModel;
  outcome: MonthOutcome;
  costMult: Partial<Record<string, number>>;
  onSegment: (s: SegmentId, patch: Partial<SegmentPlan>) => void;
}> = ({ ind, outcome, costMult, onSegment }) => {
  const o = outcome;
  const incMargin = o.rows.reduce((a, r) => a + r.incMarginM, 0);
  return (
    <div className="space-y-5">
      <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900 flex items-center gap-2">
            <Users className="w-4 h-4 text-brand-600" />
            Kịch bản cho 5 nhóm RFM ({fmtNum(o.activeCustomers)} khách đang hoạt động)
          </h3>
          <span className="text-[11px] text-ink-500">
            Biên đóng góp mỗi đơn {fmtVnd((ind.aovVnd * ind.marginPct) / 100)} ({ind.marginPct}% của {fmtVnd(ind.aovVnd)})
          </span>
        </div>

        <div className="space-y-3">
          {o.rows.map((r) => {
            const seg = SEGMENTS[r.id];
            const q = QUADRANT_LABELS[r.quadrant];
            const sp = r.plan;
            return (
              <div key={r.id} className="rounded-xl border border-slate-200 p-3.5 grid grid-cols-1 lg:grid-cols-12 gap-3">
                <div className="lg:col-span-3 space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: seg.color }} />
                    <span className="text-xs font-extrabold text-ink-900">{seg.titleVi}</span>
                  </div>
                  <div className="text-[10.5px] text-ink-500">
                    {seg.rfmVi} • {fmtNum(r.count)} khách
                  </div>
                  <div className="text-[10.5px] text-ink-600 leading-snug">{seg.descVi}</div>
                  <div className="text-[10.5px] text-ink-600">
                    Tự mua lại trong tháng: <b>{fmtPct(r.baseRate * 100, 1)}</b>
                  </div>
                  <span className={`inline-block mt-1 px-2 py-0.5 rounded-md text-[10.5px] font-bold ${q.cls}`} title={q.descVi}>
                    {q.titleVi}
                  </span>
                </div>

                <div className="lg:col-span-5 space-y-2.5">
                  <div className="grid grid-cols-5 gap-1 text-[10.5px] font-bold">
                    <button
                      type="button"
                      onClick={() => onSegment(r.id, { freq: 0 })}
                      className={`px-1 py-1.5 rounded-lg border ${sp.freq === 0 ? 'bg-ink-900 text-white border-ink-900' : 'border-slate-200 text-ink-700'}`}
                    >
                      Không gửi
                    </button>
                    {CHANNEL_IDS.map((c) => (
                      <button
                        key={c}
                        type="button"
                        onClick={() => onSegment(r.id, { channel: c, freq: sp.freq === 0 ? 2 : sp.freq })}
                        title={`${CHANNELS[c].descVi} Tới được ${fmtPct(ind.reach[c] * 100)} khách.`}
                        className={`px-1 py-1.5 rounded-lg border ${
                          sp.freq > 0 && sp.channel === c ? 'bg-brand-600 text-white border-brand-600' : 'border-slate-200 text-ink-700'
                        }`}
                      >
                        {CHANNELS[c].titleVi}
                      </button>
                    ))}
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <label className="block space-y-1">
                      <span className="flex justify-between text-[11px] font-semibold">
                        <span>Tần suất</span>
                        <span className="text-brand-600 tabular-nums">{sp.freq} tin/tháng</span>
                      </span>
                      <input
                        type="range"
                        min={0}
                        max={8}
                        value={sp.freq}
                        onChange={(e) => onSegment(r.id, { freq: Number(e.target.value) })}
                        className="w-full accent-brand-600"
                        aria-label={`Tần suất gửi cho ${seg.titleVi}`}
                      />
                      <span className="text-[10px] text-ink-500">Ngưỡng chịu đựng: {seg.comfortPerMonth} tin/tháng</span>
                    </label>
                    <label className="block space-y-1">
                      <span className="flex justify-between text-[11px] font-semibold">
                        <span>Voucher</span>
                        <span className="text-amber-600 tabular-nums">{sp.voucherPct}%</span>
                      </span>
                      <input
                        type="range"
                        min={0}
                        max={30}
                        step={5}
                        value={sp.voucherPct}
                        disabled={sp.freq === 0}
                        onChange={(e) => onSegment(r.id, { voucherPct: Number(e.target.value) })}
                        className="w-full accent-amber-500 disabled:opacity-40"
                        aria-label={`Voucher cho ${seg.titleVi}`}
                      />
                      <span className="text-[10px] text-ink-500">
                        {sp.freq > 0 ? `${fmtVnd(CHANNELS[sp.channel].costVnd * (costMult[sp.channel] ?? 1))}/tin • tới ${fmtPct(r.reachShare * 100)} nhóm` : 'Không gửi tin'}
                      </span>
                    </label>
                  </div>
                </div>

                <div className="lg:col-span-4 rounded-lg bg-slate-50 border border-slate-200 p-2.5 text-[11px] space-y-0.5">
                  <Row label="Tỷ lệ mua khi nhận tin" value={sp.freq > 0 ? `${fmtPct(r.treatedRate * 100, 1)} (${r.deltaPp >= 0 ? '+' : ''}${r.deltaPp.toFixed(1)} điểm)` : '–'} />
                  <Row label="Đơn tăng thêm" value={fmtNum(r.incBuyers)} />
                  <Row label="Biên từ đơn tăng thêm" value={fmtM(r.incMarginM, 1)} />
                  <Row label={`Voucher (trợ giá đơn sẵn có ${fmtM(r.subsidyM, 1)})`} value={`−${fmtM(r.voucherM, 1)}`} tone="muted" />
                  <Row label="Chi phí gửi tin" value={`−${fmtM(r.msgM, 1)}`} tone="muted" />
                  <Row label="Lãi tăng thêm" value={fmtM(r.incProfitM, 1)} strong tone={r.incProfitM >= 0 ? 'pos' : 'neg'} />
                  <Row
                    label="Chặn / hủy đăng ký"
                    value={sp.freq > 0 ? `${fmtPct(r.optOutRate * 100, 1)} (${fmtNum(r.optOuts)} khách)` : '–'}
                    tone={r.optOutRate > 0.03 ? 'neg' : undefined}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-2 text-xs">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900">Lãi tăng thêm của CRM tháng này</h3>
          <Row label="Biên đóng góp từ đơn tăng thêm" value={fmtM(incMargin, 1)} />
          <Row label="− Voucher đã dùng (cả đơn tăng thêm và đơn sẵn có)" value={fmtM(o.voucherM, 1)} tone="muted" />
          <Row label="− Chi phí gửi tin" value={fmtM(o.msgM, 1)} tone="muted" />
          <Row label="− Phí nền tảng automation" value={fmtM(o.automationM, 1)} tone="muted" />
          <div className="border-t border-slate-200 pt-1.5">
            <Row label="= Lãi tăng thêm so với không làm CRM" value={fmtM(o.incProfitM, 1)} strong tone={o.incProfitM >= 0 ? 'pos' : 'neg'} />
          </div>
          <p className="text-[11px] text-ink-500 leading-relaxed pt-1">
            Trong {fmtM(o.voucherM, 1)} voucher có {fmtM(o.subsidyM, 1)} ({fmtPct(o.voucherM > 0 ? (o.subsidyM / o.voucherM) * 100 : 0)}) rơi vào khách đằng nào cũng mua.
          </p>
        </div>
        <div className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-2 text-xs">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900">Báo cáo của công cụ CRM và thực tế</h3>
          <Row label="Doanh thu công cụ gán cho tin (last-touch 7 ngày)" value={fmtM(o.attributedRevenueM)} />
          <Row label="Doanh thu tăng thêm thật" value={fmtM(o.incRevenueM)} strong tone="pos" />
          <Row label="Tổng chi CRM (tin + voucher + nền tảng)" value={fmtM(o.msgM + o.voucherM + o.automationM, 1)} />
          <Row
            label="ROI công cụ báo cáo"
            value={o.msgM + o.voucherM + o.automationM > 0 ? `${(o.attributedRevenueM / (o.msgM + o.voucherM + o.automationM)).toFixed(1)}x` : '–'}
          />
          <Row
            label="ROI tăng thêm thật (doanh thu)"
            value={o.msgM + o.voucherM + o.automationM > 0 ? `${(o.incRevenueM / (o.msgM + o.voucherM + o.automationM)).toFixed(1)}x` : '–'}
            strong
          />
          <p className="text-[11px] text-ink-500 leading-relaxed pt-1 flex gap-1.5">
            <Info className="w-3.5 h-3.5 shrink-0 mt-0.5" />
            Công cụ gán mọi đơn của người đã nhận tin cho chiến dịch, kể cả khách đằng nào cũng mua. Chỉ nhóm đối chứng (holdout) mới cho biết phần tăng thêm thật: xem tab
            CLV & đo lường.
          </p>
        </div>
      </section>
    </div>
  );
};
