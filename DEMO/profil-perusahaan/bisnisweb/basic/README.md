# Pradana Group — Website Profil Perusahaan (D037)

Paket website statis murni **HTML5, CSS3, dan JavaScript (Vanilla JS)** tanpa framework atau build tool.  
Total halaman HTML: **6 halaman terpisah** (`index.html` + 5 halaman di `pages/`).  
Total aset foto lokal: **8 foto** di `assets/images/` (mengikuti batas konservatif paket Business Web Basic).

## Pemetaan Menu & Halaman

| No | Label Menu (ID / EN) | File Aktual | Fungsi Utama |
|---|---|---|---|
| 01 | Beranda / Home | `index.html` | Hero topografi, metrik capaian (demo), posisi perusahaan, ringkasan layanan, keunggulan, proyek unggulan, testimoni (demo), galeri dasar 8 foto, Google Maps, CTA |
| 02 | Profil / Profile | `pages/profil-sejarah.html` | Identitas perusahaan, visi & misi, lini masa perjalanan 1998–2026 (demo), nilai kerja |
| 03 | Tim / Team | `pages/tim-manajemen.html` | Profil pimpinan utama (demo), jajaran direksi & kepala divisi (demo), budaya kerja |
| 04 | Layanan / Services | `pages/layanan-utama.html` | Tiga lini layanan terintegrasi beserta manfaat & segmen pelanggan |
| 05 | Detail / Details | `pages/detail-layanan.html` | Ruang lingkup & keluaran, alur kerja 4 tahap, persyaratan awal, accordion FAQ, formulir konsultasi demo, peta kantor |
| 06 | Industri / Industries | `pages/solusi-industri.html` | Tab interaktif 4 sektor industri & cakupan operasional beserta peta lokasi |

## Cara Menjalankan Secara Lokal

1. Ekstrak file ZIP sehingga terbentuk folder `PRADANA_GROUP_WEBSITE/`.
2. Buka `index.html` langsung di browser modern (Chrome, Firefox, Safari, Edge).
3. Untuk hasil paling konsisten (termasuk penyimpanan `localStorage` di beberapa browser ketat), jalankan server statis lokal sederhana dari dalam folder `PRADANA_GROUP_WEBSITE/`:
   - Menggunakan Python 3: `python3 -m http.server 8000` lalu buka `http://localhost:8000`
   - Atau menggunakan ekstensi **Live Server** di Visual Studio Code.

## Fitur yang Berfungsi (Frontend Statis)

- Navigasi multi-page 6 halaman dengan penanda halaman aktif (`aria-current="page"`).
- Menu mobile responsif (drawer) dengan tombol ESC untuk menutup.
- Pengalih bahasa **Indonesia (default) / English** tersimpan di `localStorage` (`pradana_lang`) dan otomatis sinkron di seluruh halaman.
- Tab interaktif 4 sektor industri (`pages/solusi-industri.html`).
- Accordion tanya jawab FAQ (`pages/detail-layanan.html`).
- Validasi sisi klien pada formulir konsultasi demo (`pages/detail-layanan.html`).
- Tombol **WhatsApp** dengan pesan awal otomatis sesuai bahasa aktif.
- Embed **Google Maps** & tautan langsung ke Google Maps.
- Galeri foto dasar 8 aset (tanpa Lightbox sesuai spesifikasi paket Basic).
- Tombol **Back to Top** saat halaman digulir.

## Fitur yang Memerlukan Layanan Eksternal

- **Formulir Konsultasi** saat ini bersifat demonstrasi frontend (belum mengirim email atau menyimpan ke database). Hubungkan ke Formspree, Netlify Forms, atau backend API bila dibutuhkan di produksi.
- **Domain, Hosting, dan SSL/HTTPS** perlu dikonfigurasi saat publikasi.

## Dokumentasi Lengkap

- `README_PANDUAN_PENGGANTIAN.md` — panduan penggantian data demo & potongan kode SEO aktual per halaman.
- `README_TEKNIS.md` — struktur folder teknis, dependensi, dan cara deployment.
- `KONFIGURASI_DAN_INTEGRASI.md` — status setiap fitur & layanan eksternal.
- `CHECKLIST_SEBELUM_PUBLIKASI.md` — daftar centang QA sebelum serah terima.
