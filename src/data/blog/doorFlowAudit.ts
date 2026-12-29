import type { Article } from '../../types';

export const doorFlowAuditArticle: Article = {
  id: 202,
  wpId: 0,
  slug: "kiem-dinh-ai-dem-luot-vao-ra-cua-hang",
  title: "Kiểm tra AI đếm khách khi hai nhóm đi ngược chiều",
  excerpt: "Số người còn trong cửa hàng có thể đúng dù máy đếm thiếu nhiều lượt vào. Hãy kiểm tra từng chiều trước khi tính tỷ lệ mua hàng.",
  category: "AI Marketing & Tự động hóa",
  categorySlug: "ai-marketing",
  topic: "Ứng dụng AI thực chiến",
  tags: [
    "People counting",
    "AI Marketing"
  ],
  featuredImage: "https://marketing2student.com/images/blog/kiem-dinh-ai-dem-luot-vao-ra-cua-hang.webp",
  coverAlt: "Nhìn từ trên cao xuống hai luồng người qua cửa",
  publishedAt: "2026-12-29",
  modifiedAt: "2026-12-29",
  readTime: "3 phút đọc",
  author: "Marketing2Student",
  authorRole: "Nội dung thực hành Digital Marketing",
  articleFormat: "Hướng dẫn thực hành",
  publicationStatus: "published",
  sourceUrl: "https://www.mdpi.com/1424-8220/26/19/6270",
  sourceVerifiedAt: "2026-12-29",
  hasPracticalExercise: true,
  hasAcademicCitation: true,
  content: `
<p>Cuối ca, cửa hàng đã tắt đèn và bộ đếm cũng về 0. Người quản lý yên tâm lấy lượt vào làm mẫu số tính tỷ lệ mua hàng. Nhưng nếu máy bỏ qua hai người đi vào rồi bỏ qua đúng hai người đi ra, con số cuối ngày vẫn hoàn toàn khớp.</p>
<h2>Kẻ một vạch trước khi mở bảng số liệu</h2>
<p>Chọn một ranh giới cố định tại cửa. Thống nhất chỉ đếm khi một người đi qua hẳn vạch. Người đứng xem bảng giá rồi quay lưng ở phía ngoài sẽ không được tính. Mỗi lượt quay lại sau khi đã ra ngoài được ghi thêm một lần, nên báo cáo cần ghi rõ đơn vị là lượt.</p>
<p>Ślesicka và cộng sự nghiên cứu cách dùng radar và mạng nơ-ron để nhận diện sự kiện đi qua theo hai chiều. Thiết bị tại cửa hàng có thể dùng công nghệ khác. Điều có thể học từ cách đánh giá là đối chiếu từng sự kiện với một bản ghi độc lập.</p>
<h2>Tách riêng những phút đông nhất</h2>
<p>Hãy bố trí hai người cầm bộ đếm tay, mỗi người theo dõi một chiều. Đồng bộ đồng hồ và ghi riêng ba tình huống gồm đi lẻ, đi sát nhau và hai nhóm đi ngược chiều. Không cần lưu danh tính khách.</p>
<p>Ví dụ giả định trong mười phút giao ca, nhân viên đếm 60 lượt vào và 45 lượt ra. Máy ghi 54 và 39. Cả hai báo tăng 15 người trong cửa hàng. Riêng chiều vào đã hụt 6/60 = 10%, còn chiều ra hụt khoảng 13,3%.</p>
<h2>Sai số đi vào báo cáo bán hàng ra sao?</h2>
<p>Với 18 hóa đơn, dùng số máy sẽ cho 18/54 = 33,3% thay vì 18/60 = 30%. Chỉ cần đổi cách đếm, cửa hàng trông như đã bán tốt hơn. Trước khi xếp hạng hai ca, hãy kiểm tra xem ca có tỷ lệ cao có thường gặp cảnh khách đi thành nhóm hay không.</p>
<h2>Bài tập thực hành</h2>
<p>Nhân viên đếm 100 lượt vào và 80 lượt ra. Máy ghi 92 và 72. Hãy báo cáo hai lỗi mà số chênh lệch ròng che mất.</p>
<p><strong>Gợi ý giải.</strong> Hai cách cùng cho mức tăng 20 người. Máy đếm thiếu 8% lượt vào và 10% lượt ra vì hai chiều có mẫu số khác nhau.</p>
<h2>Đọc tiếp</h2>
<p><a href="/ty-le-mua-tai-cua-hang-luot-vao-hoa-don">Cửa hàng đông hơn mà doanh thu giảm, nên kiểm tra gì trước?</a></p>
<h2>Nguồn tham khảo</h2>
<p><a href="https://www.mdpi.com/1424-8220/26/19/6270">Ślesicka et al. (2026). Event-Based Bidirectional People Counting Using a Spatiotemporal Neural Network and a Single 77 GHz MIMO FMCW Radar</a> · Toàn văn miễn phí · <a href="https://doi.org/10.3390/s26196270">DOI 10.3390/s26196270</a> · <a href="https://www.scimagojr.com/journalsearch.php?q=130124&amp;tip=sid">SJR 2025, Q1, Instrumentation</a> (mốc đối chiếu tạp chí).</p>
  `,
};
