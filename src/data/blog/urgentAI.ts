import type { Article } from '../../types';

export const urgentAIArticle: Article = {
  id: 152,
  wpId: 0,
  slug: "ai-phan-loai-tin-nhan-khan-cap",
  title: "AI phân loại tin nhắn đúng 98% vẫn có thể bỏ sót mọi ca khẩn",
  excerpt: "Dùng recall và precision để chọn ngưỡng báo động vừa đủ cho đội trực, rồi kiểm tra thời gian phản hồi thật.",
  category: "AI Marketing & Tự động hóa",
  categorySlug: "ai-marketing",
  topic: "Ứng dụng AI thực chiến",
  tags: ["Precision and Recall","AI Marketing"],
  featuredImage: "https://marketing2student.com/images/blog/ai-phan-loai-tin-nhan-khan-cap.webp",
  coverAlt: "Băng chuyền 3D phân thư đỏ và xanh dưới đèn cảnh báo.",
  publishedAt: "2026-12-26",
  modifiedAt: "2026-12-26",
  readTime: "3 phút đọc",
  author: "Marketing2Student",
  authorRole: "Nội dung thực hành Digital Marketing",
  articleFormat: "Hướng dẫn thực hành",
  publicationStatus: "published",
  sourceUrl: "https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall",
  sourceVerifiedAt: "2026-12-26",
  hasPracticalExercise: true,
  hasAcademicCitation: false,
  content: `
<p>“Em nhập nhầm địa chỉ, xe sắp lấy hàng rồi.” Một câu rất nhẹ nhàng có thể cần xử lý trước cả lời phàn nàn viết hoa. Hãy xác định tính khẩn theo thời hạn còn có thể can thiệp, thay vì dựa vào giọng điệu.</p>
<h2>Bẫy của tỷ lệ đúng</h2>
<p>Trong hộp thư giả định có 1.000 tin, nhân viên xác nhận 20 tin cần xử lý ngay. Mô hình gán tất cả là thường sẽ đúng 980 tin. Điểm chính xác tổng thể đạt 98% trong khi cả 20 cơ hội can thiệp đều trôi qua.</p>
<p>Để làm bộ đối chiếu, cho hai nhân viên đọc độc lập tin đã ẩn danh cùng mốc bàn giao. Khi bất đồng, yêu cầu họ nêu hành động nào sẽ mất hiệu lực nếu chờ. Giữ lại cả tin bình thường để đo báo động nhầm.</p>
<h2>Một hàng chờ chứa được bao nhiêu tin?</h2>
<p>Ngưỡng A báo 30 tin, trong đó 18 tin thực sự khẩn. Recall đo phần ca khẩn tìm được, bằng 18/20 = 90%. Precision đo phần cảnh báo đúng, bằng 18/30 = 60%. Nhân viên phải đọc thêm 12 tin báo nhầm.</p>
<p>Ngưỡng B báo 20 tin và tìm được 16 ca khẩn. Precision tăng lên 80% nhưng số ca bỏ sót tăng từ 2 lên 4. Nếu đội chỉ đọc kịp 20 tin, hãy kiểm tra thứ tự của 30 cảnh báo ở A. Không thể mặc định cả 18 ca đúng đều nằm trong 20 vị trí đầu.</p>
<h2>Đo tới lúc có người hành động</h2>
<p>Chạy thử ở chế độ gợi ý, giữ luồng tiếp nhận hiện tại. Ghi thời điểm tin đến, lúc được mở và lúc đổi địa chỉ thành công. Kiểm tra ngẫu nhiên cả hộp thư thường mỗi ngày để tìm lỗi bỏ sót. Google trình bày các công thức phân loại ở tài liệu cuối bài, còn giới hạn 20 tin là giả định vận hành.</p>
<h2>Bài tập thực hành</h2>
<p>Một ngưỡng mới báo 25 tin, tìm đúng 19 trong 20 ca khẩn. Tính cả hai chỉ số.</p>
<p><strong>Gợi ý giải.</strong> Recall đạt 95%, precision đạt 76%. Cần xem 5 tin vượt sức đọc có bao nhiêu ca khẩn trước khi chọn.</p>
<h2>Đọc tiếp</h2>
<p><a href="/ai-phan-tich-cam-xuc-theo-khia-canh">AI đọc review “trà ngon nhưng giao chậm” nên gắn nhãn gì?</a></p>
<h2>Nguồn tham khảo</h2>
<p><a href="https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall">Google Machine Learning Crash Course. Accuracy, recall, precision, and related metrics</a>.</p>
  `,
};
