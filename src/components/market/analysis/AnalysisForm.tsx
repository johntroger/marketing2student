import React from 'react';
import { Plus, X } from 'lucide-react';
import { useTranslation } from '../../../i18n';
import { formatNumber } from '../../../services/market/format';
import { POPULATION } from '../../../services/market/social';
import { ASSUMPTION_IDS, INDUSTRIES, SPREAD, type AgeId, type AnalysisInput, type AssumptionId, type Certainty, type GenderId, type GoalId, type IndustryId, type InputIssue, type SalesId } from '../../../services/market/analysis/model';
import type { LocalText } from '../../../services/market/ecommerce';
import { Panel } from '../MarketShell';
import { ageLabel, ASSUMPTION_HINT, ASSUMPTION_LABEL, CERTAINTY_LABEL, GENDER_LABEL, GOAL_LABEL, SALES_LABEL } from './labels';

const MAX_COMPETITORS = 5;
const control = 'w-full px-3 py-2 rounded-lg border bg-white text-sm text-ink-900 focus:outline-none focus:ring-2 focus:ring-brand-500';
const border = (bad?: boolean) => (bad ? 'border-rose-400' : 'border-slate-300');

const Field: React.FC<{ label: string; hint?: string; children: React.ReactNode }> = ({ label, hint, children }) => (
  <label className="block space-y-1.5">
    <span className="block text-xs font-bold text-ink-900">{label}</span>
    {children}
    {hint && <span className="block text-[11.5px] text-ink-500 leading-snug">{hint}</span>}
  </label>
);

const NumberInput: React.FC<{ value: number | null; onChange: (v: number) => void; bad?: boolean; label?: string; placeholder?: string }> = ({ value, onChange, bad, label, placeholder }) => (
  <input
    type="number"
    inputMode="decimal"
    step="any"
    className={`${control} ${border(bad)}`}
    value={value === null || !Number.isFinite(value) ? '' : value}
    onChange={(e) => onChange(e.target.value === '' ? NaN : Number(e.target.value))}
    aria-label={label}
    aria-invalid={bad || undefined}
    placeholder={placeholder}
  />
);

