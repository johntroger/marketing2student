import type { Article } from '../../types';

export const detectorScoreArticle: Article = {
  id: 194,
  wpId: 0,
  slug: "diem-phat-hien-ai-khong-chung-minh-ai-viet",
  title: "Công cụ báo bài viết giống AI, biên tập viên nên kiểm tra gì?",
  excerpt: "Phân biệt cảnh báo với bằng chứng về tác giả và thử tính số bài bị gắn cờ nhầm trong một lô nội dung.",
  category: "AI Marketing & Tự động hóa",
  categorySlug: "ai-marketing",
  topic: "Ứng dụng AI thực chiến",
  tags: [
    "AI Detection",
    "AI Marketing"
  ],
  featuredImage: "https://marketing2student.com/images/blog/diem-phat-hien-ai-khong-chung-minh-ai-viet.webp",
  coverAlt: "Hai bàn tay cầm bút bên dấu hỏi trên nền vàng.",
  publishedAt: "2026-12-29",
  modifiedAt: "2026-12-29",
  readTime: "3 phút đọc",
  author: "Marketing2Student",
  authorRole: "Nội dung thực hành Digital Marketing",
  articleFormat: "Hướng dẫn thực hành",
  publicationStatus: "published",
  sourceUrl: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10382961/",
  sourceVerifiedAt: "2026-12-29",
  hasPracticalExercise: true,
  hasAcademicCitation: true,
  content: `
<p>Một cộng tác viên gửi bài tiếng Anh về thói quen mua sắm. Điểm phát hiện AI hiện màu đỏ. Trưởng nhóm định từ chối bài ngay, trong khi biên tập viên đã xem ba bản nháp và ghi chú phỏng vấn. Muốn ra quyết định công bằng, trước hết phải biết công cụ có thể sai theo cách nào.</p>
<h2>Cảnh báo không xác định được tác giả</h2>
<p>Liang và cộng sự ghi nhận một số công cụ phát hiện văn bản AI gắn cờ nhầm nhiều bài tiếng Anh của người viết không dùng tiếng Anh như tiếng mẹ đẻ. Phân tích có sử dụng bài luận TOEFL. Kết quả này không cho biết tỷ lệ lỗi trên bài Blog tiếng Việt hay mọi công cụ hiện nay.</p>
<p>Trước khi diễn giải một phần trăm trên màn hình, hãy đọc định nghĩa của nhà cung cấp. Tỷ lệ đoạn bị đánh dấu và xác suất dự báo cho cả tài liệu là hai đại lượng khác nhau. Cả hai đều không mô tả đầy đủ quy trình người viết đã dùng.</p>
<h2>Đếm từ phía người nhận cảnh báo</h2>
<p>Trong bộ thử giả định có 100 văn bản được ghi nhận rõ quy trình tạo. Có 10 bản do máy tạo hoàn toàn, 90 bản do người viết. Công cụ đánh dấu đúng 8 bản do máy tạo nhưng cũng đánh dấu nhầm 9 bản do người viết.</p>
<p>Trong hộp thư cần rà có 17 bản. Chỉ 8/17, khoảng 47%, thuộc nhóm do máy tạo. Nếu tự động loại toàn bộ, nhóm sẽ bỏ 9 bản do người viết và vẫn để lọt 2 bản do máy tạo. Đây là phép tính minh họa, không phải kết quả đo một sản phẩm cụ thể.</p>
<h2>Rà bài theo quy định đã công bố</h2>
<p>Xem lại phạm vi hỗ trợ AI được phép dùng trong đề bài. Kiểm tra nguồn, phép tính và những câu trích dẫn. Khi cần, mời tác giả giải thích một quyết định biên tập bằng các bản nháp liên quan, không yêu cầu mở toàn bộ tài khoản cá nhân.</p>
<p>Ghi lý do cần sửa bằng lỗi có thể chỉ ra trên văn bản, chẳng hạn “số liệu chưa có bảng nguồn”. Cho người viết cơ hội bổ sung trước khi kết luận về quy trình.</p>
<h2>Bài tập thực hành</h2>
<p>Nếu công cụ đánh dấu nhầm 9 trong 90 bài do người viết, tỷ lệ báo động giả là bao nhiêu?</p>
<p><strong>Gợi ý giải.</strong> 9/90 = 10%. Mẫu số ở đây là tất cả bài do người viết. Câu hỏi có bao nhiêu cảnh báo sai trong hộp thư lại dùng mẫu số 17.</p>
<h2>Đọc tiếp</h2>
<p><a href="/kiem-tra-phu-de-ai-video-quang-cao">Phụ đề AI sai một chữ, vì sao phải xem lại cả lời chào hàng?</a></p>
<h2>Nguồn tham khảo</h2>
<p><a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10382961/">Liang et al. (2023). GPT detectors are biased against non-native English writers. Patterns</a> · Toàn văn miễn phí · <a href="https://doi.org/10.1016/j.patter.2023.100779">DOI 10.1016/j.patter.2023.100779</a> · <a href="https://www.scimagojr.com/journalsearch.php?q=21101028388&amp;tip=sid">SJR 2025, Q1, Multidisciplinary</a> (mốc đối chiếu tạp chí).</p>
  `,
};
