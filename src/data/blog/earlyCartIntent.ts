import type { Article } from '../../types';

export const earlyCartIntentArticle: Article = {
  id: 251,
  wpId: 0,
  slug: "ai-du-doan-mua-hang-sau-ba-luot-nhap",
  title: "Sau ba lượt nhấp, AI đã có thể đoán khách sẽ mua hàng?",
  excerpt: "Chọn thời điểm dự báo và so với một quy tắc đơn giản để biết tín hiệu mua xuất hiện đủ sớm hay chưa.",
  category: "AI Marketing & Tự động hóa",
  categorySlug: "ai-marketing",
  topic: "Ứng dụng AI thực chiến",
  tags: [
    "Purchase intent",
    "AI Marketing"
  ],
  featuredImage: "https://marketing2student.com/images/blog/ai-du-doan-mua-hang-sau-ba-luot-nhap.webp",
  coverAlt: "Ba mũi tên con trỏ hướng về xe hàng nhỏ trên nền xanh",
  publishedAt: "2026-12-30",
  modifiedAt: "2026-12-30",
  readTime: "3 phút đọc",
  author: "Marketing2Student",
  authorRole: "Nội dung thực hành Digital Marketing",
  articleFormat: "Hướng dẫn thực hành",
  publicationStatus: "published",
  sourceUrl: "https://www.nature.com/articles/s41598-020-73622-y",
  sourceVerifiedAt: "2026-12-30",
  hasPracticalExercise: true,
  hasAcademicCitation: true,
  content: `
<p>Một cửa hàng giày muốn mời khách xem hướng dẫn chọn cỡ ngay khi họ có vẻ sắp mua. Bản thử nghiệm của đội dữ liệu dự báo rất chính xác, nhưng tín hiệu mạnh nhất lại là khách đã mở trang thanh toán. Lúc ấy, lời mời quay lại xem bảng cỡ có thể làm gián đoạn đơn hàng.</p>
<h2>Dừng đồng hồ ở lượt nhấp thứ ba</h2>
<p>Requena và cộng sự nghiên cứu khả năng dự đoán ý định mua từ chuỗi hành vi trên một website thời trang khi mới có ít thông tin duyệt trang. Với cửa hàng giày, ta thử một mốc do nhóm tự chọn. Ngay sau lần nhấp thứ ba, hệ thống phải đưa ra dự báo cho phần còn lại của phiên.</p>
<p>Hãy thống nhất chỉ đếm thao tác chủ động như chọn danh mục, mở sản phẩm và đổi màu. Bỏ những sự kiện tự chạy khi ảnh tải xong. Nếu khách mua trước mốc này hoặc rời trang khi mới nhấp hai lần, ghi riêng số phiên đó để biết mô hình phục vụ được bao nhiêu người.</p>
<h2>So với một quy tắc dễ hiểu</h2>
<p>Giả sử có 1.000 phiên đủ điều kiện. Nhóm chỉ muốn hiện lời mời trong 100 phiên. Một quy tắc cũ chọn khách đã mở bảng cỡ và lấy 100 phiên đầu tiên thỏa điều kiện. Trong đó có 18 phiên đi đến mua hàng. AI xếp hạng cùng tập dữ liệu và tìm được 27 phiên mua trong 100 vị trí đầu.</p>
<p>Khi chấm trên dữ liệu lịch sử chưa hiện lời mời, AI tìm thêm chín phiên có người mua. Chín người ấy có thể đã tự mua dù không nhận hỗ trợ. Vì vậy chưa thể ghi nhận chín đơn tăng thêm.</p>
<h2>Đo giá trị của lời mời</h2>
<p>Chia ngẫu nhiên những khách được mô hình chọn thành nhóm có lời mời và nhóm giữ giao diện cũ. So tỷ lệ mua, số lượt mở hướng dẫn và cả tỷ lệ đổi cỡ sau giao hàng. Một lời mời có ích có thể giúp giảm đổi hàng dù số đơn ít thay đổi.</p>
<h2>Bài tập thực hành</h2>
<p>AI chọn 150 phiên, trong đó 36 phiên mua. Quy tắc cũ cũng chọn 150 phiên và có 30 phiên mua. Hai tỷ lệ chênh nhau bao nhiêu điểm phần trăm?</p>
<p><strong>Gợi ý giải.</strong> Hai tỷ lệ là 24% và 20%, chênh 4 điểm phần trăm. Đây là kết quả chọn phiên trên dữ liệu cũ.</p>
<h2>Đọc tiếp</h2>
<p><a href="/ai-giai-thich-du-doan-hoan-vi-bien">AI dựa vào tín hiệu nào để đoán khách mua? Thử xáo trộn một cột</a></p>
<h2>Nguồn tham khảo</h2>
<p><a href="https://www.nature.com/articles/s41598-020-73622-y">Requena et al. (2020) · Shopper intent prediction from clickstream e-commerce data with minimal browsing information</a> · Toàn văn miễn phí · <a href="https://doi.org/10.1038/s41598-020-73622-y">DOI 10.1038/s41598-020-73622-y</a> · <a href="https://www.scimagojr.com/journalsearch.php?q=21100200805&amp;tip=sid">SJR 2025, Q1, Multidisciplinary</a> (mốc đối chiếu tạp chí).</p>
  `,
};
