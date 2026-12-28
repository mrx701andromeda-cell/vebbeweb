# Awan Teduh Villa — Website Statis Multi-Halaman (D066)

Website statis murni (**HTML, CSS, JavaScript**) untuk **Awan Teduh Villa** (kategori: **Villa**, paket: **Business Web Professional — VEBBEWEB**, arah desain unik **D066: Editorial Swiss Minimalism**).

## Ringkasan Isi Paket
- **Folder utama:** `Awan_Teduh_Villa_WEBSITE/`
- **Total halaman HTML:** **10 halaman terpisah** (`index.html` + 9 halaman di `pages/`).
- **Total aset visual:** **14 file unik** di `assets/images/` (6 foto arsitektur/ruang villa JPG + 8 diagram/denah SVG).
- **Bahasa:** Bilingual **Bahasa Indonesia (default)** dan **English** via `assets/js/translations.js` (tersimpan di `localStorage` dengan kunci `awan_teduh_lang`).
- **Arah Desain D066:** *Editorial Swiss Minimalism* — grid 12 kolom dengan garis tipis, hero *split-screen* asimetris dengan rel konten vertikal, panel kaca transparan berlapis (*layered translucent panels*), palet **Plum (`#3B1F36`), Soft Rose (`#E6C6C9`), Warm Charcoal (`#231E21`)**, tipografi **`Bodoni Moda`** + **`Manrope`**, dan emblem garis atap/cakrawala `favicon.svg`.

## Daftar 10 Halaman & Pemetaan Menu
| No | Menu / Halaman | File Aktual |
|---|---|---|
| 01 | Beranda | `index.html` |
| 02 | Tentang | `pages/tentang-villa.html` |
| 03 | Unit Villa | `pages/tipe-villa.html` |
| 04 | Detail Unit Villa | `pages/detail-unit.html` |
| 05 | Fasilitas Villa | `pages/fasilitas-villa.html` |
| 06 | Pengalaman Menginap | `pages/pengalaman-menginap.html` |
| 07 | Paket & Penawaran | `pages/paket-penawaran.html` |
| 08 | Layanan Tambahan | `pages/layanan-tambahan.html` |
| 09 | Galeri | `pages/galeri-villa.html` |
| 10 | Lokasi & Atraksi | `pages/lokasi-atraksi.html` |

## Cara Menjalankan Lokal
1. Ekstrak file ZIP hingga muncul folder `Awan_Teduh_Villa_WEBSITE/`.
2. Buka `index.html` langsung di browser modern, **atau** jalankan server statis lokal agar semua navigasi dan font berjalan mulus:
   ```bash
   cd Awan_Teduh_Villa_WEBSITE
   python3 -m http.server 8080
   ```
   Lalu buka `http://localhost:8080`.

## Fitur Frontend yang Aktif
- Navigasi multi-halaman dengan penanda halaman aktif (`is-active` & `aria-current="page"`).
- Header *sticky* transparan dengan dropdown menu `Lainnya` dan drawer menu mobile responsif.
- Pengalih bahasa **ID / EN** persisten lintas halaman (`localStorage`).
- Filter kategori interaktif di `pages/tipe-villa.html` dan `pages/galeri-villa.html`.
- Tab interaktif denah unit di `pages/detail-unit.html`.
- Galeri interaktif dengan Lightbox + tombol keyboard (`Escape`, `ArrowLeft`, `ArrowRight`).
- Testimonial Slider (tombol & usap sentuh) serta FAQ Accordion di `pages/lokasi-atraksi.html`.
- Formulir pertanyaan dengan validasi sisi browser yang membuat ringkasan pesan siap kirim ke WhatsApp.
- Tombol WhatsApp mengambang & tombol kembali ke atas (*Back to Top*).
- Peta embed OpenStreetMap (contoh lokasi demo) + diagram akses SVG.

## Fitur yang Belum Aktif / Butuh Layanan Eksternal
- **Booking & Pembayaran Otomatis:** Tidak termasuk (frontend demonstrasi).
- **Penyimpanan Formulir / Database / Email Otomatis:** Belum aktif; formulir saat ini hanya merangkai ringkasan ke WhatsApp.
- **Analytics, Tag Manager, Pixel, Search Console:** Belum dihubungkan (tidak ada ID palsu yang dipasang).
- **Domain & Hosting:** Perlu diatur saat publikasi (`https://GANTI_DENGAN_DOMAIN_FINAL`).

## Dokumen Wajib di Root Folder
1. `README.md` — Ringkasan paket ini.
2. `README_PANDUAN_PENGGANTIAN.md` — Panduan lengkap penggantian brand, konten, aset, kontak, dan **kode HTML SEO aktual (Bagian 7A)**.
3. `README_TEKNIS.md` — Arsitektur file, teknologi, dan langkah deployment.
4. `KONFIGURASI_DAN_INTEGRASI.md` — Status seluruh fitur & kebutuhan layanan eksternal.
5. `CHECKLIST_SEBELUM_PUBLIKASI.md` — Daftar centang QA sebelum tayang.
