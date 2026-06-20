<div align="center">

# 📝 tphat_todoApp

**Ứng dụng quản lý công việc (To-Do) full-stack — gọn nhẹ, hiện đại và đầy đủ tính năng CRUD.**

Xây dựng với React 19 + Vite ở frontend và Express + MongoDB ở backend.

<p>
  <img alt="React" src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white" />
  <img alt="Vite" src="https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white" />
  <img alt="Tailwind CSS" src="https://img.shields.io/badge/Tailwind_CSS-4-38BDF8?logo=tailwindcss&logoColor=white" />
  <img alt="Node.js" src="https://img.shields.io/badge/Node.js-18+-339933?logo=nodedotjs&logoColor=white" />
  <img alt="Express" src="https://img.shields.io/badge/Express-4-000000?logo=express&logoColor=white" />
  <img alt="MongoDB" src="https://img.shields.io/badge/MongoDB-Mongoose-47A248?logo=mongodb&logoColor=white" />
  <img alt="License" src="https://img.shields.io/badge/License-ISC-blue" />
</p>

</div>

---

## 📚 Mục lục

- [Giới thiệu](#-giới-thiệu)
- [Tính năng](#-tính-năng)
- [Công nghệ sử dụng](#-công-nghệ-sử-dụng)
- [Cấu trúc dự án](#-cấu-trúc-dự-án)
- [Yêu cầu hệ thống](#-yêu-cầu-hệ-thống)
- [Cài đặt & Chạy dự án](#-cài-đặt--chạy-dự-án)
- [Biến môi trường](#-biến-môi-trường)
- [Tài liệu API](#-tài-liệu-api)
- [Triển khai (Production)](#-triển-khai-production)
- [Lộ trình phát triển](#-lộ-trình-phát-triển)
- [Đóng góp](#-đóng-góp)
- [Giấy phép](#-giấy-phép)

---

## 🎯 Giới thiệu

**tphat_todoApp** là một ứng dụng web quản lý công việc cá nhân theo mô hình **client–server**. Người dùng có thể tạo, chỉnh sửa, đánh dấu hoàn thành và xóa các đầu việc, đồng thời lọc danh sách theo **ngày / tuần / tháng** cùng số liệu thống kê công việc đang làm và đã xong.

Dự án được tổ chức rõ ràng thành hai phần độc lập:

- **`frontend/`** — giao diện người dùng SPA viết bằng React, đóng gói bằng Vite.
- **`backend/`** — REST API viết bằng Express, lưu trữ dữ liệu trên MongoDB qua Mongoose.

---

## ✨ Tính năng

- ✅ **Quản lý công việc đầy đủ (CRUD)** — thêm, sửa, xóa và cập nhật trạng thái công việc.
- 🔄 **Theo dõi trạng thái** — mỗi việc ở trạng thái `active` hoặc `completed`, tự động ghi nhận thời điểm hoàn thành (`completedAt`).
- 🗓️ **Lọc theo thời gian** — xem công việc theo **hôm nay**, **tuần này**, **tháng này** hoặc **tất cả**.
- 📊 **Thống kê nhanh** — đếm số việc đang làm và số việc đã hoàn thành.
- 🎨 **Giao diện hiện đại** — xây dựng trên Tailwind CSS v4 + thư viện component Radix UI / shadcn-style, icon Lucide.
- 🔔 **Thông báo trực quan** — toast notification với Sonner.
- ⚡ **Hiệu năng cao** — trải nghiệm phát triển và build siêu nhanh nhờ Vite.

---

## 🛠 Công nghệ sử dụng

### Frontend
| Thành phần | Công nghệ |
|---|---|
| Thư viện UI | **React 19** |
| Build tool | **Vite 7** |
| Styling | **Tailwind CSS v4**, `tw-animate-css` |
| Component | **Radix UI** (Dialog, Popover, Slot), `cmdk`, `class-variance-authority`, `clsx`, `tailwind-merge` |
| Icon | **Lucide React** |
| Routing | **React Router 7** |
| HTTP Client | **Axios** |
| Thông báo | **Sonner** |
| Chất lượng mã | **ESLint 9** |

### Backend
| Thành phần | Công nghệ |
|---|---|
| Runtime | **Node.js** (ESM) |
| Framework | **Express 4** |
| Cơ sở dữ liệu | **MongoDB** + **Mongoose 8** |
| Cấu hình | **dotenv** |
| CORS | **cors** |
| Dev tool | **nodemon** |

---

## 📂 Cấu trúc dự án

```
tphat_todoApp/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js              # Kết nối MongoDB
│   │   ├── controllers/
│   │   │   └── tasksControllers.js # Logic xử lý CRUD + lọc/thống kê
│   │   ├── models/
│   │   │   └── Task.js            # Mongoose schema cho Task
│   │   ├── routes/
│   │   │   └── tasksRoutes.js     # Định nghĩa các endpoint /api/tasks
│   │   └── server.js             # Điểm khởi chạy Express server
│   └── package.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/           # Các UI component tái sử dụng
│   │   ├── lib/                  # Tiện ích, cấu hình axios
│   │   ├── pages/                # Các trang của ứng dụng
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── components.json
│   └── package.json
│
└── README.md
```

---

## 💻 Yêu cầu hệ thống

- **Node.js** phiên bản **18 trở lên**
- **npm** (đi kèm Node.js)
- Một instance **MongoDB** — chạy cục bộ hoặc dịch vụ đám mây như [MongoDB Atlas](https://www.mongodb.com/atlas)

---

## 🚀 Cài đặt & Chạy dự án

### 1. Clone repository

```bash
git clone https://github.com/thphattt/tphat_todoApp.git
cd tphat_todoApp
```

### 2. Cài đặt & chạy Backend

```bash
cd backend
npm install
```

Tạo file `.env` trong thư mục `backend/` (xem [Biến môi trường](#-biến-môi-trường)), sau đó chạy:

```bash
# Chế độ phát triển (tự reload với nodemon)
npm run dev

# Hoặc chạy production
npm start
```

> Server mặc định chạy tại **http://localhost:3000**

### 3. Cài đặt & chạy Frontend

Mở một terminal khác:

```bash
cd frontend
npm install
npm run dev
```

> Frontend mặc định chạy tại **http://localhost:5173** (đã được backend cấu hình CORS sẵn cho địa chỉ này trong môi trường dev).

---

## 🔐 Biến môi trường

Tạo file `.env` trong thư mục `backend/`:

```env
# Chuỗi kết nối MongoDB (bắt buộc)
MONGODB_CONNECTIONSTRING=mongodb://localhost:27017/tphat_todo

# Cổng chạy server (tùy chọn, mặc định 3000)
PORT=3000

# Môi trường chạy (tùy chọn: development | production)
NODE_ENV=development
```

| Biến | Bắt buộc | Mô tả |
|---|:---:|---|
| `MONGODB_CONNECTIONSTRING` | ✅ | Chuỗi kết nối tới cơ sở dữ liệu MongoDB |
| `PORT` | ❌ | Cổng cho Express server (mặc định `3000`) |
| `NODE_ENV` | ❌ | Xác định chế độ chạy; ở `production` server sẽ phục vụ luôn bản build frontend |

---

## 📡 Tài liệu API

Base URL: `http://localhost:3000/api/tasks`

### Model `Task`

| Trường | Kiểu | Mô tả |
|---|---|---|
| `title` | `String` | Tiêu đề công việc (bắt buộc) |
| `status` | `String` | `active` hoặc `completed` (mặc định `active`) |
| `completedAt` | `Date` | Thời điểm hoàn thành (mặc định `null`) |
| `createdAt` | `Date` | Tự động tạo |
| `updatedAt` | `Date` | Tự động cập nhật |

### Endpoints

#### `GET /api/tasks`
Lấy danh sách công việc kèm thống kê.

**Query params (tùy chọn):**

| Tham số | Giá trị | Mô tả |
|---|---|---|
| `filter` | `today` \| `week` \| `month` \| `all` | Lọc theo khoảng thời gian (mặc định `all`) |

**Ví dụ phản hồi:**
```json
{
  "tasks": [
    {
      "_id": "65f1...",
      "title": "Hoàn thành báo cáo",
      "status": "active",
      "completedAt": null,
      "createdAt": "2026-06-20T08:00:00.000Z",
      "updatedAt": "2026-06-20T08:00:00.000Z"
    }
  ],
  "activeCount": 1,
  "completeCount": 0
}
```

#### `POST /api/tasks`
Tạo công việc mới.

**Body:**
```json
{ "title": "Việc cần làm mới" }
```
**Phản hồi:** `201 Created` — trả về object task vừa tạo.

#### `PUT /api/tasks/:id`
Cập nhật một công việc theo `id`.

**Body (các trường tùy chọn):**
```json
{
  "title": "Tiêu đề mới",
  "status": "completed",
  "completedAt": "2026-06-20T10:00:00.000Z"
}
```
**Phản hồi:** `200 OK` — trả về task đã cập nhật, hoặc `404` nếu không tìm thấy.

#### `DELETE /api/tasks/:id`
Xóa một công việc theo `id`.

**Phản hồi:** `200 OK` — trả về task đã xóa, hoặc `404` nếu không tìm thấy.

---

## 🏗 Triển khai (Production)

Backend đã được thiết lập để phục vụ frontend khi `NODE_ENV=production`:

1. Build frontend:
   ```bash
   cd frontend
   npm run build
   ```
   Lệnh này tạo thư mục `frontend/dist`.

2. Chạy backend ở chế độ production:
   ```bash
   cd backend
   NODE_ENV=production npm start
   ```

Khi đó Express sẽ phục vụ các file tĩnh từ `frontend/dist` và điều hướng mọi route không khớp về `index.html` (hỗ trợ client-side routing của React Router).

---

## 🗺 Lộ trình phát triển

- [ ] Xác thực & phân quyền người dùng (đăng nhập / đăng ký)
- [ ] Gắn nhãn (tag) và mức độ ưu tiên cho công việc
- [ ] Tìm kiếm và sắp xếp nâng cao
- [ ] Chế độ tối (Dark mode)
- [ ] Viết test (unit / integration)
- [ ] Đóng gói Docker & CI/CD

---

## 🤝 Đóng góp

Mọi đóng góp đều được hoan nghênh! Bạn có thể:

1. **Fork** repository này
2. Tạo nhánh tính năng: `git checkout -b feature/ten-tinh-nang`
3. Commit thay đổi: `git commit -m "Thêm tính năng X"`
4. Push lên nhánh: `git push origin feature/ten-tinh-nang`
5. Mở một **Pull Request**

---

## 📄 Giấy phép

Dự án được phát hành theo giấy phép **ISC**.

---

<div align="center">

Được phát triển bởi [**thphattt**](https://github.com/thphattt) • ⭐ Nếu thấy hữu ích, hãy để lại một star cho dự án nhé!

</div>
