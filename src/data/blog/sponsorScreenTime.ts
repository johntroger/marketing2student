import type { Article } from '../../types';

export const sponsorScreenTimeArticle: Article = {
  id: 213,
  wpId: 0,
  slug: "ai-do-thoi-luong-logo-nha-tai-tro",
  title: "Ba logo cùng xuất hiện trong 5 giây, báo cáo tài trợ ghi bao nhiêu?",
  excerpt: "Từ kết quả nhận diện logo, dựng lại khoảng thời gian thương hiệu hiện diện và xử lý các vị trí chồng nhau.",
  category: "AI Marketing & Tự động hóa",
  categorySlug: "ai-marketing",
  topic: "Ứng dụng AI thực chiến",
  tags: [
    "Sponsor visibility",
    "AI Marketing"
  ],
  featuredImage: "https://marketing2student.com/images/blog/ai-do-thoi-luong-logo-nha-tai-tro.webp",
  coverAlt: "Biển tài trợ có biểu tượng ngôi sao cạnh sân bóng",
  publishedAt: "2026-12-29",
  modifiedAt: "2026-12-29",
  readTime: "3 phút đọc",
  author: "Marketing2Student",
  authorRole: "Nội dung thực hành Digital Marketing",
  articleFormat: "Hướng dẫn thực hành",
  publicationStatus: "published",
  sourceUrl: "https://www.frontiersin.org/journals/sports-and-active-living/articles/10.3389/fspor.2026.1930559/full",
  sourceVerifiedAt: "2026-12-29",
  hasPracticalExercise: true,
  hasAcademicCitation: true,
  content: `
<p>Một pha bóng kéo dài năm giây. Trên màn hình, cùng một thương hiệu hiện trên áo đấu, bảng sát đường biên và phông khán đài. Đội bán tài trợ ghi 15 giây, đội dựng phim ghi năm giây. Muốn đối soát hợp đồng, trước hết hãy xem mỗi bên đang cộng theo vị trí hay theo đồng hồ phát sóng.</p>
<h2>Tách nhận diện khỏi hành vi người xem</h2>
<p>Abdolmaleki và cộng sự thử nghiệm phương pháp SIFT để tìm logo trong hình ảnh thể thao. SIFT đối chiếu đặc trưng hình ảnh. Với hệ thống AI nhận diện logo, nhóm marketing cũng có thể bắt đầu từ dữ liệu tương tự gồm khung hình, thương hiệu và vị trí.</p>
<p>Một lần nhận diện chỉ cho biết có hình ảnh phù hợp trên màn hình. Muốn biết khán giả có để ý hoặc nhớ đúng nhà tài trợ, cần thu thập dữ liệu từ khán giả.</p>
<h2>Vẽ ba hàng trên cùng một trục thời gian</h2>
<p>Giả sử bảng biên xuất hiện từ giây 0 đến 6, áo đấu từ giây 4 đến 9 và phông nền từ giây 12 đến 15. Tổng theo vị trí là 6 + 5 + 3 = 14 giây. Để tính thời gian có ít nhất một logo, gộp hai khoảng đầu thành 0 đến 9. Cộng thêm ba giây cuối, ta được 12 giây.</p>
<p>Hai giây chênh lệch là lúc áo và bảng biên cùng hiện. Với tình huống đầu bài, báo cáo có thể ghi năm giây hiện diện và 15 giây cộng theo vị trí, kèm định nghĩa bên cạnh mỗi cột.</p>
<h2>Xem lại đoạn phát chậm</h2>
<p>Nếu mục tiêu là đo thời lượng phát sóng, lần chiếu lại vẫn chiếm thời gian trên màn hình. Nếu mục tiêu là đếm pha bóng có logo, hãy gắn cùng mã sự kiện cho bản trực tiếp và bản chiếu lại. Lấy thêm mẫu các góc quay xa để tìm trường hợp máy bỏ qua logo nhỏ.</p>
<h2>Bài tập thực hành</h2>
<p>Bảng A xuất hiện từ giây 2 đến 10, bảng B cùng thương hiệu từ giây 7 đến 13. Thương hiệu hiện diện bao lâu?</p>
<p><strong>Gợi ý giải.</strong> Hai khoảng liền nhau sau khi gộp, từ 2 đến 13, tổng cộng 11 giây.</p>
<h2>Đọc tiếp</h2>
<p><a href="/do-nhan-biet-thuong-hieu-khong-goi-y">Đo nhận biết thương hiệu, vì sao phải hỏi trước khi đưa danh sách?</a></p>
<h2>Nguồn tham khảo</h2>
<p><a href="https://www.frontiersin.org/journals/sports-and-active-living/articles/10.3389/fspor.2026.1930559/full">Abdolmaleki et al. (2026) · Quantifying structural brand exposure in community-level sport sponsorship: a SIFT-based proof of concept</a> · Toàn văn miễn phí · <a href="https://doi.org/10.3389/fspor.2026.1930559">DOI 10.3389/fspor.2026.1930559</a> · <a href="https://www.scimagojr.com/journalsearch.php?q=21101063028&amp;tip=sid">SJR 2025, Q1, Anthropology</a> (mốc đối chiếu tạp chí).</p>
  `,
};
