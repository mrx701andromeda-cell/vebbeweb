# Konfigurasi & Integrasi — Kelana Wheels (D076)

Dokumen ini mencatat status seluruh konfigurasi eksternal yang digunakan maupun tidak digunakan dalam situs statis Kelana Wheels.

| Komponen | Status | Lokasi File | Tindakan Pemilik |
|---|---|---|---|
| Data Brand, Alamat & WhatsApp Demo | WAJIB DIGANTI | `assets/js/translations.js` (`window.KELANA_CONFIG`) + footer 8 file HTML | Ganti dengan nomor WhatsApp aktif, alamat garasi, email, jam operasional, dan akun media sosial asli. |
| Tautan & Embed Google Maps | SUDAH DIKONFIGURASI (DEMO) | `pages/layanan-antar-jemput.html`, `pages/panduan-penyewaan.html`, `assets/js/translations.js` | Ganti URL query `q=...` dengan pin koordinat / embed resmi Google Maps lokasi bisnis Anda. |
| Domain Kanonikal (`https://kelanawheels.example`) | WAJIB DIGANTI | Seluruh 8 file HTML (`canonical`, `og:url`, `og:image`, `twitter:image`, JSON-LD), `sitemap.xml`, `robots.txt`, `KELANA_CONFIG.domain` | Ganti seluruh kemunculan `kelanawheels.example` dengan domain produksi HTTPS final. |
| Formulir Ringkasan Pemesanan | HANYA FRONTEND (DRAFT WA) | `pages/panduan-penyewaan.html` + `assets/js/main.js` (`initInquiryForm`) | Formulir **tidak** mengirim data ke server/database. Jika ingin pengiriman otomatis ke email/spreadsheet, hubungkan ke layanan pihak ketiga (mis. Formspree/Web3Forms) sesuai kesepakatan terpisah. |
| Kalkulator Estimasi Biaya | HANYA FRONTEND (SIMULASI) | `pages/detail-kendaraan.html` + `assets/js/main.js` (`updateEstimator`) | Sesuaikan tarif dasar di `window.KELANA_FLEET` dan tarif add-on (`data-addon-price`) di HTML. |
| Sistem Pembayaran / Payment Gateway | TIDAK DIGUNAKAN / TIDAK TERMASUK | — | Transaksi dilakukan manual di luar website setelah konfirmasi WhatsApp. |
| Database / Login / Admin Dashboard / CMS | TIDAK DIGUNAKAN / TIDAK TERMASUK | — | Seluruh perubahan teks & tarif dilakukan di file `assets/js/translations.js` dan HTML. |
| Google Analytics / GTM / Meta Pixel | TIDAK DIGUNAKAN | — | Tidak ada ID tracking palsu yang dipasang. Tambahkan script resmi hanya jika pemilik memiliki akun dan persetujuan privasi yang sesuai. |
| Google Fonts (`Cormorant Garamond`, `Barlow Condensed`, `Inter`) | SUDAH DIKONFIGURASI (CDN) | `<head>` 8 file HTML | Membutuhkan koneksi internet untuk memuat font kustom; tersedia fallback font sistem bila offline. |

## Catatan Keamanan
- Jangan pernah menaruh API key privat, token rahasia, kata sandi, atau kredensial pembayaran di dalam file HTML/CSS/JS publik.
- Aktifkan SSL/HTTPS di penyedia hosting sebelum menerima pesan atau membagikan tautan ke pelanggan.
