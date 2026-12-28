import type { Article } from '../../types';

export const captionErrorsArticle: Article = {
  id: 192,
  wpId: 0,
  slug: "kiem-tra-phu-de-ai-video-quang-cao",
  title: "Phụ đề AI sai một chữ, vì sao phải xem lại cả lời chào hàng?",
  excerpt: "Đo lỗi nhận dạng lời nói và kiểm tra riêng giá, điều kiện ưu đãi, từ phủ định trước khi đăng video.",
  category: "AI Marketing & Tự động hóa",
  categorySlug: "ai-marketing",
  topic: "Ứng dụng AI thực chiến",
  tags: [
    "Automatic Captions",
    "AI Marketing"
  ],
  featuredImage: "https://marketing2student.com/images/blog/kiem-tra-phu-de-ai-video-quang-cao.webp",
  coverAlt: "Màn hình chiếu phim với hai dòng phụ đề trước hàng ghế xanh.",
  publishedAt: "2026-12-29",
  modifiedAt: "2026-12-29",
  readTime: "3 phút đọc",
  author: "Marketing2Student",
  authorRole: "Nội dung thực hành Digital Marketing",
  articleFormat: "Hướng dẫn thực hành",
  publicationStatus: "published",
  sourceUrl: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7149386/",
  sourceVerifiedAt: "2026-12-29",
  hasPracticalExercise: true,
  hasAcademicCitation: true,
  content: `
<p>Người dẫn nói “Không áp dụng cho đơn đặt trước”. Trên màn hình lại hiện “Áp dụng cho đơn đặt trước”. Một video có thể được chép đúng gần như toàn bộ mà vẫn làm khách hiểu sai ưu đãi quan trọng nhất.</p>
<h2>Chọn đoạn thử có đủ tình huống khó</h2>
<p>Koenecke và cộng sự so sánh năm hệ thống nhận dạng giọng nói trên các đoạn phỏng vấn tiếng Anh tại Mỹ. Họ nhận thấy tỷ lệ lỗi khác nhau giữa các nhóm người nói. Không thể lấy các tỷ lệ đó làm chuẩn cho tiếng Việt hoặc công cụ hiện tại.</p>
<p>Với video của bạn, lấy mẫu gồm giọng các người dẫn thực tế, phần có nhạc nền, tên mã hàng, con số và cảnh nói nhanh. Cho một người nghe âm thanh gốc và lập bản chuẩn trước khi xem phụ đề máy.</p>
<h2>Đếm lỗi theo một quy ước</h2>
<p>Tỷ lệ lỗi từ thường tính bằng tổng số lần thay, xóa và chèn từ khi căn chỉnh hai bản, chia cho số từ trong bản chuẩn. Với tiếng Việt, thống nhất cách tách từ và cách viết số trước khi so. Nếu chỉ tách theo khoảng trắng, hãy ghi rõ đơn vị đếm vì một từ có thể gồm nhiều tiếng.</p>
<p>Ví dụ giả định, bản chuẩn có 200 đơn vị, bản máy có 4 lỗi thay, 3 lỗi xóa và 1 lỗi chèn. Tổng 8 lỗi tương ứng 4%. Phép tính này coi lỗi ở một từ đệm và lỗi ở chữ “không” có trọng số như nhau.</p>
<h2>Làm thêm một lượt kiểm tra lời hứa</h2>
<p>Lập danh sách các mốc có giá, hạn sử dụng, điều kiện mua và mã giảm. Đối chiếu từng mốc với âm thanh lẫn dòng chữ trên video. Khi phát hiện sai, sửa bản phụ đề và xem lại điểm xuống dòng, tránh để từ phủ định xuất hiện muộn hơn phần còn lại.</p>
<p>Cuối cùng, tắt tiếng và nhờ một người chưa xem video nói lại ai đủ điều kiện hưởng ưu đãi. Nếu họ trả lời sai, kiểm tra cả thời lượng hiển thị thay vì chỉ đọc tệp chữ.</p>
<h2>Bài tập thực hành</h2>
<p>Hai bản cùng 4% lỗi. Một bản sai tên nhạc nền, một bản ghi 15% thành 50%. Sửa gì trước?</p>
<p><strong>Gợi ý giải.</strong> Sửa mức ưu đãi ngay và kiểm tra toàn bộ con số liên quan trước khi duyệt. Vẫn cần sửa lỗi còn lại trong bản cuối.</p>
<h2>Đọc tiếp</h2>
<p><a href="/ai-viet-lai-uu-dai-de-hieu-khong-mat-dieu-kien">Nhờ AI viết ưu đãi dễ hiểu hơn mà không làm mất điều kiện</a></p>
<h2>Nguồn tham khảo</h2>
<p><a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7149386/">Koenecke et al. (2020). Racial disparities in automated speech recognition. PNAS</a> · Toàn văn miễn phí · <a href="https://doi.org/10.1073/pnas.1915768117">DOI 10.1073/pnas.1915768117</a> · <a href="https://www.scimagojr.com/journalsearch.php?q=21121&amp;tip=sid">SJR 2025, Q1, Multidisciplinary</a> (mốc đối chiếu tạp chí).</p>
  `,
};
