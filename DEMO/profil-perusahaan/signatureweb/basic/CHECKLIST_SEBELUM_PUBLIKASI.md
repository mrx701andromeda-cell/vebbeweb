# Checklist Sebelum Publikasi — Ruang Utama (D073)

Gunakan daftar pemeriksaan berikut sebelum menayangkan situs web ke domain publik.

## 1. Identitas & Konten Bisnis
- [ ] Ganti seluruh teks placeholder bertanda `(Contoh)` / `(Sample)` / `(Demo)` di `assets/js/translations.js` dan HTML.
- [ ] Ganti nama perusahaan **Ruang Utama**, alamat, jam operasional, dan deskripsi singkat jika digunakan untuk merek lain.
- [ ] Ganti seluruh profil fiktif di `pages/tim-manajemen.html` dengan tim asli.
- [ ] Ganti angka metrik beranda (`10+`, `48`, `94%`) dengan angka terverifikasi atau hapus bila belum tersedia.
- [ ] Ganti catatan klien contoh dengan testimoni nyata yang telah disetujui klien terkait.

## 2. Kontak & Integrasi
- [ ] Ubah `whatsappNumber` di `assets/js/translations.js` ke nomor WhatsApp resmi (format `628...` tanpa `+` atau spasi).
- [ ] Perbarui alamat email `halo@ruangutama.example` dan tautan `mailto:` di `index.html`, `pages/keunggulan-standar.html`, dan `translations.js`.
- [ ] Perbarui tautan Instagram dan LinkedIn di `window.RUANG_CONFIG` serta seluruh footer 8 halaman HTML.
- [ ] Ganti URL Google Maps `<iframe>` dan tautan `Buka di Google Maps` ke lokasi resmi.
- [ ] Pastikan keputusan alur formulir konsultasi: tetap handoff WhatsApp atau dihubungkan ke backend/Formspree.

## 3. Aset Foto & Desain
- [ ] Ganti 10 file foto di `assets/images/` dengan foto resolusi baik dan ukuran file optimal (< 250 KB/foto disarankan), **mempertahankan nama file** agar semua tautan tetap utuh.
- [ ] Pastikan setiap gambar memiliki atribut `alt` deskriptif di HTML dan `translations.js`.
- [ ] Uji pergantian bahasa **ID / EN** di seluruh 8 halaman untuk memastikan tidak ada teks terlewat.

## 4. SEO & Teknis
- [ ] Ganti seluruh domain `https://ruangutama.example/` di **8 file HTML**, `sitemap.xml`, dan `robots.txt` dengan domain HTTPS produksi (ikuti `README_PANDUAN_PENGGANTIAN.md`).
- [ ] Pastikan setiap halaman memiliki `<title>` dan `<meta name="description">` unik.
- [ ] Uji tampilan di desktop (1440px), tablet (768px), dan ponsel (390px) tanpa overflow horizontal.
- [ ] Uji Lightbox di `pages/portofolio-proyek.html`, filter rail di 3 halaman katalog, serta tab simulator di `pages/detail-layanan.html`.
- [ ] Validasi JSON-LD di `index.html` melalui Rich Results Test setelah domain aktif.
