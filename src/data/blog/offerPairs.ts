import type { Article } from '../../types';

export const offerPairsArticle: Article = {
  id: 233,
  wpId: 0,
  slug: "ai-doi-chieu-cung-san-pham-giua-hai-shop",
  title: "AI so giá giữa hai shop, làm sao biết đó là cùng một sản phẩm?",
  excerpt: "Dùng cặp hàng dễ nhầm để kiểm tra dung tích, phiên bản và quy cách đóng gói trước khi so giá.",
  category: "AI Marketing & Tự động hóa",
  categorySlug: "ai-marketing",
  topic: "Ứng dụng AI thực chiến",
  tags: [
    "Product matching",
    "AI Marketing"
  ],
  featuredImage: "https://marketing2student.com/images/blog/ai-doi-chieu-cung-san-pham-giua-hai-shop.webp",
  coverAlt: "Hai bình giữ nhiệt đỏ có chiều cao khác nhau cạnh thước vàng",
  publishedAt: "2026-12-29",
  modifiedAt: "2026-12-29",
  readTime: "3 phút đọc",
  author: "Marketing2Student",
  authorRole: "Nội dung thực hành Digital Marketing",
  articleFormat: "Hướng dẫn thực hành",
  publicationStatus: "published",
  sourceUrl: "https://arxiv.org/abs/2301.09521",
  sourceVerifiedAt: "2026-12-29",
  hasPracticalExercise: true,
  hasAcademicCitation: true,
  content: `
<p>Hai cửa hàng cùng bán bình giữ nhiệt màu đỏ, cùng dòng và cùng kiểu nắp. Shop A niêm yết 320.000 đồng, shop B chỉ 280.000 đồng. Hệ thống so giá báo đối thủ rẻ hơn 40.000 đồng. Khi mở ảnh mặt đáy, nhân viên mới thấy một bên là 750 ml, bên kia là 500 ml.</p>
<h2>Định nghĩa thế nào là cùng hàng</h2>
<p>Bộ dữ liệu WDC Products dùng những cặp sản phẩm khó phân biệt để đánh giá khả năng ghép bản ghi. Một bài kiểm tra chỉ gồm các cặp khác hẳn nhau như bình nước và ba lô sẽ ít cho biết máy xử lý hai phiên bản gần giống đến đâu.</p>
<p>Để theo dõi giá đối thủ, hãy ghi trước các điều kiện bắt buộc như mã mẫu, dung tích, số chiếc và phụ kiện đi kèm. Nếu hai bên ghi 0,75 lít và 750 ml thì có thể quy đổi. Nếu một bên bỏ trống dung tích, chuyển sang danh sách cần xác minh.</p>
<h2>Tạo một tập thử có chủ đích</h2>
<p>Lấy ba loại cặp gồm cùng hàng nhưng viết tên khác nhau, cùng dòng nhưng khác phiên bản và hai mặt hàng hoàn toàn khác. Giữ ảnh và đường dẫn của hai bên tại ngày lấy giá để người kiểm tra thấy đúng phiên bản từng được báo.</p>
<p>Giả sử máy ghép 50 cặp, trong đó 44 cặp đúng. Độ chính xác trong số cặp đã ghép là 88%. Nếu cả sáu lỗi đều do nhầm gói một chiếc với gói hai chiếc, nên kiểm tra trường số lượng trước khi điều chỉnh ngưỡng tương đồng tên.</p>
<h2>Từ cảnh báo đến quyết định giá</h2>
<p>Với hai bình đầu bài, quy về 100 ml sẽ cho khoảng 42.667 đồng ở A và 56.000 đồng ở B. So theo dung tích đảo chiều kết quả, nhưng hai chiếc bình vẫn phục vụ nhu cầu khác nhau. Hãy giữ chúng ở bảng so sánh lựa chọn thay thế và loại khỏi báo cáo cùng mã hàng.</p>
<h2>Bài tập thực hành</h2>
<p>Có 75 cặp được ghép, 9 cặp khác dung tích và 6 cặp khác số lượng. Hai nhóm lỗi không trùng nhau. Tỷ lệ đúng là bao nhiêu nếu các cặp còn lại đều đúng?</p>
<p><strong>Gợi ý giải.</strong> Còn 60 cặp đúng trên 75 cặp, bằng 80%.</p>
<h2>Đọc tiếp</h2>
<p><a href="/merchant-center-id-va-item-group-id">Google Merchant Center cần bao nhiêu mã cho một áo có ba màu và bốn cỡ?</a></p>
<h2>Nguồn tham khảo</h2>
<p><a href="https://arxiv.org/abs/2301.09521">WDC Products · A Multi-Dimensional Entity Matching Benchmark</a>.</p>
  `,
};
