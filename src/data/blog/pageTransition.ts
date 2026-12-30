import type { Article } from '../../types';

export const pageTransitionArticle: Article = {
  id: 252,
  wpId: 0,
  slug: "ai-du-doan-trang-tiep-theo-markov",
  title: "AI đoán trang khách sẽ mở tiếp theo, cần nhớ mấy bước trước đó?",
  excerpt: "Tự lập bảng chuyển trang và kiểm tra liệu thêm lịch sử truy cập có giúp chọn liên kết hữu ích hơn.",
  category: "AI Marketing & Tự động hóa",
  categorySlug: "ai-marketing",
  topic: "Ứng dụng AI thực chiến",
  tags: [
    "Next page prediction",
    "AI Marketing"
  ],
  featuredImage: "https://marketing2student.com/images/blog/ai-du-doan-trang-tiep-theo-markov.webp",
  coverAlt: "Con đường từ cửa sổ trình duyệt chia ba hướng tới các thẻ nội dung",
  publishedAt: "2026-12-30",
  modifiedAt: "2026-12-30",
  readTime: "3 phút đọc",
  author: "Marketing2Student",
  authorRole: "Nội dung thực hành Digital Marketing",
  articleFormat: "Hướng dẫn thực hành",
  publicationStatus: "published",
  sourceUrl: "https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0102070",
  sourceVerifiedAt: "2026-12-30",
  hasPracticalExercise: true,
  hasAcademicCitation: true,
  content: `
<p>Cùng đứng ở trang sản phẩm, người vừa xem bảng cỡ có thể muốn mua ngay. Người vừa từ trang bảo hành quay lại có thể cần tìm địa chỉ cửa hàng. Nếu chỉ biết họ đang ở đâu, hệ thống gợi ý liên kết sẽ đưa cả hai tới cùng một nơi.</p>
<h2>Lập bảng chuyển trang bằng tay</h2>
<p>Singer và cộng sự nghiên cứu hành vi điều hướng bằng các mô hình Markov có bậc khác nhau. Ý tưởng có thể thử trên bảng tính là dùng tần suất chuyển trang trong quá khứ để dự đoán bước kế tiếp. Mô hình bậc một chỉ xét trang hiện tại. Bậc hai xét thêm trang ngay trước đó.</p>
<p>Giả sử trong 100 lượt rời trang sản phẩm, có 50 lượt đi tới giỏ, 30 tới địa chỉ và 20 kết thúc phiên. Nếu coi kết thúc là một kết quả riêng, dự báo phổ biến nhất là tới giỏ với xác suất thực nghiệm 50%. Nếu chỉ xét 80 lượt có mở tiếp, tỷ lệ lại thành 62,5%.</p>
<h2>Thêm một bước lịch sử</h2>
<p>Trong 100 lượt trên, có 20 lượt đến từ trang bảo hành. Sau khi xem sản phẩm, 14 lượt trong nhóm này đi tới địa chỉ, 4 tới giỏ và 2 kết thúc. Như vậy dự báo cho nhóm nhỏ chuyển sang địa chỉ với tỷ lệ 70%.</p>
<p>Đừng vội thay nút mua hàng. Có thể giữ nút mua và thử thêm liên kết tìm cửa hàng ngay cạnh thông tin bảo hành. Với những đường đi chỉ xuất hiện một hai lần, tạm dùng thống kê của trang hiện tại để tránh quá tin vào mẫu nhỏ.</p>
<h2>Chấm trên tuần tiếp theo</h2>
<p>Giữ lại một tuần chưa dùng để lập bảng. Cho cả hai cách dự đoán cùng một tập lượt truy cập và tính số lần đoán đúng. Nếu mô hình nhớ nhiều bước chỉ tốt ở vài trang đông khách, triển khai thử ở những trang đó trước.</p>
<h2>Bài tập thực hành</h2>
<p>Trong 40 lượt từ bảng cỡ sang sản phẩm, 24 lượt đi tiếp tới giỏ, 8 tới trang khác và 8 kết thúc. Tính tỷ lệ tới giỏ trong nhóm có mở trang tiếp theo.</p>
<p><strong>Gợi ý giải.</strong> Có 32 lượt mở tiếp. Lấy 24 chia 32 được 75%. Nếu giữ cả lượt kết thúc, tỷ lệ là 60%.</p>
<h2>Đọc tiếp</h2>
<p><a href="/kiem-thu-luot-nhap-dau-tien-dieu-huong">Khách nhấp vào đâu đầu tiên khi muốn đổi hàng?</a></p>
<h2>Nguồn tham khảo</h2>
<p><a href="https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0102070">Singer et al. (2014) · Detecting Memory and Structure in Human Navigation Patterns Using Markov Chain Models of Varying Order</a> · Toàn văn miễn phí · <a href="https://doi.org/10.1371/journal.pone.0102070">DOI 10.1371/journal.pone.0102070</a> · <a href="https://www.scimagojr.com/journalsearch.php?q=10600153309&amp;tip=sid">SJR 2025, Q1, Multidisciplinary</a> (mốc đối chiếu tạp chí).</p>
  `,
};
