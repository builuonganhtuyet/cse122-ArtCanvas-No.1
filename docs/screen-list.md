# Bảng kiểm kê màn hình — BTL-34 ArtCanvas (CSE122)

## 1. 15 Giao diện nền tảng bắt buộc theo vai trò

| # | Vai trò | Màn hình | Tệp trong `BTL/` | CRUD / Trạng thái | Phụ trách gợi ý |
|---:|---|---|---|---|---|
| 1 | Khách | Art Overview | `BTL/visitor-art-overview.html` | R | SV1 |
| 2 | Khách | Gallery Preview | `BTL/visitor-gallery-preview.html` | R (tôn trọng khóa quyền Khách) | SV1 |
| 3 | Khách | Art Feedback | `BTL/visitor-art-feedback.html` | C/R (form validation) | SV1 |
| 4 | Sinh viên | Dashboard | `BTL/student-dashboard.html` | R (kèm Flashcard + Quiz) | SV1 |
| 5 | Sinh viên | Canvas vẽ thông minh | `BTL/student-canvas.html` | C/R/U (overlay, đối xứng, phối cảnh từng bước, AI-1, xuất PNG) | SV1 + SV2 |
| 6 | Sinh viên | Gallery cá nhân | `BTL/student-gallery.html` | C/R/U/D (Sửa, Xóa, So sánh 2 tác phẩm) | SV1 |
| 7 | Sinh viên | Nộp bài theo đề vẽ | `BTL/student-submission.html` | C/R/U (Chưa nộp / Chờ chấm / Đã chấm) | SV1 |
| 8 | Giảng viên | Dashboard lớp học | `BTL/teacher-dashboard.html` | R | SV2 |
| 9 | Giảng viên | Quản lý bài giảng | `BTL/teacher-theory-manage.html` | C/R/U/Lưu trữ | SV2 |
| 10 | Giảng viên | Giao đề vẽ & tiêu chí | `BTL/teacher-assignment.html` | C/R/U/Đóng-Mở | SV2 |
| 11 | Giảng viên | Chấm điểm tác phẩm | `BTL/teacher-grading.html` | R/U (Lưới 1/3, Soi Sáng–Tối, 4 tiêu chí) | SV2 |
| 12 | Giảng viên | Phân tích lớp học | `BTL/teacher-class-analysis.html` | R (Biểu đồ 4 tiêu chí + phân bố xếp loại) | SV2 |
| 13 | Quản trị viên | Dashboard Server | `BTL/admin-dashboard.html` | R/U (Bảo trì, Quyền Khách, Logs, Sao lưu `db.json`) | SV3 |
| 14 | Quản trị viên | Quản lý người dùng & lớp | `BTL/admin-user-management.html` | C/R/U/D (Tạo, Đổi vai trò, Gán lớp, Khóa, Xóa) | SV3 |
| 15 | Quản trị viên | Cấu hình thư viện & cọ | `BTL/admin-catalog-config.html` | R/U (Bật/tắt `genres` & `brushPresets`) | SV3 |

## 2. Màn hình dùng chung & Mở rộng sáng tạo
* `BTL/index.html` — Trang chủ tổng quan + Thử thách sáng tạo hôm nay
* `BTL/login.html` (kèm hộp thoại Đăng ký tích hợp), `BTL/forgot-password.html`, `BTL/profile.html` — Cổng xác thực 4 vai trò & hồ sơ cá nhân
* `BTL/403.html`, `BTL/404.html` — Trang giới hạn quyền / chế độ bảo trì & trang không tìm thấy
* `BTL/hoc-tap.html` — Vòng tròn màu tương tác, Trích màu từ ảnh, Phòng thí nghiệm Ánh sáng & Khối cầu 3D
* `BTL/bao-tang.html` — Bảo tàng mĩ thuật mini có soi Lưới 1/3, Xoắn ốc tỉ lệ vàng, Sáng–Tối và Kính lúp 2×

## 3. Dữ liệu giả lập / Mock API
* `BTL/db.json` — Tệp dữ liệu chuẩn JSON Server gồm 7 thực thể chính (`users`, `genres`, `lessons`, `assignments`, `artworks`, `reviews`, `brushPresets`) + `feedbacks`, `serverConfig`, `logs`.
* `BTL/mock-api.js` — Lớp `ArtDB` đồng bộ tự động với `localStorage` để mọi màn hình chạy trơn tru cả khi không chạy JSON Server.
