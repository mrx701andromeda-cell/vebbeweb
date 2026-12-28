# Konfigurasi & Integrasi — Teras Kreasi (D085)

| Layanan / Fitur | Status Implementasi | Data / Akun yang Dibutuhkan | Lokasi Konfigurasi Aktual | Langkah Aktivasi | Cara Menguji |
|---|---|---|---|---|---|
| Navigasi Multi-halaman & Menu Mobile | Sudah bekerja (frontend) | Tidak perlu | 10 file `.html`, `assets/js/main.js` | Langsung aktif | Klik semua menu desktop & drawer mobile |
| Bilingual `ID / EN` Persisten | Sudah bekerja (frontend) | Teks resmi ID & EN pelanggan | `assets/js/translations.js` | Perbarui kamus `id` dan `en` | Ganti bahasa, pindah halaman, muat ulang |
| Galeri Lightbox, Tabs, Filter, Slider, FAQ | Sudah bekerja (frontend) | Foto & konten final | `pages/portofolio-proyek.html`, `layanan-utama.html`, `studi-kasus.html`, `solusi-industri.html`, `klien-mitra.html` | Langsung aktif | Uji klik, filter, panah keyboard, `Escape` |
| Tombol Floating WhatsApp | Sudah bekerja (tautan demo) | Nomor WhatsApp bisnis aktif | `assets/js/main.js` (`WA_NUMBER`) & `data-wa-link` | Ganti nomor & pesan `nav.whatsapp_msg` | Klik tombol WA dan cek nomor + pesan terbuka |
| Peta Lokasi (`<iframe>`) | Sudah bekerja (embed demo OpenStreetMap) | Koordinat / link embed Google Maps lokasi resmi | `pages/klien-mitra.html` | Ganti `src` iframe dengan embed Google Maps pelanggan | Pastikan pin berada di lokasi usaha yang benar |
| Formulir Konsultasi | Frontend-only (BELUM mengirim email/database) | Akun Formspree / EmailJS / backend API + email penerima | `pages/klien-mitra.html` & `assets/js/main.js` (`initForms`) | Hubungkan `action` form atau `fetch()` ke endpoint layanan | Isi formulir uji dan verifikasi pesan masuk di inbox |
| Technical SEO (`sitemap.xml`, `robots.txt`, JSON-LD) | Template siap pakai (domain demo) | Domain HTTPS final + akun Google Search Console | `sitemap.xml`, `robots.txt`, `<head>` 10 file `.html` | Ganti `teraskreasi.id`, lalu verifikasi & submit sitemap di GSC | Cek `/sitemap.xml` & *Rich Results Test* |
| Google Analytics 4 / Tag Manager / Meta Pixel | Tidak digunakan pada demo | ID Pengukuran (G-XXXXXXX) & izin privasi | Tambahkan di `<head>` 10 file `.html` bila dibutuhkan | Pasang snippet resmi sesuai akun pelanggan | Periksa event melalui *Tag Assistant* |
| CMS / Database / Login Admin / Payment Gateway | Tidak termasuk paket | Pengembangan backend khusus | — | Di luar cakupan Signature Web Proficient | — |
