# Remote Challenge LMS

**Remote Challenge** adalah Learning Management System (LMS) berbasis web yang dirancang khusus untuk mempersiapkan talenta Indonesia agar siap bersaing di pasar kerja jarak jauh (*remote work*) global. Platform ini menggabungkan pembelajaran terstruktur, bimbingan mentor, dan elemen gamifikasi untuk menciptakan pengalaman belajar yang efektif dan menyenangkan.

### Latar Belakang

Banyak talenta Indonesia yang memiliki potensi besar untuk bekerja secara remote, namun terkendala oleh:
- Kurangnya pemahaman tentang standar kerja global
- Tidak adanya portofolio atau bukti kompetensi yang terstruktur
- Minimnya bimbingan dari praktisi yang sudah berpengalaman
- Sulitnya mempertahankan motivasi dan konsistensi belajar secara mandiri

**Remote Challenge** hadir untuk menjembatani kesenjangan tersebut dengan menyediakan program 70 hari yang terkurasi, didampingi mentor, dan diperkuat dengan sistem poin, level, serta badge untuk menjaga semangat peserta.

### Tujuan

- Membantu peserta membangun *remote work readiness* melalui modul-modul praktis
- Menyediakan wadah bagi mentor untuk berkontribusi membimbing talenta baru
- Menciptakan ekosistem pembelajaran yang transparan dengan leaderboard dan sertifikasi pencapaian
- Mempermudah administrasi pembelajaran melalui dashboard yang lengkap bagi admin dan mentor

### Cara Kerja

1. **Peserta** mendaftar, memilih kursus, mengikuti modul pembelajaran, mengerjakan tugas, dan mengumpulkan poin serta badge
2. **Mentor** membuat dan mengelola materi kursus, memberikan tugas, menilai submission, dan memantau perkembangan peserta
3. **Admin** mengelola pengguna, mengatur roles, dan memantau seluruh aktivitas platform melalui Django Admin

### Target Pengguna

- **Peserta (Participant)** — Individu yang ingin mempersiapkan diri untuk karier remote
- **Mentor** — Praktisi remote professional yang ingin membimbing dan berbagi pengalaman
- **Admin** — Pengelola platform yang memastikan kelancaran operasional

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | ReactJS v19, TypeScript, Vite, Yarn |
| Styling | Tailwind CSS v4, Ant Design v6 |
| Backend | Python 3.14, Django 6.0.5, Django REST Framework |
| Database | PostgreSQL 16 |
| Auth | JWT (SimpleJWT) |
| Payment | Midtrans Snap |

## Arsitektur

```
remotech-BE/
├── frontend/                  # ReactJS SPA
│   └── src/
│       ├── components/        # Shared UI components
│       │   ├── Sidebar.tsx        # Role-based navigation (collapsible + mobile Drawer)
│       │   ├── Topbar.tsx         # XP counter, streak, theme toggle, profile dropdown
│       │   ├── MainLayout.tsx     # App shell layout
│       │   ├── StatCard.tsx       # KPI metric cards
│       │   ├── LevelPill.tsx      # Level + XP badge + Badge cards
│       │   ├── LeaderboardRow.tsx # Ranked user rows
│       │   ├── DataTable.tsx      # Sortable/filterable/searchable table
│       │   └── EmptyState.tsx     # Empty & loading states
│       ├── pages/             # 12 Route pages + index barrel exports
│       │   ├── LandingPage.tsx    # Hero, features, course preview, CTA
│       │   ├── LoginPage.tsx / RegisterPage.tsx
│       │   ├── DashboardPage.tsx  # Stats cards + enrolled courses
│       │   ├── CourseCatalogPage.tsx / CourseDetailPage.tsx
│       │   ├── LearningWorkspacePage.tsx  # Module sidebar + content viewer + progress
│       │   ├── AssignmentsPage.tsx        # Submit URL + submissions modal
│       │   ├── LeaderboardPage.tsx        # Top 3 podium + ranking rows
│       │   ├── ProfilePage.tsx            # 3 tabs: edit profile, change password, badges
│       │   ├── MentorDashboardPage.tsx    # Full CRUD: courses, modules, assignments
│       │   └── AdminPage.tsx              # Django Admin link + live stats
│       ├── contexts/          # AuthContext (JWT-based, real profile data)
│       ├── hooks/             # Custom React hooks (useAuth)
│       ├── services/          # API clients: auth, courses (full CRUD), assignments, badges
│       ├── types/             # TypeScript interfaces (User, Course, Module, Assignment, dll)
│       └── utils/
├── server/                    # Django REST API
│   ├── apps/
│   │   ├── users/             # User (AbstractUser + role), UserProfile, Register/Login/Profile API
│   │   ├── courses/           # Course, Category, ModuleCategory, Module, ModuleContent — full CRUD
│   │   ├── assignments/       # Assignment, Submission, Grading — CRUD + grade with auto-badge
│   │   ├── gamification/      # Badge, UserBadge, Leaderboard, UserProgress + signals auto-award
│   │   └── payments/          # PaymentTransaction, CourseEnrollment, Midtrans callback
│   └── core/
└── config/                    # Environment configuration (.env.example)
```

