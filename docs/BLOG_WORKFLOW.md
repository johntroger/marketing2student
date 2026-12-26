# Quy trình Blog: Codex và Antigravity

Phân công cố định nằm trong `docs/RESPONSIBILITIES.md`. Codex chỉ phụ trách bài thuộc mục Blog tại `https://marketing2student.com/blog`, tự thực hiện đến khi commit/push và xác minh xuất bản. Bài viết/nội dung tại mọi mục ngoài Blog vẫn do Antigravity phụ trách, cùng với code nền tảng. Chỉ phối hợp thêm khi có yêu cầu kỹ thuật cụ thể. Không mặc định giao Antigravity đăng bài Blog hoặc yêu cầu chủ dự án chuyển tin sau mỗi lô.

## Phạm vi và nguồn dữ liệu

- Website hiện tại là React/Vite. Không xuất bản qua WordPress.
- Codex: nghiên cứu, viết/biên tập, kiểm chứng nguồn trong phạm vi được giao, tạo ảnh, phân loại, metadata, liên kết nội bộ, tự tích hợp dữ liệu, kiểm tra, commit/push và xác minh website sau khi xuất bản.
- Antigravity: viết và quản lý nội dung tại các mục ngoài Blog; phụ trách giao diện, thành phần React, chức năng, schema và hạ tầng triển khai. Codex chỉ nêu yêu cầu hỗ trợ khi có phụ thuộc kỹ thuật thực tế; phần bài Blog vẫn do Codex thực hiện.
- Nội dung bài mới: một module TypeScript cho mỗi bài trong `src/data/blog/`, xuất đối tượng đúng kiểu `Article` từ `src/types/index.ts`.
- Website và sitemap chỉ nhận bài đã đăng ký trong mảng `articles` và có trạng thái xuất bản hợp lệ. Khai báo `publicationStatus: 'draft'` hoặc `'archived'` để loại khỏi danh sách xuất bản; nếu bỏ trống thì mặc định là `'published'`.
- Danh sách dùng cho website: import bài mới trong `src/data/articles.ts`, rồi thêm vào mảng `articles`. Giữ thứ tự bài mới trước để sidebar và điều hướng nhất quán.
- Ảnh đã xuất bản: `public/images/blog/<slug>.webp`. Dùng URL HTTPS tuyệt đối của domain trong `featuredImage` để metadata chia sẻ cũng có URL đầy đủ.
- `scripts/generate-sitemap.mjs` đọc bài inline và các module Blog được đăng ký trực tiếp trong `src/data/articles.ts`. Khai báo `slug` và `publicationStatus` bằng chuỗi trực tiếp, không tính động, để tương thích bộ trích xuất sitemap hiện tại.

## Quy ước nội dung

- Cơ cấu bài mới được chủ dự án chốt ngày 01/12/2026: mỗi lô 10 bài gồm 5 AI Marketing, 3 Digital Marketing và 2 Marketing khác. Mỗi bài tính vào một nhóm theo trọng tâm để tránh đếm trùng; chuyên mục đăng vẫn lấy từ 10 chuyên mục chuẩn.
- Ưu tiên nghiên cứu tạp chí Q1 có toàn văn open access. Ghi hệ thống xếp hạng, năm và ngành đối chiếu; không mặc định xếp hạng tham chiếu là xếp hạng năm công bố. Đặt DOI và link toàn văn miễn phí cạnh tài liệu tham khảo. Khi dùng bản tác giả công bố miễn phí, nêu đúng phiên bản và phân biệt với OA chính thức; không tự gán giấy phép tái sử dụng. Đọc phương pháp, kết quả và giới hạn; tách nhận định nghiên cứu khỏi ứng dụng và dữ liệu giả định do người viết xây dựng.
- Mỗi bài giải quyết một câu hỏi cụ thể cho sinh viên hoặc người mới làm Marketing; rà bài hiện có để tránh trùng chủ đề.
- Tách rõ thông tin có nguồn, diễn giải của người viết và tình huống giả định. Không bịa số liệu, trích dẫn, trải nghiệm hoặc kết quả chiến dịch.
- Đặt nguồn gần nhận định; ưu tiên tài liệu chính thức và nghiên cứu gốc. Có thể thêm bài tập và liên kết đến bài/công cụ liên quan.
- Không tự ghi tác giả đã kiểm duyệt hoặc dùng trải nghiệm ngôi thứ nhất của chủ website. Mặc định bài thử dùng tác giả `Marketing2Student`; đổi tên tác giả khi chủ dự án yêu cầu.
- `hasAcademicCitation` chỉ bật khi bài thực sự dẫn nghiên cứu học thuật; tài liệu hướng dẫn sản phẩm không được tính là nghiên cứu học thuật.
- `id` và `slug` phải duy nhất. Giữ `wpId` đã có như thông tin di sản; việc sắp xếp mới nhất dùng ngày đăng qua `src/utils/blog.ts`, không dùng `wpId` để thay ngày đăng. Không gọi API WordPress.
- Ngày đăng/sửa theo thời điểm thực tế ở Việt Nam. Giữ ngày đăng cũ khi chuẩn hóa metadata; ghi `modifiedAt` theo ngày chỉnh sửa thực tế. Banner ưu tiên 16:9, WebP; đặt `coverAlt` mô tả ảnh bìa, alt riêng trong nội dung nếu có ảnh thân bài.
- Mười chuyên mục và năm dạng bài lấy từ `src/data/categories.ts`. Khi chuyển bài, cập nhật đồng thời `categorySlug` và `category` theo đúng nguồn này, giữ nguyên slug bài. `articleFormat` là trường phân loại dạng bài; `topic` được giữ để tương thích dữ liệu/liên kết cũ.
- `sourceUrl` là liên kết tới nguồn của bài. Chỉ điền `sourceVerifiedAt` khi thực sự kiểm tra nguồn; việc chép URL DOI từ nội dung cũ không được coi là xác minh. Chỉ ghi `editor` khi có thông tin người biên tập phù hợp.
- Thực hiện từng lô 10 bài. Phân biệt lô chuẩn hóa cấu trúc/metadata với lô biên tập nội dung; báo rõ các phần đã và chưa kiểm tra, không tự mở rộng sang lô tiếp theo.
- Lưu prompt và thông tin ảnh trong `docs/blog-assets/` để tái tạo; đây không phải nội dung hiển thị cho độc giả.

