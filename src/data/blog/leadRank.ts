import type { Article } from '../../types';

export const leadRankArticle: Article = {
  id: 171,
  wpId: 0,
  slug: "ai-lead-scoring-chon-khach-goi-truoc",
  title: "AI Lead Scoring có chọn đúng 20 khách cần gọi trước?",
  excerpt: "So danh sách AI với quy tắc hiện tại trong cùng hạn mức gọi và kiểm tra số cuộc hẹn thực sự diễn ra.",
  category: "AI Marketing & Tự động hóa",
  categorySlug: "ai-marketing",
  topic: "Ứng dụng AI thực chiến",
  tags: [
    "Lead Scoring",
    "AI Marketing"
  ],
  featuredImage: "https://marketing2student.com/images/blog/ai-lead-scoring-chon-khach-goi-truoc.webp",
  coverAlt: "Quân cờ vàng trên bậc cao giữa nhiều quân cờ trắng.",
  publishedAt: "2026-12-28",
  modifiedAt: "2026-12-28",
  readTime: "3 phút đọc",
  author: "Marketing2Student",
  authorRole: "Nội dung thực hành Digital Marketing",
  articleFormat: "Hướng dẫn thực hành",
  publicationStatus: "published",
  sourceUrl: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9890437/",
  sourceVerifiedAt: "2026-12-28",
  hasPracticalExercise: true,
  hasAcademicCitation: true,
  content: `
<p>Sáng thứ Hai có 200 người để lại thông tin sau hội chợ. Đội bán hàng chỉ gọi kịp 20 người trước giờ ăn trưa. Nếu nhà cung cấp AI báo mô hình đúng 90%, bạn vẫn chưa biết trong 20 số đầu tiên có bao nhiêu người thực sự muốn gặp.</p>
<h2>Chấm điểm cho kết quả nào?</h2>
<p>Hãy viết một câu trước khi mở bảng tính. “Mỗi sáng, chọn 20 đầu mối có khả năng tham gia buổi giới thiệu sản phẩm trong 14 ngày.” Một khách đồng ý hẹn rồi vắng mặt chưa đạt tiêu chí này. Chỉ lấy thông tin đã có trước giờ lập danh sách.</p>
<p>Wu, Andreev và Benyoucef tổng hợp các cách chấm điểm truyền thống và dự báo trong quản lý khách hàng tiềm năng. Bài tổng quan giúp phân biệt phương pháp. Hạn mức 20 cuộc gọi dưới đây do nhóm biên tập đặt ra để minh họa.</p>
<h2>Đọc phần đầu danh sách</h2>
<p>Giả sử cả 200 người đều được tiếp cận theo cùng một quy trình trong đợt thử trước. Sau 14 ngày có 30 người dự buổi giới thiệu. Từ dữ liệu tại thời điểm hội chợ, dựng lại hai bảng xếp hạng, một theo số lần tương tác và một theo AI.</p>
<p>Trong 20 vị trí đầu, cách cũ có 5 người đã dự, AI có 8. Tỷ lệ trúng trong 20 vị trí đầu, hay precision@20, lần lượt là 25% và 40%. Tính trên toàn danh sách thì chỉ 15% tham dự. AI tìm thấy 8 trong 30 người có kết quả, vẫn còn 22 người ngoài nhóm ưu tiên.</p>
<h2>Thử nghiệm trên khách mới</h2>
<p>Nếu trước đây chỉ người điểm cao được gọi, dữ liệu lịch sử dễ ưu ái quy tắc cũ. Hãy chia ngẫu nhiên khách mới vào hai nhóm, áp dụng một cách xếp hạng cho mỗi nhóm và giữ tỷ lệ được gọi như nhau. Luân phiên nhân viên để tránh dồn người giỏi vào một nhánh.</p>
<p>Ghi cả số cuộc hẹn diễn ra và tổng thời gian gọi. Nếu AI xếp nhiều khách phức tạp lên đầu, số cuộc hẹn trên mỗi giờ có thể giảm dù tỷ lệ trúng tăng.</p>
<h2>Bài tập thực hành</h2>
<p>Nếu chỉ gọi được 10 người và 6 người trong nhóm này đến hẹn, precision@10 là bao nhiêu?</p>
<p><strong>Gợi ý giải.</strong> 6 chia 10 bằng 60%. Chưa thể suy ra tỷ lệ của 10 người tiếp theo nếu thiếu dữ liệu.</p>
<h2>Đọc tiếp</h2>
<p><a href="/ai-ghep-ho-so-doanh-nghiep-trung-crm">AI phát hiện hai hồ sơ CRM giống nhau, khi nào nên gộp?</a></p>
<h2>Nguồn tham khảo</h2>
<p><a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9890437/">Wu, Andreev &amp; Benyoucef (trực tuyến 2023). The state of lead scoring models and their impact on sales performance. Information Technology and Management</a> · Toàn văn mở · <a href="https://doi.org/10.1007/s10799-023-00388-w">DOI 10.1007/s10799-023-00388-w</a> · <a href="https://www.scimagojr.com/journalsearch.php?q=144639&amp;tip=sid">SJR 2025, Q1, Communication</a> (mốc đối chiếu tạp chí).</p>
  `,
};