## Fitur Utama

### 1. Autentikasi & Manajemen Akun (FR-01, FR-02, FR-06)
- Registrasi via email dengan validasi & welcome email
- Login/Logout dengan JWT (login via email, bukan username)
- Profil pengguna (avatar, bio, XP, level, streak — data real dari backend)
- Ganti password dengan validasi password lama

### 2. Manajemen Kursus (FR-03, FR-05, FR-08)
- **CRUD Lengkap**: Mentor/Admin dapat create, edit, delete course, module category, module, dan konten
- Katalog kursus dengan search by title
- Detail kursus (deskripsi, silabus dengan Collapse accordion, harga)
- Ruang belajar dengan navigasi modul sidebar + content viewer (text/video/link)
- Pelacakan progres otomatis per course

### 3. Penugasan & Penilaian (FR-04, FR-09, FR-10)
- Mentor dapat create, edit, dan delete tugas dengan deadline & bobot poin
- Peserta submit URL tugas
- Mentor menilai & memberi feedback — XP & Leaderboard auto-update
- Auto-award badges: First Submission, Perfect Score, Level 5, Streak King
- Submission modal dengan status & score

### 4. Gamifikasi (FR-07)
- Papan peringkat per kursus (Top 3 podium + ranking rows + current user highlight)
- Level & XP progression (500 XP per level)
- Badge pencapaian dengan grid cards + tooltip
- Streak harian ditampilkan di Topbar

### 5. Pembayaran (FR-13)
- Integrasi Midtrans Snap
- Kursus gratis → langsung enroll
- Kursus berbayar → redirect Midtrans + verifikasi via webhook

### 6. Admin Panel (FR-08, FR-11, FR-12)
- Django Admin untuk manage user, roles, dan seluruh data master
- **Mentor Dashboard**: Tabel courses dengan create/edit/delete
- **Module Manager**: Drill-down tree (category → module → content) dengan CRUD penuh
- **Assignment Manager**: Manage assignments per course dengan edit/delete
- Statistik live: jumlah course, enrolled students, assignments

### 7. Halaman Publik
- LandingPage dengan hero section, 4 feature cards, course preview (fetch API), CTA, footer
- Login/Register page dengan validasi form

## Prerequisites

