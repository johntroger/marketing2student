import type { Article } from '../../types';

export const attributeEvidenceArticle: Article = {
  id: 232,
  wpId: 0,
  slug: "ai-trich-xuat-thuoc-tinh-san-pham",
  title: "AI điền thuộc tính sản phẩm, khi nào nên để trống?",
  excerpt: "Tách thông tin đọc được từ nhãn hàng khỏi phần mô hình suy đoán khi tạo bộ lọc chất liệu.",
  category: "AI Marketing & Tự động hóa",
  categorySlug: "ai-marketing",
  topic: "Ứng dụng AI thực chiến",
  tags: [
    "Attribute extraction",
    "AI Marketing"
  ],
  featuredImage: "https://marketing2student.com/images/blog/ai-trich-xuat-thuoc-tinh-san-pham.webp",
  coverAlt: "Áo khoác denim với nhãn vải và thẻ giấy trên nền vàng",
  publishedAt: "2026-12-29",
  modifiedAt: "2026-12-29",
  readTime: "3 phút đọc",
  author: "Marketing2Student",
  authorRole: "Nội dung thực hành Digital Marketing",
  articleFormat: "Hướng dẫn thực hành",
  publicationStatus: "published",
  sourceUrl: "https://arxiv.org/abs/2403.02130",
  sourceVerifiedAt: "2026-12-29",
  hasPracticalExercise: true,
  hasAcademicCitation: true,
  content: `
<p>Một nhà cung cấp ghi “áo khoác denim mềm, lớp lót 100% cotton”. Công cụ AI điền ngay 100% cotton vào cột chất liệu vải ngoài. Cụm từ được chép đúng từng ký tự, nhưng chiếc áo vừa lọt vào một bộ lọc mà cửa hàng chưa có bằng chứng để đưa nó vào.</p>
<h2>Tách việc đọc khỏi việc chuẩn hóa</h2>
<p>Brinkmann và cộng sự phân biệt trích xuất giá trị thuộc tính với chuẩn hóa cách biểu diễn trong nghiên cứu về mô hình ngôn ngữ lớn. Với cửa hàng thời trang, bước đầu tiên là giữ nguyên cụm từ gốc và xác định nó nói về bộ phận nào.</p>
<p>Tạo các cột riêng cho vải ngoài và lớp lót. Yêu cầu công cụ trả về cả đoạn văn bản làm căn cứ. Ở ví dụ trên, cột lớp lót nhận giá trị cotton 100%, còn thành phần vải ngoài chờ nhà cung cấp xác nhận. Từ denim chỉ giúp mô tả loại vải trong câu này.</p>
<h2>Hai con số cần nhìn cạnh nhau</h2>
<p>Giả sử nhân viên kiểm tra 100 mô tả. Có 70 mô tả ghi rõ thành phần vải ngoài. AI điền 80 dòng, trong đó 63 dòng khớp hoàn toàn với thông tin đã xác nhận. Trong số dòng đã điền, tỷ lệ có căn cứ và đúng là 63/80, tức 78,75%.</p>
<p>Trong 70 dòng thực sự có dữ liệu, máy lấy đúng 63 dòng, tương đương 90%. Nếu chỉ thưởng cho số ô được lấp đầy, nhóm có thể vô tình khuyến khích công cụ suy đoán ở 30 dòng thiếu nguồn.</p>
<h2>Thử ngay trên bộ lọc của khách</h2>
<p>Chọn bộ lọc cotton rồi mở ngẫu nhiên các sản phẩm trả về. Đánh dấu riêng trường hợp nhầm bộ phận, nhầm tỷ lệ và thiếu bằng chứng. Cách sửa sẽ khác nhau giữa việc tách thêm một cột dữ liệu và việc yêu cầu nhà cung cấp gửi ảnh nhãn.</p>
<h2>Bài tập thực hành</h2>
<p>Có 50 dòng ghi rõ chất liệu. AI điền đúng 45 trong tổng cộng 60 ô đã điền. Tính tỷ lệ đúng trong số ô đã điền và tỷ lệ tìm được thông tin có sẵn.</p>
<p><strong>Gợi ý giải.</strong> Hai kết quả lần lượt là 45/60 = 75% và 45/50 = 90%.</p>
<h2>Đọc tiếp</h2>
<p><a href="/ai-doi-chieu-cung-san-pham-giua-hai-shop">AI so giá giữa hai shop, làm sao biết đó là cùng một sản phẩm?</a></p>
<h2>Nguồn tham khảo</h2>
<p><a href="https://arxiv.org/abs/2403.02130">Brinkmann, Baumann &amp; Bizer · Using LLMs for the Extraction and Normalization of Product Attribute Values</a>.</p>
  `,
};
