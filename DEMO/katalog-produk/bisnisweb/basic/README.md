# Kolektif Rupa — Website Statis Katalog Produk (D045)

Paket website statis murni (**HTML, CSS, JavaScript**) untuk **Kolektif Rupa**, katalog objek kerajinan kontemporer (keramik *stoneware*, tekstil tenun tangan, dan objek kayu rumah). Dirancang dengan estetika *warm contemporary craft*—palet **plum**, **soft rose**, dan **warm charcoal** di atas tekstur kertas taktil, tipografi `Barlow Condensed` untuk judul display dan `DM Sans` untuk isi serta tabel angka, dilengkapi motif stempel bundar (*craft seal*) dan *paper-slip detail chips*.

> **Catatan Data Demo:** Seluruh harga indikatif, kode SKU, promo musiman, status ketersediaan, alamat showroom (`Jl. Ciumbuleuit No. 48, Bandung`), nomor telepon, email, nomor WhatsApp (`6281200004500`), tautan media sosial, dan domain (`https://kolektifrupa-demo.id/`) merupakan data demonstrasi yang wajib diganti sebelum publikasi nyata.

## Pemetaan Halaman (Tepat 6 File HTML)

| No | File HTML | Peran Halaman | Nilai `data-page` |
|---|---|---|---|
| 1 | `index.html` | Beranda Brand — hero tipografi besar, stempel grafis, 3 produk unggulan, 3 kategori material, keunggulan studio, galeri kontak 8 foto, peta showroom Bandung | `home` |
| 2 | `pages/tentang-brand.html` | Tentang Brand — cerita berdirinya Kolektif Rupa, proses produksi 4 tahap, dan komitmen kualitas | `tentang` |
| 3 | `pages/kategori-produk.html` | Kategori Produk — ulasan visual 3 kategori material dengan tautan langsung ke filter katalog (`?kat=...`) | `kategori` |
| 4 | `pages/katalog-produk.html` | Katalog Produk — grid 6 objek kurasi lengkap dengan SKU, harga indikatif, status, dan filter kategori interaktif | `katalog` |
| 5 | `pages/detail-produk.html` | Detail Produk — galeri produk, pemilih varian warna glasir & ukuran (SKU/harga/dimensi/link WA berubah dinamis), dan accordion perawatan | `detail` |
| 6 | `pages/koleksi-varian.html` | Koleksi & Varian — eksplorasi palet warna studio interaktif, tabel perbandingan bundel, formulir permintaan katalog demo, dan peta showroom | `koleksi` |

## Batas Aset Foto

Seluruh situs menggunakan **tepat 8 file gambar lokal** di `assets/images/` (total ~1,07 MB, tidak kurang dan tidak lebih):
`photo-01-hero-vessels.jpg` hingga `photo-08-textile-detail.jpg`.

## Cara Menjalankan di Lokal

1. Ekstrak folder `KOLEKTIF_RUPA_WEBSITE/` dari file ZIP.
2. Klik ganda `index.html` untuk pengujian cepat di browser modern.
3. **Disarankan** menjalankan melalui server lokal agar `localStorage` dan parameter `?kat=` berjalan konsisten:
   - **VS Code Live Server:** Buka folder `KOLEKTIF_RUPA_WEBSITE/`, klik kanan `index.html` → *Open with Live Server*.
   - **Python 3:** Jalankan `python3 -m http.server 8080` di dalam folder `KOLEKTIF_RUPA_WEBSITE/`, lalu akses `http://localhost:8080/`.

## Fitur Frontend yang Sudah Berfungsi

- Navigasi responsif 6 halaman dengan penanda halaman aktif dan drawer seluler (mendukung tombol `Escape`).
- Pengalih bahasa **ID (default) / EN** tanpa widget pihak ketiga, tersimpan di `localStorage` (`rupa_lang`), menyinkronkan teks, `placeholder`, `alt`, `aria-label`, `<title>`, dan meta deskripsi.
- Filter kategori produk interaktif pada `pages/katalog-produk.html` (termasuk pembacaan otomatis parameter URL `?kat=keramik`, `?kat=tekstil`, `?kat=kayu`).
- Pemilih varian warna glasir dan ukuran pada `pages/detail-produk.html` yang memperbarui kode SKU, harga indikatif, dimensi, foto utama, serta pesan WhatsApp secara dinamis.
- Pratinjau palet warna studio interaktif pada `pages/koleksi-varian.html` dan accordion perawatan pada `pages/detail-produk.html`.
- Formulir permintaan katalog (`#catalog-form`) dengan validasi sisi klien dan pratinjau konfirmasi (simulasi frontend, tanpa backend).
- Tombol WhatsApp mengambang, embed Google Maps Bandung, serta tombol *kembali ke atas*.

## Kebutuhan Eksternal Sebelum Go-Live

- Domain resmi dan hosting statis HTTPS.
- Layanan/backend formulir (misalnya Formspree, Web3Forms, atau endpoint server klien) bila permintaan katalog harus terkirim otomatis ke email/CRM.
- Akun WhatsApp Business, titik Google Maps showroom asli, profil media sosial asli, serta verifikasi Google Search Console (opsional).
- Koneksi internet untuk memuat Google Fonts (`Barlow Condensed` & `DM Sans`) dan embed Google Maps.

## Daftar File Dokumentasi

1. `README.md` — Ringkasan paket, pemetaan halaman, dan panduan menjalankan lokal.
2. `README_PANDUAN_PENGGANTIAN.md` — Panduan penggantian konten, produk, foto, kontak, serta kode SEO verbatim per halaman.
3. `README_TEKNIS.md` — Struktur folder aktual, teknologi, mekanisme bilingual, dan panduan deployment.
4. `KONFIGURASI_DAN_INTEGRASI.md` — Status integrasi tiap fitur (aktif frontend vs demo vs belum terhubung).
5. `CHECKLIST_SEBELUM_PUBLIKASI.md` — Daftar periksa QA sebelum publikasi ke domain resmi.
