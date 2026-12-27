import type { Article } from '../../types';

export const churnCalibrationArticle: Article = {
  id: 162,
  wpId: 0,
  slug: "kiem-tra-xac-suat-roi-bo-cua-ai",
  title: "AI báo nguy cơ rời bỏ 70%, nên hiểu con số này thế nào?",
  excerpt: "So xác suất dự báo với tỷ lệ rời bỏ thực tế trong từng nhóm để lập kế hoạch chăm sóc sát hơn.",
  category: "AI Marketing & Tự động hóa",
  categorySlug: "ai-marketing",
  topic: "Ứng dụng AI thực chiến",
  tags: [
    "Calibration",
    "AI Marketing"
  ],
  featuredImage: "https://marketing2student.com/images/blog/kiem-tra-xac-suat-roi-bo-cua-ai.webp",
  coverAlt: "Kim chỉ trên thang đo có các nhóm người từ vàng đến đỏ.",
  publishedAt: "2026-12-28",
  modifiedAt: "2026-12-28",
  readTime: "3 phút đọc",
  author: "Marketing2Student",
  authorRole: "Nội dung thực hành Digital Marketing",
  articleFormat: "Hướng dẫn thực hành",
  publicationStatus: "published",
  sourceUrl: "https://link.springer.com/article/10.1186/s12916-019-1466-7",
  sourceVerifiedAt: "2026-12-27",
  hasPracticalExercise: true,
  hasAcademicCitation: true,
  content: `
<p>Một ứng dụng học ngoại ngữ có 100 tài khoản được chấm nguy cơ rời bỏ quanh mức 70%. Trưởng nhóm dự kiến mất khoảng 70 người trong tháng tới. Dự toán ấy chỉ có cơ sở nếu điểm số thực sự là xác suất cho đúng khoảng thời gian và mô hình đã được kiểm tra trên nhóm khách tương tự.</p>
<h2>Hỏi xem thang điểm đo điều gì</h2>
<p>Điểm 70 trên thang 100 có thể chỉ là quy tắc cộng điểm khi khách nghỉ học hoặc bỏ dở bài. Một thứ hạng cao cũng chỉ cho biết người này đứng trước người khác. Hãy tìm định nghĩa đầu ra, sự kiện cần dự đoán và số ngày theo dõi.</p>
<p>Van Calster và cộng sự giải thích cách kiểm tra độ hiệu chỉnh xác suất trong bối cảnh mô hình y khoa. Ta mượn nguyên tắc so dự báo với tần suất quan sát được. Các mức điểm và quyết định chăm sóc trong bài là ví dụ Marketing giả định.</p>
<h2>Lập bảng theo từng khoảng xác suất</h2>
<p>Chọn kỳ đã qua đủ 30 ngày, lưu một dự báo đầu kỳ mỗi người và ghi nhận ai thực sự ngừng dùng dịch vụ. Trong nhóm thấp gồm 100 người, xác suất trung bình là 20% và có 22 người rời đi. Nhóm cao cũng có 100 người, dự báo trung bình 70% nhưng chỉ 45 người rời đi.</p>
<p>Nhóm cao vẫn rời đi nhiều hơn nhóm thấp. Tuy nhiên, dự báo cho nhóm cao vượt thực tế 25 điểm phần trăm. Nếu cộng kỳ vọng hai nhóm, kế hoạch dự trù mất 90 người, trong khi quan sát được 67.</p>
<h2>Kiểm tra điều gì đã xảy ra sau dự báo</h2>
<p>Nếu chỉ nhóm cao nhận cuộc gọi hỗ trợ, tỷ lệ quan sát đã chịu ảnh hưởng của chính sách mới. Ghi lại ai được phân vào chương trình, kiểm tra trên nhiều kỳ và nhờ nhóm dữ liệu đánh giá trên mẫu độc lập trước khi hiệu chỉnh lại.</p>
<p>Đừng tự trừ 25 điểm cho mọi khách. Làm vậy sẽ biến dự báo 20% của nhóm thấp thành một xác suất âm.</p>
<h2>Bài tập thực hành</h2>
<p>Một nhóm 200 người có xác suất trung bình 40%, thực tế 70 người rời đi. Dự báo lệch bao nhiêu?</p>
<p><strong>Gợi ý giải.</strong> Tỷ lệ quan sát là 35%. Mô hình dự báo cao hơn 5 điểm phần trăm, tương ứng 10 người trong nhóm này.</p>
<h2>Đọc tiếp</h2>
<p><a href="/uplift-modeling-chon-khach-giu-chan">Uplift modeling giúp chọn khách nào để gọi giữ chân?</a></p>
<h2>Nguồn tham khảo</h2>
<p><a href="https://link.springer.com/article/10.1186/s12916-019-1466-7">Van Calster et al. (2019). Calibration: the Achilles heel of predictive analytics. BMC Medicine</a> · Toàn văn mở · <a href="https://doi.org/10.1186/s12916-019-1466-7">DOI 10.1186/s12916-019-1466-7</a> · <a href="https://www.scimagojr.com/journalsearch.php?q=28111&amp;tip=sid">SJR 2025, Q1, Medicine (miscellaneous)</a> (mốc đối chiếu tạp chí).</p>
  `,
};
