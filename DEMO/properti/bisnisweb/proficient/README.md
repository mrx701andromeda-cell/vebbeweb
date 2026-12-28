# Loka Properti — Website Multipage (D055)

Website demo statis untuk **Loka Properti**, agen properti residensial dan komersial di Jakarta Selatan.
Dibangun dengan HTML5, CSS3, dan JavaScript murni. Tidak ada proses build, tidak ada dependensi Node.

- Jenis website: **Multipage**
- Jumlah halaman HTML: **8 halaman** (1 beranda + 7 halaman di `pages/`)
- Jumlah menu utama: **8 menu** (satu menu = satu halaman)
- Jumlah foto: **12 foto** (batas maksimal paket)
- Bahasa: **Indonesia (default) dan Inggris**, dapat diganti tanpa reload

---

## 1. Cara menjalankan

**Paling sederhana**

1. Ekstrak `D055_Loka_Properti_WEBSITE_FINAL.zip`.
2. Buka folder `Loka_Properti_WEBSITE`.
3. Klik dua kali `index.html`.

**Disarankan (agar peta dan font bekerja optimal)**

```bash
cd Loka_Properti_WEBSITE
python3 -m http.server 8000
```

Buka `http://localhost:8000/`. Tidak ada perintah `npm install` atau `npm run build`.

---

## 2. Daftar halaman dan pemetaan menu

| No | Menu (ID / EN) | File | Isi halaman |
| --- | --- | --- | --- |
| 01 | Beranda / Home | `index.html` | Hero proyek, jenis properti, keunggulan agen (bento), 3 listing unggulan, testimoni, CTA |
| 02 | Profil Agen / Agency Profile | `pages/profil-agen.html` | Latar belakang, visi & misi, dua aturan kerja, perjalanan 2013–2026, 6 layanan, tim, tabel kredensial |
| 03 | Katalog / Catalog | `pages/katalog.html` | 8 unit dengan filter jenis + filter lokasi, penghitung hasil, keadaan kosong |
| 04 | Detail Properti / Property Detail | `pages/detail-properti.html` | Foto utama + 3 thumbnail, harga, status, 4 poin penting, tabel 10 baris spesifikasi, unit lain |
| 05 | Proyek & Kawasan / Projects & Areas | `pages/proyek-kawasan.html` | 3 proyek, konsep kawasan, tabel progres 3 baris |
| 06 | Tipe & Denah / Types & Layouts | `pages/tipe-unit.html` | 3 tipe unit, tabel perbandingan, denah tipe 96 |
| 07 | Fasilitas / Facilities | `pages/fasilitas.html` | 6 fasilitas kawasan, tabel akses & jarak, galeri 9 foto dengan lightbox |
| 08 | Skema Pembelian / Purchase Scheme | `pages/skema-pembelian.html` | 3 skema bayar, tabel simulasi KPR 3 tenor, tabel biaya tambahan, FAQ 6 item, kontak + formulir + peta |

Kontak lengkap (alamat, telepon, WhatsApp, email, jam operasional, media sosial, peta) ada di halaman 08 bagian `#kontak`, dan ringkasannya di footer setiap halaman.

---

## 3. Struktur folder

```text
Loka_Properti_WEBSITE/
├── index.html                       # 01 Beranda
├── pages/
│   ├── profil-agen.html             # 02
│   ├── katalog.html                 # 03
│   ├── detail-properti.html         # 04
│   ├── proyek-kawasan.html          # 05
│   ├── tipe-unit.html               # 06
│   ├── fasilitas.html               # 07
│   └── skema-pembelian.html         # 08
├── assets/
│   ├── css/
│   │   ├── style.css                # token, komponen global, responsif
│   │   └── pages.css                # style khusus halaman
│   ├── js/
│   │   ├── translations.js          # kamus ID/EN + metadata per halaman
│   │   └── main.js                  # bahasa, WhatsApp, menu, FAQ, lightbox, filter, form
│   └── images/                      # 12 foto WebP (lokal)
├── sitemap.xml
├── robots.txt
├── favicon.svg
├── README.md
├── README_PANDUAN_PENGGANTIAN.md
├── README_TEKNIS.md
├── CHECKLIST_SEBELUM_PUBLIKASI.md
└── KONFIGURASI_DAN_INTEGRASI.md
```

