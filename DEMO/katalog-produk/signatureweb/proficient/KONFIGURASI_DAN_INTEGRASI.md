# KONFIGURASI DAN INTEGRASI — Merekala Website

Daftar seluruh konfigurasi eksternal, statusnya, tempat mengisi nilainya, dan cara mengujinya.
Semua lokasi file di bawah sudah diverifikasi ada di folder ini.

---

## 1. Ringkasan status

| No | Layanan / fitur | Status implementasi | Butuh akun / layanan luar? |
| --- | --- | --- | --- |
| 1 | WhatsApp CTA (`wa.me`) | **Aktif dengan data demo** | Tidak (cukup nomor aktif) |
| 2 | Google Maps embed | **Aktif dengan alamat demo** | Tidak |
| 3 | Tautan media sosial | **Aktif dengan tautan demo** | Tidak |
| 4 | Google Fonts | **Aktif** | Tidak |
| 5 | Formulir pertanyaan | **Frontend saja — BELUM AKTIF mengirim data** | Ya, jika ingin benar-benar mengirim |
| 6 | Google Analytics 4 / GTM | **TIDAK DIGUNAKAN** | Ya |
| 7 | Meta Pixel / iklan | **TIDAK DIGUNAKAN** | Ya |
| 8 | Payment gateway | **TIDAK DIGUNAKAN (di luar paket)** | Ya |
| 9 | Sistem booking / stok / CMS | **TIDAK DIGUNAKAN (di luar paket)** | Ya |
| 10 | Google Search Console | **Belum terhubung** | Ya, akun pemilik domain |

---

## 2. Detail setiap konfigurasi

### 2.1 Nomor WhatsApp

- **Status:** aktif, memakai nomor demo `+62 812-3456-7890`.
- **Lokasi nilai:** setiap file HTML, pada tautan yang mengandung `wa.me/6281234567890` dan atribut `data-wa-number="6281234567890"`.
- **File yang perlu diubah (10):** `index.html` dan seluruh file di `pages/`.
- **Cara aktivasi:**
  1. Cari `wa.me/6281234567890` di setiap file (Ctrl+F), ganti dengan nomor asli berformat internasional tanpa `+`, spasi, atau tanda hubung.
  2. Cari `data-wa-number="6281234567890"` dan ganti nilainya dengan nomor yang sama.
  3. Perbarui juga teks yang tampak: `+62 812-3456-7890`.
- **Cara menguji:** buka halaman di ponsel, ketuk tombol WhatsApp mengambang, pastikan aplikasi WhatsApp terbuka dengan nomor dan pesan awal yang benar.

### 2.2 Pesan awal WhatsApp

- **Status:** aktif (Indonesia di atribut `title`, Inggris di kamus).
- **Lokasi:** atribut `title` pada setiap tautan WhatsApp + kunci `wa.greeting`, `wa.product`, `wa.promoS`, `wa.promoM`, `wa.promoL` di `assets/js/translations.js`.
- **Cara menguji:** ganti bahasa ke EN, ketuk tombol WhatsApp, pastikan pesan awal berbahasa Inggris.

### 2.3 Google Maps

- **Status:** aktif sebagai embed publik, tanpa API key.
- **Lokasi:** `pages/panduan-pemesanan.html`, elemen `<iframe src="https://www.google.com/maps?q=...">`, dan tautan "Buka di Google Maps".
- **Cara mengganti:** buka Google Maps, cari lokasi asli, salin koordinat atau alamat, lalu ganti bagian `q=Jl.%20Prawirotaman%20No.%2024%2C%20Yogyakarta` dengan lokasi baru (spasi ditulis `%20`).
- **Cara menguji:** buka halaman Panduan, pastikan peta memuat dan penanda menunjuk lokasi yang benar.

### 2.4 Media sosial

- **Status:** aktif dengan tautan demo.
- **Lokasi:** `social-row` di footer setiap halaman.
- **Nilai saat ini:** `https://www.instagram.com/merekala.studio`, `https://www.tiktok.com/@merekala.studio`, dan tautan WhatsApp.
- **Cara mengganti:** ganti `href`, `aria-label`, dan kunci `social.ig` / `social.tt` / `social.wa` di `translations.js`.

### 2.5 Formulir pertanyaan

- **Status:** **BELUM AKTIF.** Hanya validasi dan ringkasan di browser (`initForm()` di `assets/js/main.js`). Tidak ada data yang dikirim atau disimpan.
- **Lokasi:** `pages/panduan-pemesanan.html`, elemen `<form class="form frame" data-demo-form>`.
- **Jika ingin benar-benar mengirim data**, pilih salah satu:
  1. **Layanan formulir pihak ketiga** (Formspree, Getform, Basin): buat formulir di layanan tersebut, lalu ubah tag pembuka menjadi `<form action="URL_ENDPOINT" method="POST">` dan hapus atribut `data-demo-form` agar validasi demo tidak menahan pengiriman.
  2. **Google Forms**: buat formulir, sematkan lewat `<iframe>` di halaman yang sama.
  3. **Backend sendiri**: kirim data dengan `fetch()` ke endpoint Anda, lalu hapus atribut `data-demo-form`.
- **Wajib disertai:** kebijakan privasi dan pernyataan tujuan penggunaan data jika formulir diaktifkan.
- **Cara menguji:** isi formulir dengan data tidak lengkap (harus muncul pesan kesalahan), lalu isi lengkap (harus muncul ringkasan).

### 2.6 Google Analytics 4 / Google Tag Manager

- **Status:** **TIDAK DIGUNAKAN.** Tidak ada ID pengukuran dan tidak ada script pelacak di file mana pun.
- **Jika ingin dipasang:** tambahkan snippet GA4 di dalam `<head>` **setiap** file HTML (10 file), dengan ID `G-XXXXXXXXXX` milik Anda.
- **Prasyarat:** akun GA4, banner persetujuan cookie bila pengunjung berasal dari wilayah yang mewajibkannya, dan pengujian di GA4 DebugView.
- **Catatan:** website ini tidak memasang cookie apa pun saat ini; satu-satunya penyimpanan di browser adalah `localStorage` untuk pilihan bahasa (`merekala-lang`), yang bukan pelacakan.

### 2.7 Meta Pixel, Google Ads, atau tag iklan lain

- **Status:** **TIDAK DIGUNAKAN.**

### 2.8 Payment gateway, booking, stok, dan CMS

- **Status:** **TIDAK DIGUNAKAN** dan di luar cakupan paket ini.
- Pemesanan diarahkan ke WhatsApp; konfirmasi pembayaran dilakukan manual.

### 2.9 Google Search Console

- **Status:** belum terhubung, tidak ada akses akun.
- **Langkah pemilik:** verifikasi properti domain (DNS atau file HTML), kirim `sitemap.xml`, lalu pantau laporan indeks.
- **Prasyarat:** domain final sudah aktif dengan HTTPS.

---

## 3. Hal yang tidak boleh ditambahkan tanpa persetujuan

- Kunci API, token, atau kredensial apa pun di dalam file HTML/JS (semua file bersifat publik).
- Script pelacak pihak ketiga tanpa banner persetujuan.
- Klaim sertifikasi, penghargaan, atau jaminan yang belum diverifikasi pemilik brand.
- Fitur backend (login, database, keranjang) yang tidak termasuk paket.
