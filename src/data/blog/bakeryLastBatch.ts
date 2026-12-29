import type { Article } from '../../types';

export const bakeryLastBatchArticle: Article = {
  id: 205,
  wpId: 0,
  slug: "ai-quyet-dinh-me-banh-cuoi-ngay",
  title: "Có nên nướng mẻ cuối? Cách dùng AI để cân đối bánh dư và hết sớm",
  excerpt: "So sánh chi phí của một chiếc bánh dư với phần lãi mất khi thiếu bánh, rồi kiểm tra đề xuất của mô hình theo từng ca.",
  category: "AI Marketing & Tự động hóa",
  categorySlug: "ai-marketing",
  topic: "Ứng dụng AI thực chiến",
  tags: [
    "Food waste",
    "AI Marketing"
  ],
  featuredImage: "https://marketing2student.com/images/blog/ai-quyet-dinh-me-banh-cuoi-ngay.webp",
  coverAlt: "Thợ làm bánh lấy khay bánh sừng bò khỏi lò",
  publishedAt: "2026-12-29",
  modifiedAt: "2026-12-29",
  readTime: "3 phút đọc",
  author: "Marketing2Student",
  authorRole: "Nội dung thực hành Digital Marketing",
  articleFormat: "Hướng dẫn thực hành",
  publicationStatus: "published",
  sourceUrl: "https://link.springer.com/article/10.1111/jiec.13528",
  sourceVerifiedAt: "2026-12-29",
  hasPracticalExercise: true,
  hasAcademicCitation: true,
  content: `
<p>Lúc bốn giờ chiều, quầy còn sáu chiếc bánh sừng bò. Mỗi mẻ mới có mười chiếc và cần nửa giờ. Nếu dự báo chỉ đưa ra con số trung bình mười khách mua từ giờ đến lúc đóng cửa, người đứng lò vẫn thiếu thông tin quan trọng. Bao nhiêu người sẽ ghé sau khi mẻ mới chín?</p>
<h2>Học từ những ngày còn hàng</h2>
<p>Trong một nghiên cứu tại ngành bánh, Hübner và cộng sự đánh giá cả lợi ích môi trường từ việc giảm bánh trả về lẫn tác động của hạ tầng máy học. Khi chuyển câu hỏi về từng quầy, cần ghi riêng bánh bán đủ giá, giảm giá, chuyển đi và phải bỏ. Mỗi hướng xử lý làm thay đổi chi phí của một chiếc còn dư.</p>
<p>Đừng dùng doanh số bằng 0 sau lúc hết hàng làm bằng chứng rằng nhu cầu đã hết. Hãy ghi giờ bán chiếc cuối, số lượt hỏi mua sau đó và thời điểm mẻ tiếp theo sẵn sàng. Đánh dấu các ca hết sớm khi huấn luyện mô hình.</p>
<h2>Thử hai kịch bản cho mẻ mười chiếc</h2>
<p>Giả sử sau khi bán hết số bánh có sẵn, mỗi chiếc mới bán được mang về 12.000 đồng lãi sau chi phí biến đổi. Mỗi chiếc dư mất 8.000 đồng sau thu hồi. Bỏ qua chi phí khởi động lò. Nếu bán thêm ba chiếc và dư bảy, mẻ này lỗ 20.000 đồng. Nếu bán thêm tám chiếc và dư hai, mẻ này lãi 80.000 đồng.</p>
<p>Giả sử mô hình gán xác suất 70% cho kịch bản đầu và 30% cho kịch bản sau. Giá trị kỳ vọng là âm 14.000 cộng 24.000, bằng 10.000 đồng. Chỉ cần tốn thêm 15.000 đồng để bật lại lò là quyết định đổi chiều.</p>
<h2>Đánh giá theo ca tương đồng</h2>
<p>Thử luân phiên quy tắc cũ và đề xuất mới ở những ca cùng thứ, cùng khung giờ và lịch ưu đãi tương tự. Đọc đồng thời số bánh bỏ, số phút hết hàng và phần lãi của mẻ cuối. Nếu bánh bỏ giảm vì quầy trống suốt giờ tan sở, hãy xem lại mục tiêu mô hình.</p>
<h2>Bài tập thực hành</h2>
<p>Với mẻ mười chiếc và chi phí như trên, cần bán bao nhiêu chiếc để hòa vốn nếu lò đang nóng?</p>
<p><strong>Gợi ý giải.</strong> Bán bốn chiếc thu 48.000 đồng lãi, vừa bù 48.000 đồng mất ở sáu chiếc còn dư.</p>
<h2>Đọc tiếp</h2>
<p><a href="/phan-tich-gio-hang-lift-goi-y-mua-kem">60% khách mua bánh cũng mua sữa, có nên gợi ý mua kèm?</a></p>
<h2>Nguồn tham khảo</h2>
<p><a href="https://link.springer.com/article/10.1111/jiec.13528">Hübner et al. (2024). Machine-learning-based demand forecasting against food waste: Life cycle environmental impacts and benefits of a bakery case study</a> · Toàn văn miễn phí · <a href="https://doi.org/10.1111/jiec.13528">DOI 10.1111/jiec.13528</a> · <a href="https://www.scimagojr.com/journalsearch.php?q=23411&amp;tip=sid">SJR 2025, Q1, Social Sciences (miscellaneous)</a> (mốc đối chiếu tạp chí).</p>
  `,
};
