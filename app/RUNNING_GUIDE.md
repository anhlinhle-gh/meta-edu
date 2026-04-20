# Meta Education - Hướng dẫn chạy ứng dụng

## 📋 Tổng quan
Meta Education là phần mềm quản lý trung tâm ngoại ngữ, xây dựng theo hướng Modular Monolith, API-first, Policy-driven.

**Trạng thái hiện tại:** ✅ **Chạy được** (Phase 1 - Development)
- ✅ Authentication & Login
- ✅ Role-based Access Control  
- ✅ Dashboard cơ bản
- ✅ Database schema & seed data (SQLite)
- 🚧 API routes & CRUD operations (In progress)
- 🚧 Core features UI (In progress)

---

## 🚀 Yêu cầu hệ thống

- **Node.js:** v24.15.0 hoặc cao hơn
- **npm:** v10.7.0 hoặc cao hơn
- **OS:** Windows 10+, macOS 10.14+, Linux
- **RAM:** Tối thiểu 2GB (khuyến nghị 4GB+)
- **Disk:** ~1GB cho dependencies

---

## 📦 Cài đặt ban đầu

### 1. Clone/Download project
```bash
cd "d:\OneDrive - Mobifone\project\AI\METAEDUCATION"
```

### 2. Cài đặt dependencies
```bash
cd app
npm install
```

**Lưu ý:** Nếu bị lỗi khi cài đặt `better-sqlite3`:
```bash
npm install --build-from-source
```

### 3. Khởi tạo database (lần đầu tiên)
```bash
# Tạo database file
npx prisma migrate dev --name init

# Seed dữ liệu test
npx tsx prisma/seed-direct.js
```

**Kết quả mong đợi:**
```
🌱 Seeding Meta Education database with SQL...
✅ Seed data loaded successfully!
📧 Default login: admin@metaedu.vn / Meta@2026
```

---

## ▶️ Chạy ứng dụng

### Chế độ Development (Khuyến nghị)
```bash
cd app
npm run dev
```

**Output mong đợi:**
```
▲ Next.js 16.2.4 (Turbopack)
- Local:         http://localhost:3001
- Network:       http://10.0.1.7:3001
✓ Ready in 1580ms
```

Truy cập: **http://localhost:3001**

### Chế độ Production
```bash
npm run build
npm run start
```

---

## 🔐 Đăng nhập Test

### Demo Accounts
Tất cả tài khoản đều sử dụng chung mật khẩu: **`Meta@2026`**

| Email | Vai trò | Quyền |
|-------|---------|-------|
| `admin@metaedu.vn` | Admin | Full quyền |
| `giamdoc@metaedu.vn` | Giám đốc | Full quyền |
| `quanly@metaedu.vn` | Quản lý trung tâm | Full quyền |
| `ketoan@metaedu.vn` | Kế toán trưởng | Full quyền |
| `teacher1@metaedu.vn` | Giáo viên | Quyền giới hạn |
| `teacher2@metaedu.vn` | Giáo viên | Quyền giới hạn |

### Bước đăng nhập
1. Truy cập **http://localhost:3001/login**
2. Nhập email: `admin@metaedu.vn`
3. Nhập mật khẩu: `Meta@2026`
4. Nhấn **Đăng nhập**
5. Sẽ chuyển đến **Dashboard**

---

## 📂 Cấu trúc project

```
app/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── login/              # Trang đăng nhập
│   │   ├── dashboard/          # Bảng điều khiển chính
│   │   ├── api/                # API Routes (development)
│   │   ├── globals.css         # Global styles
│   │   └── layout.tsx          # Root layout
│   ├── components/
│   │   ├── layout/
│   │   │   └── shell.tsx       # Sidebar & Navigation
│   │   └── ui/
│   │       └── toaster.tsx     # Toast notifications
│   └── lib/
│       ├── auth.ts            # NextAuth configuration
│       ├── prisma.ts          # PrismaClient singleton
│       └── utils.ts           # Utility functions
├── prisma/
│   ├── schema.prisma          # Database schema (17 models)
│   ├── migrations/            # Database migrations
│   └── seed-direct.js         # Seed script
├── public/                     # Static files
├── package.json               # Dependencies
├── tsconfig.json              # TypeScript config
├── next.config.ts             # Next.js config
└── .env                        # Environment variables
```

---

## 🗄️ Database

### Type: SQLite (file-based)
**Location:** `prisma/dev.db`

### Schema Overview
- **17 Models:** User, Role, Branch, Course, Level, Class, ClassSession, Student, ParentGuardian, Enrollment, Attendance, MakeupRequest, TransferRequest, PaymentReceipt, RefundRequest, Assessment, Setting, AuditLog, FileAttachment

