# Checklist Sebelum Publikasi — Putih Pualam (D047)

Gunakan daftar periksa ini sebelum mengunggah situs ke domain resmi dan mempromosikannya kepada pelanggan.

---

## 1. Identitas & Data Demo

- [ ] Nama merek `Putih Pualam` sudah diganti dengan nama usaha asli (bila digunakan untuk klien lain).
- [ ] Seluruh label **`(Demo)`** dan **`demo`** sudah dihapus dari 6 file HTML dan `assets/js/translations.js`.
- [ ] Nomor WhatsApp `6281288004747` sudah diganti di `translations.js`, link `wa.me`, `tel:`, drawer, footer, dan JSON-LD `index.html`.
- [ ] Alamat `Jl. Senopati No. 54`, email `halo@putihpualam.example`, dan jam operasional sudah diperbarui.
- [ ] Seluruh tarif layanan (`PUALAM_PRICES` & `PUALAM_SERVICES`), minimum order `3 kg`, promo `20%`, serta radius antar-jemput `6 km` sudah sesuai kebijakan bisnis asli.

## 2. Foto & Media

- [ ] Seluruh 8 file di `assets/images/` (`01-atelier-hero.jpg` s.d. `08-brush-ceramic-detail.jpg`) sudah diganti foto asli atau disetujui untuk dipakai.
- [ ] Foto `07-linen-arch-detail.jpg` dan `08-brush-ceramic-detail.jpg` (yang saat ini merupakan *crop* editorial dari `01` dan `02`) sudah ditinjau atau diganti foto close-up asli.
- [ ] Setiap gambar terkompresi ringan (disarankan `< 250 KB` per file) agar situs cepat dimuat di jaringan seluler.
- [ ] Atribut `alt` pada gambar sudah mendeskripsikan isi foto sebenarnya.

## 3. SEO & Domain

- [ ] Placeholder `https://www.putihpualam.example` sudah diganti domain final `https://...` di **6 file HTML**, `robots.txt`, `sitemap.xml`, dan `assets/js/translations.js`.
- [ ] Blok `<script type="application/ld+json">` (`DryCleaningOrLaundry`) di `index.html` lolos uji *Google Rich Results Test*.
- [ ] `og:image` dan `twitter:image` dapat diakses publik (HTTP 200) saat tautan dibagikan ke WhatsApp atau media sosial.
- [ ] `favicon.svg` sudah mewakili logo usaha asli.
- [ ] Peta embed pada `pages/pemesanan.html` sudah menunjuk titik lokasi outlet yang tepat.

## 4. Uji Fungsi & Responsif

- [ ] Keenam halaman (`index.html`, `pages/tentang.html`, `pages/layanan.html`, `pages/detail-perawatan.html`, `pages/harga.html`, `pages/pemesanan.html`) terbuka tanpa error konsol browser.
- [ ] Pergantian bahasa `ID | EN` bekerja di seluruh halaman dan tetap tersimpan saat berpindah halaman.
- [ ] Filter kategori layanan (`Semua`, `Harian & Linen`, `Satuan & Dry Clean`, `Sepatu`) di `pages/layanan.html` menampilkan kartu yang sesuai.
- [ ] Tab detail perawatan bahan di `pages/detail-perawatan.html` (termasuk `?fabric=jas-wol`) berfungsi.
- [ ] Tab tabel daftar harga (`Cuci Kiloan`, `Satuan & Dry Clean`, `Sepatu & Linen`) di `pages/harga.html` berganti dengan benar.
- [ ] Formulir simulasi jemput di `pages/pemesanan.html` menampilkan pesan error bila kolom wajib kosong dan menghasilkan link WhatsApp yang valid bila diisi lengkap.
- [ ] Akordeon FAQ, menu drawer seluler, dan tombol kembali ke atas berfungsi normal di layar ponsel (`390px`), tablet, dan desktop (`1440px`) tanpa *overflow* horizontal.
