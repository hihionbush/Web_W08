# Web Application - Tuần 08

Simple E-commerce App using MVC and Handlebars

## 📋 Yêu cầu

- Node.js (phiên bản 18 trở lên)
- Docker Desktop (để chạy bằng Docker)
- Git (để quản lý mã nguồn)

## 🚀 Cài đặt và Chạy Ứng dụng

### Cách 1: Chạy trực tiếp với Node.js

1. **Clone repository:**
```bash
git clone <repository-url>
cd BTTH_Tuan07
```

2. **Cài đặt dependencies:**
```bash
npm install
```

3. **Cấu hình môi trường:**
   - Copy file `.env.example` thành `.env`
   - Điền các thông tin cấu hình cần thiết trong file `.env`

4. **Chạy migration và seed database (nếu cần):**
```bash
npm run migrate
npm run seed
```

5. **Khởi động ứng dụng:**
```bash
npm start
```

6. **Truy cập ứng dụng:**
   - Mở trình duyệt và truy cập: `http://localhost:3000`

### Cách 2: Chạy với Docker

#### Build Docker Image

```bash
docker build -t <your-dockerhub-username>/web-w08:v1 .
```

#### Chạy Container

```bash
docker run -d -p 3000:3000 --env-file .env --name web-w08-container <your-dockerhub-username>/web-w08:v1
```

**Lưu ý:** Đảm bảo bạn đã tạo file `.env` với các biến môi trường cần thiết trước khi chạy container.

#### Các lệnh Docker hữu ích

- **Xem logs của container:**
```bash
docker logs web-w08-container
```

- **Dừng container:**
```bash
docker stop web-w08-container
```

- **Xóa container:**
```bash
docker rm web-w08-container
```

- **Đẩy image lên Docker Hub:**
```bash
docker login
docker push <your-dockerhub-username>/web-w08:v1
```

### Cách 3: Pull Image từ Docker Hub

Nếu image đã được đẩy lên Docker Hub:

```bash
docker pull <your-dockerhub-username>/web-w08:v1
docker run -d -p 3000:3000 --env-file .env --name web-w08-container <your-dockerhub-username>/web-w08:v1
```

## 📁 Cấu trúc Dự án

```
BTTH_Tuan07/
├── assets/           # Tài nguyên tĩnh (data, images)
├── config/           # Cấu hình (Supabase, database)
├── controllers/      # Controllers xử lý logic
├── db/               # Database và migrations
├── middleware/       # Middleware (auth, etc.)
├── models/           # Models tương tác với database
├── routers/          # Định nghĩa routes
├── views/            # Handlebars templates
├── scripts/          # Các script tiện ích
├── server.js         # Entry point
├── Dockerfile        # Docker configuration
├── .dockerignore     # Files bị bỏ qua khi build Docker
└── .env.example      # Mẫu cấu hình môi trường
```

## 🔧 Scripts NPM

- `npm start` - Chạy ứng dụng
- `npm run dev` - Chạy ứng dụng ở chế độ development với nodemon
- `npm run migrate` - Chạy database migrations
- `npm run seed` - Seed dữ liệu mẫu vào database
- `npm run migrate:rollback` - Rollback migration

## 🔑 Biến Môi trường

Xem file `.env.example` để biết các biến môi trường cần thiết:

- `SUPABASE_URL` - URL của Supabase project
- `SUPABASE_ANON_KEY` - Anon key của Supabase
- `SESSION_SECRET` - Secret key cho session
- `PORT` - Cổng chạy ứng dụng (mặc định: 3000)

## 📦 Dependencies Chính

- Express.js - Web framework
- Express Handlebars - Template engine
- Knex.js - SQL query builder
- Better-SQLite3 - SQLite database
- Supabase - Backend as a Service
- Express Session - Session management
- Bcryptjs - Password hashing

## 🐳 Docker Information

- **Base Image:** node:18-alpine
- **Port:** 3000
- **Working Directory:** /app

## 📝 Ghi chú

- File `.env` không được đóng gói trong Docker image để đảm bảo bảo mật
- Khi triển khai, cần tạo file `.env` riêng trên môi trường production
- Database SQLite được lưu trong thư mục `db/` (cân nhắc sử dụng volume mount trong Docker để persist data)

## 👨‍💻 Tác giả

NGUYEN NGOC BICH HIEN

## 📄 License

ISC
