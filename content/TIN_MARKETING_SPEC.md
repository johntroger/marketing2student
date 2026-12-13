# Tiêu chuẩn Sản xuất Bản tin & Biểu đồ — Chuyên mục "Tin tức Marketing" (`/tin-tuc-marketing`)

Tài liệu này là **bộ quy chuẩn chính thức** để sản xuất các gói bản tin tổng hợp **Tin tức Marketing** trên Marketing2Student theo 4 chu kỳ: **Ngày (`daily`)**, **Tuần (`weekly`)**, **Tháng (`monthly`)**, **Năm (`yearly`)** — kế thừa kiến trúc từ `/tin-kinh-te-viet-nam` của VNEconomics và tối ưu cho hệ sinh thái song ngữ **Việt – Anh (VI / EN)** của Marketing2Student.

Gói mẫu chuẩn có sẵn tại: `content/news-incoming/mau-tin-marketing-template/` (`status: "draft"`).

---

## Quy chuẩn biên tập từ 13/12/2026

Codex phụ trách nội dung và xuất bản theo [phân công chung](../docs/RESPONSIBILITIES.md). Mỗi số ngày, tuần, tháng và năm đều có **Việt Nam** và **Quốc tế** trong cả hai bản ngữ. Xem [số 13/12](news-incoming/tin-marketing-ngay-2026-12-13/) để tham khảo cách trình bày. Gói mẫu là bản nháp có số liệu giả định. Thay toàn bộ nội dung, chỉ số và nguồn trước khi chuyển trạng thái.

### Chọn tin và viết bài

- **Tin ngày** ưu tiên sự kiện vừa xảy ra hoặc có hiệu lực trong ngày. Chọn ít nhất một diễn biến có thể kiểm chứng cho mỗi khu vực. Nếu dùng thông tin công bố trước đó, ghi ngày và giải thích giá trị thời sự. Không đưa số liệu nền lên thành tin mới.
- **Tin tuần** nối các diễn biến quan trọng trong tuần và chỉ ra điều gì đã thay đổi. **Tin tháng** so sánh với tháng trước hoặc cùng kỳ, lưu ý mùa vụ. **Tin năm** tổng hợp xu hướng qua các quý và tách riêng triển vọng năm sau. Không cộng dồn các báo cáo trùng kỳ.
- Chọn tin theo mức ảnh hưởng đến người tiêu dùng, thương hiệu, truyền thông hoặc người làm marketing. Luân phiên theo dõi chiến dịch, thị trường, nền tảng, công nghệ và chính sách. Với tin quốc tế, nêu thị trường áp dụng và chỉ liên hệ Việt Nam khi có căn cứ.
- Đặt tít bằng chủ thể và hành động cụ thể. Sapo gồm một đến hai câu nêu điểm mới của hai khu vực. Dùng h2 cho khu vực, h3 cho từng tin. Đoạn đầu nêu sự kiện, mốc thời gian và nguồn. Đoạn tiếp bổ sung chi tiết, bối cảnh hoặc hệ quả. Mỗi đoạn tập trung một ý.
- Viết câu ngắn, dùng động từ cụ thể, giải nghĩa thuật ngữ khi xuất hiện lần đầu. Tránh khẩu hiệu, lời quảng bá, dự đoán chắc chắn và mệnh lệnh tăng ngân sách. Ghi rõ đâu là nhận định của doanh nghiệp, phép tính của tòa soạn hay ví dụ giả định.

### Phiếu kiểm tra trước khi xuất bản