export const AnalysisForm: React.FC<{ value: AnalysisInput; onChange: (v: AnalysisInput) => void; issues: InputIssue[] }> = ({ value: v, onChange, issues }) => {
  const { tx } = useTranslation();
  const set = (patch: Partial<AnalysisInput>) => onChange({ ...v, ...patch });
  const setAssumption = (id: AssumptionId, patch: Partial<{ value: number; certainty: Certainty }>) =>
    set({ assumptions: { ...v.assumptions, [id]: { ...v.assumptions[id], ...patch } } });
  const setCompetitor = (k: number, patch: Partial<AnalysisInput['competitors'][number]>) => set({ competitors: v.competitors.map((c, j) => (j === k ? { ...c, ...patch } : c)) });
  const bad = (id: InputIssue) => issues.includes(id);
  const optional = (x: number) => (Number.isNaN(x) ? null : x);
  const options = (map: Record<string, LocalText>) =>
    Object.entries(map).map(([id, label]) => (
      <option key={id} value={id}>
        {tx(label)}
      </option>
    ));
  const million = (x: number) => (Number.isFinite(x) ? tx({ vi: `${formatNumber(x, 'vi', 1)} triệu đồng`, en: `VND ${formatNumber(x, 'en', 1)} million`, zh: `${formatNumber(x, 'zh', 1)} 百万越南盾` }) : undefined);

  return (
    <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 items-start">
      <Panel title={tx({ vi: '1. Sản phẩm và khách hàng', en: '1. Product and customers', zh: '1. 产品与客户' })}>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label={tx({ vi: 'Tên sản phẩm hoặc dịch vụ', en: 'Product or service name', zh: '产品或服务名称' })}>
            <input className={`${control} ${border()}`} maxLength={80} value={v.product} onChange={(e) => set({ product: e.target.value })} placeholder={tx({ vi: 'Ví dụ: serum vitamin C', en: 'Example: vitamin C serum', zh: '例如：维生素 C 精华' })} />
          </Field>
          <Field label={tx({ vi: 'Ngành', en: 'Industry', zh: '行业' })}>
            <select className={`${control} ${border()}`} value={v.industry} onChange={(e) => set({ industry: e.target.value as IndustryId })}>
              {INDUSTRIES.map((x) => (
                <option key={x.id} value={x.id}>
                  {tx(x.label)}
                </option>
              ))}
            </select>
          </Field>
          <Field label={tx({ vi: 'Kênh bán', en: 'Sales channel', zh: '销售渠道' })}>
            <select className={`${control} ${border()}`} value={v.sales} onChange={(e) => set({ sales: e.target.value as SalesId })}>{options(SALES_LABEL)}</select>
          </Field>
          <Field label={tx({ vi: 'Mục tiêu marketing', en: 'Marketing goal', zh: '营销目标' })}>
            <select className={`${control} ${border()}`} value={v.goal} onChange={(e) => set({ goal: e.target.value as GoalId })}>{options(GOAL_LABEL)}</select>
          </Field>
        </div>
        <fieldset className="space-y-1.5">
          <legend className="text-xs font-bold text-ink-900 mb-1.5">{tx({ vi: 'Nhóm tuổi khách hàng', en: 'Customer age groups', zh: '客户年龄段' })}</legend>
          <div className="flex flex-wrap gap-2">
            {(Object.keys(POPULATION.ages) as AgeId[]).map((id) => {
              const on = v.ages.includes(id);
              return (
                <label key={id} className={`px-3 py-2 rounded-lg border text-sm cursor-pointer focus-within:ring-2 focus-within:ring-brand-500 ${on ? 'border-brand-600 bg-brand-50 text-brand-700 font-bold' : `${border(bad('ages'))} text-ink-600`}`}>
                  <input type="checkbox" className="sr-only" checked={on} onChange={() => set({ ages: on ? v.ages.filter((x) => x !== id) : (Object.keys(POPULATION.ages) as AgeId[]).filter((x) => x === id || v.ages.includes(x)) })} />
                  {tx(ageLabel(id))}
                </label>
              );
            })}
          </div>
        </fieldset>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label={tx({ vi: 'Giới tính', en: 'Gender', zh: '性别' })}>
            <select className={`${control} ${border()}`} value={v.gender} onChange={(e) => set({ gender: e.target.value as GenderId })}>{options(GENDER_LABEL)}</select>
          </Field>
          <Field label={tx({ vi: 'Khu vực phục vụ được (%)', en: 'Area you can serve (%)', zh: '可服务区域（%）' })} hint={tx({ vi: '% khách mục tiêu cả nước bạn giao hàng hoặc phục vụ được', en: '% of target customers nationwide you can deliver to or serve', zh: '可配送或服务的全国目标客户比例' })}>
            <NumberInput value={v.region} bad={bad('region')} onChange={(region) => set({ region })} />
          </Field>
        </div>
      </Panel>

      <Panel title={tx({ vi: '2. Giá và chi phí', en: '2. Price and cost', zh: '2. 价格与成本' })}>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label={tx({ vi: 'Giá mỗi lần mua (đồng)', en: 'Price per purchase (VND)', zh: '每次购买金额（越南盾）' })} hint={Number.isFinite(v.price) ? tx({ vi: `${formatNumber(v.price, 'vi', 0)} đồng`, en: `VND ${formatNumber(v.price, 'en', 0)}`, zh: `${formatNumber(v.price, 'zh', 0)} 越南盾` }) : undefined}>
            <NumberInput value={v.price} bad={bad('price')} onChange={(price) => set({ price })} />
          </Field>
          <Field label={tx({ vi: 'Tăng trưởng doanh thu năm qua (%)', en: 'Your revenue growth last year (%)', zh: '去年营收增长（%）' })} hint={tx({ vi: 'Bỏ trống nếu mới bắt đầu', en: 'Leave blank if you are just starting', zh: '刚起步可留空' })}>
            <NumberInput value={v.growth} bad={bad('growth')} onChange={(x) => set({ growth: optional(x) })} />
          </Field>
          <Field label={tx({ vi: 'Ngân sách marketing một năm (triệu đồng)', en: 'Yearly marketing budget (million VND)', zh: '年度营销预算（百万越南盾）' })} hint={million(v.budgetM)}>
            <NumberInput value={v.budgetM} bad={bad('budget')} onChange={(budgetM) => set({ budgetM })} />
          </Field>
          <Field label={tx({ vi: 'Chi phí cố định một năm (triệu đồng)', en: 'Yearly fixed cost (million VND)', zh: '年度固定成本（百万越南盾）' })} hint={tx({ vi: 'Lương, mặt bằng, phần mềm', en: 'Salaries, rent, software', zh: '工资、租金、软件' })}>
            <NumberInput value={v.fixedM} bad={bad('budget')} onChange={(fixedM) => set({ fixedM })} />
          </Field>
        </div>
      </Panel>

      <Panel
        title={tx({ vi: '3. Bốn giả định quan trọng', en: '3. Four key assumptions', zh: '3. 四项关键假设' })}
        note={tx({ vi: 'Chọn mức chắc chắn thật lòng. Càng phỏng đoán, khoảng kết quả càng rộng.', en: 'Be honest about certainty. The more you guess, the wider the range of results.', zh: '请如实选择确定程度。越靠猜测，结果区间越宽。' })}
      >
        <div className="space-y-4">
          {ASSUMPTION_IDS.map((id) => (
            <div key={id} className="space-y-1.5">
              <div className="text-xs font-bold text-ink-900">
                {tx(ASSUMPTION_LABEL[id])}
                {id !== 'freq' && ' (%)'}
              </div>
              <div className="grid grid-cols-[2fr_3fr] sm:grid-cols-2 gap-2">
                <NumberInput value={v.assumptions[id].value} bad={bad(id)} label={tx(ASSUMPTION_LABEL[id])} onChange={(value) => setAssumption(id, { value })} />
                <select className={`${control} ${border()}`} aria-label={`${tx(ASSUMPTION_LABEL[id])}: ${tx({ vi: 'mức chắc chắn', en: 'certainty', zh: '确定程度' })}`} value={v.assumptions[id].certainty} onChange={(e) => setAssumption(id, { certainty: e.target.value as Certainty })}>
                  {(Object.keys(SPREAD) as Certainty[]).map((c) => (
                    <option key={c} value={c}>
                      {tx(CERTAINTY_LABEL[c])}
                    </option>
                  ))}
                </select>
              </div>
              <p className="text-[11.5px] text-ink-500 leading-snug">{tx(ASSUMPTION_HINT[id])}</p>
            </div>
          ))}
        </div>
      </Panel>

      <Panel title={tx({ vi: '4. Đối thủ và từ khóa (tùy chọn)', en: '4. Competitors and keywords (optional)', zh: '4. 竞争对手与关键词（选填）' })} note={tx({ vi: 'Lấy giá từ trang bán hàng của đối thủ. Không biết thị phần thì bỏ trống.', en: 'Take prices from competitors’ sales pages. Leave share blank if unknown.', zh: '价格取自竞争对手销售页。份额未知可留空。' })}>
        <div className="space-y-3">
          {v.competitors.map((c, k) => (
            <div key={k} className="grid grid-cols-[1fr_1fr_auto] sm:grid-cols-[1.4fr_1fr_1fr_auto] gap-2 items-center">
              <input className={`${control} ${border()} col-span-2 sm:col-span-1`} maxLength={60} value={c.name} onChange={(e) => setCompetitor(k, { name: e.target.value })} placeholder={tx({ vi: 'Tên đối thủ', en: 'Competitor', zh: '竞争对手' })} aria-label={`${tx({ vi: 'Tên đối thủ', en: 'Competitor name', zh: '竞争对手名称' })} ${k + 1}`} />
              <button type="button" onClick={() => set({ competitors: v.competitors.filter((_, j) => j !== k) })} aria-label={`${tx({ vi: 'Xóa đối thủ', en: 'Remove competitor', zh: '删除竞争对手' })} ${k + 1}`} className="p-2 rounded-lg text-ink-500 hover:text-rose-600 hover:bg-rose-50 sm:order-last">
                <X className="w-4 h-4" />
              </button>
              <NumberInput value={c.price} bad={bad('competitorPrice') && c.price !== null && !(c.price > 0)} label={`${tx({ vi: 'Giá đối thủ (đồng)', en: 'Competitor price (VND)', zh: '竞争对手价格（越南盾）' })} ${k + 1}`} placeholder={tx({ vi: 'Giá (đồng)', en: 'Price (VND)', zh: '价格（越南盾）' })} onChange={(x) => setCompetitor(k, { price: optional(x) })} />
              <NumberInput value={c.share} bad={bad('competitorShare')} label={`${tx({ vi: 'Thị phần đối thủ (%)', en: 'Competitor share (%)', zh: '竞争对手份额（%）' })} ${k + 1}`} placeholder={tx({ vi: 'Thị phần (%)', en: 'Share (%)', zh: '份额（%）' })} onChange={(x) => setCompetitor(k, { share: optional(x) })} />
            </div>
          ))}
          {v.competitors.length < MAX_COMPETITORS && (
            <button type="button" onClick={() => set({ competitors: [...v.competitors, { name: '', price: null, share: null }] })} className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-700 hover:underline">
              <Plus className="w-4 h-4" />
              {tx({ vi: 'Thêm đối thủ', en: 'Add a competitor', zh: '添加竞争对手' })}
            </button>
          )}
        </div>
        <Field label={tx({ vi: 'Từ khóa của ngành', en: 'Industry keywords', zh: '行业关键词' })} hint={tx({ vi: 'Cách nhau bằng dấu phẩy. Hệ thống dò trong danh sách từ khóa đang tăng 7 ngày gần nhất.', en: 'Separate with commas. They are matched against rising searches from the last 7 days.', zh: '用逗号分隔，系统将与最近 7 天上升关键词匹配。' })}>
          <input className={`${control} ${border()}`} maxLength={200} value={v.keywords} onChange={(e) => set({ keywords: e.target.value })} placeholder={tx({ vi: 'serum, kem chống nắng', en: 'serum, sunscreen', zh: '精华, 防晒霜' })} />
        </Field>
      </Panel>
    </div>
  );
};