### Test Data
- **Roles:** 6 roles (super_admin, admin, director, center_manager, chief_accountant, teacher)
- **Users:** 6 test users (admin, director, manager, accountant, 2 teachers)
- **Courses:** IELTS, Teens English
- **Levels:** 9 levels (5 IELTS + 4 Teens)
- **Classes:** 4 classes (2 IELTS + 2 Teens)
- **Settings:** 10+ system policies configured

### Reset Database
```bash
# Xóa database và tạo mới
rm prisma/dev.db
npx prisma migrate dev --name init
npx tsx prisma/seed-direct.js
```

---

## 🛠️ Commands thường dùng

```bash
# Development
npm run dev                     # Start dev server (port 3001)

# Build & Deployment
npm run build                   # Build for production
npm run start                   # Start production server

# Database
npx prisma migrate dev          # Create & apply migrations
npx prisma studio              # Open Prisma Studio UI
npx prisma db push             # Push schema to database
npx tsx prisma/seed-direct.js  # Seed test data

# Code Quality
npm run lint                    # Run ESLint
npm run type-check             # Type checking with TypeScript
```

---

## ⚙️ Cấu hình

### Environment Variables (.env)
```
DATABASE_URL="file:./dev.db"
NEXTAUTH_SECRET="your-secret-key-here"
NEXTAUTH_URL="http://localhost:3001"
NODE_ENV="development"
```

### NextAuth
- **Strategy:** JWT (JSON Web Tokens)
- **Provider:** Credentials (Email + Password)
- **Session Duration:** Default (30 ngày)
- **Session Callback:** Includes user role, branch info

---

## 🐛 Troubleshooting

### ❌ "Port 3000 is already in use"
**Solution:** 
- App sẽ tự động chuyển sang port 3001
- Hoặc kill process: `netstat -ano | findstr :3000` → `taskkill /PID <PID> /F`

### ❌ "Cannot find module '@prisma/client'"
**Solution:**
```bash
npx prisma generate
npm install
```

### ❌ Login không hoạt động
**Kiểm tra:**
1. Database đã được seed chưa: `npx tsx prisma/seed-direct.js`
2. Mật khẩu đúng không: `Meta@2026`
3. Email chính xác không: `admin@metaedu.vn`

### ❌ "Slow filesystem detected"
**Nguyên nhân:** OneDrive/Network drive
**Solution:** Di chuyển project vào C:\ hoặc D:\ (local drive)

### ❌ "SSL certificate problem"
**Solution (dev only):**
```bash
set NODE_TLS_REJECT_UNAUTHORIZED=0
npm run dev
```

---

## 📝 Features implemented (Phase 1)

✅ **Authentication**
- Login/Logout
- Role-based access control
- JWT token management
- Session persistence

✅ **User Management**
- User creation (admin only)
- Role assignment
- Status management (active/inactive)

✅ **Dashboard**
- User-specific dashboard
- Statistics cards (placeholder)
- Module shortcuts
- Responsive design

✅ **Database**
- 17 models schema
- SQLite integration
- Migration system
- Seed data

🚧 **In Development**
- API routes for CRUD
- Student management UI
- Class management UI
- Enrollment system
- Attendance tracking
- Finance management
- Reports & exports

---

## 📚 Next Steps

### Immediate (This week)
1. [ ] Create API routes for core entities
2. [ ] Implement student management CRUD
3. [ ] Build class management interface
4. [ ] Add enrollment functionality

### Short-term (This month)
1. [ ] Attendance system
2. [ ] Finance management (payments, refunds)
3. [ ] Makeup classes management
4. [ ] Transfer requests
5. [ ] Basic reports

### Medium-term (Phase 1 completion)
1. [ ] Assessment/Score management
2. [ ] Complete audit logging
3. [ ] Export to Excel/PDF
4. [ ] Settings management UI
5. [ ] UAT & bug fixes

---

## 🔗 Useful Links

- **Next.js Docs:** https://nextjs.org/docs
- **Prisma Docs:** https://www.prisma.io/docs
- **NextAuth.js:** https://next-auth.js.org
- **Tailwind CSS:** https://tailwindcss.com

---

## 📞 Support

**Common Issues:**
- Database not initializing? → Run seed script again
- Login failing? → Check .env file and database
- Port conflicts? → Use kill command or change port in next.config.ts

---

## 📄 Specification

Full specification: See `spec_output.txt` in project root

**Key Requirements:**
- Policy-driven architecture ✅
- Role-based access control ✅
- Audit logging ✅
- Multi-branch ready ✅
- Phase 1 scope: Internal ops, Admin/Director focus ✅

---

**Last Updated:** April 20, 2026
**Version:** 0.1.0 (Development)
**Status:** ✅ Ready for testing
