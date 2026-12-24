/**
 * Phân loại từ khóa đang tăng theo chủ đề và mức an toàn cho thương hiệu, bằng từ điển, chạy trên trình duyệt.
 * Đây là gợi ý tự động: trang luôn nhắc người dùng đọc tin trước khi dùng.
 */
import type { LocalText } from './ecommerce';
import type { TrendItem } from './searchTrends';

export type TopicId =
  | 'accident' | 'lottery' | 'sports' | 'weather' | 'festival' | 'money' | 'education' | 'law'
  | 'health' | 'travel' | 'tech' | 'shopping' | 'entertainment' | 'world' | 'other';
export type Safety = 'ok' | 'care' | 'avoid';

interface Topic {
  id: TopicId;
  label: LocalText;
  safety: Safety;
  angle: LocalText;
  terms: string[];
}

/** Thứ tự là độ ưu tiên khi hai chủ đề bằng điểm. */
export const TOPICS: Topic[] = [
  {
    id: 'accident',
    label: { vi: 'Tai nạn, vụ án, chiến sự', en: 'Accidents, crime, conflict', zh: '事故、案件与冲突' },
    safety: 'avoid',
    angle: { vi: 'Không dùng để bán hàng. Nếu thương hiệu liên quan trực tiếp, chỉ đăng thông tin hữu ích đã kiểm chứng.', en: 'Do not use it to sell. If your brand is directly involved, publish only verified, helpful information.', zh: '不要借此营销。若品牌直接相关，仅发布经核实的有用信息。' },
    terms: ['tai nạn', 'tử vong', 'thiệt mạng', 'qua đời', 'đột ngột qua đời', 'tang lễ', 'cháy lớn', 'hỏa hoạn', 'vụ cháy', 'động đất', 'vụ sập', 'bị sập', 'lũ quét', 'sạt lở', 'mất tích', 'giết người', 'sát hại', 'vụ án', 'án mạng', 'khởi tố', 'bắt giữ', 'bị bắt', 'tạm giam', 'truy nã', 'lừa đảo', 'ma túy', 'vụ cướp', 'cướp giật', 'hành hung', 'bạo hành', 'xâm hại', 'tên lửa', 'không kích', 'chiến sự', 'vụ tấn công', 'nổ súng', 'đánh bom', 'tử hình', 'nạn nhân', 'cầu lửa', 'tử nạn', 'đuối nước'],
  },
  {
    id: 'lottery',
    label: { vi: 'Xổ số, cá cược', en: 'Lottery and betting', zh: '彩票与博彩' },
    safety: 'avoid',
    angle: { vi: 'Tránh gắn thương hiệu với xổ số, cá cược; nhiều nền tảng quảng cáo cũng hạn chế nội dung này.', en: 'Avoid linking your brand to lotteries or betting; many ad platforms restrict it too.', zh: '避免将品牌与彩票、博彩关联；许多广告平台也限制此类内容。' },
    terms: ['xsmb', 'xsmn', 'xsmt', 'xstn', 'xstp', 'xshcm', 'xsdn', 'xổ số', 'kết quả xổ số', 'vietlott', 'cá cược', 'kèo nhà cái', 'tỷ lệ kèo', 'soi kèo', 'lô đề', 'nhà cái'],
  },
  {
    id: 'sports',
    label: { vi: 'Thể thao', en: 'Sports', zh: '体育' },
    safety: 'ok',
    angle: { vi: 'Hỏi dự đoán tỷ số, bình luận sau trận, ưu đãi theo giờ đá. Không dùng logo, hình ảnh giải đấu khi chưa có quyền.', en: 'Score predictions, post-match talk, match-time offers. Do not use league logos or images without rights.', zh: '比分预测、赛后讨论、比赛时段优惠。未获授权勿用赛事标志或图片。' },
    terms: ['bóng đá', 'đấu với', 'vs', 'fc', 'u23', 'u22', 'u20', 'u17', 'v league', 'v-league', 'ngoại hạng anh', 'premier league', 'champions league', 'europa league', 'la liga', 'serie a', 'bundesliga', 'ligue 1', 'world cup', 'asean cup', 'aff cup', 'sea games', 'asian cup', 'cúp c1', 'trực tiếp bóng đá', 'lịch thi đấu', 'bảng xếp hạng', 'huấn luyện viên', 'hlv', 'tiền đạo', 'tiền vệ', 'thủ môn', 'trận đấu', 'bàn thắng', 'chung kết', 'bán kết', 'đội tuyển', 'tennis', 'pickleball', 'cầu lông', 'bóng chuyền', 'nba', 'ufc', 'f1', 'marathon', 'man utd', 'manchester', 'arsenal', 'liverpool', 'chelsea', 'barcelona', 'barca', 'real madrid', 'psg', 'juventus', 'al nassr', 'al-nassr', 'ronaldo', 'messi', 'atp', 'wta', 'cầu thủ'],
  },
  {
    id: 'weather',
    label: { vi: 'Thời tiết', en: 'Weather', zh: '天气' },
    safety: 'ok',
    angle: { vi: 'Nhắc khách chuẩn bị, gợi ý sản phẩm theo thời tiết, báo thay đổi giao hàng. Khi có bão lũ gây thiệt hại thì dừng nội dung bán hàng.', en: 'Help customers prepare, suggest weather-fit products, announce delivery changes. Pause selling content if storms cause damage.', zh: '提醒顾客做好准备、推荐应季产品、通知配送变化。若灾害造成损失，应暂停促销内容。' },
    terms: ['thời tiết', 'mưa', 'mưa lớn', 'không khí lạnh', 'rét', 'rét đậm', 'nắng nóng', 'bão', 'áp thấp', 'nhiệt độ', 'dự báo thời tiết', 'gió mùa', 'mưa dông', 'triều cường', 'ngập', 'sương mù', 'aqi', 'chất lượng không khí'],
  },
  {
    id: 'festival',
    label: { vi: 'Lễ, tết, sự kiện', en: 'Holidays and events', zh: '节日与活动' },
    safety: 'ok',
    angle: { vi: 'Gợi ý quà, mẫu lời chúc, lịch nghỉ, combo dịp lễ. Đăng sớm vì lượt tìm giảm nhanh sau ngày lễ.', en: 'Gift ideas, greeting templates, holiday schedules, bundles. Publish early, since searches fall fast afterwards.', zh: '送礼建议、祝福语模板、放假安排、节日套装。尽早发布，节后搜索会迅速回落。' },
    terms: ['tết', 'giáng sinh', 'noel', 'christmas', 'merry christmas', 'lời chúc', 'năm mới', 'happy new year', 'giao thừa', 'lịch nghỉ', 'nghỉ lễ', 'nghỉ tết', 'trung thu', 'valentine', 'halloween', 'vu lan', 'thần tài', 'quốc khánh', 'ngày nhà giáo', 'phụ nữ việt nam', 'quốc tế phụ nữ', 'quốc tế thiếu nhi', 'lễ hội', 'pháo hoa', 'countdown', 'đông chí', 'giỗ tổ', 'đinh mùi', 'lịch âm', 'giải phóng miền nam', 'black friday'],
  },
  {
    id: 'money',
    label: { vi: 'Giá cả, tiền bạc', en: 'Prices and money', zh: '物价与理财' },
    safety: 'ok',
    angle: { vi: 'Giải thích giá thay đổi ảnh hưởng gì tới người mua, mẹo tiết kiệm, so sánh chi phí. Dẫn nguồn và ghi ngày của con số.', en: 'Explain what the price change means for buyers, saving tips, cost comparisons. Cite the source and date of each figure.', zh: '解读价格变化对消费者的影响、省钱技巧、成本对比。注明数据来源与日期。' },
    terms: ['giá vàng', 'giá xăng', 'xăng', 'xăng dầu', 'giá bạc', 'vàng', 'sjc', 'tỷ giá', 'lãi suất', 'ngân hàng', 'chuyển khoản', 'chứng khoán', 'cổ phiếu', 'vn-index', 'vnindex', 'bitcoin', 'crypto', 'thuế', 'lương hưu', 'lương tối thiểu', 'lương cơ sở', 'tiền lương', 'thưởng tết', 'trợ cấp', 'giá điện', 'giá cà phê', 'giá heo', 'bất động sản', 'nhà ở xã hội', 'giá nhà', 'vay', 'tiền điện', 'usd', 'hóa đơn điện tử'],
  },
  {
    id: 'education',
    label: { vi: 'Giáo dục, thi cử', en: 'Education and exams', zh: '教育与考试' },
    safety: 'ok',
    angle: { vi: 'Bài hướng dẫn, mốc thời gian, tài liệu miễn phí. Kiểm tra thông tin tuyển sinh, thi cử từ cơ quan chính thức.', en: 'Guides, key dates, free materials. Check admission and exam details with the official authority.', zh: '指南、关键日期、免费资料。招生与考试信息须以官方为准。' },
    terms: ['tuyển sinh', 'điểm chuẩn', 'điểm thi', 'đề thi', 'thi thpt', 'thi tốt nghiệp', 'thi học kỳ', 'học kỳ', 'thi lớp 10', 'đại học', 'học sinh', 'sinh viên', 'học bổng', 'học phí', 'giáo viên', 'giáo sư', 'phó giáo sư', 'bộ giáo dục', 'ioe', 'violympic', 'ielts', 'toeic', 'hsk', 'azota', 'sách giáo khoa', 'khai giảng', 'đánh giá năng lực', 'luyện thi'],
  },
  {
    id: 'law',
    label: { vi: 'Chính sách, hành chính', en: 'Policy and public services', zh: '政策与公共服务' },
    safety: 'care',
    angle: { vi: 'Chỉ làm khi liên quan tới khách hàng: tóm tắt quy định, ai bị ảnh hưởng, cần làm gì. Dẫn văn bản gốc, tránh bình luận chính trị.', en: 'Use only when it affects your customers: what changes, who is affected, what to do. Cite the original text and avoid political comment.', zh: '仅在影响客户时使用：变化内容、受影响人群、应对方法。引用原文，避免政治评论。' },
    terms: ['luật', 'nghị định', 'thông tư', 'quốc hội', 'chính phủ', 'thủ tướng', 'chủ tịch', 'bộ trưởng', 'thanh tra', 'vi phạm', 'tịch thu', 'sáp nhập', 'căn cước', 'cccd', 'vneid', 'giấy phép lái xe', 'phạt nguội', 'csgt', 'sổ đỏ', 'quyền sử dụng đất', 'bảo hiểm xã hội', 'bhxh', 'công an', 'tòa án', 'đại hội', 'bầu cử', 'tổng bí thư', 'hộ chiếu', 'dịch vụ công'],
  },
  {
    id: 'health',
    label: { vi: 'Sức khỏe', en: 'Health', zh: '健康' },
    safety: 'care',
    angle: { vi: 'Chỉ chia sẻ kiến thức từ nguồn y tế chính thức, không hứa công dụng. Quảng cáo thực phẩm chức năng, thuốc có quy định riêng.', en: 'Share only information from official medical sources and promise no effects. Supplements and medicines have their own ad rules.', zh: '仅分享官方医疗信息，不承诺功效。保健品与药品广告另有规定。' },
    terms: ['bệnh', 'bệnh viện', 'dịch bệnh', 'ổ dịch', 'cúm', 'sốt xuất huyết', 'covid', 'vaccine', 'vắc xin', 'ung thư', 'đột quỵ', 'thuốc', 'bác sĩ', 'ngộ độc', 'sức khỏe', 'bộ y tế', 'triệu chứng', 'virus', 'tay chân miệng', 'thực phẩm chức năng'],
  },
  {
    id: 'travel',
    label: { vi: 'Du lịch, đi lại', en: 'Travel and transport', zh: '旅游与出行' },
    safety: 'ok',
    angle: { vi: 'Lịch trình, chi phí, mẹo đặt vé sớm, địa điểm gần đó. Cập nhật giờ và giá trước khi đăng.', en: 'Itineraries, costs, early booking tips, places nearby. Check times and prices before posting.', zh: '行程、费用、提前订票技巧、周边地点。发布前核对时间与价格。' },
    terms: ['du lịch', 'vé tàu', 'vé máy bay', 'sân bay', 'sân bay long thành', 'vietnam airlines', 'vietjet', 'metro', 'đường sắt', 'cao tốc', 'khách sạn', 'phú quốc', 'đà lạt', 'sa pa', 'sapa', 'hạ long', 'hội an', 'nha trang', 'tour', 'visa', 'bãi biển', 'xe buýt', 'cầu thăng long', 'kẹt xe', 'ùn tắc'],
  },
  {
    id: 'tech',
    label: { vi: 'Công nghệ', en: 'Technology', zh: '科技' },
    safety: 'ok',
    angle: { vi: 'Hướng dẫn dùng nhanh, so sánh, cách áp dụng cho công việc. Tự thử trước khi khuyên người khác.', en: 'Quick how-tos, comparisons, uses at work. Try it yourself before recommending.', zh: '快速教程、对比、工作应用。先亲自试用再推荐。' },
    terms: ['iphone', 'ios', 'apple', 'samsung', 'galaxy', 'xiaomi', 'oppo', 'android', 'chatgpt', 'openai', 'gemini', 'claude', 'deepseek', 'grok', 'ai tạo sinh', 'trí tuệ nhân tạo', 'google', 'facebook', 'zalo', 'tiktok', 'youtube', 'instagram', 'threads', 'telegram', 'messenger', 'microsoft', 'windows', 'laptop', 'nvidia', 'điện thoại', 'ứng dụng', 'phần mềm', 'roblox', 'liên quân', 'free fire', 'game', 'genshin', 'pubg', 'steam', 'playstation', 'cloudflare', 'wifi', 'vinfast', 'ford', 'toyota', 'honda', 'tesla', 'xe điện'],
  },
  {
    id: 'shopping',
    label: { vi: 'Mua sắm, thương hiệu', en: 'Shopping and brands', zh: '购物与品牌' },
    safety: 'ok',
    angle: { vi: 'Gợi ý mua, so sánh, đánh giá thật. Nhắc tên thương hiệu khác thì chỉ nêu thông tin kiểm chứng được.', en: 'Buying guides, comparisons, honest reviews. When naming other brands, state only what you can verify.', zh: '选购指南、对比、真实评测。提及其他品牌时仅陈述可核实信息。' },
    terms: ['shopee', 'lazada', 'tiki', 'tiktok shop', 'khuyến mãi', 'giảm giá', 'sale', 'voucher', 'freeship', 'siêu thị', 'winmart', 'bách hóa xanh', 'co.opmart', 'uniqlo', 'mỹ phẩm', 'thời trang', 'quà tặng', 'mua sắm', 'thương hiệu', 'starbucks', 'highlands', 'phúc long', 'katinat', 'trà sữa', 'labubu', 'blind box', 'nước hoa', 'son môi'],
  },
  {
    id: 'entertainment',
    label: { vi: 'Giải trí, người nổi tiếng', en: 'Entertainment and celebrities', zh: '娱乐与名人' },
    safety: 'ok',
    angle: { vi: 'Meme, thử thách, bình chọn, danh sách gợi ý. Không dùng ảnh, tên nghệ sĩ như thể họ quảng cáo cho bạn; tránh chuyện đời tư.', en: 'Memes, challenges, polls, recommendation lists. Never imply a celebrity endorses you, and stay away from private matters.', zh: '表情包、挑战、投票、推荐清单。勿暗示名人代言，避开私生活话题。' },
    terms: ['phim', 'ca sĩ', 'diễn viên', 'nghệ sĩ', 'mv', 'concert', 'album', 'bài hát', 'nhạc', 'hòa nhạc', 'gameshow', 'anh trai say hi', 'anh trai vượt ngàn chông gai', 'chị đẹp', 'rap việt', 'vtv', 'vtv3', 'hoa hậu', 'miss', 'netflix', 'rạp', 'đạo diễn', 'trailer', 'tập', 'kpop', 'blackpink', 'bts', 'show', 'mc', 'người mẫu', 'hot girl', 'tiktoker', 'streamer', 'marvel', 'avengers', 'phương mỹ chi', 'sơn tùng', 'người nổi tiếng', 'hài'],
  },
  {
    id: 'world',
    label: { vi: 'Quốc tế', en: 'World news', zh: '国际新闻' },
    safety: 'care',
    angle: { vi: 'Thường không hợp để bán hàng. Chỉ dùng khi ảnh hưởng trực tiếp tới khách, ví dụ giá nhập khẩu hoặc chuyến bay.', en: 'Rarely suitable for selling. Use it only when customers are directly affected, such as import prices or flights.', zh: '通常不适合营销。仅在直接影响客户时使用，例如进口价格或航班。' },
    terms: ['trump', 'putin', 'nga', 'ukraine', 'kyiv', 'mỹ', 'trung quốc', 'iran', 'israel', 'gaza', 'triều tiên', 'hàn quốc', 'nhật bản', 'thái lan', 'campuchia', 'tổng thống', 'thị trưởng', 'nato', 'liên hợp quốc', 'thuế quan', 'venezuela', 'ấn độ', 'đài loan'],
  },
  {
    id: 'other',
    label: { vi: 'Chưa phân loại', en: 'Uncategorised', zh: '未分类' },
    safety: 'care',
    angle: { vi: 'Hệ thống chưa nhận ra chủ đề. Đọc tin liên quan rồi tự quyết định.', en: 'The topic was not recognised. Read the related news and decide yourself.', zh: '系统未识别主题，请阅读相关新闻后自行判断。' },
    terms: [],
  },
];

