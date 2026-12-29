import type { Article } from '../../types';

export const productTreeArticle: Article = {
  id: 231,
  wpId: 0,
  slug: "ai-phan-loai-san-pham-dung-nganh-sai-nhom",
  title: "AI xếp đúng ngành hàng nhưng sai nhóm sản phẩm, tính điểm thế nào?",
  excerpt: "Tách độ chính xác ở từng tầng danh mục để tìm những mặt hàng biến mất khi khách lọc sâu.",
  category: "AI Marketing & Tự động hóa",
  categorySlug: "ai-marketing",
  topic: "Ứng dụng AI thực chiến",
  tags: [
    "Product taxonomy",
    "AI Marketing"
  ],
  featuredImage: "https://marketing2student.com/images/blog/ai-phan-loai-san-pham-dung-nganh-sai-nhom.webp",
  coverAlt: "Giày chạy bộ trên băng chuyền phân nhánh về các kệ đồ thể thao",
  publishedAt: "2026-12-29",
  modifiedAt: "2026-12-29",
  readTime: "3 phút đọc",
  author: "Marketing2Student",
  authorRole: "Nội dung thực hành Digital Marketing",
  articleFormat: "Hướng dẫn thực hành",
  publicationStatus: "published",
  sourceUrl: "https://aclanthology.org/C16-1051/",
  sourceVerifiedAt: "2026-12-29",
  hasPracticalExercise: true,
  hasAcademicCitation: true,
  content: `
<p>Một đôi giày chạy địa hình được xếp vào giày chạy đường nhựa. Khi khách mở mục thể thao, đôi giày vẫn xuất hiện. Đến lúc chọn địa hình, nó biến mất. Báo cáo của đội dữ liệu vẫn ghi nhận một lần phân loại đúng vì họ chỉ kiểm tra đến tầng giày chạy bộ.</p>
<h2>Vẽ lại đường đi của một sản phẩm</h2>
<p>Cevahir và Murakami nghiên cứu phân loại sản phẩm trên quy mô lớn với cả bài toán nhiều lớp và phân cấp. Khi áp dụng vào một cửa hàng nhỏ, hãy xuất đủ đường dẫn danh mục thay vì chỉ lấy tên nhóm cuối. Cùng một nhãn “phụ kiện” có thể nằm dưới cả xe đạp và điện thoại.</p>
<p>Chọn một tập sản phẩm đã được nhân viên ngành hàng kiểm tra. Ghi mã hàng, đường dẫn chuẩn và đường dẫn AI đề xuất. Nếu một đôi giày được phép nằm ở hai nhánh, hãy thống nhất danh sách đường dẫn hợp lệ trước khi chấm.</p>
<h2>Tìm tầng bắt đầu sai</h2>
<p>Giả sử có 100 sản phẩm. Máy xếp đúng ngành cho 96 món, đúng cả ngành lẫn nhóm cho 84 món và đúng trọn đường dẫn cho 72 món. Độ chính xác đến tầng cuối là 72%. Nếu chỉ xét 84 món đã qua hai tầng đầu, tỷ lệ đi tiếp đúng là 72/84, khoảng 85,7%.</p>
<p>Có 12 món bắt đầu sai ở tầng cuối. Đọc tên và thuộc tính của riêng nhóm này. Nếu nhiều đôi giày thiếu thông tin về bề mặt chạy, hãy bổ sung trường đó trong biểu mẫu nhập hàng.</p>
<h2>Ưu tiên lỗi ảnh hưởng tới người mua</h2>
<p>Thử tìm lại từng món từ trang danh mục trên điện thoại. Ghi xem khách còn tới được sản phẩm qua bộ lọc phổ biến hay không. Cuối cùng, chấm lại trên một tập hàng mới để biết quy tắc vừa sửa có dùng được cho các mẫu chưa gặp.</p>
<h2>Bài tập thực hành</h2>
<p>Trong 80 mặt hàng, 70 món đúng đến tầng hai và 56 món đúng cả ba tầng. Bao nhiêu món bắt đầu sai ở tầng cuối?</p>
<p><strong>Gợi ý giải.</strong> Có 70 trừ 56 bằng 14 món. Mười món còn lại đã sai từ trước.</p>
<h2>Đọc tiếp</h2>
<p><a href="/ai-trich-xuat-thuoc-tinh-san-pham">AI điền thuộc tính sản phẩm, khi nào nên để trống?</a></p>
<h2>Nguồn tham khảo</h2>
<p><a href="https://aclanthology.org/C16-1051/">Cevahir &amp; Murakami (2016) · Large-scale Multi-class and Hierarchical Product Categorization for an E-commerce Giant</a>.</p>
  `,
};
