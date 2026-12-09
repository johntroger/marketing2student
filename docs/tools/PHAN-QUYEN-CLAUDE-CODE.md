# Thông báo phân quyền: Claude Code phụ trách /cong-cu và /ai-tools

**Gửi:** Antigravity (đồng gửi Codex để biết)
**Áp dụng:** Dự án Marketing2Student (`github.com/johntroger/marketing2student`, checkout `C:\Projects\Marketing2student`) từ ngày 09/12/2026 cho các lượt làm việc tiếp theo.
**Quyết định của chủ dự án (Tung Tran):** Kể từ hôm nay, **Claude Code** phụ trách trọn vẹn hai sàn **Sàn Công Cụ Martech** (`/cong-cu`, `/cong-cu/:slug`) và **Sàn AI Tools** (`/ai-tools`, `/ai-tools/:slug`), gồm cả nội dung lẫn code riêng của hai sàn. Thông báo này **thay thế** dòng trong `docs/RESPONSIBILITIES.md` đang ghi "Nội dung giới thiệu/review công cụ tại `/cong-cu`, `/ai-tools` ... thuộc Antigravity". Phân công của Codex (mục Blog) giữ nguyên. Chủ dự án cho Claude Code **toàn quyền** với hai sàn này: tự quyết nội dung, giao diện, chức năng và tự commit/push xuất bản, kể cả sửa file dùng chung khi việc của hai sàn cần (xem mục 3).

## 1. Tóm tắt ba bên

| Bên | Phụ trách |
|---|---|
| **Claude Code** | Sàn Công Cụ Martech (325+ công cụ, 11 nhóm) và Sàn AI Tools (191+ công cụ, 9 chuyên mục): dữ liệu, bài review, xác minh giá/hạn mức, SEO/AEO/GEO cấp công cụ, bản dịch EN của công cụ, giao diện và logic riêng của trang danh mục và trang chi tiết công cụ. |
| **Antigravity** | Mọi mục còn lại ngoài Blog và ngoài hai sàn trên (Trang chủ, Case Study, Thư viện sách, Practice Arena, AI Lab, Lab Ngân sách, Web3 Hub, Dự án sinh viên, Giới thiệu, Admin...), cùng **code nền tảng dùng chung**: định tuyến, layout, Navbar/Footer, style toàn cục, i18n, Firebase/VNE Points/Web3, cơ chế SEO, script build, CI/CD, triển khai Plesk. |
| **Codex** | Không đổi: chỉ mục Blog theo `docs/RESPONSIBILITIES.md` và `docs/BLOG_WORKFLOW.md`. |

Ranh giới tính theo **khu vực xuất bản**, không theo chủ đề: bài hướng dẫn AI đăng trong Blog vẫn thuộc Codex; trang một công cụ AI trên `/ai-tools/:slug` thuộc Claude Code; khu AI Lab (`AILabPage`) vẫn thuộc Antigravity.

## 2. File do Claude Code chủ trì (Antigravity không tự sửa)

- **Dữ liệu Martech:** `src/data/tools.ts` (gồm `toolCategories`, `marketingTools`) và toàn bộ `src/data/tools/*.ts`.
- **Dữ liệu AI Tools:** `src/data/aiTools.ts` (gồm `aiToolCategories`, `aiTools`, `allPlatformTools`) và toàn bộ `src/data/ai-tools/*.ts`.
- **Trang:** `src/pages/ToolsCatalogPage.tsx`, `src/pages/AiToolsCatalogPage.tsx`, `src/pages/ToolDetailPage.tsx`.
- **Thành phần:** `src/components/ToolCard.tsx` (lưu ý: `HomePage.tsx` cũng dùng; Claude Code giữ nguyên props hiện có, chỉ thêm prop tùy chọn).
- **Bản dịch EN của công cụ:** key `tools` trong `src/data/catalog.en.json` (thêm/sửa/xóa theo slug công cụ). Không chạm `articles` (Codex) và `books` (Antigravity).
- **Tài liệu riêng:** thư mục mới `docs/tools/` (quy chuẩn review công cụ, lịch xác minh giá, nhật ký lô) và file `CLAUDE.md` ở gốc repo.

