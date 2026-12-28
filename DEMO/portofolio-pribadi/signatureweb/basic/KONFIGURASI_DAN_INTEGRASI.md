# Konfigurasi & Integrasi Eksternal — Mira Anindya (D082)

Dokumen ini mencatat status setiap konfigurasi eksternal secara jujur sesuai implementasi aktual di dalam paket.

| Layanan / Fitur | Status Saat Ini | Lokasi Pengaturan | Keterangan |
|---|---|---|---|
| WhatsApp Direct (`wa.me`) | **Aktif (Nomor Demo)** | `assets/js/data.js` (`CONFIG.whatsappNumber`) & atribut `href` di 8 file HTML | Wajib diganti dengan nomor WA pemilik format internasional tanpa `+` atau spasi (contoh: `6281234567890`). |
| Formulir Diskusi Proyek | **Simulasi Frontend (Belum Terhubung Server)** | `pages/layanan.html` & `assets/js/main.js` (`initInquiryForm`) | Melakukan validasi sisi klien dan membuat draf tautan WhatsApp. Tidak mengirim email otomatis maupun menyimpan ke database. |
| Google Maps Embed & Link | **Aktif (Lokasi Demo)** | `pages/layanan.html` (`iframe src` & link `maps.google.com`) + `assets/js/data.js` (`CONFIG.mapsUrl`) | Wajib diganti dengan embed/URL lokasi studio atau kota asli pemilik. |
| Google Fonts | **Aktif** | `<link href="https://fonts.googleapis.com/...">` di semua 8 file HTML | Memuat `Barlow Condensed`, `Cormorant Garamond`, dan `DM Sans`. |
| Pengalih Bahasa ID / EN | **Aktif (Client-Side)** | `assets/js/translations.js` + `assets/js/main.js` | Disimpan di `localStorage` key `mira_anindya_lang`. Tidak membuat URL terindeks terpisah untuk ID/EN. |
| SEO Meta / Sitemap / Robots | **Siap (Domain Demo)** | Semua 8 file HTML, `sitemap.xml`, `robots.txt` | Ganti `https://miraanindya.demo` dengan domain final. |
| JSON-LD `Person` | **Siap (Data Demo)** | `index.html` (`<script type="application/ld+json">`) | Tidak memuat rating/ulasan/penghargaan fiktif. |
| Google Analytics / GTM / Meta Pixel | **TIDAK DIGUNAKAN** | — | Belum dipasang karena tidak ada ID pengukuran resmi. |
| Database / Backend / CMS / Login | **TIDAK TERMASUK** | — | Paket *Signature Web Basic* bersifat statis murni. |
| Payment Gateway / E-Commerce | **TIDAK TERMASUK** | — | Tidak relevan dan tidak termasuk ruang lingkup paket. |
| Google Search Console | **Belum Terhubung** | Verifikasi manual di domain final | Pemilik perlu memverifikasi domain dan mengirim `sitemap.xml` setelah website live. |

## Cara Menghubungkan Formulir ke Layanan Email Pihak Ketiga (Opsional)

Jika pemilik ingin formulir di `pages/layanan.html` mengirim email otomatis tanpa membangun backend sendiri:

1. Buat akun di layanan static form seperti Formspree atau Web3Forms.
2. Tambahkan atribut `action="ENDPOINT_LAYANAN"` dan `method="POST"` pada tag `<form class="inquiry-form" ...>`.
3. Sesuaikan `initInquiryForm()` di `assets/js/main.js` agar melakukan `fetch()` ke endpoint tersebut, menampilkan status berhasil/gagal sesuai respons HTTP, dan tetap menyediakan fallback WhatsApp.
4. Uji pengiriman nyata dari domain publik dan pastikan perlindungan spam (honeypot / captcha) diaktifkan.
