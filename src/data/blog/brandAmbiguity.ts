import type { Article } from '../../types';

export const brandAmbiguityArticle: Article = {
  id: 241,
  wpId: 0,
  slug: "ai-loc-ten-thuong-hieu-trung-tu-thong-dung",
  title: "AI đếm lượt nhắc thương hiệu thế nào khi tên trùng từ thông dụng?",
  excerpt: "Tự kiểm tra bộ lọc bằng các câu nói về một quán tên Cam, quả cam và màu cam.",
  category: "AI Marketing & Tự động hóa",
  categorySlug: "ai-marketing",
  topic: "Ứng dụng AI thực chiến",
  tags: [
    "Brand disambiguation",
    "AI Marketing"
  ],
  featuredImage: "https://marketing2student.com/images/blog/ai-loc-ten-thuong-hieu-trung-tu-thong-dung.webp",
  coverAlt: "Kính lúp phóng lớn quả cam bên chai nước và cửa hàng màu cam",
  publishedAt: "2026-12-30",
  modifiedAt: "2026-12-30",
  readTime: "3 phút đọc",
  author: "Marketing2Student",
  authorRole: "Nội dung thực hành Digital Marketing",
  articleFormat: "Hướng dẫn thực hành",
  publicationStatus: "published",
  sourceUrl: "https://www.damianospina.com/publication/spina-2013-discovering/spina-2013-discovering.pdf",
  sourceVerifiedAt: "2026-12-30",
  hasPracticalExercise: true,
  hasAcademicCitation: true,
  content: `
<p>Quán nước giả định mang tên Cam mở chi nhánh thứ hai. Sáng hôm sau, công cụ lắng nghe mạng xã hội báo 500 bài có chữ “cam”. Trong đó có ảnh áo khoác màu cam, công thức nước ép và cả lời rủ “chiều ra Cam ngồi nhé”. Trước khi báo tin khai trương được chú ý, nhóm cần biết có bao nhiêu câu thực sự nói về quán.</p>
<h2>Tìm dấu hiệu nằm quanh tên</h2>
<p>Spina và cộng sự nghiên cứu cách tìm từ khóa giúp phân biệt các nghĩa của tên doanh nghiệp trên Twitter. Khi áp dụng cho quán, hãy lấy mẫu câu thật rồi đánh dấu chi tiết giúp người đọc nhận ra đúng địa điểm. Tên đường, món đặc trưng và tài khoản được gắn thẻ là những manh mối có giá trị.</p>
<p>Đừng loại ngay mọi câu có chữ “ép”. Câu “Cam đường Hoa hết nước ép rồi” vẫn có thể nói về cửa hàng. Cho AI trả về cả cụm từ làm căn cứ và cho phép chọn nhãn chưa rõ khi thiếu ngữ cảnh.</p>
<h2>Chấm cả hai phía của bộ lọc</h2>
<p>Giả sử hai người cùng đọc 100 bài có chứa từ khóa và thống nhất 40 bài nói về quán. AI giữ lại 45 bài, trong đó có 36 bài đúng. Trong danh sách được giữ, độ chính xác là 36/45 = 80%. So với 40 bài liên quan trong mẫu, công cụ tìm được 90%.</p>
<p>Bốn bài bị bỏ sót đáng đọc kỹ như chín bài bị giữ nhầm. Nếu cả bốn đều dùng tên viết tắt của chi nhánh, hãy bổ sung ví dụ về cách gọi đó rồi chấm trên mẫu mới.</p>
<h2>Ghi rõ giới hạn khi báo cáo</h2>
<p>Mẫu trên chỉ gồm bài có chữ cam. Một người đăng ảnh biển hiệu và viết “quán mới ở góc phố” có thể vắng mặt ngay từ bước thu thập. Ghi rõ nguồn, thời gian và truy vấn để người xem hiểu con số đo được.</p>
<h2>Bài tập thực hành</h2>
<p>Trong 60 bài AI giữ lại có 48 bài đúng. Người đọc độc lập tìm được tổng cộng 54 bài đúng trong mẫu. Tính hai tỷ lệ.</p>
<p><strong>Gợi ý giải.</strong> Độ chính xác trong danh sách giữ lại là 80%. Tỷ lệ tìm được trong số bài liên quan là 48/54, xấp xỉ 88,9%.</p>
<h2>Đọc tiếp</h2>
<p><a href="/ai-loc-bai-dang-gan-trung-jaccard">Một thông báo được đăng lại 200 lần, AI nên đếm mấy ý kiến?</a></p>
<h2>Nguồn tham khảo</h2>
<p><a href="https://www.damianospina.com/publication/spina-2013-discovering/spina-2013-discovering.pdf">Spina, Gonzalo &amp; Amigó (2013) · Discovering filter keywords for company name disambiguation in Twitter</a> · Toàn văn miễn phí · <a href="https://doi.org/10.1016/j.eswa.2013.03.001">DOI 10.1016/j.eswa.2013.03.001</a> · <a href="https://www.scimagojr.com/journalsearch.php?q=24201&amp;tip=sid">SJR 2025, Q1, Engineering (miscellaneous)</a> (mốc đối chiếu tạp chí).</p>
  `,
};
