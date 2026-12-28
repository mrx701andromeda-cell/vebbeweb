# KONFIGURASI DAN INTEGRASI — Laras Boutique Stay (D087)

Tabel berikut membedakan secara jelas fitur yang sudah berjalan langsung, fitur simulasi frontend, dan layanan yang membutuhkan akun atau server pihak ketiga.

| Layanan / Fitur | Status Implementasi | Data / Akun yang Dibutuhkan | Lokasi Konfigurasi Aktual | Langkah Aktivasi / Penggantian | Cara Menguji |
| --- | --- | --- | --- | --- | --- |
| Navigasi Multi-Page (10 halaman) | SUDAH BEKERJA | — | `index.html` & `pages/*.html` | Tidak perlu konfigurasi tambahan. | Klik seluruh menu desktop, dropdown, mobile drawer, dan footer. |
| Pengalih Bahasa ID / EN | SUDAH BEKERJA | Copy resmi ID & EN | `assets/js/translations.js` & `assets/js/main.js` | Edit pasangan teks pada objek `id` dan `en`. | Klik ID/EN, pindah halaman, dan muat ulang browser. |
| Galeri Lightbox, Slider, Tabs, Filter, FAQ | SUDAH BEKERJA | Foto & teks final | `assets/js/main.js` & HTML terkait | Pertahankan atribut `data-*` saat mengedit HTML. | Uji setiap tombol filter, tab kamar/menu, foto galeri, panah slider, dan FAQ. |
| WhatsApp Floating & CTA | FRONTEND-ONLY (SIAP GANTI NOMOR) | Nomor WhatsApp bisnis aktif | `assets/js/main.js` (`WA_DEMO_NUMBER`), footer 10 file HTML, `pages/restoran.html` | Ganti `6281200000870` dengan nomor format internasional tanpa `+`. | Klik tombol WhatsApp dan pastikan draf pesan terbuka ke nomor yang benar. |
| Formulir Informasi Reservasi | FRONTEND-ONLY (BELUM AKTIF KE DATABASE) | Nomor WhatsApp bisnis (atau layanan booking engine terpisah) | `assets/js/main.js` & blok `.booking-modal` di 10 file HTML | Untuk alur saat ini cukup ganti `WA_DEMO_NUMBER`. Jika ingin simpan ke database/email, hubungkan layanan pihak ketiga (di luar paket). | Isi formulir dengan tanggal valid & tidak valid; pastikan pesan validasi & tombol WhatsApp muncul. |
| Google Maps Embed | AKTIF (ALAMAT DEMO) | URL embed lokasi hotel asli | `pages/tentang.html` (`<iframe src="...">`) & tautan footer 10 file HTML | Ambil kode embed dari Google Maps resmi hotel lalu ganti atribut `src`. | Buka `pages/tentang.html` dan cek peta tampil ke titik yang benar. |
| Media Sosial (Instagram / TikTok) | AKTIF (LINK DEMO) | Username akun resmi | Footer 10 file HTML | Ganti `larasboutiquestay.demo` dengan akun asli atau hapus bila tidak digunakan. | Klik link media sosial di footer. |
| Google Fonts (`Plus Jakarta Sans`, `DM Sans`) | AKTIF (CDN) | Koneksi internet pengunjung | `<link href="https://fonts.googleapis.com/...">` di 10 file HTML | Opsional: unduh font `.woff2` ke `assets/fonts/` jika ingin self-host. | Cek Network tab browser atau font fallback offline. |
| Sitemap XML & Robots.txt | SIAP GANTI DOMAIN | Domain HTTPS final | `sitemap.xml` & `robots.txt` | Ganti `https://larasboutiquestay.example/` ke domain final. | Buka `/sitemap.xml` dan `/robots.txt` di browser setelah publikasi. |
| Google Search Console | BELUM DIHUBUNGKAN (BUTUH AKUN PEMILIK) | Akun Google & akses DNS/hosting | Verifikasi meta tag atau DNS di luar ZIP | Daftar domain di Search Console lalu kirim `sitemap.xml`. | Pastikan status properti terverifikasi dan sitemap terbaca. |
| Google Analytics / GTM / Meta Pixel | TIDAK DIGUNAKAN | ID pengukuran milik pelanggan | Tidak ada skrip tracking terpasang | Opsional: tambahkan skrip resmi sebelum `</head>` jika disepakati. | Periksa di Realtime report setelah aktif. |
| Booking Engine / Payment Gateway / CMS / Login | TIDAK TERMASUK DALAM PAKET | Layanan berbayar / backend khusus | Tidak tersedia dalam ZIP statis ini | Memerlukan pengembangan tambahan / paket terpisah. | — |
