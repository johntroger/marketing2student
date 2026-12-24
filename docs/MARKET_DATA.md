# Mục Thị trường (`/thi-truong`)

Số liệu thị trường marketing Việt Nam, đủ VI / EN / ZH. Chủ dự án duyệt ngày 24/12/2026, Claude Code dựng đợt 1.

| Trang | Nhịp | Dữ liệu |
|---|---|---|
| `/thi-truong` | Ngày, tuần, quý | Gộp từ hai trang dưới |
| `/thi-truong/xu-huong-tim-kiem` | Ngày, tuần | Tự động, RSS Google Trends |
| `/thi-truong/thuong-mai-dien-tu` | Quý | Nhập tay trong `src/services/market/ecommerce.ts` |

Đợt 2 dự kiến: Mạng xã hội & ứng dụng (ngày, năm), Người tiêu dùng (tháng). Chưa thêm vào menu.

## Xu hướng tìm kiếm (tự động)

`.github/workflows/market-data.yml` thu thập 6 lần/ngày bằng `scripts/collect-search-trends.mjs`, lưu vào nhánh `market-data` (luôn chỉ 1 commit nên repo không phình), rồi triển khai lại web lúc khoảng 07:23 và 19:23 giờ Việt Nam. GitHub có thể chạy trễ.

- `deploy-plesk.yml` bước 4c chép `trends.json` vào `public/data/market/` trước khi build. Thư mục này không commit vào main.
- Lưu 63 ngày; web nhận 7 ngày và 8 tuần gần nhất.
- Google Trends lỗi thì workflow báo thất bại, web giữ số liệu cũ kèm giờ cập nhật cũ.
- Workflow không tự triển khai khi web không chạy đúng bản main mới nhất, để không ghi đè một lần quay lui.
- Phải ghi nguồn Google Trends trên trang.
- Xem tại máy: tạo `public/data/market/trends.json` từ nhánh `market-data` (`git show origin/market-data:trends.json`).

## Thương mại điện tử (mỗi quý)

Metric thường công bố khoảng cuối tháng đầu quý sau. Khi có báo cáo mới:

1. Sửa `src/services/market/ecommerce.ts`: `ECOMMERCE_META`, `GMV_BY_QUARTER` (thay dự báo bằng số thực), KPI, mức giá, ngành hàng, nguồn.
2. Đọc lại phần "Ý nghĩa với người làm marketing" trong `src/pages/MarketEcommercePage.tsx` và nhãn quý trong `PriceSegmentChart`.
3. Chỉ dùng số có trong bài đã công bố, dẫn liên kết và ghi "metric.vn". Điều khoản của Metric chỉ cho trích dẫn phi lợi nhuận, có ghi nguồn; không chép nguyên báo cáo.
