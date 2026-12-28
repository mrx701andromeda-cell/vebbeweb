# Citra Karya — Website Profil Perusahaan (Business Web Professional)

Website demo profil perusahaan **murni statis (HTML5, CSS3, JavaScript)** untuk brand **Citra Karya**, dilengkapi dukungan dua bahasa (**Bahasa Indonesia** sebagai default & **English**) dengan penyimpanan pilihan di `localStorage`.

## 1. Struktur Folder Aktual

```text
Citra_Karya_WEBSITE/
├── index.html                        # 01. Beranda Perusahaan
├── pages/
│   ├── profil-sejarah.html           # 02. Profil & Sejarah
│   ├── tim-manajemen.html            # 03. Tim & Manajemen
│   ├── layanan-utama.html            # 04. Layanan Utama
│   ├── detail-layanan.html           # 05. Detail Layanan
│   ├── solusi-industri.html          # 06. Solusi Industri
│   ├── keunggulan-standar.html       # 07. Keunggulan & Standar
│   ├── portofolio-proyek.html        # 08. Portofolio & Proyek
│   ├── studi-kasus.html              # 09. Studi Kasus
│   └── klien-mitra.html              # 10. Klien & Mitra (+ Testimoni, FAQ, Kontak & Maps)
├── assets/
│   ├── css/
│   │   └── style.css                 # Sistem desain D061 v2 (Quiet Luxury: Aubergine Obsidian, Champagne Rose, Warm Silk Ivory)
│   ├── js/
│   │   ├── main.js                   # Interaksi UI, lightbox, slider, filter, tab, accordion, form
│   │   └── translations.js           # Kamus bilingual lengkap ID / EN
│   ├── images/                       # Total tepat 14 aset visual (6 foto JPG + 8 diagram SVG)
│   └── icons/                        # Cadangan ikon lokal
├── sitemap.xml                       # Peta situs 10 halaman (gunakan domain final)
├── robots.txt                        # Aturan crawling mesin pencari
├── favicon.svg                       # Monogram arsitektural CK (open-line frame)
├── README.md                         # Ringkasan proyek
├── README_PANDUAN_PENGGANTIAN.md     # Panduan lengkap penggantian demo + potongan kode SEO asli
├── README_TEKNIS.md                  # Dokumentasi teknis arsitektur
├── KONFIGURASI_DAN_INTEGRASI.md      # Status fitur & layanan pihak ketiga
└── CHECKLIST_SEBELUM_PUBLIKASI.md    # Daftar centang QA sebelum rilis
```

## 2. Daftar Halaman & Pemetaan Navigasi (Tepat 10 Halaman HTML)

| No | File HTML | Menu Desktop | Deskripsi Singkat |
|---|---|---|---|
| 01 | `index.html` | Beranda | Hero, metrik ilustrasi, positioning, 4 layanan, keunggulan, galeri unggulan (lightbox), slider testimoni, CTA |
| 02 | `pages/profil-sejarah.html` | Perusahaan | Latar belakang, visi, misi, timeline 2018–2026, nilai inti |
| 03 | `pages/tim-manajemen.html` | Perusahaan | Foto pimpinan inti, filter divisi (Strategi, Desain Ruang, Operasional), 6 profil contoh |
| 04 | `pages/layanan-utama.html` | Layanan | 4 pilar layanan lengkap dan tabel ringkasan segmen |
| 05 | `pages/detail-layanan.html` | Layanan | Tab interaktif (Ruang Lingkup, Proses, Keluaran, Persyaratan), FAQ konsultansi |
| 06 | `pages/solusi-industri.html` | Layanan | Filter sektor industri & 3 plate arsitektural zoning |
| 07 | `pages/keunggulan-standar.html` | Layanan | Diagram standar kenyamanan internal, alur 4 tahap, tabel komitmen |
| 08 | `pages/portofolio-proyek.html` | Karya | Filter kategori & galeri interaktif 8 item dengan Lightbox |
| 09 | `pages/studi-kasus.html` | Karya | Tab 3 studi kasus demo & 2 diagram visualisasi alokasi ruang |
| 10 | `pages/klien-mitra.html` | Perusahaan / CTA | Grid klien/mitra demo, peta ekosistem, slider testimoni, FAQ, formulir demo & Google Maps |

## 3. Catatan Penting Aset Visual (14 File)
Mengikuti catatan konsistensi spesifikasi paket (batas konservatif **14 aset**):
- **6 Foto Editorial (`.jpg`)** lokal di `assets/images/ck-01` s.d. `ck-06` (dibuat khusus untuk demo ini, bebas hotlink eksternal).
- **8 Plate Diagram Arsitektural (`.svg`)** lokal di `assets/images/ck-07` s.d. `ck-14` (visualisasi zoning, standar kenyamanan, alur kerja, studi kasus, dan ekosistem mitra).

## 4. Cara Menjalankan Demo secara Lokal
1. Ekstrak folder `Citra_Karya_WEBSITE/`.
2. **Cara paling mudah:** Klik dua kali `index.html` untuk membuka di browser modern (Chrome, Edge, Firefox, Safari).
3. **Disarankan (agar konsisten dengan hosting):** Jalankan server statis lokal dari dalam folder `Citra_Karya_WEBSITE/`, misalnya:
   ```bash
   python3 -m http.server 8000
   ```
   Lalu buka `http://localhost:8000/` di browser.

## 5. Status Fitur
- **Bekerja penuh di browser (frontend):** Navigasi 10 halaman, sticky header, active state, dropdown desktop, drawer mobile, bilingual ID/EN persisten (`localStorage`), lightbox keyboard & tombol, filter konten, tab interaktif, testimonial slider (klik & swipe), FAQ accordion, tombol WhatsApp, back-to-top, scroll-reveal, validasi formulir sisi klien.
- **Memerlukan konfigurasi/layanan eksternal:** Pengiriman pesan formulir kontak ke email/database (saat ini **frontend-only demo**), penggantian domain final pada `canonical`/`og:url`/`sitemap.xml`/`robots.txt`, nomor WhatsApp asli, alamat asli & embed Google Maps, serta analitik/Search Console bila diperlukan.

## 6. Pengemasan ZIP Lokal
Untuk mengemas ulang folder ini secara lokal:
- **macOS / Linux:**
  ```bash
  zip -r 061_Citra_Karya_WEBSITE_FINAL.zip Citra_Karya_WEBSITE -x "*.DS_Store" "*__MACOSX*"
  ```
- **Windows (PowerShell):**
  ```powershell
  Compress-Archive -Path Citra_Karya_WEBSITE -DestinationPath 061_Citra_Karya_WEBSITE_FINAL.zip
  ```
