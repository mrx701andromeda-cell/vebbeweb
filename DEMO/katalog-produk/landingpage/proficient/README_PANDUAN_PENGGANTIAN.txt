=====================================================================
PANDUAN PENGGANTIAN KONTEN — FORMA GOODS
=====================================================================

1. WHATSAPP, EMAIL & VIDEO YOUTUBE
   Buka: assets/js/script.js -> objek CONFIG
     whatsappNumber: "6281234567890" (tanpa tanda + atau spasi)
     email: "halo@domainanda.com"
     youtubeVideoId: "ID_VIDEO_YOUTUBE"
   Perbarui juga tautan statis wa.me/6281234567890 di index.html.

2. DAFTAR PRODUK, HARGA & VARIAN WARNA
   Buka: assets/js/script.js -> array PRODUCTS
   Ubah name, price, category, material, size, care, badge, desc,
   serta array variants (id, label, hex warna swatch).

3. FOTO PRODUK (MAKS. 8 FILE, DISARANKAN WEBP)
   Folder: assets/images/ (total saat ini 6 foto, ~179 KB):
     - 01_hero_atelier.webp    (Hero, Produk Atelier, Galeri, OG Image)
     - 02_ceramic_mug.webp     (Kategori Keramik, Katalog, Galeri)
     - 03_linen_throw.webp     (Kategori Tekstil, Katalog, Galeri)
     - 04_aroma_diffuser.webp  (Produk Unggulan, Katalog, Galeri)
     - 05_wood_tray.webp       (Kategori Meja & Dekor, Katalog, Galeri)
     - 06_gift_bundle.webp     (Tentang, Katalog Kado, Galeri)

4. TEKS INDONESIA & INGGRIS
   Perbarui teks utama di index.html dan kamus I18N (id & en) di
   assets/js/script.js agar pergantian bahasa tetap lengkap.

5. GOOGLE MAPS & MEDIA SOSIAL
   Ubah src iframe Google Maps dan tautan sosial di section #kontak
   pada index.html sesuai alamat bisnis asli.
