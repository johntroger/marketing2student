import type { Article } from '../../types';

export const midnightVisitArticle: Article = {
  id: 257,
  wpId: 0,
  slug: "ga4-phien-qua-nua-dem",
  title: "Khách vào lúc 23 giờ 58 và mua sau nửa đêm, GA4 tính mấy phiên?",
  excerpt: "Dựng lại ba mốc thời gian để phân biệt đổi ngày báo cáo với việc bắt đầu phiên mới.",
  category: "Đo lường & Phân tích dữ liệu",
  categorySlug: "do-luong-marketing",
  topic: "Đo lường GA4 & ROI",
  tags: [
    "Session timeout",
    "Digital Marketing"
  ],
  featuredImage: "https://marketing2student.com/images/blog/ga4-phien-qua-nua-dem.webp",
  coverAlt: "Đường sáng uốn qua đồng hồ sắp điểm nửa đêm",
  publishedAt: "2026-12-30",
  modifiedAt: "2026-12-30",
  readTime: "3 phút đọc",
  author: "Marketing2Student",
  authorRole: "Nội dung thực hành Digital Marketing",
  articleFormat: "Hướng dẫn thực hành",
  publicationStatus: "published",
  sourceUrl: "https://support.google.com/analytics/answer/9191807",
  sourceVerifiedAt: "2026-12-30",
  hasPracticalExercise: true,
  hasAcademicCitation: false,
  content: `
<p>Một cửa hàng bán vé mở cổng trước giao thừa. Khách vào lúc 23 giờ 58, chọn ghế lúc 0 giờ 02 và thanh toán lúc 0 giờ 06. Báo cáo ngày đầu có lượt vào, báo cáo ngày sau có đơn. Nhân viên nhìn hai dòng ngày rồi ghi hai phiên vào bảng đối soát.</p>
<h2>Vẽ khoảng nghỉ giữa các thao tác</h2>
<p>Theo tài liệu Google Analytics, mặc định một phiên hết hạn sau 30 phút không hoạt động. Trong GA4, việc đi qua nửa đêm tự nó không khởi tạo phiên mới. Cần xem khoảng nghỉ và cấu hình hết hạn phiên của website.</p>
<p>Trong ví dụ trên, mỗi khoảng cách chỉ bốn phút. Giả sử khách dùng cùng trình duyệt, được nhận diện liên tục và các sự kiện đều được ghi đúng, cả ba thao tác thuộc một phiên. Ngày phát sinh sự kiện mua vẫn là ngày sau.</p>
<h2>Thêm một thay đổi để thử lại</h2>
<p>Lần này khách chọn ghế lúc 0 giờ 02, sau đó rời máy đến 0 giờ 40 mới quay lại. Nếu không có hoạt động nào được ghi nhận ở giữa, khoảng nghỉ 38 phút đã vượt ngưỡng mặc định. Thao tác khi quay lại sẽ bắt đầu một phiên mới.</p>
<p>Đừng lấy thời gian từ lúc vào trang đến khi thanh toán để kết luận phiên hết hạn. Một người chọn vé trong 50 phút vẫn có thể thuộc cùng một phiên nếu liên tục tương tác và không có khoảng nghỉ đủ dài.</p>
<h2>Cách kiểm tra khi có dữ liệu sự kiện</h2>
<p>Chọn một giao dịch thử và sắp các sự kiện theo thời gian trong cùng múi giờ báo cáo. Nếu dùng dữ liệu xuất, đối chiếu mã phiên cùng mã người dùng hoặc mã thiết bị giả danh. Google khuyến nghị kết hợp các mã này vì mã phiên riêng lẻ có thể trùng giữa người dùng.</p>
<p>Tách hai câu hỏi trong báo cáo. Đội vận hành cần biết đơn hoàn thành ngày nào. Đội marketing có thể cần biết phiên dẫn đến đơn bắt đầu khi nào.</p>
<h2>Bài tập thực hành</h2>
<p>Khách hoạt động lúc 23 giờ 55, 0 giờ 10 và 0 giờ 45. Không có sự kiện xen giữa, dùng ngưỡng 30 phút. Có mấy phiên?</p>
<p><strong>Gợi ý giải.</strong> Khoảng nghỉ đầu dài 15 phút, khoảng sau dài 35 phút. Hai thao tác đầu cùng một phiên, thao tác cuối mở phiên thứ hai.</p>
<h2>Đọc tiếp</h2>
<p><a href="/ga4-ty-le-thoat-phien-tuong-tac">Khách chỉ xem một trang rồi rời đi, GA4 có tính là thoát?</a></p>
<h2>Nguồn tham khảo</h2>
<p><a href="https://support.google.com/analytics/answer/9191807">Google Analytics · About Analytics sessions</a>.</p>
<p><a href="https://www.webbox.digital/wp-content/uploads/2025/03/WebBox_GA4-Guidance-Update-A01.pdf#page=16">WebBox · GA4 Guidance, so sánh phiên qua nửa đêm</a></p>
  `,
};
