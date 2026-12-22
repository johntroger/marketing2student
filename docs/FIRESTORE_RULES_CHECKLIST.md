# Quy tắc Firestore & Storage

- `firebase/m2s.firestore.rules`: quy tắc cho mọi bộ dữ liệu web đang dùng (`m2s_*` và bình luận `m2s_*` trong `reviews`).
- `firebase/m2s.storage.rules`: ảnh bìa sách.
- `bash firebase/run-rules-check.sh`: thử quy tắc trên máy giả lập (cần Java 21). PR nào cũng tự chạy.

Repo **không** tự đẩy quy tắc lên Firebase, vì project `vibelab-store` dùng chung với web khác và chỉ có một bộ quy tắc. Đẩy đè sẽ làm hỏng web kia.

## Áp dụng
1. Triển khai bản web mới trước (bản cũ cho đúc chứng chỉ khi chưa đăng nhập, quy tắc mới sẽ từ chối).
2. [Firebase Console → Firestore → Rules](https://console.firebase.google.com/project/vibelab-store/firestore/rules): chép lại bộ quy tắc đang chạy ra một nơi để quay lui.
3. Tìm quy tắc rộng, ví dụ `match /{document=**}` với `if true` hoặc `if request.auth != null`. Firestore cho phép khi **một** quy tắc bất kỳ khớp, nên quy tắc rộng làm khối M2S mất tác dụng. Thay nó bằng quy tắc riêng cho từng bộ dữ liệu của web kia.
4. Chép phần giữa `BẮT ĐẦU M2S` và `KẾT THÚC M2S` vào trong `match /databases/{database}/documents`, rồi Publish.
5. Làm tương tự với [Storage → Rules](https://console.firebase.google.com/project/vibelab-store/storage/rules), khối `match /m2s/book-covers/{fileName}`.
6. Thử: đăng nhập, bình luận một bài, thả tim một ghi chú, lưu một sách trong `/admin`. Có lỗi thì dán lại bộ quy tắc ở bước 2.

## Việc nên làm thêm trong Google Cloud Console
Giới hạn API key trong `src/services/firebase.ts` theo HTTP referrer. Key này cũng dùng chung, nên phải liệt kê cả tên miền của web kia.

## Khi thêm bộ dữ liệu mới
Thêm quy tắc và tình huống thử trong `firebase/` cùng lượt với mã. Super admin khai báo ở hai nơi phải khớp nhau: `src/services/adminEmails.ts` và hàm `m2sIsSuperAdmin`.
