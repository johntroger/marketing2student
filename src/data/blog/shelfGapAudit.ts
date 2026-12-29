import type { Article } from '../../types';

export const shelfGapAuditArticle: Article = {
  id: 201,
  wpId: 0,
  slug: "ai-phat-hien-ke-trong-kiem-tra-canh-bao",
  title: "AI báo kệ trống, vì sao kho vẫn còn hàng?",
  excerpt: "Dùng ảnh chụp và một vòng kiểm kệ để tách lỗi nhận diện khỏi chậm bổ sung hàng, rồi tính số cảnh báo đáng xử lý.",
  category: "AI Marketing & Tự động hóa",
  categorySlug: "ai-marketing",
  topic: "Ứng dụng AI thực chiến",
  tags: [
    "Shelf availability",
    "AI Marketing"
  ],
  featuredImage: "https://marketing2student.com/images/blog/ai-phat-hien-ke-trong-kiem-tra-canh-bao.webp",
  coverAlt: "Khoảng trống giữa những lon đỏ trên kệ xanh",
  publishedAt: "2026-12-29",
  modifiedAt: "2026-12-29",
  readTime: "3 phút đọc",
  author: "Marketing2Student",
  authorRole: "Nội dung thực hành Digital Marketing",
  articleFormat: "Hướng dẫn thực hành",
  publicationStatus: "published",
  sourceUrl: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10819825/",
  sourceVerifiedAt: "2026-12-29",
  hasPracticalExercise: true,
  hasAcademicCitation: true,
  content: `
<p>Mười một giờ trưa, điện thoại quản lý báo hết trà đào. Phần mềm kho vẫn ghi 18 lon. Nhân viên đi dọc quầy và thấy cả thùng nằm dưới chân kệ, chưa ai mở. Trong tình huống này, cả hai hệ thống đều có thể đúng. Khách đi ngang vẫn chẳng thấy lon trà nào để mua.</p>
<h2>Một cảnh báo cần gắn với vị trí nào?</h2>
<p>Nghiên cứu của Šikić và cộng sự dùng học sâu để phát hiện khoảng thiếu hàng trên ảnh kệ. Nhóm tác giả có xét đặc điểm từng khu vực trưng bày. Khi áp dụng, hãy xác định trước vị trí nào phải có sản phẩm và khoảng trống nào vốn dành cho bảng giá.</p>
<p>Thử ghi mã quầy, tầng, mã hàng dự kiến và giờ chụp. Nếu mặt trưng bày chính trống nhưng đầu dãy vẫn còn trà, nhiệm vụ là bổ sung đúng vị trí. Đặt thêm một thùng lúc này có thể khiến hàng nằm trong kho lâu hơn.</p>
<h2>Kiểm tra cả lúc máy im lặng</h2>
<p>Giả sử trong ca sáng, AI gửi 30 cảnh báo. Nhân viên đối chiếu ảnh với kiểm tra cùng thời điểm và xác nhận 24 chỗ trống. Độ chính xác trong số cảnh báo là 24/30, tức 80%. Sáu lần đi kiểm tra còn lại cần được phân loại theo nguyên nhân như ánh đèn phản chiếu hoặc nhãn giá che sản phẩm.</p>
<p>Một vòng kiểm độc lập trên cùng các vị trí và thời điểm còn tìm ra 8 chỗ trống bị bỏ sót. Máy phát hiện được 24 trong 32 chỗ thực sự trống, tương đương 75%. Chỉ xem danh sách trên điện thoại sẽ bỏ qua mẫu số này.</p>
<h2>Đóng cảnh báo khi hàng trở lại kệ</h2>
<p>Gộp các ảnh liên tiếp của cùng một khoảng trống thành một sự cố. Ghi lúc phát hiện, lúc nhân viên nhận việc và lúc có ảnh xác nhận đã lên hàng. Nếu thời gian dài nhất nằm giữa hai mốc cuối, hãy xem lại đường lấy hàng và phân công trong ca trước khi mua thêm camera.</p>
<h2>Bài tập thực hành</h2>
<p>Ca chiều có 45 cảnh báo riêng biệt, 36 cảnh báo đúng và 4 chỗ trống khác được phát hiện khi kiểm độc lập. Tính tỷ lệ phát hiện và tỷ lệ cảnh báo đúng.</p>
<p><strong>Gợi ý giải.</strong> Có 40 chỗ trống thực tế nên tỷ lệ phát hiện là 36/40 = 90%. Trong 45 cảnh báo có 36 lần đúng, tương đương 80%.</p>
<h2>Đọc tiếp</h2>
<p><a href="/ai-quyet-dinh-me-banh-cuoi-ngay">Có nên nướng mẻ cuối? Cách dùng AI để cân đối bánh dư và hết sớm</a></p>
<h2>Nguồn tham khảo</h2>
<p><a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10819825/">Šikić et al. (2024). Enhanced Out-of-Stock Detection in Retail Shelf Images Based on Deep Learning</a> · Toàn văn miễn phí · <a href="https://doi.org/10.3390/s24020693">DOI 10.3390/s24020693</a> · <a href="https://www.scimagojr.com/journalsearch.php?q=130124&amp;tip=sid">SJR 2025, Q1, Instrumentation</a> (mốc đối chiếu tạp chí).</p>
  `,
};
