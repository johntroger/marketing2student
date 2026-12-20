# Thông báo phân công Codex, Antigravity và Claude Code

> **Cập nhật 09/12/2026 (chủ dự án quyết định):** **Claude Code** có toàn quyền với **Sàn Công Cụ Martech** (`/cong-cu`, `/cong-cu/:slug`) và **Sàn AI Tools** (`/ai-tools`, `/ai-tools/:slug`): nội dung, dữ liệu, giao diện, chức năng riêng của hai sàn, SEO của hai sàn (meta/JSON-LD trên trang, phần công cụ trong `generate-sitemap.mjs`, `generate-og-pages.mjs`, `validate-catalog.mjs`), tự commit/push xuất bản, và được sửa tối thiểu file dùng chung khi việc của hai sàn cần (ghi `Shared: <file> - <lý do>` trong commit). Mọi chỗ bên dưới nói `/cong-cu`, `/ai-tools` thuộc Antigravity đã được thay bằng phân công này. Chi tiết file, vùng dùng chung và quy trình: `docs/tools/PHAN-QUYEN-CLAUDE-CODE.md`.

> **Cập nhật 13/12/2026 theo quyết định của chủ dự án.** Từ 13/12/2026, Codex phụ trách tạo nội dung **Tin tức Marketing** (`/tin-tuc-marketing`) theo `content/TIN_MARKETING_SPEC.md` cho các kỳ ngày, tuần, tháng, năm. Codex kiểm chứng nguồn, viết bản Việt và Anh, chuẩn bị số liệu, biểu đồ, FAQ và quiz, kiểm tra gói bản tin, tự commit/push và xác minh xuất bản. Mỗi kỳ có cả tin Việt Nam và tin quốc tế nổi bật. Antigravity phụ trách giao diện, chức năng và hạ tầng.

> **Cập nhật 20/12/2026 theo quyết định của chủ dự án (Nguyên tắc đa ngôn ngữ bắt buộc VI / EN / ZH).** Từ 20/12/2026, **tất cả nội dung, dữ liệu và tính năng mới** được tạo ra trên website Marketing2Student (bất kể do Antigravity, Codex hay Claude Code thực hiện) **đều bắt buộc phải có đủ 3 phiên bản ngôn ngữ: Tiếng Việt (`vi`), Tiếng Anh (`en`) và Tiếng Trung giản thể (`zh` / `zh-CN`)**.

## Nguyên tắc đa ngôn ngữ bắt buộc (VI / EN / ZH)

Áp dụng vĩnh viễn cho mọi mục trên website (UI/component, trang mới, Blog, Tin tức Marketing, Sàn Công Cụ, Sàn AI Tools, Thư viện Sách, Case Study, Sàn Agency, Phòng Lab mô phỏng, Quiz, FAQ và metadata SEO/JSON-LD):

1. **Tiếng Việt (`vi`)**: ngôn ngữ chính là tiếng Việt; được phép giữ các thuật ngữ chuyên ngành/thương hiệu tiếng Anh phổ biến trong Marketing & công nghệ (SEO, SEM, CRM, ROAS, KPI, AI, SaaS...).
2. **Tiếng Anh (`en`)**: **chỉ tiếng Anh 100%** — tuyệt đối không để sót dấu/từ/câu tiếng Việt hoặc ký tự tiếng Trung (kể cả tên tác giả/học vị nên viết không dấu kiểu `Tung Tran, MBA`, nhãn nút, tooltip, thông báo lỗi, JSON-LD).
3. **Tiếng Trung (`zh` / `zh-CN`)**: dùng tiếng Trung giản thể; được phép xuất hiện thuật ngữ chuyên ngành/thương hiệu tiếng Anh — **tuyệt đối không để sót tiếng Việt**.
4. **Quy cách triển khai trong mã nguồn & dữ liệu**:
   - Giao diện React: luôn dùng `useTranslation()` (`t(...)` cho khóa từ điển trong `src/i18n/translations/{vi,en,zh}.ts`, hoặc `tx({ vi, en, zh })` cho chuỗi inline) — không hardcode chuỗi chỉ có tiếng Việt, không dùng nhánh 2 ngôn ngữ `isEn ? ... : ...` cho UI mới mà thiếu bản `zh`.
   - Bài viết / Tin tức / Công cụ / Sách / Case Study / Quiz mới: tạo đủ 3 bản `vi`, `en`, `zh` (hoặc metadata/bản dịch tương ứng trong schema của mục đó) ngay trong cùng lượt xuất bản, không để tồn đọng dịch sau.
   - Kiểm tra trước khi commit/push: rà soát không có ký tự tiếng Việt trong trường `en`/`zh` và không có ký tự tiếng Trung trong trường `en`.

Phân công xác định bên thực hiện công việc đã được giao, không tự tạo nhiệm vụ mới. Yêu cầu mới nhất của chủ dự án được ưu tiên nếu thay đổi phạm vi hoặc phân công. Đây là phân công công việc, không thay thế các giới hạn truy cập của môi trường.

## Phạm vi và trách nhiệm

