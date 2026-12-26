import type { Article } from '../../types';

export const couponLiftArticle: Article = {
  id: 158,
  wpId: 0,
  slug: "ma-giam-gia-do-don-hang-tang-them",
  title: "Có 80 đơn dùng mã giảm giá, bao nhiêu đơn thực sự tăng thêm?",
  excerpt: "So nhóm được gửi mã với nhóm đối chứng và tính phần lãi góp sau khi trừ ưu đãi trên cả những đơn vốn sẽ phát sinh.",
  category: "Đo lường & Phân tích dữ liệu",
  categorySlug: "do-luong-marketing",
  topic: "Đo lường GA4 & ROI",
  tags: ["Incrementality","Digital Marketing"],
  featuredImage: "https://marketing2student.com/images/blog/ma-giam-gia-do-don-hang-tang-them.webp",
  coverAlt: "Phiếu giảm giá đỏ cắt hình phần trăm trên nền hồng nhạt.",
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
<p>Cuối tuần, báo cáo email ghi 80 đơn dùng mã. Trưởng nhóm muốn nhân 80 với giá trị giỏ hàng để tính doanh thu tăng thêm. Nhưng một khách đang định mua cũng có lý do nhập mã. Câu hỏi khó là nếu không gửi ưu đãi, bao nhiêu người vẫn mua?</p>
<h2>Tạo nhóm so sánh trước khi gửi</h2>
<p>Trong ví dụ giả định, chọn 2.000 khách đủ điều kiện và chia ngẫu nhiên thành hai nhóm bằng nhau. Cả hai nhận email cùng giờ, cùng sản phẩm. Chỉ một nhóm nhận thêm mã giảm 20.000 đồng gắn với tài khoản. Theo dõi bảy ngày, mỗi người tối đa một đơn trong bài tập.</p>
<p>Giữ mọi người trong nhóm được phân ban đầu, kể cả người không mở email. Nếu chỉ nhìn người dùng mã, bạn đã chọn nhóm theo hành vi xảy ra sau khi nhận ưu đãi.</p>
<h2>Đếm phần chênh và phần phải trả</h2>
<p>Nhóm nhận mã mua 120 đơn, trong đó 80 đơn dùng mã. Nhóm đối chứng mua 100 đơn. Tỷ lệ mua là 12% và 10%, chênh 2 điểm phần trăm. Trên 1.000 khách, ước tính có 20 đơn tăng thêm. Không thể chỉ tên chính xác 20 khách đó.</p>
<p>Giả sử mỗi đơn tạo 60.000 đồng lãi góp trước ưu đãi. Phần tăng thêm mang về 1,2 triệu đồng, trong khi 80 lượt dùng mã tốn 1,6 triệu đồng. Chênh lệch lãi góp âm 400.000 đồng trước chi phí gửi thêm.</p>
<h2>Đừng bỏ qua tuần sau</h2>
<p>Kiểm tra đơn hoàn, mã bị chia sẻ và lượng mua sau khi chương trình kết thúc. Một số khách có thể chỉ mua sớm hơn. Với một lần thử nhỏ, chênh lệch quan sát được còn dao động do ngẫu nhiên. Hãy đánh giá độ bất định trước khi mở rộng.</p>
<p>Trường coupon trong tài liệu thương mại điện tử GA4 giúp ghi nhận mã. Việc chia nhóm và phép tính ở đây là thiết kế bài tập của ban biên tập.</p>
<h2>Bài tập thực hành</h2>
<p>Nếu giữ 80 lượt dùng mã, cần tối thiểu bao nhiêu đơn tăng thêm để bù tiền giảm?</p>
<p><strong>Gợi ý giải.</strong> Lấy 1.600.000 chia 60.000 được 26,67. Cần ít nhất 27 đơn nguyên với cùng mức lãi góp.</p>
<h2>Đọc tiếp</h2>
<p><a href="/diem-hoa-von-quay-ca-phe-su-kien">Bán bao nhiêu ly cà phê mới đủ tiền thuê gian hàng?</a></p>
<h2>Nguồn tham khảo</h2>
<p><a href="https://developers.google.com/analytics/devguides/collection/ga4/ecommerce">Google Analytics. Measure ecommerce</a>.</p>
<p><a href="https://openstax.org/books/principles-managerial-accounting/pages/3-2-calculate-a-break-even-point-in-units-and-dollars">OpenStax. Principles of Accounting, Volume 2, §3.2, Calculate a Break-Even Point in Units and Dollars</a>.</p>
  `,
};