## 2b. SEO, sitemap và ảnh chia sẻ của hai sàn (bổ sung 09/12/2026)

Claude Code chủ trì toàn bộ SEO của hai sàn, gồm:
- **Meta và dữ liệu có cấu trúc trên trang:** lời gọi `useSEO` (title, description, canonical, ogImage) và mọi JSON-LD (`CollectionPage`, `SoftwareApplication`, `FAQPage`, `HowTo`, `BreadcrumbList`...) trong `ToolsCatalogPage`, `AiToolsCatalogPage`, `ToolDetailPage`.
- **`scripts/generate-sitemap.mjs`:** phần sinh URL `/cong-cu`, `/ai-tools`, `/cong-cu/:slug`, `/ai-tools/:slug` (hàm đọc slug công cụ, priority, changefreq, lastmod của các URL này).
- **`scripts/generate-og-pages.mjs`:** khối route `/cong-cu`, `/ai-tools` trong danh sách trang tĩnh và hai vòng lặp "Martech Tools", "AI Tools" (ảnh OG, meta và HTML tĩnh của từng trang công cụ).
- **`scripts/validate-catalog.mjs`:** các kiểm tra liên quan tới công cụ (trùng slug/id, trường bắt buộc, trường SEO).
- **`src/utils/useSEO.ts`:** dùng chung toàn site nên Antigravity vẫn chủ trì; Claude Code chỉ được **thêm** tham số tùy chọn, không đổi hành vi mặc định.
- Không thuộc Claude Code: `public/robots.txt`, `public/.htaccess`, `index.html`, cấu hình GA4, sitemap/OG của các mục khác.

Khi sửa các script trên, Claude Code chỉ đụng phần công cụ, chạy `npm run build` pass (sinh sitemap + OG đầy đủ) và ghi dòng `Shared: <file> - <lý do>` trong commit.

## 3. Vùng dùng chung: quy tắc cụ thể

Nguyên tắc chung: file dùng chung vẫn do Antigravity chủ trì về lâu dài, nhưng với toàn quyền đã được giao, **Claude Code được tự sửa file dùng chung khi việc của hai sàn cần**, với điều kiện: sửa tối thiểu, không làm thay đổi hành vi của các mục khác, chạy `npx tsc --noEmit` và `npm run build` pass, và ghi rõ trong commit dòng `Shared: <tên file> - <lý do>` để Antigravity nắm. Bảng dưới là cách làm mặc định cho từng vùng.