Catatan: tidak ada folder `assets/icons/` atau `assets/fonts/` karena ikon dibuat sebagai SVG inline di dalam HTML dan font dimuat dari Google Fonts. Alasannya dijelaskan di `README_TEKNIS.md`.

---

## 4. Fitur yang benar-benar berfungsi

- **8 halaman multipage** dengan navigasi antarhalaman yang benar dan penanda halaman aktif (`aria-current`).
- **Sticky navigation** yang berubah saat digulir.
- **Menu seluler** layar penuh (buka, tutup, Escape, kunci scroll).
- **Pengalih bahasa ID/EN** untuk seluruh teks di 8 halaman, tersimpan di `localStorage` dan terbawa antarhalaman.
- **Tombol WhatsApp** dengan pesan awal berbeda per halaman, mengikuti bahasa aktif.
- **Filter katalog** dua dimensi (jenis properti + lokasi) dengan penghitung hasil dan keadaan kosong.
- **Galeri interaktif + lightbox** (klik, panah, tombol sebelumnya/berikutnya, Escape, penghitung foto).
- **FAQ accordion** (satu panel terbuka pada satu waktu).
- **Formulir kontak** dengan validasi per kolom dan ringkasan hasil di browser.
- **Google Maps** tertanam di halaman skema pembelian.
- **Tautan media sosial**, **tombol kembali ke atas**, **animasi muncul saat digulir**, dan **efek hover** pada tombol, kartu, serta galeri.
- **Responsif** untuk desktop, tablet, dan HP tanpa gulir horizontal.

## 5. Fitur yang belum aktif

| Fitur | Status | Keterangan |
| --- | --- | --- |
| Pengiriman formulir ke email/CRM | **Belum aktif** | Formulir hanya memvalidasi di browser dan menampilkan ringkasan. Tidak ada data yang dikirim atau disimpan. |
| Pencarian kata kunci | Tidak termasuk | Paket hanya menyediakan filter jenis dan lokasi. |
| CMS / dashboard admin / login | Tidak termasuk | Di luar paket Proficient. |
| Payment gateway / booking otomatis | Tidak termasuk | Di luar paket. |
| Google Analytics / Meta Pixel | Tidak dipasang | Belum ada ID pengukuran. |
| Search Console | Belum terhubung | Perlu akses akun pemilik domain. |

---

## 6. Teknologi

- **HTML5** semantik, 8 file terpisah.
- **CSS3** kustom (`assets/css/style.css` + `assets/css/pages.css`) memakai custom properties, Grid, dan `clamp()`.
- **JavaScript** vanilla (`assets/js/translations.js` + `assets/js/main.js`), tanpa library.
- **Google Fonts**: Archivo (display) dan Inter (teks).
- **Google Maps Embed** untuk peta lokasi.

Tidak ada Tailwind CDN, tidak ada framework, tidak ada proses build: website berjalan sepenuhnya dari hasil ekstraksi ZIP.

---

## 7. Sumber dan lisensi aset

- **12 foto** di `assets/images/` adalah ilustrasi hasil generasi AI untuk keperluan demo, sudah dikonversi ke WebP (lebar maksimal 1600 px, total ± 2 MB). Foto ini **bukan** foto proyek nyata dan wajib diganti sebelum dipublikasikan. Sumber: aset demo internal.
- **Ikon**: SVG inline buatan sendiri di dalam setiap file HTML, tanpa lisensi pihak ketiga.
- **Font**: Google Fonts, lisensi SIL Open Font License, dimuat lewat `<link>` (bukan file lokal).
- **Peta**: Google Maps Embed, tanpa kunci API.

---

## 8. Batasan yang diketahui

- Website statis: tidak ada backend, basis data, atau pengiriman email otomatis.
- Seluruh harga, alamat, nomor telepon, testimoni, nama tim, dan persentase progres adalah **data demo** dan sudah ditandai demikian di halaman.
- Metadata bahasa Inggris diubah lewat JavaScript pada URL yang sama, sehingga **tidak** dapat diindeks sebagai versi terpisah. Karena itu `hreflang` tidak dipasang.
- Lightbox hanya dimuat di `pages/fasilitas.html` (satu-satunya halaman bergaleri).
- Peta memakai alamat contoh; ganti sebelum publikasi.
