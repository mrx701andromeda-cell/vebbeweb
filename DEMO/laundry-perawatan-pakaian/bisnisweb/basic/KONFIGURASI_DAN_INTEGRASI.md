# Konfigurasi dan Integrasi — Putih Pualam (D047)

Panduan singkat untuk menghubungkan data bisnis asli dan layanan eksternal pada paket statis **Putih Pualam**.

---

## 1. Mengganti Nomor WhatsApp

Nomor demo saat ini: **`6281288004747`** (`+62 812-8800-4747`). Ganti di **dua kelompok lokasi** berikut:

1. **`assets/js/translations.js`**
   - Cari `whatsappNumber:` dan `phoneDisplay:` di `window.PUALAM_CONFIG`.
   - Format `whatsappNumber` wajib kode negara tanpa `+`, spasi, atau tanda hubung (contoh: `6281122334455`).
2. **File HTML (6 halaman)**
   - Cari `6281288004747` dengan *Find in Files* (Ctrl+Shift+F) di VS Code lalu ganti di:
     - `index.html`: tombol promo WhatsApp (`wa.me/...`), tautan telepon footer (`tel:+...`), drawer seluler, dan JSON-LD `"telephone"`.
     - `pages/tentang.html`, `pages/layanan.html`, `pages/detail-perawatan.html`, `pages/harga.html`, `pages/pemesanan.html`: drawer seluler, info kontak, dan footer.

---

## 2. Mengganti Alamat, Email & Jam Operasional

Lakukan pencarian global (Ctrl+Shift+F) untuk:
- `Jl. Senopati No. 54` → ganti dengan alamat asli.
- `halo@putihpualam.example` → ganti dengan email resmi.
- `07.30 – 20.00 WIB` / `Mo-Su 07:30-20:00` → ganti dengan jam buka asli.
- `www.putihpualam.example` → ganti dengan domain final di semua HTML, `robots.txt`, `sitemap.xml`, dan `translations.js`.

---

## 3. Mengganti Peta Lokasi (`pages/pemesanan.html`)

Saat ini peta menggunakan embed gratis **OpenStreetMap** untuk area ilustratif Senopati (`-6.2290, 106.8090`).

**Opsi A — Tetap memakai OpenStreetMap:**
1. Buka `https://www.openstreetmap.org/`, cari lokasi outlet Anda.
2. Klik ikon **Share** di panel kanan → centang **Include marker** → pilih tab **HTML**.
3. Salin nilai `src="..."` lalu gantikan `src` di dalam `<div class="map-shell">` pada `pages/pemesanan.html`.

**Opsi B — Memakai Google Maps Embed:**
1. Buka Google Maps → cari alamat usaha → klik **Bagikan** → tab **Sematkan peta**.
2. Salin tag `<iframe>` yang diberikan, lalu tempelkan ke dalam `<div class="map-shell">` (pastikan tetap memiliki `loading="lazy"` dan `referrerpolicy="no-referrer-when-downgrade"`).

---

## 4. Batasan Formulir Permintaan Jemput

Formulir di `pages/pemesanan.html` berjalan **100% di sisi browser** (frontend statis):
- Tidak terhubung ke database, CMS, email server, maupun *payment gateway*.
- Setelah lolos validasi, pengguna diberi **tautan `wa.me`** yang sudah terisi teks pesanan sehingga pengiriman pesan tetap dikonfirmasi manual oleh pelanggan lewat aplikasi WhatsApp.
- Jika suatu saat Anda membutuhkan notifikasi email otomatis atau penyimpanan pesanan, Anda dapat menghubungkan form ke layanan pihak ketiga (misalnya Formspree, Web3Forms, atau endpoint backend sendiri) pada event `submit` di `assets/js/main.js`.

---

## 5. Cara Mengemas Ulang & Mengunggah (Hosting Statis)

Setelah seluruh file diedit:
- **Hosting yang kompatibel**: Netlify, Cloudflare Pages, Vercel Static, GitHub Pages, atau cPanel (`public_html`).
- **Yang diunggah**: **Isi** dari folder `Putih_Pualam_WEBSITE/` (sehingga `index.html` berada tepat di root web server, bukan di dalam subfolder).
- File dokumentasi `.md` boleh tidak diunggah ke server publik (opsional), tetapi aman disimpan di paket arsip lokal Anda.