| File / khu vực | Chủ trì | Quy tắc |
|---|---|---|
| `src/App.tsx` (route `/cong-cu`, `/ai-tools`, `/tai-nguyen`, ô tìm kiếm toàn site) | Antigravity | Claude Code chỉ sửa các route/redirect của hai sàn (`/cong-cu*`, `/ai-tools*`, `/tai-nguyen`) và phần hiển thị công cụ trong ô tìm kiếm; phần còn lại do Antigravity. |
| `src/types/index.ts` | Antigravity | Claude Code **được thêm trường tùy chọn** (`field?:`) vào `MarketingTool`, `ToolFAQItem`, `ToolAlternativeItem`, `ToolCategoryInfo`, ghi rõ trong commit. Không đổi tên, xóa hay đổi kiểu trường cũ; thay đổi phá vỡ phải bàn trước. |
| `src/utils/search.ts` (`matchTool`, `searchTools`) | Antigravity | Claude Code được sửa `matchTool`/`searchTools`; không đổi hàm tìm bài viết, case study, sách. |
| `src/i18n/` | Antigravity | Claude Code được sửa khối `TOOL_CATEGORIES_EN`, hàm `localizeTool` trong `catalogEnService.ts` và thêm key giao diện cho trang công cụ trong `locales/vi.ts`, `locales/en.ts` (chỉ thêm, không đổi key cũ). |
| `src/components/ReviewSection.tsx`, `VneUnlockGate.tsx`, `ArticleCard.tsx` | Antigravity | Claude Code dùng trong `ToolDetailPage`; nếu cần đổi thì chỉ thêm prop tùy chọn, không đổi hành vi ở trang khác. |
| `Navbar.tsx`, `Footer.tsx`, `HomePage.tsx`, `index.css`, `tailwind.config.js`, `index.html` | Antigravity | Claude Code được sửa mục menu/footer trỏ tới hai sàn và khối giới thiệu công cụ trên trang chủ (số liệu "325+ / 191+"); không đổi bố cục chung hay token màu. Class Tailwind trong file của Claude Code thì Claude Code tự quyết, dùng token sẵn có. |
| `scripts/generate-sitemap.mjs`, `generate-og-pages.mjs`, `validate-catalog.mjs`, `vite.config.ts`, `.github/workflows/`, `public/.htaccess` | Antigravity | Claude Code **được chạy** script (sitemap, validate, typecheck, build) và chủ trì phần công cụ trong `generate-sitemap.mjs`, `generate-og-pages.mjs`, `validate-catalog.mjs` (xem mục 2b). Phần còn lại của script, `vite.config.ts`, CI và `.htaccess` thuộc Antigravity. Lưu ý cho Antigravity: sitemap đọc slug công cụ theo mẫu thụt lề 4 dấu cách (`    slug: '...'`); Claude Code giữ đúng định dạng này. |
| `public/sitemap.xml`, `public/robots.txt` | Bên chạy script | Chỉ commit thay đổi phát sinh từ tác vụ của mình. |
| `relatedArticleSlugs` trong dữ liệu công cụ | Claude Code | Chỉ trỏ tới slug Blog đã xuất bản; không sửa bài Blog của Codex. |
| `docs/RESPONSIBILITIES.md`, `AGENTS.md`, `GEMINI.md`, `CLAUDE.md` | Theo quyết định chủ dự án | Cập nhật để khớp thông báo này (xem mục 6). |

## 4. Quy chuẩn nội dung công cụ (Claude Code áp dụng)

- Giữ nguyên slug đã xuất bản; đổi slug chỉ khi chủ dự án yêu cầu và phải có redirect (nhờ Antigravity thêm route).
- `id` không trùng giữa hai sàn; `npm run validate:catalog` phải pass.
- Mỗi công cụ có đủ trường bắt buộc của `MarketingTool` và cập nhật `verifiedAt` khi xác minh lại giá, hạn mức miễn phí, ưu đãi sinh viên.
- Ưu tiên điền các trường SEO/AEO/GEO (`whatIsIt`, `bestFor`, `quickSteps`, `faqs`, `alternatives`...) theo chuẩn EEAT minh bạch đang có.
- Công cụ AI vào `src/data/ai-tools/` (tự gắn `isAiTool`), công cụ Martech vào `src/data/tools/`. Khi chuyển một công cụ giữa hai sàn, Claude Code báo Antigravity để kiểm tra redirect.

## 5. Quy trình phối hợp và tránh xung đột

