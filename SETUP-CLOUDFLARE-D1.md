# Setup Cloudflare D1 Database

Panduan ini akan membantu Anda mengkonfigurasi proyek Kopi Sore untuk menggunakan Cloudflare D1 (database SQLite gratis dari Cloudflare).

## Prasyarat

1. Akun Cloudflare (gratis)
2. Node.js dan npm/pnpm terinstal
3. Wrangler CLI (Cloudflare Workers CLI)

---

## Langkah 1: Instal Wrangler CLI

Jika belum memiliki Wrangler, instal secara global:

```bash
npm install -g wrangler
# atau
pnpm add -g wrangler
```

Login ke akun Cloudflare Anda:

```bash
wrangler login
```

---

## Langkah 2: Buat Database D1

Buat database D1 baru:

```bash
wrangler d1 create kopi-sore-db
```

Perintah ini akan mengembalikan output seperti ini:

```
✅ Successfully created DB 'kopi-sore-db' in region WAW
Created your database using D1's new storage backend.

Add the following to your wrangler.toml:

[[d1_databases]]
binding = "DB"
database_name = "kopi-sore-db"
database_id = "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx"
```

Salin `database_id` tersebut dan perbarui file `wrangler.toml`.

---

## Langkah 3: Setup Environment Development (Lokal)

1. Salin file `.env.example` menjadi `.env`:

```bash
cp .env.example .env
```

2. (Opsional) Generate Prisma Client:

```bash
npm run db:generate
```

3. Buat migrasi database lokal:

```bash
npm run db:migrate
```

4. Seed data awal:

```bash
npm run db:seed
```

---

## Langkah 4: Setup Database Production di Cloudflare

1. Generate migrasi Prisma:

```bash
npm run db:migrate -- --name init
```

2. Terapkan migrasi ke database D1 Cloudflare:

```bash
wrangler d1 migrations apply kopi-sore-db --remote
```

Atau, jika ingin mengeksekusi schema langsung:

```bash
npx prisma migrate diff \
  --from-empty \
  --to-schema-datamodel prisma/schema.prisma \
  --script > init.sql

wrangler d1 execute kopi-sore-db --remote --file=init.sql
```

3. Seed data ke Cloudflare D1 (opsional):

Anda bisa membuat script seed khusus untuk production atau menjalankan seed secara manual.

---

## Langkah 5: Deploy ke Vercel (atau Platform Lain)

Untuk deployment, Anda bisa menggunakan:
- **Vercel**: Tetap bisa menggunakan SQLite lokal atau D1 (dengan setup khusus)
- **Cloudflare Pages**: Cocok dengan D1 dan Workers

### Catatan untuk Next.js di Cloudflare Pages:

Next.js App Router di Cloudflare Pages memerlukan adaptor khusus. Jika ingin deploy full ke Cloudflare, pertimbangkan:

1. Tetap deploy ke Vercel dengan database D1 (menggunakan Prisma dengan koneksi D1)
2. Atau, migrasi ke Cloudflare Workers dengan framework seperti Hono

---

## Perintah Berguna

### Development Lokal

```bash
# Jalankan development server
npm run dev

# Buka Prisma Studio
npm run db:studio
```

### Cloudflare D1

```bash
# Lihat daftar database
wrangler d1 list

# Eksekusi query manual
wrangler d1 execute kopi-sore-db --remote --command "SELECT * FROM users"

# Buka console D1
wrangler d1 execute kopi-sore-db --remote
```

---

## Struktur File Penting

- `prisma/schema.prisma` - Schema database (sudah diupdate untuk SQLite)
- `wrangler.toml` - Konfigurasi Cloudflare Workers & D1
- `.env` - Environment variables lokal
- `.env.example` - Template environment variables

---

## Catatan Penting

1. **SQLite vs PostgreSQL**: Cloudflare D1 adalah SQLite, jadi beberapa fitur PostgreSQL tidak didukung (sudah disesuaikan di schema)
2. **Local Development**: Untuk development lokal, tetap gunakan SQLite file (`dev.db`)
3. **Production**: Gunakan Cloudflare D1 untuk database production
4. **JWT_SECRET**: Pastikan mengganti `JWT_SECRET` di production dengan secret yang aman!

---

## Troubleshooting

### Masalah dengan Prisma Migrate

Jika terjadi masalah dengan migrasi, coba:

```bash
# Hapus migrasi lama
rm -rf prisma/migrations

# Generate migrasi baru
npm run db:migrate -- --name init --create-only
```

### Masalah Koneksi Database

Pastikan:
- `DATABASE_URL` di `.env` sudah benar
- File `dev.db` sudah dibuat (akan otomatis dibuat oleh Prisma)

---

Selamat mencoba! ☕
