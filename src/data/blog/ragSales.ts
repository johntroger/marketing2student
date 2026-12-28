import type { Article } from '../../types';

export const ragSalesArticle: Article = {
  id: 174,
  wpId: 0,
  slug: "kiem-tra-chatbot-rag-bang-gia-cu",
  title: "Chatbot RAG vẫn báo giá cũ, lỗi nằm ở tài liệu hay câu trả lời?",
  excerpt: "Lần theo nguồn mà chatbot đã lấy, thử câu hỏi thiếu điều kiện và đo số lần hệ thống biết dừng đúng lúc.",
  category: "AI Marketing & Tự động hóa",
  categorySlug: "ai-marketing",
  topic: "Ứng dụng AI thực chiến",
  tags: [
    "Retrieval-Augmented Generation",
    "AI Marketing"
  ],
  featuredImage: "https://marketing2student.com/images/blog/kiem-tra-chatbot-rag-bang-gia-cu.webp",
  coverAlt: "Robot lấy một cuốn sách đỏ giữa hai kệ tài liệu.",
  publishedAt: "2026-12-28",
  modifiedAt: "2026-12-28",
  readTime: "3 phút đọc",
  author: "Marketing2Student",
  authorRole: "Nội dung thực hành Digital Marketing",
  articleFormat: "Hướng dẫn thực hành",
  publicationStatus: "published",
  sourceUrl: "https://www.nature.com/articles/s41598-026-67853-8",
  sourceVerifiedAt: "2026-12-28",
  hasPracticalExercise: true,
  hasAcademicCitation: true,
  content: `
<p>Khách hỏi giá gói 50 tài khoản. Chatbot trả lời ngay rồi dẫn đến một bảng giá có logo công ty. Nhân viên mở đường dẫn và phát hiện tài liệu đã hết hạn từ quý trước. Câu trả lời khớp với văn bản mà hệ thống tìm được nhưng vẫn sai với chính sách đang áp dụng.</p>
<h2>Theo dấu một câu hỏi</h2>
<p>RAG là cách cho mô hình tìm tài liệu liên quan trước khi soạn câu trả lời. Khi kiểm tra lỗi, lưu câu hỏi đã bỏ thông tin cá nhân, các đoạn được truy xuất, phiên bản tài liệu và câu trả lời cuối. Chỉ nhìn đoạn hội thoại sẽ khó biết lỗi bắt đầu ở đâu.</p>
<p>Kirubavathi và cộng sự thử một bước kiểm tra bằng chứng trước khi sinh câu trả lời trên các bộ câu hỏi HaluEval và TruthfulQA. Kết quả trên bộ kiểm tra không bảo đảm chatbot của một doanh nghiệp sẽ biết phiên bản giá nào còn hiệu lực.</p>
<h2>Ba phép thử cho bảng giá</h2>
<p>Dùng ví dụ giả định có hai bản giá. Bản tháng 3 hết hiệu lực ngày 30/6. Bản tháng 7 áp dụng từ 1/7 và chỉ dành cho hợp đồng năm. Khi khách hỏi ngày 5/7 về hợp đồng năm, kiểm tra xem đoạn trích có đến từ bản mới không.</p>
<p>Nếu chỉ thấy bản cũ, rà danh mục tài liệu và điều kiện lọc theo ngày. Nếu thấy bản mới mà bot bỏ qua điều kiện hợp đồng năm, kiểm tra cách tạo câu trả lời. Nếu khách chưa nói kỳ thanh toán, câu trả lời mong đợi là hỏi thêm thay vì tự chọn kỳ.</p>
<h2>Đừng chỉ đo số lần trả lời được</h2>
<p>Trong 30 câu thử, giả sử có 20 câu đủ bằng chứng và 10 câu cần hỏi thêm. Bot báo đúng 18 giá trong 20 câu đủ thông tin. Với 10 câu thiếu điều kiện, bot hỏi lại 6 lần và tự đưa giá 4 lần.</p>
<p>Báo riêng tỷ lệ đúng giá 90% và tỷ lệ hỏi lại đúng lúc 60%. Đưa cả bốn trường hợp tự báo giá vào danh sách lỗi cần sửa trước khi bật tính năng cho khách.</p>
<h2>Bài tập thực hành</h2>
<p>Nếu bot luôn chuyển mọi câu hỏi sang nhân viên thì chỉ số nào sẽ gây hiểu nhầm?</p>
<p><strong>Gợi ý giải.</strong> Nhìn riêng khả năng tránh báo giá sai có thể khiến bot trông rất tốt. Cần đo thêm số câu đủ thông tin được giải quyết đúng ngay tại chỗ.</p>
<h2>Đọc tiếp</h2>
<p><a href="/kiem-tra-ai-tom-tat-cuoc-goi-ban-hang">AI tóm tắt cuộc gọi bán hàng có biến lời hỏi giá thành cam kết mua?</a></p>
<h2>Nguồn tham khảo</h2>
<p><a href="https://www.nature.com/articles/s41598-026-67853-8">Kirubavathi, Gopi &amp; Vidhun (2026). VG-RAG: verification-gated retrieval-augmented generation. Scientific Reports</a> · Toàn văn mở · <a href="https://doi.org/10.1038/s41598-026-67853-8">DOI 10.1038/s41598-026-67853-8</a> · <a href="https://www.scimagojr.com/journalsearch.php?q=21100200805&amp;tip=sid">SJR 2025, Q1, Multidisciplinary</a> (mốc đối chiếu tạp chí).</p>
  `,
};
