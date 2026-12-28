# KONFIGURASI_DAN_INTEGRASI.md

Daftar seluruh konfigurasi eksternal untuk website **Loka Properti** (D055), status implementasinya, dan cara mengaktifkannya.

**Ringkasan:** website ini statis dan **tidak memerlukan akun atau kunci API apa pun untuk berjalan**. Dua layanan eksternal yang sudah terpasang (Google Fonts dan Google Maps Embed) bersifat publik tanpa kredensial. Semua integrasi lain berstatus belum aktif dan hanya dapat diaktifkan dengan akun milik pemilik bisnis.

---

## 1. Tabel status

| Layanan / fitur | Status implementasi | Data/akun yang dibutuhkan | Lokasi konfigurasi | Langkah aktivasi | Cara menguji |
| --- | --- | --- | --- | --- | --- |
| Google Fonts (Archivo, Inter) | **Sudah bekerja** | Tidak ada | `<link href="https://fonts.googleapis.com/...">` di `<head>` 8 file HTML | Sudah terpasang. Untuk lokal: unduh font, ganti dengan `@font-face` di `assets/css/style.css` | Judul tampil dengan Archivo, teks dengan Inter |
| Tombol WhatsApp (`wa.me`) | **Sudah bekerja** | Nomor WhatsApp aktif | `assets/js/main.js` → `var WA_NUMBER = "6281234567890";` | Ganti nomor (format internasional tanpa `+`, tanpa spasi) | Klik tombol WhatsApp di header, hero, kartu, CTA, footer, dan tombol melayang di 8 halaman |
| Pesan awal WhatsApp per halaman | **Sudah bekerja** | Teks pesan | `assets/js/translations.js` → kunci `wa.*` | Ubah pasangan ID/EN | Pesan terisi otomatis saat WhatsApp terbuka; berbeda per halaman |
| Google Maps embed | **Sudah bekerja (alamat demo)** | Alamat final | `pages/skema-pembelian.html` → `.map-frame iframe src="https://www.google.com/maps?q=..."` | Ganti parameter `q=` dengan alamat/koordinat final | Buka halaman Skema Pembelian, gulir ke `#kontak`, peta memuat lokasi benar |
| Tautan "Buka di Google Maps" | **Sudah bekerja (alamat demo)** | Alamat final | `pages/skema-pembelian.html` (bagian kontak) dan `pages/detail-properti.html` (bagian spesifikasi) | Samakan dengan alamat embed | Terbuka di tab baru |
| Formulir kontak → pengiriman | **Frontend saja / BELUM AKTIF** | Endpoint pengiriman (Formspree, Getform, Google Apps Script, atau backend sendiri) | `pages/skema-pembelian.html` → `<form id="contactForm">` + fungsi `initForm()` di `assets/js/main.js` | Lihat bagian 2 di bawah | Isi kosong → 4 pesan galat. Isi valid → ringkasan muncul. **Tidak ada email terkirim** |
| Filter katalog (jenis + lokasi) | **Sudah bekerja (frontend)** | Tidak ada | `pages/katalog.html` (`data-filter-type`, `data-filter-loc`, `data-type`, `data-loc`) + `initFilter()` | Tidak perlu konfigurasi | Klik chip; jumlah kartu dan teks penghitung berubah |
| Galeri + lightbox | **Sudah bekerja** | Tidak ada | `pages/fasilitas.html` (`[data-gallery]`, `#lightbox`) + `initLightbox()` | Tidak perlu konfigurasi | Klik foto; panah dan Escape bekerja |
| Google Analytics 4 | **Tidak digunakan** | Akun GA4 + ID pengukuran | — | Tambahkan skrip di dalam `<body>` bila diminta; sertakan banner persetujuan cookie | Real-time report di GA4 |
| Google Tag Manager | **Tidak digunakan** | Akun GTM + container ID | — | Seperti GA4 | Debug mode GTM |
| Meta Pixel / Conversions API | **Tidak digunakan** | Akun Meta + Pixel ID | — | Tambahkan setelah persetujuan cookie | Events Manager |
| Search Console | **Belum terhubung** | Akses domain milik klien | — | Verifikasi domain, kirim `sitemap.xml` | Status "Success" pada Sitemaps |
| Google Business Profile | **Tidak digunakan** | Akun bisnis yang memenuhi syarat | — | Buat/klaim profil, samakan NAP dengan website | Profil tampil di Maps |
| CMS / dashboard admin | **Tidak termasuk paket** | — | — | Di luar cakupan Proficient | — |
| Login / registrasi pengguna | **Tidak termasuk paket** | — | — | Di luar cakupan | — |
| Payment gateway / booking | **Tidak termasuk paket** | — | — | Di luar cakupan | — |
| Database | **Tidak termasuk paket** | — | — | Di luar cakupan | — |
| SSL / HTTPS | **Butuh hosting** | Akses hosting | Panel hosting | Aktifkan SSL dan redirect HTTP → HTTPS | Alamat diawali `https://` dan tidak ada peringatan |

