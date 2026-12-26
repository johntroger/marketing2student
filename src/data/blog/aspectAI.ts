import type { Article } from '../../types';

export const aspectAIArticle: Article = {
  id: 153,
  wpId: 0,
  slug: "ai-phan-tich-cam-xuc-theo-khia-canh",
  title: "AI đọc review “trà ngon nhưng giao chậm” nên gắn nhãn gì?",
  excerpt: "Tách từng khía cạnh trong một đánh giá, giữ câu làm bằng chứng và đo lỗi theo bộ phận cần hành động.",
  category: "AI Marketing & Tự động hóa",
  categorySlug: "ai-marketing",
  topic: "Ứng dụng AI thực chiến",
  tags: ["Sentiment Analysis","AI Marketing"],
  featuredImage: "https://marketing2student.com/images/blog/ai-phan-tich-cam-xuc-theo-khia-canh.webp",
  coverAlt: "Hai bong bóng vui buồn bốc lên từ tách trà màu nước.",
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
<p>Quản lý quán trà thấy tỷ lệ đánh giá trung lập tăng. Đọc kỹ, chị gặp hàng loạt câu kiểu “trà thơm, đá tan hết mới giao tới”. Nếu cộng lời khen và lời chê thành một điểm giữa, cả bếp lẫn đội giao hàng đều mất thông tin.</p>
<h2>Một đánh giá có thể tạo nhiều dòng</h2>
<p>Huang và Rust đưa phân tích cảm xúc vào khung ứng dụng AI để hiểu khách hàng. Khung này không kiểm định độ chính xác khi đọc tiếng Việt. Với quán trà, hãy thử lưu từng nhận xét thành một dòng có mã đánh giá, khía cạnh, sắc thái và cụm từ gốc.</p>
<p>Với câu trên, ghi hương vị là tích cực với bằng chứng “trà thơm”. Ghi trải nghiệm nhận hàng là tiêu cực với bằng chứng “đá tan hết mới giao tới”. Chưa đủ thông tin để quy lỗi cho tài xế vì thời gian chờ tại quán cũng có thể dài.</p>
<h2>Viết yêu cầu để AI biết khi nào nên dừng</h2>
<p>Có thể thử câu lệnh sau trên văn bản đã bỏ thông tin cá nhân. “Chỉ dùng các nhóm hương vị, bao bì, giao nhận và giá. Trích nguyên cụm từ hỗ trợ từng nhãn. Bỏ qua nhóm không được nhắc. Nếu có dấu hiệu mỉa mai hoặc không xác định được đối tượng, chuyển người đọc lại.”</p>
<p>Đưa thêm câu “giao nhanh ghê, chờ đúng hai tiếng” vào bộ kiểm tra. Nếu hệ thống chọn tích cực chỉ vì chữ “nhanh”, hãy lưu đây là ca kiểm thử cho lần đổi mô hình tiếp theo.</p>
<h2>Mẫu số nào cho báo cáo tuần?</h2>
<p>Ví dụ giả định có 100 đánh giá, 40 đánh giá nhắc giao nhận và 12 trong số đó chê giao nhận. Tỷ lệ chê trong nhóm có đề cập là 30%. Tỷ lệ trên toàn bộ đánh giá là 12%. Đếm mỗi mã một lần cho mỗi khía cạnh dù khách lặp lại ba lần.</p>
<p>Trước khi đổi đối tác giao hàng, ghép những ca bị chê với giờ hoàn tất pha chế và giờ lấy hàng để tìm đoạn chờ dài.</p>
<h2>Bài tập thực hành</h2>
<p>“Ly chắc, nắp hơi lỏng, vị vừa.” Đội bao bì nên nhận gì?</p>
<p><strong>Gợi ý giải.</strong> Giữ cả hai bằng chứng về ly và nắp dưới cùng mã đánh giá. Báo lỗi nắp để kiểm tra, đồng thời tách lời khen hương vị sang nhóm sản phẩm.</p>
<h2>Đọc tiếp</h2>
<p><a href="/phan-tich-ty-le-tra-hang-theo-kich-co">Cỡ áo nào đáng kiểm tra trước khi khách trả hàng?</a></p>
<h2>Nguồn tham khảo</h2>
<p><a href="https://link.springer.com/article/10.1007/s11747-020-00749-9">Huang &amp; Rust (2021). A strategic framework for artificial intelligence in marketing. Journal of the Academy of Marketing Science</a> · Toàn văn mở · <a href="https://doi.org/10.1007/s11747-020-00749-9">DOI 10.1007/s11747-020-00749-9</a> · <a href="https://www.scimagojr.com/journalsearch.php?q=24385&amp;tip=sid">SJR 2025, Q1, Business and International Management</a> (mốc đối chiếu tạp chí).</p>
  `,
};
