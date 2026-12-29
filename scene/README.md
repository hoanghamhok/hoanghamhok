# Quán phở bên kia đường

[![Một đêm mưa bên cửa sổ](../assets/rain.webp)](rain.js)

Mở `index.html` trong trình duyệt để xem cảnh động. Không cần cài thư viện. Thêm `?still` vào cuối địa chỉ để dừng ở khung hình thứ 15.

Cảnh được vẽ trên Canvas 320 × 112 rồi phóng to 4 lần. Mỗi vòng kéo dài 8 giây, gồm 96 khung hình. Các lớp nằm trong [rain.js](rain.js).

- `skyline` vẽ phố, biển phở và mưa ngoài trời.
- `room` vẽ cửa sổ, giọt nước trên kính và căn phòng.
- `furniture` vẽ đèn, màn hình CRT và cốc mì.
- `listener` vẽ người ngồi bên bàn.

Mỗi khung hình dùng cùng một hạt giống ngẫu nhiên để nhà cửa và dây điện đứng yên khi mưa rơi. Thử gọi `paint(0.5)` trong Console ở chế độ ảnh tĩnh để xem cảnh ở giây thứ tư.