## Banner Blog: SEO, dung lượng và chất lượng

- Trong mỗi lô, thay đổi phong cách, góc nhìn, bố cục và bảng màu theo chủ đề. Tránh lặp cảnh ngồi trước laptop. Giữ logo VNeconomics gốc và kiểm tra độ rõ trên thẻ điện thoại.

- Banner phải bám sát chủ đề bài, có điểm nhấn rõ và vẫn dễ nhận diện ở kích thước thẻ Blog trên điện thoại. Không nhồi từ khóa hoặc đưa quá nhiều chữ nhỏ vào ảnh; thông tin thiết yếu vẫn phải có trong nội dung HTML.
- Tên file dùng slug mô tả, chữ thường không dấu, phân cách bằng dấu gạch ngang. Điền `coverAlt` mô tả đúng hình ảnh, tự nhiên và phù hợp ngữ cảnh bài; không lặp từ khóa. `featuredImage` trỏ đúng file qua URL HTTPS tuyệt đối để dùng cho SEO và chia sẻ.
- Ưu tiên WebP theo quy ước hiện tại. Có thể cân nhắc AVIF hoặc định dạng khác nếu giảm dung lượng mà giữ chất lượng và đã kiểm tra khả năng hiển thị cùng ảnh xem trước khi chia sẻ; cập nhật phần mở rộng và mọi tham chiếu tương ứng. Tránh dùng PNG cho banner ảnh chụp thông thường nếu không có nhu cầu đặc biệt.
- Mốc xuất ban đầu: tỷ lệ 16:9, khoảng 1200 × 675 px; điều chỉnh theo chi tiết và kích thước hiển thị thực tế. Mục tiêu dung lượng mỗi banner là 100–200 KB; nếu vượt 300 KB, cần thử tối ưu lại và ghi rõ lý do giữ file lớn trong hồ sơ ảnh. Đây là ngân sách nội bộ, không phải ngưỡng xếp hạng SEO; không ép ảnh đơn giản đạt dung lượng tối thiểu.
- So sánh bản xuất sau nén ở kích thước gốc và kích thước hiển thị trên máy tính/điện thoại: chữ (nếu có) phải đọc được, chủ thể rõ, không vỡ hình, nhòe hoặc xuất hiện lỗi nén rõ rệt. Chọn chất lượng nén theo từng ảnh; không giảm chất lượng chỉ để đạt chỉ tiêu KB.
- Ghi định dạng, kích thước pixel, dung lượng cuối và kết quả kiểm tra vào `docs/blog-assets/` cùng prompt/thông tin nguồn. Trước khi xuất bản, kiểm tra file tồn tại, URL ảnh tải được và banner hiển thị đúng trên bài lẫn danh sách Blog.