---

## 2. Mengaktifkan pengiriman formulir kontak

Formulir di `pages/skema-pembelian.html` **hanya** memvalidasi di browser dan menampilkan ringkasan. Tidak ada data yang dikirim atau disimpan.

### Opsi A — Layanan formulir pihak ketiga (paling sederhana)

1. Buat formulir di penyedia seperti Formspree, Getform, atau Basin; salin URL endpoint.
2. Di `pages/skema-pembelian.html`, ubah tag pembuka formulir:
   ```html
   <form id="contactForm" class="mt-6" novalidate>
   ```
   menjadi:
   ```html
   <form id="contactForm" class="mt-6" action="URL_ENDPOINT_DARI_PENYEDIA" method="POST">
   ```
3. Di `assets/js/main.js`, pada fungsi `initForm()`, di dalam `form.addEventListener("submit", function (e) {` — ubah `e.preventDefault();` agar hanya dijalankan saat validasi gagal, sehingga formulir benar-benar terkirim ketika isian valid.
4. Uji dengan mengirim satu pesan percobaan dan pastikan masuk ke email pemilik.

### Opsi B — Backend sendiri

Kirim data dengan `fetch()` ke endpoint milik sendiri di dalam `initForm()`. Validasi ulang di sisi server, tambahkan proteksi spam, dan jangan menyimpan data pribadi tanpa persetujuan.

> **Jangan** menaruh kunci API, token, atau kata sandi di file HTML/CSS/JS mana pun — semua file ini dapat dibaca publik.

---

## 3. Hal yang perlu diperbarui saat domain berubah

`GANTI_DENGAN_DOMAIN_FINAL` muncul di tempat-tempat berikut:

1. `canonical` di 8 file HTML.
2. `og:url` dan `og:image` di 8 file HTML.
3. `twitter:image` di 8 file HTML.
4. `url` pada JSON-LD (`index.html`).
5. `sitemap.xml` (8 baris `<loc>`).
6. `robots.txt` (baris `Sitemap:`).

Detail per baris dan contoh kode ada di `README_PANDUAN_PENGGANTIAN.md` bagian 7 dan 8.

---

## 4. Yang sengaja TIDAK dibuat

Agar tidak menimbulkan klaim palsu, website ini **tidak** memuat:

- ID analytics palsu atau placeholder yang bisa dianggap aktif.
- Formulir yang berpura-pura mengirim pesan.
- Sistem booking, pembayaran, atau login setengah jadi.
- Klaim sertifikasi, penghargaan, rating, atau jumlah klien yang belum diverifikasi.
- Peta dengan kunci API rahasia.

Semua data contoh (harga, alamat, nomor telepon, testimoni, angka pengalaman, persentase progres) sudah ditandai sebagai contoh di halaman.
