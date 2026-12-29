import type { Article } from '../../types';

export const variantGroupArticle: Article = {
  id: 236,
  wpId: 0,
  slug: "merchant-center-id-va-item-group-id",
  title: "Google Merchant Center cần bao nhiêu mã cho một áo có ba màu và bốn cỡ?",
  excerpt: "Phân biệt id của từng biến thể với item_group_id của cả mẫu và kiểm tra trang đích cho từng lựa chọn.",
  category: "SEO & Content Marketing",
  categorySlug: "seo-content-marketing",
  topic: "SEO & Kiến trúc Nội dung",
  tags: [
    "Variant IDs",
    "Digital Marketing"
  ],
  featuredImage: "https://marketing2student.com/images/blog/merchant-center-id-va-item-group-id.webp",
  coverAlt: "Ba áo thun màu đỏ, vàng và xanh treo trên móc gỗ",
  publishedAt: "2026-12-29",
  modifiedAt: "2026-12-29",
  readTime: "3 phút đọc",
  author: "Marketing2Student",
  authorRole: "Nội dung thực hành Digital Marketing",
  articleFormat: "Hướng dẫn thực hành",
  publicationStatus: "published",
  sourceUrl: "https://support.google.com/merchants/answer/6324507",
  sourceVerifiedAt: "2026-12-29",
  hasPracticalExercise: true,
  hasAcademicCitation: false,
  content: `
<p>Người mua nhấp vào áo xanh cỡ M nhưng trang sản phẩm mở ra áo đỏ cỡ S. Cửa hàng vẫn còn cả hai chiếc. Nhân viên kiểm kho có thể không phát hiện điều gì bất thường, vì lỗi nằm ở cách nối dữ liệu quảng cáo với lựa chọn trên trang bán hàng.</p>
<h2>Một mã cho món bán, một mã cho cả nhóm</h2>
<p>Theo hướng dẫn về item_group_id của Google Merchant Center, các biến thể của cùng một sản phẩm dùng chung mã nhóm. Thuộc tính id cần phân biệt từng mặt hàng. Với một mẫu áo có đủ ba màu và bốn cỡ, ta có 12 tổ hợp bán được, tương ứng 12 id và một giá trị item_group_id.</p>
<p>Chẳng hạn, dùng TS01 làm mã nhóm và TS01-GREEN-M làm mã riêng cho áo xanh cỡ M. Dòng dữ liệu này cần mang đúng màu và cỡ. Áo cùng màu nhưng kiểu cổ khác thuộc thiết kế khác trong ví dụ này nên được tách nhóm.</p>
<h2>Kiểm tra từ tệp đến giỏ hàng</h2>
<p>Xuất các cột id, item_group_id, màu, cỡ, đường dẫn và tình trạng hàng. Tìm id lặp trước. Sau đó đếm số tổ hợp màu và cỡ khác nhau trong nhóm. Mười hai dòng vẫn có thể thiếu áo vàng cỡ L nếu áo vàng cỡ M bị nhập hai lần dưới hai mã khác nhau.</p>
<p>Mở từng liên kết trong phiên trình duyệt mới để lựa chọn từ lần mua trước không ảnh hưởng kết quả. Quan sát ảnh, màu và cỡ được chọn sẵn, rồi thêm thử vào giỏ. Đối chiếu mã ở giỏ với mã xuất phát.</p>
<h2>Phân biệt chưa sản xuất với tạm hết</h2>
<p>Nếu hãng chưa bao giờ may áo đỏ cỡ XL, bảng danh mục chỉ có 11 tổ hợp thực tế. Nếu đã có mã đó nhưng tạm hết hàng, hãy cập nhật tình trạng của riêng biến thể. Hai trường hợp này đòi hỏi cách sửa khác nhau.</p>
<h2>Bài tập thực hành</h2>
<p>Một mẫu có bốn màu, ba cỡ, nhưng hai tổ hợp chưa từng sản xuất. Cần bao nhiêu mã riêng và mã nhóm?</p>
<p><strong>Gợi ý giải.</strong> Có 4 × 3 − 2 = 10 mã riêng. Cả mười dòng dùng chung một mã nhóm.</p>
<h2>Đọc tiếp</h2>
<p><a href="/merchant-center-preorder-backorder-het-hang">Hàng chưa về kho, chọn preorder, backorder hay out_of_stock?</a></p>
<h2>Nguồn tham khảo</h2>
<p><a href="https://support.google.com/merchants/answer/6324507">Google Merchant Center · Item group ID</a>.</p>
  `,
};
