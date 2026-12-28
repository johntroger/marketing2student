import type { Article } from '../../types';

export const callNotesArticle: Article = {
  id: 173,
  wpId: 0,
  slug: "kiem-tra-ai-tom-tat-cuoc-goi-ban-hang",
  title: "AI tóm tắt cuộc gọi bán hàng có biến lời hỏi giá thành cam kết mua?",
  excerpt: "Đối chiếu từng câu với bản ghi để phát hiện điều kiện bị mất, người nói bị nhầm và lời hứa chưa từng có.",
  category: "AI Marketing & Tự động hóa",
  categorySlug: "ai-marketing",
  topic: "Ứng dụng AI thực chiến",
  tags: [
    "AI Summarization",
    "AI Marketing"
  ],
  featuredImage: "https://marketing2student.com/images/blog/kiem-tra-ai-tom-tat-cuoc-goi-ban-hang.webp",
  coverAlt: "Micro trên bàn cạnh sổ ghi chú cuộc gọi.",
  publishedAt: "2026-12-28",
  modifiedAt: "2026-12-28",
  readTime: "3 phút đọc",
  author: "Marketing2Student",
  authorRole: "Nội dung thực hành Digital Marketing",
  articleFormat: "Hướng dẫn thực hành",
  publicationStatus: "published",
  sourceUrl: "https://www.nature.com/articles/s41598-025-31075-1",
  sourceVerifiedAt: "2026-12-28",
  hasPracticalExercise: true,
  hasAcademicCitation: true,
  content: `
<p>“Nếu bên kỹ thuật duyệt, thứ Sáu tôi sẽ gửi đề xuất lên giám đốc.” Bản tóm tắt AI ghi “Giám đốc duyệt mua vào thứ Sáu”. Chỉ vài từ bị thay đổi nhưng cơ hội đã nhảy từ chờ thẩm định sang gần ký hợp đồng.</p>
<h2>Tách câu thành các phần có thể kiểm tra</h2>
<p>Trong câu giả định trên, người nói là đầu mối dự án. Hành động dự kiến là gửi đề xuất. Điều kiện là kỹ thuật đồng ý. Thứ Sáu là thời điểm gửi, chưa phải hạn ký. Viết bốn thông tin này vào CRM trước khi chọn giai đoạn bán hàng.</p>
<p>Liu và cộng sự nghiên cứu cách phát hiện nội dung thiếu căn cứ trong bản tóm tắt bằng việc đối chiếu câu hỏi và câu trả lời với nguồn. Dữ liệu nghiên cứu có văn bản tin tức. Quy trình dưới đây là ứng dụng biên tập cho cuộc gọi, chưa được nghiên cứu đó kiểm nghiệm với tiếng Việt.</p>
<h2>Yêu cầu AI đưa ra bằng chứng</h2>
<p>Với bản ghi được phép xử lý và đã loại thông tin riêng tư, thử yêu cầu sau. “Tách từng hành động, người phụ trách, thời hạn và điều kiện. Trích đúng một câu kèm mốc thời gian cho mỗi dòng. Nếu chưa có xác nhận, ghi chưa xác nhận. Tách đề nghị của bên bán khỏi phản hồi của khách.”</p>
<p>Đọc lại đoạn trước và sau mốc trích. Một nhân viên có thể hỏi “Mình chốt thứ Sáu nhé?” rồi khách trả lời “Tôi cần hỏi lại”. Chỉ trích câu đầu đủ để tạo ra một bản ghi sai.</p>
<h2>Kiểm tra theo cả hai chiều</h2>
<p>Giả sử AI viết 12 nhận định, có 10 nhận định được bản ghi hỗ trợ. Tỷ lệ có căn cứ là 10/12, xấp xỉ 83,3%. Tiếp theo, người rà tự đánh dấu 5 điều kiện quan trọng trong bản ghi và thấy AI chỉ giữ 3. Tỷ lệ giữ điều kiện là 60%.</p>
<p>Dù phần lớn câu đúng, một điều kiện thanh toán bị mất vẫn đủ để yêu cầu sửa trước khi gửi email xác nhận. Đưa lỗi đó vào bộ kiểm tra khi đổi công cụ.</p>
<h2>Bài tập thực hành</h2>
<p>“Bên tôi có thể thử nếu dùng được dữ liệu mẫu.” Nên ghi gì vào bước tiếp theo?</p>
<p><strong>Gợi ý giải.</strong> Bên bán xác minh khả năng dùng dữ liệu mẫu rồi hỏi khách về lịch thử. Chưa có ngày thử được xác nhận.</p>
<h2>Đọc tiếp</h2>
<p><a href="/buying-center-b2b-ai-quyet-dinh-mua">Buying Center trong B2B gồm những ai ngoài người ký hợp đồng?</a></p>
<h2>Nguồn tham khảo</h2>
<p><a href="https://www.nature.com/articles/s41598-025-31075-1">Liu et al. (2025). A hallucination detection and mitigation framework for faithful text summarization using LLMs. Scientific Reports</a> · Toàn văn mở · <a href="https://doi.org/10.1038/s41598-025-31075-1">DOI 10.1038/s41598-025-31075-1</a> · <a href="https://www.scimagojr.com/journalsearch.php?q=21100200805&amp;tip=sid">SJR 2025, Q1, Multidisciplinary</a> (mốc đối chiếu tạp chí).</p>
  `,
};
