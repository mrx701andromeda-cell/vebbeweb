# KONFIGURASI & INTEGRASI — Rafi Wiratama

| Layanan / Fitur | Status Implementasi | Akun / Data yang Dibutuhkan | Lokasi Konfigurasi Aktual | Langkah Aktivasi & Pengujian |
|---|---|---|---|---|
| **Navigasi Multi-Halaman (10 File)** | Sudah Bekerja | Tidak ada | `index.html`, `pages/*.html` | Buka setiap tautan menu desktop, dropdown `Lainnya`, dan drawer seluler. |
| **Pengalih Bahasa ID / EN** | Sudah Bekerja | Copy final ID & EN | `assets/js/translations.js` | Klik tombol `ID` / `EN`, muat ulang halaman, dan pindah ke halaman lain untuk memastikan pilihan tersimpan. |
| **Galeri Interaktif Lightbox** | Sudah Bekerja | 3–14 foto akhir WebP | `pages/portofolio.html`, `assets/js/main.js` | Klik foto di halaman Portofolio; uji tombol Prev/Next, panah keyboard, dan tombol `ESC`. |
| **Tombol WhatsApp & Prefill Pesan** | Frontend Ready (Perlu Nomor Asli) | Nomor WhatsApp internasional | `assets/js/main.js` (`WHATSAPP_NUMBER`), seluruh `href="https://wa.me/..."` di HTML, `common.wa_prefill` di `translations.js` | Ganti nomor demo `6281288904410` lalu klik tombol WhatsApp di HP/desktop dan periksa pesan awal di ID & EN. |
| **Embed Google Maps Studio** | Aktif (Alamat Demo) | Koordinat / URL embed studio asli | `pages/tentang.html` & `pages/klien-kolaborasi.html` (`<iframe>`) | Cari alamat asli di Google Maps > Share > Embed a map, ganti atribut `src`, lalu cek peta tampil. |
| **Formulir Brief Proyek** | **BELUM AKTIF** (Frontend Demo Saja) | Layanan form backend (Formspree / Web3Forms / EmailJS / backend sendiri) | `pages/klien-kolaborasi.html` (`#rw-contact-form`), `assets/js/main.js` | Hubungkan `action` form atau `fetch()` ke endpoint pihak ketiga, tambah proteksi spam, dan uji kirim pesan nyata. |
| **Google Fonts (Cormorant Garamond & Manrope)** | Sudah Bekerja | Koneksi internet pengunjung | Tag `<link>` di `<head>` semua file HTML | Buka di browser dan pastikan jenis huruf tampil tajam melalui DevTools > Network. |
| **Domain Final, HTTPS, Sitemap & Robots** | Butuh Konfigurasi Hosting | Domain resmi & sertifikat SSL | `sitemap.xml`, `robots.txt`, canonical/OG/JSON-LD di semua HTML | Ganti seluruh `https://rafiwiratama.demo` dengan domain final, aktifkan HTTPS di hosting, lalu kirim `sitemap.xml` ke Search Console. |
| **Google Analytics 4 / Tag Manager / Pixel** | Tidak Digunakan | ID Pengukuran (jika diinginkan) | Belum dipasang di HTML | Jika diperlukan, tambahkan script resmi di `<head>` seluruh 10 file HTML dan siapkan kebijakan privasi. |
| **CMS / Database / Login / Payment Gateway** | Tidak Termasuk Dalam Paket | Backend kustom | Tidak digunakan | Memerlukan pengembangan tambahan di luar paket statis ini. |