## Metadata tiếng Anh cho bài Blog mới (bắt buộc)

- Sau khi tích hợp bài tiếng Việt, chỉ thêm key slug bài mới vào object `articles` trong `src/data/catalog.en.json`, gồm `title` tiếng Anh tự nhiên, súc tích và `excerpt` tiếng Anh 1–2 câu đúng nội dung bài, dùng cho thẻ danh sách và Executive Summary. Có thể cập nhật `generatedAt` đầu file theo ISO 8601.
- Không sửa, xóa hoặc format lại các key bài cũ trong `articles`, các phần `tools`, `books` hay schema. Chỉ thêm/sửa key bài mới thuộc lô đang làm.
- Không cần dịch toàn văn HTML: chế độ EN của trang chi tiết dùng `title`/`excerpt` tiếng Anh và nút “Translate Full Article with Personal AI”. Hệ thống `src/i18n/` tự dịch tên chuyên mục, dạng bài, `readTime` và vai trò tác giả; Codex dùng đúng `categorySlug`/`articleFormat` chuẩn và không sửa `src/i18n/`.
- Ví dụ cấu trúc bên trong `articles`:

```json
"<slug-bai-moi>": {
  "title": "Concise, natural English title matching the Vietnamese article",
  "excerpt": "One or two sentences summarizing the article in English."
}
```

## Quiz VNE Points song ngữ cho bài Blog mới

- Trang chi tiết Blog dùng `<VneUnlockGate>` với mức mở khóa 10 VNE Points và `<ArticleQuizBox>` cuối bài để người đọc trả lời câu hỏi tóm tắt, nhận lại +10 VNE Points. Dữ liệu quiz nằm trong `public/data/article-quizzes.json`.
- Sau khi tạo bài và đăng ký trong `src/data/articles.ts` / `src/data/blog/`, Codex tạo luôn một quiz đọc hiểu/tóm tắt bám sát bài và thêm vào mảng `items` của file JSON. Không bịa chi tiết ngoài bài; câu hỏi có một đáp án đúng rõ ràng, phương án nhiễu hợp lý và giải thích ngắn gọn có căn cứ trong bài.
- Mỗi item có `slug`, `categorySlug`, `title` tiếng Việt khớp chính xác bài đã tích hợp; bắt buộc có cả `quiz.vi` và `quiz.en`. Mỗi ngôn ngữ gồm `prompt`, `options` (đúng 4 phương án), `correctIndex` (số nguyên từ 0 đến 3, tính từ 0) và `explanation`. Có thể thêm `diagnosticTag`, ví dụ `sai-lech-do-luong` hoặc `nham-lan-khai-niem`. Bản EN phải giữ đúng ý câu hỏi, đáp án và giải thích của bản VI; khi giữ cùng thứ tự phương án, dùng cùng `correctIndex`.
- Cập nhật `count` ở đầu file bằng độ dài thực tế của `items`; cập nhật `generatedAt` bằng thời điểm cập nhật thực tế theo ISO 8601. Giữ nguyên quiz hiện có ngoài phạm vi bài đang làm, tránh trùng `slug`.
- Trước khi xuất bản, kiểm tra JSON hợp lệ, số lượng, slug duy nhất, metadata khớp bài, đủ cả VI/EN với 4 phương án mỗi bản, chỉ số đáp án hợp lệ và nội dung đáp án/giải thích đúng với bài. Khi xem bài ở cả hai chế độ VI/EN, kiểm tra quiz cuối bài lấy đúng dữ liệu.
- Khi commit/push bài Blog mới, luôn đưa `public/data/article-quizzes.json` vào cùng lô với module bài và đăng ký bài để bài lên website có ngay quiz +10 VNE Points. Sau triển khai, xác minh dữ liệu quiz của bài mới đã có trên website. Không tự thay đổi cơ chế điểm hoặc các component nền tảng.

## Tránh xung đột khi cùng làm việc

