import type { Article } from '../../types';

export const companyMatchArticle: Article = {
  id: 172,
  wpId: 0,
  slug: "ai-ghep-ho-so-doanh-nghiep-trung-crm",
  title: "AI phát hiện hai hồ sơ CRM giống nhau, khi nào nên gộp?",
  excerpt: "Phân biệt trùng doanh nghiệp với trùng người liên hệ và kiểm tra chi phí của một lần gộp nhầm.",
  category: "AI Marketing & Tự động hóa",
  categorySlug: "ai-marketing",
  topic: "Ứng dụng AI thực chiến",
  tags: [
    "Entity Resolution",
    "AI Marketing"
  ],
  featuredImage: "https://marketing2student.com/images/blog/ai-ghep-ho-so-doanh-nghiep-trung-crm.webp",
  coverAlt: "Kính lúp cam soi hai tòa nhà văn phòng gần giống nhau.",
  publishedAt: "2026-12-28",
  modifiedAt: "2026-12-28",
  readTime: "3 phút đọc",
  author: "Marketing2Student",
  authorRole: "Nội dung thực hành Digital Marketing",
  articleFormat: "Hướng dẫn thực hành",
  publicationStatus: "published",
  sourceUrl: "https://link.springer.com/article/10.1007/s00778-023-00791-3",
  sourceVerifiedAt: "2026-12-28",
  hasPracticalExercise: true,
  hasAcademicCitation: true,
  content: `
<p>Một bảng đăng ký ghi “An Phú Logistics”, bảng khách hàng ghi “Công ty An Phú Logistics”. Hai người đại diện có email khác nhau nhưng cùng tên miền. Nếu bấm gộp cả hai dòng, bạn có thể xóa mất người phụ trách mua hàng khi chỉ muốn đếm số doanh nghiệp.</p>
<h2>Chọn đúng đối tượng cần ghép</h2>
<p>Tách mã doanh nghiệp khỏi mã người liên hệ. Hai người cùng làm việc tại một công ty có thể dùng chung mã công ty và vẫn giữ hai hồ sơ cá nhân. Nếu đội bán theo từng chi nhánh, cần thêm mã địa điểm để ghi nhận nơi ra quyết định.</p>
<p>Papadakis và cộng sự so sánh các thuật toán ghép một với một giữa hai nguồn đã sạch trùng lặp trong từng nguồn. CRM thực tế có thể chứa nhiều dòng cho một đơn vị ngay trong cùng bảng. Cần kiểm tra điều kiện này trước khi áp dụng cách ghép trên.</p>
<h2>Để AI đề xuất từng cặp</h2>
<p>Với dữ liệu giả định, chuẩn hóa khoảng trắng, cách viết tắt và tên miền. Giữ nguyên trường gốc bên cạnh. Cho hệ thống tìm các cặp gần nhau rồi hiển thị từng bằng chứng, chẳng hạn tên gần giống, cùng địa chỉ, khác mã doanh nghiệp.</p>
<p>Một tên miền tập đoàn có thể dùng cho nhiều pháp nhân. Khi mã doanh nghiệp đã xác thực khác nhau, chuyển sang người kiểm tra. Nếu tên khác vì vừa đổi thương hiệu, tra lại lịch sử trước khi tách thành hai khách mới.</p>
<h2>Tính hậu quả trước khi tự động hóa</h2>
<p>Giả sử nhân viên kiểm tra 100 cặp AI đề nghị gộp và xác nhận đúng 96. Bốn lần gộp nhầm, mỗi lần mất 45 phút khôi phục, tiêu tốn 180 phút. Nếu kiểm tra trước mỗi cặp chỉ mất một phút, rà cả 100 cặp mất 100 phút.</p>
<p>Phép tính giả định người rà phát hiện hết lỗi. Hãy lưu mã nguồn của từng dòng và thử hoàn tác trên bản sao. Lấy thêm mẫu các cặp bị bỏ qua để tìm trường hợp trùng mà AI chưa phát hiện.</p>
<h2>Bài tập thực hành</h2>
<p>Ba nhân viên cùng một pháp nhân, mỗi người có một email. Cần bao nhiêu hồ sơ?</p>
<p><strong>Gợi ý giải.</strong> Một hồ sơ doanh nghiệp liên kết với ba hồ sơ người liên hệ, nếu đã xác nhận họ cùng pháp nhân.</p>
<h2>Đọc tiếp</h2>
<p><a href="/ga4-form-submit-va-lead-crm">GA4 báo 120 lượt gửi biểu mẫu, vì sao CRM chỉ có 75 lead?</a></p>
<h2>Nguồn tham khảo</h2>
<p><a href="https://link.springer.com/article/10.1007/s00778-023-00791-3">Papadakis et al. (trực tuyến 2023). An analysis of one-to-one matching algorithms for entity resolution. The VLDB Journal</a> · Toàn văn mở · <a href="https://doi.org/10.1007/s00778-023-00791-3">DOI 10.1007/s00778-023-00791-3</a> · <a href="https://www.scimagojr.com/journalsearch.php?q=13646&amp;tip=sid">SJR 2025, Q1, Hardware and Architecture</a> (mốc đối chiếu tạp chí).</p>
  `,
};