1. Với mỗi tin, đối chiếu tên chủ thể, địa bàn, ngày sự kiện, ngày công bố và URL trực tiếp của tài liệu gốc. Dẫn nguồn trong đoạn và trong citations của cả hai ngôn ngữ. Không dẫn trang chủ thay cho báo cáo. Nếu nguồn mâu thuẫn, làm rõ cách đo hoặc bỏ chi tiết chưa xác minh.
2. Đối chiếu từng số ở tiêu đề, sapo, tóm tắt, KPI, biểu đồ và thân bài với bảng gốc. Kiểm tra đơn vị, mẫu số, kỳ so sánh, phạm vi và ngày chốt. Ghi rõ dự báo, ước tính, công thức và cách làm tròn. Phân biệt phần trăm với điểm phần trăm, đơn hàng với sản phẩm. Không suy ra quan hệ nhân quả từ tương quan.
3. Đọc lại tiếng Anh như một bản tin độc lập. Hai bản phải khớp sự kiện, con số, nguồn, mức độ chắc chắn và đáp án quiz. FAQ giải đáp thắc mắc thực tế. Quiz có một đáp án đúng, giải thích được từ bài.
4. Chạy kiểm định ở mục 5, sinh dữ liệu, kiểm tra cả hai bản đầu ra và thực hiện các bước trong GEMINI.md. Sau khi đẩy main, xác nhận phiên bản triển khai, trang chi tiết và dữ liệu VI/EN trên website. Khi sửa sai nội dung trọng yếu, giữ slug, ghi đính chính có ngày và đồng bộ tất cả vị trí liên quan.

### Lịch tự động của bản tin ngày

Codex chạy trên thiết bị đã đặt lịch theo giờ Việt Nam. Lượt 08:00 bắt đầu nghiên cứu. Bài lên trang sau khi vượt qua kiểm định và triển khai. Các lượt 08:30, 10:30, 15:00 và 20:00 chỉ tiếp tục kỳ hôm nay nếu còn dở. Không đăng bù ngày cũ, không tạo bài thứ hai và không chạy đồng thời. Giữ máy thức, có mạng và Codex hoạt động vào giờ chạy.

- Ưu tiên tin trong 24 giờ tính đến thời điểm chốt. Hướng tới 2–4 tin mỗi khu vực, 3–5 điểm chính, 1–2 biểu đồ và phần phân tích ứng dụng. Nếu chưa đủ dữ liệu có nguồn cho cả hai khu vực và biểu đồ, giữ nháp cho lượt sau.
- Dùng đúng tiêu đề h2 Việt Nam và Quốc tế, tương ứng Vietnam và International. Mỗi mục có h3 và đoạn tin. Mỗi ngôn ngữ có tối thiểu hai URL nguồn trực tiếp, FAQ và quiz cùng vị trí đáp án đúng. Kiểm tra tự động chỉ xác nhận cấu trúc, người biên tập phải đọc nguồn và đối chiếu dữ liệu.
- Dùng `--slug=<slug>` khi kiểm tra riêng. Trước khi đăng, kiểm tra toàn bộ gói ready rồi chạy `node scripts/publish-marketing-news.mjs --apply` không lọc slug. Đối chiếu danh mục cũ và mới. Chỉ chuyển bài sang archived khi chủ động lưu trữ. Chạy kiểm thử bằng `npm test -- scripts/publish-marketing-news.test.mjs`.
- Chỉ xác nhận hoàn tất sau khi kiểm tra GitHub Actions, bản dựng thực tế, trang bài, nội dung JSON VI/EN, biểu đồ, ảnh nếu có và sitemap. Lưu tiến độ và biên nhận tại `.cache/marketing-news/<slug>.json` trên máy chạy lịch. Nếu thiếu biên nhận, đối chiếu bài công khai và lần triển khai trước khi viết hoặc đẩy lại.

### Sự kiện Marketing sắp diễn ra

Từ số ngày 13/12/2026, sau phần Quốc tế thêm h2 **Sự kiện Marketing sắp diễn ra** và **Upcoming marketing events**. Dùng mẫu trong hai tệp body của gói mẫu. Mục này bổ sung cho tin thời sự, không thay thế tin Việt Nam hay quốc tế.

