import type { Article } from '../../types';

export const chairSearchArticle: Article = {
  id: 234,
  wpId: 0,
  slug: "tim-kiem-bang-hinh-anh-dung-mau-hay-giong-kieu",
  title: "Tìm kiếm bằng hình ảnh, khách muốn đúng mẫu hay chỉ cần giống kiểu?",
  excerpt: "Chấm kết quả tìm bằng ảnh điện thoại theo hai nhu cầu để tránh tính ghế tương tự là đúng mã.",
  category: "AI Marketing & Tự động hóa",
  categorySlug: "ai-marketing",
  topic: "Ứng dụng AI thực chiến",
  tags: [
    "Visual search",
    "AI Marketing"
  ],
  featuredImage: "https://marketing2student.com/images/blog/tim-kiem-bang-hinh-anh-dung-mau-hay-giong-kieu.webp",
  coverAlt: "Điện thoại hiển thị hình chiếc ghế vàng đặt trước ghế thật",
  publishedAt: "2026-12-29",
  modifiedAt: "2026-12-29",
  readTime: "3 phút đọc",
  author: "Marketing2Student",
  authorRole: "Nội dung thực hành Digital Marketing",
  articleFormat: "Hướng dẫn thực hành",
  publicationStatus: "published",
  sourceUrl: "https://mmlab.ie.cuhk.edu.hk/projects/DeepFashion/Consumer2ShopRetrieval.html",
  sourceVerifiedAt: "2026-12-29",
  hasPracticalExercise: true,
  hasAcademicCitation: false,
  content: `
<p>Khách gửi ảnh chiếc ghế vàng trong quán cà phê. Một người muốn mua thêm đúng chiếc ghế đã có ở nhà. Người khác đang tìm cảm hứng cho căn hộ và chỉ cần ghế có tay vịn cong, màu ấm. Cùng một màn hình kết quả có thể khiến người đầu thất vọng nhưng lại rất hữu ích cho người sau.</p>
<h2>Dùng ảnh của người mua để thử</h2>
<p>Bộ đánh giá Consumer-to-shop của DeepFashion nối ảnh quần áo trong đời thường với ảnh cửa hàng. Điểm đáng học khi chuyển sang nội thất là tách ảnh dùng để tìm khỏi ảnh trong danh mục. Nếu lấy ảnh phòng chụp của shop làm truy vấn, máy có thể tìm lại đúng nền và góc chụp quen thuộc.</p>
<p>Hãy chụp cùng mẫu ghế từ bên hông, dưới ánh đèn vàng và khi một phần chân ghế bị bàn che. Ghi mã ghế thật trước khi chạy thử. Chia riêng những ảnh mà cửa hàng chưa từng bán mẫu tương ứng.</p>
<h2>Chấm hai câu hỏi trên cùng màn hình</h2>
<p>Với nhiệm vụ tìm đúng mẫu, đánh dấu thành công khi mã cần tìm xuất hiện trong năm kết quả đầu. Với nhiệm vụ tìm kiểu tương tự, xác định trước tiêu chí về dáng, màu và khoảng giá. Nhờ người chấm xem từng gợi ý mà không biết phiên bản mô hình.</p>
<p>Giả sử 40 ảnh truy vấn đều có mẫu gốc trong kho. Có 24 ảnh tìm được đúng mã trong năm kết quả đầu, nhưng 36 ảnh có ít nhất một lựa chọn hợp kiểu. Hai tỷ lệ 60% và 90% mô tả hai trải nghiệm khác nhau.</p>
<h2>Khi cửa hàng không bán đúng mẫu</h2>
<p>Giữ lại nhóm ảnh không có mẫu gốc và kiểm tra số lần hệ thống vẫn tuyên bố đã tìm thấy đúng sản phẩm. Hiển thị nhãn “Gợi ý tương tự” cùng kích thước ghế để người mua tự so. Một chiếc ghế trông giống có thể cao hơn mặt bàn ở nhà.</p>
<h2>Bài tập thực hành</h2>
<p>Trong 50 truy vấn có 10 mẫu không bán tại shop. Với 40 mẫu có bán, hệ thống tìm đúng 30 mẫu trong năm kết quả đầu. Tỷ lệ tìm đúng trong nhóm có bán là bao nhiêu?</p>
<p><strong>Gợi ý giải.</strong> Lấy 30/40 được 75%. Mười mẫu còn lại dùng để kiểm tra khả năng báo không có hàng tương ứng.</p>
<h2>Đọc tiếp</h2>
<p><a href="/ai-goi-y-san-pham-moi-chua-co-luot-mua">Sản phẩm mới chưa có lượt mua, AI dựa vào đâu để gợi ý?</a></p>
<h2>Nguồn tham khảo</h2>
<p><a href="https://mmlab.ie.cuhk.edu.hk/projects/DeepFashion/Consumer2ShopRetrieval.html">DeepFashion · Consumer-to-shop Clothes Retrieval Benchmark</a>.</p>
  `,
};
