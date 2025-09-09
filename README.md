# Vietnamese Barbershop Backend API

Backend API cho hệ thống quản lý tiệm cắt tóc Việt Nam được xây dựng với Node.js, Express, và SQL Server.

## Phân tích Front-end

### API Endpoints được Front-end sử dụng:

#### Authentication APIs:
- `POST /api/auth/register` - Đăng ký user mới
- `POST /api/auth/login` - Đăng nhập
- `POST /api/auth/logout` - Đăng xuất
- `GET /api/auth/profile` - Lấy thông tin profile

#### Services APIs:
- `GET /api/services` - Lấy danh sách dịch vụ
- `GET /api/services/popular` - Lấy dịch vụ phổ biến
- `GET /api/services/:id` - Lấy chi tiết dịch vụ

#### Barbers APIs:
- `GET /api/barbers` - Lấy danh sách thợ cắt tóc
- `GET /api/barbers/:id` - Lấy chi tiết thợ cắt tóc

#### Bookings APIs:
- `POST /api/bookings` - Tạo đặt lịch mới
- `GET /api/bookings/available-slots` - Lấy khung giờ trống
- `GET /api/bookings/my-bookings` - Lấy đặt lịch của user hiện tại

### Cấu trúc dữ liệu từ Front-end:

#### User Model:
```json
{
  "id": "string",
  "name": "string",
  "email": "string",
  "phone": "string",
  "role": "customer|admin|barber",
  "loyaltyPoints": "number",
  "avatar": "string",
  "isActive": "boolean",
  "createdAt": "string",
  "updatedAt": "string"
}
```

#### Booking Model:
```json
{
  "id": "string",
  "userId": "string",
  "serviceId": "string", 
  "barberId": "string",
  "customerName": "string",
  "customerEmail": "string",
  "customerPhone": "string",
  "bookingDate": "string",
  "bookingTime": "string",
  "notes": "string",
  "status": "pending|confirmed|completed|cancelled",
  "totalPrice": "number",
  "paymentStatus": "pending|paid|refunded"
}
```

#### Service Model:
```json
{
  "id": "string",
  "name": "string",
  "description": "string",
  "price": "number",
  "duration": "number",
  "category": "string",
  "image": "string",
  "isPopular": "boolean",
  "isActive": "boolean",
  "features": "array"
}
```

#### Barber Model:
```json
{
  "id": "string",
  "name": "string",
  "bio": "string",
  "experience": "string",
  "rating": "number",
  "image": "string",
  "specialties": "array",
  "isAvailable": "boolean",
  "phone": "string",
  "email": "string"
}
```

## Công nghệ sử dụng

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **Sequelize** - ORM cho SQL Server
- **SQL Server** - Database
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **Winston** - Logging
- **Jest** - Testing

## Cài đặt

1. **Clone repository và cài đặt dependencies:**
```bash
npm install
```

2. **Cấu hình environment variables:**
```bash
cp .env.example .env
# Chỉnh sửa file .env với thông tin database của bạn
```

3. **Chạy migrations và seeders:**
```bash
npm run db:migrate
npm run db:seed
```

4. **Khởi động server:**
```bash
# Development mode
npm run dev

# Production mode
npm start
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Đăng ký user mới
- `POST /api/auth/login` - Đăng nhập
- `POST /api/auth/logout` - Đăng xuất
- `GET /api/auth/profile` - Lấy thông tin profile
- `PUT /api/auth/profile` - Cập nhật profile

### Services
- `GET /api/services` - Lấy danh sách dịch vụ
- `GET /api/services/:id` - Lấy chi tiết dịch vụ
- `POST /api/services` - Tạo dịch vụ mới (Admin)
- `PUT /api/services/:id` - Cập nhật dịch vụ (Admin)
- `DELETE /api/services/:id` - Xóa dịch vụ (Admin)

### Barbers
- `GET /api/barbers` - Lấy danh sách thợ cắt tóc
- `GET /api/barbers/:id` - Lấy chi tiết thợ cắt tóc
- `POST /api/barbers` - Tạo thợ cắt tóc mới (Admin)
- `PUT /api/barbers/:id` - Cập nhật thợ cắt tóc (Admin)
- `DELETE /api/barbers/:id` - Xóa thợ cắt tóc (Admin)

### Bookings
- `POST /api/bookings` - Tạo đặt lịch mới
- `GET /api/bookings` - Lấy danh sách đặt lịch (Admin)
- `GET /api/bookings/:id` - Lấy chi tiết đặt lịch
- `PUT /api/bookings/:id/status` - Cập nhật trạng thái đặt lịch (Admin)
- `GET /api/bookings/my-bookings` - Lấy đặt lịch của user hiện tại
- `GET /api/bookings/available-slots` - Lấy khung giờ trống

## Tính năng

### Authentication & Authorization
- JWT-based authentication
- Role-based access control (Customer, Admin)
- Password hashing với bcrypt
- Token validation middleware

### Booking System
- Conflict detection cho time slots
- Automatic loyalty points calculation
- Status management workflow
- Available time slots calculation

### Security
- Helmet.js cho security headers
- CORS configuration
- Rate limiting
- Input validation với express-validator
- SQL injection protection với Sequelize

### Logging & Monitoring
- Winston logger với file rotation
- Request logging với Morgan
- Error tracking và reporting
- Health check endpoint

## Testing

```bash
# Chạy tests
npm test

# Chạy tests với coverage
npm run test:coverage
```

## Deployment

1. **Cấu hình production environment:**
```bash
NODE_ENV=production
DB_HOST=your-production-db-host
DB_PASSWORD=your-secure-password
JWT_SECRET=your-super-secure-jwt-secret
```

2. **Build và deploy:**
```bash
npm run build
npm start
```

## API Response Format

### Success Response
```json
{
  "success": true,
  "message": "Operation successful",
  "data": {...},
  "timestamp": "2024-12-01T10:00:00.000Z"
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error message",
  "errors": [...],
  "timestamp": "2024-12-01T10:00:00.000Z"
}
```

### Paginated Response
```json
{
  "success": true,
  "message": "Data retrieved successfully",
  "data": [...],
  "pagination": {
    "total": 100,
    "page": 1,
    "limit": 20,
    "totalPages": 5
  },
  "timestamp": "2024-12-01T10:00:00.000Z"
}
```

## Môi trường phát triển

- Node.js >= 16.x
- SQL Server >= 2019
- npm >= 8.x

## License

MIT License