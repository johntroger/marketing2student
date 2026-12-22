# Quy tắc Firestore & Storage

- `firebase/m2s.firestore.rules`: quy tắc toàn project: dữ liệu `m2s_*` và `reviews` (dùng chung với web khác).
- `firebase/m2s.storage.rules`: ảnh bìa sách.
- `bash firebase/run-rules-check.sh`: thử quy tắc trên máy giả lập (cần Java 21). PR nào cũng tự chạy.

Repo **không** tự đẩy quy tắc lên Firebase: project `vibelab-store` dùng chung với web khác, và mỗi project chỉ có một bộ quy tắc.

## Áp dụng
1. Triển khai bản web mới trước (bản cũ cho đúc chứng chỉ khi chưa đăng nhập, quy tắc mới sẽ từ chối).
2. [Firebase Console → Firestore → Rules](https://console.firebase.google.com/project/vibelab-store/firestore/rules): chép lại bộ quy tắc đang chạy ra một nơi để quay lui.
3. So với tệp trong repo: nếu Console có `match` cho bộ dữ liệu không có trong tệp, chép thêm nó vào tệp trước. Không giữ quy tắc rộng kiểu `match /{document=**}`, vì Firestore cho phép khi một quy tắc bất kỳ khớp.
4. Dán đè toàn bộ `firebase/m2s.firestore.rules`, rồi Publish.
5. Làm tương tự với [Storage → Rules](https://console.firebase.google.com/project/vibelab-store/storage/rules), khối `match /m2s/book-covers/{fileName}`.
6. Thử: đăng nhập, bình luận một bài, thả tim một ghi chú, lưu một sách trong `/admin`. Có lỗi thì dán lại bộ quy tắc ở bước 2.

## Việc nên làm thêm trong Google Cloud Console
Giới hạn API key trong `src/services/firebase.ts` theo HTTP referrer. Key này cũng dùng chung, nên phải liệt kê cả tên miền của web kia.

## Khi thêm bộ dữ liệu mới
Thêm quy tắc và tình huống thử trong `firebase/` cùng lượt với mã. Super admin khai báo ở hai nơi phải khớp nhau: `src/services/adminEmails.ts` và hàm `m2sIsSuperAdmin`.
