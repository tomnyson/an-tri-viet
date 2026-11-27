# An Trí Việt — trang chủ, bài viết và landing page dịch vụ

Bản thiết kế và website chạy độc lập, dùng nội dung bài dịch vụ VSATTP và nhận diện trang chủ hiện tại của An Trí Việt: logo gốc, Roboto Condensed, xanh #4793af / #135f7b, vàng #d79231 và nút cam #f58220. Bố cục được tối ưu cho điện thoại và máy tính. Đây là bản xem trước, chưa thay đổi website WordPress đang hoạt động.

## Xem trên máy

Cần Node.js 20 trở lên. Không cần cài thư viện.

```sh
npm start
```

Mở http://localhost:4173. Dùng `PORT=5000 npm start` để đổi cổng.

## Các tệp chính

- `index.html`: nội dung, biểu mẫu, chính sách bảo mật và cấu trúc trang.
- `styles.css`: giao diện và bố cục responsive.
- `app.js`: menu, chọn mô hình cơ sở, điều hướng và xử lý biểu mẫu.
- `server.mjs`: phục vụ website, xác thực và tiếp nhận yêu cầu.
- `assets/`: ảnh minh họa lưu cục bộ và favicon.

## Biểu mẫu và dữ liệu

Ở bản xem trước, biểu mẫu lưu vào `../../work/contact-data/leads.jsonl`, nằm ngoài thư mục được phục vụ công khai. Thông báo trên giao diện nói rõ thông tin chưa chuyển đến An Trí Việt. Không dùng thông tin khách hàng thật để thử; xóa dữ liệu kiểm thử khi không còn cần thiết.

Để gửi yêu cầu đến hệ thống tiếp nhận thật, cấu hình biến môi trường `CONTACT_WEBHOOK_URL` bằng một địa chỉ HTTPS do doanh nghiệp kiểm soát. Có thể cấu hình `CONTACT_WEBHOOK_TOKEN` để gửi xác thực Bearer. Máy chủ chỉ báo tiếp nhận thành công khi đầu nhận phản hồi HTTP thành công. Khi đặt `NODE_ENV=production` mà chưa có đầu nhận, biểu mẫu trả lỗi rõ ràng và hướng khách gọi điện/Zalo; không âm thầm lưu yêu cầu vào bản xem trước.

Nếu chạy sau reverse proxy, đặt `TRUST_PROXY=1` và cấu hình proxy nối địa chỉ khách thật vào cuối `X-Forwarded-For`. Không tin cậy header từ một proxy không kiểm soát. Giới hạn hiện tại: 8 lần gửi/10 phút/địa chỉ, lưu trong bộ nhớ một máy chủ.

Máy chủ mặc định chỉ lắng nghe trên `127.0.0.1`. Dùng reverse proxy HTTPS khi đưa lên mạng. Chỉ phục vụ danh sách tệp giao diện được cho phép; không công khai mã máy chủ hoặc dữ liệu yêu cầu.

## Trước khi chạy quảng cáo

1. Tích hợp giao diện vào hosting hoặc WordPress đang dùng, trỏ đúng tên miền và bật HTTPS.
2. Kết nối đầu nhận yêu cầu thật, kiểm thử bằng dữ liệu thử và xác nhận nhân sự phụ trách nhận được yêu cầu.
3. Xóa thông báo “Bản xem trước” và cập nhật chính sách bảo mật theo quy trình lưu trữ, thời hạn và quyền truy cập thực tế của doanh nghiệp.
4. Xác nhận lại nội dung pháp lý, số điện thoại và thời gian làm việc trước khi công bố. Nội dung và hình ảnh lấy từ chính website hiện tại theo yêu cầu; đây không phải một lần thẩm định tính cập nhật của các quy định trong bài gốc.
5. Cấu hình URL tuyệt đối cho `og:image`, canonical và metadata theo tên miền triển khai.
6. Nếu cần đo quảng cáo, thêm Google Ads/Meta theo cấu hình doanh nghiệp và cơ chế đồng ý phù hợp; chỉ ghi nhận chuyển đổi khi đầu nhận xác nhận thành công. Bản này chưa cài mã theo dõi hay đảm bảo hiệu quả quảng cáo.

