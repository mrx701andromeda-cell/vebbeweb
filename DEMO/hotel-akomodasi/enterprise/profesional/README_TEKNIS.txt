DOKUMENTASI TEKNIS — ENTERPRISE PROFESSIONAL HOTEL & AKOMODASI
==============================================================
- Stack Publik   : HTML5 semantik, CSS kustom + token Light/Dark Mode, Vanilla ES6 JS.
- SEO Level Tinggi:
  * Meta title (30–60 karakter) & description (120–160 karakter) unik di 15 halaman.
  * Canonical URL, OpenGraph, Twitter Card, robots.txt, sitemap.xml, favicon.svg.
  * Schema.org JSON-LD per halaman (Hotel, AboutPage, CollectionPage, HotelRoom,
    Restaurant, Review, Place, FAQPage, ContactPage).
  * Struktur heading H1–H3 rapi, breadcrumb, dan alt text pada seluruh gambar.
- Fitur Khusus Hotel:
  * Cek ketersediaan anti-bentrok (dicek terhadap reservations + blockedDates).
  * Estimasi tarif otomatis per malam (Normal / Akhir Pekan Jum-Sab / Musim Ramai).
  * Bandingkan hingga 3 tipe kamar & simpan daftar favorit (localStorage).
  * Formulir reservasi dengan kode unik KLN-YYYY-XXXX, anti-spam math + honeypot,
    penerusan WhatsApp otomatis, serta cek status kode pesanan.
- Mode Penyimpanan:
  * Default: localStorage (MODE DEMO) agar langsung berjalan offline/tanpa server.
  * Produksi: Supabase PostgreSQL + Auth + RLS (file SQL siap pakai di /database/).
