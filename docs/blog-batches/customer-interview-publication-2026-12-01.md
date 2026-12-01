# Bài Blog mới: Phỏng vấn khách hàng

Ngày: 01/12/2026. Nền code: bc67cba. Phạm vi: một bài Blog mới, banner và quiz; không sửa nền tảng hoặc nội dung ngoài Blog.

- ID 121, wpId 29701; slug: phong-van-khach-hang-5-cau-hoi-tim-insight.
- Tiêu đề: Phỏng vấn khách hàng: 5 câu hỏi để tìm insight có căn cứ.
- Chuyên mục: Nghiên cứu thị trường & Insight. Dạng bài: Hướng dẫn thực hành.
- Tác giả: Marketing2Student. Không gán bài cho chủ website hoặc khẳng định chủ website đã kiểm duyệt.
- Module: src/data/blog/customerInterviewInsight.ts; đăng ký trước bài Search Console trong articles.ts.
- Banner: public/images/blog/phong-van-khach-hang-5-cau-hoi-tim-insight.webp, 1600 × 900, 221.884 byte; có logo VNeconomics theo ảnh chủ dự án gửi. Tạo bằng built-in image_gen; prompt và lần chỉnh thẻ câu hỏi lưu tại docs/blog-assets/customer-interview-banner.json.
- Quiz: thêm một câu bốn lựa chọn vào public/data/article-quizzes.json, đáp án thứ ba (correctIndex 2); count tăng 120 → 121 và generatedAt cập nhật thực tế. Giữ nguyên toàn bộ quiz cũ.

## Nội dung và nguồn

Bài mới giải quyết việc đặt câu hỏi phỏng vấn dựa trên trải nghiệm đã xảy ra, ghi nhận tiêu chí lựa chọn và tách lời kể khỏi suy luận. Có năm câu hỏi do Marketing2Student biên soạn cho tình huống sổ tay học tập, một bảng ghi chép và bài tập. Tình huống, câu trả lời và bảng đều được ghi rõ là giả định; không bịa khảo sát, số liệu hiệu quả hoặc trải nghiệm cá nhân.

Đã mở và đọc các nguồn ngày 01/12/2026:

1. [GOV.UK — Using in-depth interviews](https://www.gov.uk/service-manual/user-research/using-in-depth-interviews): chuẩn bị chủ đề, câu hỏi trung lập, câu chuyện cụ thể, hỏi tiếp và sự đồng ý tham gia.
2. [NCVO — Asking good user research interview questions](https://www.ncvo.org.uk/help-and-guidance/digital-technology/designing-services-products-and-activities/doing-user-research/asking-good-user-research-interview-questions/): tránh dẫn dắt, ưu tiên trải nghiệm thực tế thay vì lời dự đoán hành vi.
3. [GOV.UK — Analyse a research session](https://www.gov.uk/service-manual/user-research/analyse-a-research-session): tách quan sát khỏi diễn giải, nhóm dữ liệu và xác định hành động tiếp theo.

Đây là hướng dẫn thực hành nghiên cứu người dùng được vận dụng sang Marketing, không phải nguồn nghiên cứu học thuật; hasAcademicCitation: false. sourceVerifiedAt: 2026-12-01 phản ánh các nguồn đã đọc trong lượt này. Bộ năm câu hỏi và mẫu minh họa không được gán là nguyên văn của các nguồn.

Đã đối chiếu danh mục để tránh trùng bài: bài Insight for strategy và VoC có liên quan nhưng không cùng bộ câu hỏi thực hành; cả hai được dẫn liên kết nội bộ với slug hiện có.

## Kiểm tra trước xuất bản

- TypeScript và build thành công; 121 bài được đăng ký, 10 chuyên mục. Sitemap 732 → 733 URL, chỉ thêm URL bài mới, không mất URL cũ. Sách, công cụ và các mục khác giữ nguyên.
- Đối chiếu articles.ts: chỉ thêm import và đăng ký module mới; 120 bài cũ giữ nguyên. Các quiz cũ giữ nguyên, không trùng slug; quiz mới khớp tiêu đề/chuyên mục và có đủ bốn phương án, chỉ số đáp án hợp lệ.
- Kiểm tra trình duyệt local ở viewport 1440 × 1000 và 390 × 844: tiêu đề, canonical, Open Graph, alt/banner, chuyên mục, bảng và quiz hiển thị đúng; không tràn ngang, không có pageerror.
- URL ảnh là domain production theo quy ước. Trước khi xuất bản, kiểm tra local phục vụ riêng ảnh mới từ workspace qua route ảnh của hồ sơ trình duyệt thử nghiệm; sau triển khai phải kiểm tra lại ảnh thực tế trên domain.
- Hồ sơ trình duyệt thử nghiệm mới, không đăng nhập: điểm ban đầu 100, mở khóa bài còn 90, trả lời đúng quiz trở lại 100; tải lại không cộng thưởng lần hai. Không dùng tài khoản hoặc số dư thật của chủ dự án.
- Bài xuất hiện ở Blog, chuyên mục Nghiên cứu thị trường & Insight, bộ lọc Hướng dẫn thực hành và tìm kiếm theo Phỏng vấn khách hàng. Dữ liệu quiz HTTP khớp nội dung đã tích hợp.
- Đã xem ảnh chụp desktop, mobile, quiz và banner WebP cuối cùng.

## Xuất bản

Codex tự commit/push main, theo dõi Actions và xác minh URL bài, banner, quiz, sitemap và bundle thực tế sau triển khai. Không đưa assets/ và docs/blog-review/ vào commit.
