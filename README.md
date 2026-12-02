# Old Leaf Library - Hệ Thống Đăng Ký Mượn Sách (CT449)

Dự án Fullstack MEVN Stack (MongoDB, Express.js, Vue.js 3, Node.js + Bootstrap 5) xây dựng theo đúng thiết kế và dữ liệu mẫu trong báo cáo.

## 1. Cấu trúc thư mục
- `backend/`: API Server (Node.js + Express + MongoDB + Multer upload ảnh bìa), tự động nạp sẵn **13 đầu sách**, **4 Nhà xuất bản**, tài khoản **Độc giả** và **Admin**.
- `frontend/`: Giao diện người dùng SPA (Vue 3 + Vue Router + Bootstrap 5 + SweetAlert2).

## 2. Hướng dẫn chạy dự án
### Bước 1: Khởi chạy Backend (Cổng 3000)
Đảm bảo MongoDB đang chạy ở `mongodb://127.0.0.1:27017`.
```bash
cd backend
npm install
npm start
```

### Bước 2: Khởi chạy Frontend (Cổng 3001)
Mở terminal thứ hai:
```bash
cd frontend
npm install
npm run dev
```
Truy cập trình duyệt tại: `http://localhost:3001`

## 3. Tài khoản đăng nhập mẫu để trình bày
- **Tài khoản Độc giả (Kim Hưng - B2308363):**
  - Số điện thoại: `0987654321`
  - Mật khẩu: `123456`
- **Tài khoản Nhân viên / Admin:**
  - Số điện thoại: `0901234567`
  - Mật khẩu: `123456`
