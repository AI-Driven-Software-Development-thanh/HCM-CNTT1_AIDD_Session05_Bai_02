# Nhật ký giao việc (Bài 15: Ngừng dùng phòng mà không mất lịch sử)

## 1. Lời giao đã dùng

| Lần | Lời giao (chép nguyên văn) | Agent trả về gì | Bạn kiểm thế nào |
|---|---|---|---|
| 1 | Viết thiết kế ngừng dùng phòng (màn hình, bảng `rooms.archived_at`, API `PATCH /api/rooms/:id/archive`, chặn `POST /api/bookings` vào phòng đã ngừng, sơ đồ Mermaid) và cập nhật `AGENTS.md`. | Đã viết đầy đủ thiết kế trong `answers.md` và cập nhật `AGENTS.md` theo đúng quy ước (màu `#b3121b`, không dùng `confirm()`, giữ lịch sử `bookings`). | Đối chiếu từng mục với `HOP_DONG` và yêu cầu nghiệp vụ trong đề. |
| 2 | (Hội thoại mới) Cài đặt tính năng ngừng dùng phòng vào `server/db.js`, `server/index.js`, `src/Rooms.jsx`, `src/BookingForm.jsx`, `src/styles.css` theo đúng thiết kế và `AGENTS.md`. | Đã thêm cột `archived_at` (kèm migration cho DB cũ), API `PATCH /api/rooms/:id/archive`, chặn `POST /api/bookings` trả `409`, thêm nút & xác nhận inline ở `Rooms.jsx`, lọc phòng hoạt động ở `BookingForm.jsx`. | Chạy `npm run build` (thành công), chạy server + `curl` kiểm tra cả 3 tình huống phá và `npm run show:bookings`. |

## 2. Một chỗ agent làm lệch hoặc làm thiếu

- **Không thấy chỗ lệch:** Đã kiểm tra bằng `npm run build`, `curl` trực tiếp vào `POST /api/bookings` (phòng đã ngừng trả `409`), `PATCH /api/rooms/2/archive` lần 2 (trả `404`), `GET /api/rooms` vs `?includeArchived=1`, và `npm run show:bookings` (giữ nguyên toàn bộ 3 dòng lịch sử). Không sử dụng `window.confirm()`, tuân thủ màu `#b3121b`.
