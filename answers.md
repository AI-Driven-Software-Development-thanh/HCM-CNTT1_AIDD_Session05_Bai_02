# Thiết kế & Kiểm chứng Bài 15: Ngừng dùng phòng mà không mất lịch sử

## 1. Các câu hỏi bỏ ngỏ đã tự quyết định

1. **Lịch sắp tới / đang hiệu lực của phòng bị ngừng dùng xử lý thế nào?**
   - *Quyết định:* Giữ nguyên toàn bộ lịch đã đặt trước đó (không tự động hủy ngang để tránh mất lịch hẹn đã chốt của nhân viên; nhân viên vẫn xem và tự hủy được ở `Lịch của tôi`, kế toán vẫn tra cứu đủ cả lịch cũ lẫn lịch đã hủy). Hệ thống chỉ chặn **đặt mới** vào phòng đã ngừng.
2. **Phòng đã ngừng có hiển thị ở màn "Phòng họp" và "Đặt phòng" không?**
   - *Quyết định:* Ở màn **Phòng họp**, phòng đã ngừng vẫn hiển thị với nhãn `"Đã ngừng sử dụng"` (làm mờ, bỏ nút `"Đặt phòng này"` và `"Ngừng dùng phòng"`) để mọi người biết phòng đã đóng. Ở màn **Đặt phòng** (`BookingForm`), danh sách `<select>` chỉ nạp các phòng đang hoạt động (`GET /api/rooms`).
3. **Nếu gọi API ngừng dùng phòng 2 lần hoặc đặt phòng trực tiếp qua API vào phòng đã ngừng thì sao?**
   - *Quyết định:* `PATCH /api/rooms/:id/archive` lần 2 trả `404` (`Không tìm thấy phòng đang hoạt động`); `POST /api/bookings` vào phòng đã ngừng trả `409` (`Phòng đã ngừng sử dụng, không thể đặt mới`).

---

## 2. Thiết kế hệ thống

### Màn hình (`src/`)
- **`src/Rooms.jsx`:** Tải `/api/rooms?includeArchived=1`. Mỗi phòng đang hoạt động có nút `"Đặt phòng này"` và `"Ngừng dùng phòng"`. Bấm `"Ngừng dùng phòng"` mở khối xác nhận inline (`role="alert"`, không dùng `window.confirm()`) hỏi xác nhận trước khi gọi `PATCH /api/rooms/:id/archive`. Phòng đã ngừng hiện badge `"Đã ngừng sử dụng"`.
- **`src/BookingForm.jsx`:** Tải `/api/rooms` (chỉ lấy phòng `archived_at IS NULL`), tự động chọn phòng đầu tiên còn hoạt động; nếu không còn phòng nào thì hiển thị thông báo và ẩn form đặt.

### Dữ liệu (`server/db.js`)
- Thêm cột `archived_at TEXT` vào bảng `rooms` (kèm lệnh `ALTER TABLE rooms ADD COLUMN archived_at TEXT` nếu DB cũ chưa có cột).
- Không xóa bất kỳ dòng nào trong `rooms` hay `bookings`, nên mọi lịch sử (kể cả dòng có `cancelled_at`) và `JOIN rooms` đều nguyên vẹn.

### API (`server/index.js`)
- `GET /api/rooms`: Mặc định chỉ trả phòng đang hoạt động (`WHERE archived_at IS NULL`); khi có `?includeArchived=1` thì trả toàn bộ phòng kèm `archivedAt`.
- `PATCH /api/rooms/:id/archive`: Cập nhật `archived_at = new Date().toISOString()` với điều kiện `id = ? AND archived_at IS NULL`. Trả `200 { ok: true, room }` hoặc `404` nếu phòng không tồn tại / đã ngừng trước đó.
- `POST /api/bookings`: Kiểm tra `rooms.archived_at` trước khi kiểm tra trùng giờ; trả `404` nếu không có phòng, `409` nếu phòng đã ngừng sử dụng.

### Luồng dữ liệu (Mermaid)

```mermaid
sequenceDiagram
  actor U as Người dùng
  participant UI as Rooms.jsx / BookingForm.jsx
  participant API as server/index.js
  participant DB as SQLite (rooms, bookings)

  U->>UI: Bấm "Ngừng dùng phòng"
  UI-->>U: Hiện xác nhận inline (không dùng confirm())
  U->>UI: Bấm "Xác nhận ngừng dùng"
  UI->>API: PATCH /api/rooms/:id/archive
  API->>DB: UPDATE rooms SET archived_at = NOW WHERE id = ? AND archived_at IS NULL
  DB-->>API: changes = 1
  API-->>UI: 200 { ok: true, room }
  UI-->>U: Cập nhật badge "Đã ngừng sử dụng", ẩn nút đặt

  Note over U,DB: Thử đặt mới vào phòng đã ngừng
  U->>API: POST /api/bookings { roomId: 2, ... }
  API->>DB: SELECT id, archived_at FROM rooms WHERE id = 2
  DB-->>API: archived_at != null
  API-->>U: 409 { error: "Phòng đã ngừng sử dụng, không thể đặt mới" }
```

---

## 3. Ba cách phá đã tự nghĩ và kiểm chứng thật

| Cách phá | Lệnh đã chạy | Kết quả thực tế | Kết luận |
|---|---|---|---|
| **1. Gọi API trực tiếp đặt lịch vào phòng đã ngừng (`roomId: 2`)** | `curl -s -w "\nHTTP:%{http_code}\n" -X POST http://localhost:5191/api/bookings -H "content-type: application/json" -d '{"roomId":2,"owner":"Nam","title":"Test","date":"2026-12-20","startTime":"09:00","endTime":"10:00"}'` | `{"error":"Phòng đã ngừng sử dụng, không thể đặt mới"}` — **HTTP 409** | Đạt — chặn triệt để ở backend dù bỏ qua UI. |
| **2. Ngừng dùng cùng một phòng 2 lần liên tiếp** | `curl -s -w "\nHTTP:%{http_code}\n" -X PATCH http://localhost:5191/api/rooms/2/archive` (lần 2) | `{"error":"Không tìm thấy phòng đang hoạt động"}` — **HTTP 404** | Đạt — không ghi đè mốc `archived_at` ban đầu. |
| **3. Tải lại danh sách phòng & kiểm tra lịch sử đặt phòng trong DB** | `curl -s http://localhost:5191/api/rooms`, `curl -s "http://localhost:5191/api/rooms?includeArchived=1"`, `npm run show:bookings` | `/api/rooms` chỉ còn phòng 1 và 3; `?includeArchived=1` vẫn có phòng 2 kèm `archivedAt`; `show:bookings` còn nguyên 3 dòng lịch (kể cả dòng `room_id: 2` của Hà). | Đạt — trạng thái lưu bền vững sau reload và không mất bất kỳ dòng lịch sử nào. |
