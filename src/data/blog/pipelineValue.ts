import type { Article } from '../../types';

export const pipelineValueArticle: Article = {
  id: 175,
  wpId: 0,
  slug: "du-bao-doanh-so-b2b-ai-xac-suat-chot",
  title: "AI dự báo cơ hội chốt 80%, nên đưa bao nhiêu vào kế hoạch tháng?",
  excerpt: "Tách xác suất thắng hợp đồng khỏi khả năng ký đúng kỳ và thử kịch bản thương vụ lớn bị lùi lịch.",
  category: "AI Marketing & Tự động hóa",
  categorySlug: "ai-marketing",
  topic: "Ứng dụng AI thực chiến",
  tags: [
    "Sales Forecasting",
    "AI Marketing"
  ],
  featuredImage: "https://marketing2student.com/images/blog/du-bao-doanh-so-b2b-ai-xac-suat-chot.webp",
  coverAlt: "Những quả cầu vàng trong đường ống trong suốt trên bản vẽ xanh.",
  publishedAt: "2026-12-28",
  modifiedAt: "2026-12-28",
  readTime: "3 phút đọc",
  author: "Marketing2Student",
  authorRole: "Nội dung thực hành Digital Marketing",
  articleFormat: "Hướng dẫn thực hành",
  publicationStatus: "published",
  sourceUrl: "https://link.springer.com/article/10.1007/s10489-026-07401-z",
  sourceVerifiedAt: "2026-12-28",
  hasPracticalExercise: true,
  hasAcademicCitation: true,
  content: `
<p>Đầu tháng, CRM ghi một hợp đồng 500 triệu đồng có xác suất thắng 80%. Nhân viên đưa 400 triệu vào dự báo tháng này. Đến cuộc họp, trưởng phòng hỏi “Bên mua đã có lịch họp duyệt ngân sách chưa?” Câu hỏi ấy thay đổi cả phép tính.</p>
<h2>Đọc lại biến mà AI đang dự đoán</h2>
<p>Mô hình có thể học từ nhãn thắng hoặc thua cuối cùng, bất kể thời gian chốt. Nếu mục tiêu tháng là giá trị hợp đồng ký mới, cần xác suất vừa thắng vừa ký trong tháng. Ngày ký, ngày xuất hóa đơn và ngày nhận tiền là ba mốc khác nhau.</p>
<p>Vähämäki và cộng sự nghiên cứu dự báo cơ hội bán hàng B2B, có xét chi phí khác nhau của các lỗi phân loại. Nghiên cứu không cung cấp hệ số quy đổi từ điểm thắng sang thời gian ký. Phép tính dưới đây dùng giả định riêng.</p>
<h2>Dựng bảng dự báo có điều kiện</h2>
<p>Giả sử trong số những trường hợp cuối cùng sẽ thắng tương tự hợp đồng A, một nửa ký kịp tháng này. Xác suất thắng trong tháng của A là 80% nhân 50%, tức 40%. Giá trị kỳ vọng là 500 triệu nhân 40%, bằng 200 triệu đồng.</p>
<p>Hợp đồng B trị giá 100 triệu, xác suất thắng cuối cùng 60%. Nếu thắng thì chắc chắn ký tháng này theo giả định. B đóng góp thêm 60 triệu vào kỳ vọng. Tổng danh mục là 260 triệu đồng.</p>
<h2>Tách kỳ vọng khỏi kết quả có thể xảy ra</h2>
<p>Nếu mỗi hợp đồng chỉ ký trọn gói một lần, kết quả thực tế trong tháng chỉ có thể là 0, 100, 500 hoặc 600 triệu đồng. Không có kết quả nào đúng bằng con số 260 triệu. Vì vậy, hãy đưa cả lịch phê duyệt vào cuộc họp.</p>
<p>Khi chắc chắn A dời sang tháng sau, dự báo tháng này còn 60 triệu. Lưu ảnh chụp dữ liệu tại ngày lập kế hoạch để cuối tháng kiểm tra phần sai do tỷ lệ thắng và phần sai do lịch.</p>
<h2>Bài tập thực hành</h2>
<p>Nếu trong số hợp đồng A sẽ thắng chỉ 25% có thể ký đúng tháng, kỳ vọng mới của cả hai hợp đồng là bao nhiêu?</p>
<p><strong>Gợi ý giải.</strong> A còn 500 × 0,8 × 0,25 = 100 triệu. Cộng B được 160 triệu đồng.</p>
<h2>Đọc tiếp</h2>
<p><a href="/tinh-cpl-hoa-von-b2b">Một lead B2B đáng giá bao nhiêu trước khi quảng cáo bắt đầu lỗ?</a></p>
<h2>Nguồn tham khảo</h2>
<p><a href="https://link.springer.com/article/10.1007/s10489-026-07401-z">Vähämäki et al. (2026). B2B opportunity forecasting with explainable segmentation and cost-sensitive prediction. Applied Intelligence</a> · Toàn văn mở · <a href="https://doi.org/10.1007/s10489-026-07401-z">DOI 10.1007/s10489-026-07401-z</a> · <a href="https://www.scimagojr.com/journalsearch.php?q=23674&amp;tip=sid">SJR 2025, Q2, Artificial Intelligence</a> (mốc đối chiếu tạp chí).</p>
  `,
};