1. Trước khi sửa mỗi lô, đọc `git status`, thông báo phạm vi file đang làm và chạy `git pull --ff-only origin main`. Giữ nguyên file untracked và thay đổi ngoài Blog; nếu chúng ngăn pull, xác định phần bị chặn, không reset/stash/ghi đè để ép đồng bộ.
2. Không đồng thời sửa `src/data/articles.ts`, `scripts/generate-sitemap.mjs` hoặc `public/sitemap.xml`. Các module bài và ảnh riêng có thể chuẩn bị độc lập.
3. Nếu cùng một checkout có thay đổi chưa commit của công cụ khác, giữ nguyên và chỉ stage file/hunk của tác vụ mình. Không reset, stash hoặc ghi đè phần của bên kia.
4. Nếu khác checkout/máy: lấy thay đổi mới bằng `git pull --ff-only` khi working tree sạch trước khi tích hợp; nếu nhánh đã tách, xử lý hợp nhất rõ ràng, không force-push `main`.
5. Trong cùng checkout, tuần tự hóa bước build, sinh sitemap, commit và push. Dù viết ở file riêng, hai công cụ không cùng điều khiển Git index/HEAD.
6. Báo kết quả bằng commit SHA, danh sách file, URL bài, URL pipeline, kết quả kiểm tra và phần còn vướng. Chỉ bàn giao thêm khi công cụ còn lại cần xử lý một phần việc cụ thể. Đọc commit mới khi tiếp tục làm trên checkout khác; pull commit không phải nhận việc đăng bài.

## Kiểm tra và xuất bản

Trước khi push, đối chiếu `publishedArticles` trong `src/data/catalogStats.json` với số bài đã xuất bản từ bước tạo sitemap. Chỉ cập nhật trường Blog, giữ nguyên các mục khác. Chạy `npm test -- src/utils/__tests__/contentSplit.test.ts` vì CI kiểm tra bộ đếm trước bước build.

1. Kiểm tra slug, id và khóa sắp xếp không trùng; chuyên mục/chủ đề hợp lệ; nguồn, ngày, đường dẫn ảnh và liên kết nội bộ đúng.
2. Chạy `npx tsc --noEmit` (bắt buộc 0 lỗi) và `node scripts/generate-sitemap.mjs`, hoặc `npm run build` để kiểm tra build và sinh sitemap. Kiểm tra URL mới có trong sitemap và URL cũ không bị mất.
3. Xem bài và danh sách Blog ở màn hình máy tính/điện thoại, cả VI và EN; kiểm tra ảnh, bảng, metadata EN, quiz song ngữ và lỗi hiển thị.
4. Xóa thư mục `dist/` do chính lượt build này tạo sau kiểm tra. Không xóa artifact hoặc file đang làm của bên khác.
5. Chỉ stage file/hunk của lô Blog: module trong `src/data/blog/`, `src/data/articles.ts`, ảnh trong `public/images/blog/`, hồ sơ trong `docs/blog-assets/` (và hồ sơ biên tập nếu có), `src/data/catalog.en.json`, `public/data/article-quizzes.json`, `public/sitemap.xml`. Metadata EN và quiz VI/EN phải đi cùng commit bài mới. Commit theo Conventional Commits (`feat(blog): ...`) và tự `git push origin main` theo `GEMINI.md`. Nếu push bị từ chối vì remote có commit mới, chạy `git pull --rebase origin main`, kiểm tra lại `npx tsc --noEmit` rồi push; tuyệt đối không force-push. Không reset/stash/ghi đè thay đổi ngoài phạm vi để thực hiện rebase. Với yêu cầu chỉ soạn nháp, giữ nháp local.
6. Theo dõi GitHub Actions `deploy-plesk.yml` đến khi hoàn tất. Xác nhận URL bài trên `https://marketing2student.com` ở cả VI/EN, ảnh, metadata EN, quiz song ngữ, sitemap và bundle thực tế đã cập nhật. Pipeline thành công chưa đủ chứng minh Plesk đã đồng bộ.
7. Nếu website chưa cập nhật, tiếp tục kiểm tra webhook/deployment; báo chính xác bước bị chặn, không gọi bài là đã đăng thành công.

## Bài thử đầu tiên

- Slug: `search-console-hien-thi-tang-luot-nhap-giam`.
- Module: `src/data/blog/searchConsoleCtr.ts`.
- Ảnh: `public/images/blog/search-console-hien-thi-tang-luot-nhap-giam.webp`.
- Nguồn: tài liệu chính thức Google Search Console và Google Search Central, kiểm tra ngày 26/11/2026.
- Điều chỉnh tích hợp: sitemap nhận thêm module Blog để bài mới không bị bỏ sót.
- Kiểm tra local: TypeScript/build đạt; bài, banner, canonical, Open Graph, Article schema và điều hướng từ Blog đạt ở viewport 1440 px và 390 px; sitemap tăng từ 646 lên 647 URL, không mất URL cũ.
- Ghi nhận để Antigravity xử lý riêng: thanh điều hướng trên viewport 390 px làm trang có chiều rộng cuộn 448 px. Trang `/gioi-thieu` có cùng hiện tượng; vùng nội dung bài mới không tràn và không làm tăng chiều rộng trang. Không sửa Navbar trong lượt đăng bài này.
