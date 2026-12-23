# ASHFALL INSTITUTE — Học viện Tro Tàn

> "Kiến thức là nguồn sáng cuối cùng trong tro tàn."

**Ashfall Institute** là dự án web theo chủ đề viễn tưởng / mạt thế / phế thổ, mô phỏng hệ thống website của một trường học (trang công khai, cổng sinh viên, đăng ký môn, LMS).

Dự án được xây dựng **tuần tự theo từng phần**. Giai đoạn đầu tập trung vào giao diện và chức năng sạch (không cắm lỗi). Các phần pentest/lab có chủ đích sẽ được thêm ở phase sau.

## ⚠️ Định hướng an toàn
- Khi bước sang phase lab bảo mật, dự án sẽ có **lỗ hổng có chủ đích** và chỉ dùng cho **môi trường local/mạng cô lập**.
- Không dùng dữ liệu thật, mật khẩu thật, hoặc token thật.
- Không triển khai bản lab có lỗ hổng lên Internet công khai.

## Tiền đề (concept)
Năm 2189, sau “Đại Sụp Đổ”, phần lớn đô thị trở thành phế thổ. Khu sinh tồn còn lại gọi là **Vùng Xám**. ASHFALL INSTITUTE được thành lập để đào tạo nhân lực giữ cho các khu trú ẩn vận hành: sinh tồn học, cơ khí phế liệu, y thuật dã chiến, và truyền tin vô tuyến.

Hệ thống web mô phỏng theo cấu trúc trường học:
- `www` — trang công khai: tin tức/bản tin Vùng Xám, tuyển sinh, giới thiệu.
- `portal` — cổng học viên/giảng viên/cán bộ: hồ sơ, điểm, lịch (sẽ làm ở phase sau).
- `dkmh` — đăng ký mô-đun huấn luyện (sẽ làm ở phase sau).
- `courses` — LMS học liệu & nộp bài (sẽ làm ở phase sau).
- `api` — backend dùng chung (sẽ làm ở phase sau).

## Trạng thái hiện tại
- [x] Phase 0: Khung project + tài liệu
- [ ] Phase 1: `apps/www` (React + Vite, UI phế thổ, mock data)
- [ ] Phase 2: `apps/portal`
- [ ] Phase 3: `apps/dkmh`
- [ ] Phase 4: `apps/courses`
- [ ] Phase 5: `api` (NestJS, sạch)
- [ ] Phase 6: Tích hợp frontend + backend
- [ ] Phase 7: Docker/Nginx/local domains
- [ ] Phase 8: Cắm lỗ hổng có chủ đích (pentest lab)

## Cấu trúc
```text
.
├── README.md
├── LICENSE
├── .gitignore
├── docs/
│   ├── premise.md
│   └── roadmap.md
└── apps/
    └── www/          # Phase 1
```

## Phát triển
Hiện tại đang ở **Phase 0** (khung). Phase 1 sẽ bắt đầu với `apps/www`.

## License
MIT (xem `LICENSE`).
