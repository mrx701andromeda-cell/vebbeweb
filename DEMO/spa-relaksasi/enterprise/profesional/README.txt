SELA WELLNESS — ENTERPRISE PROFESSIONAL | SPA & RELAKSASI (D120)
=================================================================

Ringkasan Proyek
----------------
Website statis murni (HTML5, CSS3, JavaScript vanilla) bertema holistic spa & sanctuary dengan:
- 15 halaman publik dwibahasa (ID / EN) + 404.html
- Sistem reservasi dengan pencegahan jadwal bentrok terapis (anti double-booking)
- Kalkulasi otomatis add-on + validasi kode voucher (SELA10 / DAMAI150K)
- Kuis rekomendasi treatment personal
- Permintaan gift voucher & pelacakan kode booking (SW-2026-XXX)
- Panel Admin CMS Demo (localStorage) lengkap dengan Panduan Penggunaan
- 7 foto WebP tematik (kuota 7 / 30 slot) & 3 slot video lazy-load
- Struktur siap dihubungkan ke Supabase (database/schema.sql, policies.sql, seed.sql)

Struktur Folder Utama
---------------------
enterprise-professional-spa-relaksasi/
├── index.html
├── 404.html
├── favicon.svg
├── robots.txt
├── sitemap.xml
├── pages/                (14 halaman dalam)
├── admin/                (login.html & dashboard.html)
├── database/             (schema.sql, policies.sql, seed.sql)
└── assets/
    ├── css/style.css
    ├── js/config.example.js, data.js, script.js, admin.js
    ├── icons/sela-mark.svg, sela-mark-dark.svg
    └── images/           (7 foto WebP terkompresi)

Akses Panel Admin (Mode Demo)
-----------------------------
- Klik tombol "Admin" berwarna perunggu di kanan atas header.
- Pilih "Masuk Langsung (Demo)" atau gunakan:
  Email : admin@contoh-selawellness.id
  Sandi : SelaDemo2026!
- Catatan: Mode demo berjalan lokal di browser (localStorage), bukan server cloud live.
