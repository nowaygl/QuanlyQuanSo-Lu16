# HỆ THỐNG QUẢN LÝ QUÂN SỐ ĐƠN VỊ

- **Đơn vị:** Đại đội 6 - Tiểu đoàn 2 - Lữ đoàn 16
- **Tác giả:** Nguyễn Văn Giáp
- **Nền tảng hỗ trợ:** Windows PC (`.exe` Setup & Portable) và Android (`.apk`) — hoạt động **100% ngoại tuyến (Offline)**.

## Hướng dẫn đóng gói tự động trên GitHub (không cần cài phần mềm lập trình)

1. Giải nén file `QuanLyQuanSo_C6_D2_L16_GitHub.zip` ra một thư mục trên máy tính.
2. Truy cập [GitHub.com](https://github.com) → bấm **New repository** (đặt tên ví dụ `QuanLyQuanSo-C6-D2-L16`, để chế độ **Public** hoặc **Private** đều được) → bấm **Create repository**.
3. Ở trang kho vừa tạo, bấm dòng **`uploading an existing file`**.
4. Mở thư mục vừa giải nén → bấm **Ctrl + A** để chọn **TẤT CẢ** tệp và thư mục bên trong (đảm bảo có cả thư mục `.github`, `www`, `electron`, `build`, `scripts`, `package.json`, `capacitor.config.json`) → kéo thả vào trình duyệt GitHub → bấm **Commit changes**.
5. Bấm sang tab **Actions** ở thanh trên cùng → chờ khoảng **3–5 phút** để 2 dấu tích xanh xuất hiện:
   - **`QuanLyQuanSo_PC_Windows_EXE`**: Tải về gồm bản cài đặt `Setup.exe` và bản chạy ngay `Portable.exe` (có sẵn Logo Lữ đoàn Pháo binh 16).
   - **`QuanLyQuanSo_Android_APK`**: Tải về file `QuanLyQuanSo_C6_D2_L16_Android.apk`, chép sang điện thoại Android và bấm cài đặt.
