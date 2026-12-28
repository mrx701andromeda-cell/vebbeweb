# Konfigurasi dan Integrasi — Bara & Biji

Dokumen ini membedakan fitur yang sudah bekerja di sisi klien, fitur demo frontend-only, serta layanan eksternal yang memerlukan akun/data pemilik bisnis.

| Layanan / Fitur | Status Implementasi | Data / Akun yang Dibutuhkan | Lokasi Konfigurasi Aktual | Langkah Aktivasi | Cara Menguji |
|---|---|---|---|---|---|
| Navigasi 6 halaman & menu mobile | Sudah bekerja (statis) | Tidak ada | Semua file HTML + `assets/js/main.js` | Langsung aktif | Klik semua menu di desktop & mobile |
| Sistem bilingual ID / EN | Sudah bekerja (`localStorage`) | Teks resmi ID & EN bisnis | `assets/js/translations.js` | Ganti nilai teks ID/EN sesuai bisnis | Klik ID/EN lalu pindah halaman & reload |
| Tombol & tautan WhatsApp (`wa.me`) | Sudah bekerja (nomor demo) | Nomor WhatsApp bisnis format internasional (`628...`) | `assets/js/translations.js` (`whatsappNumber`) & fallback `href` di 6 HTML | Ganti `6281234567890` dengan nomor asli | Klik tombol WhatsApp, pastikan pesan awal sesuai |
| Embed & tautan Google Maps | Sudah bekerja (lokasi demo) | Alamat/koordinat resmi restoran | `index.html` (`<iframe src="...maps.google.com...">`) & `assets/js/translations.js` (`mapsUrl`) | Ganti URL embed dari Google Maps > Share > Embed a map | Buka `index.html`, periksa pin peta & tautan |
| Media sosial (Instagram, Facebook, TikTok) | Sudah bekerja (akun demo) | URL akun resmi pelanggan | `assets/js/translations.js` (`BARA_BIJI_CONFIG`) & footer 6 file HTML | Ganti `@baradanbiji.demo` & URL | Klik semua tautan di footer |
| Formulir Reservasi / Pertanyaan Paket | Frontend-only (BELUM AKTIF ke server) | Nomor WhatsApp aktif (atau backend/form service jika ingin simpan data) | `index.html`, `pages/*.html` (`<form data-demo-form>`), `assets/js/main.js` | Untuk paket Basic gunakan alur ringkasan ke WhatsApp; penyimpanan database butuh backend tambahan | Isi form, klik Buat Ringkasan Demo, klik Lanjutkan ke WhatsApp |
| Kalkulator estimasi Detail Menu | Frontend-only (simulasi) | Harga final menu & opsi tambahan | `assets/js/translations.js` (`BARA_BIJI_DISHES`, `BARA_BIJI_ADDONS`) | Perbarui harga integer (tanpa titik) | Buka `pages/detail-menu.html`, centang tambahan, cek total |
| Domain final, DNS & SSL/HTTPS | Membutuhkan akun hosting & domain | Nama domain & layanan hosting | `sitemap.xml`, `robots.txt`, tag canonical/OG/Twitter/JSON-LD di 6 file HTML | Ganti seluruh `GANTI_DENGAN_DOMAIN_FINAL.com` | Buka URL HTTPS domain final & cek gembok SSL |
| Google Search Console | Belum terhubung / pihak ketiga | Akun Google pemilik domain | Tidak ada script terpasang | Verifikasi domain di Search Console & kirim `sitemap.xml` | Cek status indexing di dasbor Search Console |
| Google Analytics 4 / GTM / Meta Pixel | TIDAK DIGUNAKAN pada website ini | ID pengukuran resmi (opsional di luar paket) | Tidak ada | Tambahkan hanya bila diminta & disetujui pemilik | Uji di DebugView / Tag Assistant |
| Payment Gateway / Booking Otomatis / Database / CMS | TIDAK TERMASUK dalam Business Web Basic | Layanan berbayar / backend khusus | Tidak ada | Di luar ruang lingkup paket Basic | — |

> **Catatan keamanan:** Jangan pernah menyimpan password, secret key, atau token API privat di dalam file HTML/CSS/JS publik.
