import type { Article } from '../../types';

export const nearPostOverlapArticle: Article = {
  id: 243,
  wpId: 0,
  slug: "ai-loc-bai-dang-gan-trung-jaccard",
  title: "Một thông báo được đăng lại 200 lần, AI nên đếm mấy ý kiến?",
  excerpt: "Dùng hệ số Jaccard để tìm bài gần trùng trước khi tổng hợp phản hồi và giữ riêng số lượt lan truyền.",
  category: "AI Marketing & Tự động hóa",
  categorySlug: "ai-marketing",
  topic: "Ứng dụng AI thực chiến",
  tags: [
    "Near duplicates",
    "AI Marketing"
  ],
  featuredImage: "https://marketing2student.com/images/blog/ai-loc-bai-dang-gan-trung-jaccard.webp",
  coverAlt: "Một mảnh giấy vàng giữa nhiều thẻ hội thoại in hoa màu xanh",
  publishedAt: "2026-12-30",
  modifiedAt: "2026-12-30",
  readTime: "3 phút đọc",
  author: "Marketing2Student",
  authorRole: "Nội dung thực hành Digital Marketing",
  articleFormat: "Hướng dẫn thực hành",
  publicationStatus: "published",
  sourceUrl: "https://nlp.stanford.edu/IR-book/html/htmledition/near-duplicates-and-shingling-1.html",
  sourceVerifiedAt: "2026-12-30",
  hasPracticalExercise: true,
  hasAcademicCitation: true,
  content: `
<p>Sau khi đổi lịch hội thảo, ban tổ chức thấy 200 bài cùng nhắc “chuyển sang chủ nhật”. Đưa tất cả vào AI tóm tắt, nhóm nhận được kết luận rằng đổi lịch là chủ đề nổi bật. Nhưng bao nhiêu người đang phàn nàn, bao nhiêu người chỉ chép thông báo để bạn bè biết?</p>
<h2>So sánh các cụm từ đứng cạnh nhau</h2>
<p>Giáo trình về truy hồi thông tin của Stanford trình bày cách phát hiện văn bản gần trùng bằng tập cụm từ liên tiếp và hệ số Jaccard. Để thử bằng tay, hãy dùng cụm hai tiếng, bỏ dấu câu và chuyển về chữ thường.</p>
<p>Câu “lớp học đổi lịch” có ba cụm gồm “lớp học”, “học đổi” và “đổi lịch”. Câu “lớp học đổi lịch nhé” có thêm “lịch nhé”. Hai tập có ba cụm chung trên bốn cụm khác nhau khi gộp lại. Điểm Jaccard bằng 3/4, tức 0,75.</p>
<h2>Một chữ có thể đảo ý</h2>
<p>Thử so “tôi đồng ý đổi lịch” với “tôi không đồng ý đổi lịch”. Hai câu dùng chung nhiều từ nhưng lập trường trái ngược. Vì vậy hãy chọn ngưỡng bằng những cặp đã đọc thủ công, có cả phủ định, trích dẫn và lời bình thêm ở cuối.</p>
<p>Với bài chia sẻ kèm bình luận, lưu đoạn trích và phần người đăng tự viết vào hai trường. Có thể gom đoạn trích lặp lại rồi cho AI đọc từng lời bình riêng. Cách này giữ được những câu hỏi về hoàn vé nằm dưới cùng một thông báo.</p>
<h2>Xuất hai con số phục vụ hai việc</h2>
<p>Giả sử có 200 bài, trong đó 150 bản chỉ sao cùng một thông báo và 50 bài còn lại có nội dung riêng biệt. Báo cáo lan truyền vẫn ghi 200 lượt đăng. Tập đọc nội dung có 51 nhóm văn bản, gồm một thông báo và 50 bài riêng. Số nhóm văn bản chưa cho biết số người có quan điểm khác nhau.</p>
<h2>Bài tập thực hành</h2>
<p>Hai tập có lần lượt 8 và 7 cụm từ, trong đó 5 cụm chung. Tính Jaccard.</p>
<p><strong>Gợi ý giải.</strong> Tập hợp gộp có 8 + 7 − 5 = 10 cụm. Điểm bằng 5/10 = 0,5.</p>
<h2>Đọc tiếp</h2>
<p><a href="/ai-phan-biet-cam-xuc-va-lap-truong">Khách đang khen hay phản đối? Cách dạy AI đọc đúng lập trường</a></p>
<h2>Nguồn tham khảo</h2>
<p><a href="https://nlp.stanford.edu/IR-book/html/htmledition/near-duplicates-and-shingling-1.html">Manning, Raghavan &amp; Schütze · Introduction to Information Retrieval, Near-duplicates and shingling</a>.</p>
  `,
};
