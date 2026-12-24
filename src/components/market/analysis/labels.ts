import type { LocalText } from '../../../services/market/ecommerce';
import type { AgeId, AssumptionId, Certainty, GenderId, GoalId, InputIssue, SalesId } from '../../../services/market/analysis/model';

export const SALES_LABEL: Record<SalesId, LocalText> = {
  online: { vi: 'Bán online', en: 'Online', zh: '线上' },
  offline: { vi: 'Bán tại cửa hàng', en: 'In store', zh: '线下门店' },
  both: { vi: 'Cả hai', en: 'Both', zh: '线上与线下' },
};
export const GOAL_LABEL: Record<GoalId, LocalText> = {
  awareness: { vi: 'Tăng nhận biết', en: 'Build awareness', zh: '提升知名度' },
  sales: { vi: 'Tăng đơn hàng', en: 'Drive sales', zh: '提升销量' },
  leads: { vi: 'Thu khách hàng tiềm năng', en: 'Generate leads', zh: '获取潜在客户' },
  retention: { vi: 'Giữ chân khách cũ', en: 'Retain customers', zh: '留住老客户' },
};
export const GENDER_LABEL: Record<GenderId, LocalText> = {
  all: { vi: 'Mọi giới tính', en: 'All genders', zh: '不限性别' },
  female: { vi: 'Nữ', en: 'Female', zh: '女性' },
  male: { vi: 'Nam', en: 'Male', zh: '男性' },
};
export const ageLabel = (a: AgeId): LocalText =>
  a === '65+' ? { vi: 'Từ 65', en: '65+', zh: '65 岁以上' } : { vi: a, en: a, zh: `${a} 岁` };

export const CERTAINTY_LABEL: Record<Certainty, LocalText> = {
  measured: { vi: 'Đã đo (±10%)', en: 'Measured (±10%)', zh: '已测量（±10%）' },
  estimated: { vi: 'Ước tính (±30%)', en: 'Estimated (±30%)', zh: '估算（±30%）' },
  guess: { vi: 'Phỏng đoán (±60%)', en: 'Guess (±60%)', zh: '猜测（±60%）' },
};
export const ASSUMPTION_LABEL: Record<AssumptionId, LocalText> = {
  need: { vi: 'Tỷ lệ người có nhu cầu', en: 'Share of people with the need', zh: '有需求人群占比' },
  freq: { vi: 'Số lần mua mỗi năm', en: 'Purchases per year', zh: '每年购买次数' },
  share: { vi: 'Thị phần kỳ vọng năm đầu', en: 'Expected first-year share', zh: '首年预期份额' },
  margin: { vi: 'Tỷ lệ lãi gộp', en: 'Gross margin', zh: '毛利率' },
};
export const ASSUMPTION_HINT: Record<AssumptionId, LocalText> = {
  need: { vi: '% người trong nhóm tuổi đã chọn sẽ mua loại sản phẩm này', en: '% of the chosen age groups who buy this type of product', zh: '所选年龄段中会购买此类产品的比例' },
  freq: { vi: 'Trung bình một khách mua mấy lần trong năm', en: 'Average purchases per customer in a year', zh: '每位客户年均购买次数' },
  share: { vi: '% khách trong khu vực phục vụ sẽ chọn bạn', en: '% of customers in your area who choose you', zh: '服务区域内选择您的客户比例' },
  margin: { vi: '% giá bán còn lại sau giá vốn, phí sàn, giao hàng', en: '% of price left after product cost, platform fees and delivery', zh: '扣除成本、平台费与配送后的售价占比' },
};
export const ISSUE_LABEL: Record<InputIssue, LocalText> = {
  ages: { vi: 'Chọn ít nhất một nhóm tuổi.', en: 'Choose at least one age group.', zh: '请至少选择一个年龄段。' },
  region: { vi: 'Khu vực phục vụ phải từ trên 0 đến 100%.', en: 'Service area must be above 0 and up to 100%.', zh: '服务区域须大于 0 且不超过 100%。' },
  price: { vi: 'Giá bán phải từ 1.000 đồng.', en: 'Price must be at least VND 1,000.', zh: '售价须不低于 1,000 越南盾。' },
  need: { vi: 'Tỷ lệ có nhu cầu phải từ trên 0 đến 100%.', en: 'Share with the need must be above 0 and up to 100%.', zh: '需求占比须大于 0 且不超过 100%。' },
  freq: { vi: 'Số lần mua mỗi năm phải từ trên 0 đến 365.', en: 'Purchases per year must be above 0 and up to 365.', zh: '每年购买次数须大于 0 且不超过 365。' },
  share: { vi: 'Thị phần kỳ vọng phải từ trên 0 đến 100%.', en: 'Expected share must be above 0 and up to 100%.', zh: '预期份额须大于 0 且不超过 100%。' },
  margin: { vi: 'Tỷ lệ lãi gộp phải từ trên 0 đến 100%.', en: 'Gross margin must be above 0 and up to 100%.', zh: '毛利率须大于 0 且不超过 100%。' },
  budget: { vi: 'Ngân sách marketing phải lớn hơn 0; chi phí cố định không được âm.', en: 'Marketing budget must be above 0 and fixed cost cannot be negative.', zh: '营销预算须大于 0，固定成本不能为负。' },
  growth: { vi: 'Tăng trưởng doanh thu phải lớn hơn −100%.', en: 'Revenue growth must be above −100%.', zh: '营收增长须大于 −100%。' },
  competitorPrice: { vi: 'Giá của đối thủ phải lớn hơn 0.', en: 'Competitor prices must be above 0.', zh: '竞争对手价格须大于 0。' },
  competitorShare: { vi: 'Thị phần mỗi đối thủ phải lớn hơn 0 và tổng không quá 100%.', en: 'Each competitor share must be above 0 and the total at most 100%.', zh: '各竞争对手份额须大于 0，合计不超过 100%。' },
};
