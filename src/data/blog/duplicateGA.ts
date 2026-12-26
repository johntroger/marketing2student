import type { Article } from '../../types';

export const duplicateGAArticle: Article = {
  id: 157,
  wpId: 0,
  slug: "ga4-don-hang-trung-transaction-id",
  title: "GA4 đếm lệch đơn hàng, đối soát transaction_id thế nào?",
  excerpt: "Lập bảng đối chiếu từng mã đơn giữa cửa hàng và GA4 để tách lỗi gửi lặp, thiếu sự kiện và sai giá trị.",
  category: "Đo lường & Phân tích dữ liệu",
  categorySlug: "do-luong-marketing",
  topic: "Đo lường GA4 & ROI",
  tags: ["Transaction ID","Digital Marketing"],
  featuredImage: "https://marketing2student.com/images/blog/ga4-don-hang-trung-transaction-id.webp",
  coverAlt: "Máy tính tiền pixel art và hai bóng đồng xu.",
  publishedAt: "2026-12-26",
  modifiedAt: "2026-12-26",
  readTime: "3 phút đọc",
  author: "Marketing2Student",
  authorRole: "Nội dung thực hành Digital Marketing",
  articleFormat: "Hướng dẫn thực hành",
  publicationStatus: "published",
  sourceUrl: "https://support.google.com/analytics/answer/12313109?hl=en",
  sourceVerifiedAt: "2026-12-26",
  hasPracticalExercise: true,
  hasAcademicCitation: false,
  content: `
<p>Sổ bán hàng có 100 đơn, GA4 cũng báo 100 giao dịch. Kế toán vẫn hỏi vì sao tổng tiền lệch. Hai danh sách cùng độ dài có thể chứa những mã hoàn toàn khác nhau. Bắt đầu bằng mã đơn thay vì lấy một tổng trừ tổng còn lại.</p>
<h2>Một đơn giữ một mã</h2>
<p>Theo tài liệu Google Analytics, các sự kiện mua có cùng transaction_id có thể được khử trùng lặp. Mỗi đơn cần một mã duy nhất. Không gửi chuỗi rỗng vì các giao dịch cùng chuỗi rỗng có thể bị gộp. Không dùng email hoặc số điện thoại làm mã.</p>
<p>Với website thử nghiệm, đặt một đơn rồi tải lại trang cảm ơn. Kiểm tra ở lớp gửi sự kiện xem purchase có phát lần nữa không. Nếu có, mã phải giữ nguyên. Tạo một đơn thứ hai và xác nhận nó có mã mới.</p>
<h2>Ghép hai danh sách theo cả hai chiều</h2>
<p>Ví dụ giả định, cửa hàng có A01, A02, A03. Bản xuất giao dịch có A01, A03, A04. Cả hai đều có ba mã nhưng chỉ hai mã khớp. Với A02, kiểm tra quyền đồng ý đo lường và đường quay về sau thanh toán. Với A04, tra trạng thái hủy và mốc thời gian ghi nhận.</p>
<p>Trước khi ghép, thống nhất múi giờ, đồng tiền và định nghĩa đơn hợp lệ. Giữ nguyên số 0 ở đầu mã. Xuất riêng số lần gửi trong nhật ký để tránh nhầm dữ liệu thô với báo cáo đã xử lý.</p>
<h2>Khi mã khớp mà tiền lệch</h2>
<p>Giả sử A03 có hai món giá 150.000 đồng mỗi món và phí giao 30.000 đồng. Nếu một bảng ghi 330.000 đồng còn bảng kia chỉ cộng tiền hàng, hãy đối chiếu riêng trường phí vận chuyển trước khi sửa giá sản phẩm.</p>
<p>Lưu một dòng kiểm thử cho mỗi tình huống như tải lại, thanh toán thất bại rồi thử lại và hoàn một phần. Mỗi dòng ghi mã kỳ vọng, số lần gửi và giá trị từng trường.</p>
<h2>Bài tập thực hành</h2>
<p>Một người đặt hai đơn rồi mở lại trang xác nhận đơn thứ hai. Cần bao nhiêu mã riêng biệt?</p>
<p><strong>Gợi ý giải.</strong> Hai mã. Nếu trang xác nhận gửi lại dữ liệu đơn thứ hai, nó vẫn dùng mã của chính đơn ấy.</p>
<h2>Đọc tiếp</h2>
<p><a href="/ma-giam-gia-do-don-hang-tang-them">Có 80 đơn dùng mã giảm giá, bao nhiêu đơn thực sự tăng thêm?</a></p>
<h2>Nguồn tham khảo</h2>
<p><a href="https://support.google.com/analytics/answer/12313109?hl=en">Google Analytics. Minimize duplicate key events with transaction IDs</a>.</p>
<p><a href="https://developers.google.com/analytics/devguides/collection/ga4/ecommerce">Google Analytics. Measure ecommerce</a>.</p>
  `,
};