Ranh giới được xác định theo khu vực xuất bản, không theo từ khóa chủ đề. Bài thuộc thư viện Blog là phạm vi Codex, kể cả trang chi tiết dùng đường dẫn gốc `/<slug>` hoặc trang chuyên mục `/category/<slug>`. Nội dung, dữ liệu và trang của Sàn Công Cụ `/cong-cu` và Sàn AI Tools `/ai-tools` thuộc **Claude Code** (từ 09/12/2026, xem mục bên dưới); trang giới thiệu và các mục còn lại ngoài Tin tức Marketing thuộc Antigravity. Ví dụ: một bài hướng dẫn AI được đăng trong Blog do Codex viết; nội dung trang công cụ AI thuộc sàn AI tools do Claude Code viết. Codex có thể đọc nội dung các mục khác để liên kết hoặc tham khảo trong Blog.

| Công việc | Bên phụ trách | Trách nhiệm đến khi hoàn tất |
|---|---|---|
| Nội dung Tin tức Marketing | Codex | Soạn gói song ngữ trong `content/news-incoming/<slug>/`, đối chiếu từng chỉ số với nguồn gốc và chạy `node scripts/publish-marketing-news.mjs --check --include-drafts`. Mỗi kỳ chỉ có một bản tin chính thức. |
| Nội dung ngoài Blog, Tin tức Marketing và hai sàn của Claude Code | Antigravity | Nghiên cứu, biên tập, tích hợp, kiểm tra và tự commit/push khi được giao. |
| Nghiên cứu, viết mới, biên tập, kiểm tra nguồn bài Blog | Codex | Chuẩn bị và chỉnh nội dung theo phạm vi chủ dự án giao; nêu rõ phần đã/chưa kiểm chứng. |
| Phân loại bài, chuyên mục, dạng bài, thẻ, metadata, liên kết nội bộ | Codex | Tự chỉnh dữ liệu bài và áp dụng danh mục đã thống nhất; giữ nguyên slug bài đã đăng trừ khi chủ dự án yêu cầu đổi. |
| Banner, ảnh minh họa, tối ưu file ảnh, alt text | Codex | Tự tạo hoặc chỉnh ảnh được giao, lưu tài sản trong dự án và kết nối đúng với bài. |
| Tích hợp bài vào website | Codex | Tự sửa dữ liệu/import cần thiết trong src/data/articles.ts, src/data/blog/ và tài sản Blog; không giao bước tích hợp bài cho Antigravity. |
| Kiểm tra, commit, push và xuất bản bài Blog | Codex | Tự kiểm tra phù hợp, commit đúng file, push origin/main, theo dõi GitHub Actions và xác nhận Plesk/website đã cập nhật. Không yêu cầu Antigravity commit, push hoặc đăng hộ. |
| React, bố cục, responsive, thành phần hiển thị và điều hướng | Antigravity | Thực hiện thay đổi code được giao, kiểm tra và tự commit/push phần việc của mình. |
| Kiểu dữ liệu, logic bộ lọc/tìm kiếm/sắp xếp, cơ chế SEO và sinh sitemap | Antigravity | Phụ trách thay đổi cơ chế hoặc mở rộng schema. Codex cung cấp yêu cầu cụ thể khi việc bài viết cần khả năng mới. |
| Build, CI/CD, tích hợp dịch vụ và cấu hình triển khai | Antigravity | Phụ trách sửa lỗi hoặc thay đổi hạ tầng khi được giao. Codex vẫn tự chạy và theo dõi quy trình đang có để xuất bản bài. |

**Kết luận phân quyền:** bài viết thuộc Blog do Codex tự làm đến bước commit/push và xác minh xuất bản; Codex cũng biên soạn và xuất bản Tin tức Marketing. Việc Antigravity pull một commit Blog chỉ là đồng bộ checkout, không phải nhận nhiệm vụ thực hiện, kiểm duyệt hay đăng các bài Blog đó.

## Ranh giới với các file dùng chung

