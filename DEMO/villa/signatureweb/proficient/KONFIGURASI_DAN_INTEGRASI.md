# KONFIGURASI_DAN_INTEGRASI — Telaga House (D090)

| Layanan / Fitur | Status Implementasi | Akun / Data Dibutuhkan | Lokasi Konfigurasi Aktual | Langkah Aktivasi & Pengujian |
|---|---|---|---|---|
| Navigasi Multi-page (10 HTML) | SUDAH BEKERJA | Tidak ada | `index.html`, `pages/*.html` | Klik seluruh menu desktop, dropdown, footer, dan mobile drawer |
| Bilingual ID / EN | SUDAH BEKERJA (Client-side) | Terjemahan final | `assets/js/translations.js`, `assets/js/main.js` | Klik tombol ID/EN di header dan pindah halaman |
| Galeri & Lightbox (14 foto) | SUDAH BEKERJA | 14 foto resmi | `pages/galeri.html`, `assets/images/` | Filter kategori lalu klik foto untuk membuka Lightbox |
| Slider Testimoni, Tabs & Accordion | SUDAH BEKERJA | Konten final | `index.html`, `pages/detail-unit.html`, `pages/paket-penawaran.html`, `pages/lokasi-atraksi.html` | Klik tab, panah slider, dan pertanyaan FAQ |
| Tombol WhatsApp (`wa.me`) | FRONTEND-ONLY (Tautan aktif) | Nomor WA bisnis | `assets/js/main.js` (`WA_DEMO_NUMBER`), semua 10 HTML | Ganti `6281200000090` lalu uji klik dari HP & desktop |
| Formulir Pertanyaan Menginap | FRONTEND-ONLY (Belum kirim server) | Opsional: Formspree / Backend API | `pages/lokasi-atraksi.html`, `assets/js/main.js` | Saat ini membuat ringkasan + handoff WA; hubungkan endpoint server jika perlu email otomatis |
| Peta Lokasi | FRONTEND-ONLY (OpenStreetMap embed) | Koordinat / embed Google Maps | `pages/lokasi-atraksi.html` | Ganti URL iframe dengan embed lokasi resmi pelanggan |
| Booking Engine / Kalender Stok | BUTUH PIHAK KETIGA / BACKEND | Layanan booking (mis. Channel Manager) | Di luar lingkup paket statis | Tambahkan sebagai pekerjaan tambahan atau tautkan ke OTA |
| Payment Gateway | BUTUH PIHAK KETIGA / BACKEND | Akun Midtrans / Xendit / Stripe | Di luar lingkup paket statis | Memerlukan server backend aman (jangan taruh secret key di frontend) |
| Google Analytics / Tag Manager | TIDAK DIGUNAKAN | Akun GA4 / GTM pelanggan | Tidak terpasang | Tambahkan snippet resmi sebelum `</head>` bila pelanggan meminta |
| Google Search Console | BUTUH AKUN PEMILIK | Domain final HTTPS + akun Google | `sitemap.xml`, `robots.txt` | Verifikasi domain di Search Console lalu submit `/sitemap.xml` |
| Hosting & SSL | BUTUH HOSTING | Domain + layanan hosting | Root `TELAGA_HOUSE_WEBSITE/` | Upload seluruh file ke hosting dan aktifkan HTTPS |
