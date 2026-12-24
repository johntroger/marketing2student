# Mục Thị trường (`/thi-truong`)

Số liệu thị trường marketing Việt Nam, đủ VI / EN / ZH. Chủ dự án duyệt ngày 24/12/2026, Claude Code dựng (đợt 1 và đợt 2).

| Trang | Nhịp | Dữ liệu |
|---|---|---|
| `/thi-truong` | Ngày, tuần, tháng, quý, năm | Gộp từ các trang dưới |
| `/thi-truong/xu-huong-tim-kiem` | Ngày, tuần | Tự động, RSS Google Trends |
| `/thi-truong/mang-xa-hoi` | Ngày, năm | Tự động (App Store, YouTube) và nhập tay trong `src/services/market/social.ts` |
| `/thi-truong/nguoi-tieu-dung` | Tháng | Nhập tay trong `src/services/market/consumer.ts` |
| `/thi-truong/thuong-mai-dien-tu` | Quý | Nhập tay trong `src/services/market/ecommerce.ts` |
| `/thi-truong/phan-tich` | Theo các trang trên | Công cụ phân tích, dùng số liệu của các trang trên và số người dùng nhập |

## Công cụ phân tích thị trường

- Tính toán: `src/services/market/analysis/model.ts` (TAM/SAM/SOM từ dân số, 4.000 lần mô phỏng, độ nhạy, hòa vốn, HHI, chấm điểm kênh). Báo cáo: `src/components/market/analysis/buildMarketReport.ts`. Xuất file dùng chung với phòng lab: `src/components/sim/report/`.
- Báo cáo chỉ lưu về máy người dùng. Không thêm chức năng lưu báo cáo lên website hay Firestore (hosting có giới hạn lưu trữ). Bản nháp của form nằm trong `localStorage` (`m2s_market_analysis`).
- AI là tùy chọn, dùng key của người dùng, chỉ nhận bản chữ của báo cáo.
- Bảng `FIT` (độ phù hợp kênh với mục tiêu) là đánh giá của Marketing2Student, báo cáo ghi rõ điều này.
- Cập nhật số liệu các trang thì công cụ tự dùng số mới. Dân số theo tuổi (`POPULATION` trong `social.ts`) cập nhật cùng DataReportal mỗi năm.

## Xu hướng tìm kiếm (tự động)

`.github/workflows/market-data.yml` thu thập mỗi giờ bằng `scripts/collect-search-trends.mjs` (cả nước, Hà Nội, TP.HCM, Đà Nẵng; RSS mỗi lần chỉ có 10 từ khóa mới nhất nên phải lấy dày), lưu vào nhánh `market-data` (luôn chỉ 1 commit nên repo không phình), rồi triển khai lại web lúc khoảng 07:23 và 19:23 giờ Việt Nam. GitHub có thể chạy trễ.

- `deploy-plesk.yml` bước 4c chép `trends.json` vào `public/data/market/` trước khi build. Thư mục này không commit vào main.
- Trình duyệt đọc bản kèm web trước, rồi đọc bản mới nhất ở nhánh `market-data` qua raw.githubusercontent.com; không đọc được thì dùng bản kèm web.
- Lưu 63 ngày; web nhận 10 ngày và 8 tuần gần nhất của cả nước, 7 ngày và 2 tuần của mỗi thành phố.
- Chủ đề và mức an toàn thương hiệu: từ điển trong `src/services/market/trendTopics.ts`, chạy trên trình duyệt. Thấy từ khóa gắn sai thì thêm hoặc bớt `terms` và thêm ca kiểm thử trong `__tests__/trendView.test.ts`.
- Tra cứu, so sánh từ khóa: biểu đồ nhúng chính thức của Google Trends, chỉ tải khi người dùng bấm.
- Lịch mùa vụ: `src/services/market/seasons.ts`. Ngày âm lịch và Black Friday nhập sẵn tới hết 2028, cần thêm năm mới sau đó.
- Google Trends lỗi thì workflow báo thất bại, web giữ số liệu cũ kèm giờ cập nhật cũ.
- Workflow không tự triển khai khi web không chạy đúng bản main mới nhất, để không ghi đè một lần quay lui.
- Phải ghi nguồn Google Trends trên trang.
- Xem tại máy: tạo `public/data/market/trends.json` từ nhánh `market-data` (`git show origin/market-data:trends.json`).

## Ứng dụng và video (tự động, mỗi ngày)

Cùng workflow, `scripts/collect-platform-charts.mjs` ghi `charts.json`. Một nguồn lỗi thì các nguồn khác vẫn được lưu, workflow báo thất bại ở bước cuối.

- Ứng dụng: RSS công khai của Apple, 25 ứng dụng iPhone miễn phí. So hạng với lần thu thập cuối của ngày trước.
- Video YouTube: chỉ chạy khi kho mã có secret `YOUTUBE_API_KEY` (YouTube Data API v3, miễn phí). Chưa có thì trang ẩn khối này. Không giữ dữ liệu quá 7 ngày (chính sách YouTube cho tối đa 30 ngày), phải ghi nguồn YouTube và dẫn Điều khoản dịch vụ.

## Người tiêu dùng (mỗi tháng)

Cục Thống kê thường công bố khoảng ngày 3 tháng sau; tháng cuối quý có thể khác. Lấy từ "Báo cáo tình hình kinh tế - xã hội" trên nso.gov.vn:

1. Sửa `src/services/market/consumer.ts`: `CONSUMER_META`, thêm tháng mới vào `RETAIL_BY_MONTH` (giữ 6 đến 12 tháng, dùng % do Cục Thống kê công bố, không tự chia), lũy kế, nhóm, CPI, khách quốc tế, nguồn.
2. Đọc lại phần "Ý nghĩa với người làm marketing" trong `src/pages/MarketConsumerPage.tsx`.

## Mạng xã hội (mỗi năm)

DataReportal công bố báo cáo Việt Nam khoảng cuối năm. Sửa `src/services/market/social.ts` và đọc lại phần nhận định trong `src/pages/MarketSocialPage.tsx`. Chỉ trích vài số chính, dẫn liên kết, không chép nguyên báo cáo; nêu rõ mỗi nền tảng đo gì (tệp quảng cáo khác người dùng hằng tháng).

## Thương mại điện tử (mỗi quý)

Metric thường công bố khoảng cuối tháng đầu quý sau. Khi có báo cáo mới:

1. Sửa `src/services/market/ecommerce.ts`: `ECOMMERCE_META`, `GMV_BY_QUARTER` (thay dự báo bằng số thực), KPI, mức giá, ngành hàng, nguồn.
2. Đọc lại phần "Ý nghĩa với người làm marketing" trong `src/pages/MarketEcommercePage.tsx` và nhãn quý trong `PriceSegmentChart`.
3. Chỉ dùng số có trong bài đã công bố, dẫn liên kết và ghi "metric.vn". Điều khoản của Metric chỉ cho trích dẫn phi lợi nhuận, có ghi nguồn; không chép nguyên báo cáo.
