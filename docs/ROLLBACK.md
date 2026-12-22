# Quay lui khi bản mới bị lỗi

1. Vào [Actions → Build & Deploy to Plesk](https://github.com/johntroger/marketing2student/actions/workflows/deploy-plesk.yml), bấm **Run workflow**.
2. Dán SHA đầy đủ (40 ký tự) của commit chạy tốt gần nhất trên `main` vào ô `rollback_sha`, rồi chạy. Workflow dựng lại đúng commit đó và đưa lên web.
3. Sau đó `git revert` commit lỗi trên `main`. Nếu không, lượt push kế tiếp sẽ đưa lỗi lên lại.

Quay lui chỉ đổi mã web, không đổi dữ liệu hay quy tắc Firestore.

# Sao lưu ảnh cũ

Ảnh `/wp-content/` chỉ nằm trên Plesk. Chạy workflow **Backup old /wp-content images** để có bản nén trong Releases; `report.json` đi kèm liệt kê ảnh lỗi.
