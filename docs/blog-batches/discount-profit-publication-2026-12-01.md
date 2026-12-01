# Bài Blog mới: Giảm giá và lợi nhuận

Ngày: 01/12/2026. Nền code lúc bắt đầu: 123e228. Phạm vi: một bài Blog mới, banner logo, metadata EN và quiz VI/EN; không sửa code nền tảng.

- ID 122, wpId 29702; slug: giam-gia-20-phan-tram-ban-them-bao-nhieu-giu-loi-nhuan.
- Tiêu đề VI: Giảm giá 20%: phải bán thêm bao nhiêu để giữ lợi nhuận?
- Tiêu đề EN: A 20% Discount: How Much More Must You Sell to Preserve Profit?
- Chuyên mục: Sản phẩm, Giá & Phân phối; dạng Hướng dẫn thực hành; tác giả Marketing2Student.
- Module src/data/blog/discountProfit.ts được đăng ký đầu danh sách articles.ts. Bài trước và dữ liệu ngoài Blog giữ nguyên.
- Banner public/images/blog/giam-gia-20-phan-tram-ban-them-bao-nhieu-giu-loi-nhuan.webp: 1600 × 900, 132.100 byte, có logo VNeconomics theo ảnh chủ dự án cung cấp. Tạo bằng built-in image_gen; prompt tại docs/blog-assets/discount-profit-banner.json. Chừa khoảng trống trên cùng cho badge giao diện.
- Chỉ thêm key slug mới với title/excerpt trong articles của src/data/catalog.en.json. Đã so sánh byte sau khi bỏ block mới: phần cũ không đổi, không format lại tools/books/schema hay các bài cũ. Không sửa src/i18n/.
- Quiz public/data/article-quizzes.json: thêm một item với đủ quiz.vi và quiz.en, bốn phương án mỗi bản, cùng correctIndex 1. Giữ nguyên các item cũ, count 121 → 122 và generatedAt cập nhật thực tế.

## Nguồn và nội dung

Đã mở/đọc hai mục giáo trình OpenStax ngày 01/12/2026:

1. [3.1 Contribution Margin](https://openstax.org/books/principles-managerial-accounting/pages/3-1-explain-contribution-margin-and-calculate-contribution-margin-per-unit-contribution-margin-ratio-and-total-contribution-margin): giá bán trừ biến phí, phần đóng góp cho định phí và lợi nhuận.
2. [3.3 Break-Even Sensitivity Analysis](https://openstax.org/books/principles-managerial-accounting/pages/3-3-perform-break-even-sensitivity-analysis-for-a-single-product-under-changing-business-situations): phân tích khi giá, sản lượng và chi phí thay đổi.

Bài diễn giải kiến thức nền và dùng ví dụ do Marketing2Student xây dựng. Không sao chép ví dụ giáo trình, không bịa kết quả doanh nghiệp, khảo sát hoặc dự báo nhu cầu. hasAcademicCitation: false; sourceVerifiedAt: 2026-12-01 phản ánh nguồn đã đọc trong lượt này. URL SBA thử tra cứu chuyển về trang tổng hợp nên không dùng làm nguồn bài.

Toàn bộ giá, số lượng và chi phí là giả định được ghi rõ. Ví dụ một sản phẩm, một kỳ, giảm giá cho toàn bộ sản phẩm bán trong kỳ, biến phí không đổi, định phí giữ nguyên trừ khoản phát sinh đã nêu. Phân biệt lợi nhuận mô hình trước thuế thu nhập với doanh thu/lãi ròng; không suy diễn số lượng cần bán thành dự báo sức mua.

Đã kiểm tra bằng phép tính độc lập: lợi nhuận gốc 3.000.000 đồng; mức giảm 10% cần 134 sản phẩm, 20% cần 200, 30% cần 400; mức 40% có số dư đảm phí bằng 0 nên không đạt mục tiêu bằng tăng số lượng. Bán 150 sản phẩm sau giảm 20% tạo doanh thu 12.000.000 nhưng lợi nhuận mô hình 2.000.000. Hòa vốn ở 50 sản phẩm khác với giữ lợi nhuận ở 200. Thêm quảng bá cố định 600.000 đồng: giảm 10% cần 154, giảm 20% cần 230 sản phẩm. Đây là các số của mô hình, không phải quy tắc chung cho mọi đợt giảm giá.

## Kiểm tra trước xuất bản

- TypeScript và build đạt. Sitemap trong commit Blog giữ 752 → 753 URL; chỉ thêm URL bài mới, không mất URL cũ. Lượt build cuối phát hiện thêm 8 URL case study từ file ngoài Blog chưa commit trong workspace; đã giữ nguyên nguồn đó và chỉ lấy node URL bài mới để ghép vào sitemap nền HEAD, không đưa 8 URL ngoài lô vào commit Blog. 122 bài Blog được đăng ký.
- Các bài cũ, quiz cũ và phần cũ của catalog EN giữ nguyên; ID/slug duy nhất, liên kết nội bộ khớp bài hiện có.
- Kiểm tra VI/EN bằng Edge tại viewport 1440 × 1000 và 390 × 844: tiêu đề, catalog, ảnh, canonical, Open Graph, Executive Summary EN, quiz đúng ngôn ngữ và không tràn ngang.
- EN dùng title/excerpt và quiz tiếng Anh; thân bài đầy đủ vẫn là tiếng Việt. Kiểm tra có nút Translate Full Article with Personal AI, không nhấn dịch hoặc sử dụng khóa API của người dùng.
- Hồ sơ trình duyệt thử nghiệm mới không đăng nhập cho mỗi ngôn ngữ: 100 điểm ban đầu → 90 khi mở khóa → 100 sau đáp án đúng. Tải lại không cộng lặp. Không dùng tài khoản hoặc số dư thật của chủ dự án.
- Bài xuất hiện ở Blog, chuyên mục Sản phẩm và bộ lọc Hướng dẫn thực hành trong cả VI/EN. Đã xem ảnh chụp desktop, mobile, quiz và bảng. Ô cuối bảng được rút gọn thành Không đạt để tránh một hàng quá dài trên điện thoại; phần giải thích giữ ở đoạn dưới bảng.
- Trước khi xuất bản, ảnh mới ở URL production được map về file local trong hồ sơ trình duyệt thử nghiệm. Sau triển khai phải xác minh lại ảnh thật trên domain và checksum.

## Lỗi nền tảng EN đã có trước bài mới — cần Antigravity xử lý

Không tính đây là lỗi dữ liệu bài mới; không tự sửa file nền tảng trong lô Blog.

- Local, mở thẳng URL bài mới với ?lang=en trong hồ sơ mới: html lang=en, catalog.en.json trả 200 nhưng H1 vẫn tiếng Việt. Chuyển VI → EN bằng nút giao diện sau khi catalog đã tải thì H1, excerpt, alt và metadata EN đúng.
- Đã đối chiếu trên production trước khi đẩy bài mới: mở https://marketing2student.com/phong-van-khach-hang-5-cau-hoi-tim-insight?lang=en trong hồ sơ mới cũng có html lang=en nhưng H1 tiếng Việt. Vì vậy vấn đề tồn tại ở bài cũ và code đang chạy.
- Điểm cần rà: ArticleDetailPage.tsx memo hóa localizeArticle theo rawArticle/lang. LanguageContext phát lại context khi catalogRev đổi, nhưng memo trang không phụ thuộc vào trạng thái catalog đã tải nên không tính lại khi lang vẫn en. Cần cơ chế cập nhật sau catalog-loaded cho trang và các danh sách có memo tương tự; việc thay đổi src/i18n/ thuộc Antigravity.
- Tiêu chí nghiệm thu: hồ sơ mới mở trực tiếp ?lang=en, không cần nhấn chuyển ngôn ngữ, vẫn hiện H1/excerpt/metadata/card EN đúng khi catalog tải xong; tải lại giữ EN. Quiz VI/EN và cơ chế điểm tiếp tục hoạt động.
- Các lượt kiểm tra EN thành công của lô này dùng thao tác UI chuyển VI → EN sau khi catalog sẵn sàng. Không dùng kết quả đó để tuyên bố đã sửa hoặc vượt qua kiểm tra cold-load EN. Hồ sơ này chỉ ghi nhận yêu cầu kỹ thuật, chưa phải đã gửi tin hoặc nhận xác nhận từ Antigravity.

## Xuất bản

Codex tự commit/push main, theo dõi Actions, xác minh bài, ảnh, sitemap, quiz song ngữ và dữ liệu EN thực tế. Giữ nguyên thay đổi ngoài Blog đang có tại src/types/index.ts và nguồn case study chưa commit; không stage cùng bài. Giữ nguyên assets/ và docs/blog-review/.
