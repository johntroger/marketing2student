# Quy tắc Triển khai & Đồng bộ Tự động (Marketing2Student)

## Phối hợp Antigravity, Codex và Claude Code

**Từ 09/12/2026:** Claude Code có toàn quyền với Sàn Công Cụ Martech (`/cong-cu`) và Sàn AI Tools (`/ai-tools`), gồm `src/data/tools.ts`, `src/data/tools/`, `src/data/aiTools.ts`, `src/data/ai-tools/`, `ToolsCatalogPage.tsx`, `AiToolsCatalogPage.tsx`, `ToolDetailPage.tsx`, `ToolCard.tsx` và key `tools` trong `catalog.en.json`, cùng SEO của hai sàn (phần công cụ trong `scripts/generate-sitemap.mjs`, `scripts/generate-og-pages.mjs`, `scripts/validate-catalog.mjs`). Antigravity không tự sửa các file này, trừ khi refactor nền tảng buộc phải sửa tối thiểu để build không lỗi (ghi rõ trong commit). Claude Code có thể sửa tối thiểu file dùng chung khi việc của hai sàn cần, kèm dòng `Shared: <file> - <lý do>` trong commit; Antigravity xem dòng này khi pull. Chi tiết: `docs/tools/PHAN-QUYEN-CLAUDE-CODE.md`.

Đọc `docs/RESPONSIBILITIES.md` và `AGENTS.md` ở đầu lượt; đọc thêm `docs/BLOG_WORKFLOW.md` khi làm Blog. `docs/RESPONSIBILITIES.md` là thông báo phân công chung do chủ dự án yêu cầu lưu để áp dụng lâu dài.

Với bài Blog mới, Codex bổ sung metadata EN (`title`, `excerpt`) chỉ tại key slug mới trong `src/data/catalog.en.json` → `articles` và quiz đủ VI/EN trong `public/data/article-quizzes.json`, cập nhật `count`/`generatedAt`, commit/push cùng lô bài và xác minh cả VI/EN. Không sửa bài cũ, `tools`, `books` hoặc schema của catalog EN; Antigravity quản lý các phần đó và toàn bộ `src/i18n/`. Chi tiết kiểm tra và xử lý Git nằm trong `docs/BLOG_WORKFLOW.md`.

Từ 13/12/2026, Codex phụ trách tạo nội dung **Tin tức Marketing** (`/tin-tuc-marketing`) theo `content/TIN_MARKETING_SPEC.md` cho các kỳ ngày, tuần, tháng, năm. Codex kiểm chứng nguồn, viết bản Việt và Anh, chuẩn bị số liệu, biểu đồ, FAQ và quiz, kiểm tra gói bản tin, tự commit/push và xác minh xuất bản. Mỗi kỳ có cả tin Việt Nam và tin quốc tế nổi bật. Antigravity phụ trách giao diện, chức năng và hạ tầng.

Codex tự thực hiện trọn quy trình bài thuộc mục Blog (`https://marketing2student.com/blog`) và ảnh của các bài đó, gồm phân loại, metadata, tích hợp dữ liệu, kiểm tra, commit/push và xác minh xuất bản; không chuyển phần này cho Antigravity. Bài viết và nội dung tại **các mục ngoài Blog, Tin tức Marketing và hai sàn của Claude Code** vẫn do Antigravity viết, tích hợp và tự commit/push. Antigravity đồng thời phụ trách code nền tảng, giao diện, chức năng và hạ tầng; không cần đăng hay commit hộ bài Blog. Ranh giới theo khu vực xuất bản: bài hướng dẫn AI trong Blog thuộc Codex, còn trang công cụ AI tại sàn AI tools thuộc Claude Code. Chỉ phối hợp thêm khi có phụ thuộc kỹ thuật cụ thể hoặc chủ dự án thay đổi phân công. Việc pull commit chỉ là đồng bộ; tránh sửa đồng thời các file dùng chung và không yêu cầu chủ dự án nhắc lại phân công sau mỗi lô.

Sau khi hoàn tất mọi thay đổi mã nguồn hoặc dữ liệu (bài viết, công cụ, cấu hình SEO/sitemap) trong dự án `Marketing2student`:

1. **Kiểm tra trước khi đẩy code**:
   - Chạy `npx tsc --noEmit` (và `node scripts/generate-sitemap.mjs` nếu có thay đổi bài viết/công cụ/chuyên mục) để đảm bảo không có lỗi TypeScript và `public/sitemap.xml` luôn mới nhất.
   - **Kiểm tra chuẩn 3 ngôn ngữ (`vi` / `en` / `zh`, áp dụng bắt buộc từ 20/12/2026)**: mọi nội dung, trang, thành phần UI, metadata SEO/JSON-LD, quiz và dữ liệu mới tạo ra phải có đủ cả 3 bản Tiếng Việt (`vi`), Tiếng Anh (`en` — tuyệt đối chỉ tiếng Anh, không rò rỉ VI/ZH) và Tiếng Trung giản thể (`zh` — có thể kèm thuật ngữ tiếng Anh, tuyệt đối không rò rỉ VI). Xem chi tiết tại `docs/RESPONSIBILITIES.md`.
   - Đảm bảo không còn thư mục `dist/` hoặc tệp tạm trước khi commit.

2. **Tự động Commit & Push lên `origin/main` để đồng bộ sang Plesk**:
   - Không dừng lại hỏi xác nhận "có muốn đồng bộ/push không" sau khi đã hoàn thành tác vụ chỉnh sửa được yêu cầu.
   - Chủ động `git add` đúng các tệp đã thay đổi thuộc phạm vi tác vụ, tạo commit với thông điệp rõ ràng (theo chuẩn Conventional Commits), và chạy `git push origin main` ngay lập tức để GitHub Actions (`.github/workflows/deploy-plesk.yml`) tự động build sang nhánh `release-production` và kích hoạt webhook cập nhật lên Plesk (`marketing2student.com`).
   - Chỉ bỏ qua bước push nếu người dùng yêu cầu rõ ràng là "chỉ sửa local, chưa đẩy lên mạng" hoặc khi kiểm tra `typecheck` bị lỗi.
