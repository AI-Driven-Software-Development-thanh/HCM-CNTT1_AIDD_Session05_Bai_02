# Nhật ký giao việc

## 1. Lời giao đã dùng

| Lần | Lời giao (chép nguyên văn) | Agent trả về gì | Bạn kiểm thế nào |
|---|---|---|---|
| 1 | Soạn `AGENTS.md` tối đa 15 dòng cho màn "Lịch theo phòng", mỗi dòng kiểm được và bỏ các chi tiết code đã nêu rõ. | Agent tạo `AGENTS.md` gồm 10 dòng (tiêu đề + 8 quy ước kiểm được). | Đếm số dòng (10 <= 15) và rà từng dòng đối chiếu với yêu cầu nghiệp vụ của lễ tân. |
| 2 | Dựa trên `AGENTS.md`, dựng màn "Lịch theo phòng" trong ứng dụng đặt phòng họp mà không làm hỏng ba màn cũ. | Agent tách `src/formatDate.js`, tạo `src/RoomSchedule.jsx`, cập nhật `src/main.jsx` và `src/styles.css`. | Chạy `npm run build` (thành công), mở `http://localhost:5190` kiểm tra đủ 4 tab, thử đổi phòng và hủy lịch để kiểm tra trạng thái rỗng (`evidence/`). |

## 2. Một chỗ agent làm lệch hoặc làm thiếu

- Lệch gì: Không có chỗ lệch so với `AGENTS.md`.
- Phát hiện bằng cách nào: Mở trình duyệt kiểm tra trực tiếp từng quy ước (8/8 mục trong `answers.md`), kiểm thử hủy lịch ở `Lịch của tôi` để xác minh `Lịch theo phòng` loại bỏ lịch đã hủy và hiển thị đúng thông báo rỗng `"Phòng này chưa có lịch đặt nào."`.
- Đã xử lý và kiểm lại ra sao: Giữ nguyên bản cài đặt vì tất cả 8/8 dòng trong `AGENTS.md` và 3 màn cũ đều đạt; ảnh chụp lưu trong `evidence/`.

