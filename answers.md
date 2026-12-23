# Trả lời S05 Bài 07: Quy ước cho màn Lịch theo phòng

## 1. Lời giao dựng màn (ở hội thoại mới, dựa trên `AGENTS.md`)

```text
Mục tiêu: Dựng màn "Lịch theo phòng" để lễ tân chọn một phòng và xem nhanh các lịch đặt chưa hủy của phòng đó, phục vụ trả lời điện thoại.
Bối cảnh: Ứng dụng đặt phòng họp React + Vite tại `src/` đã có 3 màn (`Phòng họp`, `Đặt phòng`, `Lịch của tôi`) và API `/api/rooms`, `/api/bookings`. Quy ước đã được ghi trong `AGENTS.md`.
Ràng buộc: Tuân thủ toàn bộ `AGENTS.md` (giao diện tiếng Việt, thẻ `.booking-card`, ngày `"Thứ Hai, 14/12"`, giờ `"09:00–10:00"`, chỉ xem không có nút sửa/hủy, không làm hỏng 3 màn cũ). Không cài thêm gói npm, không sửa backend `server/`.
Tiêu chí hoàn thành:
- Có nút điều hướng `"Lịch theo phòng"` mở ra màn có `<h1>` là `"Lịch theo phòng"` và ô `<select>` chọn phòng (mặc định phòng đầu tiên).
- Chọn từng phòng (`Phòng Sen`, `Phòng Trúc`, `Phòng Mai`) hiện đúng các lịch chưa hủy xếp theo ngày rồi giờ, có tên cuộc họp, `Người đặt: <tên>`, ngày giờ đúng chuẩn, không có nút sửa hay hủy.
- Khi phòng không có lịch chưa hủy, hiện trạng thái rỗng `"Phòng này chưa có lịch đặt nào."`.
- Ba màn cũ (`Phòng họp`, `Đặt phòng`, `Lịch của tôi`) vẫn hoạt động bình thường.
```

## 2. Bảng đối chiếu từng dòng quy ước trong `AGENTS.md`

| STT | Quy ước trong `AGENTS.md` | Đạt hay không | Đã bấm gì & thấy gì (bằng chứng) |
|---|---|---|---|
| 1 | Giao diện tiếng Việt; dùng danh sách thẻ (`.booking-card`), nút bo góc `8px` và màu nhấn `#b3121b` | Đạt | Mở `http://localhost:5190`, bấm tab `Lịch theo phòng`: nút active màu `#b3121b`, bo góc `8px`, lịch hiện bằng thẻ `.booking-card` (`evidence/room_schedule_populated.png`). |
| 2 | Hiển thị ngày dạng `"Thứ Hai, 14/12"` và giờ dạng `"09:00–10:00"` | Đạt | Xem Phòng Sen (`Thứ Hai, 14/12 · 09:00–10:00`), Phòng Trúc (`Thứ Hai, 14/12 · 13:30–14:30`), Phòng Mai (`Thứ Ba, 15/12 · 14:00–15:30`). |
| 3 | Thêm nút điều hướng `"Lịch theo phòng"` trên thanh điều hướng; khi mở, `<h1>` hiện `"Lịch theo phòng"` | Đạt | Bấm nút `Lịch theo phòng` trên thanh nav đầu trang, tiêu đề `<h1>` đổi thành `Lịch theo phòng`. |
| 4 | Có ô chọn phòng (`<select>`) lấy từ `GET /api/rooms`, mặc định chọn phòng đầu tiên | Đạt | Mở tab `Lịch theo phòng`, `<select id="room-schedule-select">` có đủ 3 phòng (`Phòng Sen (6 chỗ)`, `Phòng Trúc (10 chỗ)`, `Phòng Mai (20 chỗ)`), mặc định chọn `Phòng Sen (6 chỗ)`. |
| 5 | Chỉ hiển thị lịch chưa hủy của phòng đang chọn, sắp xếp theo ngày tăng dần rồi giờ bắt đầu tăng dần | Đạt | Vào `Lịch của tôi` bấm `Hủy lịch` -> `Chắc chắn hủy` cho `Họp nhóm tuần` (Phòng Sen), quay lại `Lịch theo phòng` thấy lịch đã hủy biến mất (`evidence/room_schedule_empty.png`). |
| 6 | Mỗi thẻ hiện tên cuộc họp, người đặt và ngày giờ; không hiển thị nút sửa, đổi giờ hay hủy lịch | Đạt | Kiểm tra cả 3 phòng trên màn `Lịch theo phòng`: mỗi thẻ chỉ có tiêu đề, `Người đặt: ...`, ngày giờ; không có bất kỳ nút `Đổi giờ` hay `Hủy lịch` nào (`evidence/room_schedule_populated.png`). |
| 7 | Khi phòng không có lịch, hiển thị trạng thái rỗng với thông báo `"Phòng này chưa có lịch đặt nào."` | Đạt | Sau khi hủy lịch của `Phòng Sen`, mở `Lịch theo phòng` chọn `Phòng Sen (6 chỗ)` hiện đúng hộp `.empty-state` với dòng `"Phòng này chưa có lịch đặt nào."` (`evidence/room_schedule_empty.png`). |
| 8 | Giữ nguyên chức năng và giao diện của ba màn cũ (`Phòng họp`, `Đặt phòng`, `Lịch của tôi`) | Đạt | Bấm lần lượt 3 tab `Phòng họp`, `Đặt phòng`, `Lịch của tôi`: hiển thị đầy đủ, nút `Hủy lịch` + `Chắc chắn hủy` hoạt động bình thường (`evidence/old_rooms.png`, `evidence/old_book.png`, `evidence/old_my_bookings.png`). |

## 3. Kiểm tra lại ba màn cũ

- **Phòng họp:** Hiện đủ 3 phòng (`Phòng Sen`, `Phòng Trúc`, `Phòng Mai`) kèm sức chứa và nút `Đặt phòng này` (`evidence/old_rooms.png`).
- **Đặt phòng:** Hiện đủ form `Phòng`, `Nội dung`, `Ngày`, `Từ`, `Đến` và nút `Đặt phòng` (`evidence/old_book.png`).
- **Lịch của tôi:** Hiện đúng lịch của Nam với định dạng `Thứ Hai, 14/12 · 09:00–10:00`, hai nút `Đổi giờ` và `Hủy lịch` (`evidence/old_my_bookings.png`).

