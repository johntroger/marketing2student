import type { Article } from '../../types';

export const emailBanditArticle: Article = {
  id: 221,
  wpId: 0,
  slug: "ai-chia-luot-gui-email-multi-armed-bandit",
  title: "AI chia lượt gửi email giữa ba phương án thế nào?",
  excerpt: "Thử phân bổ 1.000 email theo quy tắc vừa khai thác vừa khám phá và xem vì sao phương án dẫn đầu vẫn cần đối chứng.",
  category: "AI Marketing & Tự động hóa",
  categorySlug: "ai-marketing",
  topic: "Ứng dụng AI thực chiến",
  tags: [
    "Multi-armed bandit",
    "AI Marketing"
  ],
  featuredImage: "https://marketing2student.com/images/blog/ai-chia-luot-gui-email-multi-armed-bandit.webp",
  coverAlt: "Ba đoàn tàu chở thư chia nhánh trên đường ray xanh",
  publishedAt: "2026-12-29",
  modifiedAt: "2026-12-29",
  readTime: "3 phút đọc",
  author: "Marketing2Student",
  authorRole: "Nội dung thực hành Digital Marketing",
  articleFormat: "Hướng dẫn thực hành",
  publicationStatus: "published",
  sourceUrl: "https://link.springer.com/article/10.1007/s41060-023-00493-7",
  sourceVerifiedAt: "2026-12-29",
  hasPracticalExercise: true,
  hasAcademicCitation: true,
  content: `
<p>Một hiệu sách có ba cách giới thiệu cùng cuốn sách. A kể chuyện tác giả, B trích một bài tập, C mở bằng lời mời đọc thử. Sau đợt đầu, B đem về nhiều đơn nhất. Nếu mọi độc giả mới đều nhận B, nhóm sẽ mất cơ hội biết liệu C có hợp với người đăng ký vào cuối tuần hơn hay không.</p>
<h2>Hai mục tiêu cùng tồn tại</h2>
<p>Trong học máy, bài toán multi-armed bandit mô tả việc chọn lặp lại giữa nhiều phương án khi phần thưởng của mỗi lựa chọn chưa biết chắc. Khai thác nghĩa là ưu tiên phương án đang có kết quả tốt. Khám phá nghĩa là dành một phần cơ hội cho các lựa chọn khác để cập nhật hiểu biết.</p>
<p>Gigli và Stella nghiên cứu cách phân bổ trong quảng cáo tìm kiếm. Ví dụ email dưới đây mượn nguyên tắc ra quyết định, còn tỷ lệ phân bổ do nhóm giả định để thực hành.</p>
<h2>Chia 1.000 lượt theo hai bước</h2>
<p>Giả sử ba phương án đều đã được gửi cho 200 người. Sau cùng 72 giờ, A có 4 người mua, B có 8 và C có 6. Nhóm chọn B để khai thác nhưng vẫn dành 30% trong 1.000 lượt tiếp theo cho khám phá.</p>
<p>Chia đều 300 lượt khám phá cho cả ba, mỗi phiên bản nhận 100. Dồn 700 lượt khai thác cho B. Kết quả là A nhận 100, B nhận 800 và C nhận 100. Hãy xáo trộn người nhận trước khi chia để phiên bản C không vô tình chỉ gặp những người đăng ký muộn nhất.</p>
<h2>Chờ đủ thời gian để ghi nhận đơn</h2>
<p>Nếu B tạo đơn ngay trong giờ đầu còn C thường tạo đơn sau hai ngày, cập nhật sau mỗi giờ dễ làm C mất cơ hội. Chỉ so các đợt đã đủ 72 giờ. Muốn đo giá trị của chính sách AI, dành riêng một nhóm ngẫu nhiên tiếp tục nhận thư theo quy tắc cũ và so đơn trên mỗi người đủ điều kiện.</p>
<h2>Bài tập thực hành</h2>
<p>Có 900 lượt, dành 20% chia đều ba phương án và phần còn lại cho phương án tốt nhất. Phương án đó nhận bao nhiêu lượt?</p>
<p><strong>Gợi ý giải.</strong> Phần khám phá là 180 lượt, mỗi phương án nhận 60. Phương án dẫn đầu nhận thêm 720, tổng cộng 780 lượt.</p>
<h2>Đọc tiếp</h2>
<p><a href="/ai-chon-gio-gui-email-do-don-hang">AI chọn giờ gửi email, nên đo lượt mở hay đơn hàng?</a></p>
<h2>Nguồn tham khảo</h2>
<p><a href="https://link.springer.com/article/10.1007/s41060-023-00493-7">Gigli &amp; Stella (2024) · Multi-armed bandits for performance marketing</a> · Toàn văn miễn phí · <a href="https://doi.org/10.1007/s41060-023-00493-7">DOI 10.1007/s41060-023-00493-7</a> · <a href="https://www.scimagojr.com/journalsearch.php?q=21101017225&amp;tip=sid">SJR 2025, Q1, Modeling and Simulation</a> (mốc đối chiếu tạp chí).</p>
  `,
};
