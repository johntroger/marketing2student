import type { Article } from '../../types';

export const taskTimeFailureArticle: Article = {
  id: 260,
  wpId: 0,
  slug: "do-thoi-gian-hoan-thanh-tac-vu-ux",
  title: "Giao diện mới nhanh hơn hay chỉ còn người giỏi làm xong?",
  excerpt: "Đọc thời gian hoàn thành cùng tỷ lệ bỏ cuộc để tránh chọn nhầm phiên bản khi kiểm thử website.",
  category: "Nghiên cứu thị trường & Insight",
  categorySlug: "nghien-cuu-thi-truong",
  topic: "Đo lường GA4 & ROI",
  tags: [
    "Time on task",
    "UX Research"
  ],
  featuredImage: "https://marketing2student.com/images/blog/do-thoi-gian-hoan-thanh-tac-vu-ux.webp",
  coverAlt: "Người nghiên cứu cầm đồng hồ bấm giờ quan sát một người dùng máy tính",
  publishedAt: "2026-12-30",
  modifiedAt: "2026-12-30",
  readTime: "3 phút đọc",
  author: "Marketing2Student",
  authorRole: "Nội dung thực hành Digital Marketing",
  articleFormat: "Hướng dẫn thực hành",
  publicationStatus: "published",
  sourceUrl: "https://measuringu.com/failed-times/",
  sourceVerifiedAt: "2026-12-30",
  hasPracticalExercise: true,
  hasAcademicCitation: false,
  content: `
<p>Nhóm thử nghiệm rút gọn biểu mẫu đặt lịch. Bản cũ cần trung bình 80 giây, bản mới chỉ còn 50 giây. Người thiết kế chuẩn bị công bố đã tiết kiệm nửa phút. Khi mở bảng ghi chép, nhóm phát hiện một nửa người thử bản mới đã bỏ cuộc trước khi nhìn thấy màn hình xác nhận.</p>
<h2>Quy định lúc bấm và dừng đồng hồ</h2>
<p>MeasuringU phân biệt thời gian của người hoàn thành, thời gian đến khi thất bại và thời gian dành cho nhiệm vụ của toàn bộ người thử. Trước buổi kiểm tra, hãy thống nhất lúc bắt đầu, điều kiện thành công và giới hạn thời gian.</p>
<p>Với đặt lịch, bắt đầu khi người tham gia đã đọc xong đề và được phép thao tác. Chỉ ghi thành công khi đúng ngày, đúng dịch vụ và có xác nhận. Nếu người dùng bấm gửi rồi gặp lỗi, ghi thời điểm dừng cùng thông báo họ nhìn thấy.</p>
<h2>Đặt số người bên cạnh số giây</h2>
<p>Giả sử mỗi phiên bản có 10 người thử. Bản A có 9 người thành công, trung bình 80 giây. Bản B có 5 người thành công, trung bình 50 giây. Nếu chỉ nhìn người về đích, B nhanh hơn 30 giây. Nhưng tỷ lệ hoàn thành giảm từ 90% xuống 50%.</p>
<p>Giả sử năm người thất bại ở B bỏ cuộc sau trung bình 20 giây. Thời gian trung bình của cả nhóm B chỉ là (5 × 50 + 5 × 20) / 10 = 35 giây. Con số thấp hơn nữa vì nhiều người dừng sớm.</p>
<h2>Xem lại nơi khách dừng</h2>
<p>Nếu bốn người cùng bỏ ở ô mã khách hàng, thử làm rõ cách đặt lịch khi chưa có mã. Chạy lại với nhóm mới có mức quen thuộc tương tự. Báo cáo riêng ca hết giờ, tự bỏ và cần người điều phối giúp. Đừng nhập số 0 cho thời gian của người thất bại.</p>
<p>Với mẫu nhỏ, quan sát từng ca giúp đặt giả thuyết cho lần sửa sau. Chưa đủ cơ sở để kết luận mọi khách đều gặp vấn đề như nhau.</p>
<h2>Bài tập thực hành</h2>
<p>Sáu người hoàn thành sau trung bình 60 giây. Bốn người bỏ sau trung bình 30 giây. Tính thời gian trung bình của cả nhóm.</p>
<p><strong>Gợi ý giải.</strong> Cả nhóm dùng 6 × 60 + 4 × 30 = 480 giây. Chia 10 được 48 giây. Thời gian trung bình của người hoàn thành vẫn là 60 giây.</p>
<h2>Đọc tiếp</h2>
<p><a href="/ai-du-doan-trang-tiep-theo-markov">AI đoán trang khách sẽ mở tiếp theo, cần nhớ mấy bước trước đó?</a></p>
<h2>Nguồn tham khảo</h2>
<p><a href="https://measuringu.com/failed-times/">MeasuringU · What To Do With Task Times When Users Fail A Task</a>.</p>
<p><a href="https://measuringu.com/task-based-metrics/">MeasuringU · A Guide to Task-Based UX Metrics</a></p>
  `,
};
