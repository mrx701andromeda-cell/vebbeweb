# Ritme Spa — Website Statis Multipage (D096)

Website statis murni (**HTML5, CSS3, JavaScript vanilla**) tanpa framework dan tanpa proses build untuk **Ritme Spa** (Kategori: **Spa & Relaksasi** · Paket: **Signature Web Proficient** · Arah Desain: **D096 Gallery Monograph — Sand, Dark Olive & Terracotta**).

## Ringkasan Paket & Kuota
- **Jumlah Halaman HTML:** tepat **10 halaman** (`index.html` + 9 file di folder `pages/`).
- **Jumlah Foto:** tepat **14 foto lokal** format WebP di folder `assets/images/` (tidak kurang, tidak lebih).
- **Bahasa:** Bilingual penuh **Bahasa Indonesia (ID — default)** dan **English (EN)** menggunakan kamus terstruktur `assets/js/translations.js` dan penyimpanan pilihan di `localStorage`.

## Pemetaan 10 Halaman & Menu Navigasi
| No | Nama Halaman | Lokasi File | Akses Menu |
|---|---|---|---|
| 01 | Beranda Spa | `index.html` | Logo `Ritme Spa` & Indeks Rail / Mobile / Footer |
| 02 | Tentang Spa | `pages/tentang.html` | Menu utama **Tentang** (dropdown) |
| 03 | Daftar Treatment | `pages/treatment.html` | Menu utama **Treatment** (dropdown) |
| 04 | Detail Treatment | `pages/detail-treatment.html` | Submenu **Treatment → Detail Treatment** |
| 05 | Paket Perawatan | `pages/paket.html` | Menu utama **Paket** |
| 06 | Terapis & Keahlian | `pages/terapis.html` | Submenu **Tentang → Terapis & Keahlian** |
| 07 | Fasilitas Spa | `pages/fasilitas.html` | Menu utama **Fasilitas** |
| 08 | Pengalaman & Ritual | `pages/ritual.html` | Menu utama **Ritual** |
| 09 | Harga & Add-on | `pages/harga.html` | Menu utama **Harga** |
| 10 | Galeri Spa | `pages/galeri.html` | Menu utama **Galeri** |

## Fitur Frontend yang Berfungsi
- Navigasi multipage sticky dengan penanda halaman aktif (`is-active` / `aria-current="page"`).
- Dropdown desktop (`Tentang`, `Treatment`), menu drawer mobile lengkap 10 halaman, dan persistent rail di halaman dalam.
- Pengalih bahasa **ID / EN** di header yang memperbarui seluruh teks, placeholder, `alt` gambar, metadata SEO halaman, serta pesan WhatsApp secara langsung dan tersimpan lintas halaman.
- Filter kategori interaktif di `pages/treatment.html`, `pages/paket.html`, dan `pages/galeri.html`.
- Tab interaktif di `pages/treatment.html` (panduan durasi 60/90/150 menit) dan `pages/detail-treatment.html` (4 perawatan unggulan, mendukung query `?item=tr01` s.d. `?item=tr04`).
- Galeri interaktif dengan **Lightbox modal** (tombol Sebelumnya/Berikutnya, penutup, counter `01 / 14`, navigasi keyboard `ArrowLeft`/`ArrowRight`/`Escape`).
- Testimonial slider di `index.html` (3 slide, tombol panah & indikator dot).
- FAQ accordion di `pages/harga.html` (5 pertanyaan).
- Formulir permintaan jadwal di `pages/harga.html#reservasi` (**simulasi frontend**: validasi sisi klien, menyusun ringkasan di layar, dan tombol lanjut ke WhatsApp).
- Peta embed **Google Maps** lokasi contoh Kemang Timur, tombol **WhatsApp** melayang, tombol **Back to Top**, serta animasi scroll reveal yang menghormati `prefers-reduced-motion`.

## Fitur yang Memerlukan Layanan / Backend Eksternal
- **Penyimpanan & pengiriman reservasi otomatis:** tidak termasuk (formulir hanya simulasi frontend + handoff WhatsApp). Untuk pengiriman email otomatis atau penyimpanan database diperlukan layanan backend/pihak ketiga (mis. Formspree, email API, atau sistem booking terpisah).
- **Payment gateway, login anggota, dashboard admin, CMS/blog dinamis:** tidak termasuk dalam paket ini.
- **Domain `.com`, hosting produksi, dan Search Console / Analytics:** perlu dikonfigurasi oleh pemilik website.

## Cara Menjalankan di Lokal
1. **Cara cepat:** klik dua kali `index.html` untuk membuka di browser modern.
2. **Cara disarankan (agar semua perilaku HTTP lokal menyerupai hosting):**
   ```bash
   cd RITME_SPA_WEBSITE
   python3 -m http.server 8000
   ```
   Lalu buka `http://localhost:8000/` di browser.

## Sumber & Lisensi Gambar
Seluruh 14 foto lokal pada `assets/images/*.webp` diunduh dari **Unsplash** (lisensi bebas pakai Unsplash saat pengunduhan). Sebelum penggunaan komersial final, pemilik website disarankan memeriksa kembali ketentuan lisensi terkini atau menggantinya dengan foto asli Ritme Spa (lihat daftar ID sumber di `README_PANDUAN_PENGGANTIAN.md`).

## Dokumentasi Pendamping di Folder Root
1. `README_PANDUAN_PENGGANTIAN.md` — panduan lengkap mengganti demo menjadi bisnis asli (termasuk potongan kode SEO aktual per halaman).
2. `README_TEKNIS.md` — arsitektur file, teknologi, cara jalankan lokal, dan panduan publikasi.
3. `KONFIGURASI_DAN_INTEGRASI.md` — status setiap fitur & layanan eksternal.
4. `CHECKLIST_SEBELUM_PUBLIKASI.md` — daftar centang QA akhir sebelum live.
