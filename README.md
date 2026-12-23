# KebutuhanKu — Retail Store Web Application

Website bisnis ritel modern untuk **KebutuhanKu** (*Semua Kebutuhan, Satu Tujuan.*) dengan arsitektur full-stack **React + Vite + Tailwind CSS** dan **Express.js + Google Gen AI (`@google/genai`)**. Seluruh data bisnis (nama brand, kontak WhatsApp, email, katalog produk, harga indikatif, galeri, testimoni contoh, dan FAQ) terpusat di satu file `appConfig.js`.

---

## Struktur Direktori

```text
/
├── appConfig.js           # Konfigurasi bisnis terpusat (dibaca frontend & backend)
├── app.js                 # Entry point Express production & cPanel Node.js Selector
├── server.ts              # Server development (Express + Vite middleware)
├── server/
│   └── routes.js          # Endpoint API (/api/health, /api/config, /api/recommendation)
├── src/
│   ├── assets/images/     # Aset foto ritel lokal beresolusi tinggi
│   ├── components/        # Komponen UI modular (Navbar, Hero, Produk, Galeri, FAQ, Chatbot, Footer)
│   ├── types/config.d.ts  # Deklarasi tipe TypeScript untuk appConfig & server routes
│   ├── App.tsx            # Aplikasi utama
│   ├── index.css          # Konfigurasi Tailwind CSS v4 & token desain KebutuhanKu
│   └── main.tsx           # Entry point React
├── index.html             # Entry HTML dengan Google Font Plus Jakarta Sans & metadata SEO
├── package.json           # Script dev, build, start, dan dependency
├── .env.example           # Contoh konfigurasi environment variable (tanpa secret asli)
└── README.md              # Dokumentasi pengembangan & deployment cPanel
```

---

## Persyaratan Sistem

- **Node.js** versi `20.x` atau lebih baru (LTS direkomendasikan)
- **npm** versi `10.x` atau lebih baru
- **Gemini API Key** dari Google AI Studio untuk mengaktifkan fitur Konsultan Belanja AI (`/api/recommendation`)

---

## Instalasi & Pengujian Lokal

1. **Pasang dependency:**
   ```bash
   npm install
   ```

2. **Siapkan environment variable:**
   Salin `.env.example` menjadi `.env`, lalu isi `GEMINI_API_KEY`:
   ```bash
   cp .env.example .env
   ```
   Contoh isi `.env`:
   ```env
   GEMINI_API_KEY="isi_api_key_gemini_anda"
   PORT=3000
   APP_URL="http://localhost:3000"
   ```

3. **Jalankan mode development (Express + Vite):**
   ```bash
   npm run dev
   ```
   Buka `http://localhost:3000`. Endpoint API dapat diuji melalui:
   - `GET /api/health`
   - `GET /api/config`
   - `POST /api/recommendation`

4. **Build production:**
   ```bash
   npm run build
   ```
   Hasil build statis berada di folder `dist/`.

5. **Jalankan server production secara lokal:**
   ```bash
   npm start
   ```
   Perintah ini menjalankan `node app.js` yang menyajikan API sekaligus SPA React dari `dist/`.

---

## Kustomisasi Data Bisnis (`appConfig.js`)

Sebelum dipublikasikan, perbarui data operasional nyata di `appConfig.js`:
- `contact.whatsapp` — Nomor WhatsApp bisnis (format internasional tanpa `+`, contoh: `6281234567890`).
- `contact.email` & `contact.address` — Email resmi dan alamat toko.
- `products` — Nama, kategori, harga indikatif, deskripsi, dan poin keunggulan produk.
- `sampleTestimonials` — Ganti seluruh entri berlabel `"Contoh Testimoni"` dengan ulasan pelanggan asli yang telah disetujui.
- `faq` — Pertanyaan dan jawaban operasional toko.

---

## Panduan Deployment cPanel (Satelitweb / Node.js Selector)

1. **Build di komputer lokal atau CI:**
   Jalankan `npm run build` agar folder `dist/` lengkap beserta aset di `dist/src/assets/images/`.

2. **Unggah file aplikasi ke cPanel:**
   Unggah folder proyek (termasuk `app.js`, `appConfig.js`, `server/`, `dist/`, `package.json`, dan `package-lock.json` bila ada; tanpa `node_modules` dan tanpa `.env` lokal).

3. **Buat aplikasi di menu *Setup Node.js App* (Node.js Selector):**
   - **Node.js version:** Pilih `20.x` atau terbaru yang tersedia.
   - **Application mode:** `Production`
   - **Application root:** Folder tempat `app.js` diunggah (misal `kebutuhanku`).
   - **Application URL:** Domain atau subdomain toko Anda.
   - **Application startup file:** `app.js`

4. **Atur Environment Variables di Node.js Selector:**
   Tambahkan variabel berikut melalui panel *Environment variables*:
   - `GEMINI_API_KEY`: API key Gemini Anda (jangan pernah ditulis di kode frontend).
   - `NODE_ENV`: `production`
   - `APP_URL`: URL domain HTTPS Anda (misal `https://kebutuhanku.com`).
   *(Catatan: `PORT` dikelola otomatis oleh Passenger/cPanel melalui `process.env.PORT`.)*

5. **Instal dependency & restart aplikasi:**
   - Klik **Run NPM Install** pada halaman *Setup Node.js App*.
   - Klik **Restart** untuk menjalankan aplikasi.

---

## Verifikasi & Troubleshooting Umum

- **Halaman 404 saat di-refresh:** Pastikan `dist/index.html` ada. `app.js` sudah menangani catch-all SPA fallback untuk seluruh route non-`/api`.
- **Konsultan Belanja mengembalikan pesan konfigurasi belum lengkap:** Pastikan `GEMINI_API_KEY` sudah diisi di environment variable server lalu restart aplikasi.
- **Error `429` / kuota:** Periksa batas kuota pada akun Google AI Studio Anda.
- **Perubahan di `appConfig.js` belum terlihat di frontend:** Jalankan ulang `npm run build` sebelum me-restart `app.js` karena frontend membundel `appConfig.js` saat proses build.
- **Cek kesehatan server:** Buka `https://domain-anda/api/health` untuk memastikan server aktif (`status: "ok"`).
