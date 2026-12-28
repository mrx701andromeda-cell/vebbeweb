# Konfigurasi & Status Integrasi — Kos Tumbuh (D092)

| Layanan / Fitur | Status Implementasi | Data / Akun yang Dibutuhkan | Lokasi Konfigurasi | Langkah Aktivasi / Pengujian |
| --- | --- | --- | --- | --- |
| Tampilan 10 Halaman Statis | **SUDAH DIKONFIGURASI** | Konten asli pemilik kos | `index.html`, `pages/*.html` | Buka semua 10 halaman dan cek link navigasi |
| Dwibahasa ID / EN (`localStorage`) | **SUDAH DIKONFIGURASI** | Revisi copy ID & EN jika perlu | `assets/js/translations.js`, `assets/js/data.js` | Klik tombol `EN`, pindah halaman, refresh, cek tetap `EN` |
| Nomor WhatsApp & Tautan `wa.me` | **WAJIB DIGANTI (DEMO)** | Nomor WA bisnis format `628...` | `assets/js/data.js` (`whatsappNumber`) + tautan footer/floating WA di 10 HTML | Ubah nomor, klik tombol WA, pastikan pesan awal terbuka |
| Alamat, Email, Telepon & Jam Layanan | **WAJIB DIGANTI (DEMO)** | Kontak resmi pengelola | `assets/js/data.js` (`brand`) + 10 HTML footer | Verifikasi seluruh footer & halaman `lokasi.html` |
| Google Maps Embed & Tautan Peta | **WAJIB DIGANTI (DEMO)** | Titik lokasi resmi Google Maps | `pages/lokasi.html` (`iframe src` & link) + `assets/js/data.js` | Salin URL embed *Share → Embed a map*, uji tampilan peta |
| Media Sosial (Instagram, TikTok) | **WAJIB DIGANTI (DEMO)** | URL akun resmi | Footer di 10 HTML | Klik tautan dan pastikan menuju akun benar |
| Kalkulator Estimasi Sewa | **SUDAH DIKONFIGURASI (FRONTEND)** | Tarif kamar & deposit asli | `assets/js/data.js` (`rooms`) | Ganti tipe kamar, periode, centang parkir mobil, cek total |
| Galeri 14 Aset + Lightbox | **SUDAH DIKONFIGURASI** | Foto asli pengganti jika tersedia | `assets/images/` + `assets/js/data.js` (`gallery`) | Klik filter, klik gambar, uji tombol panah & `Esc` |
| Formulir Permintaan Survei | **FRONTEND-ONLY (BELUM TERHUBUNG SERVER)** | Opsional: layanan form pihak ketiga (mis. Formspree) bila ingin terima email otomatis | `pages/ketersediaan.html`, `assets/js/main.js` | Uji validasi kosong & submit valid; saat ini menghasilkan tautan WA |
| Ketersediaan Kamar Real-Time / Database | **TIDAK DIGUNAKAN / TIDAK TERMASUK** | Pengembangan backend & database tambahan | `assets/js/data.js` (`unitsRoster` statis) | Perbarui manual status unit di `data.js` |
| Google Analytics / GTM / Meta Pixel | **TIDAK DIGUNAKAN** | Akun & Measurement ID resmi | Tambahkan manual sebelum `</head>` jika diminta | Belum terpasang; jangan mengisi ID palsu |
| Google Search Console | **BUTUH AKUN PEMILIK** | Akun Google & domain final | Verifikasi DNS/HTML setelah deploy | Submit `sitemap.xml` setelah domain final aktif |
| Payment Gateway / Login Penghuni / CMS | **TIDAK TERMASUK PAKET** | Di luar ruang lingkup *Signature Web Proficient* | — | Tersedia hanya sebagai pengembangan lanjutan |
