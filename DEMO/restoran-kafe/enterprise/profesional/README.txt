TEMU RASA — ENTERPRISE PROFESSIONAL RESTORAN & KAFE (WEB STATIS HTML5 MURNI)
================================================================================

Seluruh website dibangun sebagai HTML5, CSS modern, dan JavaScript murni tanpa
ketergantungan framework React/build step sehingga bisa langsung dibuka atau
diunggah ke hosting statis mana pun (cPanel, Netlify, Vercel, GitHub Pages).

Struktur Utama:
- index.html                      : Beranda Restoran
- pages/*.html                    : 14 halaman publik lainnya (total 15 publik)
- 404.html                        : Halaman error 404
- admin/login.html                : Login Panel Admin (DEMO: admin@temurasa.id / temurasa2026)
- admin/dashboard.html            : CMS Admin + Panduan Penggunaan + SEO Manager + QR Menu
- assets/css/style.css            : Sistem desain editorial mewah (Mode Terang & Gelap)
- assets/js/logic.js              : Logika harga, anti-bentrok reservasi, SEO auditor, CSV
- assets/js/data.js               : Data awal DEMO, kamus ID/EN, SEO & Panduan Admin
- assets/js/script.js             : Interaktivitas 15 halaman publik
- assets/js/admin.js              : Seluruh modul Panel Admin CMS
- assets/js/qrcode-bundle.js      : Generator QR SVG offline (tanpa CDN)
- assets/images/                  : 6 foto unik (maksimal 30 foto unik)
- database/schema.sql, policies.sql, seed.sql : Referensi migrasi Supabase
- robots.txt, sitemap.xml, favicon.svg        : Fondasi SEO teknis