1. **Đầu lượt:** đọc `docs/RESPONSIBILITIES.md`, `AGENTS.md`, `GEMINI.md`, `CLAUDE.md`; chạy `git status`; nếu không có thay đổi tracked đang làm dở thì `git pull --ff-only`. Giữ nguyên file untracked của bên khác (ví dụ `docs/blog-review/`).
2. **Một người tích hợp tại một thời điểm** trên cùng checkout `C:\Projects\Marketing2student`: sửa file dùng chung, build, stage, commit, push. Không stage file ngoài phạm vi; không reset, stash, xóa, ghi đè việc của bên khác; không force-push `main`.
3. **Thay đổi chỉ nằm trong file của Claude Code:** Claude Code kiểm tra `npx tsc --noEmit`, `npm run validate:catalog`, chạy `node scripts/generate-sitemap.mjs` nếu thêm/xóa công cụ, rồi commit (Conventional Commits, scope `tools` hoặc `ai-tools`) và push `main` theo quy trình xuất bản đã được cho phép (main → GitHub Actions → `release-production` → Plesk), rồi xác minh trang live.
4. **Thay đổi đụng vùng dùng chung:** Claude Code tự làm và tự push theo nguyên tắc ở mục 3 (sửa tối thiểu, build pass, ghi dòng `Shared:` trong commit). Với thay đổi lớn ở hạ tầng (CI/CD, Plesk, cấu hình Vite, router tổng) thì Claude Code dùng nhánh `claude/<chu-de>` và Pull Request. Ngược lại, khi Antigravity refactor code nền tảng có ảnh hưởng tới các file ở mục 2 (đổi tên kiểu, đổi chữ ký `useSEO`, `VneUnlockGate`, `ReviewSection`, router...), Antigravity được sửa tối thiểu các file đó để build không lỗi, ghi rõ trong commit để Claude Code nắm.
5. **Yêu cầu chéo:** ghi file, yêu cầu cụ thể và tiêu chí nghiệm thu. Không chuyển cả lô việc cho bên kia chỉ vì một vướng mắc; làm tiếp phần độc lập.
6. **Báo kết quả:** phạm vi đã làm, commit SHA, kiểm tra đã chạy, trạng thái triển khai. Ghi tài liệu trong Git không có nghĩa bên kia đã đọc; mỗi bên tự đọc quy tắc trong phiên của mình.
7. Yêu cầu mới nhất của chủ dự án luôn được ưu tiên nếu thay đổi phạm vi.

## 6. Việc cần làm ngay sau thông báo

- **Antigravity:** xác nhận đã đọc; từ lượt này không tự sửa các file ở mục 2. Nếu đang có thay đổi dở trong các file đó, commit/push phần đang dở hoặc báo để Claude Code tiếp nhận.
- **Claude Code (đã làm 09/12/2026):** cập nhật `docs/RESPONSIBILITIES.md` (thay đoạn về `/cong-cu`, `/ai-tools`), thêm dòng trỏ tới thông báo này trong `AGENTS.md` và `GEMINI.md`, tạo `CLAUDE.md`, commit riêng một lần với thông điệp `docs(roles): assign /cong-cu and /ai-tools to Claude Code`.

## Bản ngắn để dán

> Phân công mới của Marketing2Student (từ 09/12/2026, do chủ dự án quyết định): **Claude Code** phụ trách trọn Sàn Công Cụ Martech (`/cong-cu`, `/cong-cu/:slug`) và Sàn AI Tools (`/ai-tools`, `/ai-tools/:slug`), gồm `src/data/tools.ts`, `src/data/tools/`, `src/data/aiTools.ts`, `src/data/ai-tools/`, `ToolsCatalogPage.tsx`, `AiToolsCatalogPage.tsx`, `ToolDetailPage.tsx`, `ToolCard.tsx` và key `tools` trong `catalog.en.json`. **Antigravity** giữ mọi mục khác ngoài Blog và code nền tảng dùng chung (App.tsx/route, types, utils/search, i18n, Navbar/Footer/HomePage, style, script build, CI/CD, Plesk). **Codex** giữ Blog như cũ. Claude Code có toàn quyền với hai sàn và được tự sửa file dùng chung khi việc của hai sàn cần (sửa tối thiểu, build pass, ghi `Shared: <file> - <lý do>` trong commit); thay đổi lớn ở hạ tầng đi qua nhánh `claude/*` + Pull Request. Mỗi bên đọc `docs/RESPONSIBILITIES.md`, `AGENTS.md`, `GEMINI.md`, `CLAUDE.md` đầu lượt, chỉ commit file của mình, không force-push `main`.
