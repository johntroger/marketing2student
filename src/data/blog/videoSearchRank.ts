import type { Article } from '../../types';

export const videoSearchRankArticle: Article = {
  id: 214,
  wpId: 0,
  slug: "ai-tim-canh-video-do-mrr",
  title: "AI tìm cảnh trong kho video có nhanh hơn? Thử chấm bằng MRR",
  excerpt: "Ghi thứ hạng của đoạn phim dùng được đầu tiên để so sánh hai cách tìm kiếm bằng câu mô tả.",
  category: "AI Marketing & Tự động hóa",
  categorySlug: "ai-marketing",
  topic: "Ứng dụng AI thực chiến",
  tags: [
    "Video retrieval",
    "AI Marketing"
  ],
  featuredImage: "https://marketing2student.com/images/blog/ai-tim-canh-video-do-mrr.webp",
  coverAlt: "Kính lúp chọn khung hình chiếc giày trong kho phim",
  publishedAt: "2026-12-29",
  modifiedAt: "2026-12-29",
  readTime: "3 phút đọc",
  author: "Marketing2Student",
  authorRole: "Nội dung thực hành Digital Marketing",
  articleFormat: "Hướng dẫn thực hành",
  publicationStatus: "published",
  sourceUrl: "https://ir-measur.es/en/latest/measures.html",
  sourceVerifiedAt: "2026-12-29",
  hasPracticalExercise: true,
  hasAcademicCitation: false,
  content: `
<p>Người dựng cần cảnh một đôi giày đỏ chạm đất sau cú nhảy. Hệ thống tìm kiếm bằng AI trả về hàng chục cảnh có giày đỏ. Phải mở đến kết quả thứ năm mới có cảnh tiếp đất. Câu hỏi hữu ích lúc này là người dựng phải đi sâu bao nhiêu trong danh sách để lấy được đoạn đầu tiên.</p>
<h2>Viết yêu cầu như một phiếu giao việc</h2>
<p>Lấy các yêu cầu từng phát sinh trong dự án và bỏ tên tệp khỏi câu hỏi. Với ví dụ đôi giày, thống nhất rằng cảnh phải thấy bàn chân tiếp đất, đúng màu và đủ dài để cắt lấy hai giây. Một ảnh tĩnh có đôi giày đúng màu vẫn trượt.</p>
<p>Chọn cùng một kho và giới hạn xem năm kết quả đầu cho cả hai hệ thống. Người chấm nên xem đoạn phim mà không biết hệ thống nào đề xuất để tránh thiên vị.</p>
<h2>Vì sao hạng hai chỉ được nửa điểm?</h2>
<p>Theo tài liệu ir-measures, reciprocal rank lấy nghịch đảo thứ hạng của kết quả phù hợp đầu tiên. Đứng đầu được 1, đứng thứ hai được 1/2 và thứ năm được 1/5. Nếu năm kết quả đầu đều trượt, ghi 0 khi chấm MRR@5. Chữ M chỉ phép lấy trung bình trên các truy vấn.</p>
<p>Giả sử bốn yêu cầu lần lượt tìm được cảnh ở vị trí 1, 2, 5 và ngoài năm kết quả. Điểm trung bình là (1 + 0,5 + 0,2 + 0) / 4 = 0,425. Bỏ yêu cầu cuối sẽ làm công cụ trông tốt hơn thực tế.</p>
<h2>Đo thời gian riêng bằng đồng hồ</h2>
<p>MRR ưu tiên tìm đúng sớm nhưng không cho biết đoạn phim mất bao lâu để tải. Hãy bấm giờ từ lúc gửi truy vấn tới khi đánh dấu cảnh dùng được. Nếu công việc là tìm đủ mười góc quay khác nhau, hãy đếm thêm số cảnh phù hợp không trùng. Một công cụ chỉ trả đúng cảnh đầu vẫn có thể đạt MRR rất cao.</p>
<h2>Bài tập thực hành</h2>
<p>Ba truy vấn có kết quả phù hợp đầu tiên ở hạng 1, 4 và 6. Với giới hạn năm kết quả, điểm trung bình là bao nhiêu?</p>
<p><strong>Gợi ý giải.</strong> Lấy (1 + 0,25 + 0) / 3 được khoảng 0,417. Kết quả hạng sáu nằm ngoài phạm vi chấm.</p>
<h2>Đọc tiếp</h2>
<p><a href="/ai-doc-gia-tren-video-quang-cao">AI đọc đúng giá nhưng gắn nhầm sản phẩm, kiểm tra thế nào?</a></p>
<h2>Nguồn tham khảo</h2>
<p><a href="https://ir-measur.es/en/latest/measures.html">Measures - ir-measures documentation</a>.</p>
  `,
};
