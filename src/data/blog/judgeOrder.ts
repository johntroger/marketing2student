import type { Article } from '../../types';

export const judgeOrderArticle: Article = {
  id: 183,
  wpId: 0,
  slug: "doi-thu-tu-khi-ai-cham-hai-mau-quang-cao",
  title: "Đổi thứ tự hai mẫu quảng cáo, AI còn chọn cùng một mẫu không?",
  excerpt: "Thử hoán đổi vị trí để phát hiện khi công cụ chấm theo thứ tự trình bày và biết lúc nào nên chuyển cho người đọc.",
  category: "AI Marketing & Tự động hóa",
  categorySlug: "ai-marketing",
  topic: "Ứng dụng AI thực chiến",
  tags: [
    "Position Bias",
    "AI Marketing"
  ],
  featuredImage: "https://marketing2student.com/images/blog/doi-thu-tu-khi-ai-cham-hai-mau-quang-cao.webp",
  coverAlt: "Hai thẻ cam và tím đổi vị trí trên đường băng mô hình.",
  publishedAt: "2026-12-29",
  modifiedAt: "2026-12-29",
  readTime: "3 phút đọc",
  author: "Marketing2Student",
  authorRole: "Nội dung thực hành Digital Marketing",
  articleFormat: "Hướng dẫn thực hành",
  publicationStatus: "published",
  sourceUrl: "https://aclanthology.org/2026.groundlm-1.61/",
  sourceVerifiedAt: "2026-12-28",
  hasPracticalExercise: true,
  hasAcademicCitation: true,
  content: `
<p>Hai mẫu quảng cáo cùng giới thiệu lớp Excel. Mẫu X mở bằng câu “Làm báo cáo tuần trong một buổi”. Mẫu Y mở bằng “Bạn vẫn ghép từng dòng dữ liệu bằng tay?” Khi đặt X trước, AI chọn X. Đặt Y trước, AI lại chọn Y. Nên đưa mẫu nào đi chạy thử?</p>
<h2>Gắn mã cho nội dung trước khi gắn vị trí</h2>
<p>Trong nghiên cứu tại GroundLM 2026, Liu, Lin và Hao kiểm tra việc hoán đổi hai câu trả lời khi dùng mô hình ngôn ngữ làm giám khảo. Họ ghi nhận lựa chọn có thể nhạy với cách trình bày. Sự nhất quán khi đảo thứ tự chưa chứng minh người thật cũng thích cùng một phương án.</p>
<p>Để áp dụng cho quảng cáo, lưu mã X và Y ở bảng riêng. Khi gửi cho AI, chỉ hiện nhãn thứ nhất và thứ hai. Đừng tiết lộ mẫu nào do trưởng nhóm viết hoặc mẫu nào đang chạy tốt.</p>
<h2>Giữ nguyên tiêu chí trong hai lần đọc</h2>
<p>Đặt cùng một đề bài trong hai phiên độc lập. “Đối tượng là nhân viên mới đi làm. Chọn mẫu nói rõ nhất việc người học sẽ làm được. Trích cụm từ làm căn cứ. Nếu hai mẫu đều thiếu thông tin, cho phép trả lời chưa đủ căn cứ.”</p>
<p>Phiên đầu đưa X rồi Y. Phiên sau đưa Y rồi X. Nếu AI chọn thứ nhất rồi thứ hai, cả hai lần nó chọn X. Nếu cả hai lần đều chọn thứ nhất, kết quả đổi theo vị trí. Đây là lý do phải lưu mã gốc.</p>
<h2>Tách phần ổn định khỏi phần bất đồng</h2>
<p>Giả sử nhóm thử 12 cặp. Có 7 cặp giữ nguyên mẫu thắng, 3 cặp đảo kết quả và 2 cặp có ít nhất một lần không kết luận. Tỷ lệ có lựa chọn ổn định trên toàn bộ cặp là 7/12, khoảng 58,3%.</p>
<p>Chuyển 5 cặp còn lại cho người đọc độc lập. Với 7 cặp ổn định, kiểm tra lời hứa sản phẩm trước khi thử trên khách thật. Muốn biết mẫu nào tạo thêm đăng ký, vẫn cần đo hành vi trong chiến dịch.</p>
<h2>Bài tập thực hành</h2>
<p>Ở lượt X–Y, máy chọn thứ hai. Ở lượt Y–X, máy chọn thứ nhất. Ghi kết quả gì?</p>
<p><strong>Gợi ý giải.</strong> Cả hai đều chọn Y. Ghi Y ổn định về vị trí trong lần thử này.</p>
<h2>Đọc tiếp</h2>
<p><a href="/youtube-audience-retention-doan-tut-nguoi-xem">YouTube tụt người xem ở giây 30, có nên cắt đoạn đó?</a></p>
<h2>Nguồn tham khảo</h2>
<p><a href="https://aclanthology.org/2026.groundlm-1.61/">Liu, Lin &amp; Hao (2026). From Position Bias to Position-Stable Agreement: Testing What LLM Judges Evaluate. GroundLM 2026, 839–856 (kỷ yếu hội thảo, toàn văn mở)</a>.</p>
  `,
};
