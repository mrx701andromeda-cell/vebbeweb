=================================================================
PANDUAN PENGGANTIAN KONTEN — KARSA ATELIER
=================================================================

1. MENGGANTI NAMA BRAND, LOGO & META SEO
   Buka index.html:
   - Ganti <title>, <meta name="description">, og:title, dan og:description.
   - Ganti URL https://domain-anda.com/ pada canonical dan og:url.
   - Ganti teks "Karsa Atelier" di header, footer, dan bagian tentang.
   - Untuk mengganti logo ikon: edit favicon.svg dan elemen <svg class="brand-mark">
     di dalam <header> pada index.html.

2. MENGGANTI FOTO (BATAS MAKSIMAL 6 FILE UNIK)
   Ganti file di folder assets/images/ menggunakan nama file yang sama
   agar semua tautan otomatis terbarui:
   - 01-hero-atelier.webp     (rasio disarankan 3:4 portrait, lebar ~900px)
   - 02-keramik-set.webp      (rasio 4:3 landscape, lebar ~960px)
   - 03-lampu-meja.webp       (rasio 3:4 portrait, lebar ~840px)
   - 04-tekstil-tenun.webp    (rasio 4:3 landscape, lebar ~960px)
   - 05-nampan-dekorasi.webp  (rasio 4:3 landscape, lebar ~960px)
   - 06-ruang-kurasi.webp     (rasio 16:10 landscape, lebar ~1200px)

   Tips ringan hosting: simpan dalam format WebP kualitas 72–80 dengan ukuran
   di bawah 120 KB per foto. Perbarui juga atribut alt="..." pada index.html
   dan properti "alt" di assets/js/script.js agar SEO gambar tetap akurat.

3. MENGGANTI PRODUK, HARGA, SPESIFIKASI & VARIAN
   Buka assets/js/script.js, cari array `var PRODUCTS = [...]`.
   Untuk setiap item, sesuaikan:
   - code, name, category, categorySlug (keramik/pencahayaan/tekstil/dekorasi)
   - price (angka tanpa titik, contoh: 285000 -> otomatis menjadi Rp285.000)
   - shortDesc, fullDesc, dimensions, material, finish, weight, care, stockNote
   - variants: array objek { name: "Nama Varian", hex: "#KodeWarna" }
   - frameClass: pilih salah satu bingkai modular:
     frame-arch | frame-leaf | frame-pill-v | frame-dome-side | frame-cut | frame-clover

4. MENGGANTI TEKS PROMO, TENTANG & KEUNGGULAN
   Seluruh teks statis berada langsung di dalam index.html pada section:
   - #beranda-brand   : Headline, deskripsi singkat & angka ringkas
   - #tentang-brand   : Cerita brand, 3 langkah proses, 4 keunggulan bisnis
   - #koleksi-varian  : 3 palet warna/koleksi utama
   - #produk-unggulan : Sorotan produk prioritas
   - #promo-penawaran : Penawaran bundling, syarat & periode
   - #galeri          : Keterangan foto galeri dasar
   - #kontak          : Alamat, jam layanan, Instagram, Google Maps

5. MENGGANTI WARNA AKSEN (DALAM BATAS TEMA)
   Buka assets/css/style.css, ubah variabel di blok `:root`:
   --oat, --oat-paper, --moss, --moss-deep, --espresso, --ochre.
   Pastikan kontras teks terhadap latar tetap nyaman dibaca.