- Tìm hội nghị, hội thảo, workshop, seminar, webinar và tọa đàm liên quan trực tiếp đến Marketing. Chỉ chọn sự kiện diễn ra tại Việt Nam hoặc webinar do đơn vị tại Việt Nam tổ chức cho thị trường Việt Nam. Ưu tiên 2–4 sự kiện trong 30 ngày tới. Xét ngày diễn ra thay vì giới hạn ngày đăng thông báo trong 24 giờ. Ưu tiên tin mới hoặc sắp đóng đăng ký. Sắp theo hạn đăng ký hoặc ngày diễn ra.
- Đối chiếu trang của ban tổ chức với trang đăng ký tại thời điểm chốt. Loại sự kiện đã bắt đầu, hết hạn, hết chỗ, bị hủy, chỉ nhận danh sách chờ hoặc chưa xác minh được. Không điền biểu mẫu. Không dùng URL cá nhân, đường dẫn rút gọn hay trang chủ. Nếu đăng ký phải đăng nhập hoặc có điều kiện, ghi rõ.
- Mỗi sự kiện có một h3, tên đơn vị tổ chức, chủ đề, đối tượng phù hợp, ngày giờ Việt Nam (UTC+7, chú ý đổi ngày và giờ mùa hè), địa điểm hoặc nền tảng, phí và hạn đăng ký nếu công bố. Không suy đoán miễn phí. Dùng đúng một thẻ a có href HTTPS trực tiếp do ban tổ chức cung cấp, ghi Đăng ký hoặc Register kèm tên sự kiện. Hai bản cùng thứ tự và URL. Kiểm tra liên kết trong dữ liệu công khai sau triển khai.
- Khi chưa có sự kiện đủ căn cứ, chỉ đặt một đoạn dưới h2 tương ứng. Bản Việt dùng “Chưa có sự kiện nào được xác minh là đang mở đăng ký.” Bản Anh dùng “No upcoming events with open registration could be verified.” Vẫn đăng phần tin chính.

## 1. Cấu trúc Thư mục Gói Bản tin

Mỗi bản tin là một thư mục độc lập trong `content/news-incoming/<slug>/`:

```text
content/news-incoming/<slug>/
├── meta.json        # Siêu dữ liệu song ngữ VI/EN, news_meta, kpi_strip, charts[], faq, citations, quiz
├── body.vi.html     # Thân bài tiếng Việt (HTML sạch, nhúng thẻ neo biểu đồ)
├── body.en.html     # Thân bài tiếng Anh 100% (không chứa ký tự tiếng Việt có dấu)
└── cover.png        # (Tùy chọn) Ảnh bìa <= 600KB (.webp, .jpg, .png)
```

---

## 2. Quy ước Chu kỳ, `period_key` & Slug (Bắt buộc 1 kỳ – 1 bản tin chuẩn)

| Chu kỳ (`news_meta.cadence`) | Định dạng `period_key` | Quy ước `slug` | Số biểu đồ tối thiểu | Độ dài khuyến nghị |
|---|---|---|---|---|
| `daily` | `YYYY-MM-DD` (vd `2026-12-13`) | `tin-marketing-ngay-YYYY-MM-DD` | **≥ 1** | 600–1.000 từ |
| `weekly` | `YYYY-Www` chuẩn ISO (vd `2026-W50`) | `tin-marketing-tuan-50-2026` | **≥ 2** | 1.200–1.800 từ |
| `monthly` | `YYYY-MM` (vd `2026-12`) | `tin-marketing-thang-12-2026` | **≥ 3** | 1.800–2.800 từ |
| `yearly` | `YYYY` (vd `2026`) | `toan-canh-marketing-nam-2026` | **≥ 4** | 3.000–5.000 từ |

> Pipeline `scripts/publish-marketing-news.mjs` sẽ **từ chối build** nếu có 2 gói `ready` trùng cặp `(cadence, period_key)`. Nếu cần cập nhật số liệu cho một kỳ đã có, hãy sửa trực tiếp gói của kỳ đó.

---

## 3. Cấu trúc `news_meta` trong `meta.json`

