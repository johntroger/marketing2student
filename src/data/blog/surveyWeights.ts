import type { Article } from '../../types';

export const surveyWeightsArticle: Article = {
  id: 190,
  wpId: 0,
  slug: "tinh-trong-so-mau-khao-sat-khach-hang",
  title: "Khảo sát có quá nhiều khách thân thiết, tính lại tỷ lệ hài lòng ra sao?",
  excerpt: "Dùng cơ cấu khách hàng đã biết để tính trọng số và nhận ra những sai lệch mà phép tính không thể sửa.",
  category: "Nghiên cứu thị trường & Insight",
  categorySlug: "nghien-cuu-thi-truong",
  topic: "Tâm lý học & Thương hiệu",
  tags: [
    "Survey Weighting",
    "Market Research"
  ],
  featuredImage: "https://marketing2student.com/images/blog/tinh-trong-so-mau-khao-sat-khach-hang.webp",
  coverAlt: "Hai nhóm người có quy mô khác nhau ghép từ gốm màu.",
  publishedAt: "2026-12-29",
  modifiedAt: "2026-12-29",
  readTime: "3 phút đọc",
  author: "Marketing2Student",
  authorRole: "Nội dung thực hành Digital Marketing",
  articleFormat: "Hướng dẫn thực hành",
  publicationStatus: "published",
  sourceUrl: "https://www.pewresearch.org/methods/2018/01/26/how-different-weighting-methods-work/",
  sourceVerifiedAt: "2026-12-28",
  hasPracticalExercise: true,
  hasAcademicCitation: false,
  content: `
<p>Cửa hàng gửi khảo sát sau mua và nhận 100 phản hồi. Có 80 người là khách thân thiết, trong khi dữ liệu bán hàng cho biết nhóm này chỉ chiếm 40% khách trong tháng. Nếu khách thân thiết chấm cao hơn, tỷ lệ hài lòng chung sẽ nghiêng về họ.</p>
<h2>Xác định tổng thể trước khi lấy trọng số</h2>
<p>Trong bài tập giả định, mỗi người mua trong tháng chỉ được tính một lần. Cửa hàng định nghĩa khách thân thiết là người đã mua ít nhất ba lần trước đầu tháng. Cả CRM và bảng khảo sát phải dùng cùng định nghĩa.</p>
<p>Pew Research Center mô tả nhiều cách điều chỉnh mẫu theo thông tin đã biết về tổng thể. Bài này dùng một biến chia thành hai nhóm để minh họa. Không lấy tỷ trọng đơn hàng làm tỷ trọng khách vì một người có thể đặt nhiều đơn.</p>
<h2>Tính bằng hai đường để so kết quả</h2>
<p>Trong 80 khách thân thiết có 72 người hài lòng, tức 90%. Trong 20 khách còn lại có 10 người hài lòng, tức 50%. Tính trực tiếp, có 82 trên 100 người hài lòng. Dùng cơ cấu thật của khách trong tháng, lấy 40% × 90% + 60% × 50% = 66%.</p>
<p>Có thể kiểm tra bằng trọng số từng dòng. Khách thân thiết nhận trọng số 0,4/0,8 = 0,5. Khách còn lại nhận 0,6/0,2 = 3. Tổng có trọng số là 80 × 0,5 + 20 × 3 = 100. Phần hài lòng là 72 × 0,5 + 10 × 3 = 66.</p>
<h2>Giữ cả hai con số trong báo cáo</h2>
<p>Ghi 82% là tỷ lệ quan sát trong mẫu và 66% là ước tính sau điều chỉnh cơ cấu. Nếu người không hài lòng ở cả hai nhóm đều ngại trả lời, việc cân lại cơ cấu chưa giải quyết được vấn đề này.</p>
<p>Một phản hồi ở nhóm thứ hai có trọng số gấp sáu lần một phản hồi ở nhóm đầu. Hãy tuyển thêm khách ít phản hồi và kiểm tra xem kết quả có ổn định. Nếu một nhóm hoàn toàn vắng mặt, không thể tự tạo câu trả lời bằng phép chia.</p>
<h2>Bài tập thực hành</h2>
<p>Nếu khách thân thiết thực tế chiếm 50% và tỷ lệ hài lòng từng nhóm không đổi, kết quả mới là bao nhiêu?</p>
<p><strong>Gợi ý giải.</strong> Hai nhóm có trọng số tổng thể bằng nhau, nên lấy trung bình 90% và 50% được 70%.</p>
<h2>Đọc tiếp</h2>
<p><a href="/kiem-tra-nguon-ai-trich-dan-bao-cao-marketing">AI đưa ra một nghiên cứu rất thuyết phục, kiểm tra nguồn từ đâu?</a></p>
<h2>Nguồn tham khảo</h2>
<p><a href="https://www.pewresearch.org/methods/2018/01/26/how-different-weighting-methods-work/">Pew Research Center (2018). How different weighting methods work</a>.</p>
  `,
};
