# Roadmap (tuần tự)

Dự án được xây theo từng phần. **Không cắm lỗi bảo mật ở các phase đầu.** Cắm lỗi có chủ đích chỉ thực hiện ở Phase 8.

## Phase 0 — Khung project (hiện tại)
- Tạo cấu trúc thư mục và tài liệu.
- Không Docker, không backend, không 4 site.
- Đầu ra: `README.md`, `LICENSE`, `.gitignore`, `docs/*`, `apps/www/`.

## Phase 1 — `apps/www` (public site)
- React + Vite, chạy local.
- Trang công khai: landing, bản tin Vùng Xám, tuyển sinh, giới thiệu, liên hệ.
- Mock data tĩnh, UI/UX phế thổ, responsive.
- Không có lỗ hổng có chủ đích.

## Phase 2 — `apps/portal`
- React + Vite, chạy local (port riêng).
- UI: đăng nhập, hồ sơ, điểm, lịch, thông báo (mock data).
- Sạch, không cắm lỗi.

## Phase 3 — `apps/dkmh`
- React + Vite, chạy local.
- UI: danh sách mô-đun/lớp, lọc, đăng ký/hủy, sĩ số/tín chỉ (mock).
- Sạch, không cắm lỗi.

## Phase 4 — `apps/courses`
- React + Vite, chạy local.
- UI: khóa học, học liệu, nộp bài, thảo luận (mock).
- Sạch, không cắm lỗi.

## Phase 5 — `api` (backend chung, sạch)
- NestJS + PostgreSQL.
- Endpoint: auth, users, profile, grades, courses, classes, enrollments, submissions.
- Validation, phân quyền server-side đúng, CORS cấu hình đúng.

## Phase 6 — Tích hợp
- Nối 4 frontend vào `api`.
- Luồng thật: login/profile/grades/enrollments/submissions.

## Phase 7 — Hạ tầng local
- Docker Compose + Nginx reverse proxy.
- Domain local `*.ashfall.local`, bind `127.0.0.1`.

## Phase 8 — Cắm lỗi có chủ đích (sau cùng)
- Bật `LAB_VULNS=on`.
- Cắm lỗi theo module: IDOR/mass assignment/broken access control, race condition/bypass logic, upload/XSS, config/CORS/info exposure.
- Viết `docs/vuln-matrix.md` và kịch bản retest.
