import type { Article } from '../../types';

export const demandAIArticle: Article = {
  id: 154,
  wpId: 0,
  slug: "kiem-tra-du-bao-nhu-cau-ai",
  title: "Kiểm tra dự báo nhu cầu bằng AI trước khi nhập hàng",
  excerpt: "So AI với cách lấy doanh số tuần trước, thử qua nhiều mốc thời gian và tính riêng chi phí thiếu hàng.",
  category: "AI Marketing & Tự động hóa",
  categorySlug: "ai-marketing",
  topic: "Ứng dụng AI thực chiến",
  tags: ["Demand Forecasting","AI Marketing"],
  featuredImage: "https://marketing2student.com/images/blog/kiem-tra-du-bao-nhu-cau-ai.webp",
  coverAlt: "Đường nhu cầu bằng giấy uốn lên trên những thùng hàng.",
  publishedAt: "2026-12-26",
  modifiedAt: "2026-12-26",
  readTime: "3 phút đọc",
  author: "Marketing2Student",
  authorRole: "Nội dung thực hành Digital Marketing",
  articleFormat: "Hướng dẫn thực hành",
  publicationStatus: "published",
  sourceUrl: "https://otexts.com/fpptr/tscv.html",
  sourceVerifiedAt: "2026-12-26",
  hasPracticalExercise: true,
  hasAcademicCitation: false,
  content: `
<p>Đến thứ Hai, bạn phải chốt số hộp quà nhập cho tuần tới. Nhà cung cấp AI gửi biểu đồ bám rất sát doanh số năm qua. Câu hỏi cần hỏi là vào từng sáng thứ Hai khi đặt hàng, công cụ đã có thể nhìn thấy những dữ liệu nào?</p>
<h2>Dựng lại thời điểm đặt hàng</h2>
<p>Theo nguyên tắc kiểm định chuỗi thời gian của Hyndman và Athanasopoulos, mỗi lần dự báo chỉ dùng những quan sát có trước kỳ cần đo. Chốt dữ liệu đến hết tuần 4 để đo tuần 5, dịch thêm một tuần rồi lặp lại. Nếu phải đặt trước hai tuần, giữ đúng khoảng cách hai tuần khi thử.</p>
<p>Lịch khuyến mãi đã duyệt có thể được biết trước. Lượt nhấp thực tế của chiến dịch tuần sau thì chưa. Với tuần bán hết hàng giữa chừng, ghi chú thời gian hết hàng vì doanh số lúc này chỉ cho biết số hộp bán được.</p>
<h2>So với cách làm rẻ nhất</h2>
<p>Giả sử tuần 4 bán 90 hộp, ba tuần kế tiếp bán 100, 120 và 110 hộp, đều còn hàng. Dùng tuần liền trước để dự báo cho ta 90, 100, 120. Sai số tuyệt đối lần lượt là 10, 20, 10 hộp, trung bình 13,3 hộp.</p>
<p>AI dự báo 105, 110, 115. Ba sai số tuyệt đối là 5, 10, 5, trung bình 6,7 hộp. Lấy trị tuyệt đối giúp lần dự báo dư không xóa mất lần dự báo thiếu.</p>
<h2>Quy sai số ra chi phí</h2>
<p>Nếu thiếu một hộp mất 30.000 đồng lãi góp và dư một hộp tốn 10.000 đồng xử lý, AI thiếu 10 và dư tổng cộng 10, tốn 400.000 đồng. Mốc đơn giản thiếu 30 và dư 10, tốn một triệu đồng. Giả sử mỗi tuần quyết toán riêng, hàng dư không chuyển kỳ.</p>
<p>Khoản chênh 600.000 đồng còn phải trả phí công cụ và công vận hành. Ba tuần chỉ đủ minh họa phép tính. Hãy thử riêng tuần cao điểm, tuần thường và thời điểm đổi giá.</p>
<h2>Bài tập thực hành</h2>
<p>Nếu phí AI là 250.000 đồng mỗi tuần, ba tuần thử có đáng tiền không?</p>
<p><strong>Gợi ý giải.</strong> Phí 750.000 đồng cao hơn khoản tiết kiệm 600.000 đồng đúng 150.000 đồng. Với các giả định trên, sai số thấp hơn vẫn chưa bù phí.</p>
<h2>Đọc tiếp</h2>
<p><a href="/diem-hoa-von-quay-ca-phe-su-kien">Bán bao nhiêu ly cà phê mới đủ tiền thuê gian hàng?</a></p>
<h2>Nguồn tham khảo</h2>
<p><a href="https://otexts.com/fpptr/tscv.html">Hyndman &amp; Athanasopoulos. Forecasting: Principles and Practice, 3rd ed., §5.10, Time series cross-validation</a>.</p>
  `,
};
