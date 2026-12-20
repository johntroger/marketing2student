import React from 'react';
import { CalendarRange, Flag, Loader2, Lock, Play, Trophy } from 'lucide-react';
import { EVENT_MAP, PLATFORMS, SHOCK_MAP } from '../../../services/ecomLive/presets';
import type { Outcome, Plan } from '../../../services/ecomLive/engine';
import { WAVES, WAVE_EVENTS, WAVE_LABELS, type CampaignResult, type OraclePlan, type WaveResult } from '../../../services/ecomLive/campaign';
import { useTranslation } from '../../../i18n';
import { ECOM_LIVE_TEXT, ecomEventDesc, ecomEventTitle, ecomShockDesc, ecomShockLesson, ecomShockTitle } from '../simText';
import { XYChart } from '../budget/charts';
import { fmtM, fmtNum, fmtPct } from '../budget/format';

export interface EcomCampaignState {
  seed: number;
  noiseSeed: number;
  shocks: string[];
  decisions: Plan[];
}

export interface EcomCampaignReport {
  expected: CampaignResult;
  realized: CampaignResult;
  oracle: OraclePlan;
  zeroM: number;
  grade: string;
  score: number;
  rewardVne: number;
}

const WaveRow: React.FC<{ w: WaveResult }> = ({ w }) => (
  <tr>
    <td className="py-2 pr-2 font-bold">{w.label}</td>
    <td className="py-2 px-2">{SHOCK_MAP[w.shockId] ? ecomShockTitle(w.shockId, SHOCK_MAP[w.shockId].titleVi) : ''}</td>
    <td className="py-2 px-2 text-right tabular-nums">{fmtM(w.outcome.gmvM)}</td>
    <td className="py-2 px-2 text-right tabular-nums">{fmtPct(w.outcome.returnRate * 100, 1)}</td>
    <td className="py-2 px-2 text-right tabular-nums">{fmtNum(w.outcome.leftoverUnits)}</td>
    <td className="py-2 px-2 text-right tabular-nums">{w.outcome.nextState.rating.toFixed(2)}★</td>
    <td className={`py-2 pl-2 text-right tabular-nums font-bold ${w.outcome.profitM >= 0 ? 'text-emerald-700' : 'text-rose-600'}`}>{fmtM(w.outcome.profitM, 1)}</td>
  </tr>
);

