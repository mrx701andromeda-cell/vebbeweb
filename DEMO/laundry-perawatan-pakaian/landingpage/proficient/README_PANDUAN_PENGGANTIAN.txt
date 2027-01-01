PANDUAN PENGGANTIAN IDENTITAS & KONTEN
Linenova (Demo) — Landing Page Proficient
=====================================================

Bagian ini menjelaskan cara mengganti semua konten demo dengan identitas
bisnis Anda. Semua perubahan dilakukan dengan membuka file di aplikasi
pengolah teks (Notepad cukup).

1. GANTI NOMOR WHATSAPP
   Buka index.html dan assets/js/script.js.
   Cari angka 6281234567890 dan ganti semua kemunculannya dengan nomor
   Anda (format internasional tanpa tanda +, contoh 6281234567890).

2. GANTI NAMA BRAND
   - index.html: cari "Linenova" dan "LN" (logo monogram), ganti sesuai
     nama brand Anda. Jangan lupa tag <title>, meta description, dan
     blok schema.org ("name").
   - assets/css/style.css: logo terlihat di bagian ".brand-mark".
   - favicon.svg: ubah teks "LN" menjadi inisial brand Anda.

3. GANTI TEKS DALAM DUA BAHASA
   Teks tampilan terdapat di dua tempat:
   - Teks Indonesia langsung di index.html (atribut data-i18n menandai
     pasangan Inggrisnya).
   - Teks bahasa Inggris ada di assets/js/script.js pada objek I18N,
     bagian "en". Ubah paralel dengan versi Indonesia di HTML.

4. GANTI ALAMAT & PETA
   - Alamat teks: cari "Jl. Melati No. 12" di index.html.
   - Google Maps: ganti nilai q= pada iframe #pickup-delivery dengan
     koordinat atau nama tempat bisnis Anda.
     Contoh: <iframe src="https://www.google.com/maps?q=-6.2000,106.8160&z=14&output=embed">

5. GANTI FOTO
   Kode foto ada di index.html (cari "images.pexels.com"). Demo memakai 8 foto
   stok unik dari Pexels CDN dengan auto-compress, ukuran responsif, dan
   lazy loading untuk menjaga beban hosting tetap ringan.
   Bila ingin menyimpan foto sendiri, ekspor ke WebP (lebar 1200–1600 px,
   target maksimal 300 KB per file), simpan di assets/images/, lalu ubah
   src, srcset, dan data-full ke file lokal. Batas paket: maksimal 8 foto unik.
   Perbarui juga alt-id dan alt-en untuk aksesibilitas dua bahasa.

6. GANTI HARGA & PAKET
   Cari bagian "Layanan yang bisa Anda pesan hari ini" (kartu layanan),
   tabel #daftar-harga, dan #paket-langganan di index.html. Harga
   berulang juga ada di objek I18N (script.js) agar versi Inggris ikut
   berubah.

7. GANTI MEDIA SOSIAL
   Cari "linenova.demo" di index.html dan ganti tautan Instagram/Facebook.

8. GANTI DOMAIN (SETIAP DOMAIN ANDA AKTIF)
   - index.html: ganti semua "https://www.linenoventoh.demo/" (canonical,
     Open Graph, schema.org).
   - sitemap.xml dan robots.txt: ganti domain pada baris <loc> dan Sitemap.

9. GANTI AREA LAYANAN
   Teks "#AREA#" di hero dan pickup-delivery diganti dengan nama daerah
   Anda (juga di objek I18N script.js, key hero.p1 / pickup.p1).

Setelah selesai, jalankan checklist di file
CHECKLIST_SEBELUM_PUBLIKASI.txt.
