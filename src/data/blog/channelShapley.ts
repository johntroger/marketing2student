import type { Article } from '../../types';

export const channelShapleyArticle: Article = {
  id: 254,
  wpId: 0,
  slug: "shapley-phan-bo-dong-gop-kenh-marketing",
  title: "Email hay tìm kiếm tạo doanh thu? Thử chia phần đóng góp bằng Shapley",
  excerpt: "Tính tay hai thứ tự thêm kênh để hiểu cách chia phần doanh thu mà mô hình dự báo, kể cả khi hai kênh hỗ trợ nhau.",
  category: "AI Marketing & Tự động hóa",
  categorySlug: "ai-marketing",
  topic: "Ứng dụng AI thực chiến",
  tags: [
    "Shapley attribution",
    "AI Marketing"
  ],
  featuredImage: "https://marketing2student.com/images/blog/shapley-phan-bo-dong-gop-kenh-marketing.webp",
  coverAlt: "Chiếc bánh chia hai phần có biểu tượng thư và kính lúp",
  publishedAt: "2026-12-30",
  modifiedAt: "2026-12-30",
  readTime: "3 phút đọc",
  author: "Marketing2Student",
  authorRole: "Nội dung thực hành Digital Marketing",
  articleFormat: "Hướng dẫn thực hành",
  publicationStatus: "published",
  sourceUrl: "https://link.springer.com/article/10.1007/s10479-022-04944-5",
  sourceVerifiedAt: "2026-12-30",
  hasPracticalExercise: true,
  hasAcademicCitation: true,
  content: `
<p>Khách đọc email giới thiệu khóa học, hôm sau tìm tên lớp rồi đăng ký. Ghi hết doanh thu cho lượt nhấp cuối khiến đội email thắc mắc. Chia đều cho hai kênh lại bỏ qua khả năng một kênh vẫn hoạt động tốt khi đứng riêng. Có cách nào tính đến cả hai tình huống?</p>
<h2>Chuẩn bị bốn dự báo cùng đơn vị</h2>
<p>Molina, Tejada và Weiss nghiên cứu các mô hình phân bổ đóng góp marketing dựa trên lý thuyết trò chơi. Bài tập dưới đây dùng giá trị Shapley cơ bản để giải thích dự báo của một mô hình AI với hai kênh. Nguyên tắc là tính xem mỗi kênh thêm bao nhiêu giá trị khi xuất hiện ở từng thứ tự khác nhau.</p>
<p>Giả sử cùng một nhóm khách và cùng thời gian, mô hình dự báo doanh thu 20 triệu đồng nếu không có hai kênh, 50 triệu nếu chỉ có email, 60 triệu nếu chỉ có tìm kiếm và 110 triệu nếu có cả hai. Phần cần chia là 110 trừ 20, tức 90 triệu.</p>
<h2>Đổi thứ tự để tính phần tăng thêm</h2>
<p>Nếu thêm email trước, doanh thu tăng từ 20 lên 50, phần của email là 30. Tìm kiếm vào sau đưa tổng từ 50 lên 110 nên đóng góp 60. Nếu thêm tìm kiếm trước, kênh này đóng góp 40. Email vào sau đóng góp 50.</p>
<p>Lấy trung bình hai thứ tự, email nhận (30 + 50) / 2 = 40 triệu. Tìm kiếm nhận (60 + 40) / 2 = 50 triệu. Cộng lại đúng 90 triệu. Doanh thu nền 20 triệu vẫn nằm riêng.</p>
<h2>Kiểm tra tình huống mô hình ít gặp</h2>
<p>Nếu doanh nghiệp luôn chạy hai kênh cùng lúc, dữ liệu ít cho biết chuyện gì xảy ra khi chỉ còn một kênh. Hãy kiểm tra những dự báo riêng lẻ trước khi dùng kết quả để chia ngân sách. Phép tính cộng khớp vẫn có thể dựa trên một kịch bản thiếu bằng chứng.</p>
<h2>Bài tập thực hành</h2>
<p>Doanh thu nền là 10 triệu, chỉ email là 30, chỉ tìm kiếm là 40 và cả hai là 80. Email nhận bao nhiêu theo Shapley?</p>
<p><strong>Gợi ý giải.</strong> Email thêm 20 khi vào trước và 40 khi vào sau. Trung bình là 30 triệu đồng.</p>
<h2>Đọc tiếp</h2>
<p><a href="/ga4-ai-xac-suat-mua-hang-bay-ngay">GA4 dự báo xác suất mua trong bảy ngày, vì sao có người không có điểm?</a></p>
<h2>Nguồn tham khảo</h2>
<p><a href="https://link.springer.com/article/10.1007/s10479-022-04944-5">Molina, Tejada &amp; Weiss (2022) · Some game theoretic marketing attribution models</a> · Toàn văn miễn phí · <a href="https://doi.org/10.1007/s10479-022-04944-5">DOI 10.1007/s10479-022-04944-5</a> · <a href="https://www.scimagojr.com/journalsearch.php?q=23090&amp;tip=sid">SJR 2025, Q1, Management Science and Operations Research</a> (mốc đối chiếu tạp chí).</p>
  `,
};
