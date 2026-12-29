import type { Article } from '../../types';

export const socialBotAuditArticle: Article = {
  id: 242,
  wpId: 0,
  slug: "ai-nhan-dien-bot-gan-nham-nguoi-that",
  title: "AI gắn nhãn bot, có nên loại tài khoản khỏi báo cáo chiến dịch?",
  excerpt: "Tính số người thật có thể bị loại nhầm và so sánh kết quả chiến dịch trước và sau khi lọc.",
  category: "AI Marketing & Tự động hóa",
  categorySlug: "ai-marketing",
  topic: "Ứng dụng AI thực chiến",
  tags: [
    "Bot detection",
    "AI Marketing"
  ],
  featuredImage: "https://marketing2student.com/images/blog/ai-nhan-dien-bot-gan-nham-nguoi-that.webp",
  coverAlt: "Một người cầm mặt nạ robot giữa đám đông",
  publishedAt: "2026-12-30",
  modifiedAt: "2026-12-30",
  readTime: "3 phút đọc",
  author: "Marketing2Student",
  authorRole: "Nội dung thực hành Digital Marketing",
  articleFormat: "Hướng dẫn thực hành",
  publicationStatus: "published",
  sourceUrl: "https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0241045",
  sourceVerifiedAt: "2026-12-30",
  hasPracticalExercise: true,
  hasAcademicCitation: true,
  content: `
<p>Trong ngày mở bán vé, nhiều người cùng đăng lại một câu thông báo từ ban tổ chức. Công cụ phân tích đánh dấu hàng loạt tài khoản có hành vi giống nhau. Nếu loại toàn bộ nhóm này, báo cáo có thể bỏ qua cả những thành viên câu lạc bộ đang giúp chia sẻ sự kiện.</p>
<h2>Điểm cao cho biết điều gì?</h2>
<p>Rauchfleisch và Kaiser nghiên cứu sai số của Botometer, trong đó có tình huống tài khoản người dùng bị nhận diện nhầm và điểm số thay đổi theo thời gian. Khi dùng công cụ khác, cần kiểm tra lại trên chính tập dữ liệu của chiến dịch.</p>
<p>Hãy ghi phiên bản công cụ, ngày chấm, ngưỡng lọc và mục tiêu sử dụng. Với báo cáo marketing, có thể tách nhóm cần xem xét để phân tích thêm. Điểm dự đoán riêng lẻ chưa đủ để công khai cáo buộc một người.</p>
<h2>Vì sao ít lỗi vẫn có thể loại nhầm nhiều người?</h2>
<p>Giả sử tập kiểm tra có 1.000 tài khoản đã biết loại, gồm 50 tài khoản tự động và 950 người thật. Máy phát hiện được 40 tài khoản tự động nhưng cũng đánh dấu nhầm 5% người thật. Con số sau tương ứng khoảng 48 người.</p>
<p>Trong khoảng 88 tài khoản bị gắn cờ, chỉ khoảng 45% là tài khoản tự động. Tỷ lệ báo nhầm 5% có mẫu số là 950 người thật. Dùng con số đó để khẳng định 95% danh sách bị gắn cờ là bot sẽ dẫn đến quyết định sai.</p>
<h2>Chạy báo cáo theo hai cách</h2>
<p>Giữ một bản tổng hợp đầy đủ và một bản tạm loại nhóm nghi vấn. So sánh thứ tự những chủ đề được nhắc nhiều nhất. Nếu kết luận đảo chiều, ưu tiên kiểm tra thủ công một mẫu của nhóm gây chênh lệch. Tách trường hợp thiếu bằng chứng khỏi những tài khoản đã xác nhận rõ.</p>
<h2>Bài tập thực hành</h2>
<p>Máy gắn cờ 60 tài khoản. Trong bộ dữ liệu thực hành, 24 tài khoản là người thật. Bao nhiêu phần trăm danh sách bị gắn cờ là người thật?</p>
<p><strong>Gợi ý giải.</strong> Lấy 24 chia 60 được 40%. Muốn biết tỷ lệ báo nhầm trên toàn bộ người thật, cần thêm tổng số người thật trong mẫu.</p>
<h2>Đọc tiếp</h2>
<p><a href="/ai-canh-bao-luot-nhac-thuong-hieu-tang-dot-bien">AI báo lượt nhắc thương hiệu tăng gấp ba, có cần báo động?</a></p>
<h2>Nguồn tham khảo</h2>
<p><a href="https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0241045">Rauchfleisch &amp; Kaiser (2020) · The False positive problem of automatic bot detection in social science research</a> · Toàn văn miễn phí · <a href="https://doi.org/10.1371/journal.pone.0241045">DOI 10.1371/journal.pone.0241045</a> · <a href="https://www.scimagojr.com/journalsearch.php?q=10600153309&amp;tip=sid">SJR 2025, Q1, Multidisciplinary</a> (mốc đối chiếu tạp chí).</p>
  `,
};
