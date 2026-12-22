# Quy ước dự án Đặt phòng họp (`starter-booking-app`)

- **Ngăn xếp:** React 19 + Vite (frontend, cổng `5190`), Node.js HTTP + `node:sqlite` (backend, cổng `5191`).
- **Lệnh chạy:** `npm run server` và `npm run dev`.
- **Quy ước giao diện (`src/`):**
  - Màu chính `--primary`: `#b3121b` (không dùng `#1d4ed8`).
  - Ngày hiển thị dạng `"Thứ Hai, 14/12"`.
  - Không dùng `window.confirm()`; mọi thao tác xác nhận (hủy lịch, ngừng dùng phòng) phải hiển thị inline.
- **Quy ước dữ liệu & API (`server/`):**
  - Hủy lịch không xóa dòng trong `bookings`, chỉ ghi `cancelled_at`.
  - Ngừng dùng phòng không xóa dòng trong `rooms`, chỉ ghi `archived_at` (soft archive) qua `PATCH /api/rooms/:id/archive`.
  - Phòng đã ngừng (`archived_at IS NOT NULL`) không cho phép đặt mới (`POST /api/bookings` trả mã `409`).
  - Trùng giờ cùng phòng trả mã `409`.