- `cadence`: `"daily" | "weekly" | "monthly" | "yearly"`
- `period_key`: khớp định dạng bảng trên.
- `period_range`: `{ "from": "YYYY-MM-DD", "to": "YYYY-MM-DD" }` (`from <= to`).
- `focus_tags`: mảng 1–4 nhãn thuộc bộ 7 chủ đề Marketing & MarTech:
  1. `thi-truong-tieu-dung` (Thị trường & Hành vi tiêu dùng)
  2. `quang-cao-truyen-thong` (Quảng cáo & Paid Media)
  3. `thuong-hieu-chien-dich` (Thương hiệu & Chiến dịch)
  4. `ai-martech` (AI & MarTech)
  5. `thuong-mai-dien-tu-social` (TMĐT & Social Commerce)
  6. `seo-content-nen-tang` (SEO, Content & Nền tảng số)
  7. `chinh-sach-bao-mat-du-lieu` (Chính sách, Pháp lý & Dữ liệu)
- `kpi_strip`: mảng 2–6 chỉ số Marketing nổi bật, mỗi phần tử:
  - `label`: `{ "vi": "...", "en": "..." }` (2–60 ký tự)
  - `value`: chuỗi số liệu gọn (vd `"+18.4%"`, `"4.2x ROAS"`, `"78.4M"`)
  - `change`: tùy chọn chuỗi hoặc `{ "vi": "...", "en": "..." }`
  - `trend`: `"up" | "down" | "neutral"`

---

## 4. Tiêu chuẩn Biểu đồ Khai báo JSON (`charts[]` + Thẻ neo HTML)

**Không** tự nhúng `<svg>`, `<canvas>`, `<script>`, `<style>` hay ảnh biểu đồ chứa chữ. Thay vào đó:

1. Khai báo số liệu chuẩn trong `meta.json -> charts[]`:
   - `id`: slug chữ thường (vd `"chi-tieu-quang-cao-so-vn-2026"`).
   - `type`: `"line" | "area" | "bar" | "grouped_bar" | "stacked_bar" | "combo" | "horizontal_bar" | "donut"`.
   - `title`, `unit`, `source`: bắt buộc đủ `{ vi, en }`.
   - `subtitle`: tùy chọn `{ vi, en }`.
   - `x_labels`: `{ vi: [...], en: [...] }`, tối thiểu 2 nhãn, cùng độ dài ở cả 2 ngôn ngữ.
   - `series`: mảng chuỗi số liệu:
     - `name`: `{ vi, en }`
     - `style`: `"bar" | "line"` (dùng cho `combo`)
     - `axis`: `"left" | "right"` (tùy chọn trục Y kép)
     - `values`: mảng số `number` thuần (hoặc `null` nếu khuyết), **bắt buộc khớp độ dài `x_labels`**.
   - `reference_line`: tùy chọn `{ "value": number, "label": { vi, en } }`.
   - `as_of`: ngày chốt số liệu `YYYY-MM-DD`.

2. Đặt thẻ neo vào đúng vị trí phân tích trong **cả 2 file** `body.vi.html` và `body.en.html`:
```html
<figure data-m2s-chart="chi-tieu-quang-cao-so-vn-2026"></figure>
```

---

## 5. Nguồn Dữ liệu & Lệnh Kiểm định / Xuất bản

- Ưu tiên nguồn gốc đáng tin cậy: Cục Thương mại điện tử và Kinh tế số (iDEA / Bộ Công Thương), DataReportal (We Are Social / Meltwater), Decision Lab, Metric.vn, YouNet ECI, Kantar, NielsenIQ, Google / Temasek / Bain (e-Conomy SEA), Meta / TikTok / Google Official Blogs, WARC, Gartner, HubSpot, Semrush.
- Kiểm tra trước khi xuất bản:

```bash
node scripts/publish-marketing-news.mjs --check --include-drafts
```

- Xuất bản tất cả gói `status: "ready"` vào `src/data/marketingNewsCatalog.json` và `public/news-content/<slug>.json`:

```bash
node scripts/publish-marketing-news.mjs --apply
```
