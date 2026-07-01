# Kopi Sore - Coffee Shop Website

Website premium untuk Kopi Sore - Coffee Shop Jakarta. Dibuat dengan Next.js 15, TypeScript, Tailwind CSS, dan Cloudflare D1 sebagai database.

## 🛠️ Teknologi Stack

- **Framework**: Next.js 15 + TypeScript
- **Styling**: Tailwind CSS + shadcn/ui
- **Database**: SQLite (Development) / Cloudflare D1 (Production)
- **ORM**: Prisma
- **Deployment**: Cloudflare Pages
- **Version Control**: Git

## 🚀 Fitur Utama

### Fitur Publik
- 🏠 Beranda dengan hero section dan feature highlights
- 📖 Menu dengan kategori dan detail produk
- 📍 Lokasi cabang dengan Google Maps integration
- 📰 Berita dan artikel
- 📸 Galeri foto
- 💼 Karir / lowongan pekerjaan
- ✉️ Form kontak
- 🌍 Bahasa bilingual (Indonesia & Inggris)
- 🌙 Dark/Light mode

### Fitur Admin
- 🔐 Login admin
- 📊 Dashboard ringkasan
- 📝 Manajemen menu (CRUD)
- 📍 Manajemen lokasi (CRUD)
- 📰 Manajemen berita (CRUD)
- 📸 Manajemen galeri (CRUD)
- 💼 Manajemen karir (CRUD)
- 💬 Manajemen cerita/testimoni (CRUD)

## 📦 Instalasi Lokal

### Prasyarat
- Node.js 18+
- npm atau pnpm

### Langkah Instalasi

1. **Clone repository**
   ```bash
   git clone <repo-url>
   cd kopi-sore
   ```

2. **Install dependencies**
   ```bash
   npm install
   # atau
   pnpm install
   ```

3. **Salin file environment**
   ```bash
   cp .env.example .env
   ```

4. **Setup Prisma & Database**
   ```bash
   # Generate Prisma Client
   npm run db:generate
   
   # Buat database & jalankan migrasi
   npm run db:push
   
   # Seed data awal
   npm run db:seed
   ```

5. **Jalankan development server**
   ```bash
   npm run dev
   ```

6. **Buka browser**
   Buka [http://localhost:3000](http://localhost:3000)

## 🔑 Login Admin

Untuk mengakses dashboard admin:
- **URL**: [http://localhost:3000/admin](http://localhost:3000/admin)
- **Username**: `admin`
- **Password**: `admin123`

## 🚀 Deploy ke Cloudflare Pages

### Deploy via Git Integration (Recommended)

1. **Push kode ke GitHub/GitLab/Bitbucket**
2. **Buka Cloudflare Pages Dashboard**
   - Kunjungi [dash.cloudflare.com](https://dash.cloudflare.com)
   - Buka **Workers & Pages** → **Create application** → **Pages**
   - Klik **Connect to Git**
3. **Pilih repository kamu**
4. **Configure build settings**:
   - Project name: `kopi-sore-website`
   - Production branch: `main` (atau `master`)
   - Framework preset: **Next.js (Static HTML Export)**
   - Build command: `npm run build`
   - Build output directory: `out`
5. **Klik Save and Deploy**

### Setup Cloudflare D1

Database Cloudflare D1 sudah di-seed dengan:
- Admin user
- 3 menu contoh
- 2 lokasi contoh

Untuk melihat atau mengelola database:
```bash
# Lihat daftar database
npx wrangler d1 list

# Buka database console
npx wrangler d1 execute kopi-sore-db --remote

# Jalankan query
npx wrangler d1 execute kopi-sore-db --remote --command "SELECT * FROM users"
```

## 📁 Struktur Proyek

```
kopi-sore/
├── app/                    # Next.js App Router
│   ├── (public)/          # Halaman publik
│   ├── admin/             # Halaman admin
│   ├── api/               # API Routes (sementara dinonaktifkan)
│   ├── globals.css        # Global styles
│   └── layout.tsx         # Root layout
├── components/            # React components
│   ├── admin/             # Admin components
│   ├── home/              # Home page components
│   ├── menu/              # Menu components
│   └── ui/                # UI components (shadcn)
├── lib/                   # Utilities
│   ├── db.ts              # Database helpers
│   └── prisma.ts          # Prisma client
├── prisma/                # Prisma schema
│   ├── schema.prisma      # Database schema
│   └── seed.ts            # Database seed
├── public/                # Static assets
├── out/                   # Build output (static export)
└── wrangler.toml          # Cloudflare config
```

## 📜 Script NPM

| Script | Keterangan |
|--------|------------|
| `npm run dev` | Jalankan development server |
| `npm run build` | Build untuk production (static export) |
| `npm run start` | Jalankan production server |
| `npm run lint` | Cek kode dengan ESLint |
| `npm run db:generate` | Generate Prisma Client |
| `npm run db:push` | Push schema ke database |
| `npm run db:seed` | Seed database dengan data awal |
| `npm run db:studio` | Buka Prisma Studio |

## 📝 Catatan Penting

- **API Routes**: Sementara dinonaktifkan untuk static export. Dapat diaktifkan kembali jika perlu dengan menghapus static export di `next.config.mjs`.
- **Database Development**: Menggunakan SQLite file (`dev.db`).
- **Database Production**: Menggunakan Cloudflare D1.

## 📄 Lisensi

MIT License

## ☕ Tentang Kopi Sore

Kopi Sore adalah coffee shop premium di Jakarta yang berkomitmen menyajikan kopi berkualitas terbaik dengan suasana yang hangat dan nyaman.
