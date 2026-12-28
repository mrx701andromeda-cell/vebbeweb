========================================================================
DOKUMENTASI TEKNIS — NUSA LANGKAH ENTERPRISE PROFESSIONAL
========================================================================

1. TEKNOLOGI
   - HTML5 semantik (SEO friendly, heading H1-H3 terstruktur)
   - Tailwind CSS (via CDN config untuk kemudahan deploy statis murni)
   - Vanilla CSS Design System (`assets/css/style.css`) dengan dukungan
     mode terang & gelap via CSS Custom Properties + class `.dark`
   - JavaScript modern ES6+ tanpa ketergantungan build step
   - Tipografi Google Fonts: Cormorant Garamond, Plus Jakarta Sans, IBM Plex Mono

2. STRUKTUR FOLDER
   enterprise-professional-travel-wisata/
     index.html
     404.html
     favicon.svg
     robots.txt
     sitemap.xml
     pages/          (14 sub-halaman publik)
     admin/          (login.html, dashboard.html, panduan.html)
     database/       (schema.sql, policies.sql, seed.sql)
     assets/
       css/style.css
       js/config.example.js
       js/data.js
       js/script.js
       js/admin.js
       images/       (6 file foto unik .jpg; batas maks 30)
       icons/        (logo-mark.svg, compass-rose.svg)
     README.txt, README_PANDUAN_PENGGANTIAN.txt, README_TEKNIS.txt,
     KONFIGURASI_DAN_INTEGRASI.txt, CHECKLIST_SEBELUM_PUBLIKASI.txt

3. FITUR KEAMANAN & PERFORMA
   - Anti-spam honeypot (`#bf-company`) + verifikasi aritmatika sederhana
   - Pencegahan jadwal ganda di formulir pemesanan & UNIQUE constraint di SQL
   - Sesi admin demo berakhir otomatis dalam 30 menit (`sessionStorage`)
   - Row Level Security (RLS) pada `database/policies.sql` agar tabel `bookings`
     tidak dapat dibaca publik
   - Tidak ada kunci rahasia / service_role key di frontend
   - `loading="lazy"` pada gambar non-hero dan dukungan `prefers-reduced-motion`

4. CATATAN PENGUJIAN & STATUS
   - Foto saat ini berformat `.jpg` (6 foto unik) hasil kurasi AI; konversi
     ke `.webp` tersedia langsung di Panel Admin > Galeri & WebP.
   - Koneksi database Supabase berstatus SIAP INTEGRASI (mode DEMO aktif).
