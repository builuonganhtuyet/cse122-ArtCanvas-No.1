# ArtCanvas — Hệ thống Hỗ trợ Học tập & Sáng tạo Mỹ thuật Trực tuyến (BTL-34 · CSE122)

**ArtCanvas** là nền tảng web học tập và thực hành mỹ thuật tương tác dành cho 4 vai trò (**Khách**, **Sinh viên**, **Giảng viên**, **Quản trị viên**), tích hợp Phòng thí nghiệm Ánh sáng 3D, Xưởng phối màu 60–30–10, Bảo tàng mĩ thuật mini, Studio vẽ Canvas và **AI Phân tích bố cục 7 bước**.

---

## Liên kết nhanh
- **Web Demo (GitHub Pages):** https://builuonganhtuyet.github.io/cse122-ArtCanvas-No.1/
- **Figma Design System (15 màn hình):** https://www.figma.com/design/IhTZdvGnrMdzWWm1LDAcXE?node-id=4-107
- **Figma Prototype tương tác (Chạy trực tiếp):** https://www.figma.com/proto/IhTZdvGnrMdzWWm1LDAcXE?node-id=7-2&starting-point-node-id=7%3A2
- **Tài liệu màn hình:** [docs/screen-list.md](docs/screen-list.md)
- **Báo cáo sử dụng AI:** [docs/ai-usage-report.md](docs/ai-usage-report.md)

---

## Thành viên nhóm
1. **Bùi Lương Ánh Tuyết** *(Nhóm trưởng)* — Kiến trúc hệ thống, Trang chủ, Bảo tàng mini, cụm Khách tham quan & quản lý nhánh Git.
2. **Phan Huy Tuấn** — Figma Design System, cấu trúc CSS/Responsive, luồng Xác thực chuẩn (SHA-256, OTP 3 bước, khóa 60s), tầng Mock API (`js/api.js`), AI 7 bước & cụm Sinh viên.
3. **Nguyễn Quang Trường** — Trang Học tập & Phối màu 3D, cụm Giảng viên, cụm Quản trị hệ thống & kiểm thử Responsive.

---

## Cấu trúc thư mục (`BTL/`)
```text
BTL/
├── index.html                  # Trang chủ (4 không gian thông minh, thử thách hằng ngày)
├── login.html / forgot-password.html / profile.html / 403.html / 404.html
├── visitor-*.html              # Cụm Khách tham quan (3 màn hình)
├── student-*.html              # Cụm Sinh viên (4 màn hình: Dashboard, Studio Canvas, Gallery, Nộp bài)
├── teacher-*.html              # Cụm Giảng viên (5 màn hình: Dashboard, Bài giảng, Giao đề, Chấm bài, Phân tích lớp)
├── admin-*.html                # Cụm Quản trị hệ thống (3 màn hình: Server, Người dùng CRUD, Danh mục & Cọ)
├── hoc-tap.html / bao-tang.html / studio.html / gallery.html / giao-vien.html / quan-tri.html
├── db.json                     # Dữ liệu giả lập chuẩn JSON (10 bảng)
├── css/
│   ├── style.css               # Design System & bố cục chính (0 CSS inline)
│   └── responsive.css          # Toàn bộ @media query cho Desktop / Tablet / Mobile
├── js/
│   ├── api.js                  # Tầng Mock API kết nối db.json + LocalStorage (CRUD, tìm kiếm, lưu báo cáo AI)
│   ├── main.js                 # Khung điều hướng 4 vai trò, xác thực SHA-256, Remember Me, Lockout 60s
│   └── modules/
│       ├── ai-analyzer.js      # AI Phân tích bố cục 7 bước (Input → Validation → Processing → Result → Explanation → Accept/Edit/Reject → Save)
│       ├── studio.js           # Studio vẽ Canvas, đối xứng Mandala, phối cảnh 1 điểm tụ
│       ├── learn.js            # Flashcard, Mini-quiz, Phòng Lab Ánh sáng 3D, Xưởng phối màu
│       ├── museum.js           # Bảo tàng mini (Lưới 1/3, Tỉ lệ vàng, Sáng–Tối, Kính lúp 2×)
│       ├── gallery.js          # Triển lãm, lọc/tìm kiếm & so sánh 2 tranh
│       ├── teacher.js          # Chấm bài rubric 4 tiêu chí & quản lý lớp
│       ├── admin.js            # Quản trị server, tài khoản & cấu hình cọ
│       ├── home.js / colors.js # Trang chủ & thuật toán hòa sắc
└── assets/artworks/            # Bộ sưu tập tranh kinh điển & mẫu học tập
```

---

## Cách chạy trên máy cục bộ
1. Clone repo và chuyển sang nhánh `dev`:
   ```bash
   git clone https://github.com/builuonganhtuyet/cse122-ArtCanvas-No.1.git
   cd cse122-ArtCanvas-No.1
   git checkout dev
   ```
2. Mở bằng **VS Code Live Server** tại `index.html` (hoặc mở trực tiếp `BTL/index.html`).

### Tài khoản nội bộ kiểm thử (`BTL/db.json`)
- **Quản trị viên:** `admin@artcanvas.edu.vn` / `admin2026`
- **Giảng viên:** `giangvien@artcanvas.edu.vn` / `123456`
- **Sinh viên:** `sinhvien@artcanvas.edu.vn` / `123456`
- *(Người dùng mới có thể tự tạo tài khoản Sinh viên hoặc Giảng viên trực tiếp qua hộp thoại Đăng ký tích hợp trên mọi trang.)*

## Kiểm thử và phát hành

- Dùng nhánh dev để tích hợp và chạy thử với Live Server từ thư mục gốc.
- Dùng nhánh main cho bản phát hành. Trang vào của demo là index.html ở thư mục gốc, chuyển tiếp tới BTL/.
- Kiểm tra bản chạy cục bộ trên dev và bản GitHub Pages theo từng nhánh trước khi nộp.
