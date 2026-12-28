=====================================================================
DOKUMENTASI TEKNIS — ORBIT MOBILITY STATIC HTML (100% RENTAL MOBIL)
=====================================================================

STRUKTUR FOLDER:
- index.html                    -> Beranda utama
- 404.html                      -> Halaman error 404
- pages/*.html                  -> 14 halaman publik SEO-optimized
- admin/login.html              -> Gerbang masuk panel admin (demo)
- admin/dashboard.html          -> Panel Admin CMS lengkap 9 modul
- admin/panduan-admin.html      -> Panduan penggunaan CMS mandiri (siap cetak)
- assets/css/style.css          -> Stylesheet offline-first (Light & Dark Mode)
- assets/js/config.example.js   -> Template konfigurasi integrasi produksi
- assets/js/data.js             -> Data awal (10 mobil, 30 galeri, SEO, panduan)
- assets/js/script.js           -> Logika frontend publik & interaksi
- assets/js/admin.js            -> Logika panel admin, WebP uploader & SEO auditor
- assets/images/*.webp          -> 30 foto mobil unik berformat WebP (total ±2,10 MB)
- assets/icons/*.svg            -> Logo dan ikon kategori vektor
- database/*.sql                -> Skema PostgreSQL/Supabase, RLS & seed data

STANDAR SEO TEKNIS:
- Semantic HTML5, 1 H1 unik per halaman, Breadcrumb, hreflang ID/EN
- Unique <title>, meta description, keywords, robots, canonical, OG & Twitter
- Schema.org JSON-LD: AutoRental & FAQPage
- robots.txt (memblokir /admin/ dan /database/) & sitemap.xml 15 URL
