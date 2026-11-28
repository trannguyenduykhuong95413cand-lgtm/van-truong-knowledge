# Vân Trường Knowledge — Website MVP

Website giới thiệu thương hiệu và thư viện tri thức, xây dựng bằng HTML, CSS và JavaScript thuần. Không cần cài package hoặc backend để chạy bản giới thiệu tĩnh.

## Chạy thử

1. Giải nén thư mục.
2. Mở `index.html` bằng trình duyệt; hoặc chạy `python -m http.server 8000` trong thư mục này và truy cập `http://localhost:8000`.

## Cấu trúc

- `index.html`: nội dung và cấu trúc trang.
- `styles.css`: giao diện responsive.
- `script.js`: menu di động, tìm kiếm/lọc thư viện và liên hệ bằng `mailto:`.
- `favicon.svg`: biểu tượng trang.
- `CNAME`: tên miền dự kiến `vantruongknowledge.vn` cho GitHub Pages.
- `project-tracker.csv`: bảng điều hành triển khai.

## Triển khai đề xuất: GitHub Pages

GitHub Pages có thể lưu trữ website tĩnh từ repository công khai trên GitHub Free. Tên miền riêng cần được đăng ký riêng và trỏ DNS về GitHub Pages.

1. Đăng ký/đăng nhập GitHub.
2. Tạo repository mới, ví dụ `van-truong-knowledge`.
3. Đưa toàn bộ nội dung trong thư mục này lên thư mục gốc repository (đảm bảo `index.html` nằm ở thư mục gốc).
4. Trong repository, mở **Settings → Pages**.
5. Chọn **Deploy from a branch**, chọn nhánh `main` và thư mục `/(root)`, sau đó Save.
6. Sau khi GitHub cấp URL `*.github.io`, mở **Settings → Pages → Custom domain**, nhập `vantruongknowledge.vn` và Save.
7. Tại nơi quản lý DNS của nhà đăng ký tên miền, cấu hình:

   **Tên miền gốc (`@`) — bốn bản ghi A:**

   | Type | Host/Name | Value |
   |---|---|---|
   | A | @ | 185.199.108.153 |
   | A | @ | 185.199.109.153 |
   | A | @ | 185.199.110.153 |
   | A | @ | 185.199.111.153 |

   **Tên miền `www` — bản ghi CNAME:**

   | Type | Host/Name | Value |
   |---|---|---|
   | CNAME | www | `<TEN_GITHUB>.github.io` |

   Thay `<TEN_GITHUB>` bằng tên tài khoản hoặc tổ chức GitHub thực tế. Không nhập dấu ngoặc nhọn.
8. Trở lại **Settings → Pages**, đợi DNS cập nhật rồi bật **Enforce HTTPS** khi tùy chọn xuất hiện.

Lưu ý:
- Nên xác minh quyền sở hữu tên miền trong GitHub trước khi cấu hình DNS để giảm nguy cơ domain takeover.
- DNS có thể mất đến 24 giờ để cập nhật. HTTPS có thể cần thêm thời gian để cấp chứng chỉ.
- Không xóa các bản ghi MX/TXT đang dùng cho email nếu chưa hiểu tác động. Nếu tên miền có email, chỉ thêm/sửa các bản ghi website cần thiết.
- Không tạo wildcard DNS `*`.
- Không tự ý thêm AAAA nếu chưa kiểm tra cấu hình IPv6; cấu hình A và CNAME ở trên là đủ cho bước đầu.

## Đăng ký tên miền .vn

`vantruongknowledge.vn` mới là tên miền đã được chọn, chưa có nghĩa là đã đăng ký hoặc còn khả dụng. Kiểm tra WHOIS và đăng ký qua nhà đăng ký .vn trong danh sách chính thức VNNIC: https://vnnic.vn/vi/ten-mien-vn/danh-sach-nha-dang-ky-ten-mien/ . Người đăng ký tại Việt Nam chọn nhà đăng ký trong nước. Lưu tài khoản quản lý tên miền, bật xác thực nhiều lớp và gia hạn tự động nếu phù hợp.

## Việc phải hoàn tất trước khi công bố

1. Thay `hello@vantruongknowledge.vn` trong `script.js` bằng email thật đã được tạo và xác nhận. Hiện tại đây là địa chỉ mẫu; biểu mẫu chỉ mở ứng dụng email bằng `mailto:`, không lưu dữ liệu trên máy chủ.
2. Thay các bài viết/nội dung mẫu bằng nội dung đã biên tập và được duyệt.
3. Bổ sung URL mạng xã hội chính thức, chính sách quyền riêng tư và điều khoản sử dụng nếu thu thập dữ liệu.
4. Kiểm tra quyền sử dụng hình ảnh, font chữ, nội dung và thông tin thương hiệu.
5. Kiểm thử trên điện thoại, máy tính và các trình duyệt phổ biến.

## Giới hạn bản MVP

Đây là website tĩnh, chưa có backend/CMS, tài khoản thành viên, cơ sở dữ liệu, đăng ký nhận tin hoặc trang quản trị. Không nhập dữ liệu nhạy cảm của khách truy cập vào biểu mẫu hiện tại.
