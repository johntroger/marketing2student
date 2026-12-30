import type { Article } from '../../types';

export const permutationSignalsArticle: Article = {
  id: 253,
  wpId: 0,
  slug: "ai-giai-thich-du-doan-hoan-vi-bien",
  title: "AI dựa vào tín hiệu nào để đoán khách mua? Thử xáo trộn một cột",
  excerpt: "Đọc mức giảm điểm dự báo sau khi hoán vị dữ liệu và tránh nhầm biến quan trọng với nguyên nhân tạo đơn.",
  category: "AI Marketing & Tự động hóa",
  categorySlug: "ai-marketing",
  topic: "Ứng dụng AI thực chiến",
  tags: [
    "Permutation importance",
    "AI Marketing"
  ],
  featuredImage: "https://marketing2student.com/images/blog/ai-giai-thich-du-doan-hoan-vi-bien.webp",
  coverAlt: "Hai bàn tay xáo các thẻ dữ liệu có biểu đồ màu",
  publishedAt: "2026-12-30",
  modifiedAt: "2026-12-30",
  readTime: "3 phút đọc",
  author: "Marketing2Student",
  authorRole: "Nội dung thực hành Digital Marketing",
  articleFormat: "Hướng dẫn thực hành",
  publicationStatus: "published",
  sourceUrl: "https://link.springer.com/article/10.1186/1471-2105-11-110",
  sourceVerifiedAt: "2026-12-30",
  hasPracticalExercise: true,
  hasAcademicCitation: true,
  content: `
<p>Mô hình chấm khách có khả năng mua cao thường chọn người đã xem nhiều ảnh sản phẩm. Trưởng nhóm đề nghị tách mỗi ảnh thành hai để tăng số lượt xem. Trước khi giao việc cho thiết kế, hãy kiểm tra xem mô hình sử dụng cột này đến mức nào và phép kiểm tra đó thực sự trả lời câu hỏi gì.</p>
<h2>Giữ nguyên mô hình, đổi chỗ các giá trị</h2>
<p>Tài liệu scikit-learn mô tả cách đo độ quan trọng bằng hoán vị. Đầu tiên, chấm mô hình trên dữ liệu kiểm tra chưa dùng để huấn luyện. Sau đó xáo trộn riêng số ảnh đã xem giữa các phiên, giữ nguyên các cột còn lại và kết quả mua thật. Chạy lại chính mô hình đã huấn luyện.</p>
<p>Thao tác này giữ nguyên danh sách các giá trị của cột nhưng phá vỡ quan hệ giữa số ảnh và từng phiên cụ thể. Nếu mô hình phụ thuộc nhiều vào quan hệ đó, điểm dự báo có thể giảm rõ.</p>
<h2>Đọc cả độ dao động</h2>
<p>Giả sử trong 100 phiên được xếp hạng cao nhất, ban đầu có 32 phiên mua. Ba lần xáo trộn cho kết quả 25, 27 và 26 phiên mua. Tỷ lệ trung bình sau khi xáo là 26%, giảm 6 điểm phần trăm. Với dữ liệu thực, hãy lặp nhiều lần và lưu kết quả từng lần.</p>
<p>Nếu thay cột số ảnh bằng cột thời gian ở trang sản phẩm, hãy bắt đầu lại từ bảng gốc. Xáo nối tiếp nhiều cột sẽ khiến ta khó tách ảnh hưởng của từng cột.</p>
<h2>Hai tín hiệu có thể thay thế nhau</h2>
<p>Nicodemus và cộng sự nghiên cứu ảnh hưởng của tương quan giữa biến dự báo khi tính độ quan trọng trong rừng ngẫu nhiên. Nếu số ảnh và thời gian trên trang thường tăng cùng nhau, mô hình có thể dựa vào cột còn lại khi một cột bị xáo. Hãy kiểm tra thêm bằng cách xáo cả cặp theo cùng thứ tự dòng.</p>
<p>Để biết việc thêm ảnh hữu ích có làm khách mua nhiều hơn, cần thử thay đổi nội dung ảnh trên website và đo đơn thực tế.</p>
<h2>Bài tập thực hành</h2>
<p>Tỷ lệ mua trong nhóm đầu là 28%. Ba lần hoán vị cho kết quả 20%, 22% và 24%. Mức giảm trung bình là bao nhiêu?</p>
<p><strong>Gợi ý giải.</strong> Sau hoán vị, tỷ lệ trung bình là 22%. Mức giảm là 6 điểm phần trăm.</p>
<h2>Đọc tiếp</h2>
<p><a href="/ai-du-doan-mua-hang-sau-ba-luot-nhap">Sau ba lượt nhấp, AI đã có thể đoán khách sẽ mua hàng?</a></p>
<h2>Nguồn tham khảo</h2>
<p><a href="https://link.springer.com/article/10.1186/1471-2105-11-110">Nicodemus et al. (2010) · The behaviour of random forest permutation-based variable importance measures under predictor correlation</a> · Toàn văn miễn phí · <a href="https://doi.org/10.1186/1471-2105-11-110">DOI 10.1186/1471-2105-11-110</a> · <a href="https://www.scimagojr.com/journalsearch.php?q=17929&amp;tip=sid">SJR 2025, Q1, Applied Mathematics</a> (mốc đối chiếu tạp chí).</p>
<p><a href="https://scikit-learn.org/stable/modules/permutation_importance">scikit-learn · Permutation feature importance</a></p>
  `,
};
