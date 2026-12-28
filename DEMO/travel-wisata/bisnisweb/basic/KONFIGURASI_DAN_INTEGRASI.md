# Konfigurasi dan Integrasi — Jelajah Sora (D041)

Tabel berikut memisahkan fitur yang sudah berjalan penuh di sisi browser, data demonstrasi yang perlu diganti, serta layanan eksternal yang belum terhubung.

| Komponen / Fitur | File Terkait | Status Saat Ini | Tindakan Sebelum Publikasi |
|---|---|---|---|
| Navigasi 6 halaman & menu seluler | Semua 6 file `.html`, `assets/js/main.js` | **Aktif (Frontend)** | Tidak perlu diubah kecuali menambah halaman di masa depan. |
| Pengalih bahasa ID / EN (`sora_lang`) | `assets/js/translations.js`, `assets/js/main.js` | **Aktif (Frontend)** | Perbarui isi teks ID & EN agar selalu sinkron dengan konten klien. |
| Filter kategori destinasi | `pages/destinasi-wisata.html`, `assets/js/main.js` | **Aktif (Frontend)** | Pastikan nilai `data-category` sesuai bila kartu destinasi diubah. |
| Accordion itinerari 4H3M | `pages/detail-paket-itinerary.html`, `assets/js/main.js` | **Aktif (Frontend)** | Sesuaikan isi `day1*`–`day4*` di HTML dan `translations.js` dengan jadwal asli. |
| Tautan & tombol WhatsApp | Semua 6 file `.html`, `assets/js/translations.js` | **Placeholder Demo (`6281300004100`)** | Ganti dengan nomor WhatsApp bisnis asli di seluruh file HTML & `common.waHref`. |
| Peta Google Maps (Ubud, Bali) | `index.html`, `pages/detail-paket-itinerary.html` | **Embed Demo** | Ganti URL `src` iframe & tautan `Buka di Google Maps` dengan koordinat studio klien. |
| Formulir konsultasi rute (`#trip-form`) | `pages/detail-paket-itinerary.html`, `assets/js/main.js` | **Simulasi Demo (Frontend Only)** | Sambungkan `action` / `fetch()` ke Formspree, Web3Forms, EmailJS, atau backend klien jika dibutuhkan. |
| Tautan media sosial (Instagram, TikTok, YouTube) | Semua 6 file `.html` (footer) | **Placeholder Demo** | Ganti `href` akun `.demo` dengan profil resmi operator. |
| Domain kanonikal, OG, Twitter, JSON-LD, `sitemap.xml`, `robots.txt` | Semua 6 file `.html`, `sitemap.xml`, `robots.txt` | **Placeholder Demo (`https://jelajahsora-demo.id/`)** | Ganti seluruh domain demo mengikuti panduan verbatim di `README_PANDUAN_PENGGANTIAN.md`. |
| Google Analytics / Tag Manager | — | **Tidak Digunakan** | Tambahkan hanya jika klien memiliki Measurement ID (mis. `G-XXXXXXXXXX`) dan kebijakan privasi yang sesuai. |
| Payment Gateway / Booking Engine Otomatis | — | **Tidak Digunakan** | Paket statis ini tidak memproses transaksi atau reservasi real-time. |
| Verifikasi Google Search Console | — | **Tidak Digunakan** | Opsional: tambahkan tag `google-site-verification` di `<head>` `index.html` setelah domain aktif. |
