import type { Article } from '../../types';

export const saleClockArticle: Article = {
  id: 238,
  wpId: 0,
  slug: "merchant-center-lich-gia-khuyen-mai",
  title: "Giá khuyến mãi trên Google lệch giờ với website, kiểm tra từ đâu?",
  excerpt: "Đối chiếu giá gốc, giá giảm và múi giờ của chương trình ở trang đích, dữ liệu Merchant Center và bước thanh toán.",
  category: "SEO & Content Marketing",
  categorySlug: "seo-content-marketing",
  topic: "SEO & Kiến trúc Nội dung",
  tags: [
    "Sale price",
    "Digital Marketing"
  ],
  featuredImage: "https://marketing2student.com/images/blog/merchant-center-lich-gia-khuyen-mai.webp",
  coverAlt: "Hai thẻ giá đỏ và xanh cạnh đồng hồ hẹn giờ",
  publishedAt: "2026-12-29",
  modifiedAt: "2026-12-29",
  readTime: "3 phút đọc",
  author: "Marketing2Student",
  authorRole: "Nội dung thực hành Digital Marketing",
  articleFormat: "Hướng dẫn thực hành",
  publicationStatus: "published",
  sourceUrl: "https://support.google.com/merchants/answer/6324460",
  sourceVerifiedAt: "2026-12-29",
  hasPracticalExercise: true,
  hasAcademicCitation: false,
  content: `
<p>Cửa hàng mở ưu đãi lúc 9 giờ sáng tại Việt Nam. Đúng giờ, trang bán hàng đã hiện 450.000 đồng thay cho 500.000 đồng. Trong tệp gửi Google, thời điểm bắt đầu lại ghi 09 giờ với ký hiệu Z. Hai bên cùng hiện số 9, nhưng khách có thể phải chờ đến 16 giờ địa phương mới tới mốc ghi trong tệp.</p>
<h2>Đọc ba trường trên một dòng hàng</h2>
<p>Theo hướng dẫn của Google Merchant Center, trường price giữ giá thông thường, sale_price ghi giá ưu đãi và sale_price_effective_date xác định khoảng hiệu lực. Ghi ngày bắt đầu và kết thúc cùng giờ, múi giờ, ngăn cách hai mốc bằng dấu gạch chéo.</p>
<p>Ví dụ, một đợt giảm từ 9 giờ đến 21 giờ ngày 15 tháng 1 năm 2027 tại Việt Nam có thể ghi <code>2027-01-15T09:00+0700/2027-01-15T21:00+0700</code>. Ký hiệu Z chỉ giờ UTC. Nếu dùng UTC, giờ bắt đầu tương ứng là 02:00Z cùng ngày.</p>
<h2>Chọn một mã hàng để đi hết hành trình</h2>
<p>Mở đúng biến thể từ liên kết trong tệp. Trong đợt giảm, kiểm tra khách thấy giá gốc và giá ưu đãi ở trang đích, sau đó đối chiếu số tiền cho một sản phẩm tại bước thanh toán. Tách phí vận chuyển khỏi giá món hàng khi kiểm tra.</p>
<p>Nếu chỉ thành viên nhập mã riêng mới mua được ở mức giá đó, hãy đánh dấu để kiểm tra điều kiện chương trình trước khi dùng giá này làm giá bán phổ thông.</p>
<h2>Lưu bằng chứng ở hai đầu chương trình</h2>
<p>Ghi thời điểm website đổi giá, thời điểm xuất tệp và thời điểm Merchant Center xử lý dữ liệu. Kiểm tra lại sau giờ kết thúc. Nếu mốc thời gian đã khớp nhưng hệ thống còn đọc bản cũ, xem lịch cập nhật nguồn thay vì tiếp tục dịch giờ khuyến mãi.</p>
<h2>Bài tập thực hành</h2>
<p>Chương trình bắt đầu lúc 18 giờ tại Việt Nam, tức UTC+7. Người nhập muốn dùng ký hiệu Z. Cần ghi giờ nào trong cùng ngày?</p>
<p><strong>Gợi ý giải.</strong> Lấy 18 trừ 7 được 11 giờ UTC, tương ứng 11:00Z.</p>
<h2>Đọc tiếp</h2>
<p><a href="/nguong-mien-phi-van-chuyen-lai-tren-gio">Khách mua thêm để được miễn phí vận chuyển, cửa hàng có lãi hơn?</a></p>
<h2>Nguồn tham khảo</h2>
<p><a href="https://support.google.com/merchants/answer/6324460">Google Merchant Center · Sale price effective date</a>.</p>
<p><a href="https://support.google.com/merchants/answer/6324471">Google Merchant Center · Sale price</a></p>
  `,
};
