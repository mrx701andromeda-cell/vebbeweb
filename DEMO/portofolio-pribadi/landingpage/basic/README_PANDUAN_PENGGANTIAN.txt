PANDUAN PENGGANTIAN KONTEN & FOTO
=================================

1. MENGGANTI NAMA, BIO, DAN TEKS:
   Buka index.html. Setiap teks dwibahasa memiliki atribut:
   - data-id="..."  (teks bahasa Indonesia)
   - data-en="..."  (teks bahasa Inggris)
   Perbarui teks di dalam atribut tersebut sekaligus teks utama di antara tag.

2. MENGGANTI NOMOR WHATSAPP:
   - Di index.html, ganti seluruh kemunculan 6281234567890 (dan tampilan +62 812-3456-7890).
   - Di assets/js/script.js, perbarui variabel WA_NUMBER = "6281234567890".

3. MENGGANTI FOTO (MAKSIMAL 6 FILE UNIK):
   Simpan foto baru dalam format .webp (disarankan lebar 960–1200 px, ukuran <120 KB):
   - 01-hero-raka-portrait.webp      (Hero & Galeri 01)
   - 02-studio-workspace.webp        (Tentang Saya & Galeri 02)
   - 03-case-wayfinding.webp         (Proyek 01, Studi Kasus & Galeri 03)
   - 04-case-digital-product.webp    (Proyek 02 & Galeri 04)
   - 05-case-packaging-identity.webp (Proyek 03 & Galeri 05)
   - 06-field-survey-bandung.webp    (Pengalaman Kerja & Galeri 06)
   Ganti file dengan nama yang sama agar tidak perlu mengubah kode.

4. MENGGANTI ALAMAT, EMAIL, DAN PETA:
   Perbarui alamat, mailto:, tautan media sosial, serta URL iframe peta di bagian #kontak.
   Untuk Google Maps, buka Google Maps -> Bagikan -> Sematkan peta -> salin atribut src iframe.
