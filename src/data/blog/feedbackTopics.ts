import type { Article } from '../../types';

export const feedbackTopicsArticle: Article = {
  id: 224,
  wpId: 0,
  slug: "dat-ten-chu-de-phan-hoi-khach-hang-bang-ai",
  title: "AI gom phản hồi thành chủ đề, ai nên đặt tên nhóm?",
  excerpt: "Đọc từ khóa cùng phản hồi gốc để tránh gộp giao trễ và cập nhật trạng thái chậm vào cùng một lỗi.",
  category: "AI Marketing & Tự động hóa",
  categorySlug: "ai-marketing",
  topic: "Ứng dụng AI thực chiến",
  tags: [
    "Topic modeling",
    "AI Marketing"
  ],
  featuredImage: "https://marketing2student.com/images/blog/dat-ten-chu-de-phan-hoi-khach-hang-bang-ai.webp",
  coverAlt: "Các bong bóng hội thoại nhiều màu tụ thành nhóm",
  publishedAt: "2026-12-29",
  modifiedAt: "2026-12-29",
  readTime: "3 phút đọc",
  author: "Marketing2Student",
  authorRole: "Nội dung thực hành Digital Marketing",
  articleFormat: "Hướng dẫn thực hành",
  publicationStatus: "published",
  sourceUrl: "https://journals.sagepub.com/doi/full/10.1177/25152459231160105",
  sourceVerifiedAt: "2026-12-29",
  hasPracticalExercise: true,
  hasAcademicCitation: true,
  content: `
<p>Trên bảng phân tích của một cửa hàng, AI xếp các từ “chờ”, “giao”, “đơn” và “chậm” vào cùng một chủ đề. Trưởng nhóm đặt tên là giao hàng trễ và chuyển việc sang kho. Đọc kỹ mới thấy một khách viết “Hàng giao từ sáng mà tối ứng dụng vẫn bảo chờ”. Người cần nhận phản hồi này có lẽ là nhóm phụ trách ứng dụng.</p>
<h2>Đọc những câu đại diện và cả câu khó xếp</h2>
<p>Hướng dẫn của Weston và cộng sự bàn về cách chọn số lượng và đặt nhãn cho chủ đề trong mô hình hóa văn bản. Một danh sách từ có trọng số cao là đầu mối để đọc dữ liệu. Cùng một từ có thể gắn với nhiều tình huống khác nhau.</p>
<p>Hãy lấy mười câu được mô hình gắn mạnh với chủ đề, sau đó thêm mười câu có mức liên quan gần nhau giữa hai chủ đề. Loại thông tin nhận diện trước khi chia cho người đọc. Nhóm thứ hai giúp tìm đường ranh mà các ví dụ điển hình dễ che mất.</p>
<h2>Viết định nghĩa có ví dụ loại trừ</h2>
<p>Với nhãn “Giao sau hẹn”, yêu cầu câu nói rõ hàng tới muộn so với mốc đã hứa. Với nhãn “Trạng thái cập nhật muộn”, yêu cầu có chênh lệch giữa sự kiện thật và trạng thái trên hệ thống. Câu “Tôi chờ lâu quá” được giữ ở nhóm chưa rõ cho đến khi có thêm ngữ cảnh.</p>
<p>Cho hai người áp dụng hướng dẫn độc lập trên cùng một tập mới. Nếu họ hay bất đồng ở phản hồi vừa giao trễ vừa cập nhật muộn, cho phép gắn hai nhãn và quy định cách đếm theo mã phản hồi.</p>
<h2>Đừng suy rộng từ mẫu đã chọn</h2>
<p>Giả sử 8 trong 20 câu được đọc kỹ nói về cập nhật trạng thái. Đây là tín hiệu để sửa tên nhóm. Vì chủ động chọn cả câu dễ lẫn câu khó, chưa thể kết luận 40% khách của cửa hàng gặp lỗi ứng dụng. Muốn ước tính tỷ lệ, hãy kiểm tra trên mẫu ngẫu nhiên khác.</p>
<h2>Bài tập thực hành</h2>
<p>Có 30 phản hồi về giao trễ, 18 về trạng thái và 6 thuộc cả hai. Có bao nhiêu phản hồi riêng biệt?</p>
<p><strong>Gợi ý giải.</strong> Cộng 30 với 18 rồi trừ 6 phản hồi bị đếm hai lần, còn 42.</p>
<h2>Đọc tiếp</h2>
<p><a href="/sai-lech-khong-phan-hoi-khao-sat">Khảo sát có 300 người trả lời, nhóm khách nào đang vắng mặt?</a></p>
<h2>Nguồn tham khảo</h2>
<p><a href="https://journals.sagepub.com/doi/full/10.1177/25152459231160105">Weston et al. (2023) · Selecting the Number and Labels of Topics in Topic Modeling: A Tutorial</a> · Toàn văn miễn phí · <a href="https://doi.org/10.1177/25152459231160105">DOI 10.1177/25152459231160105</a> · <a href="https://www.scimagojr.com/journalsearch.php?q=21101046404&amp;tip=sid">SJR 2025, Q1, Psychology (miscellaneous)</a> (mốc đối chiếu tạp chí).</p>
  `,
};
