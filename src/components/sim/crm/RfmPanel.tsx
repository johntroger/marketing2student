import React from 'react';
import { Info, Users } from 'lucide-react';
import { CHANNELS, CHANNEL_IDS, SEGMENTS, type IndustryModel, type SegmentId } from '../../../services/crmRetention/presets';
import { QUADRANT_LABELS, type MonthOutcome, type SegmentPlan } from '../../../services/crmRetention/engine';
import { useTranslation } from '../../../i18n';
import { CRM_CHANNEL_TEXT, CRM_QUADRANT_TEXT, CRM_SEGMENT_TEXT } from '../simText';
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
  const { tx } = useTranslation();
  const o = outcome;
  const incMargin = o.rows.reduce((a, r) => a + r.incMarginM, 0);
  return (
    <div className="space-y-5">
      <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900 flex items-center gap-2">
            <Users className="w-4 h-4 text-brand-600" />
            {tx({ vi: `Kịch bản cho 5 nhóm RFM (${fmtNum(o.activeCustomers)} khách đang hoạt động)`, en: `Plan for 5 RFM segments (${fmtNum(o.activeCustomers)} active)`, zh: `5 大 RFM 分群触达方案（活跃 ${fmtNum(o.activeCustomers)} 人）` })}
          </h3>
          <span className="text-[11px] text-ink-500">
            {tx({ vi: 'Biên đóng góp mỗi đơn', en: 'Contribution/order', zh: '单均毛利贡献' })} {fmtVnd((ind.aovVnd * ind.marginPct) / 100)} ({ind.marginPct}% {tx({ vi: 'của', en: 'of', zh: '/' })} {fmtVnd(ind.aovVnd)})
          </span>
        </div>

        <div className="space-y-3">
          {o.rows.map((r) => {
            const seg = SEGMENTS[r.id];
            const st = CRM_SEGMENT_TEXT[r.id];
            const q = QUADRANT_LABELS[r.quadrant];
            const qt = CRM_QUADRANT_TEXT[r.quadrant];
            const sp = r.plan;
            return (
              <div key={r.id} className="rounded-xl border border-slate-200 p-3.5 grid grid-cols-1 lg:grid-cols-12 gap-3">
                <div className="lg:col-span-3 space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: seg.color }} />
                    <span className="text-xs font-extrabold text-ink-900">{st ? tx(st.title) : seg.titleVi}</span>
                  </div>
                  <div className="text-[10.5px] text-ink-500">
                    {st ? tx(st.rfm) : seg.rfmVi} • {fmtNum(r.count)} {tx({ vi: 'khách', en: 'customers', zh: '客户' })}
                  </div>
                  <div className="text-[10.5px] text-ink-600 leading-snug">{st ? tx(st.desc) : seg.descVi}</div>
                  <div className="text-[10.5px] text-ink-600">
                    {tx({ vi: 'Tự mua lại trong tháng:', en: 'Organic repurchase:', zh: '自然复购率：' })} <b>{fmtPct(r.baseRate * 100, 1)}</b>
                  </div>
                  <span className={`inline-block mt-1 px-2 py-0.5 rounded-md text-[10.5px] font-bold ${q.cls}`} title={qt ? tx(qt.desc) : q.descVi}>
                    {qt ? tx(qt.title) : q.titleVi}
                  </span>
                </div>

                <div className="lg:col-span-5 space-y-2.5">
                  <div className="grid grid-cols-5 gap-1 text-[10.5px] font-bold">
                    <button
                      type="button"
                      onClick={() => onSegment(r.id, { freq: 0 })}
                      className={`px-1 py-1.5 rounded-lg border ${sp.freq === 0 ? 'bg-ink-900 text-white border-ink-900' : 'border-slate-200 text-ink-700'}`}
                    >
                      {tx({ vi: 'Không gửi', en: 'Off', zh: '停发' })}
                    </button>
                    {CHANNEL_IDS.map((c) => (
                      <button
                        key={c}
                        type="button"
                        onClick={() => onSegment(r.id, { channel: c, freq: sp.freq === 0 ? 2 : sp.freq })}
                        title={`${CRM_CHANNEL_TEXT[c] ? tx(CRM_CHANNEL_TEXT[c].desc) : CHANNELS[c].descVi} (${fmtPct(ind.reach[c] * 100)})`}
                        className={`px-1 py-1.5 rounded-lg border ${
                          sp.freq > 0 && sp.channel === c ? 'bg-brand-600 text-white border-brand-600' : 'border-slate-200 text-ink-700'
                        }`}
                      >
                        {CRM_CHANNEL_TEXT[c] ? tx(CRM_CHANNEL_TEXT[c].title) : CHANNELS[c].titleVi}
                      </button>
                    ))}
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <label className="block space-y-1">
                      <span className="flex justify-between text-[11px] font-semibold">
                        <span>{tx({ vi: 'Tần suất', en: 'Freq.', zh: '频次' })}</span>
                        <span className="text-brand-600 tabular-nums">{sp.freq} {tx({ vi: 'tin/tháng', en: '/mo', zh: '次/月' })}</span>
                      </span>
                      <input
                        type="range"
                        min={0}
                        max={8}
                        value={sp.freq}
                        onChange={(e) => onSegment(r.id, { freq: Number(e.target.value) })}
                        className="w-full accent-brand-600"
                        aria-label={st ? tx(st.title) : seg.titleVi}
                      />
                      <span className="text-[10px] text-ink-500">{tx({ vi: `Ngưỡng chịu đựng: ${seg.comfortPerMonth} tin/tháng`, en: `Comfort cap: ${seg.comfortPerMonth}/mo`, zh: `耐受上限：${seg.comfortPerMonth} 次/月` })}</span>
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
                        aria-label="Voucher"
                      />
                      <span className="text-[10px] text-ink-500">
                        {sp.freq > 0
                          ? `${fmtVnd(CHANNELS[sp.channel].costVnd * (costMult[sp.channel] ?? 1))}/${tx({ vi: 'tin', en: 'msg', zh: '条' })} • ${fmtPct(r.reachShare * 100)}`
                          : tx({ vi: 'Không gửi tin', en: 'Paused', zh: '未发送' })}
                      </span>
                    </label>
                  </div>
                </div>

                <div className="lg:col-span-4 rounded-lg bg-slate-50 border border-slate-200 p-2.5 text-[11px] space-y-0.5">
                  <Row label={tx({ vi: 'Tỷ lệ mua khi nhận tin', en: 'Treated buy rate', zh: '触达后购买率' })} value={sp.freq > 0 ? `${fmtPct(r.treatedRate * 100, 1)} (${r.deltaPp >= 0 ? '+' : ''}${r.deltaPp.toFixed(1)} pp)` : '–'} />
                  <Row label={tx({ vi: 'Đơn tăng thêm', en: 'Incr. orders', zh: '增量订单' })} value={fmtNum(r.incBuyers)} />
                  <Row label={tx({ vi: 'Biên từ đơn tăng thêm', en: 'Incr. margin', zh: '增量毛利' })} value={fmtM(r.incMarginM, 1)} />
                  <Row label={tx({ vi: `Voucher (trợ giá đơn sẵn có ${fmtM(r.subsidyM, 1)})`, en: `Vouchers (subsidy ${fmtM(r.subsidyM, 1)})`, zh: `券成本（补贴老客 ${fmtM(r.subsidyM, 1)}）` })} value={`−${fmtM(r.voucherM, 1)}`} tone="muted" />
                  <Row label={tx({ vi: 'Chi phí gửi tin', en: 'Messaging cost', zh: '消息成本' })} value={`−${fmtM(r.msgM, 1)}`} tone="muted" />
                  <Row label={tx({ vi: 'Lãi tăng thêm', en: 'Incr. profit', zh: '增量利润' })} value={fmtM(r.incProfitM, 1)} strong tone={r.incProfitM >= 0 ? 'pos' : 'neg'} />
                  <Row
                    label={tx({ vi: 'Chặn / hủy đăng ký', en: 'Opt-out / blocks', zh: '退订/拉黑' })}
                    value={sp.freq > 0 ? `${fmtPct(r.optOutRate * 100, 1)} (${fmtNum(r.optOuts)})` : '–'}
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
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900">{tx({ vi: 'Lãi tăng thêm của CRM tháng này', en: 'Monthly incremental CRM profit', zh: '本月 CRM 增量利润汇总' })}</h3>
          <Row label={tx({ vi: 'Biên đóng góp từ đơn tăng thêm', en: 'Margin from incremental orders', zh: '增量订单毛利' })} value={fmtM(incMargin, 1)} />
          <Row label={tx({ vi: '− Voucher đã dùng (cả đơn tăng thêm và đơn sẵn có)', en: '− Vouchers redeemed (incr. + organic)', zh: '− 已用优惠券（含自然订单）' })} value={fmtM(o.voucherM, 1)} tone="muted" />
          <Row label={tx({ vi: '− Chi phí gửi tin', en: '− Messaging spend', zh: '− 消息发送费' })} value={fmtM(o.msgM, 1)} tone="muted" />
          <Row label={tx({ vi: '− Phí nền tảng automation', en: '− Automation platform fee', zh: '− 自动化平台月费' })} value={fmtM(o.automationM, 1)} tone="muted" />
          <div className="border-t border-slate-200 pt-1.5">
            <Row label={tx({ vi: '= Lãi tăng thêm so với không làm CRM', en: '= Net incremental profit vs. no CRM', zh: '= 对比无 CRM 净增利润' })} value={fmtM(o.incProfitM, 1)} strong tone={o.incProfitM >= 0 ? 'pos' : 'neg'} />
          </div>
          <p className="text-[11px] text-ink-500 leading-relaxed pt-1">
            {tx({
              vi: `Trong ${fmtM(o.voucherM, 1)} voucher có ${fmtM(o.subsidyM, 1)} (${fmtPct(o.voucherM > 0 ? (o.subsidyM / o.voucherM) * 100 : 0)}) rơi vào khách đằng nào cũng mua.`,
              en: `Out of ${fmtM(o.voucherM, 1)} in vouchers, ${fmtM(o.subsidyM, 1)} (${fmtPct(o.voucherM > 0 ? (o.subsidyM / o.voucherM) * 100 : 0)}) subsidized buyers who would have purchased anyway.`,
              zh: `在 ${fmtM(o.voucherM, 1)} 优惠券成本中，${fmtM(o.subsidyM, 1)}（${fmtPct(o.voucherM > 0 ? (o.subsidyM / o.voucherM) * 100 : 0)}）补贴了原本就会复购的客户。`,
            })}
          </p>
        </div>
        <div className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-2 text-xs">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900">{tx({ vi: 'Báo cáo của công cụ CRM và thực tế', en: 'CRM dashboard vs. reality', zh: 'CRM 后台报表 vs 真实增量' })}</h3>
          <Row label={tx({ vi: 'Doanh thu công cụ gán cho tin (last-touch 7 ngày)', en: 'Attributed revenue (7-day last-touch)', zh: '后台归因营收（7日末次点击）' })} value={fmtM(o.attributedRevenueM)} />
          <Row label={tx({ vi: 'Doanh thu tăng thêm thật', en: 'True incremental revenue', zh: '真实增量营收' })} value={fmtM(o.incRevenueM)} strong tone="pos" />
          <Row label={tx({ vi: 'Tổng chi CRM (tin + voucher + nền tảng)', en: 'Total CRM cost (msg + voucher + fee)', zh: 'CRM 总投入（消息+券+平台）' })} value={fmtM(o.msgM + o.voucherM + o.automationM, 1)} />
          <Row
            label={tx({ vi: 'ROI công cụ báo cáo', en: 'Reported ROI', zh: '后台表观 ROI' })}
            value={o.msgM + o.voucherM + o.automationM > 0 ? `${(o.attributedRevenueM / (o.msgM + o.voucherM + o.automationM)).toFixed(1)}x` : '–'}
          />
          <Row
            label={tx({ vi: 'ROI tăng thêm thật (doanh thu)', en: 'True incremental ROI', zh: '真实增量 ROI' })}
            value={o.msgM + o.voucherM + o.automationM > 0 ? `${(o.incRevenueM / (o.msgM + o.voucherM + o.automationM)).toFixed(1)}x` : '–'}
            strong
          />
          <p className="text-[11px] text-ink-500 leading-relaxed pt-1 flex gap-1.5">
            <Info className="w-3.5 h-3.5 shrink-0 mt-0.5" />
            {tx({
              vi: 'Công cụ gán mọi đơn của người đã nhận tin cho chiến dịch, kể cả khách đằng nào cũng mua. Chỉ nhóm đối chứng (holdout) mới cho biết phần tăng thêm thật: xem tab CLV & đo lường.',
              en: 'CRM tools credit every order from a reached customer, including organic buyers. Only a holdout group reveals true lift (see CLV & lift tab).',
              zh: '后台将所有收到消息客户的订单均记为自身功劳。唯有对照组 (holdout) 能验证真实增量（见 CLV 页）。',
            })}
          </p>
        </div>
      </section>
    </div>
  );
};
