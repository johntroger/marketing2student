import type { Article } from '../../types';

export const interviewCodingArticle: Article = {
  id: 165,
  wpId: 0,
  slug: "ai-ma-hoa-phong-van-khach-hang",
  title: "Dùng AI mã hóa phỏng vấn khách hàng mà vẫn giữ được ý người nói",
  excerpt: "Gắn mỗi nhãn với câu gốc, lưu trường hợp trái chiều và kiểm tra cách AI diễn giải lý do ngừng mua.",
  category: "AI Marketing & Tự động hóa",
  categorySlug: "ai-marketing",
  topic: "Ứng dụng AI thực chiến",
  tags: [
    "Qualitative Coding",
    "AI Marketing"
  ],
  featuredImage: "https://marketing2student.com/images/blog/ai-ma-hoa-phong-van-khach-hang.webp",
  coverAlt: "Kính lúp soi lời thoại trên các bản ghi phỏng vấn.",
  publishedAt: "2026-12-28",
  modifiedAt: "2026-12-28",
  readTime: "3 phút đọc",
  author: "Marketing2Student",
  authorRole: "Nội dung thực hành Digital Marketing",
  articleFormat: "Hướng dẫn thực hành",
  publicationStatus: "published",
  sourceUrl: "https://www.jmir.org/2024/1/e54974/",
  sourceVerifiedAt: "2026-12-27",
  hasPracticalExercise: true,
  hasAcademicCitation: true,
  content: `
<p>“Giá thì ổn, nhưng tuần nào em cũng phải nhắn hỏi đổi lịch.” AI tóm tắt cuộc phỏng vấn thành “khách cân nhắc chi phí”. Nếu đưa ngay câu ấy vào báo cáo, nhóm có thể đề nghị giảm học phí cho một người đang cần lịch linh hoạt.</p>
<h2>Giữ một đường dẫn về câu gốc</h2>
<p>Trong phân tích định tính, mã là nhãn ngắn gắn với một đoạn dữ liệu. Chủ đề rộng hơn được xây dựng khi xem quan hệ giữa nhiều đoạn. Hãy bắt đầu bằng một bảng có mã người tham gia, số dòng, trích đoạn, nhãn và ghi chú diễn giải.</p>
<p>Với câu giả định trên, ghi P04, dòng 18, “tuần nào em cũng phải nhắn hỏi đổi lịch”, nhãn “phải liên hệ để đổi lịch”. Lưu cả đoạn “giá thì ổn” để kiểm tra giả thuyết về giá. Chưa có lời nào xác nhận khách đã bỏ học.</p>
<h2>Thử một yêu cầu có thể kiểm tra lại</h2>
<p>Chỉ dùng bản ghi được phép xử lý, đã bỏ tên và thông tin nhận diện. Thử yêu cầu sau. “Mỗi hàng chỉ ghi một ý. Chép nguyên văn cụm từ làm bằng chứng và giữ số dòng. Gắn nhãn mô tả hành động. Nếu không có lý do trực tiếp, ghi chưa rõ. Liệt kê các đoạn trái với giả thuyết giá cao.”</p>
<p>Lee và cộng sự thử ChatGPT trong phân tích chủ đề và nhận thấy chất lượng mã hóa phụ thuộc vào mô hình. Nhóm nghiên cứu nhấn mạnh vai trò rà soát của con người. Bối cảnh nghiên cứu khác với phỏng vấn học viên và không bảo đảm chất lượng cho tiếng Việt.</p>
<h2>Đếm người hay đếm lượt nhắc?</h2>
<p>Giả sử 8 người được hỏi, một người nhắc lịch 5 lần và hai người khác mỗi người nhắc 1 lần. Báo cáo có 7 lượt nhắc từ 3 người. Ghi 7 người sẽ khiến một tiếng nói lấn át cả mẫu.</p>
<p>Cho hai người đọc độc lập một phần bản ghi. Khi bất đồng, đối chiếu câu ngay trước và sau rồi cập nhật quy tắc gắn nhãn. Giữ cả trường hợp đổi lịch thuận lợi để tìm điểm khác biệt.</p>
<h2>Bài tập thực hành</h2>
<p>“Em chỉ đăng ký khi có lớp tối.” Có thể kết luận học phí quá cao không?</p>
<p><strong>Gợi ý giải.</strong> Chỉ có bằng chứng về điều kiện thời gian. Câu hỏi tiếp theo có thể là “Điều gì khiến lớp tối phù hợp với em?”</p>
<h2>Đọc tiếp</h2>
<p><a href="/du-bao-khach-roi-bo-ro-ri-du-lieu">AI dự báo khách rời bỏ hay đã nhìn thấy đáp án?</a></p>
<h2>Nguồn tham khảo</h2>
<p><a href="https://www.jmir.org/2024/1/e54974/">Lee et al. (2024). Harnessing ChatGPT for Thematic Analysis: Are We Ready? Journal of Medical Internet Research</a> · Toàn văn mở · <a href="https://doi.org/10.2196/54974">DOI 10.2196/54974</a> · <a href="https://www.scimagojr.com/journalsearch.php?q=23709&amp;tip=sid">SJR 2025, Q1, Health Informatics</a> (mốc đối chiếu tạp chí).</p>
  `,
};
