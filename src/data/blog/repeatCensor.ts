import type { Article } from '../../types';

export const repeatCensorArticle: Article = {
  id: 223,
  wpId: 0,
  slug: "ai-du-bao-ngay-mua-lai-du-lieu-kiem-duyet",
  title: "AI dự báo ngày mua lại, xử lý khách chưa quay lại ra sao?",
  excerpt: "Lập bảng thời gian đến đơn thứ hai và giữ lại thông tin của những khách chưa được theo dõi đủ lâu.",
  category: "AI Marketing & Tự động hóa",
  categorySlug: "ai-marketing",
  topic: "Ứng dụng AI thực chiến",
  tags: [
    "Survival analysis",
    "AI Marketing"
  ],
  featuredImage: "https://marketing2student.com/images/blog/ai-du-bao-ngay-mua-lai-du-lieu-kiem-duyet.webp",
  coverAlt: "Lọ hạt cà phê gần cạn cạnh lịch đánh dấu một ngày",
  publishedAt: "2026-12-29",
  modifiedAt: "2026-12-29",
  readTime: "3 phút đọc",
  author: "Marketing2Student",
  authorRole: "Nội dung thực hành Digital Marketing",
  articleFormat: "Hướng dẫn thực hành",
  publicationStatus: "published",
  sourceUrl: "https://ieeexplore.ieee.org/document/10620998",
  sourceVerifiedAt: "2026-12-29",
  hasPracticalExercise: true,
  hasAcademicCitation: true,
  content: `
<p>Quán cà phê muốn nhắc khách mua hạt trước khi lọ ở nhà cạn. Nhân viên lấy ngày mua thứ hai trừ ngày mua đầu, rồi tính trung bình những dòng có đủ hai ngày. Bảng tính chạy rất nhanh vì đã bỏ hết khách chưa quay lại. Chính những người có chu kỳ mua dài lại dễ biến mất khỏi báo cáo.</p>
<h2>Một ô trống vẫn cho biết điều gì đó</h2>
<p>Trong phân tích thời gian đến sự kiện, nếu kỳ quan sát kết thúc trước khi thấy đơn tiếp theo, dữ liệu được gọi là kiểm duyệt phải. Ví dụ, qua 18 ngày chưa có đơn thứ hai thì ta biết khách đã chờ ít nhất 18 ngày. Không có căn cứ để gán ngày 18 là ngày mua.</p>
<p>Suh nghiên cứu mô hình kết hợp nhiều bộ dự báo thời gian đến lần mua lại trong ngành thiết bị gia dụng. Khi áp dụng cho cà phê, cần ước lượng lại chu kỳ từ dữ liệu của quán vì tần suất tiêu dùng khác hẳn.</p>
<h2>Lập hai cột để máy học</h2>
<p>Với mỗi khách, ghi số ngày từ đơn đầu đến đơn thứ hai hoặc đến ngày chốt dữ liệu, lấy mốc đến trước. Cột tiếp theo ghi 1 nếu đã thấy đơn thứ hai và 0 nếu chưa thấy. Thống nhất từ đầu cách xử lý đơn hủy, đơn đổi và đơn bị tách khi giao.</p>
<p>Trong ví dụ giả định, An mua lại sau 12 ngày, Bình chưa mua sau 25 ngày và Chi mới tham gia được bốn ngày. Ba dòng lần lượt là (12, 1), (25, 0) và (4, 0). Cả Bình và Chi đều chưa mua nhưng độ dài theo dõi rất khác nhau.</p>
<h2>Đối chiếu dự báo trong 21 ngày</h2>
<p>Để kiểm tra đơn giản tỷ lệ mua lại trong 21 ngày, chọn một nhóm có ngày mua đầu cách ngày chốt ít nhất 21 ngày. An và Bình sẽ đủ điều kiện nếu cả hai đều gia nhập từ sớm. Chi cần được theo dõi tiếp. Đây là cách chấm theo mốc cố định, tách biệt với bảng huấn luyện ở trên.</p>
<h2>Bài tập thực hành</h2>
<p>Có 60 khách đã qua đủ 21 ngày và 15 khách mới được theo dõi một tuần. Trong nhóm đủ thời gian, 18 người mua lại trong 21 ngày. Tỷ lệ là bao nhiêu?</p>
<p><strong>Gợi ý giải.</strong> Lấy 18 chia 60 bằng 30%. Giữ 15 người mới để đánh giá khi đủ thời gian.</p>
<h2>Đọc tiếp</h2>
<p><a href="/ai-goi-y-gio-hang-mon-cu-mon-moi">AI gợi ý giỏ hàng tiếp theo có chỉ giỏi nhắc mua món cũ?</a></p>
<h2>Nguồn tham khảo</h2>
<p><a href="https://ieeexplore.ieee.org/document/10620998">Suh (2024) · Repurchase Prediction Using Survival Ensembles in CRM Systems for Home Appliance Business</a> · Toàn văn miễn phí · <a href="https://doi.org/10.1109/ACCESS.2024.3437648">DOI 10.1109/ACCESS.2024.3437648</a> · <a href="https://www.scimagojr.com/journalsearch.php?q=21100374601&amp;tip=sid">SJR 2025, Q1, Engineering (miscellaneous)</a> (mốc đối chiếu tạp chí).</p>
  `,
};