- Python >= 3.12
- Node.js >= 22
- Yarn
- [Poetry](https://python-poetry.org/docs/#installation)
- PostgreSQL 16

## Setup Backend

```bash
# Install dependencies
poetry install

# Copy environment config
cp config/.env.example config/.env

# Edit config/.env with your database credentials

# Run migrations
poetry run python manage.py migrate

# Seed mock data (optional)
poetry run python manage.py seed_data

# Run server
poetry run python manage.py runserver
```

## Setup Frontend

```bash
cd frontend

# Install dependencies
yarn install

# Run dev server (default: http://localhost:5173)
yarn dev

# Build for production
yarn build
```

## API Endpoints

Semua endpoint berada di bawah prefix `/api/`.

### Auth & Users

| Method | Endpoint | Deskripsi | Auth |
|--------|----------|-----------|------|
| POST | `/api/auth/register/` | Registrasi akun baru (default role: participant) | ❌ |
| POST | `/api/auth/login/` | Login via email + password (return JWT) | ❌ |
| POST | `/api/auth/refresh/` | Refresh JWT token | ❌ |
| GET | `/api/profile/` | Ambil profil user saat ini (XP, level, streak) | ✅ |
| PUT/PATCH | `/api/profile/` | Update profil (avatar, bio, phone) | ✅ |
| POST | `/api/profile/change-password/` | Ganti password | ✅ |
| GET | `/api/users/` | Daftar semua users (Admin only) | ✅ |

### Courses — Full CRUD

| Method | Endpoint | Deskripsi | Auth |
|--------|----------|-----------|------|
| GET | `/api/categories/` | Daftar kategori kursus | ❌ |
| POST | `/api/categories/create/` | Buat kategori baru | Admin |
| GET | `/api/courses/` | Daftar kursus (published → semua; mentor → all) | ❌ |
| POST | `/api/courses/create/` | Buat kursus baru (instructor = current user) | Mentor/Admin |
| GET | `/api/courses/my-courses/` | Kursus milik mentor yang login | Mentor/Admin |
| GET | `/api/courses/<slug>/` | Detail kursus (termasuk modul & konten) | ❌ |
| PATCH | `/api/courses/<slug>/update/` | Edit kursus | Mentor/Admin |
| DELETE | `/api/courses/<slug>/delete/` | Hapus kursus | Mentor/Admin |
| GET | `/api/courses/<id>/module-categories/` | Daftar kategori modul per course | ✅ |
| POST | `/api/courses/<id>/module-categories/` | Tambah kategori modul | Mentor/Admin |
| PATCH | `/api/module-categories/<id>/update/` | Edit kategori modul | Mentor/Admin |
| DELETE | `/api/module-categories/<id>/delete/` | Hapus kategori modul | Mentor/Admin |

### Modules & Content — Full CRUD

| Method | Endpoint | Deskripsi | Auth |
|--------|----------|-----------|------|
| GET | `/api/module-categories/<id>/modules/` | Daftar modul per kategori | ✅ |
| POST | `/api/module-categories/<id>/modules/` | Tambah modul | Mentor/Admin |
| PATCH | `/api/modules/<id>/update/` | Edit modul | Mentor/Admin |
| DELETE | `/api/modules/<id>/delete/` | Hapus modul | Mentor/Admin |
| GET | `/api/modules/<id>/contents/` | Daftar konten per modul | ✅ |
| POST | `/api/modules/<id>/contents/` | Tambah konten (text/video/link/file) | Mentor/Admin |
| PATCH | `/api/contents/<id>/update/` | Edit konten | Mentor/Admin |
| DELETE | `/api/contents/<id>/delete/` | Hapus konten | Mentor/Admin |

### Assignments — Full CRUD

| Method | Endpoint | Deskripsi | Auth |
|--------|----------|-----------|------|
| GET | `/api/courses/<id>/assignments/` | Daftar tugas per kursus | ✅ |
| POST | `/api/courses/<id>/assignments/` | Buat tugas baru | Mentor/Admin |
| PATCH | `/api/assignments/<id>/update/` | Edit tugas | Mentor/Admin |
| DELETE | `/api/assignments/<id>/delete/` | Hapus tugas | Mentor/Admin |
| GET | `/api/assignments/<id>/submissions/` | Daftar submission per tugas | ✅ |
| POST | `/api/assignments/<id>/submit/` | Submit URL tugas | ✅ |
| POST | `/api/submissions/<id>/grade/` | Nilai + auto-XP + badge | Mentor/Admin |

### Gamification

| Method | Endpoint | Deskripsi | Auth |
|--------|----------|-----------|------|
| GET | `/api/badges/` | Daftar semua badge | ❌ |
| GET | `/api/my-badges/` | Badge user saat ini | ✅ |
| GET | `/api/courses/<id>/progress/` | Progres per kursus | ✅ |
| PATCH | `/api/courses/<id>/progress/` | Update progres | ✅ |
| GET | `/api/courses/<id>/leaderboard/` | Papan peringkat per kursus | ❌ |

### Payments & Enrollment

| Method | Endpoint | Deskripsi | Auth |
|--------|----------|-----------|------|
| POST | `/api/courses/<id>/enroll/` | Enroll (gratis langsung, berbayar → Midtrans) | ✅ |
| POST | `/api/payments/callback/` | Webhook Midtrans | ❌ |
| GET | `/api/my-enrollments/` | Enrollment user saat ini | ✅ |
| GET | `/api/payments/` | Daftar transaksi (Admin only) | ✅ |

### Admin

| Method | Endpoint | Deskripsi |
|--------|----------|-----------|
| GET | `/admin/` | Django Admin Panel (manage users, roles, data master) |

## Frontend Routes

| Path | Halaman | Layout |
|------|---------|--------|
| `/` | Landing Page | None (public) |
| `/login` | Login | None (public) |
| `/register` | Register | None (public) |
| `/dashboard` | Dashboard (stats + enrolled courses) | MainLayout |
| `/courses` | Course Catalog | MainLayout |
| `/courses/:id` | Course Detail | MainLayout |
| `/courses/:id/learn` | Learning Workspace | MainLayout |
| `/courses/:id/assignments` | Assignments | MainLayout |
| `/courses/:id/leaderboard` | Leaderboard | MainLayout |
| `/profile` | Profile (3 tabs: edit, password, badges) | MainLayout |
| `/mentor` | Mentor Dashboard (courses/modules/assignments CRUD) | MainLayout |
| `/admin` | Admin Panel (stats + Django Admin links) | MainLayout |

## Environment Variables

### Backend (`config/.env`)

| Variable | Description | Default |
|----------|-------------|---------|
| `SECRET_KEY` | Django secret key | (required) |
| `DEBUG` | Debug mode | `True` |
| `ALLOWED_HOSTS` | Comma-separated allowed hosts | `localhost,127.0.0.1` |
| `FRONTEND_URL` | Frontend origin for CORS | `http://localhost:5173` |
| `DB_NAME` | PostgreSQL database name | `myapp` |
| `DB_USER` | PostgreSQL user | `postgres` |
| `DB_PASSWORD` | PostgreSQL password | `dev` |
| `DB_HOST` | PostgreSQL host | `localhost` |
| `DB_PORT` | PostgreSQL port | `5432` |
| `EMAIL_HOST` | SMTP server host | `smtp.gmail.com` |
| `EMAIL_PORT` | SMTP server port | `587` |
| `EMAIL_HOST_USER` | SMTP username | - |
| `EMAIL_HOST_PASSWORD` | SMTP password/app-password | - |
| `EMAIL_USE_TLS` | Use TLS for email | `True` |
| `DEFAULT_FROM_EMAIL` | Default sender email | `noreply@remotechallenge.com` |
| `MIDTRANS_SERVER_KEY` | Midtrans server key | - |
| `MIDTRANS_CLIENT_KEY` | Midtrans client key | - |
| `MIDTRANS_IS_PRODUCTION` | Midtrans environment mode | `False` |

### Frontend (`frontend/.env`)

| Variable | Description | Default |
|----------|-------------|---------|
| `VITE_API_URL` | Backend API base URL | `http://localhost:8000/api` |

## Verifikasi

```bash
# Backend check
poetry run python manage.py check

# Frontend build
cd frontend && yarn build
```
