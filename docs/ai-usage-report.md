# Báo cáo sử dụng công cụ AI (AI Usage Disclosure — BTL-34 ArtCanvas)

* **Học phần:** Phát triển ứng dụng Web cơ bản — CSE122
* **Đề tài:** BTL-34 — ArtCanvas – Hệ thống hỗ trợ giảng dạy và học tập môn Mỹ thuật

## 1. Công cụ hỗ trợ đã sử dụng
* Trợ lý lập trình AI (Antigravity / Gemini) hỗ trợ rà soát yêu cầu đề bài, gợi ý cải tiến UX dựa trên các nền tảng mỹ thuật (Color Study, Kleki, Proko, Ctrl+Paint, Grid Maker Pro) và dựng nguyên mẫu các màn hình frontend + mock API.

## 2. Phần kiến trúc & tính năng đã xây dựng và kiểm chứng
* **Mock API (`BTL/db.json`, `BTL/js/api.js`):** 7 thực thể chuẩn đề bài (`users`, `genres`, `lessons`, `assignments`, `artworks`, `reviews`, `brushPresets`) cùng `feedbacks`, `serverConfig`, `logs`.
* **Phân quyền 4 vai trò:** Khách (xem triển lãm, góp ý chủ đề), Sinh viên (dashboard, canvas, gallery, nộp bài), Giảng viên (bài giảng, giao đề, chấm điểm, phân tích lớp), Quản trị viên (cai quản server, bảo trì, người dùng, cấu hình thể loại & cọ).
* **5 cách truyền đạt kiến thức trực quan (Mục 11):**
  1. Canvas vẽ có 5 lớp lưới bố cục vector (`student-canvas.html`)
  2. Gallery có phản hồi bố cục/màu sắc & so sánh 2 tác phẩm (`student-gallery.html`, `teacher-grading.html`)
  3. Hoạt ảnh dựng phối cảnh 1 điểm tụ từng bước (`student-canvas.html`)
  4. Thẻ Flashcard lý thuyết mỹ thuật (`student-dashboard.html`, `hoc-tap.html`)
  5. Trắc nghiệm nhanh kèm giải thích (`student-dashboard.html`, `hoc-tap.html`)
* **Tính năng AI tùy chọn (Mục 12 — Mock client-side):** AI-1 Phân tích bố cục & màu sắc (`Composition Analyzer`) đọc trực tiếp pixel trên `#drawingCanvas` bằng JavaScript theo đúng luồng `Input → Validation → Processing → Result → Explanation → Accept/Retry/Reject`.

## 3. Phân biệt Mock vs. Thật
* **Hoạt động thật trên trình duyệt:** Vẽ HTML5 Canvas (cọ mượt, bút chì, cọ mềm, đối xứng, đổ màu, hút màu, xuất PNG), tính toán vòng màu & trích màu từ ảnh, mô phỏng ánh sáng 3D, đọc pixel phân tích bố cục.
* **Mô phỏng (Mock API):** Lưu trữ tài khoản, bài giảng, đề vẽ, tác phẩm, điểm và cấu hình server sử dụng `localStorage` kết hợp hạt giống chuẩn trong `BTL/db.json`; một số thao tác tài khoản đồng bộ qua MockAPI.io, còn góp ý chủ đề được lưu trong trình duyệt.

## 4. Ghi chú cho nhóm sinh viên khi bảo vệ
* Mỗi thành viên (SV1, SV2, SV3) cần tự đọc kỹ mã HTML/CSS/JS các màn hình mình phụ trách trong `docs/screen-list.md`, chạy thử từng thao tác CRUD và luyện thực hiện chỉnh sửa nhỏ tại chỗ để quay video OBS theo yêu cầu Mục 18.

## 5. Rà soát bổ sung với Codex

* Codex hỗ trợ rà soát nhánh dev, sửa thử thách hằng ngày, công cụ soi tranh và trạng thái lưu góp ý, đồng thời đối chiếu PR #1 và demo GitHub Pages.