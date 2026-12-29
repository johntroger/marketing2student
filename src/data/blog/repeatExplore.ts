import type { Article } from '../../types';

export const repeatExploreArticle: Article = {
  id: 225,
  wpId: 0,
  slug: "ai-goi-y-gio-hang-mon-cu-mon-moi",
  title: "AI gợi ý giỏ hàng tiếp theo có chỉ giỏi nhắc mua món cũ?",
  excerpt: "Chấm riêng khả năng tìm lại món quen và khám phá món mới để hiểu mô hình đang giúp ai.",
  category: "AI Marketing & Tự động hóa",
  categorySlug: "ai-marketing",
  topic: "Ứng dụng AI thực chiến",
  tags: [
    "Next basket recommendation",
    "AI Marketing"
  ],
  featuredImage: "https://marketing2student.com/images/blog/ai-goi-y-gio-hang-mon-cu-mon-moi.webp",
  coverAlt: "Một bàn tay chọn túi cà phê hồng cạnh hai túi xanh",
  publishedAt: "2026-12-29",
  modifiedAt: "2026-12-29",
  readTime: "3 phút đọc",
  author: "Marketing2Student",
  authorRole: "Nội dung thực hành Digital Marketing",
  articleFormat: "Hướng dẫn thực hành",
  publicationStatus: "published",
  sourceUrl: "https://arxiv.org/abs/2109.14233",
  sourceVerifiedAt: "2026-12-29",
  hasPracticalExercise: true,
  hasAcademicCitation: true,
  content: `
<p>Tháng nào khách cũng đặt hai túi cà phê rang vừa. Ngay khi khách quay lại, hệ thống đề xuất đúng loại đó. Cửa hàng chấm mô hình rất cao nhưng nhóm phát triển sản phẩm lại thất vọng vì gần như chẳng ai nhìn thấy dòng rang nhạt mới. Hai nhóm đang kỳ vọng những việc khác nhau ở cùng một ô gợi ý.</p>
<h2>Món mới với ai?</h2>
<p>Li và cộng sự phân tích bài toán dự đoán giỏ hàng tiếp theo bằng cách tách sản phẩm từng mua và sản phẩm chưa mua. Một món có thể đã bán ở cửa hàng nhiều năm mà vẫn là món mới với riêng một khách.</p>
<p>Chọn lần mua cuối của mỗi khách làm giỏ cần dự đoán. Chỉ dùng lịch sử trước lần đó. Thống nhất việc đổi quy cách từ túi 250 g sang 500 g được tính theo mã hàng hay theo dòng sản phẩm. Cách thứ nhất hợp với đặt lại đúng gói, cách thứ hai hợp với khám phá hương vị.</p>
<h2>Tách điểm tổng thành hai phần</h2>
<p>Trong ví dụ giả định, các giỏ kiểm tra có tổng cộng 80 món quen và 20 món mới, mỗi mã chỉ tính một lần trong một giỏ. Danh sách năm gợi ý cho từng người tìm đúng 60 món quen và 2 món mới. Tỷ lệ tìm được trên toàn bộ 100 món là 62%.</p>
<p>Nếu chỉ nhìn món quen, tỷ lệ đạt 60/80 = 75%. Với món mới, con số chỉ là 2/20 = 10%. Hai tỷ lệ có mẫu số khác nhau nên lấy trung bình đơn giản sẽ không khôi phục điểm tổng.</p>
<h2>Thử dành một ô cho khám phá</h2>
<p>So danh sách hiện tại với phương án giữ bốn ô quen và dành một ô cho hương vị chưa mua. Đo thêm số khách mua thử, giá trị giỏ và số lần phải tìm lại món quen bằng tay. Dữ liệu lịch sử cho biết mức trùng với giỏ đã mua. Để biết gợi ý có làm khách đổi lựa chọn, cần thử với khách thực tế.</p>
<h2>Bài tập thực hành</h2>
<p>Mô hình mới tìm đúng 55 trong 80 món quen và 7 trong 20 món mới. Điểm tổng có thay đổi không?</p>
<p><strong>Gợi ý giải.</strong> Tổng vẫn là 62%. Tỷ lệ tìm món mới tăng lên 35%, còn tỷ lệ tìm món quen giảm xuống 68,75%.</p>
<h2>Đọc tiếp</h2>
<p><a href="/ai-du-bao-ngay-mua-lai-du-lieu-kiem-duyet">AI dự báo ngày mua lại, xử lý khách chưa quay lại ra sao?</a></p>
<h2>Nguồn tham khảo</h2>
<p><a href="https://arxiv.org/abs/2109.14233">Li et al. (2023) · A Next Basket Recommendation Reality Check</a> · Toàn văn miễn phí · <a href="https://doi.org/10.1145/3587153">DOI 10.1145/3587153</a> · <a href="https://www.scimagojr.com/journalsearch.php?q=18997&amp;tip=sid">SJR 2025, Q1, Business, Management and Accounting (miscellaneous)</a> (mốc đối chiếu tạp chí).</p>
  `,
};