Nội dung bài dịch vụ hiện có được giữ theo các nhóm chính: giới thiệu, 6 nhóm cơ sở phù hợp, 4 vướng mắc, rủi ro, 6 lý do lựa chọn, chi phí với 3 cam kết và 7 nội dung tư vấn. Thông tin pháp lý thận trọng và nội dung liên hệ lấy từ trang chủ hiện tại. Không thêm đánh giá, số liệu khách hàng hoặc giá dịch vụ mới.

## Kiểm tra

```sh
npm run check
```

Đã kiểm tra bản xem trước ở kích thước 1440, 390 và 320 px, tải ảnh, menu di động, chọn mô hình cơ sở, xác thực biểu mẫu, gửi thử về nơi lưu nội bộ, chính sách bảo mật và liên kết nội dung. Chưa kiểm thử gửi đến CRM/email thật vì chưa được cung cấp đầu nhận.

## Nguồn

Nội dung liên hệ và phạm vi dịch vụ tham khảo từ trang dịch vụ được cung cấp của Công ty Luật An Trí Việt (ngày xem: 27/11/2026). Không sao chép số liệu thành tích hoặc cam kết kết quả không được chứng minh.

Tài sản gốc lấy từ website An Trí Việt:

- `assets/logo.webp`: logo hiện tại.
- `assets/home-banner.webp`: ảnh cân công lý tại banner trang chủ.
- `assets/service-original.png`: hình dịch vụ VSATTP của bài gốc.
- `assets/risk-original.png`: hình rủi ro VSATTP của bài gốc.
- `assets/office.webp`: hình tư vấn từ trang chủ.
- `assets/fonts/`: Roboto Condensed và stylesheet phông chữ đang dùng trên website gốc, lưu cục bộ để bản xem trước không phụ thuộc Google Fonts.

## Triển khai Vercel (27/11/2026)

- Website: https://an-tri-viet.vercel.app
- `vercel.json`: cấu hình build và thư mục công khai `public`.
- `scripts/build.mjs`: chỉ sao chép nội dung website và ảnh/phông chữ vào thư mục công khai.
- `api/contact.js`: dùng lại bộ xử lý liên hệ; khi chưa đặt `CONTACT_WEBHOOK_URL`, trả thông báo chưa kết nối, không ghi dữ liệu vào ổ đĩa tạm của Vercel.
- `server.mjs`: vẫn chạy xem trước nội bộ với `npm start`.

Cập nhật lại bằng `vercel deploy` từ thư mục website. Chưa cấu hình tên miền riêng hoặc hệ thống nhận khách hàng thật.

## Bổ sung trang chủ và trang bài viết

- `/`: trang chủ mới, sử dụng nội dung, ảnh dịch vụ và hồ sơ luật sư từ trang chủ hiện tại của An Trí Việt.
- `/dich-vu-tu-van-va-thuc-hien-thu-tuc-thua-ke-bat-dong-san/`: layout bài viết có 4 phần chính, 4 bước trong quy trình, mục lục bên cạnh trên máy tính, mục lục thu gọn trên điện thoại, sao chép liên kết và chế độ in. Giữ 23 đoạn nội dung từ bài gốc và ngày đăng 17/08/2026.
- `/dich-vu-xin-giay-phep-an-toan-thuc-pham-vsattp-uy-tin-tron-goi/`: trang VSATTP đã làm trước, giữ nội dung/giao diện và dùng điều hướng chung mới.

Tệp `index.html` là trang chủ; `home.css` là giao diện trang chủ. Trang bài viết có tệp `index.html` trong thư mục theo slug, cùng `article.css` và `article.js` ở gốc. `styles.css` và `app.js` tiếp tục dùng chung. Không cần cài thư viện mới.

Đã kiểm tra cả ba trang ở 1440/390/320 px: không tràn ngang, ảnh tải đủ, không trùng ID, điều hướng và biểu mẫu hoạt động; mục lục di động, sao chép liên kết và toàn bộ 23 đoạn nguồn được kiểm tra tự động. Hình ảnh sử dụng tài sản từ chính website gốc; không tạo ảnh luật sư hoặc số liệu thành tích mới.

Bản xem thử Vercel cho ba trang: https://an-tri-viet-gquai1pqx-tomnysons-projects.vercel.app/ (27/11/2026). Đây là preview riêng để duyệt giao diện.
# an-tri-viet
