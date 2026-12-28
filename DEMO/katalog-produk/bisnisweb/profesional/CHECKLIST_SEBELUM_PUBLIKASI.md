# Checklist Sebelum Publikasi — Pola & Bahan (D069)

Gunakan daftar periksa ini sebelum mengarahkan domain utama ke website **Pola & Bahan**.

---

## A. Identitas Brand & Kontak
- [ ] Nama brand, deskripsi singkat, dan jam operasional atelier sudah sesuai bisnis asli.
- [ ] Nomor WhatsApp `6281311223344` sudah diganti di semua file HTML dan `assets/js/main.js`.
- [ ] Telepon tampil `+62 813-1122-3344` dan email `halo@poladanbahan.example` sudah diganti di semua halaman, `translations.js`, dan JSON-LD.
- [ ] Alamat `Jl. Progo No. 14, Bandung Wetan, Bandung 40115` sudah diganti sesuai lokasi sebenarnya.
- [ ] Link akun sosial media di footer (jika ditambahkan) sudah menuju profil resmi.

## B. Katalog, Harga & Aset Visual
- [ ] Seluruh nama produk, SKU, varian, dimensi, bahan, harga, dan stok demo sudah diganti dengan data aktual.
- [ ] Seluruh testimoni demo di `pages/produk-unggulan.html` sudah diganti dengan ulasan nyata (atau dihapus jika belum ada).
- [ ] Ketentuan promo, potongan paket bundle, ongkos kirim, dan kebijakan retur sudah disetujui tim operasional.
- [ ] 6 foto JPG (`pb-01` s.d. `pb-06`) sudah diganti dengan foto produk asli beresolusi baik (rasio disarankan 4:3 atau 16:9 sesuai bingkai).
- [ ] 8 diagram teknis SVG (`pb-07` s.d. `pb-14`) sudah diperiksa atau diperbarui agar sesuai spesifikasi, palet warna, ukuran, zona kirim, dan denah akses sebenarnya.
- [ ] Pastikan `assets/images/pb-01-hero-atelier.jpg` (atau gambar OG pengganti) bisa diakses publik di HTTPS untuk preview WhatsApp/media sosial.

## C. Dwibahasa (Indonesia / English)
- [ ] Setiap teks baru yang diubah di HTML juga diperbarui padanan `id` dan `en`-nya di `assets/js/translations.js`.
- [ ] Tidak ada istilah Indonesia tersisa pada mode `EN` (dan sebaliknya).
- [ ] Tombol switch `ID / EN` berfungsi dan menyimpan pilihan di `localStorage` (`pola_bahan_lang`) saat pindah halaman.

## D. SEO & Indexing
- [ ] Seluruh `https://GANTI_DENGAN_DOMAIN_FINAL` sudah diganti pada **ke-10 file HTML** (lihat **Section 7A** di `README_PANDUAN_PENGGANTIAN.md`).
- [ ] `canonical`, `og:url`, `og:image`, `twitter:image`, dan JSON-LD `@type: "Store"` sudah mengarah ke domain produksi HTTPS.
- [ ] `sitemap.xml` dan `robots.txt` sudah menggunakan domain produksi yang sama.
- [ ] Tiap halaman memiliki tepat satu `<h1>` dan tidak ada duplikasi `<title>` maupun `<meta name="description">`.
- [ ] `favicon.svg` tampil benar di tab browser.

## E. Pengujian Fungsional & Tampilan
- [ ] Uji navigasi seluruh 10 halaman dari desktop dan menu mobile drawer (tidak ada tautan 404).
- [ ] Uji filter kategori dan pencarian SKU/nama di `pages/katalog-produk.html`, termasuk saat hasil pencarian kosong.
- [ ] Uji lightbox pratinjau gambar (klik buka, panah kiri/kanan, tombol tutup, `Escape`).
- [ ] Uji tab spesifikasi di `pages/detail-produk.html`, slider testimoni di `pages/produk-unggulan.html`, dan accordion FAQ di `pages/panduan-pemesanan.html`.
- [ ] Uji submit form `#pb-order-form` di `pages/panduan-pemesanan.html` — pastikan membuka draf WhatsApp ke nomor tujuan yang benar.
- [ ] Uji tampilan di desktop, tablet, dan ponsel nyata serta periksa tidak ada gambar pecah atau teks terpotong.
- [ ] Uji preview share tautan di WhatsApp / Facebook Sharing Debugger / Twitter Card Validator setelah live.
