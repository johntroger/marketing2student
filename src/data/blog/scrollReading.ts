import type { Article } from '../../types';

export const scrollReadingArticle: Article = {
  id: 198,
  wpId: 0,
  slug: "ga4-scroll-90-phan-tram-co-doc-het-bai",
  title: "GA4 ghi nhận cuộn 90%, có phải khách đã đọc hết bài?",
  excerpt: "Phân biệt sự kiện cuộn trang với hành vi đọc và thiết kế một phép đo sát mục tiêu học tập hơn.",
  category: "Đo lường & Phân tích dữ liệu",
  categorySlug: "do-luong-marketing",
  topic: "Đo lường GA4 & ROI",
  tags: [
    "Scroll Depth",
    "Digital Marketing"
  ],
  featuredImage: "https://marketing2student.com/images/blog/ga4-scroll-90-phan-tram-co-doc-het-bai.webp",
  coverAlt: "Dải giấy dài trượt khỏi màn hình điện thoại trên bục tím.",
  publishedAt: "2026-12-29",
  modifiedAt: "2026-12-29",
  readTime: "3 phút đọc",
  author: "Marketing2Student",
  authorRole: "Nội dung thực hành Digital Marketing",
  articleFormat: "Hướng dẫn thực hành",
  publicationStatus: "published",
  sourceUrl: "https://support.google.com/analytics/answer/9216061?hl=en",
  sourceVerifiedAt: "2026-12-29",
  hasPracticalExercise: true,
  hasAcademicCitation: false,
  content: `
<p>Một sinh viên kéo thẳng xuống cuối bài để tìm đáp án. Một bạn khác đọc kỹ ví dụ ở giữa rồi mở bảng tính để thực hành. Nếu chỉ thưởng cho bài có nhiều lượt cuộn tới cuối, hành vi của bạn thứ nhất có thể được ghi nhận tốt hơn.</p>
<h2>Sự kiện scroll nói được gì?</h2>
<p>Google Analytics mô tả sự kiện scroll trong tính năng đo lường nâng cao được ghi lần đầu khi độ sâu 90% theo chiều dọc của trang xuất hiện trên màn hình. Mốc này tính theo trang, có thể gồm cả phần bình luận, gợi ý đọc tiếp và chân trang.</p>
<p>Hãy mở một bài ngắn trên máy tính và một bài dài trên điện thoại. Quan sát vị trí kết thúc nội dung so với toàn bộ trang. Một bài có phần gợi ý rất dài có thể khiến người đọc xong nội dung vẫn chưa tới mốc 90%.</p>
<h2>Chọn cùng một đơn vị đếm</h2>
<p>Trong dữ liệu giả định, có 1.000 phiên xem bài. Sau khi gộp các lần tải lại trong cùng phiên, 420 phiên ghi nhận ít nhất một sự kiện scroll trên đúng URL. Tỷ lệ theo phiên là 42%. Không thay mẫu số bằng số người dùng khi tử số đang là số phiên.</p>
<p>Giả sử 150 phiên có người hoàn thành bài tập và 90 phiên vừa hoàn thành vừa cuộn tới mốc. Như vậy có 60 phiên hoàn thành mà không ghi nhận mốc cuộn. Nếu chỉ giữ nhóm đã cuộn, báo cáo bỏ qua 40% số phiên hoàn thành.</p>
<h2>Chọn thay đổi phù hợp với mục tiêu</h2>
<p>Nếu mục tiêu là thực hành, đo thêm thao tác mở tệp mẫu và gửi đáp án thành công. Đây là các sự kiện cần được thiết kế riêng. Kiểm tra cả trường hợp người đọc quay lại nhiều lần và trường hợp một phiên xem nhiều bài.</p>
<p>Thử đặt đường dẫn tệp ngay sau ví dụ thay vì cuối trang. Nếu tỷ lệ hoàn thành tăng nhưng tỷ lệ cuộn giảm, hãy kiểm tra người học có tìm được tài liệu sớm hơn hay không trước khi kết luận bài kém hấp dẫn.</p>
<h2>Bài tập thực hành</h2>
<p>Trong 420 phiên có cuộn, 90 phiên hoàn thành bài tập. Tỷ lệ hoàn thành của riêng nhóm có cuộn là bao nhiêu?</p>
<p><strong>Gợi ý giải.</strong> 90/420 xấp xỉ 21,4%. Con số này khác với 150/1.000 = 15% của toàn bộ phiên xem bài.</p>
<h2>Đọc tiếp</h2>
<p><a href="/viet-alt-anh-san-pham-bang-ai">Dùng AI viết alt cho ảnh sản phẩm, khi nào nên để trống?</a></p>
<h2>Nguồn tham khảo</h2>
<p><a href="https://support.google.com/analytics/answer/9216061?hl=en">Google Analytics. Enhanced measurement events</a>.</p>
  `,
};
