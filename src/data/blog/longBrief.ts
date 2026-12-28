import type { Article } from '../../types';

export const longBriefArticle: Article = {
  id: 195,
  wpId: 0,
  slug: "ai-doc-brief-dai-bo-sot-yeu-cau-o-giua",
  title: "AI đọc hết brief dài, vì sao vẫn bỏ sót điều kiện ở giữa?",
  excerpt: "Dùng một yêu cầu kiểm thử đặt ở ba vị trí để đánh giá khả năng tìm và áp dụng thông tin trong tài liệu dài.",
  category: "AI Marketing & Tự động hóa",
  categorySlug: "ai-marketing",
  topic: "Ứng dụng AI thực chiến",
  tags: [
    "Long Context",
    "AI Marketing"
  ],
  featuredImage: "https://marketing2student.com/images/blog/ai-doc-brief-dai-bo-sot-yeu-cau-o-giua.webp",
  coverAlt: "Dấu trang màu san hô nằm giữa một tập giấy dày.",
  publishedAt: "2026-12-29",
  modifiedAt: "2026-12-29",
  readTime: "3 phút đọc",
  author: "Marketing2Student",
  authorRole: "Nội dung thực hành Digital Marketing",
  articleFormat: "Hướng dẫn thực hành",
  publicationStatus: "published",
  sourceUrl: "https://aclanthology.org/2024.tacl-1.9/",
  sourceVerifiedAt: "2026-12-29",
  hasPracticalExercise: true,
  hasAcademicCitation: true,
  content: `
<p>Chiến dịch ra mắt khóa học có một điều kiện nhỏ nằm ở trang 11. Học viên chỉ nhận bộ tài liệu sau buổi đầu tiên. AI viết email chào mừng rất trôi chảy và hứa gửi tài liệu ngay khi đăng ký. Bạn mở lại tệp, thấy điều kiện vẫn nằm nguyên ở đó.</p>
<h2>Đọc được tài liệu và dùng đúng chi tiết là hai phép thử</h2>
<p>Liu và cộng sự đánh giá mô hình ngôn ngữ bằng nhiệm vụ trả lời câu hỏi từ nhiều tài liệu và tìm giá trị theo khóa. Trong nhiều cấu hình, kết quả tốt hơn khi thông tin liên quan nằm gần đầu hoặc cuối ngữ cảnh so với ở giữa.</p>
<p>Nghiên cứu không đưa ra một số trang an toàn cho mọi mô hình. Trước khi thử vị trí, kiểm tra tệp có đọc được không. Nếu trang 11 chỉ là ảnh quét và chữ chưa được trích xuất, di chuyển đoạn văn sẽ không giải quyết lỗi nhập liệu.</p>
<h2>Tạo ba bản brief thử nghiệm</h2>
<p>Dùng tài liệu giả lập không chứa thông tin khách hàng. Chuyển cùng một câu về thời điểm nhận tài liệu tới đầu, giữa và cuối. Không lặp câu trong cùng bản. Giữ nguyên các đoạn còn lại, câu lệnh, phiên bản mô hình và yêu cầu đầu ra.</p>
<p>Mở cuộc trò chuyện mới cho từng lần. Yêu cầu trích nguyên câu về điều kiện nhận tài liệu rồi viết email ngắn cho người vừa đăng ký. Chấm riêng việc tìm đúng câu và việc email có giữ điều kiện ấy hay không.</p>
<h2>Ghi lỗi để sửa đúng bước</h2>
<p>Ví dụ giả định sau 15 lượt, công cụ trích đúng 13 lần. Trong 13 lần đó chỉ 10 email giữ đúng điều kiện. Hai lượt không trích đúng cũng viết sai. Nếu chỉ kiểm tra phần trích dẫn, bạn sẽ bỏ qua ba email mâu thuẫn với chính bằng chứng vừa tìm được.</p>
<p>Khi làm thật, lập bảng yêu cầu gồm điều kiện, câu gốc, người duyệt và đoạn nội dung đã áp dụng. Đưa bảng này vào lượt kiểm cuối. Dùng người duyệt cho các lời hứa về tiền, thời hạn và quyền lợi.</p>
<h2>Bài tập thực hành</h2>
<p>Nếu cả 5 lượt đặt điều kiện ở giữa đều trích đúng nhưng chỉ 3 email viết đúng, nên ưu tiên sửa bước nào?</p>
<p><strong>Gợi ý giải.</strong> Kiểm tra bước chuyển từ bằng chứng sang nội dung email. Hai lỗi xuất hiện sau khi hệ thống đã tìm đúng câu.</p>
<h2>Đọc tiếp</h2>
<p><a href="/diem-phat-hien-ai-khong-chung-minh-ai-viet">Công cụ báo bài viết giống AI, biên tập viên nên kiểm tra gì?</a></p>
<h2>Nguồn tham khảo</h2>
<p><a href="https://aclanthology.org/2024.tacl-1.9/">Liu et al. (2024). Lost in the Middle: How Language Models Use Long Contexts. Transactions of the Association for Computational Linguistics</a> · Toàn văn miễn phí · <a href="https://doi.org/10.1162/tacl_a_00638">DOI 10.1162/tacl_a_00638</a> · <a href="https://www.scimagojr.com/journalsearch.php?q=21101049047&amp;tip=sid">SJR 2025, Q1, Linguistics and Language</a> (mốc đối chiếu tạp chí).</p>
  `,
};
