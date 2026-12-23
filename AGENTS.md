# Quy ước màn "Lịch theo phòng"

- Giao diện tiếng Việt; dùng danh sách thẻ (`.booking-card`), nút bo góc `8px` và màu nhấn `#b3121b`.
- Hiển thị ngày dạng `"Thứ Hai, 14/12"` và giờ dạng `"09:00–10:00"`.
- Thêm nút điều hướng `"Lịch theo phòng"` trên thanh điều hướng; khi mở, `<h1>` hiện `"Lịch theo phòng"`.
- Có ô chọn phòng (`<select>`) lấy từ `GET /api/rooms`, mặc định chọn phòng đầu tiên.
- Chỉ hiển thị lịch chưa hủy của phòng đang chọn, sắp xếp theo ngày tăng dần rồi giờ bắt đầu tăng dần.
- Mỗi thẻ hiện tên cuộc họp, người đặt và ngày giờ; không hiển thị nút sửa, đổi giờ hay hủy lịch.
- Khi phòng không có lịch, hiển thị trạng thái rỗng với thông báo `"Phòng này chưa có lịch đặt nào."`.
- Giữ nguyên chức năng và giao diện của ba màn cũ (`Phòng họp`, `Đặt phòng`, `Lịch của tôi`).

