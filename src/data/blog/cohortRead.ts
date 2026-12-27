import type { Article } from '../../types';

export const cohortReadArticle: Article = {
  id: 166,
  wpId: 0,
  slug: "cohort-retention-doc-bang-giu-chan",
  title: "Đọc bảng cohort thế nào để biết khách có quay lại?",
  excerpt: "So các nhóm đăng ký ở cùng độ tuổi, tránh lấy ô chưa đủ thời gian làm số 0 và tính tỷ lệ gộp đúng trọng số.",
  category: "Đo lường & Phân tích dữ liệu",
  categorySlug: "do-luong-marketing",
  topic: "Đo lường GA4 & ROI",
  tags: [
    "Cohort Retention",
    "Digital Marketing"
  ],
  featuredImage: "https://marketing2student.com/images/blog/cohort-retention-doc-bang-giu-chan.webp",
  coverAlt: "Bảng giữ chân dạng tam giác dệt bằng sợi xanh đậm nhạt.",
  publishedAt: "2026-12-28",
  modifiedAt: "2026-12-28",
  readTime: "3 phút đọc",
  author: "Marketing2Student",
  authorRole: "Nội dung thực hành Digital Marketing",
  articleFormat: "Hướng dẫn thực hành",
  publicationStatus: "published",
  sourceUrl: "https://support.google.com/analytics/answer/12664847?hl=en",
  sourceVerifiedAt: "2026-12-27",
  hasPracticalExercise: true,
  hasAcademicCitation: false,
  content: `
<p>Mỗi tuần ứng dụng tuyển thêm người học nhưng lớp luyện nghe vẫn vắng. Tổng lượt truy cập có thể tăng nhờ quảng cáo. Để biết người đã đăng ký có trở lại học, hãy theo dõi riêng từng nhóm cùng thời điểm bắt đầu, còn gọi là cohort.</p>
<h2>Một hàng là một nhóm, một cột là một độ tuổi</h2>
<p>Trong bài tập, gom mỗi người vào tuần đăng ký đầu tiên, từ thứ Hai đến Chủ nhật. Một lần quay lại hợp lệ cần hoàn thành ít nhất một bài nghe. Tuần 0 là tuần đăng ký. Tuần 1 là tuần lịch kế tiếp, nên người đăng ký vào Chủ nhật có thể bước sang tuần 1 ngay hôm sau.</p>
<p>Tài liệu Explore của Google Analytics phân biệt tiêu chí vào nhóm và tiêu chí quay lại. Khi dựng báo cáo, kiểm tra sự kiện hoàn thành bài có ghi đúng một người qua các lần học hay không. Nếu dùng cửa sổ bảy ngày riêng cho từng người, hãy ghi rõ vì kết quả sẽ khác tuần lịch.</p>
<h2>Đọc theo cột thay vì nhìn màu đậm nhất</h2>
<p>Ví dụ giả định ở cuối tuần thứ ba. Nhóm A có 100 người đăng ký, 40 người quay lại tuần 1 và 25 người quay lại tuần 2. Nhóm B có 300 người, 90 người quay lại tuần 1. Nhóm B chưa qua tuần 2.</p>
<p>So cùng cột tuần 1, A đạt 40% và B đạt 30%. B mang về nhiều người học lại hơn về số lượng, dù tỷ lệ thấp hơn. Để trống ô tuần 2 của B. Ghi 0% ở đây sẽ tạo ra một cú giảm chưa từng xảy ra.</p>
<h2>Gộp tỷ lệ theo số người</h2>
<p>Có 130 người quay lại trên tổng 400 người đủ thời gian quan sát, tức 32,5%. Trung bình đơn giản của 40% và 30% là 35%, chỉ phù hợp khi câu hỏi trao trọng số bằng nhau cho mỗi nhóm.</p>
<p>Khi thấy tỷ lệ giảm, tách tiếp theo nguồn đăng ký và phiên bản ứng dụng. Một chiến dịch thu hút nhiều người chỉ muốn tải tài liệu có thể làm thay đổi cơ cấu người học.</p>
<h2>Bài tập thực hành</h2>
<p>Nhóm C có 200 người và 80 người quay lại tuần 1. Tỷ lệ gộp mới là bao nhiêu?</p>
<p><strong>Gợi ý giải.</strong> Khi cả ba nhóm đã qua tuần 1, lấy 210 chia 600 được 35%.</p>
<h2>Đọc tiếp</h2>
<p><a href="/do-kich-hoat-nguoi-dung-sau-dang-ky">Sau đăng ký, hành động nào cho thấy người dùng đã nhận được giá trị?</a></p>
<h2>Nguồn tham khảo</h2>
<p><a href="https://support.google.com/analytics/answer/12664847?hl=en">Google Analytics. GA4 Explore playbook</a>.</p>
  `,
};
