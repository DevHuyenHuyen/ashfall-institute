# ASHFALL NETWORK — Mạng lưới Khu Trú Ẩn Vùng Xám

> "Nối lại những ánh sáng còn sót trong tro tàn."

**Ashfall Network** là một website theo chủ đề viễn tưởng / mạt thế / phế thổ, mô phỏng cổng thông tin công khai của mạng lưới các khu trú ẩn ở Vùng Xám.

Dự án được xây **từng phần, tuần tự**. Ưu tiên hiện tại là hoàn thiện website (giao diện, nội dung, chức năng sạch). Việc pentest sẽ thực hiện **sau** khi website hoàn chỉnh, bằng cách trích một phần phù hợp để cấy lỗi có chủ đích trong môi trường local.

## Định hướng
- Hoàn thiện website trước, pentest để sau.
- Giai đoạn đầu: sạch, không cắm lỗi bảo mật.
- Chỉ khi chuyển sang giai đoạn lab: mới cấy lỗi có chủ đích và chỉ chạy local/mạng cô lập.

## Tiền đề
Năm 2189, sau “Đại Sụp Đổ”, các thành phố trở thành phế thổ. Những khu sống sót còn lại nằm rải rác trong **Vùng Xám**. Ashfall Network được dựng lên như cổng thông tin chung để các khu trú ẩn công bố tình trạng, phát cảnh báo, chia sẻ bản tin và tiếp nhận tín hiệu liên lạc từ người sống sót.

## Trạng thái hiện tại
- [x] Khung project + tài liệu
- [x] `apps/www` — website cổng thông tin Ashfall Network (React + Vite)
- [ ] Hoàn thiện nội dung/chức năng `www`
- [ ] (Sau) Trích phần phù hợp để làm bài lab pentest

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
    └── www/          # website chính
```

## Chạy `www`
```bash
cd apps/www
npm install
npm run dev
# http://127.0.0.1:3000
```

## License
MIT (xem `LICENSE`).
