# Panduan Deploy ke Cloudflare Pages

## Persiapan Awal

1. Pastikan kamu punya akun Cloudflare
2. Pastikan repo kamu di-host di GitHub/GitLab/Bitbucket (opsional)
3. Database D1 kamu sudah setup (`kopi-sore-db` dengan id `55a53227-11e9-48d5-b99b-2d27a9ce5139`)

---

## Cara 1: Deploy via Cloudflare Dashboard (Termudah!)

### Langkah 1: Build Next.js di Lokal
Pertama, build Next.js kamu terlebih dahulu di lokal:
```bash
npm run build
```

### Langkah 2: Buka Cloudflare Pages Dashboard
1. Buka [dash.cloudflare.com](https://dash.cloudflare.com)
2. Login dengan akun kamu
3. Di sidebar, pilih **Workers & Pages**
4. Klik **Create application** → Pilih tab **Pages**
5. Klik **Upload assets**

### Langkah 3: Upload Folder Hasil Build
1. Di folder proyek kamu, buka folder `.next`
2. Atau, jika kamu ingin deploy static export, kamu bisa tambahkan script di `package.json`:
   ```json
   "scripts": {
     "export": "next build && next export"
   }
   ```
3. Upload folder `out` (jika export) atau folder `.next/static` (untuk partial deploy)

### Langkah 4: Setup Environment Variables & D1 Binding
Di halaman setup Pages:
1. Nama project: `kopi-sore-website`
2. Framework preset: Pilih **Next.js**
3. **Environment variables**: Tambahkan:
   - `JWT_SECRET`: Isi dengan random string yang aman (contoh: `ganti-dengan-rahasia-kamu-sendiri`)
4. **Bindings** → **Add binding** → Pilih **D1 Database**:
   - Name: `kopi_sore_db`
   - Database: Pilih `kopi-sore-db` (id: `55a53227-11e9-48d5-b99b-2d27a9ce5139`)

### Langkah 5: Deploy!
Klik **Save and Deploy**

---

## Cara 2: Deploy via Git (Otomatis!)

### Langkah 1: Hubungkan Repo Git
1. Di Cloudflare Pages, pilih **Create application** → **Pages**
2. Klik **Connect to Git**
3. Pilih repositori kamu (GitHub/GitLab/Bitbucket)
4. Pilih branch yang ingin di-deploy (contoh: `main` atau `master`)

### Langkah 2: Configure Build Settings
1. **Project name**: `kopi-sore-website`
2. **Production branch**: `main` (atau branch kamu)
3. **Framework preset**: Pilih **Next.js (Static HTML Export)** atau **Next.js**
4. **Build command**: `npm run build`
5. **Build output directory**: `.next` atau `out` (tergantung pengaturan)

### Langkah 3: Setup Environment Variables & Bindings
Di bagian **Environment variables** dan **Bindings** (seperti Cara 1, Langkah 4)

### Langkah 4: Deploy!
Klik **Save and Deploy**

---

## Catatan Penting untuk Database D1

Untuk menggunakan D1 di production, kamu perlu:
1. Update API routes kamu untuk menggunakan `getPrisma(d1Database)` dari `@/lib/prisma`
2. Atau, gunakan **Prisma Accelerate** untuk connection pooling (direkomendasikan):
   - Daftar di [Prisma Data Platform](https://prisma.io/data-platform)
   - Dapatkan connection string untuk D1
   - Ganti `DATABASE_URL` di environment variables dengan connection string Accelerate

---

## Troubleshooting

### Masalah Build di Windows?
Gunakan **WSL (Windows Subsystem for Linux)** untuk build:
1. Install WSL: `wsl --install`
2. Buka terminal WSL
3. Clone repo kamu
4. Install dependencies & build di sana
5. Deploy ke Cloudflare Pages

### Masalah Koneksi D1?
Pastikan binding D1 di setting Pages kamu benar:
- Name: `kopi_sore_db`
- Database: `kopi-sore-db`

---

## Selesai! 🎉

Setelah deploy selesai, kamu akan mendapatkan URL seperti `https://kopi-sore-website.pages.dev`
