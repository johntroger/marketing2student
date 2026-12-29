import type { Article } from '../../types';

export const shotBoundaryAuditArticle: Article = {
  id: 212,
  wpId: 0,
  slug: "ai-tach-canh-video-quang-cao",
  title: "AI tách một video thành 18 cảnh, có nên tin con số đó?",
  excerpt: "Dùng mốc cắt thật để tìm cảnh bị bỏ sót, điểm cắt giả do đèn flash và sai lệch khi đo nhịp dựng.",
  category: "AI Marketing & Tự động hóa",
  categorySlug: "ai-marketing",
  topic: "Ứng dụng AI thực chiến",
  tags: [
    "Shot detection",
    "AI Marketing"
  ],
  featuredImage: "https://marketing2student.com/images/blog/ai-tach-canh-video-quang-cao.webp",
  coverAlt: "Dải phim chuyển từ quả chanh sang ly nước chanh",
  publishedAt: "2026-12-29",
  modifiedAt: "2026-12-29",
  readTime: "3 phút đọc",
  author: "Marketing2Student",
  authorRole: "Nội dung thực hành Digital Marketing",
  articleFormat: "Hướng dẫn thực hành",
  publicationStatus: "published",
  sourceUrl: "https://www.mdpi.com/1099-4300/20/4/214",
  sourceVerifiedAt: "2026-12-29",
  hasPracticalExercise: true,
  hasAcademicCitation: true,
  content: `
<p>Trong đoạn quảng cáo nước chanh, ánh đèn bật sáng khi mở nắp chai. AI đánh dấu thêm một điểm cắt ngay lúc đó dù máy quay vẫn chạy liên tục. Vài giây sau, cảnh vườn chanh tan dần vào cảnh ly nước. Lần này công cụ lại bỏ qua. Tổng số cảnh có thể đúng trong khi cả hai mốc đều sai.</p>
<h2>Chốt đơn vị trước khi tính nhịp dựng</h2>
<p>Một cảnh quay liên tục có thể gồm nhiều chuyển động và nhiều hành động. Tổng quan của Abdulhussain và cộng sự phân biệt chuyển cảnh tức thời với chuyển cảnh diễn ra dần. Trong bài này, đơn vị đếm là đoạn quay liên tục, gọi là shot. Một phân cảnh kể chuyện có thể chứa nhiều shot.</p>
<p>Với bản dựng không có đoạn trống, 17 điểm chuyển bên trong video chia nó thành 18 shot. Đừng cộng thêm điểm bắt đầu và kết thúc vào 17 điểm chuyển ấy.</p>
<h2>Chấm từng mốc, mỗi mốc chỉ ghép một lần</h2>
<p>Cho người dựng đánh dấu bản chuẩn trước khi xem kết quả máy. Với cắt thẳng, nhóm có thể chấp nhận sai lệch hai khung hình. Với đoạn tan dần, ghi cả thời điểm bắt đầu và kết thúc rồi cho phép một dự đoán trong khoảng đó. Đây là quy ước thử nghiệm có thể điều chỉnh theo yêu cầu công việc.</p>
<p>Giả sử bản chuẩn có 17 điểm và máy báo 17 điểm. Chỉ 15 cặp khớp. Vậy có hai báo động giả và hai chuyển cảnh bị bỏ sót. Nếu máy báo ba lần trong cùng một đoạn tan dần, chỉ một lần được tính đúng.</p>
<h2>Đừng để số trung bình che đoạn kết</h2>
<p>Một video dài 36 giây với 18 shot có độ dài trung bình hai giây mỗi shot. Nếu riêng cảnh cuối giữ logo tám giây, 17 shot trước chỉ còn 28 giây. Khi so sánh hai phiên bản, tách đoạn kết để xem phần kể chuyện thực sự thay đổi ra sao.</p>
<h2>Bài tập thực hành</h2>
<p>Video dài 30 giây có chín điểm cắt bên trong. Đoạn cuối dài 12 giây. Tính độ dài trung bình của các shot trước đoạn cuối.</p>
<p><strong>Gợi ý giải.</strong> Có mười shot. Chín shot đầu dùng 18 giây, trung bình hai giây mỗi shot.</p>
<h2>Đọc tiếp</h2>
<p><a href="/ai-tim-canh-video-do-mrr">AI tìm cảnh trong kho video có nhanh hơn? Thử chấm bằng MRR</a></p>
<h2>Nguồn tham khảo</h2>
<p><a href="https://www.mdpi.com/1099-4300/20/4/214">Abdulhussain et al. (2018) · Methods and Challenges in Shot Boundary Detection: A Review</a> · Toàn văn miễn phí · <a href="https://doi.org/10.3390/e20040214">DOI 10.3390/e20040214</a> · <a href="https://www.scimagojr.com/journalsearch.php?q=13715&amp;tip=sid">SJR 2025, Q2, Electrical and Electronic Engineering</a> (mốc đối chiếu tạp chí).</p>
  `,
};
