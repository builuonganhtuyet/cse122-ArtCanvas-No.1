# Rà soát Mốc 2 — ArtCanvas

## Pull Request #1

[PR #1](https://github.com/builuonganhtuyet/cse122-ArtCanvas-No.1/pull/1) đề xuất chuyển màn hình vào pages/ và tách CSS từ nhánh feature/moc2-ui-structure sang dev. GitHub ghi nhận PR đã đóng, chưa merge. Nhánh dev hiện đặt các trang trong BTL/ và dùng BTL/css/style.css cùng BTL/css/responsive.css.

| Commit trên nhánh PR | Nội dung |
| --- | --- |
| e19effd | Thêm liên kết Figma |
| 7fd3746 | Tách CSS chính và responsive |
| efd475c | Chuyển các màn hình sang pages/ |
| 7aec970 | Sửa đường dẫn JavaScript và tài nguyên |

Bốn commit riêng của nhánh PR đều đúng dạng Conventional Commits type: mô tả. Trước khi áp dụng lại phần di chuyển thư mục, cần đối chiếu các đường dẫn và luồng điều hướng với cấu trúc BTL/ hiện tại.

## Minh chứng theo phần phụ trách

| Phần | Minh chứng đã kiểm tra |
| --- | --- |
| Repo và demo | Có nhánh main và dev, danh sách màn hình và báo cáo AI. Trang BTL/ của demo GitHub Pages trả HTTP 200. |
| Trang chủ và bảo tàng | Trang chủ có minh họa SVG, bốn không gian học tập và thử thách hằng ngày. Bảo tàng có năm tác phẩm. Kiểm tra JavaScript mô phỏng xác nhận lưới 1/3, lớp tỉ lệ vàng và kính lúp 2× mở đúng tranh. |
| Khách tham quan | Kiểm tra đường dẫn tĩnh và cú pháp script của trang giới thiệu, triển lãm và góp ý. Kiểm thử luồng góp ý với danh sách rỗng, nội dung ngắn, lỗi lưu và lưu thành công. |
| Báo cáo Mốc 2 | Đối chiếu trạng thái PR #1, cấu trúc mã nguồn hiện hành và tiêu đề commit. |

- [Nhánh dev](https://github.com/builuonganhtuyet/cse122-ArtCanvas-No.1/tree/dev)
- [Demo đã phát hành](https://builuonganhtuyet.github.io/cse122-ArtCanvas-No.1/)
- [Danh sách màn hình](screen-list.md)
- [Báo cáo sử dụng AI](ai-usage-report.md)

Phạm vi kiểm chứng gồm các phần phụ trách nêu trên. Kết quả kiểm thử công cụ soi và biểu mẫu đến từ môi trường JavaScript mô phỏng DOM.
