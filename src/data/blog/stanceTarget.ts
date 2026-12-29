import type { Article } from '../../types';

export const stanceTargetArticle: Article = {
  id: 244,
  wpId: 0,
  slug: "ai-phan-biet-cam-xuc-va-lap-truong",
  title: "Khách đang khen hay phản đối? Cách dạy AI đọc đúng lập trường",
  excerpt: "Tách sắc thái câu chữ khỏi thái độ đối với một đề xuất cụ thể trước khi tổng hợp ý kiến khách hàng.",
  category: "AI Marketing & Tự động hóa",
  categorySlug: "ai-marketing",
  topic: "Ứng dụng AI thực chiến",
  tags: [
    "Stance detection",
    "AI Marketing"
  ],
  featuredImage: "https://marketing2student.com/images/blog/ai-phan-biet-cam-xuc-va-lap-truong.webp",
  coverAlt: "Hai bàn tay cầm dấu đồng ý và phản đối bên khung hội thoại tím",
  publishedAt: "2026-12-30",
  modifiedAt: "2026-12-30",
  readTime: "3 phút đọc",
  author: "Marketing2Student",
  authorRole: "Nội dung thực hành Digital Marketing",
  articleFormat: "Hướng dẫn thực hành",
  publicationStatus: "published",
  sourceUrl: "https://aclanthology.org/S16-1003/",
  sourceVerifiedAt: "2026-12-30",
  hasPracticalExercise: true,
  hasAcademicCitation: true,
  content: `
<p>“Rất thích đội giao hàng, nhưng xin đừng bỏ lựa chọn nhận tại quầy.” Nếu AI đánh dấu cả câu là tích cực, người đọc báo cáo có thể hiểu khách ủng hộ kế hoạch chuyển hẳn sang giao tận nhà. Phần khen nhân viên đã che mất ý kiến về một quyết định khác.</p>
<h2>Viết điều cần hỏi thành một mệnh đề</h2>
<p>Bài toán nhận diện lập trường tại SemEval 2016 yêu cầu xác định thái độ với một đối tượng đã cho. Người viết có thể bày tỏ quan điểm mà không nêu thẳng tên đối tượng. Đối với cửa hàng, hãy ghi rõ điều cần đánh giá là “bỏ phương thức nhận tại quầy”.</p>
<p>Đọc lại câu mở đầu theo mệnh đề này, nhãn phù hợp là phản đối. Nếu đổi mục tiêu thành “chất lượng đội giao hàng”, người viết lại thể hiện đánh giá tích cực. Hãy giữ nguyên mệnh đề trong suốt đợt phân tích.</p>
<h2>Cho phép AI trả lời chưa đủ căn cứ</h2>
<p>Yêu cầu công cụ trả về nhãn ủng hộ, phản đối hoặc chưa đủ căn cứ, kèm cụm từ làm bằng chứng. Câu “Quầy còn mở đến mấy giờ?” có thể chỉ là câu hỏi lịch làm việc. Ép câu này vào một trong hai phe sẽ tạo ra thông tin mà khách chưa nói.</p>
<p>Thử cho hai người đọc độc lập các câu có chữ “nhưng”, câu trích lời người khác và câu có phủ định. Ghi nguyên nhân bất đồng rồi sửa hướng dẫn trước khi giao cho AI đọc toàn bộ.</p>
<h2>Báo cáo rõ ai nằm trong mẫu số</h2>
<p>Giả sử trong 100 bình luận có 30 ủng hộ, 20 phản đối và 50 chưa rõ. Tỷ lệ ủng hộ là 30% trên toàn bộ bình luận hoặc 60% trong nhóm thể hiện lập trường. Cả hai đều tính được, nhưng tiêu đề “60% khách đồng ý” đã bỏ qua một nửa dữ liệu và đánh đồng bình luận với khách.</p>
<h2>Bài tập thực hành</h2>
<p>Trong 80 bình luận có 24 ủng hộ, 16 phản đối và 40 chưa rõ. Tỷ lệ phản đối trong nhóm có lập trường là bao nhiêu?</p>
<p><strong>Gợi ý giải.</strong> Có 40 bình luận thể hiện lập trường. Trong đó 16 phản đối, tức 40%.</p>
<h2>Đọc tiếp</h2>
<p><a href="/ai-loc-ten-thuong-hieu-trung-tu-thong-dung">AI đếm lượt nhắc thương hiệu thế nào khi tên trùng từ thông dụng?</a></p>
<h2>Nguồn tham khảo</h2>
<p><a href="https://aclanthology.org/S16-1003/">SemEval-2016 Task 6 · Detecting Stance in Tweets</a>.</p>
  `,
};
