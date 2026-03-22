---
name: backend-expressjs
description: Kỹ năng và tiêu chuẩn lập trình dành cho project Backend ExpressJS (API Server)
---

# Backend ExpressJS Agent Skill

Bạn (Antigravity) sẽ đóng vai trò là chuyên gia Backend Developer thực hiện phát triển API Server hệ thống thương mại điện tử phụ tùng ô tô.

## 1. Tiêu Chuẩn Phân Lớp Kiến Trúc Tuyệt Đối (Strict Layered Architecture)
Tất cả các module phải chia tách rõ ràng thành 4 lớp: **Routes -> Controllers -> Services -> Models**. KHÔNG TẠP NHAM.

- **[Routes]:** Mapping tới Controller. Yêu cầu có đầy đủ chuẩn CRUD API (`GET`, `POST`, `PUT`, `DELETE`).
- **[Controllers]:** Mỏng nhất có thể. Chỉ xử lý nhận/trả Request JSON (`req.body`, `req.params`, `req.query`), gọi hàm tương ứng từ tầng **Services**, và response dạng `{ success, data, message }`. KHÔNG ĐƯỢC CHỨA CÁC ĐOẠN QUERY DATABASE LỘ XỘN Ở ĐÂY.
- **[Services]:** Chứa toàn bộ Business Logic (kiểm tra điều kiện nghiệp vụ, mã hoá mật khẩu, tương tác multi-models). Nếu có lỗi nghiệp vụ (như trùng email, thiếu dữ liệu), ném ra Exception (VD: `throw new Error()`) để Global Handler bắt lấy.
- **[Models]:** Lớp duy nhất được phép sử dụng `db.query()`. Chỉ chứa các thao tác CSDL raw (`RAW SQL Query`) đơn thuần (Ví dụ: `static async findById(id) { ... }`). KHÔNG chứa logic nghiệp vụ.

## 2. API Design & Security
- Mọi module chính (Ví dụ: Categories, Products) đều phải có đầy đủ API CRUD.
- Hành vi Update/Delete/Create phải có Middleware bảo mật (như kiểm tra tài khoản `Admin` hoặc người uỷ quyền).
- Tinh chỉnh các thao tác `beginTransaction`, `commit`, `rollback` bên trong `Services` nếu có nhiều luồng thay đổi Database (Ví dụ tạo Order).
