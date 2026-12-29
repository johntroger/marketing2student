import type { Article } from '../../types';

export const videoPriceScanArticle: Article = {
  id: 211,
  wpId: 0,
  slug: "ai-doc-gia-tren-video-quang-cao",
  title: "AI đọc đúng giá nhưng gắn nhầm sản phẩm, kiểm tra thế nào?",
  excerpt: "Đối chiếu chữ, vị trí và thời điểm xuất hiện của nhãn giá trước khi phát hành video bán hàng.",
  category: "AI Marketing & Tự động hóa",
  categorySlug: "ai-marketing",
  topic: "Ứng dụng AI thực chiến",
  tags: [
    "Video OCR",
    "AI Marketing"
  ],
  featuredImage: "https://marketing2student.com/images/blog/ai-doc-gia-tren-video-quang-cao.webp",
  coverAlt: "Thẻ giá đỏ trong khung nhận diện trên túi xanh",
  publishedAt: "2026-12-29",
  modifiedAt: "2026-12-29",
  readTime: "3 phút đọc",
  author: "Marketing2Student",
  authorRole: "Nội dung thực hành Digital Marketing",
  articleFormat: "Hướng dẫn thực hành",
  publicationStatus: "published",
  sourceUrl: "https://docs.cloud.google.com/vision/docs/ocr",
  sourceVerifiedAt: "2026-12-29",
  hasPracticalExercise: true,
  hasAcademicCitation: false,
  content: `
<p>Trong một video giả định, chiếc túi xanh giá 590 nghìn xuất hiện trước, chiếc túi trắng giá 790 nghìn xuất hiện sau. Người dựng đổi hình sớm hơn đổi chữ nửa giây. Bản trích xuất tự động vẫn liệt kê đúng cả hai giá. Khách dừng hình ở giữa lại có lý do để tin rằng chiếc túi trắng chỉ có giá 590 nghìn.</p>
<h2>Giữ lại tọa độ của từng cụm chữ</h2>
<p>OCR là kỹ thuật nhận dạng ký tự từ hình ảnh. Tài liệu Cloud Vision mô tả kết quả nhận dạng có cả từ và khung bao quanh từ. Khi kiểm tra video, hãy lưu thêm thời điểm lấy khung hình. Một danh sách chữ thuần túy sẽ đánh mất quan hệ giữa nhãn giá và vật thể bên cạnh.</p>
<p>Tạo bảng đối chiếu gồm mã sản phẩm, giá đã duyệt, đơn vị tính và khoảng thời gian sản phẩm có mặt. Nếu cùng màn hình có hai mẫu túi, đánh dấu riêng vùng của mỗi mẫu. Một con số nằm ở dải thông báo chung cần người xem lại.</p>
<h2>Lấy mẫu ở nơi dễ xảy ra lỗi</h2>
<p>Với video 30 khung hình mỗi giây, nửa giây lệch tương ứng 15 khung. Lấy một ảnh mỗi giây có thể bỏ qua cả đoạn sai. Hãy chạy lại từng khung quanh lúc đổi sản phẩm, lúc giá cũ bị gạch và lúc điều kiện ưu đãi xuất hiện.</p>
<p>Giữ nguyên chuỗi gốc như “590K” bên cạnh giá đã quy đổi. Nếu công cụ bỏ sót chữ K, người kiểm tra có thể lần lại bản gốc thay vì tự động thêm đơn vị cho mọi con số.</p>
<h2>Đếm theo lần chào bán</h2>
<p>Trong 20 đoạn giới thiệu giả định, AI đọc đúng chữ ở 19 đoạn nhưng có hai trong số đó gắn nhầm mẫu. Chỉ 17 đoạn đạt cả hai tiêu chí. Gửi ba đoạn còn lại cho người dựng kèm mốc thời gian và ảnh khoanh vùng. Sau khi sửa, kiểm tra lại bản xuất cuối ở kích thước điện thoại.</p>
<h2>Bài tập thực hành</h2>
<p>Có 25 đoạn, hai đoạn sai số và ba đoạn khác sai vị trí. Tỷ lệ đạt cả hai yêu cầu là bao nhiêu?</p>
<p><strong>Gợi ý giải.</strong> Hai nhóm lỗi không trùng nhau nên có 20 đoạn đạt trên 25 đoạn, bằng 80%.</p>
<h2>Đọc tiếp</h2>
<p><a href="/ai-tach-canh-video-quang-cao">AI tách một video thành 18 cảnh, có nên tin con số đó?</a></p>
<h2>Nguồn tham khảo</h2>
<p><a href="https://docs.cloud.google.com/vision/docs/ocr">Detect and extract text from images  |  Cloud Vision API  |  Google Cloud Documentation</a>.</p>
  `,
};
