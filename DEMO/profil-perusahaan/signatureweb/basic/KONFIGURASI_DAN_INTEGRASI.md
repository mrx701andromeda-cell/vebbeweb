# Konfigurasi & Integrasi — Ruang Utama (D073)

Dokumen ini membedakan fitur yang **sudah berjalan penuh secara frontend** dengan integrasi yang **memerlukan konfigurasi akun atau backend klien** sebelum situs digunakan secara komersial.

| Komponen | Status Saat Ini | Lokasi Pengaturan | Yang Dibutuhkan Klien untuk Produksi |
|---|---|---|---|
| Switcher Bahasa ID / EN | Berjalan penuh (frontend + `localStorage`) | `assets/js/translations.js` | Verifikasi terjemahan resmi perusahaan |
| Filter Rail (Tim, Layanan, Portofolio) | Berjalan penuh (frontend) | `assets/js/main.js` & atribut `data-cat` di HTML | Tidak ada |
| Simulator Detail Layanan | Berjalan penuh (frontend, durasi contoh) | `window.RUANG_SERVICES` di `translations.js` | Ganti estimasi minggu & modul sesuai SOP nyata |
| Lightbox Galeri 10 Foto | Berjalan penuh (klik + keyboard) | `window.RUANG_GALLERY` di `translations.js` | Ganti foto & keterangan proyek asli |
| Accordion FAQ & Tab Testimoni | Berjalan penuh (frontend) | `translations.js` & HTML | Ganti dengan testimoni & FAQ terverifikasi |
| Tombol & Tautan WhatsApp | Berjalan (mengarah ke nomor demo) | `window.RUANG_CONFIG.whatsappNumber` | Ganti `628119876543` dengan nomor bisnis resmi |
| Formulir Konsultasi | Simulasi frontend + handoff WhatsApp (tidak menyimpan ke database) | `#consult-demo-form` di `index.html` & `pages/keunggulan-standar.html` | Hubungkan ke backend/endpoint (mis. Formspree, Netlify Forms, atau API sendiri) jika ingin email/database otomatis |
| Peta Google Maps Embed | Aktif menampilkan area contoh (SCBD Jakarta) | Tag `<iframe>` di `index.html` & `pages/keunggulan-standar.html` | Ganti URL embed dengan titik alamat kantor klien |
| Email & Media Sosial | Placeholder contoh | `window.RUANG_CONFIG` & footer HTML | Ganti dengan email domain resmi & tautan akun asli |
| Domain SEO (`canonical`, `og:url`, `sitemap.xml`, `robots.txt`, JSON-LD) | Placeholder `https://ruangutama.example/` | Semua 8 file HTML, `sitemap.xml`, `robots.txt` | Ganti ke domain produksi resmi (lihat `README_PANDUAN_PENGGANTIAN.md`) |

## Cara Menghubungkan Formulir ke Backend (Opsional)
Formulir saat ini sengaja berjalan murni di sisi klien agar aman tanpa server. Jika ingin menerima pengiriman langsung melalui email:
1. Buat endpoint di layanan formulir (misalnya Formspree atau server backend sendiri).
2. Tambahkan atribut `action="https://ENDPOINT_ANDA"` dan `method="POST"` pada tag `<form id="consult-demo-form">`.
3. Sesuaikan listener `submit` di `assets/js/main.js` agar mengirim `fetch()` JSON/FormData atau biarkan submit standar HTML berjalan.
