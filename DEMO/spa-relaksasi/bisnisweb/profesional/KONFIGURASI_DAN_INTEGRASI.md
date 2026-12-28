# KONFIGURASI DAN INTEGRASI — Nadi Wellness (D072)

Tabel berikut membedakan fitur yang **sudah bekerja langsung di frontend**, fitur yang membutuhkan **pembaruan data/tautan**, serta fitur yang **belum aktif otomatis (butuh layanan eksternal)**.

| Layanan / Fitur | Status Implementasi | Data / Akun yang Dibutuhkan | Lokasi Konfigurasi | Langkah Aktivasi | Cara Menguji |
|---|---|---|---|---|---|
| Navigasi Multi-Page (10 halaman) | **SUDAH BEKERJA** (Statis) | Tidak ada | `index.html` & `pages/*.html` | Langsung aktif | Klik semua menu desktop & drawer mobile |
| Pengalih Bahasa ID / EN | **SUDAH BEKERJA** (Frontend `localStorage`) | Teks bisnis final dalam ID & EN | `assets/js/translations.js` | Edit pasangan `id` & `en` | Klik ID/EN lalu pindah halaman & reload |
| Filter Treatment & Galeri Lightbox | **SUDAH BEKERJA** (Frontend) | 14 foto final pelanggan | `assets/images/` & `assets/js/translations.js` | Ganti file gambar dengan nama sama | Klik filter, klik foto, uji panah & Esc |
| Detail Treatment Tabs & Peta Tubuh SVG | **SUDAH BEKERJA** (Frontend) | Spesifikasi layanan final | `assets/js/translations.js` (`NADI_DETAILS`) | Sesuaikan teks, durasi, harga, dan array `zones` | Klik ke-4 tab di `pages/detail-treatment.html` |
| Tabel Tarif & FAQ Accordion | **SUDAH BEKERJA** (Frontend) | Tarif & kebijakan final | `assets/js/translations.js` (`NADI_PRICING`) & `pages/harga.html` | Perbarui nilai harga & jawaban FAQ | Klik tab kategori & buka/tutup FAQ |
| Slider Testimoni | **SUDAH BEKERJA** (Frontend) | Testimoni asli yang disetujui klien | `index.html` & `assets/js/translations.js` | Ganti teks & nama pengulas demo | Klik tombol panah & titik navigasi |
| Tombol WhatsApp (`wa.me`) | **FRONTEND — WAJIB GANTI NOMOR** | Nomor WhatsApp bisnis aktif format `628...` | `assets/js/translations.js` (`WA_NUMBER`) & atribut `href` di HTML | Ganti `6281234567890` di semua file | Klik tombol WA mengambang & periksa pesan |
| Formulir Permintaan Reservasi | **FRONTEND-ONLY (BELUM TERKIRIM KE SERVER)** | Nomor WA **atau** layanan pihak ketiga (mis. Formspree / Web3Forms / backend khusus) | Modal `#reserve-modal` (10 HTML), inline form `pages/harga.html`, logika di `assets/js/main.js` | Default saat ini meneruskan draf ke WhatsApp. Untuk email otomatis, integrasikan endpoint form eksternal | Isi form, uji validasi error, cek draf ringkasan & tombol WA |
| Google Maps Embed & Link | **DATA DEMO — WAJIB GANTI LOKASI** | Alamat & titik koordinat Google Maps resmi | `index.html` (`#kontak`) & `pages/harga.html` (`#reservasi`) | Ganti URL `src` iframe & tautan `href` Google Maps | Buka halaman & cek pin lokasi di peta |
| Media Sosial (IG/FB/TikTok) | **DATA DEMO — WAJIB GANTI TAUTAN** | URL akun sosial media resmi | Footer `index.html` & `SITE_META` di `assets/js/translations.js` | Ganti tautan `*.demo` | Klik ikon sosial & pastikan menuju akun asli |
| Google Fonts CDN | **AKTIF (Eksternal Opsional)** | Koneksi internet pengunjung | `<link>` di `<head>` semua HTML | Opsional: unduh font ke `assets/fonts/` untuk 100% offline | Periksa tipografi di DevTools Network |
| Google Search Console / GA4 / Meta Pixel | **TIDAK DIGUNAKAN / BELUM DIKONFIGURASI** | Akun pemilik domain & ID verifikasi/pengukuran | Tidak ada script terpasang | Pasang kode verifikasi & tracking setelah domain final aktif | Cek di dashboard resmi Google/Meta |
| Backend / Database / Booking Otomatis / Payment Gateway | **TIDAK TERMASUK DALAM PAKET** | Server, database, API pembayaran | Tidak ada | Di luar cakupan paket Business Web Professional | — |
