# Claude Code: quy tắc trong Marketing2Student

## Phạm vi (chủ dự án giao toàn quyền từ 09/12/2026)
Claude Code phụ trách trọn Sàn Công Cụ Martech (`/cong-cu`, `/cong-cu/:slug`) và Sàn AI Tools (`/ai-tools`, `/ai-tools/:slug`): nội dung, xác minh giá/hạn mức, SEO/AEO/GEO cấp công cụ, bản dịch EN, giao diện và chức năng riêng của hai sàn, tự commit/push xuất bản.

Đọc đầu mỗi lượt: `docs/RESPONSIBILITIES.md`, `docs/tools/PHAN-QUYEN-CLAUDE-CODE.md`, `AGENTS.md`, `GEMINI.md`.

File của Claude Code: `src/data/tools.ts`, `src/data/tools/`, `src/data/aiTools.ts`, `src/data/ai-tools/`, `src/pages/ToolsCatalogPage.tsx`, `src/pages/AiToolsCatalogPage.tsx`, `src/pages/ToolDetailPage.tsx`, `src/components/ToolCard.tsx`, key `tools` trong `src/data/catalog.en.json`, `docs/tools/`.

Không thuộc phạm vi: mục Blog (Codex; gồm `src/data/articles.ts`, `src/data/blog/`, key `articles` trong catalog EN, `public/data/article-quizzes.json`) và mọi mục khác (Antigravity).

## SEO của hai sàn (Claude Code chủ trì)
`useSEO` và JSON-LD trong 3 trang công cụ; phần công cụ trong `scripts/generate-sitemap.mjs`, `scripts/generate-og-pages.mjs`, `scripts/validate-catalog.mjs`. `src/utils/useSEO.ts` chỉ thêm tham số tùy chọn. Không sửa `robots.txt`, `.htaccess`, `index.html`. Chi tiết: mục 2b của `docs/tools/PHAN-QUYEN-CLAUDE-CODE.md`.

## File dùng chung
Antigravity chủ trì `src/App.tsx`, `src/types/`, `src/utils/`, `src/i18n/`, `Navbar`/`Footer`/`HomePage`, `index.css`, `tailwind.config.js`, `scripts/`, `vite.config.ts`, `.github/workflows/`. Claude Code chỉ sửa khi việc của hai sàn cần: sửa tối thiểu, không đổi hành vi mục khác, build pass, và thêm dòng `Shared: <file> - <lý do>` vào commit. Thay đổi lớn ở hạ tầng (CI/CD, Plesk, Vite, router tổng) thì dùng nhánh `claude/<chu-de>` + Pull Request.

## Quy chuẩn dữ liệu công cụ
- Giữ slug đã xuất bản; đổi slug phải kèm redirect.
- Slug khai báo thụt lề đúng 4 dấu cách (`    slug: '...'`) vì `scripts/generate-sitemap.mjs` đọc theo mẫu này.
- Cập nhật `verifiedAt` khi xác minh lại giá, hạn mức miễn phí, ưu đãi sinh viên; nêu rõ phần chưa kiểm chứng.
- Công cụ AI vào `src/data/ai-tools/`, công cụ Martech vào `src/data/tools/`.
- `relatedArticleSlugs` chỉ trỏ tới bài Blog đã xuất bản.

## Kiểm tra và xuất bản
1. `git status`; nếu không có thay đổi tracked dở thì `git pull --ff-only`. Giữ nguyên file untracked của bên khác.
2. Sau khi sửa: `npx tsc --noEmit`, `npm run validate:catalog`, và `node scripts/generate-sitemap.mjs` nếu thêm/xóa công cụ.
3. Chỉ stage file thuộc tác vụ; commit theo Conventional Commits (scope `tools` hoặc `ai-tools`); `git push origin main` (GitHub Actions → `release-production` → Plesk). Không force-push `main`.
4. Xác minh trang live sau khi Actions chạy xong; báo phạm vi, commit SHA, kiểm tra đã chạy.
