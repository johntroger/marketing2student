import type { Article } from '../../types';

export const basketLiftRetailArticle: Article = {
  id: 204,
  wpId: 0,
  slug: "phan-tich-gio-hang-lift-goi-y-mua-kem",
  title: "60% khách mua bánh cũng mua sữa, có nên gợi ý mua kèm?",
  excerpt: "Tự tính support, confidence và lift từ 100 hóa đơn để xem một cặp sản phẩm có đáng đưa vào thử nghiệm gợi ý hay không.",
  category: "AI Marketing & Tự động hóa",
  categorySlug: "ai-marketing",
  topic: "Ứng dụng AI thực chiến",
  tags: [
    "Association rules",
    "AI Marketing"
  ],
  featuredImage: "https://marketing2student.com/images/blog/phan-tich-gio-hang-lift-goi-y-mua-kem.webp",
  coverAlt: "Giỏ bánh mì và sữa trên nền tím nhạt",
  publishedAt: "2026-12-29",
  modifiedAt: "2026-12-29",
  readTime: "3 phút đọc",
  author: "Marketing2Student",
  authorRole: "Nội dung thực hành Digital Marketing",
  articleFormat: "Hướng dẫn thực hành",
  publicationStatus: "published",
  sourceUrl: "https://docs.oracle.com/en/database/oracle/oracle-database/19/dmcon/association.html",
  sourceVerifiedAt: "2026-12-29",
  hasPracticalExercise: true,
  hasAcademicCitation: false,
  content: `
<p>Một hệ thống gợi ý tìm được quy luật nghe rất thuyết phục. Cứ mười hóa đơn có bánh mì thì sáu hóa đơn có sữa. Trước khi dành ô gợi ý duy nhất trên màn hình thanh toán cho sữa, hãy hỏi thêm một câu. Trong mười hóa đơn lấy ngẫu nhiên từ cả cửa hàng, có bao nhiêu hóa đơn đã có sữa?</p>
<h2>Tự lập bảng từ hóa đơn</h2>
<p>Giả sử cửa hàng có 100 đơn hoàn tất. Trong đó 24 đơn có cả hai món, 16 đơn chỉ có bánh trong cặp đang xét, 36 đơn chỉ có sữa và 24 đơn không có món nào trong hai món. Một người mua ba hộp sữa vẫn chỉ tạo một đơn có sữa.</p>
<p>Theo cách định nghĩa luật kết hợp của Oracle, support đo mức phổ biến của cả cặp. Ở đây support bằng 24/100 = 24%. Với chiều từ bánh sang sữa, confidence trả lời câu hỏi trong số đơn có bánh, bao nhiêu đơn chứa sữa. Kết quả là 24/40 = 60%.</p>
<h2>Mẫu số làm thay đổi quyết định</h2>
<p>Sữa có mặt trong 60 trên tổng số 100 đơn. Lấy confidence chia cho tỷ lệ nền đó, ta có lift bằng 0,60/0,60 = 1. Trong mẫu này, biết giỏ có bánh không giúp dự đoán sữa tốt hơn mức nền.</p>
<p>Đảo chiều sẽ cho confidence bằng 24/60 = 40%. Lift vẫn bằng 1 vì bánh cũng có mặt trong 40% tổng số đơn. Chiều gợi ý quan trọng khi thiết kế trải nghiệm, dù lift của cặp giữ nguyên.</p>
<h2>Từ luật kết hợp đến một thử nghiệm</h2>
<p>Lọc các cặp có đủ số lần xuất hiện, sau đó kiểm tra lại trên tuần ngoài đợt khuyến mãi. Nếu hai món luôn được giảm giá cùng nhau, mô hình có thể đang học lịch giảm giá. Với cặp triển vọng, chia ngẫu nhiên giỏ đủ điều kiện thành nhóm có gợi ý và nhóm giữ giao diện cũ. Đo lãi gộp mỗi giỏ và tỷ lệ hoàn tất để nhận ra khi gợi ý làm khách phân tâm.</p>
<h2>Bài tập thực hành</h2>
<p>Trong 200 đơn, 50 đơn có trà, 40 đơn có chanh và 20 đơn có cả hai. Tính lift khi gợi ý chanh cho người mua trà.</p>
<p><strong>Gợi ý giải.</strong> Confidence bằng 20/50 = 40%. Tỷ lệ nền của chanh là 40/200 = 20%. Lift bằng 2. Cần thử nghiệm để biết gợi ý có tạo thêm đơn mua chanh hay không.</p>
<h2>Đọc tiếp</h2>
<p><a href="/ai-phat-hien-ke-trong-kiem-tra-canh-bao">AI báo kệ trống, vì sao kho vẫn còn hàng?</a></p>
<h2>Nguồn tham khảo</h2>
<p><a href="https://docs.oracle.com/en/database/oracle/oracle-database/19/dmcon/association.html">Oracle Database 19c. Association</a>.</p>
  `,
};
