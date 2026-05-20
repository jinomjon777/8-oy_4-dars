# 🔧 UstaTop — Professional Usta Topish Platformasi

## 📁 Loyiha Strukturasi

```
ustatop/
├── backend/                    ← NestJS + TypeORM + PostgreSQL
│   ├── src/
│   │   ├── main.ts             ← Server + Swagger UI (http://localhost:5000/api/docs)
│   │   ├── app.module.ts       ← Root modul, TypeORM konfiguratsiya
│   │   ├── auth/               ← JWT autentifikatsiya
│   │   │   ├── auth.controller.ts
│   │   │   ├── auth.service.ts
│   │   │   ├── auth.module.ts
│   │   │   ├── jwt.strategy.ts
│   │   │   └── dto/
│   │   │       ├── register.dto.ts
│   │   │       ├── login.dto.ts
│   │   │       └── update-profile.dto.ts
│   │   ├── users/
│   │   │   ├── user.entity.ts  ← roles: client | master | admin
│   │   │   └── users.module.ts
│   │   ├── categories/
│   │   │   ├── category.entity.ts
│   │   │   ├── categories.service.ts
│   │   │   └── categories.controller.ts
│   │   ├── masters/
│   │   │   ├── master.entity.ts
│   │   │   ├── masters.service.ts  ← filter + pagination
│   │   │   ├── masters.controller.ts
│   │   │   └── dto/
│   │   │       ├── query-masters.dto.ts
│   │   │       └── update-master.dto.ts
│   │   ├── orders/
│   │   │   ├── order.entity.ts  ← statuses: pending→accepted→in_progress→completed
│   │   │   ├── orders.service.ts
│   │   │   ├── orders.controller.ts
│   │   │   └── dto/
│   │   │       ├── create-order.dto.ts
│   │   │       └── update-order-status.dto.ts
│   │   ├── reviews/
│   │   │   ├── review.entity.ts
│   │   │   ├── reviews.service.ts
│   │   │   └── reviews.controller.ts
│   │   └── common/
│   │       ├── guards/
│   │       │   ├── jwt-auth.guard.ts
│   │       │   └── roles.guard.ts
│   │       └── decorators/
│   │           ├── current-user.decorator.ts
│   │           └── roles.decorator.ts
│   └── .env
│
└── frontend/                   ← React + TypeScript + Vite
    ├── src/
    │   ├── types/index.ts       ← Barcha TS interfeyslari
    │   ├── api/
    │   │   ├── axios.ts         ← JWT interceptor
    │   │   ├── auth.api.ts
    │   │   ├── masters.api.ts
    │   │   ├── orders.api.ts
    │   │   └── categories.api.ts
    │   ├── store/
    │   │   └── auth.store.ts    ← Zustand global state
    │   ├── components/
    │   │   ├── layout/
    │   │   │   ├── Navbar.tsx
    │   │   │   └── Footer.tsx
    │   │   └── common/
    │   │       ├── MasterCard.tsx
    │   │       └── ProtectedRoute.tsx
    │   └── pages/
    │       ├── home/HomePage.tsx
    │       ├── auth/
    │       │   ├── LoginPage.tsx
    │       │   ├── RegisterPage.tsx
    │       │   └── ProfilePage.tsx
    │       ├── masters/
    │       │   ├── MastersPage.tsx        ← Filtr + pagination
    │       │   ├── MasterDetailPage.tsx   ← Buyurtma berish formasi
    │       │   └── MasterDashboardPage.tsx ← Usta paneli
    │       └── orders/
    │           └── OrdersPage.tsx         ← Mijoz buyurtmalari + sharh
    └── .env
```

## 🚀 Ishga Tushirish

### 1. PostgreSQL bazasini yaratish
```sql
CREATE DATABASE ustatop_db;
```

### 2. Backend
```bash
cd backend
cp .env.example .env   # .env faylni tahrirlang
npm install
npm run start:dev
# ➜ http://localhost:5000/api/docs  (Swagger UI)
```

### 3. Frontend
```bash
cd frontend
npm install
npm run dev
# ➜ http://localhost:5173
```

## 🔑 API Endpointlar (Swagger orqali ko'rish uchun: /api/docs)

| Method | URL | Tavsif |
|--------|-----|--------|
| POST | /api/auth/register | Ro'yxatdan o'tish |
| POST | /api/auth/login | Kirish |
| GET | /api/auth/profile | Profil (JWT) |
| PUT | /api/auth/profile | Profilni yangilash (JWT) |
| GET | /api/masters | Ustalar (filter, pagination) |
| GET | /api/masters/:id | Bitta usta |
| GET | /api/masters/my/orders | Usta buyurtmalari (JWT) |
| PUT | /api/masters/profile/update | Usta profili (JWT) |
| GET | /api/categories | Kategoriyalar |
| POST | /api/orders | Buyurtma yaratish (JWT) |
| GET | /api/orders/my | Mening buyurtmalarim (JWT) |
| PUT | /api/orders/:id/status | Status o'zgartirish (JWT) |
| POST | /api/orders/review | Sharh qoldirish (JWT) |
| GET | /api/reviews/master/:id | Usta sharhlari |

## 🛠 Texnologiyalar

**Backend:** NestJS · TypeORM · PostgreSQL · Passport JWT · Swagger · bcryptjs · class-validator

**Frontend:** React 18 · TypeScript · Vite · React Router v6 · Zustand · Axios
