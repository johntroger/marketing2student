import type { Article } from '../../types';

export const recommendAIArticle: Article = {
  id: 155,
  wpId: 0,
  slug: "he-goi-y-ai-do-do-phu-san-pham",
  title: "AI cứ gợi ý cùng vài món bán chạy, đo độ phủ ra sao?",
  excerpt: "Đếm sản phẩm riêng biệt đã xuất hiện và kiểm tra mức tập trung lượt hiển thị trước khi đổi thuật toán gợi ý.",
  category: "AI Marketing & Tự động hóa",
  categorySlug: "ai-marketing",
  topic: "Ứng dụng AI thực chiến",
  tags: ["Recommender Systems","AI Marketing"],
  featuredImage: "https://marketing2student.com/images/blog/he-goi-y-ai-do-do-phu-san-pham.webp",
  coverAlt: "Giày thể thao màu cam giữa các mảnh ảnh phụ kiện đen trắng.",
  publishedAt: "2026-12-26",
  modifiedAt: "2026-12-26",
  readTime: "3 phút đọc",
  author: "Marketing2Student",
  authorRole: "Nội dung thực hành Digital Marketing",
  articleFormat: "Hướng dẫn thực hành",
  publicationStatus: "published",
  sourceUrl: "https://link.springer.com/article/10.1007/s11747-020-00749-9",
  sourceVerifiedAt: "2026-12-26",
  hasPracticalExercise: true,
  hasAcademicCitation: true,
  content: `
<p>Cửa hàng giày có 200 phụ kiện sẵn bán. Bạn mở năm trang giày khác nhau và lần nào cũng thấy đôi tất trắng. Đó có thể là một gợi ý hợp lý cho nhiều người. Muốn biết những mặt hàng khác còn cơ hội xuất hiện hay không, cần nhìn toàn bộ lượt gợi ý.</p>
<h2>Lập danh sách đủ điều kiện</h2>
<p>Trong khung của Huang và Rust, hệ gợi ý là một cách dùng dữ liệu để cá nhân hóa. Khung này không quy định mức độ phủ tối ưu. Bài thực hành dưới đây đo mức phân bổ cơ hội giữa các mặt hàng.</p>
<p>Chọn một tuần, một thị trường và một vị trí trên trang. Cố định danh sách hàng đủ tồn kho và giao được trong kỳ thử. Nếu khách chỉ thấy mẫu túi, hãy đếm mẫu thay vì từng màu chưa hiển thị. Lưu mã mẫu khi thẻ thực sự vào vùng nhìn thấy.</p>
<h2>Hai hệ thống có thể cùng độ phủ</h2>
<p>Giả sử có 1.000 lượt hiển thị thẻ. Hệ A đưa 50 mẫu khác nhau lên màn hình trong số 200 mẫu đủ điều kiện. Độ phủ là 25%. Nếu 5 mẫu đầu chiếm 700 lượt, phần còn lại chỉ nhận 300 lượt.</p>
<p>Hệ B cũng phủ 50 mẫu nhưng 5 mẫu đầu chỉ chiếm 400 lượt. Cùng độ phủ, mức tập trung ở nhóm đầu giảm từ 70% xuống 40%. Chưa biết khách có tìm được món phù hợp hơn hay không.</p>
<h2>Thử một vị trí dành cho khám phá</h2>
<p>Chia ngẫu nhiên theo khách, giữ ba vị trí đầu như cũ và thử dành vị trí thứ tư cho món ít xuất hiện nhưng tương thích với đôi giày. Giữ nguyên giá và số thẻ. Đo tỷ lệ đơn có phụ kiện trên toàn bộ khách được phân nhóm, kể cả người không nhấp.</p>
<p>Đọc thêm tỷ lệ trả phụ kiện. Nếu khách mua nhiều nhưng trả vì sai kích thước, hãy sửa điều kiện tương thích trước khi tiếp tục tăng độ phủ.</p>
<h2>Bài tập thực hành</h2>
<p>Hệ C hiển thị 80 mẫu, trong đó 5 mẫu đầu chiếm 800 trên 1.000 lượt. Báo cáo thế nào?</p>
<p><strong>Gợi ý giải.</strong> Độ phủ tăng lên 40% nhưng nhóm đầu chiếm 80% lượt. Danh mục xuất hiện rộng hơn trong khi lượt xem tập trung hơn.</p>
<h2>Đọc tiếp</h2>
<p><a href="/ga4-gio-hang-den-thanh-toan">GA4 ghi nhận nhiều lượt thêm giỏ nhưng ít thanh toán, kiểm tra từ đâu?</a></p>
<h2>Nguồn tham khảo</h2>
<p><a href="https://link.springer.com/article/10.1007/s11747-020-00749-9">Huang &amp; Rust (2021). A strategic framework for artificial intelligence in marketing. Journal of the Academy of Marketing Science</a> · Toàn văn mở · <a href="https://doi.org/10.1007/s11747-020-00749-9">DOI 10.1007/s11747-020-00749-9</a> · <a href="https://www.scimagojr.com/journalsearch.php?q=24385&amp;tip=sid">SJR 2025, Q1, Business and International Management</a> (mốc đối chiếu tạp chí).</p>
  `,
};