- **src/data/articles.ts, src/data/blog/, public/images/blog/, docs/blog-batches/, docs/blog-assets/:** Codex chủ trì dữ liệu bài, ảnh và hồ sơ biên tập. Antigravity đọc để tích hợp code; tránh sửa nội dung khi Codex đang xử lý lô bài.
- **src/data/categories.ts:** Codex phụ trách tên, mô tả và danh sách chuyên mục/dạng bài của Blog đã được chủ dự án thống nhất. Antigravity phụ trách hàm xử lý và cấu trúc kỹ thuật trong file. Không sửa đồng thời hai phần trong cùng lượt tích hợp.
- **public/data/article-quizzes.json:** Codex tạo quiz tóm tắt đủ `quiz.vi` và `quiz.en` cho mỗi bài Blog mới, cập nhật `count`/`generatedAt`, kiểm tra metadata và đáp án, rồi commit/push cùng lô bài theo `docs/BLOG_WORKFLOW.md`. Antigravity quản lý UI `ArticleQuizBox.tsx` và logic VNE Points.
- **src/data/catalog.en.json:** Codex chỉ thêm/sửa key slug bài mới trong `articles`, gồm `title` và `excerpt` tiếng Anh; có thể cập nhật `generatedAt` theo ISO 8601. Không sửa, xóa hoặc format lại key bài cũ, `tools` hay `books`. Claude Code quản lý `tools`, Antigravity quản lý `books` và schema.
- **src/i18n/:** Antigravity phát triển và bảo trì toàn bộ, gồm ánh xạ EN trong `catalogEnService.ts`; Codex không sửa. Antigravity cũng phụ trách Thư viện sách, Practice Arena, AI Lab, Lab Ngân sách và Web3 Hub cùng các nội dung ngoài phạm vi Codex và Claude Code.
- **src/data/tools.ts, src/data/tools/, src/data/aiTools.ts, src/data/ai-tools/, ToolsCatalogPage.tsx, AiToolsCatalogPage.tsx, ToolDetailPage.tsx, ToolCard.tsx, key `tools` trong catalog.en.json:** Claude Code chủ trì (từ 09/12/2026). Codex không đưa các thay đổi này vào lô Blog; Antigravity không tự sửa trừ khi refactor nền tảng buộc phải sửa tối thiểu để build không lỗi.
- **src/types/index.ts, src/utils/, src/pages/, src/components/, scripts/generate-sitemap.mjs, .github/workflows/:** Antigravity chủ trì cơ chế nền tảng. Codex sử dụng các trường và cơ chế đã có; nếu cần thay đổi chức năng, mô tả rõ file, yêu cầu và tiêu chí nghiệm thu để phối hợp. Khi chủ dự án giao Codex sửa code cụ thể, Codex thực hiện theo phân công mới đó.
- **public/sitemap.xml và public/robots.txt:** Codex được chạy bộ sinh hiện có khi cập nhật bài; bên nào chạy build/sinh file chỉ commit thay đổi phát sinh thuộc tác vụ của mình. Quyền sửa script sinh file khác với việc chạy script.
- **AGENTS.md, GEMINI.md và tài liệu phối hợp:** có thể cập nhật để phản ánh quyết định của chủ dự án; các tài liệu phải trỏ về thông báo này để tránh diễn đạt mâu thuẫn.

Codex không chuyển toàn bộ lô bài cho Antigravity chỉ vì có một vướng mắc kỹ thuật. Nếu có phụ thuộc thật, báo đúng phần bị chặn và tiếp tục phần bài viết độc lập có thể làm. Nếu không có lỗi code cản trở, Codex tiếp tục công việc đã được giao mà không yêu cầu Antigravity làm thêm.

## Quy trình phối hợp

1. Đầu lượt, đọc AGENTS.md, GEMINI.md, thông báo này và docs/BLOG_WORKFLOW.md nếu làm Blog. Kiểm tra git status và commit hiện tại; khi không có thay đổi tracked đang làm dở, đồng bộ bằng git pull --ff-only. Giữ nguyên các file untracked của chủ dự án hoặc công cụ khác.
2. Nêu ngắn gọn phạm vi file/lô đang làm trong cập nhật công việc. Cùng một checkout chỉ có một bên thực hiện bước tích hợp: sửa file dùng chung, build/sinh sitemap, stage, commit và push.
3. Không stage thay đổi của bên kia; không reset, stash, xóa hoặc ghi đè công việc ngoài phạm vi. Không force-push main. Nếu có xung đột thật sự, xác định đúng file và phần giao nhau trước khi tiếp tục tích hợp.
4. Mỗi bên tự kiểm tra và commit/push phần việc được giao theo quy tắc dự án. Codex làm Blog theo từng lô 10 bài; phân biệt lô cấu trúc/metadata với lô biên tập nội dung. Yêu cầu chỉ nghiên cứu/rà soát hoặc chỉ soạn nháp thì thực hiện đúng phạm vi đó; không xuất bản thay đổi nội dung website. Nếu chủ dự án yêu cầu chỉ local hoặc chưa đăng, giữ local theo yêu cầu.
5. Báo kết quả bằng phạm vi đã làm, commit SHA, kiểm tra và trạng thái triển khai. Chỉ nêu việc cần bên còn lại xử lý khi có phụ thuộc cụ thể; không mặc định chủ dự án phải chuyển tin sau mỗi lô.
6. Việc thông báo hoặc pull commit không chứng minh công cụ kia đã đọc tài liệu. Mỗi công cụ có trách nhiệm đọc các file quy tắc trong phiên làm việc của mình. Không tuyên bố đã gửi tin hay đã bàn giao cho Antigravity nếu mới chỉ ghi tài liệu trong Git.

## Thông báo ngắn có thể gửi một lần cho hai bên

> Codex phụ trách Blog và tạo nội dung Tin tức Marketing. Claude Code quản lý Sàn Công Cụ và Sàn AI Tools. Antigravity phụ trách nội dung còn lại và nền tảng chung. Đọc docs/RESPONSIBILITIES.md, AGENTS.md và GEMINI.md trước khi làm.
