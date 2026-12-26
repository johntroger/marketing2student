import type { Article } from '../../types';

export const cartGAArticle: Article = {
  id: 156,
  wpId: 0,
  slug: "ga4-gio-hang-den-thanh-toan",
  title: "GA4 ghi nhận nhiều lượt thêm giỏ nhưng ít thanh toán, kiểm tra từ đâu?",
  excerpt: "Dựng lại hành trình theo phiên và kiểm tra sự kiện trước khi kết luận khách bỏ giỏ vì phí vận chuyển.",
  category: "Đo lường & Phân tích dữ liệu",
  categorySlug: "do-luong-marketing",
  topic: "Đo lường GA4 & ROI",
  tags: ["GA4 Funnel","Digital Marketing"],
  featuredImage: "https://marketing2student.com/images/blog/ga4-gio-hang-den-thanh-toan.webp",
  coverAlt: "Xe đẩy nhỏ trước khoảng trống giữa hai bục xanh.",
  publishedAt: "2026-12-26",
  modifiedAt: "2026-12-26",
  readTime: "3 phút đọc",
  author: "Marketing2Student",
  authorRole: "Nội dung thực hành Digital Marketing",
  articleFormat: "Hướng dẫn thực hành",
  publicationStatus: "published",
  sourceUrl: "https://developers.google.com/analytics/devguides/collection/ga4/ecommerce",
  sourceVerifiedAt: "2026-12-26",
  hasPracticalExercise: true,
  hasAcademicCitation: false,
  content: `
<p>Báo cáo có 900 lượt thêm vào giỏ và 240 lượt bắt đầu thanh toán. Một bạn trong nhóm kết luận gần ba phần tư khách đã bỏ đi. Hãy thử tự mua hai chiếc áo khác màu trong cùng một phiên. Bạn có thể tạo hai lượt thêm giỏ và chỉ mở trang thanh toán một lần.</p>
<h2>Chọn đơn vị trước khi chia</h2>
<p>Google mô tả add_to_cart cho thao tác thêm hàng, begin_checkout cho lúc bắt đầu thanh toán và purchase cho giao dịch mua. Đây là sự kiện. Muốn biết bao nhiêu phiên đi tiếp, hãy đếm phiên có các bước đúng thứ tự, mỗi phiên chỉ tính một lần ở mỗi bước.</p>
<p>Quy ước bài tập là phễu đóng trong cùng phiên. Khách quay lại ngày mai để trả tiền sẽ không hoàn tất phễu hôm nay. Tách nút mua ngay vì đường đó có thể bỏ qua giỏ.</p>
<h2>Tìm đoạn rơi lớn nhất</h2>
<p>Trong dữ liệu giả định, 600 phiên có thêm giỏ, 240 phiên tiếp tục đến thanh toán và 180 phiên trong số đó mua xong. Tỷ lệ đi tiếp lần lượt là 40% và 75%. Tỷ lệ hoàn tất từ giỏ là 30%.</p>
<p>Có 360 phiên dừng trước thanh toán và 60 phiên dừng sau khi bắt đầu. Ưu tiên kiểm tra đoạn đầu. Đừng gán 360 phiên này cho một nguyên nhân duy nhất.</p>
<h2>Chạy lại ba đường mua</h2>
<p>Bật chế độ gỡ lỗi, kiểm tra một lần mua thường, một lần thay đổi số lượng và một lần quay lại từ cổng thanh toán. Ghi màn hình thực tế cạnh danh sách sự kiện. Nếu khách đã vào trang nhập địa chỉ mà thiếu begin_checkout, cần sửa đo lường trước.</p>
<p>Khi sự kiện khớp, so sánh thiết bị và cách hiển thị phí giao hàng. Muốn kiểm tra giả thuyết phí xuất hiện quá muộn, thử hiển thị ước tính phí sớm hơn cho nhóm ngẫu nhiên và đo đơn hoàn tất trên mỗi phiên đủ điều kiện.</p>
<h2>Bài tập thực hành</h2>
<p>Có thêm 20 phiên mua ngay không qua giỏ. Có cộng vào 180 đơn của phễu này không?</p>
<p><strong>Gợi ý giải.</strong> Tách thành đường mua riêng. Nếu cộng vào tử số, bạn đang gán kết quả cho những phiên không thuộc mẫu ban đầu.</p>
<h2>Đọc tiếp</h2>
<p><a href="/ga4-don-hang-trung-transaction-id">GA4 đếm lệch đơn hàng, đối soát transaction_id thế nào?</a></p>
<h2>Nguồn tham khảo</h2>
<p><a href="https://developers.google.com/analytics/devguides/collection/ga4/ecommerce">Google Analytics. Measure ecommerce</a>.</p>
  `,
};
