import type { Article } from '../../types';

export const emptySearchArticle: Article = {
  id: 186,
  wpId: 0,
  slug: "ga4-tim-kiem-noi-bo-khong-co-ket-qua",
  title: "Khách tìm gì trên website mà không thấy kết quả? Cách đọc GA4",
  excerpt: "Tách từ khóa nội bộ khỏi số lần không tìm thấy hàng và chọn truy vấn nên sửa trước.",
  category: "Đo lường & Phân tích dữ liệu",
  categorySlug: "do-luong-marketing",
  topic: "Đo lường GA4 & ROI",
  tags: [
    "Site Search",
    "Digital Marketing"
  ],
  featuredImage: "https://marketing2student.com/images/blog/ga4-tim-kiem-noi-bo-khong-co-ket-qua.webp",
  coverAlt: "Kính lúp trước kệ trống trong mô hình cửa hàng màu vàng.",
  publishedAt: "2026-12-29",
  modifiedAt: "2026-12-29",
  readTime: "3 phút đọc",
  author: "Marketing2Student",
  authorRole: "Nội dung thực hành Digital Marketing",
  articleFormat: "Hướng dẫn thực hành",
  publicationStatus: "published",
  sourceUrl: "https://support.google.com/analytics/answer/9216061?hl=en",
  sourceVerifiedAt: "2026-12-28",
  hasPracticalExercise: true,
  hasAcademicCitation: false,
  content: `
<p>Khách gõ “áo mưa trẻ em” rồi thoát trang. Cửa hàng vẫn bán sản phẩm này dưới tên “áo đi mưa cho bé”. Nếu chỉ đếm lượt tìm kiếm, bạn có thể đề nghị nhập thêm hàng trong khi việc cần làm là sửa cách tìm.</p>
<h2>Kiểm tra GA4 thực sự nhận được gì</h2>
<p>Theo tài liệu Google Analytics, tính năng đo lường nâng cao có thể ghi sự kiện view_search_results dựa trên tham số truy vấn của URL. Trường search_term cho biết cụm từ. Chỉ nhìn tên sự kiện chưa đủ để biết màn hình có trả về sản phẩm nào.</p>
<p>Thử một từ chắc chắn có hàng, một chuỗi vô nghĩa và một lần thay bộ lọc. So kết quả trên màn hình với sự kiện ghi nhận. Nếu trang cập nhật bằng JavaScript mà URL không đổi, cần kiểm tra riêng việc ghi nhận thao tác tìm.</p>
<h2>Bổ sung kết quả của từng lần tìm</h2>
<p>Đề xuất nhóm kỹ thuật ghi số sản phẩm thực sự trả về cùng lần tìm đã hoàn tất, chẳng hạn qua tham số tùy chỉnh result_count. Đây là quy ước đề xuất cho website. Phân biệt lỗi tải dữ liệu với kết quả bằng 0 và lọc thông tin nhận diện khỏi truy vấn trước khi gửi.</p>
<p>Trong dữ liệu giả định, “áo mưa trẻ em” có 80 lần tìm, 24 lần trống. “Áo mưa đôi” có 10 lần tìm, 8 lần trống. Tỷ lệ lần lượt là 30% và 80%. Sửa cụm đầu có thể giúp nhiều lượt tìm hơn dù tỷ lệ thấp hơn.</p>
<h2>Xác định nguyên nhân trước khi viết thêm nội dung</h2>
<p>Nếu trang sản phẩm tồn tại nhưng tìm không thấy, kiểm tra từ đồng nghĩa và cách bỏ dấu. Nếu hàng bị ẩn vì bộ lọc kích cỡ, thử hiển thị gợi ý xóa bộ lọc. Nếu chưa bán sản phẩm, chuyển nhu cầu cho đội ngành hàng.</p>
<p>Sau khi sửa, xem thêm lượt bấm vào sản phẩm và số người phải tìm lại. Trả về hàng loạt món không liên quan cũng có thể làm tỷ lệ trống giảm.</p>
<h2>Bài tập thực hành</h2>
<p>Nếu 24 lượt trống giảm còn 8 trong 80 lượt tìm, tỷ lệ mới là bao nhiêu?</p>
<p><strong>Gợi ý giải.</strong> Còn 10%, giảm 20 điểm phần trăm so với 30% ban đầu.</p>
<h2>Đọc tiếp</h2>
<p><a href="/google-trends-100-diem-la-bao-nhieu-luot-tim">Google Trends đạt 100 điểm là bao nhiêu lượt tìm kiếm?</a></p>
<h2>Nguồn tham khảo</h2>
<p><a href="https://support.google.com/analytics/answer/9216061?hl=en">Google Analytics. Enhanced measurement events</a>.</p>
  `,
};
