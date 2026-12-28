# Checklist Sebelum Publikasi — Kolektif Rupa (D045)

Centang seluruh item berikut sebelum website Kolektif Rupa diluncurkan ke domain resmi.

## 1. Branding & Identitas
- [ ] Nama brand `Kolektif Rupa` dan monogram `KR` sudah sesuai atau diganti dengan identitas resmi klien.
- [ ] Palet warna (`plum`, `soft rose`, `warm charcoal`) di `assets/css/style.css` dan `favicon.svg` telah disetujui klien.
- [ ] Tahun berdiri demo `2021` dan catatan `(Demo)` / `(Contoh)` / `demoNotice` sudah diperbarui atau dihapus setelah data asli masuk.

## 2. Data Katalog Produk
- [ ] Seluruh kode SKU (`KR-KM-01` s.d. `KR-KY-01`), harga indikatif, status stok (`Edisi Terbatas`, `Tersedia`, `Pre-Order`), dan promo musiman di banner atas telah diperbarui.
- [ ] Peta harga, dimensi, kode SKU dinamis, dan gambar pada `initDetailVariants()` di `assets/js/main.js` cocok dengan produk utama yang dijual.
- [ ] Isi tabel perbandingan ukuran & paket bundel di `pages/koleksi-varian.html` telah sinkron dengan harga pada halaman katalog.
- [ ] Panduan perawatan material dan garansi pengiriman di accordion `pages/detail-produk.html` sesuai kebijakan asli brand.

## 3. Aset Foto (Batas Tepat 8 File)
- [ ] Kedelapan file di `assets/images/` sudah menggunakan foto asli produk klien atau aset berlisensi sah tanpa watermark.
- [ ] Rasio aspek dan fokus subjek rapi di seluruh kartu 4:3, hero 16:9, dan panel 3:4.
- [ ] Atribut `alt` pada HTML dan `translations.js` (ID/EN) menggambarkan foto final secara akurat.

## 4. Kontak, WhatsApp, Maps & Media Sosial
- [ ] Nomor WhatsApp demo `6281200004500` sudah diganti di **6 file HTML**, `assets/js/translations.js` (`common.waHref`), dan `assets/js/main.js` (`initDetailVariants()`).
- [ ] Alamat showroom (`Jl. Ciumbuleuit No. 48`), jam operasional, telepon `(022) 555-0145`, dan email (`halo@kolektifrupa-demo.id` / `hello@kolektifrupa-demo.id`) sudah diganti.
- [ ] Embed Google Maps dan tombol `Buka di Google Maps` pada `index.html` dan `pages/koleksi-varian.html` mengarah ke lokasi benar.
- [ ] Tautan Instagram, Pinterest, dan TikTok di footer semua halaman sudah aktif.

## 5. Interaksi & Bilingual
- [ ] Pergantian bahasa **ID ↔ EN** diuji pada seluruh 6 halaman dan tersimpan saat berpindah halaman.
- [ ] Filter kategori katalog di `pages/katalog-produk.html` dan tautan `?kat=keramik`, `?kat=tekstil`, `?kat=kayu` bekerja mulus.
- [ ] Pemilih warna/ukuran di `pages/detail-produk.html` dan pratinjau palet di `pages/koleksi-varian.html` memperbarui teks dalam kedua bahasa.
- [ ] Status integrasi formulir `#catalog-form` sudah disepakati (dihubungkan ke backend/layanan form atau tetap dialihkan ke WhatsApp).

## 6. SEO, Domain & Teknis
- [ ] Seluruh URL `https://kolektifrupa-demo.id/` diganti domain HTTPS resmi di **6 file HTML**, **`sitemap.xml`**, dan **`robots.txt`** (lihat `README_PANDUAN_PENGGANTIAN.md`).
- [ ] JSON-LD `Store` pada `index.html` sudah diisi data resmi dan lulus uji validator schema.
- [ ] Tidak ada error di Console browser, tidak ada file 404, dan layout rapi tanpa overflow horizontal pada desktop, tablet, serta ponsel.
