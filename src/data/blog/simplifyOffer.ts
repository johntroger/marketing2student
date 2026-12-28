import type { Article } from '../../types';

export const simplifyOfferArticle: Article = {
  id: 193,
  wpId: 0,
  slug: "ai-viet-lai-uu-dai-de-hieu-khong-mat-dieu-kien",
  title: "Nhờ AI viết ưu đãi dễ hiểu hơn mà không làm mất điều kiện",
  excerpt: "Lập bảng đối chiếu điều kiện và thử đơn hàng sát ngưỡng để kiểm tra bản rút gọn trước khi đăng.",
  category: "AI Marketing & Tự động hóa",
  categorySlug: "ai-marketing",
  topic: "Ứng dụng AI thực chiến",
  tags: [
    "Plain Language",
    "AI Marketing"
  ],
  featuredImage: "https://marketing2student.com/images/blog/ai-viet-lai-uu-dai-de-hieu-khong-mat-dieu-kien.webp",
  coverAlt: "Sợi len rối từ trang sổ được gỡ thành các đường màu thẳng.",
  publishedAt: "2026-12-29",
  modifiedAt: "2026-12-29",
  readTime: "3 phút đọc",
  author: "Marketing2Student",
  authorRole: "Nội dung thực hành Digital Marketing",
  articleFormat: "Hướng dẫn thực hành",
  publicationStatus: "published",
  sourceUrl: "https://www.nature.com/articles/s43856-025-00927-2",
  sourceVerifiedAt: "2026-12-29",
  hasPracticalExercise: true,
  hasAcademicCitation: true,
  content: `
<p>Câu “Miễn phí vận chuyển cho mọi đơn từ 300.000 đồng” rất dễ đọc. Vấn đề là chương trình thực tế chỉ hỗ trợ tối đa 30.000 đồng phí vận chuyển, áp dụng nội thành và tính ngưỡng sau khi trừ mã giảm giá. Bản rút gọn đã thay đổi cả quyền lợi.</p>
<h2>Khóa dữ kiện trước khi sửa câu</h2>
<p>Trong một nghiên cứu về đơn giản hóa văn bản chuyên môn, Rust và cộng sự đánh giá riêng độ dễ đọc và chất lượng thông tin. Người đánh giá phát hiện cả chi tiết bị bỏ sót và thông tin sai. Nghiên cứu thuộc bối cảnh y khoa, không đo hiệu quả quảng cáo.</p>
<p>Khi chuyển nguyên tắc này sang biên tập ưu đãi, hãy lưu hai cột. Cột trái chứa từng điều kiện đã duyệt. Cột phải trích nguyên cụm từ tương ứng trong bản mới. Một ô trống là tín hiệu phải kiểm tra, dù lời văn có trôi chảy đến đâu.</p>
<h2>Rút ngắn bằng cách chia câu</h2>
<p>Với ví dụ giả định trên, thử bản sau. “Đơn nội thành từ 300.000 đồng sau giảm giá được hỗ trợ phí giao hàng tối đa 30.000 đồng. Nếu phí giao cao hơn, bạn trả phần chênh lệch.”</p>
<p>Có thể yêu cầu AI “Giữ nguyên các con số, phạm vi và thứ tự tính. Chia thành hai câu ngắn. Sau khi viết, liệt kê điều kiện nào chưa đưa được vào.” Để một người khác so với bản gốc vì công cụ có thể bỏ sót cùng một chi tiết ở cả hai lượt.</p>
<h2>Dùng đơn hàng để thử câu chữ</h2>
<p>Đơn A ở nội thành có giá 310.000 đồng, dùng mã giảm 20.000 đồng nên chỉ còn 290.000 đồng và không đủ ngưỡng. Đơn B đúng 300.000 đồng sau giảm, phí giao 45.000 đồng, khách còn trả 15.000 đồng phí giao. Đơn C ngoài khu vực không được hỗ trợ dù giá trị cao hơn.</p>
<p>Nhờ người chưa xem thể lệ đọc bản mới và tính cả ba đơn. Nếu câu trả lời khác với hệ thống thanh toán, xác minh quy tắc đã duyệt trước khi sửa tiếp.</p>
<h2>Bài tập thực hành</h2>
<p>Một đơn nội thành 350.000 đồng sau giảm có phí giao 18.000 đồng. Khách có nhận 12.000 đồng còn thừa không?</p>
<p><strong>Gợi ý giải.</strong> Không. Chương trình chỉ bù khoản phí phát sinh tới mức trần, nên khách được hỗ trợ 18.000 đồng.</p>
<h2>Đọc tiếp</h2>
<p><a href="/ai-doc-brief-dai-bo-sot-yeu-cau-o-giua">AI đọc hết brief dài, vì sao vẫn bỏ sót điều kiện ở giữa?</a></p>
<h2>Nguồn tham khảo</h2>
<p><a href="https://www.nature.com/articles/s43856-025-00927-2">Rust et al. (2025). Evaluation of a large language model to simplify discharge summaries and provide cardiological lifestyle recommendations. Communications Medicine</a> · Toàn văn miễn phí · <a href="https://doi.org/10.1038/s43856-025-00927-2">DOI 10.1038/s43856-025-00927-2</a> · <a href="https://www.scimagojr.com/journalsearch.php?q=21101215100&amp;tip=sid">SJR 2025, Q1, Public Health, Environmental and Occupational Health</a> (mốc đối chiếu tạp chí).</p>
  `,
};
