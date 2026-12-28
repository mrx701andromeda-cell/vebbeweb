DOKUMENTASI TEKNIS — RUMAH EMBUN
==================================

ARSITEKTUR:
- HTML5 murni + CSS3 custom design system (Tropical Architectural Magazine) + Vanilla JavaScript modern.
- Tanpa build step rumit; dapat langsung di-hosting di static hosting mana pun (Netlify, Vercel, Cloudflare Pages, cPanel, dll).
- Tipografi Google Fonts: Fraunces (display), Manrope (body), IBM Plex Mono (angka tarif & kode).
- Dwibahasa penuh ID/EN disimpan di localStorage (rumah_embun_lang).
- Mode terang/gelap disimpan di localStorage (rumah_embun_theme).

FITUR INTERAKTIF UTAMA:
- Kalender ketersediaan per unit & pencegahan jadwal ganda (overlap check).
- Estimasi menginap otomatis dengan tarif musiman, cek minimal malam, kode promo EMBUN15 (-15% untuk 3+ malam), dan layanan tambahan.
- Formulir reservasi bertahap (3 langkah) dengan anti-spam honeypot + verifikasi hitung, kode unik RE-2026-XXX, cek status reservasi, dan handoff WhatsApp.
- Perbandingan maksimal 3 unit villa & daftar favorit.
- Galeri filter per ruangan, lightbox fullscreen, dan maksimal 3 video facade lazy-load.
- Parallax lapisan taman halus (otomatis nonaktif jika prefers-reduced-motion aktif).

STRUKTUR FOLDER:
- index.html & pages/*.html (15 halaman publik)
- 404.html (halaman error khusus)
- admin/login.html & admin/dashboard.html (panel admin terpisah)
- database/schema.sql, policies.sql, seed.sql
- assets/css/style.css, assets/js/*.js, assets/images/*.webp, assets/icons/*.svg

PANDUAN PENYAMBUNGAN DATABASE:
Lihat KONFIGURASI_DAN_INTEGRASI.txt untuk aktivasi Supabase Auth, PostgreSQL RLS, dan constraint anti double-booking.
