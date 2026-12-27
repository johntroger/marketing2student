import type { Article } from '../../types';

export const retentionUpliftArticle: Article = {
  id: 163,
  wpId: 0,
  slug: "uplift-modeling-chon-khach-giu-chan",
  title: "Uplift modeling giúp chọn khách nào để gọi giữ chân?",
  excerpt: "So mức tăng gia hạn do cuộc gọi tạo ra với chi phí liên hệ, kể cả khi nhóm rủi ro cao nhất ít thay đổi quyết định.",
  category: "AI Marketing & Tự động hóa",
  categorySlug: "ai-marketing",
  topic: "Ứng dụng AI thực chiến",
  tags: [
    "Uplift Modeling",
    "AI Marketing"
  ],
  featuredImage: "https://marketing2student.com/images/blog/uplift-modeling-chon-khach-giu-chan.webp",
  coverAlt: "Người đi bộ nhận món quà bên hai lối đi trên đồi.",
  publishedAt: "2026-12-28",
  modifiedAt: "2026-12-28",
  readTime: "3 phút đọc",
  author: "Marketing2Student",
  authorRole: "Nội dung thực hành Digital Marketing",
  articleFormat: "Hướng dẫn thực hành",
  publicationStatus: "published",
  sourceUrl: "https://link.springer.com/article/10.1007/s10618-023-00917-9",
  sourceVerifiedAt: "2026-12-27",
  hasPracticalExercise: true,
  hasAcademicCitation: true,
  content: `
<p>Bạn còn ngân sách cho 100 cuộc gọi. Nhóm A có nhiều người sắp rời đi vì chuyển nơi ở. Nhóm B ít người muốn nghỉ hơn, nhưng nhiều người đang vướng lịch học và có thể đổi ca. Gọi nhóm nào nếu nhân viên có quyền đổi lịch?</p>
<h2>Đo thay đổi do cuộc gọi</h2>
<p>Mô hình rủi ro dự đoán ai dễ rời đi. Mô hình uplift ước tính chênh lệch xác suất giữa hai phương án can thiệp và đối chứng cho khách có đặc điểm tương tự. Không thể vừa gọi vừa không gọi cùng một người trong cùng hoàn cảnh để nhìn trực tiếp cả hai kết quả.</p>
<p>Nyberg và Klami nghiên cứu cách huấn luyện mô hình uplift khi kết quả cần quan sát hiếm, có sử dụng dữ liệu quảng cáo Criteo. Ví dụ lớp học dưới đây chỉ minh họa cách đọc chênh lệch theo nhóm, chưa phải một mô hình đã huấn luyện.</p>
<h2>Thử gọi trong từng nhóm</h2>
<p>Giả sử ở mỗi nhóm, chọn ngẫu nhiên 100 người để gọi và 100 người giữ quy trình cũ. Tính theo phân công ban đầu dù khách không nghe máy. Nhóm A có 22 người gia hạn ở nhánh gọi và 20 ở nhánh đối chứng. Nhóm B lần lượt có 68 và 55.</p>
<p>Nhóm A tăng 2 điểm phần trăm, nhóm B tăng 13 điểm. Với 100 lượt liên hệ, phần gia hạn tăng thêm ước tính tương ứng là 2 và 13. Trong khi đó, tỷ lệ rời bỏ ở nhánh đối chứng của A lên tới 80%.</p>
<h2>Tính giới hạn chi phí trước khi gọi thêm</h2>
<p>Giả sử mỗi lượt gia hạn mang lại 100.000 đồng lãi góp và một lượt gọi tốn 5.000 đồng. Sau 500.000 đồng chi phí, nhóm A âm 300.000 đồng, nhóm B dương 800.000 đồng. Tạm ưu tiên kiểm chứng lại nhóm B.</p>
<p>Với mẫu nhỏ, khác biệt có thể dao động lớn. Hãy giữ một đợt thử độc lập, theo dõi cả khiếu nại và chỉ liên hệ người đã đồng ý nhận cuộc gọi.</p>
<h2>Bài tập thực hành</h2>
<p>Nếu mỗi lần đổi lịch cho một lượt gia hạn tăng thêm tốn 20.000 đồng, nhóm B còn bao nhiêu?</p>
<p><strong>Gợi ý giải.</strong> Theo giả định chỉ 13 lượt tăng thêm phát sinh phí, trừ thêm 260.000 đồng, còn 540.000 đồng. Nếu khách cũ cũng đổi ca, phải cộng cả chi phí đó.</p>
<h2>Đọc tiếp</h2>
<p><a href="/email-moi-khach-quay-lai-do-tai-kich-hoat">Email mời khách quay lại có hiệu quả nếu tỷ lệ mở tăng?</a></p>
<h2>Nguồn tham khảo</h2>
<p><a href="https://link.springer.com/article/10.1007/s10618-023-00917-9">Nyberg &amp; Klami (2023). Exploring uplift modeling with high class imbalance. Data Mining and Knowledge Discovery</a> · Toàn văn mở · <a href="https://doi.org/10.1007/s10618-023-00917-9">DOI 10.1007/s10618-023-00917-9</a> · <a href="https://www.scimagojr.com/journalsearch.php?q=13579&amp;tip=sid">SJR 2025, Q1, Computer Networks and Communications</a> (mốc đối chiếu tạp chí).</p>
  `,
};
