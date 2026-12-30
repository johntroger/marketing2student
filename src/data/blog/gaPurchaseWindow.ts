import type { Article } from '../../types';

export const gaPurchaseWindowArticle: Article = {
  id: 255,
  wpId: 0,
  slug: "ga4-ai-xac-suat-mua-hang-bay-ngay",
  title: "GA4 dự báo xác suất mua trong bảy ngày, vì sao có người không có điểm?",
  excerpt: "Phân biệt xác suất thấp với thiếu dự báo và tự tính độ phủ trước khi dùng nhóm khách có khả năng mua.",
  category: "AI Marketing & Tự động hóa",
  categorySlug: "ai-marketing",
  topic: "Ứng dụng AI thực chiến",
  tags: [
    "Predictive metrics",
    "AI Marketing"
  ],
  featuredImage: "https://marketing2student.com/images/blog/ga4-ai-xac-suat-mua-hang-bay-ngay.webp",
  coverAlt: "Quả cầu thủy tinh chứa túi mua sắm trên bục xanh",
  publishedAt: "2026-12-30",
  modifiedAt: "2026-12-30",
  readTime: "3 phút đọc",
  author: "Marketing2Student",
  authorRole: "Nội dung thực hành Digital Marketing",
  articleFormat: "Hướng dẫn thực hành",
  publicationStatus: "published",
  sourceUrl: "https://support.google.com/analytics/answer/9846734",
  sourceVerifiedAt: "2026-12-30",
  hasPracticalExercise: true,
  hasAcademicCitation: false,
  content: `
<p>Một nhóm quảng cáo xuất báo cáo 10.000 người dùng. Chỉ 6.000 người có điểm dự báo mua hàng. Bạn phụ trách bảng tính muốn điền số 0 vào các ô trống để dễ tính trung bình. Thao tác này sẽ khiến 4.000 người chưa có dự báo bị xem như chắc chắn không mua.</p>
<h2>Hai khoảng thời gian trên cùng một dòng</h2>
<p>Theo tài liệu chỉ số dự đoán của Google Analytics, Purchase probability xét người dùng hoạt động trong 28 ngày qua và ước tính khả năng xảy ra sự kiện mua tương ứng trong bảy ngày tiếp theo. Khi lưu báo cáo, hãy ghi ngày lấy điểm để biết tuần nào được dự báo.</p>
<p>Ví dụ, nếu chốt điểm ngay trước ngày 1 tháng 6, nhóm cần theo dõi kết quả của bảy ngày kế tiếp. Dùng doanh thu cả tháng 6 để chấm dự báo tuần đầu sẽ đưa nhiều giao dịch ngoài khoảng dự báo vào kết quả.</p>
<h2>Kiểm tra điều kiện trước khi chia nhóm</h2>
<p>Google nêu điều kiện về số người dùng quay lại có và không phát sinh hành vi cần dự báo. Trong một khoảng bảy ngày thuộc 28 ngày gần nhất, mỗi phía cần ít nhất 1.000 người dùng quay lại. Chất lượng mô hình còn phải được duy trì và dữ liệu mua phải được gửi đúng yêu cầu.</p>
<p>Một nghìn đơn của 200 người mua nhiều lần không tương đương một nghìn người mua. Khi chưa thấy chỉ số, hãy kiểm tra cách gửi sự kiện mua và số người khác nhau trước khi đánh giá công cụ.</p>
<h2>Giữ một nhóm chưa có dự báo</h2>
<p>Với ví dụ đầu bài, độ phủ là 6.000/10.000 = 60%. Giả sử có 900 người vượt ngưỡng do nhóm đặt ra. Họ chiếm 15% số người có điểm nhưng chỉ chiếm 9% toàn bộ tập. Hãy theo dõi riêng số giao dịch thực của nhóm thiếu điểm để biết đang bỏ qua phần nào của thị trường.</p>
<h2>Bài tập thực hành</h2>
<p>Có 8.000 người trong báo cáo, 5.000 người có điểm và 750 người vượt ngưỡng. Tính độ phủ và tỷ lệ vượt ngưỡng trong nhóm có điểm.</p>
<p><strong>Gợi ý giải.</strong> Độ phủ là 62,5%. Trong số người có điểm, 750/5.000 = 15% vượt ngưỡng.</p>
<h2>Đọc tiếp</h2>
<p><a href="/ga4-nguoi-dung-moi-va-quay-lai-bi-trung">Vì sao người dùng mới cộng người quay lại vượt tổng người dùng GA4?</a></p>
<h2>Nguồn tham khảo</h2>
<p><a href="https://support.google.com/analytics/answer/9846734">Google Analytics · Predictive metrics</a>.</p>
  `,
};
