# Theo dõi web đang chạy

## Lỗi và tốc độ thật của người đọc (Google Analytics)

`src/utils/monitoring.ts` gửi các sự kiện sau về GA4, không kèm email, tham số URL hay nội dung người dùng nhập:

| Sự kiện | Ý nghĩa | Mức tốt |
|---|---|---|
| `exception` | Lỗi JavaScript. `fatal` = true là trang không hiện được, người đọc thấy màn hình báo lỗi | càng ít càng tốt |
| `web_vitals_lcp` | Thời gian hiện nội dung chính (ms) | ≤ 2500 |
| `web_vitals_inp` | Độ trễ khi bấm, gõ (ms) | ≤ 200 |
| `web_vitals_cls` | Mức xô lệch bố cục, đã nhân 1000 | ≤ 100 |
| `web_vitals_ttfb` | Thời gian máy chủ trả lời (ms) | ≤ 800 |

Số lần xảy ra xem ngay ở **Báo cáo → Mức độ tương tác → Sự kiện**. Để xem nội dung lỗi và tỷ lệ tốt/kém, khai báo một lần ở **Quản trị → Định nghĩa tùy chỉnh**:

- Phương diện, phạm vi Sự kiện: `description`, `error_source`, `fatal`, `metric_rating`.
- Chỉ số, phạm vi Sự kiện: `metric_value`.

GA4 chỉ ghi các giá trị này từ lúc khai báo trở đi.

## Kiểm tra web tự động

Workflow **Site health check** chạy mỗi 6 giờ: trang chủ, tệp JS, một trang danh sách, một tệp dữ liệu, một ảnh chia sẻ và hạn chứng chỉ HTTPS. Mỗi mục được thử 3 lần; vẫn lỗi thì GitHub gửi email.

## Ngưỡng dung lượng khi build

`npm run build` và kiểm tra PR báo lỗi khi JS của một trang vượt ngưỡng trong `scripts/bundle-budget.config.ts`. Thông báo lỗi nêu trang và tệp lớn nhất. Thường gặp nhất là import nguyên kho dữ liệu; nếu mức tăng hợp lý thì nâng ngưỡng và ghi lý do vào commit.
