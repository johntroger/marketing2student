import type { Article } from '../../types';

export const gaUsersOverlapArticle: Article = {
  id: 258,
  wpId: 0,
  slug: "ga4-nguoi-dung-moi-va-quay-lai-bi-trung",
  title: "Vì sao người dùng mới cộng người quay lại vượt tổng người dùng GA4?",
  excerpt: "Theo dõi ba khách qua hai lần ghé để thấy một người có thể nằm trong cả hai nhóm trong cùng kỳ.",
  category: "Đo lường & Phân tích dữ liệu",
  categorySlug: "do-luong-marketing",
  topic: "Đo lường GA4 & ROI",
  tags: [
    "User overlap",
    "Digital Marketing"
  ],
  featuredImage: "https://marketing2student.com/images/blog/ga4-nguoi-dung-moi-va-quay-lai-bi-trung.webp",
  coverAlt: "Hai đĩa tròn trong suốt giao nhau với một người ở vùng chung",
  publishedAt: "2026-12-30",
  modifiedAt: "2026-12-30",
  readTime: "3 phút đọc",
  author: "Marketing2Student",
  authorRole: "Nội dung thực hành Digital Marketing",
  articleFormat: "Hướng dẫn thực hành",
  publicationStatus: "published",
  sourceUrl: "https://support.google.com/analytics/answer/12253918",
  sourceVerifiedAt: "2026-12-30",
  hasPracticalExercise: true,
  hasAcademicCitation: false,
  content: `
<p>Báo cáo tháng của website tuyển sinh có 800 người dùng mới và 500 người quay lại. Tổng người dùng chỉ là 1.100. Nhóm phụ trách định gửi yêu cầu sửa lỗi vì phép cộng lệch 200 người. Trước khi kiểm tra mã đo lường, hãy thử dựng lại lịch ghé của ba sinh viên.</p>
<h2>Một người có thể thỏa hai điều kiện</h2>
<p>Google Analytics ghi nhận người dùng mới qua sự kiện first_visit trên web hoặc first_open trên ứng dụng. Chỉ số người quay lại xét người đã có phiên trước đó. Phiên trước có thể nằm ngay trong khoảng ngày đang xem.</p>
<p>Giả sử An lần đầu vào website hôm thứ hai rồi trở lại hôm thứ sáu. Bình chỉ ghé một lần đầu vào thứ ba. Chi đã truy cập từ tháng trước và tuần này vào lại. Trong tuần có hai người mới là An và Bình. Có hai người quay lại là An và Chi. Tổng vẫn chỉ có ba người.</p>
<h2>Khi nào tính được phần giao?</h2>
<p>Nếu có danh sách chính xác, mọi người đều thuộc ít nhất một trong hai nhóm và cùng dùng một cách nhận diện, phần giao bằng tổng hai nhóm trừ số người khác nhau. Với ví dụ đầu bài, 800 + 500 − 1.100 = 200 người thuộc cả hai.</p>
<p>Dữ liệu tổng hợp thực tế có thể chịu ngưỡng báo cáo và các giới hạn nhận diện. Hãy coi phép tính trên là cách kiểm tra logic. Muốn xác định người mới nào quay lại, cần theo dõi nhóm theo ngày ghé đầu tiên và giữ cùng khoảng quan sát.</p>
<h2>Chọn đúng cột tổng</h2>
<p>Kiểm tra tên chỉ số thay vì chỉ đọc chữ Users trên thẻ. Active users và Total users có định nghĩa khác nhau. Nếu mục tiêu là đếm người có phát sinh sự kiện trong kỳ, đối chiếu với Total users, giữ nguyên bộ lọc, ngày và phạm vi dữ liệu.</p>
<p>Nếu câu hỏi là bao nhiêu người mới trở lại trong bảy ngày, hãy chờ đủ bảy ngày cho cả người đến vào cuối tháng.</p>
<h2>Bài tập thực hành</h2>
<p>Trong tập đếm chính xác có 120 người mới, 90 người quay lại và 30 người thuộc cả hai nhóm. Có bao nhiêu người khác nhau trong hai nhóm?</p>
<p><strong>Gợi ý giải.</strong> Cộng 120 và 90 rồi trừ 30 người bị tính hai lần, còn 180.</p>
<h2>Đọc tiếp</h2>
<p><a href="/ga4-ai-xac-suat-mua-hang-bay-ngay">GA4 dự báo xác suất mua trong bảy ngày, vì sao có người không có điểm?</a></p>
<h2>Nguồn tham khảo</h2>
<p><a href="https://support.google.com/analytics/answer/12253918">Google Analytics · Understand user metrics</a>.</p>
  `,
};