export const topicOf = (id: TopicId) => TOPICS.find((t) => t.id === id)!;

/** Bỏ dấu câu, giữ dấu tiếng Việt, đệm khoảng trắng để so nguyên từ. */
const pad = (s: string) => ` ${s.toLowerCase().normalize('NFC').replace(/[^\p{L}\p{N}]+/gu, ' ').trim()} `;
const PADDED = TOPICS.map((t) => ({ id: t.id, terms: t.terms.map(pad) }));
const DANGER = PADDED[0].terms;

export function classify(item: Pick<TrendItem, 'keyword'> & { news?: TrendItem['news'] }): { topic: TopicId; safety: Safety } {
  const keyword = pad(item.keyword);
  const titles = (item.news ?? []).map((n) => pad(n.title));
  let topic: TopicId = 'other';
  let best = 0;
  for (const t of PADDED) {
    // Trùng trong chính từ khóa đáng tin hơn trùng trong tiêu đề tin.
    const inKeyword = t.terms.some((x) => keyword.includes(x)) ? 10 : 0;
    const score = inKeyword + titles.reduce((sum, title) => sum + Math.min(2, t.terms.filter((x) => title.includes(x)).length), 0);
    if (score > best) {
      best = score;
      topic = t.id;
    }
  }
  const danger = DANGER.some((x) => keyword.includes(x) || titles.some((title) => title.includes(x)));
  return { topic, safety: danger ? 'avoid' : topicOf(topic).safety };
}
