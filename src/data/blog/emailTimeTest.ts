import type { Article } from '../../types';

export const emailTimeTestArticle: Article = {
  id: 222,
  wpId: 0,
  slug: "ai-chon-gio-gui-email-do-don-hang",
  title: "AI chọn giờ gửi email, nên đo lượt mở hay đơn hàng?",
  excerpt: "Thiết kế phép thử giờ gửi với cùng thời gian ghi nhận đơn, kể cả khi hai nhóm nhận thư cách nhau cả ngày.",
  category: "AI Marketing & Tự động hóa",
  categorySlug: "ai-marketing",
  topic: "Ứng dụng AI thực chiến",
  tags: [
    "Send time optimization",
    "AI Marketing"
  ],
  featuredImage: "https://marketing2student.com/images/blog/ai-chon-gio-gui-email-do-don-hang.webp",
  coverAlt: "Đồng hồ và phong bì vàng giữa hai nửa ngày đêm",
  publishedAt: "2026-12-29",
  modifiedAt: "2026-12-29",
  readTime: "3 phút đọc",
  author: "Marketing2Student",
  authorRole: "Nội dung thực hành Digital Marketing",
  articleFormat: "Hướng dẫn thực hành",
  publicationStatus: "published",
  sourceUrl: "https://mailchimp.com/help/use-send-time-optimization/",
  sourceVerifiedAt: "2026-12-29",
  hasPracticalExercise: true,
  hasAcademicCitation: false,
  content: `
<p>Một cửa hàng đồ chạy bộ thường gửi bản tin lúc 8 giờ sáng. Công cụ đề nghị chuyển sang 8 giờ tối. Nếu trưởng nhóm mở báo cáo lúc cuối ngày, thư sáng đã có 16 giờ để tạo đơn, còn thư tối mới có bốn giờ. Chỉ riêng cách chọn lúc xem báo cáo đã khiến phép so sánh thiếu công bằng.</p>
<h2>Đọc mục tiêu mà công cụ đang học</h2>
<p>Tài liệu Send Time Optimization của Mailchimp mô tả cách dùng lịch sử tương tác để đề xuất thời điểm người nhận có khả năng mở thư. Tính năng cần đủ dữ liệu trước đó. Với danh sách mới, hãy lưu một lịch gửi mặc định để có mốc so sánh.</p>
<p>Người đọc bản tin trên đường về nhà có thể chỉ mở trang sản phẩm bằng điện thoại rồi chờ tới hôm sau mới mua. Nếu mục tiêu kinh doanh là bán giày, hãy chọn tỷ lệ người mua làm chỉ số chính trước khi gửi.</p>
<h2>Đặt hai đồng hồ riêng</h2>
<p>Chia ngẫu nhiên danh sách đủ điều kiện thành hai nhóm trong từng múi giờ. Giữ nguyên tiêu đề, nội dung, mức ưu đãi và trang đích. A theo lịch hiện tại, B theo lịch đề xuất. Tính đơn trong 48 giờ kể từ lúc gửi của từng nhóm rồi mới tổng hợp.</p>
<p>Đảm bảo mã giảm giá còn hiệu lực trọn 48 giờ cho cả hai bên. Nếu ưu đãi bắt buộc kết thúc lúc nửa đêm, hãy ghi rõ đang đo hiệu quả thực tế của lịch gửi trước hạn chót. Đó là một câu hỏi khác.</p>
<h2>Khi lượt mở và đơn đi ngược nhau</h2>
<p>Giả sử mỗi nhóm có 2.000 người được phân vào thử nghiệm. A có 600 lượt mở duy nhất và 50 người mua. B có 760 lượt mở duy nhất và 44 người mua. B dẫn về mở thư nhưng tỷ lệ người mua chỉ đạt 2,2% so với 2,5% của A. Sáu người mua chênh lệch trong một đợt chưa đủ để thay toàn bộ lịch.</p>
<h2>Bài tập thực hành</h2>
<p>A gửi thứ hai lúc 8 giờ, B gửi cùng ngày lúc 20 giờ. Với cửa sổ 48 giờ, khi nào có thể chốt cả hai?</p>
<p><strong>Gợi ý giải.</strong> Chờ đến 20 giờ thứ tư theo cùng múi giờ. Dữ liệu của A chỉ tính đến 8 giờ sáng thứ tư.</p>
<h2>Đọc tiếp</h2>
<p><a href="/apple-mail-privacy-protection-ty-le-mo-email">Apple Mail báo đã mở thư, người nhận đã đọc chưa?</a></p>
<h2>Nguồn tham khảo</h2>
<p><a href="https://mailchimp.com/help/use-send-time-optimization/">Mailchimp · Use Send Time Optimization</a>.</p>
  `,
};
