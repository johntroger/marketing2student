import type { Article } from '../../types';

export const purchaseRhythmArticle: Article = {
  id: 164,
  wpId: 0,
  slug: "phan-cum-khach-hang-theo-nhip-mua",
  title: "Hai khách chi bằng nhau, vì sao AI xếp vào hai nhóm khác nhau?",
  excerpt: "So nhịp mua qua từng tháng trước khi đặt tên phân khúc và gửi ưu đãi tự động.",
  category: "AI Marketing & Tự động hóa",
  categorySlug: "ai-marketing",
  topic: "Ứng dụng AI thực chiến",
  tags: [
    "Customer Segmentation",
    "AI Marketing"
  ],
  featuredImage: "https://marketing2student.com/images/blog/phan-cum-khach-hang-theo-nhip-mua.webp",
  coverAlt: "Ba cụm bi thủy tinh xanh lá, vàng và xanh lam trên nền nhung.",
  publishedAt: "2026-12-28",
  modifiedAt: "2026-12-28",
  readTime: "3 phút đọc",
  author: "Marketing2Student",
  authorRole: "Nội dung thực hành Digital Marketing",
  articleFormat: "Hướng dẫn thực hành",
  publicationStatus: "published",
  sourceUrl: "https://www.nature.com/articles/s41598-024-68621-2",
  sourceVerifiedAt: "2026-12-27",
  hasPracticalExercise: true,
  hasAcademicCitation: true,
  content: `
<p>Hai tiệm bánh đều mua 12 thùng nguyên liệu trong quý, mỗi thùng cùng giá và đơn cuối đều vào ngày 30/6. Nếu gửi một lời nhắc nhập hàng chung, bạn có thể làm phiền tiệm vừa tích trữ và bỏ lỡ tiệm đang chuẩn bị mở thêm quầy.</p>
<h2>Nhìn vào ba dòng hóa đơn</h2>
<p>Trong tình huống giả định, mỗi tiệm đặt một đơn vào cuối mỗi tháng. Từ tháng 4 đến tháng 6, tiệm An mua lần lượt 2, 4, 6 thùng. Tiệm Bình mua 6, 4, 2 thùng. Cả hai trùng nhau ở ngày mua gần nhất, số đơn và tổng tiền, tức ba thông tin thường thấy trong mô hình RFM.</p>
<p>Khi đưa từng tháng vào hồ sơ, ta thấy hai chiều biến động trái ngược. Đây là lý do để hỏi thêm về tồn kho, mùa vụ hay thay đổi nhà cung cấp. Chỉ từ ba hóa đơn, chưa thể kết luận tiệm Bình sắp nghỉ mua.</p>
<h2>Tạo đầu vào cho thuật toán phân cụm</h2>
<p>Wang và cộng sự kết hợp các đặc trưng khách hàng với phân cụm chuỗi thời gian đa biến trên dữ liệu giao dịch của đại lý phụ tùng. Nghiên cứu gợi ý cách giữ thông tin theo thời gian. Không có căn cứ để lấy nguyên số cụm của ngành phụ tùng áp cho tiệm bánh.</p>
<p>Lập một hàng cho mỗi cửa hàng, một cột cho từng tháng. Phân biệt tháng không có đơn với tháng hệ thống mất dữ liệu. Nếu mục tiêu là nhịp mua, thử chia lượng từng tháng cho tổng quý của chính khách đó. Giữ tổng sản lượng ở cột riêng để đội bán hàng biết quy mô.</p>
<h2>Đọc hồ sơ trước khi đặt tên</h2>
<p>Đọc vài hồ sơ gần tâm cụm và vài hồ sơ sát ranh giới. Đặt tên theo hành vi như “lượng mua giảm hai tháng liền”. Tránh gán động cơ như “không còn trung thành”. Chạy lại sau một kỳ để xem tên gọi còn đúng hay không.</p>
<p>Với tiệm Bình, nhân viên có thể hỏi “Lượng hàng tháng trước còn đủ dùng đến ngày nào?” trước khi nghĩ đến giảm giá.</p>
<h2>Bài tập thực hành</h2>
<p>Một tiệm mua 3, 6, 9 thùng. Nhịp mua giống ai nếu dùng tỷ trọng theo tháng?</p>
<p><strong>Gợi ý giải.</strong> Giống An. Cả hai có tỷ trọng lần lượt là 1/6, 2/6 và 3/6. Tổng sản lượng của tiệm mới cao hơn An 50%.</p>
<h2>Đọc tiếp</h2>
<p><a href="/ai-ma-hoa-phong-van-khach-hang">Dùng AI mã hóa phỏng vấn khách hàng mà vẫn giữ được ý người nói</a></p>
<h2>Nguồn tham khảo</h2>
<p><a href="https://www.nature.com/articles/s41598-024-68621-2">Wang, Sun &amp; Yu (2024). A dynamic customer segmentation approach by combining LRFMS and multivariate time series clustering. Scientific Reports</a> · Toàn văn mở · <a href="https://doi.org/10.1038/s41598-024-68621-2">DOI 10.1038/s41598-024-68621-2</a> · <a href="https://www.scimagojr.com/journalsearch.php?q=21100200805&amp;tip=sid">SJR 2025, Q1, Multidisciplinary</a> (mốc đối chiếu tạp chí).</p>
  `,
};
