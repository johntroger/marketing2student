import type { Article } from '../../types';

export const reservationReminderArticle: Article = {
  id: 203,
  wpId: 0,
  slug: "ai-du-bao-khach-dat-ban-khong-den",
  title: "AI dự báo khách đặt bàn không đến, nên nhắc ai trước?",
  excerpt: "Tách khách hủy sớm khỏi khách vắng mặt và thử xem cuộc gọi xác nhận có giúp nhà hàng xếp lại bàn kịp giờ hay không.",
  category: "AI Marketing & Tự động hóa",
  categorySlug: "ai-marketing",
  topic: "Ứng dụng AI thực chiến",
  tags: [
    "No-show prediction",
    "AI Marketing"
  ],
  featuredImage: "https://marketing2student.com/images/blog/ai-du-bao-khach-dat-ban-khong-den.webp",
  coverAlt: "Bàn đặt trước còn trống trong nhà hàng sáng đèn",
  publishedAt: "2026-12-29",
  modifiedAt: "2026-12-29",
  readTime: "3 phút đọc",
  author: "Marketing2Student",
  authorRole: "Nội dung thực hành Digital Marketing",
  articleFormat: "Hướng dẫn thực hành",
  publicationStatus: "published",
  sourceUrl: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9933067/",
  sourceVerifiedAt: "2026-12-29",
  hasPracticalExercise: true,
  hasAcademicCitation: true,
  content: `
<p>Nhà hàng có 70 lượt đặt cho tối thứ bảy. Trước khi mở cửa, lễ tân chỉ đủ thời gian gọi 15 cuộc. Một bảng xếp hạng rủi ro có thể giúp lập danh sách gọi. Muốn biết danh sách ấy có ích hay không, hãy theo dõi cả những bàn được giải phóng đủ sớm để đón khách khác.</p>
<h2>Chốt nhãn vắng mặt theo giờ phục vụ</h2>
<p>Một nhóm báo hủy từ trưa và một nhóm im lặng đến hết giờ giữ bàn gây ra hai bài toán vận hành khác nhau. Ghi riêng các trạng thái đã đến, đã hủy và vắng sau thời hạn giữ chỗ. Nghiên cứu về đặt bàn tại Hong Kong cũng xem xét cả khách hủy, khách vắng và khách đến trực tiếp.</p>
<p>Giả sử danh sách gọi được lập lúc 15 giờ. Chỉ dùng những thông tin có vào lúc đó như số khách, khoảng cách từ ngày đặt đến ngày ăn và khung giờ. Nếu đưa kết quả cuộc gọi lúc 16 giờ vào mô hình, điểm kiểm tra sẽ phản ánh thông tin mà lễ tân chưa thể có.</p>
<h2>Ai dễ vắng và ai sẽ thay đổi kế hoạch?</h2>
<p>Một khách có thể đã quyết định đi nơi khác nhưng sẵn lòng nhấn nút hủy khi nhận lời nhắc. Cuộc gọi vẫn hữu ích dù khách ấy không đến. Tổng quan của Oikonomidi và cộng sự khảo sát can thiệp theo dự báo trong khám ngoại trú. Hiệu quả ở nhà hàng cần được đo riêng.</p>
<h2>Thử trong cùng một nhóm rủi ro</h2>
<p>Trong vài cuối tuần, chia ngẫu nhiên các lượt có điểm cao thành hai nhóm. Cả hai nhận xác nhận như thường lệ, một nhóm được gọi thêm. So sánh tỷ lệ hủy sớm và số bàn thực sự xếp lại được trên mỗi 100 lượt đặt ban đầu.</p>
<p>Nếu khách báo hủy sớm hơn nhưng danh sách chờ luôn trống, số bàn bán được có thể vẫn giữ nguyên. Khi đó nên thử cải thiện quy trình mời khách chờ. Điểm rủi ro của một lượt đặt chưa đủ để giao cùng chiếc bàn cho hai nhóm khách.</p>
<h2>Bài tập thực hành</h2>
<p>Giả sử trong mỗi 50 lượt đặt, nhóm được gọi có 8 bàn xếp lại thành công và nhóm đối chứng có 5. Chênh lệch là bao nhiêu điểm phần trăm?</p>
<p><strong>Gợi ý giải.</strong> Hai tỷ lệ là 16% và 10%, chênh 6 điểm phần trăm. Cần thêm nhiều ca để đánh giá độ ổn định.</p>
<h2>Đọc tiếp</h2>
<p><a href="/google-business-profile-luot-goi-chi-duong">Google Business Profile báo 80 lượt gọi, quán đã nhận bao nhiêu cuộc?</a></p>
<h2>Nguồn tham khảo</h2>
<p><a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9933067/">Oikonomidi et al. (2023). Predictive model-based interventions to reduce outpatient no-shows: a rapid systematic review</a> · Toàn văn miễn phí · <a href="https://doi.org/10.1093/jamia/ocac242">DOI 10.1093/jamia/ocac242</a> · <a href="https://www.scimagojr.com/journalsearch.php?q=23600&amp;tip=sid">SJR 2025, Q1, Health Informatics</a> (mốc đối chiếu tạp chí).</p>
<p><a href="https://ira.lib.polyu.edu.hk/handle/10397/104876">Modeling no-shows, cancellations, overbooking, and walk-ins in restaurant revenue management</a> · Nghiên cứu tại nhà hàng.</p>
  `,
};
