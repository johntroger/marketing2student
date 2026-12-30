import type { Article } from '../../types';

export const gaBounceCheckArticle: Article = {
  id: 256,
  wpId: 0,
  slug: "ga4-ty-le-thoat-phien-tuong-tac",
  title: "Khách chỉ xem một trang rồi rời đi, GA4 có tính là thoát?",
  excerpt: "Chấm từng phiên theo thời gian, sự kiện chính và số lượt xem để đọc đúng tỷ lệ thoát của trang đích.",
  category: "Đo lường & Phân tích dữ liệu",
  categorySlug: "do-luong-marketing",
  topic: "Đo lường GA4 & ROI",
  tags: [
    "Bounce rate",
    "Digital Marketing"
  ],
  featuredImage: "https://marketing2student.com/images/blog/ga4-ty-le-thoat-phien-tuong-tac.webp",
  coverAlt: "Hai nhân vật trên trang web, một người rời đi và một người ở lại đọc",
  publishedAt: "2026-12-30",
  modifiedAt: "2026-12-30",
  readTime: "3 phút đọc",
  author: "Marketing2Student",
  authorRole: "Nội dung thực hành Digital Marketing",
  articleFormat: "Hướng dẫn thực hành",
  publicationStatus: "published",
  sourceUrl: "https://support.google.com/analytics/answer/12195621",
  sourceVerifiedAt: "2026-12-30",
  hasPracticalExercise: true,
  hasAcademicCitation: false,
  content: `
<p>Trang đích của một hội thảo chỉ có lịch trình, địa chỉ và nút đăng ký. Một sinh viên đọc trong 40 giây rồi đóng trang để hỏi bạn cùng lớp. Người khác nhấn đăng ký sau năm giây. Cả hai đều chỉ xem một trang. Nếu coi mọi phiên một trang là thoát, nhóm sẽ bỏ qua hai hành vi rất khác nhau.</p>
<h2>Ba cách để một phiên có tương tác</h2>
<p>Theo Google Analytics, với ngưỡng thời gian mặc định, một phiên được tính có tương tác khi kéo dài hơn 10 giây, có một sự kiện chính hợp lệ hoặc có ít nhất hai lượt xem trang hay màn hình. Chỉ cần đạt một điều kiện. Kiểm tra lại ngưỡng thời gian đang dùng trong tài sản của bạn.</p>
<p>Với người thứ hai, hãy xem thao tác nào thực sự phát sinh sự kiện chính. Nếu chỉ đánh dấu đăng ký thành công, việc nhấn nút mở biểu mẫu chưa đủ. Các sự kiện tự động như session_start và first_visit cũng bị loại khỏi phép tính này.</p>
<h2>Thử chấm bốn phiên</h2>
<p>Giả sử phiên A đọc một trang 40 giây. B ở lại năm giây và đăng ký thành công, sự kiện này đã được đánh dấu là sự kiện chính. C xem hai trang trong tám giây. D xem một trang sáu giây, không có sự kiện chính. Mỗi phiên A, B, C đạt ít nhất một điều kiện. Chỉ D bị tính thoát.</p>
<p>Tỷ lệ tương tác là 3/4 = 75%, tỷ lệ thoát là 1/4 = 25%. Không cộng riêng số phiên đạt từng điều kiện vì một người có thể vừa đọc lâu vừa đăng ký.</p>
<h2>Khi tỷ lệ thoát giảm rất nhanh</h2>
<p>Đối chiếu ngày thay đổi cấu hình đo lường. Nếu đội kỹ thuật vừa thêm sự kiện chính hay vô tình gửi hai lượt xem khi trang mở, tỷ lệ thoát có thể giảm ngay cả khi số đăng ký không đổi. Mở một phiên thử và đếm lượt xem phát sinh trước khi báo cáo hiệu quả thiết kế.</p>
<h2>Bài tập thực hành</h2>
<p>Trong 500 phiên có 340 phiên tương tác. Tỷ lệ thoát là bao nhiêu?</p>
<p><strong>Gợi ý giải.</strong> Còn 160 phiên không tương tác. Lấy 160/500 được 32%.</p>
<h2>Đọc tiếp</h2>
<p><a href="/ga4-phien-qua-nua-dem">Khách vào lúc 23 giờ 58 và mua sau nửa đêm, GA4 tính mấy phiên?</a></p>
<h2>Nguồn tham khảo</h2>
<p><a href="https://support.google.com/analytics/answer/12195621">Google Analytics · Engagement rate and bounce rate</a>.</p>
  `,
};
