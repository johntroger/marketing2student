import type { Article } from '../../types';

export const clvSpreadArticle: Article = {
  id: 169,
  wpId: 0,
  slug: "clv-trung-binh-va-rui-ro-khach-hang",
  title: "Cùng CLV trung bình, hai nhóm khách có đáng đầu tư như nhau?",
  excerpt: "Đặt giá trị kỳ vọng cạnh khả năng không thu hồi được chi phí và xem điều gì xảy ra khi khách giá trị cao vắng mặt.",
  category: "CRM & Trải nghiệm khách hàng",
  categorySlug: "crm-trai-nghiem-khach-hang",
  topic: "Tâm lý học & Thương hiệu",
  tags: [
    "Customer Lifetime Value",
    "Marketing Analytics"
  ],
  featuredImage: "https://marketing2student.com/images/blog/clv-trung-binh-va-rui-ro-khach-hang.webp",
  coverAlt: "Người làm vườn hái những đồng tiền vàng trên cây.",
  publishedAt: "2026-12-28",
  modifiedAt: "2026-12-28",
  readTime: "3 phút đọc",
  author: "Marketing2Student",
  authorRole: "Nội dung thực hành Digital Marketing",
  articleFormat: "Hướng dẫn thực hành",
  publicationStatus: "published",
  sourceUrl: "https://link.springer.com/article/10.1007/s11747-026-01193-x",
  sourceVerifiedAt: "2026-12-27",
  hasPracticalExercise: true,
  hasAcademicCitation: true,
  content: `
<p>Một trung tâm có hai nguồn tuyển học viên. Báo cáo ghi giá trị vòng đời khách hàng dự kiến của cả hai nguồn đều là 600.000 đồng mỗi người. Khi chỉ đủ tiền tuyển mười người, bạn có cần biết con số 600.000 đồng hình thành ra sao?</p>
<h2>Thống nhất giá trị đang so sánh</h2>
<p>Trong ví dụ này, CLV là tổng lãi góp kỳ vọng từ quan hệ với khách, đã quy về hiện tại và chưa trừ chi phí thu hút khách. Mỗi người tốn 400.000 đồng để thu hút. Nếu báo cáo nội bộ đã trừ khoản này, đừng trừ thêm lần nữa.</p>
<p>Sarkar và De Bruyn nghiên cứu cách dự báo phân phối CLV bằng mô hình hai mạng LSTM. Công trình cho thấy lý do cần xem các kết quả khả dĩ quanh giá trị kỳ vọng. Các khoản tiền dưới đây là bài tập rút gọn, không lấy từ dữ liệu của nghiên cứu.</p>
<h2>Hai con đường tới 600.000 đồng</h2>
<p>Giả sử mỗi khách nguồn A luôn đóng góp 600.000 đồng. Với nguồn B, một người có 80% khả năng đóng góp 100.000 đồng và 20% khả năng đóng góp 2,6 triệu đồng. Trung bình có trọng số là 80.000 cộng 520.000, vẫn bằng 600.000 đồng.</p>
<p>Trừ chi phí thu hút, kỳ vọng mỗi nguồn còn 200.000 đồng một khách. Riêng nguồn B, trong 80% trường hợp trung tâm thiếu 300.000 đồng để bù chi phí của chính người đó. Số ít khách học dài hạn bù phần thiếu này.</p>
<h2>Nếu đợt đầu không có khách học dài hạn</h2>
<p>Giả sử kết quả của mười người độc lập và xác suất giữ nguyên. Xác suất cả mười cùng ở mức thấp là 0,8 lũy thừa 10, xấp xỉ 10,7%. Khi ấy trung tâm thu được một triệu đồng lãi góp so với bốn triệu đồng chi phí thu hút.</p>
<p>Đây chỉ là xác suất của một kịch bản cụ thể. Một khách giá trị cao và chín khách mức thấp cũng chưa đủ bù chi phí. Nếu nhiều người cùng chịu ảnh hưởng của một kỳ thi, giả định độc lập càng cần xem lại.</p>
<h2>Bài tập thực hành</h2>
<p>Với mười khách nguồn B, cần ít nhất bao nhiêu người ở mức cao để hòa vốn?</p>
<p><strong>Gợi ý giải.</strong> Một người mức cao đưa tổng đóng góp lên 3,5 triệu đồng. Hai người đưa tổng lên 6 triệu đồng, vượt chi phí 4 triệu đồng. Cần ít nhất hai người.</p>
<h2>Đọc tiếp</h2>
<p><a href="/thoi-gian-hoan-von-cac-theo-nhom-khach">Bao lâu mới thu hồi được chi phí thu hút khách hàng?</a></p>
<h2>Nguồn tham khảo</h2>
<p><a href="https://link.springer.com/article/10.1007/s11747-026-01193-x">Sarkar &amp; De Bruyn (2026). A dual-LSTM model for CLV distributions: Diverging paths and bimodalities. Journal of the Academy of Marketing Science</a> · Toàn văn mở · <a href="https://doi.org/10.1007/s11747-026-01193-x">DOI 10.1007/s11747-026-01193-x</a> · <a href="https://www.scimagojr.com/journalsearch.php?q=24385&amp;tip=sid">SJR 2025, Q1, Business and International Management</a> (mốc đối chiếu tạp chí).</p>
  `,
};
