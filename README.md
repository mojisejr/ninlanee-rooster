# 🐓 Ninlanee Farm - สุดยอดระบบทะเบียนไก่ชน

> ระบบทะเบียนและประวัติไก่ชนนิลลนาถ พร้อมระบบจัดการสายเลือดและการอนุมัติแบบมืออาชีพ

## ✨ Features

### 🏠 Showcase
- **ค้นหาพ่อพันธุ์**: ค้นหาไก่ชนที่ได้รับการรับรองสายพันธุ์
- **ระบบฟิลเตอร์อัจฉริยะ**: กรองตามหมวดหมู่, เพศ, ชื่อ
- **แสดงผลแบบ Responsive**: ดูปกติทั้งบนเดสก์ท็อปและมือถือ

### 👤 User Profile
- **ข้อมูลโปรไฟล์**: ชื่อ, อีเมล, วันเข้าระบบ
- **การจัดการไก่**: ดูไก่ที่ลงทะเบียนของคุณ
- **Sign in ด้วย LINE**: ความเป็นส่วนตัวและความสะดวก

### 📊 Dashboard
- **My Farm**: จัดการข้อมูลไก่ของคุณ
- **สิทธิ์ RBAC**: ระบบสิทธิ์ Admin/User แยกชัดเจน
- **ตัวแทนประกาศ**: การประทับสำคัญของการกระทำ

### 🛡️ Admin Dashboard
- **Pending Approvals**: อนุมัติไก่ที่รอตรวจสอบ
- **การจัดการคุณภาพ**: ตรวจสอบรูปภาพและข้อมูลก่อนโพสต์
- **User ID Display**: แสดง ID แทนอีเมลเพื่อความ privacy

### 📱 Mobile Optimized
- **Bottom Navigation**: เนวิเกตอย่างไร้ปัญหาบนอุปกรณ์เล็ก
- **Responsive Design**: UI ปรับตัวให้ดูเรียบร้อยทั้ง mobile และ desktop
- **Safe Area Support**: รองรับ notch และ safe area ของเครื่องปัจจุบัน

---

## 🛠️ Tech Stack

| Layer | Technologies |
|-------|--------------|
| **Frontend** | Next.js 16, React 19, TypeScript |
| **Styling** | Tailwind CSS 4, CVA (Class Variance Authority) |
| **Forms** | React Hook Form, Zod (Validation) |
| **Database** | Prisma, PostgreSQL |
| **Auth** | Better Auth + LINE OAuth |
| **Icons** | Lucide React |
| **Notifications** | Sonner |

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm / yarn / pnpm
- PostgreSQL database

### 1. Clone & Install
```bash
cd projects/ninlanee
npm install
```

### 2. Environment Setup
```bash
cp .env.example .env
```
กรอก environment variables:
```env
DATABASE_URL=postgresql://user:password@localhost:5432/ninlanee
LINE_CHANNEL_ID=your_line_channel_id
LINE_CHANNEL_SECRET=your_line_channel_secret
AUTH_SECRET=your_secret_key
```

### 3. Database Setup
```bash
npx prisma migrate dev
```

### 4. Start Development Server
```bash
npm run dev
```
เปิด [http://localhost:3000](http://localhost:3000) 🎉

---

## 📂 Project Structure

```
ninlanee/
├── app/                        # Next.js App Router
│   ├── (admin)/               # Admin routes (group)
│   ├── (dashboard)/           # User routes (group)
│   ├── actions/               # Server actions
│   ├── api/                   # API routes
│   ├── chicken/               # Chicken detail page
│   ├── showcase/              # Public showcase
│   └── page.tsx               # Homepage
├── components/
│   ├── admin/                 # Admin-specific components
│   ├── dashboard/             # User dashboard components
│   ├── home/                  # Homepage components
│   ├── navigation/            # Navbar, Mobile Nav
│   ├── showcase/              # Showcase page components
│   ├── shared/                # Reusable components
│   └── ui/                    # Base UI components (Button, Input, etc.)
├── lib/
│   ├── auth.ts                # Auth configuration
│   ├── auth-client.ts         # Client-side auth helper
│   ├── auth-guard.ts          # Authorization checks
│   ├── db.ts                  # Prisma client
│   └── utils.ts               # Utility functions
├── hooks/                     # Custom React hooks
├── prisma/
│   ├── schema.prisma          # Database schema
│   └── seed.ts                # Database seeding
├── public/                    # Static assets
├── middleware.ts              # Next.js middleware
└── tsconfig.json              # TypeScript config
```

---

## 📝 Available Scripts

```bash
# Development
npm run dev          # Start dev server (port 3000)

# Production
npm run build        # Build optimized bundle
npm start            # Start production server

# Linting
npm run lint         # Run ESLint

# Database
npx prisma migrate dev    # Run migrations
npx prisma studio        # Open Prisma Studio GUI
npx prisma seed          # Seed database with sample data
```

---

## 🔐 Authentication & Authorization

### Sign In Methods
- **LINE OAuth**: ความเพ็งลิ้ง & ความสะดวก

### User Roles
- **ADMIN**: เข้าถึง admin dashboard, ระบบอนุมัติ
- **USER**: ดูโปรไฟล์, จัดการไก่ส่วนตัว

### Protected Routes
```
/admin/**           → ADMIN only
/dashboard/**       → USER + ADMIN
/profile            → Authenticated users
/showcase           → Public
```

---

## 🎨 Design System

### Color Palette
- **Primary**: #e50914 (Netflix Red)
- **Background**: #141414 (Deep Black)
- **Glass Effect**: Glassmorphism with backdrop-blur

### Components Library
- Custom UI components in `components/ui/`
- Using Tailwind CSS with CVA for variants
- Responsive breakpoints: `sm`, `md`, `lg`, `xl`

---

## 🧪 Development Tips

### Adding a New Page
1. Create folder in `app/` (use parentheses for route groups)
2. Add `page.tsx` inside
3. Add navigation link in `navbar.tsx` or `mobile-nav.tsx`

### Adding a New API Endpoint
1. Create `app/api/route-name/route.ts`
2. Implement GET/POST/PUT/DELETE handlers
3. Add type safety with Zod schemas

### Database Changes
```bash
# Create new migration
npx prisma migrate dev --name your_migration_name

# Reset database (⚠️ destructive)
npx prisma migrate reset
```

---

## 🚨 Common Issues

| Issue | Solution |
|-------|----------|
| PORT 3000 already in use | `npm run dev -- -p 3001` |
| Database connection error | Check `DATABASE_URL` in `.env` |
| TypeScript errors | Run `npm run build` to check |
| Prisma schema out of sync | `npx prisma generate` |

---

## 📋 Status & Roadmap

- ✅ User authentication (LINE OAuth)
- ✅ RBAC (Role-Based Access Control)
- ✅ Showcase with filtering
- ✅ Mobile responsive design
- 🔄 Certificate export system (in progress)
- 📅 Audit logging (planned)

---

## 📄 License

MIT License - Open source & free to use

---

## 👥 Contributors

- **Design & UX**: Ninlanee Team
- **Development**: Soul Brews Studio

---

**Last Updated**: Jan 17, 2026 | Built with ❤️ for the Ninlanee Community
