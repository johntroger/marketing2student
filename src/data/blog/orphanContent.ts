import type { Article } from '../../types';

export const orphanContentArticle: Article = {
  id: 196,
  wpId: 0,
  slug: "tim-bai-viet-mo-coi-thieu-lien-ket-noi-bo",
  title: "Bài có trong sitemap nhưng khách vào từ đâu? Cách tìm trang mồ côi",
  excerpt: "Đối chiếu danh sách URL với đường đi từ trang chủ để tìm bài thiếu liên kết nội bộ và sửa đúng chỗ.",
  category: "SEO & Content Marketing",
  categorySlug: "seo-content-marketing",
  topic: "SEO & Kiến trúc Nội dung",
  tags: [
    "Internal Linking",
    "Digital Marketing"
  ],
  featuredImage: "https://marketing2student.com/images/blog/tim-bai-viet-mo-coi-thieu-lien-ket-noi-bo.webp",
  coverAlt: "Cầu cam nối hiệu sách trên đảo với khu nhà ven biển.",
  publishedAt: "2026-12-29",
  modifiedAt: "2026-12-29",
  readTime: "3 phút đọc",
  author: "Marketing2Student",
  authorRole: "Nội dung thực hành Digital Marketing",
  articleFormat: "Hướng dẫn thực hành",
  publicationStatus: "published",
  sourceUrl: "https://developers.google.com/search/docs/crawling-indexing/links-crawlable",
  sourceVerifiedAt: "2026-12-29",
  hasPracticalExercise: true,
  hasAcademicCitation: false,
  content: `
<p>Một bài hướng dẫn tính ngân sách có URL hợp lệ và mở được khi gửi qua tin nhắn. Nhưng một thực tập sinh bắt đầu từ trang chủ, đi qua ba chuyên mục mà vẫn không tìm thấy bài. Việc đầu tiên là kiểm tra xem website đã tạo đường dẫn nào tới bài đó.</p>
<h2>Phân biệt danh sách URL với đường đi</h2>
<p>Google Search Central khuyến nghị mỗi trang quan trọng nên có liên kết từ ít nhất một trang khác trên website. Sitemap giúp liệt kê URL. Một liên kết đúng ngữ cảnh còn cho người đọc biết vì sao họ nên mở trang tiếp theo.</p>
<p>Gọi trang không có liên kết nội bộ trỏ tới là trang mồ côi trong phạm vi đang rà. Trang không đi tới được từ trang chủ có thể thuộc một cụm trang vẫn liên kết qua lại với nhau. Hai danh sách cần được kiểm tra riêng.</p>
<h2>Lập hai bảng cho cùng một phiên bản website</h2>
<p>Bảng thứ nhất chứa URL bài công khai lấy từ hệ thống xuất bản và sitemap. Bảng thứ hai ghi trang nguồn, URL đích và chữ hiển thị của các liên kết tìm được khi đi từ trang chủ. Tách URL theo ngôn ngữ và thống nhất cách xử lý dấu gạch cuối trước khi so.</p>
<p>Giả sử có 120 bài, quá trình đi theo liên kết chỉ thấy 110. Kiểm tra lại 10 bài còn thiếu, phát hiện 4 bài nằm sau nút tải thêm mà lần rà đầu chưa mở. Trong 6 bài còn lại, 2 bài liên kết qua lại, 4 bài không có liên kết đến từ bất kỳ trang công khai nào đã kiểm tra.</p>
<h2>Sửa đường vào theo câu hỏi của độc giả</h2>
<p>Từ bài lập kế hoạch, đặt liên kết “tính ngân sách theo ba kịch bản” cạnh đoạn người học vừa chọn mục tiêu. Với cụm hai bài bị tách rời, bổ sung đường vào từ chuyên mục rồi thử đi lại từ trang chủ.</p>
<p>Kiểm tra liên kết có địa chỉ thực trong thuộc tính href và mở đúng bài. Sau đó nhờ người khác tìm bài từ đầu trên điện thoại. Việc nhìn thấy URL trong sitemap chưa thay thế được lần thử này.</p>
<h2>Bài tập thực hành</h2>
<p>Trong ví dụ trên, có bao nhiêu bài thiếu đường từ trang chủ sau khi đã thử tải thêm?</p>
<p><strong>Gợi ý giải.</strong> Còn 6 bài. Bốn bài không có liên kết đến, hai bài còn lại có liên kết trong cụm nhưng thiếu đường từ bên ngoài cụm.</p>
<h2>Đọc tiếp</h2>
<p><a href="/vi-sao-google-hien-thi-tieu-de-khac-title">Vì sao tiêu đề trên Google khác tiêu đề SEO đã nhập?</a></p>
<h2>Nguồn tham khảo</h2>
<p><a href="https://developers.google.com/search/docs/crawling-indexing/links-crawlable">Google Search Central. SEO Link Best Practices</a>.</p>
  `,
};
