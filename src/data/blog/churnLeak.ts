import type { Article } from '../../types';

export const churnLeakArticle: Article = {
  id: 161,
  wpId: 0,
  slug: "du-bao-khach-roi-bo-ro-ri-du-lieu",
  title: "AI dự báo khách rời bỏ hay đã nhìn thấy đáp án?",
  excerpt: "Kiểm tra thời điểm dữ liệu thực sự có mặt trong CRM trước khi dùng danh sách khách có nguy cơ rời bỏ.",
  category: "AI Marketing & Tự động hóa",
  categorySlug: "ai-marketing",
  topic: "Ứng dụng AI thực chiến",
  tags: [
    "Data Leakage",
    "AI Marketing"
  ],
  featuredImage: "https://marketing2student.com/images/blog/du-bao-khach-roi-bo-ro-ri-du-lieu.webp",
  coverAlt: "Dòng nước rỉ từ chiếc xô đỏ trên nền xanh.",
  publishedAt: "2026-12-28",
  modifiedAt: "2026-12-28",
  readTime: "3 phút đọc",
  author: "Marketing2Student",
  authorRole: "Nội dung thực hành Digital Marketing",
  articleFormat: "Hướng dẫn thực hành",
  publicationStatus: "published",
  sourceUrl: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10499856/",
  sourceVerifiedAt: "2026-12-27",
  hasPracticalExercise: true,
  hasAcademicCitation: true,
  content: `
<p>Sáng thứ Hai, trưởng nhóm nhận danh sách 50 học viên mà AI dự đoán sắp ngừng gia hạn. Gọi đến người thứ ba, bạn nghe câu trả lời quen thuộc. “Tuần trước em đã xác nhận hủy rồi mà.” Mô hình có thể đoán rất đúng và vẫn khiến đội chăm sóc gọi sai người.</p>
<h2>Đặt đồng hồ cho từng lần chấm điểm</h2>
<p>Giả sử trung tâm muốn dự báo ai sẽ không gia hạn trong tháng 6. Lúc 8 giờ ngày 1/6, lập danh sách người có gói hết hạn trong tháng và chưa xác nhận hủy. Chỉ đánh dấu kết quả khi đã qua hạn gia hạn và khoảng chờ mà trung tâm quy định.</p>
<p>Trên mỗi cột dữ liệu, ghi hai mốc riêng. Học viên nghỉ buổi cuối tháng 5 là một sự kiện trong quá khứ. Nếu giáo viên đến chiều 1/6 mới nhập điểm danh, mô hình chạy buổi sáng chưa thể biết việc này.</p>
<h2>Ba cột dễ làm sai kết quả</h2>
<p>Số buổi học đã đồng bộ trước 8 giờ có thể dùng. Lý do hủy do nhân viên ghi sau cuộc gọi phải bỏ. Trường “trạng thái hiện tại” cần bản lưu tại giờ dự báo vì mỗi lần xuất báo cáo, CRM có thể ghi đè trạng thái cũ bằng trạng thái hôm nay.</p>
<p>Kapoor và Narayanan tổng hợp các dạng rò rỉ dữ liệu trong nghiên cứu máy học, trong đó có việc bỏ qua thứ tự thời gian. Công trình bàn về phương pháp nghiên cứu. Tình huống trung tâm và các con số dưới đây do ban biên tập xây dựng.</p>
<h2>Thử lại với một tháng chưa dùng</h2>
<p>Dùng những kỳ đã biết đầy đủ kết quả để huấn luyện, giữ riêng một kỳ sau đó để kiểm tra. Lập hai danh sách cùng giới hạn 50 cuộc gọi. Bản dùng dữ liệu xuất cuối kỳ tìm đúng 40 người rời đi. Bản dựng lại đúng giờ gọi tìm đúng 25 người.</p>
<p>Tỷ lệ đúng trong nhóm ưu tiên giảm từ 80% xuống 50%. Mốc 50% hữu ích hơn để dự trù công việc. Muốn biết cuộc gọi có giữ được khách hay không, cần thử nghiệm riêng.</p>
<h2>Bài tập thực hành</h2>
<p>Bản xuất có 12 lượt nghỉ trước giờ chốt, trong đó 4 lượt đồng bộ muộn. Dùng bao nhiêu lượt?</p>
<p><strong>Gợi ý giải.</strong> Dùng 8 lượt đã có trong hệ thống. Giữ riêng 4 lượt muộn để đo độ trễ nhập liệu.</p>
<h2>Đọc tiếp</h2>
<p><a href="/kiem-tra-xac-suat-roi-bo-cua-ai">AI báo nguy cơ rời bỏ 70%, nên hiểu con số này thế nào?</a></p>
<h2>Nguồn tham khảo</h2>
<p><a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10499856/">Kapoor &amp; Narayanan (2023). Leakage and the reproducibility crisis in machine-learning-based science. Patterns</a> · Toàn văn mở · <a href="https://doi.org/10.1016/j.patter.2023.100804">DOI 10.1016/j.patter.2023.100804</a> · <a href="https://www.scimagojr.com/journalsearch.php?q=21101028388&amp;tip=sid">SJR 2025, Q1, Multidisciplinary</a> (mốc đối chiếu tạp chí).</p>
  `,
};
