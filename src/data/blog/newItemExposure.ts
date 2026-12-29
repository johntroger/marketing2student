import type { Article } from '../../types';

export const newItemExposureArticle: Article = {
  id: 235,
  wpId: 0,
  slug: "ai-goi-y-san-pham-moi-chua-co-luot-mua",
  title: "Sản phẩm mới chưa có lượt mua, AI dựa vào đâu để gợi ý?",
  excerpt: "Dùng thuộc tính sẵn có khi ra mắt và tách số lần được giới thiệu khỏi phản ứng của khách.",
  category: "AI Marketing & Tự động hóa",
  categorySlug: "ai-marketing",
  topic: "Ứng dụng AI thực chiến",
  tags: [
    "Item cold start",
    "AI Marketing"
  ],
  featuredImage: "https://marketing2student.com/images/blog/ai-goi-y-san-pham-moi-chua-co-luot-mua.webp",
  coverAlt: "Ba lô hồng nổi bật trước dãy ba lô xanh",
  publishedAt: "2026-12-29",
  modifiedAt: "2026-12-29",
  readTime: "3 phút đọc",
  author: "Marketing2Student",
  authorRole: "Nội dung thực hành Digital Marketing",
  articleFormat: "Hướng dẫn thực hành",
  publicationStatus: "published",
  sourceUrl: "https://link.springer.com/article/10.1007/s11257-019-09221-y",
  sourceVerifiedAt: "2026-12-29",
  hasPracticalExercise: true,
  hasAcademicCitation: true,
  content: `
<p>Ba lô màu hồng vừa lên kệ được một tuần và chưa có đơn nào từ mục “Có thể bạn thích”. Nhóm mua hàng cho rằng khách không thích màu mới. Khi kiểm tra nhật ký, cả tuần sản phẩm chỉ được giới thiệu đúng ba lần. Khi đó, điều cần điều tra trước là cách hệ thống chọn hàng để hiển thị.</p>
<h2>Bắt đầu từ những gì có ngay ngày ra mắt</h2>
<p>Bài toán sản phẩm mới thiếu lịch sử tương tác thường được gọi là cold start. Deldjoo và cộng sự nghiên cứu cách dùng đặc trưng âm thanh và hình ảnh của phim để hỗ trợ gợi ý phim mới. Với ba lô, một cách thử tương tự là tìm sản phẩm gần nhau theo đặc điểm đã biết.</p>
<p>Lập hồ sơ gồm thể tích, kích thước ngăn máy tính, kiểu dây, chất liệu và tầm giá. Nếu khách đang xem ba lô đựng máy 15 inch, hãy kiểm tra kích thước ngăn trước khi ưu tiên sự giống nhau về màu. Một ảnh đẹp không cho biết máy có vừa túi.</p>
<h2>Tách cơ hội xuất hiện khỏi hiệu quả</h2>
<p>Giả sử có 20 mẫu mới còn hàng, nhưng chỉ 5 mẫu từng xuất hiện trong khối gợi ý. Độ phủ mẫu mới là 25%. Tổng cộng năm mẫu đó được hiển thị 1.000 lần và có 40 lượt nhấp. Tỷ lệ nhấp 4% chỉ phản ánh những mẫu đã có cơ hội xuất hiện.</p>
<p>Xem số lần hiển thị của từng mẫu. Nếu riêng một mẫu có 960 lần, phần còn lại chỉ nhận 40 lần cộng lại. Thêm một bảng nhỏ theo mã hàng sẽ giúp phát hiện sự tập trung này.</p>
<h2>Thử một vị trí dành cho hàng mới</h2>
<p>Chia ngẫu nhiên người xem thành hai nhóm. Một nhóm giữ danh sách cũ, nhóm kia có một vị trí cho mẫu mới phù hợp và còn hàng. Giữ số ô bằng nhau. Đo cả lượt thêm vào giỏ của hàng mới và tổng đơn trên mỗi người xem để phát hiện trường hợp đơn chỉ chuyển từ mẫu cũ sang mẫu mới.</p>
<h2>Bài tập thực hành</h2>
<p>Kho có 32 mẫu mới đủ điều kiện. Tám mẫu chưa từng được gợi ý trong tuần. Độ phủ là bao nhiêu?</p>
<p><strong>Gợi ý giải.</strong> Có 24 mẫu từng xuất hiện, tương ứng 24/32 = 75%.</p>
<h2>Đọc tiếp</h2>
<p><a href="/tim-kiem-bang-hinh-anh-dung-mau-hay-giong-kieu">Tìm kiếm bằng hình ảnh, khách muốn đúng mẫu hay chỉ cần giống kiểu?</a></p>
<h2>Nguồn tham khảo</h2>
<p><a href="https://link.springer.com/article/10.1007/s11257-019-09221-y">Deldjoo et al. (2019) · Movie genome: alleviating new item cold start in movie recommendation</a> · Toàn văn miễn phí · <a href="https://doi.org/10.1007/s11257-019-09221-y">DOI 10.1007/s11257-019-09221-y</a> · <a href="https://www.scimagojr.com/journalsearch.php?q=18947&amp;tip=sid">SJR 2025, Q1, Education</a> (mốc đối chiếu tạp chí).</p>
  `,
};
