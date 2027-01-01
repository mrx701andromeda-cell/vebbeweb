PANDUAN PENGGANTIAN KONTEN & IDENTITAS
======================================

1. NAMA BRAND, LOGO, DAN WARNA
   - Ganti monogram di assets/icons/nawasena-mark.svg dan favicon.svg.
   - Ganti nama "Nawasena Realty" di index.html dan assets/js/script.js.
   - Warna utama berada di bagian :root pada assets/css/style.css:
     --slate-ink, --slate-core, --glacier, --lime.

2. FOTO PROPERTI (MAKSIMAL 10 FOTO UNIK)
   Ganti file di assets/images/ dengan ukuran & rasio serupa agar tetap ringan:
   - hero-residence.webp       (16:9, disarankan <= 90 KB)
   - living-gallery.webp       (4:3,  disarankan <= 60 KB)
   - courtyard-townhouse.webp  (4:3,  disarankan <= 65 KB)
   - apartment-loft.webp       (4:3,  disarankan <= 50 KB)
   - commercial-atelier.webp   (4:3,  disarankan <= 60 KB)
   - hillside-land.webp        (16:9, disarankan <= 75 KB)

3. DAFTAR PROPERTI, DENAH, ARTIKEL, DAN FAQ
   - Ubah data array PROPERTIES, PROJECTS, ZONES, FLOORS, GALLERY, REVIEWS,
     ARTICLES, dan FAQS di dalam file assets/js/script.js.
   - Pastikan kedua bahasa (id dan en) ikut diperbarui agar switch bahasa
     tetap konsisten.

4. HARGA, TESTIMONI, DAN LEGALITAS
   - Semua angka, harga, status sertifikat (SHM/HGB/Strata), alamat, dan
     ulasan pada paket demo adalah contoh dan wajib diganti data aktual klien.
