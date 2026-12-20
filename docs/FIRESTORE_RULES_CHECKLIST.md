# Checklist Bảo mật Cloud Firestore (`m2s_admin_config` & Sổ cái)

Hiện tại repo không lưu tệp `firestore.rules`, nên cần rà soát trực tiếp trên **Firebase Console → Firestore Database → Rules** (project `vibelab-store`).

## Các điểm bắt buộc kiểm tra
1. **`m2s_admin_config/settings` (Admin Passcode & danh sách admin phụ)**:
   - Không cho phép `read` / `write` công khai (`allow read, write: if true;`).
   - Chỉ cho phép tài khoản Super Admin (email `tranthanhtung37@gmail.com` đã xác thực `request.auth.token.email_verified == true`) được quyền ghi `m2s_admin_config`.
   - Khuyến nghị dài hạn: bỏ xác thực passcode SHA-256 phía trình duyệt (`src/services/adminAuthService.ts`), chỉ giữ **Google Sign-In + Firestore Rules** (hoặc chuyển kiểm tra passcode sang Cloud Function / API server).
2. **Collection sách & sổ cái NFT**:
   - Đọc (`get`, `list`): có thể mở công khai cho phần sách/tủ sách công cộng.
   - Ghi (`create`, `update`, `delete`): chỉ cho phép admin đã xác thực bằng `request.auth.token.email` nằm trong whitelist.
3. **Tủ sách cá nhân (`bookshelf`)**:
   - Chỉ chủ sở hữu (`request.auth.uid == userId`) mới được sửa/xóa ghi chú và dữ liệu riêng của mình.
   - Kiểm tra giới hạn kiểu dữ liệu và độ dài chuỗi (tránh phình dung lượng document).
4. **Giới hạn HTTP Referrer cho Firebase Web API Key**:
   - Trên Google Cloud Console → Credentials, giới hạn API key của `src/services/firebase.ts` chỉ cho phép `https://marketing2student.com/*` và `http://localhost:*`.
