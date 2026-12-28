import type { Article } from '../../types';

export const formReconcileArticle: Article = {
  id: 176,
  wpId: 0,
  slug: "ga4-form-submit-va-lead-crm",
  title: "GA4 báo 120 lượt gửi biểu mẫu, vì sao CRM chỉ có 75 lead?",
  excerpt: "Đối chiếu lần gửi, yêu cầu được máy chủ chấp nhận và khách mới để tìm đúng chỗ mất dữ liệu.",
  category: "Đo lường & Phân tích dữ liệu",
  categorySlug: "do-luong-marketing",
  topic: "Đo lường GA4 & ROI",
  tags: [
    "Form Analytics",
    "Digital Marketing"
  ],
  featuredImage: "https://marketing2student.com/images/blog/ga4-form-submit-va-lead-crm.webp",
  coverAlt: "Dấu kiểm xanh trên biểu mẫu phong cách pop art.",
  publishedAt: "2026-12-28",
  modifiedAt: "2026-12-28",
  readTime: "3 phút đọc",
  author: "Marketing2Student",
  authorRole: "Nội dung thực hành Digital Marketing",
  articleFormat: "Hướng dẫn thực hành",
  publicationStatus: "published",
  sourceUrl: "https://support.google.com/analytics/answer/9234069/ga4-automatically-collected-events",
  sourceVerifiedAt: "2026-12-28",
  hasPracticalExercise: true,
  hasAcademicCitation: false,
  content: `
<p>Báo cáo quảng cáo ghi 120 lượt gửi yêu cầu tư vấn, còn đội bán hàng chỉ nhận 75 khách mới. Chênh lệch 45 chưa đủ để kết luận hệ thống làm mất 45 khách. Hãy theo một yêu cầu từ trang đích đến lúc có người phụ trách.</p>
<h2>Mỗi hệ thống đếm một việc</h2>
<p>Theo Google Analytics, form_start ghi lần đầu người dùng tương tác với biểu mẫu trong phiên, còn form_submit ghi thao tác gửi khi chức năng đo lường tương ứng hoạt động. Một sự kiện gửi không cho biết CRM đã tạo thành công một khách mới.</p>
<p>Chọn cùng một mẫu đăng ký, cùng múi giờ và cùng khoảng thời gian. Chờ đủ thời gian đồng bộ. Dùng mã yêu cầu kỹ thuật không chứa dữ liệu nhận diện để đối chiếu trong hệ thống nội bộ. Tránh đưa tên, số điện thoại và email vào GA4.</p>
<h2>Giải thích từng phần của khoảng chênh</h2>
<p>Trong tình huống giả định, nhật ký kiểm thử chỉ ra 10 sự kiện gửi lặp trong 120 lượt. Còn 110 yêu cầu riêng biệt. Máy chủ từ chối 15 yêu cầu do dữ liệu không hợp lệ, còn 95 yêu cầu được chấp nhận.</p>
<p>CRM ghi 75 khách mới, cập nhật 15 hồ sơ đã có và còn 5 yêu cầu đang chờ. Đối chiếu được 75 + 15 + 5 = 95. Việc đầu tiên là xem 5 yêu cầu chờ đã quá thời hạn xử lý hay chưa.</p>
<h2>Chọn tỷ lệ theo người sẽ hành động</h2>
<p>Nhóm phụ trách biểu mẫu quan tâm 95/110, tức 86,4% yêu cầu riêng biệt được chấp nhận. Nhóm vận hành CRM cần biết 90/95, tức 94,7% đã tạo hoặc cập nhật hồ sơ tại mốc kiểm tra.</p>
<p>Thử ba đường đi bằng dữ liệu thử nghiệm được phép dùng. Gửi một lần hợp lệ, gửi lại cùng khách và thử bỏ trống trường bắt buộc. Ghi lại kết quả từng bước trước khi thay đổi ngân sách quảng cáo.</p>
<h2>Bài tập thực hành</h2>
<p>Nếu 5 yêu cầu chờ đều trở thành cập nhật khách cũ, số khách mới là bao nhiêu?</p>
<p><strong>Gợi ý giải.</strong> Vẫn là 75. Tổng hồ sơ được cập nhật tăng lên 20 và cả 95 yêu cầu hợp lệ đã được xử lý.</p>
<h2>Đọc tiếp</h2>
<p><a href="/google-ads-cum-tu-tim-kiem-lead-b2b">Google Ads mang về nhiều lead rẻ, vì sao đội bán hàng vẫn chê?</a></p>
<h2>Nguồn tham khảo</h2>
<p><a href="https://support.google.com/analytics/answer/9234069/ga4-automatically-collected-events">Google Analytics. Automatically collected events</a>.</p>
  `,
};
