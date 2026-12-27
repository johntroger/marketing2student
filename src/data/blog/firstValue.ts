import type { Article } from '../../types';

export const firstValueArticle: Article = {
  id: 167,
  wpId: 0,
  slug: "do-kich-hoat-nguoi-dung-sau-dang-ky",
  title: "Sau đăng ký, hành động nào cho thấy người dùng đã nhận được giá trị?",
  excerpt: "Chọn mốc kích hoạt cho ứng dụng học tập và kiểm tra mối liên hệ với việc quay lại tuần sau.",
  category: "Đo lường & Phân tích dữ liệu",
  categorySlug: "do-luong-marketing",
  topic: "Đo lường GA4 & ROI",
  tags: [
    "User Activation",
    "Digital Marketing"
  ],
  featuredImage: "https://marketing2student.com/images/blog/do-kich-hoat-nguoi-dung-sau-dang-ky.webp",
  coverAlt: "Vận động viên bơi bật khỏi bục xuất phát trong nắng sớm.",
  publishedAt: "2026-12-28",
  modifiedAt: "2026-12-28",
  readTime: "3 phút đọc",
  author: "Marketing2Student",
  authorRole: "Nội dung thực hành Digital Marketing",
  articleFormat: "Hướng dẫn thực hành",
  publicationStatus: "published",
  sourceUrl: "https://support.google.com/analytics/answer/9327974?hl=en",
  sourceVerifiedAt: "2026-12-27",
  hasPracticalExercise: true,
  hasAcademicCitation: false,
  content: `
<p>Một bạn đăng ký ứng dụng luyện nói, điền đủ hồ sơ rồi đóng màn hình. Một bạn khác bỏ qua ảnh đại diện, ghi âm một câu và nghe phản hồi phát âm. Nếu sản phẩm hứa giúp người học sửa lỗi nói, ai đã có cơ hội kiểm chứng lời hứa đó?</p>
<h2>Viết định nghĩa mà hai người đo ra cùng kết quả</h2>
<p>Thử định nghĩa kích hoạt là hoàn thành bản ghi đầu tiên và mở phản hồi cho chính bản ghi ấy trong 24 giờ kể từ lúc đăng ký. Mốc 24 giờ do nhóm chọn cho bài tập. Với một khóa học có lịch cố định, cửa sổ này có thể quá ngắn.</p>
<p>Lưu mã người học, mã bản ghi và thời gian từng bước. Kiểm tra trường hợp tải lại trang hoặc nghe lại ba lần. Mỗi người chỉ được tính một lần, và phản hồi mẫu có sẵn không được tính là phản hồi cá nhân.</p>
<h2>Dựng phễu từ lúc đăng ký</h2>
<p>Google Analytics cho phép phân tích phễu mở hoặc đóng. Với câu hỏi về người vừa đăng ký, chọn phễu đóng bắt đầu từ đăng ký, tiếp theo là gửi bản ghi và mở phản hồi. Đối chiếu thêm dấu thời gian đầu và cuối để bảo đảm tổng thời gian không vượt 24 giờ.</p>
<p>Giả sử 500 người đã đủ thời gian quan sát, 300 người gửi bản ghi và 180 người mở phản hồi đúng hạn. Tỷ lệ kích hoạt là 180/500 = 36%. Con số 180/300 = 60% trả lời câu hỏi hẹp hơn về người từng ghi âm.</p>
<h2>Kiểm tra xem mốc này có đáng theo dõi</h2>
<p>Trong tuần kế tiếp, 90 người đã kích hoạt quay lại và 64 người chưa kích hoạt quay lại. Hai tỷ lệ là 50% và 20%. Người có động lực cao có thể chủ động làm cả hai việc, nên chênh lệch chưa chứng minh tác dụng của màn hình phản hồi.</p>
<p>Thử ngẫu nhiên một hướng dẫn ghi âm ngắn cho người mới. Theo dõi cả kích hoạt và quay lại. Nếu chỉ số đầu tăng còn chỉ số sau đứng yên, hãy hỏi người học trước khi nhân rộng.</p>
<h2>Bài tập thực hành</h2>
<p>Có thêm 50 người chưa đăng ký đủ 24 giờ. Có đưa họ vào báo cáo đã chốt không?</p>
<p><strong>Gợi ý giải.</strong> Để riêng đến khi đủ thời gian. Tính cả nhóm mới nhưng chỉ ghi nhận người hoàn thành sớm sẽ làm sai phép so sánh giữa các ngày.</p>
<h2>Đọc tiếp</h2>
<p><a href="/email-moi-khach-quay-lai-do-tai-kich-hoat">Email mời khách quay lại có hiệu quả nếu tỷ lệ mở tăng?</a></p>
<h2>Nguồn tham khảo</h2>
<p><a href="https://support.google.com/analytics/answer/9327974?hl=en">Google Analytics. GA4 Funnel exploration</a>.</p>
  `,
};
