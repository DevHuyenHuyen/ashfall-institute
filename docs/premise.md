# Tiền đề — ASHFALL INSTITUTE

## Bối cảnh
**Năm 2189.** Sau *Đại Sụp Đổ* — chuỗi xung đột tài nguyên, sụp đổ chuỗi cung ứng và bão phóng xạ — các đô thị lớn bị bỏ hoang và trở thành phế thổ. Những vùng còn có thể sinh sống được gọi là **Vùng Xám (The Grey Zone)**: không an toàn, nhưng chưa chết hẳn.

Trong Vùng Xám, tri thức kỹ thuật trở thành tài nguyên sống còn: biết lọc nước, sửa máy phát, xử lý vết thương, và giữ liên lạc vô tuyến đồng nghĩa với việc một khu trú ẩn tồn tại thêm một ngày.

## Học viện Tro Tàn
**ASHFALL INSTITUTE (Học viện Tro Tàn)** được thành lập như một học viện huấn luyện dân sự để giữ cho các khu trú ẩn vận hành. Học viện vận hành theo mô hình trường học: có tuyển sinh, môn học (mô-đun huấn luyện), giảng viên, hồ sơ học viên, điểm đánh giá năng lực, và hệ thống học liệu.

## Tông giọng & hình ảnh
- **Tông giọng:** nghiêm túc, thực dụng, kiểu tài liệu/bản tin sinh tồn; vẫn giữ cảm giác “cổng thông tin trường học”.
- **Hình ảnh:** phế thổ viễn tưởng — kim loại han gỉ, bê tông nứt, tro bụi, ánh amber cảnh báo, xanh độc phát quang nhẹ, bản đồ khu trú ẩn, dấu hiệu bức xạ.
- **Nguyên tắc UI:** đẹp nhưng dùng được (readable, rõ trạng thái, responsive).

## Các khu vực hệ thống (mô phỏng web trường học)
- **www (Public Terminal):** trang công khai cho người ngoài khu trú ẩn — bản tin Vùng Xám, thông báo cảnh báo, tuyển sinh, giới thiệu học viện.
- **portal (Citizen Portal):** cổng cho học viên/giảng viên/cán bộ — hồ sơ, bảng điểm, lịch, thông báo cá nhân.
- **dkmh (Module Registry):** đăng ký mô-đun huấn luyện — sĩ số lớp, tín chỉ sinh tồn, tiên quyết.
- **courses (Archive Node / LMS):** kho học liệu và nộp bài nhiệm vụ.

## Mẫu dữ liệu (định hướng)
- **Mô-đun:** Sinh tồn học cơ bản, Cơ khí phế liệu, Y thuật dã chiến, Truyền tin vô tuyến, Bản đồ & Trinh sát, Lọc nước & Môi trường.
- **Vai trò:** Học viên (student), Giảng viên (teacher), Cán bộ vận hành (admin).
- **Trạng thái:** OPEN / LOCKED / RADIATION ALERT / FULL / REGISTERED.
