import type { Article } from '../../types';

export const altContextArticle: Article = {
  id: 191,
  wpId: 0,
  slug: "viet-alt-anh-san-pham-bang-ai",
  title: "Dùng AI viết alt cho ảnh sản phẩm, khi nào nên để trống?",
  excerpt: "Thử cùng một ảnh ở ba vị trí để chọn thông tin cần mô tả, tránh lặp tên hàng và giữ đúng chức năng của liên kết.",
  category: "AI Marketing & Tự động hóa",
  categorySlug: "ai-marketing",
  topic: "Ứng dụng AI thực chiến",
  tags: [
    "Image Accessibility",
    "AI Marketing"
  ],
  featuredImage: "https://marketing2student.com/images/blog/viet-alt-anh-san-pham-bang-ai.webp",
  coverAlt: "Ba lô vải đỏ có khóa kéo và túi bên trên nền xanh nhạt.",
  publishedAt: "2026-12-29",
  modifiedAt: "2026-12-29",
  readTime: "3 phút đọc",
  author: "Marketing2Student",
  authorRole: "Nội dung thực hành Digital Marketing",
  articleFormat: "Hướng dẫn thực hành",
  publicationStatus: "published",
  sourceUrl: "https://www.w3.org/WAI/tutorials/images/decision-tree/",
  sourceVerifiedAt: "2026-12-29",
  hasPracticalExercise: true,
  hasAcademicCitation: false,
  content: `
<p>AI mô tả rất chính xác chiếc ba lô đỏ đặt trên nền xanh. Bạn dán câu ấy vào mọi ảnh trong cửa hàng. Đến khi nghe thử bằng trình đọc màn hình, bạn nhận ra khách phải nghe “ba lô đỏ” ba lần mà vẫn chưa biết bấm vào đâu để xem mặt sau.</p>
<h2>Bắt đầu bằng nhiệm vụ của ảnh</h2>
<p>Văn bản thay thế, thường gọi là alt, giúp truyền đạt thông tin hoặc chức năng khi người đọc không nhìn thấy ảnh. Cây quyết định của W3C phân biệt ảnh có thông tin, ảnh có chức năng và ảnh chỉ trang trí. Cùng một tệp có thể cần những cách viết khác nhau tùy vị trí.</p>
<p>Thử ẩn ảnh đi và đọc phần còn lại. Khách mất thông tin nào để chọn sản phẩm? Nếu không thấy nút nữa, họ còn biết thao tác đó làm gì không? Câu trả lời là dữ liệu đầu vào cho AI.</p>
<h2>Ba cách dùng một bức ảnh</h2>
<p>Ở trang chi tiết, nếu ảnh cho thấy đặc điểm chưa có trong văn bản, thử “Ba lô đỏ có túi lưới bên hông và khóa kéo đôi”. Đừng thêm “chống nước” chỉ vì vải trông bóng. Kiểm tra lại tính năng này trong hồ sơ sản phẩm.</p>
<p>Ở thẻ danh mục, nếu ảnh chỉ lặp đúng tên hàng và nằm trong cùng liên kết với tên đã hiển thị, có thể dùng alt rỗng (alt=""). Nếu ảnh là nội dung duy nhất của liên kết, hãy đặt tên cho đích đến, chẳng hạn “Xem ba lô đỏ mẫu R12”. Bỏ hẳn thuộc tính alt và đặt alt rỗng là hai cách làm khác nhau.</p>
<h2>Gửi cả ngữ cảnh cho AI</h2>
<p>Thử yêu cầu “Đây là ảnh thứ ba ở trang sản phẩm. Hai ảnh trước đã cho thấy màu và mặt trước. Hãy mô tả riêng chi tiết mới nhìn thấy, liệt kê điều chưa chắc và không suy đoán chất liệu.” Sau đó đối chiếu bản nháp với ảnh gốc.</p>
<p>Kiểm tra lại bằng cách nghe lần lượt tên sản phẩm, liên kết và nút đổi ảnh. Nếu nút đã có tên phù hợp trong giao diện hỗ trợ tiếp cận, tránh để ảnh con đọc lặp tên nút.</p>
<h2>Bài tập thực hành</h2>
<p>Ảnh một mũi tên là nội dung duy nhất trong nút chuyển ảnh chưa có tên. Nên dùng “mũi tên” hay “Xem ảnh tiếp theo”?</p>
<p><strong>Gợi ý giải.</strong> Chọn “Xem ảnh tiếp theo” để người sử dụng biết kết quả của thao tác.</p>
<h2>Đọc tiếp</h2>
<p><a href="/tim-bai-viet-mo-coi-thieu-lien-ket-noi-bo">Bài có trong sitemap nhưng khách vào từ đâu? Cách tìm trang mồ côi</a></p>
<h2>Nguồn tham khảo</h2>
<p><a href="https://www.w3.org/WAI/tutorials/images/decision-tree/">W3C Web Accessibility Initiative. An alt Decision Tree</a>.</p>
  `,
};
