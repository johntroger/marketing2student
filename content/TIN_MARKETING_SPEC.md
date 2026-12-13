# Tiêu chuẩn Sản xuất Bản tin & Biểu đồ — Chuyên mục "Tin tức Marketing" (`/tin-tuc-marketing`)

Tài liệu này là **bộ quy chuẩn chính thức** để sản xuất các gói bản tin tổng hợp **Tin tức Marketing** trên Marketing2Student theo 4 chu kỳ: **Ngày (`daily`)**, **Tuần (`weekly`)**, **Tháng (`monthly`)**, **Năm (`yearly`)** — kế thừa kiến trúc từ `/tin-kinh-te-viet-nam` của VNEconomics và tối ưu cho hệ sinh thái song ngữ **Việt – Anh (VI / EN)** của Marketing2Student.

Gói mẫu chuẩn có sẵn tại: `content/news-incoming/mau-tin-marketing-template/` (`status: "draft"`).

---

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
