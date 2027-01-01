========================================================================
DOKUMENTASI TEKNIS & DEPLOYMENT — TIRTA SENJA (SPA & RELAKSASI)
========================================================================

SPESIFIKASI TEKNIS
- Teknologi    : HTML5 murni, CSS3 murni, dan Vanilla JavaScript (ES5/ES6)
- Build Step   : Tidak ada (langsung dibuka dari index.html)
- Framework    : Tidak ada (tanpa React/Vue/Tailwind runtime)
- Backend      : Tidak ada (100% statis, aman untuk shared hosting)
- Database     : Tidak ada (state lokal hanya di memori browser)
- Path Aset    : Seluruh path bersifat relatif (`assets/...`), sehingga
                 berfungsi baik di root domain, subfolder, maupun saat
                 dibuka langsung melalui `file://.../index.html`.

STRUKTUR FILE & FUNGSI
- index.html               Kerangka semantik HTML5 mencakup 15 section
                           Spa & Relaksasi, SEO, OpenGraph, JSON-LD
- assets/css/style.css     Variabel warna :root, layout grid responsif,
                           drawer mobile/tablet, lightbox, & reveal CSS
- assets/js/script.js      Data bilingual ID/EN, switch bahasa, filter
                           perawatan/galeri, tab rincian, slider ulasan,
                           accordion FAQ, lightbox keyboard, scrollspy,
                           serta validasi form reservasi -> WhatsApp
- assets/images/           6 foto WebP terkompresi (total 182 KB)
- assets/icons/            20 ikon SVG vektor ringan (logo & UI)
- favicon.svg              Favicon teratai vektor
- robots.txt / sitemap.xml Konfigurasi indeks mesin pencari

OPTIMASI PERFORMA & RESPONSIVITAS
- Enam foto spa dikompresi dari JPG (±4,4 MB) ke WebP menjadi 182 KB
  (penghematan ±95,9% ukuran file).
- Foto hero memakai loading="eager"; foto bawah lipatan memakai
  loading="lazy" + decoding="async".
- Navigasi horizontal desktop tampil mulai 1024px (`min-width: 1024px`).
  Pada layar <1024px (HP & tablet potret), seluruh 8 menu, toggle ID/EN,
  dan tombol Reservasi masuk rapi ke drawer garis tiga.
- Animasi menghormati preferensi `prefers-reduced-motion`.

CARA DEPLOY KE HOSTING STATIS
1. Buka lokal: klik dua kali `index.html` di browser modern.
2. cPanel / Shared Hosting:
   - Ekstrak isi folder `landing-page-professional-spa-relaksasi/`
     langsung ke `public_html/` (pastikan `index.html` di root).
   - Aktifkan SSL/HTTPS di cPanel.
3. Netlify / Cloudflare Pages / GitHub Pages:
   - Unggah seluruh folder `landing-page-professional-spa-relaksasi/`
     tanpa perlu build command apa pun.
