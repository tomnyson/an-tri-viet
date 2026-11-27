# An Trí Việt — trang chủ, bài viết và landing page dịch vụ

Bản thiết kế và website chạy độc lập, dùng nội dung bài dịch vụ VSATTP và nhận diện trang chủ hiện tại của An Trí Việt: logo gốc, Roboto Condensed, xanh #4793af / #135f7b, vàng #d79231 và nút cam #f58220. Bố cục được tối ưu cho điện thoại và máy tính. Đây là bản xem trước, chưa thay đổi website WordPress đang hoạt động.

## Website tĩnh (static) – 3 trang chung một site

Toàn bộ website là HTML/CSS/JS tĩnh, không có máy chủ hay API. Ba trang nằm chung một site và menu chính của mỗi trang có 3 liên kết để chuyển qua lại:

- `/` – Trang chủ (`index.html`, `home.css`)
- `/dich-vu-tu-van-va-thuc-hien-thu-tuc-thua-ke-bat-dong-san/` – Bài viết thừa kế (`article.css`, `article.js`)
- `/dich-vu-xin-giay-phep-an-toan-thuc-pham-vsattp-uy-tin-tron-goi/` – Landing page VSATTP

`styles.css` và `app.js` dùng chung. `polish.css` (nạp sau cùng) tinh chỉnh chữ, độ tương phản, hover và chiều sâu theo màu site chính: `#4793af`, `#135f7b`, `#d79231`, CTA `#f58220`, chữ `#333`. Màu chữ đã được kiểm tra tự động trên cả 3 trang, đạt chuẩn tương phản WCAG AA (≥ 4.5:1); teal, gold, cam dùng cho chữ/nút là biến thể đậm hơn của màu thương hiệu (`--teal`, `--gold-text`, `--gold-button`, `--orange` trong `polish.css`). `home.css` là layout trang chủ viết lại, giữ nguyên nội dung. `carousel.js` chạy carousel Đội ngũ (3 người/lượt trên máy tính, tự chạy 4,5 giây, có chấm và nút trước/sau, dừng khi rê chuột/chạm, không cần thư viện). `effects.js` thêm bóng header khi cuộn và hiệu ứng hiện dần khi cuộn; tự tắt khi người dùng bật giảm chuyển động và khi in. Mọi đường dẫn ảnh, CSS, JS và liên kết nội bộ là đường dẫn tương đối, nên có thể đặt thư mục `public/` lên bất kỳ hosting tĩnh nào (Vercel, Netlify, GitHub Pages, hosting thường), kể cả trong thư mục con.

## Xem trên máy

```sh
npm run build   # sao chép trang và ảnh vào public/
npm start       # build rồi phục vụ public/ tại http://localhost:4173
```

Không có Node? Dùng `python3 -m http.server 4173` trong thư mục `public/`.

## Biểu mẫu

Biểu mẫu chỉ kiểm tra dữ liệu trên trình duyệt (họ tên, số điện thoại, đồng ý), sau đó hiện thông báo “Bản demo tĩnh” và **không gửi hoặc lưu thông tin ở đâu cả**. Khách cần liên hệ thật qua hotline hoặc Zalo. Khi triển khai chính thức, nối biểu mẫu vào dịch vụ nhận form của doanh nghiệp (CRM, email, Google Form…) trong `app.js`.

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

Đã kiểm tra bản tĩnh ở 1440, 390 và 320 px: cả 3 trang không tràn ngang, ảnh và phông tải đủ, không lỗi 404 hay lỗi JS, menu đánh dấu đúng trang hiện tại, biểu mẫu hiện thông báo demo.

## Nguồn

Nội dung liên hệ và phạm vi dịch vụ tham khảo từ trang dịch vụ được cung cấp của Công ty Luật An Trí Việt (ngày xem: 27/11/2026). Không sao chép số liệu thành tích hoặc cam kết kết quả không được chứng minh.

Tài sản gốc lấy từ website An Trí Việt:

- `assets/logo.webp`: logo hiện tại.
- `assets/home-banner.webp`: ảnh cân công lý tại banner trang chủ.
- `assets/service-original.png`: hình dịch vụ VSATTP của bài gốc.
- `assets/risk-original.png`: hình rủi ro VSATTP của bài gốc.
- `assets/office.webp`: hình tư vấn từ trang chủ.
- `assets/fonts/`: Roboto Condensed Variable (độ đậm 300–800, đúng font của luatantriviet.vn), lưu cục bộ để không phụ thuộc Google Fonts.

## Triển khai Vercel (27/11/2026)

- Website: https://an-tri-viet.vercel.app
- `vercel.json`: chạy `npm run build` và phục vụ thư mục tĩnh `public`; không có serverless function.
- `scripts/build.mjs`: chỉ sao chép trang, ảnh và phông chữ vào `public/`.

Cập nhật lại bằng `vercel deploy --prod` từ thư mục website.

## Bổ sung trang chủ và trang bài viết

- `/`: trang chủ mới, đủ các mục như trang chủ luatantriviet.vn (xem 27/11/2026): Dịch vụ luật sư, Giới thiệu, Dịch vụ tiêu biểu (8 bài), Đội ngũ (4 thành viên), Tin tức pháp luật (5 bài), Dịch vụ pháp lý trọng điểm (6 thẻ kèm bài liên quan), Đăng ký nhận tư vấn và Thông tin pháp lý.
- `/dich-vu-tu-van-va-thuc-hien-thu-tuc-thua-ke-bat-dong-san/`: layout bài viết có 4 phần chính, 4 bước trong quy trình, mục lục bên cạnh trên máy tính, mục lục thu gọn trên điện thoại, sao chép liên kết và chế độ in. Giữ 23 đoạn nội dung từ bài gốc và ngày đăng 17/08/2026.
- `/dich-vu-xin-giay-phep-an-toan-thuc-pham-vsattp-uy-tin-tron-goi/`: trang VSATTP đã làm trước, giữ nội dung/giao diện và dùng điều hướng chung mới.

Tệp `index.html` là trang chủ; `home.css` là giao diện trang chủ. Trang bài viết có tệp `index.html` trong thư mục theo slug, cùng `article.css` và `article.js` ở gốc. `styles.css` và `app.js` tiếp tục dùng chung. Không cần cài thư viện mới.

Đã kiểm tra cả ba trang ở 1440/390/320 px: không tràn ngang, ảnh tải đủ, không trùng ID, điều hướng và biểu mẫu hoạt động; mục lục di động, sao chép liên kết và toàn bộ 23 đoạn nguồn được kiểm tra tự động. Hình ảnh sử dụng tài sản từ chính website gốc; không tạo ảnh luật sư hoặc số liệu thành tích mới.

Bản xem thử Vercel cho ba trang: https://an-tri-viet-gquai1pqx-tomnysons-projects.vercel.app/ (27/11/2026). Đây là preview riêng để duyệt giao diện.
# an-tri-viet
