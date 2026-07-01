# Panduan Deploy Cepat ke Cloudflare Pages

## 1. Build dulu! 🚀

### Langkah 1: Build Static Export
Jalankan ini di terminal kamu:
```bash
npm run build
```
Hasilnya ada di folder `out`

### Langkah 2: Upload ke Cloudflare Pages
1. Buka [dash.cloudflare.com](https://dash.cloudflare.com)
2. Klik **Workers & Pages** → **Create application** → **Pages** → **Upload assets**
3. Pilih folder `out` dari proyek kamu
4. Isi nama project: `kopi-sore-website`
5. Klik **Deploy site**

### Langkah 3: Selesai! Kamu dapat URL seperti `https://kopi-sore-website.pages.dev`

---

## Selesai! 🎉☕
