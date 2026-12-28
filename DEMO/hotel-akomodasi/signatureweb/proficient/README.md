# Laras Boutique Stay — Website Statis Multi-Page (D087)

Website demonstrasi portofolio VEBBEWEB untuk **Laras Boutique Stay** (Kategori: **Hotel & Akomodasi**, Paket: **Signature Web Proficient**).

## Spesifikasi Paket yang Dipenuhi
- **Jenis Website**: Premium Multipage Website (HTML5, CSS3, JavaScript murni tanpa build step)
- **Jumlah Halaman HTML**: **10 halaman** (`index.html` + 9 file di `pages/`)
- **Jumlah Foto**: **14 foto lokal** di `assets/images/` (sesuai batas maksimal paket)
- **Bahasa**: Bilingual penuh **Bahasa Indonesia (default)** dan **English (EN)** tersimpan di `localStorage` (`laras_lang`)
- **Identitas Visual (D087)**: Soft contemporary wellness · Palet Plum, Soft Rose, Warm Charcoal · Monogram geometris `L` · Tipografi `Plus Jakarta Sans` & `DM Sans`

## Pemetaan 10 Halaman & Menu Navigasi

| No | Halaman | File Aktual | Posisi di Navigasi Desktop |
| --- | --- | --- | --- |
| 01 | Beranda Hotel | `index.html` | Beranda |
| 02 | Tentang Hotel | `pages/tentang.html` | Tentang |
| 03 | Tipe Kamar | `pages/tipe-kamar.html` | Kamar ▾ → Tipe Kamar |
| 04 | Detail Kamar | `pages/detail-kamar.html` | Kamar ▾ → Detail Kamar |
| 05 | Fasilitas Hotel | `pages/fasilitas.html` | Fasilitas |
| 06 | Restoran & Dining | `pages/restoran.html` | Dining |
| 07 | Paket Menginap | `pages/paket-menginap.html` | Paket & Promo ▾ → Paket Menginap |
| 08 | Pengalaman & Aktivitas | `pages/pengalaman.html` | Paket & Promo ▾ → Pengalaman |
| 09 | Galeri Properti | `pages/galeri.html` | Galeri |
| 10 | Penawaran Khusus | `pages/penawaran.html` | Paket & Promo ▾ → Penawaran Khusus |

Seluruh 10 halaman juga tersedia langsung di **Menu Mobile Drawer** dan **Footer**.

## Cara Menjalankan Secara Lokal
1. Ekstrak file ZIP ke folder pilihan Anda.
2. Buka `Laras_Boutique_Stay_WEBSITE/index.html` langsung di browser modern (Chrome, Safari, Firefox, Edge), **atau** jalankan server lokal sederhana agar pengujian `localStorage` dan iframe peta optimal:
   ```bash
   cd Laras_Boutique_Stay_WEBSITE
   python3 -m http.server 8080
   ```
   Lalu buka `http://localhost:8080`.

## Fitur Frontend yang Berfungsi
- Navigasi sticky & floating rounded header dengan dropdown desktop + mobile drawer 10 halaman
- Penanda halaman aktif (`is-active`) di setiap halaman
- Pengalih bahasa **ID / EN** di seluruh halaman dan komponen interaktif
- Filter kategori di **Tipe Kamar**, **Galeri Properti**, dan **Penawaran Khusus**
- Tab interaktif di **Detail Kamar** (mendukung URL hash `#deluxe`, `#twin`, `#exec`, `#premier`) dan **Restoran & Dining**
- **Interactive Gallery Lightbox** (14 foto, tombol Next/Prev, navigasi keyboard ArrowLeft/ArrowRight/Escape)
- **Testimonial Slider** (dot indicator, prev/next, auto-pause on hover)
- **FAQ Accordion**
- **Booking Information Drawer** (validasi tanggal & input sisi klien + ringkasan siap diteruskan ke draf WhatsApp)
- Tombol **WhatsApp mengambang** dan **Back to Top**
- Embed **Google Maps** pada `pages/tentang.html`
- **Scroll Reveal Animation** yang menghormati `prefers-reduced-motion`

## Fitur yang Memerlukan Layanan / Backend Eksternal
- Sistem booking/reservasi otomatis & manajemen ketersediaan kamar real-time
- Payment gateway / pembayaran online
- Penyimpanan data formulir ke database & pengiriman email otomatis
- CMS / dashboard admin & login tamu

## Dokumentasi Lengkap di Root ZIP
- `README_PANDUAN_PENGGANTIAN.md` — panduan penggantian data demo & potongan kode SEO asli (Ctrl+F) untuk ke-10 halaman
- `README_TEKNIS.md` — penjelasan arsitektur teknis & struktur file
- `KONFIGURASI_DAN_INTEGRASI.md` — daftar status integrasi & konfigurasi eksternal
- `CHECKLIST_SEBELUM_PUBLIKASI.md` — checklist QA sebelum website dipublikasikan
