import type { Article } from '../../types';

export const mailBounceTypesArticle: Article = {
  id: 228,
  wpId: 0,
  slug: "email-hard-bounce-soft-bounce",
  title: "Email bị trả lại, khi nào nên dừng gửi đến một địa chỉ?",
  excerpt: "Đọc lý do hard bounce và soft bounce, rồi kiểm tra nguồn thu thập địa chỉ trước khi gửi chiến dịch kế tiếp.",
  category: "CRM & Trải nghiệm khách hàng",
  categorySlug: "crm-trai-nghiem-khach-hang",
  topic: "Email & B2B Lead Gen",
  tags: [
    "Email bounce",
    "Digital Marketing"
  ],
  featuredImage: "https://marketing2student.com/images/blog/email-hard-bounce-soft-bounce.webp",
  coverAlt: "Hộp thư đầy phong bì bên cánh đồng lúc hoàng hôn",
  publishedAt: "2026-12-29",
  modifiedAt: "2026-12-29",
  readTime: "3 phút đọc",
  author: "Marketing2Student",
  authorRole: "Nội dung thực hành Digital Marketing",
  articleFormat: "Hướng dẫn thực hành",
  publicationStatus: "published",
  sourceUrl: "https://mailchimp.com/resources/hard-bounce-vs-soft-bounce/",
  sourceVerifiedAt: "2026-12-29",
  hasPracticalExercise: true,
  hasAcademicCitation: false,
  content: `
<p>Sau hội chợ tuyển sinh, nhóm marketing nhập danh sách từ phiếu giấy và biểu mẫu trực tuyến. Đợt gửi đầu có 70 thư bị trả lại. Một bạn đề xuất xóa toàn bộ 70 địa chỉ. Bạn khác muốn gửi lại ngay vì sắp hết hạn đăng ký. Để quyết định, hãy đọc lý do máy chủ trả về cho từng địa chỉ.</p>
<h2>Tách lỗi kéo dài và lỗi có thể hết</h2>
<p>Theo hướng dẫn của Mailchimp, hard bounce thường phản ánh trở ngại lâu dài như địa chỉ không tồn tại. Soft bounce thường gắn với tình trạng tạm thời như hộp thư đầy. Hãy xem cả mã lỗi và phần diễn giải trong báo cáo của nền tảng.</p>
<p>Với địa chỉ bị đánh dấu lỗi vĩnh viễn, giữ trạng thái ngừng gửi để lần nhập danh sách sau không vô tình đưa địa chỉ đó trở lại. Nếu nghi chép sai tên miền, nhờ người đăng ký xác nhận qua kênh họ đã cung cấp. Tự sửa một ký tự có thể biến địa chỉ sai thành hộp thư của người khác.</p>
<h2>Lần ngược về nơi thu thập</h2>
<p>Giả sử 500 địa chỉ từ phiếu giấy tạo 25 lỗi vĩnh viễn. Trong 1.500 địa chỉ trực tuyến có 15 lỗi cùng loại. Tỷ lệ lần lượt là 5% và 1%. Ba mươi lỗi còn lại là lỗi tạm thời. Tỷ lệ lỗi vĩnh viễn chung 40/2.000 = 2% đã che mất chênh lệch giữa hai nguồn.</p>
<p>Kiểm tra một mẫu phiếu gốc với dữ liệu đã gõ lại. Nếu lỗi tập trung ở chữ viết tay, thử để người tham dự tự nhập bằng mã QR và xác nhận địa chỉ ngay tại quầy.</p>
<h2>Xử lý lỗi tạm thời theo lịch sử</h2>
<p>Xem báo cáo các lần gửi trước và cơ chế thử lại của nhà cung cấp. Nếu nhiều hộp thư cùng một tên miền đồng loạt gặp lỗi, đề nghị đội kỹ thuật đọc thông báo máy chủ trước khi gửi thêm. Một thư được máy chủ nhận cũng chưa chứng minh thư nằm trong hộp thư chính.</p>
<h2>Bài tập thực hành</h2>
<p>Trong 800 thư gửi đi có 12 lỗi vĩnh viễn và 20 lỗi tạm thời, mỗi thư chỉ thuộc một nhóm. Tính tỷ lệ bị trả lại.</p>
<p><strong>Gợi ý giải.</strong> Có 32 thư bị trả lại trên 800 thư gửi đi, bằng 4%. Riêng lỗi vĩnh viễn chiếm 1,5%.</p>
<h2>Đọc tiếp</h2>
<p><a href="/ai-chia-luot-gui-email-multi-armed-bandit">AI chia lượt gửi email giữa ba phương án thế nào?</a></p>
<h2>Nguồn tham khảo</h2>
<p><a href="https://mailchimp.com/resources/hard-bounce-vs-soft-bounce/">Mailchimp · Hard Bounce vs. Soft Bounce</a>.</p>
  `,
};
