PANDUAN PENGGANTIAN KONTEN & IDENTITAS
======================================

1. Ganti Nomor WhatsApp:
   - Di `assets/js/script.js`: ubah variabel `var WA = '6281234567890';`
   - Di `index.html`: ganti semua kemunculan `6281234567890` dengan nomor format internasional tanpa tanda `+`.

2. Ganti Produk, Harga, Dimensi, dan Varian:
   - Buka `assets/js/script.js` bagian array `PRODUCTS`.
   - Sesuaikan `sku`, `name`, `price`, `dim`, `wt`, `mat`, `lead`, dan daftar `vars`.

3. Ganti Foto Produk (maks. 10 foto unik):
   - Timpa file di folder `assets/images/` dengan nama yang sama dalam format `.webp` (disarankan lebar 900–1100 px agar tetap ringan & tajam).

4. Ganti Alamat, Email, dan Peta:
   - Edit bagian `#kontak` dan `<script type="application/ld+json">` pada `index.html`.
   - Ganti `src` iframe OpenStreetMap dengan koordinat lokasi usaha Anda.

5. Ganti Domain Canonical & Sitemap:
   - Ganti `https://contoh-domain-klien.com/` pada `index.html`, `robots.txt`, dan `sitemap.xml`.
