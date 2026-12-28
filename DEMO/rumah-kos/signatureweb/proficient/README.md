# Kos Tumbuh — Website Statis Rumah Kos (D092)

Website multipage statis murni (**HTML5, CSS3, Vanilla JavaScript**) untuk demonstrasi portofolio VEBBEWEB **D092 — Kos Tumbuh** (paket *Signature Web Proficient*).

## Ringkasan Isi Paket
- **Jumlah halaman HTML:** tepat **10 halaman terpisah** (`index.html` + 9 file di `pages/`).
- **Jumlah aset visual:** tepat **14 file** di `assets/images/` (`01`–`11` foto JPG + `12`–`14` ilustrasi/denah SVG).
- **Bahasa:** dwibahasa **Indonesia (ID, default)** dan **Inggris (EN)** tersimpan via `localStorage` (`kt_lang`) di seluruh 10 halaman.
- **Identitas visual D092:** Editorial Swiss minimalism, grid ketat dengan *offset content rail*, palet **Plum (`#4E2440`)**, **Soft Rose (`#EAD7DD` / `#F6EFF1`)**, **Warm Charcoal (`#262223`)**, tipografi **Archivo** (wide grotesk display) + **Plus Jakarta Sans**, label kapsul, dan piktogram SVG khusus.

## Daftar 10 Halaman & Pemetaan Navigasi
| No | File HTML | Nama Halaman | Posisi Menu Desktop |
| --- | --- | --- | --- |
| 01 | `index.html` | Beranda Kos | Menu utama (`Beranda`) |
| 02 | `pages/tentang.html` | Tentang Hunian | Dropdown `Lainnya` |
| 03 | `pages/tipe-kamar.html` | Tipe Kamar | Menu utama (`Tipe Kamar`) |
| 04 | `pages/detail-kamar.html` | Detail Kamar | Dropdown `Lainnya` |
| 05 | `pages/fasilitas.html` | Fasilitas Bersama | Menu utama (`Fasilitas`) |
| 06 | `pages/harga-sewa.html` | Harga & Periode Sewa | Menu utama (`Harga`) |
| 07 | `pages/lokasi.html` | Lokasi & Lingkungan | Menu utama (`Lokasi`) |
| 08 | `pages/aturan.html` | Aturan Penghuni | Dropdown `Lainnya` |
| 09 | `pages/galeri.html` | Galeri Hunian | Menu utama (`Galeri`) |
| 10 | `pages/ketersediaan.html` | Ketersediaan Kamar | Dropdown `Lainnya` + Tombol CTA `Cek Kamar` |

Seluruh 10 halaman juga tertaut di **drawer navigasi mobile** dan **footer**.

## Fitur yang Bekerja (Frontend)
- Pengalih bahasa **ID / EN** persisten lintas halaman dan reload.
- Navigasi sticky dengan penanda halaman aktif, dropdown desktop, dan drawer mobile.
- Filter **Tipe Kamar** + matriks perbandingan spesifikasi.
- **Detail Kamar** dinamis berbasis parameter `?id=...`, galeri thumbnail, tab informasi/spesifikasi/ketentuan, dan tombol WhatsApp per tipe kamar.
- Toggle tarif **Bulanan / Tahunan** dan **Kalkulator Estimasi Biaya Masuk** (termasuk deposit & opsi parkir mobil).
- **Galeri 14 Aset** dengan filter kategori dan **Lightbox** layar penuh (panah kiri/kanan & Esc).
- Slider testimoni demo dan akordeon FAQ.
- Filter status unit di halaman **Ketersediaan Kamar** dan **formulir permintaan survei** dengan validasi sisi klien yang membuat ringkasan pesan WhatsApp siap kirim.
- Embed Google Maps demo, tombol WhatsApp mengambang, dan tombol kembali ke atas.

## Fitur yang Membutuhkan Backend / Layanan Eksternal
- **Inventori real-time / booking otomatis:** tidak tersedia pada paket statis ini; status kamar bersifat statis/demo dan wajib dikonfirmasi via WhatsApp.
- **Pengiriman formulir otomatis / database:** formulir survei bersifat *frontend-only* (tidak menyimpan data ke server).
- **Payment gateway, dashboard admin, login penghuni, CMS/blog dinamis:** belum termasuk dalam paket.

## Cara Menjalankan Lokal
1. Ekstrak file ZIP ke folder komputer Anda.
2. Buka `KOS_TUMBUH_WEBSITE/index.html` langsung di browser modern, **atau** jalankan server lokal agar parameter URL & navigasi paling optimal:
   ```bash
   python3 -m http.server 8080
   ```
   lalu buka `http://localhost:8080` di browser.

## Dokumentasi Pendamping
1. `README_PANDUAN_PENGGANTIAN.md` — panduan detail mengganti seluruh identitas, konten, foto, harga, serta **potongan kode HTML SEO asli (`Ctrl+F`)** di semua 10 halaman.
2. `README_TEKNIS.md` — arsitektur file, teknologi, dan panduan publikasi.
3. `KONFIGURASI_DAN_INTEGRASI.md` — status fitur frontend-only vs integrasi eksternal.
4. `CHECKLIST_SEBELUM_PUBLIKASI.md` — daftar periksa QA sebelum website dipublikasikan.
