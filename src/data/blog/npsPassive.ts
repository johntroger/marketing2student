import type { Article } from '../../types';

export const npsPassiveArticle: Article = {
  id: 230,
  wpId: 0,
  slug: "tinh-nps-nhom-trung-lap",
  title: "Tính NPS, vì sao không được bỏ người chấm 7 và 8?",
  excerpt: "Dùng ba nhóm điểm để tính NPS và kiểm tra cách gộp hai chi nhánh có số phản hồi khác nhau.",
  category: "Nghiên cứu thị trường & Insight",
  categorySlug: "nghien-cuu-thi-truong",
  topic: "Đo lường GA4 & ROI",
  tags: [
    "Net Promoter Score",
    "Market Research"
  ],
  featuredImage: "https://marketing2student.com/images/blog/tinh-nps-nhom-trung-lap.webp",
  coverAlt: "Ba thẻ gỗ đỏ, vàng và xanh thể hiện các mức cảm xúc",
  publishedAt: "2026-12-29",
  modifiedAt: "2026-12-29",
  readTime: "3 phút đọc",
  author: "Marketing2Student",
  authorRole: "Nội dung thực hành Digital Marketing",
  articleFormat: "Hướng dẫn thực hành",
  publicationStatus: "published",
  sourceUrl: "https://www.netpromotersystem.com/about/measuring-your-net-promoter-score/",
  sourceVerifiedAt: "2026-12-29",
  hasPracticalExercise: true,
  hasAcademicCitation: false,
  content: `
<p>Một chi nhánh nhận 100 câu trả lời về khả năng giới thiệu dịch vụ cho bạn bè. Có 50 người cho điểm 9 hoặc 10, 30 người cho điểm 7 hoặc 8 và 20 người cho điểm từ 0 đến 6. Hai bạn thực tập lần lượt báo NPS bằng 30 và gần 43. Cả hai đều trừ 20 khỏi 50, nhưng chỉ một người dùng đúng mẫu số.</p>
<h2>Giữ đủ ba nhóm trong phép tính</h2>
<p>Theo Bain, trên thang 0 đến 10, nhóm 9–10 là người ủng hộ, nhóm 7–8 là người trung lập và nhóm 0–6 là người chê. Net Promoter Score lấy phần trăm người ủng hộ trừ phần trăm người chê trên tổng số câu trả lời hợp lệ.</p>
<p>Ở ví dụ trên, NPS bằng 50 trừ 20, tức 30 điểm. Nếu loại 30 người trung lập, mẫu số còn 70. Phép tính 30/70 nhân 100 cho khoảng 42,9 điểm. Sai số đến từ việc đổi tập khách đang được mô tả. Một phiếu không trả lời câu hỏi NPS lại là trường hợp thiếu dữ liệu, cần tách khỏi người đã chọn 7 hoặc 8.</p>
<h2>Gộp chi nhánh bằng số người</h2>
<p>Chi nhánh thứ hai có 20 phản hồi, gồm 16 người ủng hộ, hai người trung lập và hai người chê. NPS là 70. Lấy trung bình hai điểm chi nhánh cho kết quả 50, trong đó mỗi chi nhánh có trọng số bằng nhau.</p>
<p>Nếu câu hỏi là NPS của toàn bộ người trả lời, hãy gộp 66 người ủng hộ và 22 người chê trên 120 phản hồi. Điểm chung bằng (66 − 22) / 120 × 100, xấp xỉ 36,7. Chỉ gộp khi hai nơi dùng cùng câu hỏi và thời điểm khảo sát tương đương.</p>
<h2>Tìm nguyên nhân sau con số</h2>
<p>Đọc câu trả lời mở của nhóm 7–8. Nếu nhiều khách thích nhân viên nhưng gặp khó khi đổi lịch, hãy đo thời gian đổi lịch sau khi cải tiến. NPS cho biết cách khách trả lời câu hỏi giới thiệu, còn hành vi giới thiệu thực tế cần dữ liệu riêng.</p>
<h2>Bài tập thực hành</h2>
<p>Có 80 phản hồi hợp lệ, gồm 40 người ủng hộ, 24 trung lập và 16 người chê. Tính NPS.</p>
<p><strong>Gợi ý giải.</strong> Lấy (40 − 16) / 80 × 100 được 30 điểm. Cả 24 người trung lập vẫn thuộc mẫu số.</p>
<h2>Đọc tiếp</h2>
<p><a href="/dat-ten-chu-de-phan-hoi-khach-hang-bang-ai">AI gom phản hồi thành chủ đề, ai nên đặt tên nhóm?</a></p>
<h2>Nguồn tham khảo</h2>
<p><a href="https://www.netpromotersystem.com/about/measuring-your-net-promoter-score/">Bain &amp; Company · Measuring Your Net Promoter Score</a>.</p>
  `,
};