export const EcomCampaignPanel: React.FC<{
  campaign: EcomCampaignState | null;
  history: CampaignResult | null;
  preview: Outcome | null;
  intelUnlocked: boolean;
  computing: boolean;
  report: EcomCampaignReport | null;
  onStart: () => void;
  onCommit: () => void;
}> = ({ campaign, history, preview, intelUnlocked, computing, report, onStart, onCommit }) => {
  const { tx } = useTranslation();
  const wIndex = campaign ? campaign.decisions.length : 0;
  const active = campaign !== null && wIndex < WAVES;

  const planSummary = (p: Plan) =>
    `${PLATFORMS[p.platform].shortVi} • ${tx({ vi: 'giảm', en: 'off', zh: '折' })} ${p.flashPct}%+${p.voucherPct}% • ${tx({ vi: 'QC', en: 'ads', zh: '广' })} ${fmtM(p.adsM)} • KOC ${p.affiliatePct}% • ${tx(ECOM_LIVE_TEXT[p.liveMode].title)}${
      p.liveMode === 'inhouse' ? ` ${p.liveHours}h` : ''
    } • ${tx({ vi: 'nhập', en: 'stock', zh: '备' })} ${fmtNum(p.stockUnits)}`;

  if (computing) {
    return (
      <div className="bg-white rounded-2xl shadow-soft border border-slate-200 p-8 flex items-center justify-center gap-2 text-sm font-semibold text-ink-700">
        <Loader2 className="w-4 h-4 animate-spin" /> {tx({ vi: 'Đang chạy 4 đợt sale và tính kế hoạch tham chiếu…', en: 'Simulating 4 sale waves & oracle plan…', zh: '正在模拟 4 波大促并计算参考方案…' })}
      </div>
    );
  }

  if (!active && !report) {
    return (
      <div className="bg-white rounded-2xl shadow-soft border border-slate-200 p-6 space-y-4">
        <h3 className="text-sm font-extrabold text-ink-900 flex items-center gap-2">
          <CalendarRange className="w-4 h-4 text-brand-600" />
          {tx({ vi: 'Mùa Mega Sale: 9.9 → 10.10 → 11.11 → 12.12', en: 'Mega Sale season: 9.9 → 10.10 → 11.11 → 12.12', zh: '大促赛季：9.9 → 10.10 → 11.11 → 12.12' })}
        </h3>
        <ul className="text-xs text-ink-700 space-y-1.5 list-disc pl-5 leading-relaxed">
          <li>{tx({ vi: 'Mỗi đợt bạn chọn sàn, mức giảm giá, quảng cáo, hoa hồng KOC, phương án livestream, mức đầu tư vận hành và số hàng nhập rồi bấm Chốt.', en: 'Each wave set platform, discounts, ads, KOC commission, livestream mode, ops level, and stock order, then lock it in.', zh: '每波选择平台、折扣、广告、达人佣金、直播方式、履约等级与备货量后锁定。' })}</li>
          <li>{tx({ vi: 'Mỗi đợt có một biến cố: sàn tăng phí, đối thủ phá giá, khủng hoảng KOL, thuật toán ưu tiên LIVE, nghẽn vận chuyển…', en: 'Each wave triggers a shock: fee hike, price war, KOL scandal, LIVE boost, or logistics jam.', zh: '每波伴随突发冲击：平台涨佣、砸价、达人翻车、直播扶持或物流拥堵。' })}</li>
          <li>{tx({ vi: 'Các đợt nối nhau: hàng thừa chuyển sang đợt sau (lưu kho 3%), tỷ lệ hoàn hủy kéo điểm đánh giá shop lên xuống, livestream tích lũy người theo dõi.', en: 'Waves connect: leftover rolls over (3% holding cost), returns shift shop rating, and live builds followers.', zh: '波次前后联动：余货结转（3% 仓储费）、退货影响评分、直播沉淀粉丝。' })}</li>
          <li>{tx({ vi: 'Sau 12.12 toàn bộ hàng tồn phải xả với giá bằng 50% giá vốn.', en: 'After 12.12 all remaining stock clears at 50% of COGS.', zh: '12.12 结束后所有余货按 50% 成本价清仓。' })}</li>
          <li>{tx({ vi: 'Điểm = phần lợi nhuận bạn tạo thêm so với “không làm khuyến mãi gì”, chia cho phần kế hoạch tham chiếu tạo được. Kết quả thực tế có cầu dao động ±15%.', en: 'Score = incremental profit over no-promo baseline ÷ oracle incremental profit. Realized demand fluctuates ±15%.', zh: '得分 = 对比无促销基线的增量利润 ÷ 参考方案增量利润。实际需求含 ±15% 波动。' })}</li>
        </ul>
        <button
          type="button"
          onClick={onStart}
          className="px-4 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold inline-flex items-center gap-1.5"
        >
          <Play className="w-3.5 h-3.5" /> {tx({ vi: 'Khởi chạy mùa sale', en: 'Start sale season', zh: '开启大促赛季' })}
        </button>
      </div>
    );
  }

  if (active && campaign) {
    const event = EVENT_MAP[WAVE_EVENTS[wIndex]];
    const shock = SHOCK_MAP[campaign.shocks[wIndex]];
    const lesson = ecomShockLesson(shock.id, shock.lessonVi);
    return (
      <div className="space-y-5">
        <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-sm font-extrabold text-ink-900">
              {WAVE_LABELS[wIndex]} / {WAVES}: {ecomShockTitle(shock.id, shock.titleVi)}
            </h3>
            <button
              type="button"
              onClick={onCommit}
              className="px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold inline-flex items-center gap-1.5"
            >
              <Flag className="w-3.5 h-3.5" />
              {wIndex < WAVES - 1 ? tx({ vi: `Chốt ${WAVE_LABELS[wIndex]}`, en: `Lock ${WAVE_LABELS[wIndex]}`, zh: `锁定 ${WAVE_LABELS[wIndex]}` }) : tx({ vi: 'Chốt 12.12 và tổng kết', en: 'Lock 12.12 & finish', zh: '锁定 12.12 并结算' })}
            </button>
          </div>
          <p className="text-xs text-ink-600 leading-relaxed">
            <b>{ecomEventTitle(event.id, event.titleVi)}:</b> {ecomEventDesc(event.id, event.descVi)} <b>{tx({ vi: 'Biến cố:', en: 'Shock:', zh: '冲击：' })}</b> {ecomShockDesc(shock.id, shock.descVi)} {lesson && <i>{lesson}</i>}
          </p>
          {preview && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
              <div className="rounded-xl border border-slate-200 p-3">
                <div className="text-ink-500">{tx({ vi: 'Dự báo lợi nhuận đợt', en: 'Projected wave profit', zh: '本波预计利润' })}</div>
                <div className={`text-lg font-black tabular-nums ${preview.profitM >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>{fmtM(preview.profitM, 1)}</div>
              </div>
              <div className="rounded-xl border border-slate-200 p-3">
                <div className="text-ink-500">{tx({ vi: 'GMV dự báo', en: 'Projected GMV', zh: '预计 GMV' })}</div>
                <div className="text-lg font-black tabular-nums">{fmtM(preview.gmvM)}</div>
              </div>
              <div className="rounded-xl border border-slate-200 p-3">
                <div className="text-ink-500">{tx({ vi: 'Hàng có sẵn / cầu kỳ vọng', en: 'Available / exp. demand', zh: '可用库存 / 预期需求' })}</div>
                <div className="text-lg font-black tabular-nums">
                  {fmtNum(preview.availableUnits)} / {fmtNum(preview.demandUnits)}
                </div>
              </div>
              <div className="rounded-xl border border-slate-200 p-3">
                <div className="text-ink-500">{tx({ vi: 'Điểm shop đầu đợt', en: 'Shop rating', zh: '期初店铺评分' })}</div>
                <div className="text-lg font-black tabular-nums">{(history?.finalState.rating ?? 4.7).toFixed(2)}★</div>
              </div>
            </div>
          )}
          <div className="text-[11px] text-ink-500">
            {tx({ vi: 'Lịch biến cố:', en: 'Shock schedule:', zh: '冲击日历：' })}{' '}
            {campaign.shocks.map((id, i) => (
              <span key={i} className={`mr-2 ${i === wIndex ? 'font-bold text-ink-900' : ''}`}>
                {WAVE_LABELS[i]}: {i <= wIndex || intelUnlocked ? ecomShockTitle(id, SHOCK_MAP[id].titleVi) : <Lock className="inline w-3 h-3" />}
              </span>
            ))}
            {!intelUnlocked && <span>{tx({ vi: '(mở Nghiên cứu thị trường để xem trước; chiến dịch sẽ bị trừ chi phí nghiên cứu)', en: '(unlock Market Research to peek ahead; billed to season)', zh: '（解锁市场调研可提前查看，赛季将扣除调研费）' })}</span>}
          </div>
        </section>
        {history && history.waves.length > 0 && (
          <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 space-y-3">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-900">{tx({ vi: 'Kết quả thực tế các đợt đã chốt', en: 'Completed waves', zh: '已完成波次实绩' })}</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left [&_td]:whitespace-nowrap [&_th]:whitespace-nowrap min-w-[620px]">
                <thead>
                  <tr className="border-b border-slate-200 text-ink-500">
                    <th className="py-2 pr-2">{tx({ vi: 'Đợt', en: 'Wave', zh: '波次' })}</th>
                    <th className="py-2 px-2">{tx({ vi: 'Biến cố', en: 'Shock', zh: '冲击' })}</th>
                    <th className="py-2 px-2 text-right">GMV</th>
                    <th className="py-2 px-2 text-right">{tx({ vi: 'Hoàn hủy', en: 'Returns', zh: '退货率' })}</th>
                    <th className="py-2 px-2 text-right">{tx({ vi: 'Tồn chuyển đợt sau', en: 'Carry-over', zh: '结转库存' })}</th>
                    <th className="py-2 px-2 text-right">{tx({ vi: 'Điểm shop', en: 'Rating', zh: '评分' })}</th>
                    <th className="py-2 pl-2 text-right">{tx({ vi: 'Lợi nhuận', en: 'Profit', zh: '利润' })}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {history.waves.map((w) => (
                    <WaveRow key={w.label} w={w} />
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
  const sw = report.expected.waves;
  const ow = report.oracle.result.waves;
  let cs = 0;
  let co = 0;
  const cumStudent = sw.map((w, i) => ({ x: i + 1, y: (cs += w.outcome.profitM) }));
  const cumOracle = ow.map((w, i) => ({ x: i + 1, y: (co += w.outcome.profitM) }));
  return (
    <div className="space-y-5">
      <section className="bg-white rounded-2xl shadow-soft border border-amber-200 p-5 space-y-3">
        <h3 className="text-sm font-extrabold text-ink-900 flex items-center gap-2">
          <Trophy className="w-4 h-4 text-amber-500" />
          {tx({ vi: `Tổng kết mùa sale: hạng ${report.grade} (${report.score}/100)`, en: `Season summary: Grade ${report.grade} (${report.score}/100)`, zh: `赛季总结：评级 ${report.grade}（${report.score}/100）` })}
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="rounded-xl border border-slate-200 p-3">
            <div className="text-ink-500">{tx({ vi: 'Lợi nhuận của bạn (4 đợt, sau xả kho)', en: 'Your profit (4 waves, net of clearance)', zh: '你的利润（4 波，扣清仓）' })}</div>
            <div className="text-lg font-black tabular-nums text-brand-600">{fmtM(report.expected.totalM)}</div>
            <div className="text-[10.5px] text-ink-500">
              GMV {fmtM(report.expected.gmvM)} • {tx({ vi: 'thực tế có nhiễu:', en: 'realized (w/ noise):', zh: '含波动实际：' })} {fmtM(report.realized.totalM)}
            </div>
          </div>
          <div className="rounded-xl border border-slate-200 p-3">
            <div className="text-ink-500">{tx({ vi: 'Kế hoạch tham chiếu', en: 'Oracle benchmark', zh: '参考最优方案' })}</div>
            <div className="text-lg font-black tabular-nums text-emerald-600">{fmtM(report.oracle.result.totalM)}</div>
            <div className="text-[10.5px] text-ink-500">GMV {fmtM(report.oracle.result.gmvM)}</div>
          </div>
          <div className="rounded-xl border border-slate-200 p-3">
            <div className="text-ink-500">{tx({ vi: 'Không khuyến mãi, không quảng cáo', en: 'No promo, no ads', zh: '零促销零广告基线' })}</div>
            <div className="text-lg font-black tabular-nums text-ink-700">{fmtM(report.zeroM)}</div>
          </div>
        </div>
        <XYChart
          title={tx({ vi: 'Lợi nhuận tích lũy qua các đợt', en: 'Cumulative profit across waves', zh: '各波累计利润曲线' })}
          series={[
            { name: tx({ vi: 'Của bạn', en: 'Yours', zh: '你的方案' }), color: '#2563eb', points: [{ x: 0, y: 0 }, ...cumStudent] },
            { name: tx({ vi: 'Tham chiếu', en: 'Oracle', zh: '参考最优' }), color: '#059669', dashed: true, points: [{ x: 0, y: 0 }, ...cumOracle] },
          ]}
          xLabel={tx({ vi: 'Đợt', en: 'Wave', zh: '波次' })}
          yLabel={tx({ vi: 'Triệu đ', en: 'M VND', zh: 'M VND' })}
          height={200}
        />
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left [&_td]:whitespace-nowrap [&_th]:whitespace-nowrap min-w-[720px]">
            <thead>
              <tr className="border-b border-slate-200 text-ink-500">
                <th className="py-2 pr-2">{tx({ vi: 'Đợt', en: 'Wave', zh: '波次' })}</th>
                <th className="py-2 px-2">{tx({ vi: 'Biến cố', en: 'Shock', zh: '冲击' })}</th>
                <th className="py-2 px-2 text-right">{tx({ vi: 'Của bạn', en: 'Yours', zh: '你的利润' })}</th>
                <th className="py-2 px-2 text-right">{tx({ vi: 'Tham chiếu', en: 'Oracle', zh: '参考' })}</th>
                <th className="py-2 pl-2">{tx({ vi: 'Tham chiếu đã làm gì', en: 'Oracle strategy', zh: '参考方案配置' })}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {sw.map((w, i) => (
                <tr key={w.label}>
                  <td className="py-2 pr-2 font-bold">{w.label}</td>
                  <td className="py-2 px-2">{SHOCK_MAP[w.shockId] ? ecomShockTitle(w.shockId, SHOCK_MAP[w.shockId].titleVi) : ''}</td>
                  <td className="py-2 px-2 text-right tabular-nums">{fmtM(w.outcome.profitM, 1)}</td>
                  <td className="py-2 px-2 text-right tabular-nums">{fmtM(ow[i]?.outcome.profitM ?? 0, 1)}</td>
                  <td className="py-2 pl-2 text-[11px] text-ink-600">{ow[i] ? planSummary(ow[i].plan) : '–'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-[11px] text-ink-600 leading-relaxed">
          {tx({
            vi: 'Kế hoạch tham chiếu tối ưu từng đòn bẩy ở đầu mỗi đợt khi đã biết biến cố, rồi tinh chỉnh theo lợi nhuận cả mùa (tồn kho, điểm shop, người theo dõi). Đây là mốc mạnh nhưng không phải tối ưu tuyệt đối: bạn có thể vượt nó.',
            en: 'The oracle optimizes levers at each wave knowing the shock, tuned across full-season inventory, rating, and followers. It is a strong benchmark, not unbeatable.',
            zh: '参考方案在已知冲击下逐波优化各项杠杆，并兼顾整季库存、评分与粉丝积累。它是高基准但仍有超越空间。',
          })}
        </p>
        <button
          type="button"
          onClick={onStart}
          className="px-4 py-2 rounded-xl border border-slate-200 hover:border-brand-500 text-xs font-bold text-ink-700 inline-flex items-center gap-1.5"
        >
          <Play className="w-3.5 h-3.5" /> {tx({ vi: 'Chơi lại mùa sale mới', en: 'Play another season', zh: '重开新赛季' })}
        </button>
      </section>
    </div>
  );
};
