# Pola & Bahan — Website Katalog Produk Statis (D069)

Paket website statis murni (**HTML, CSS, JavaScript**) dwibahasa (**Indonesia / English**) untuk **Pola & Bahan**, katalog kurasi tekstil linen alami, keramik matte stoneware, perangkat logam tembaga, dan sampel material arsitektural.

> **Status Data:** Seluruh nama produk, SKU, harga, stok, testimoni, alamat (`Jl. Progo No. 14, Bandung Wetan, Bandung 40115`), nomor WhatsApp (`6281311223344`), email (`halo@poladanbahan.example`), domain (`https://GANTI_DENGAN_DOMAIN_FINAL`), dan peta lokasi adalah **data demo** yang wajib diganti sebelum publikasi.

---

## Ringkasan Paket

| Item | Nilai |
| --- | --- |
| Kode Paket | **D069 — Pola & Bahan** |
| Kategori | Katalog Produk (*Business Web Professional*, VEBBEWEB) |
| Halaman HTML | **10 halaman terpisah** (`index.html` + 9 halaman di `pages/`) |
| Aset Visual | **14 aset unik** di `assets/images/` (6 foto JPG + 8 diagram teknis SVG) |
| Bahasa | Indonesia (`id`, default) & English (`en`) via `assets/js/translations.js` (239 kunci ID / 239 kunci EN) |
| Form Pemesanan | Frontend-only (menyusun draf pesan WhatsApp — tidak mengirim ke server) |
| Dependensi Build | **Tidak ada** (siap unggah ke hosting statis apa pun) |

---

## Arah Desain Visual

- **Konsep:** *Quiet Luxury Architectural Material Archive* (arsip material interior yang tenang dan presisi)
- **Palet Warna:**
  - Deep Forest `#142821` (header aksen, teks utama, panel scrim hero, footer)
  - Limestone `#EDEAE2` / `#F4F1EA` (latar belakang halaman dan kartu editorial)
  - Muted Copper `#A86A45` / `#C68D6A` (garis aksen, penanda SKU, tombol utama)
- **Tipografi:** `Fraunces` (judul display serif), `Plus Jakarta Sans` (teks antarmuka & paragraf), `IBM Plex Mono` (kode SKU, label teknis, indeks arsip)
- **Komponen Khas:** Header split terpusat dengan logo tenun `favicon.svg`, hero *full-bleed* dengan *corner registration ticks*, kolom baca sempit terpusat, band gambar-teks 50/50 bergantian, bingkai `.reg-frame` dengan tanda silang `+`.

---

## Daftar Halaman & Fitur Utama

1. `index.html` — Beranda Brand (hero editorial, pernyataan kuratorial, sorotan kategori, band material 50/50, tautan ke katalog & pemesanan)
2. `pages/tentang-brand.html` — Tentang Brand (filosofi tenun & material, proses kurasi atelier, lini waktu)
3. `pages/kategori-produk.html` — Kategori Produk (peta 4 kategori utama + tautan filter cepat)
4. `pages/katalog-produk.html` — Katalog Produk (grid SKU lengkap, filter kategori, pencarian SKU/nama *real-time*, lightbox pratinjau keyboard-accessible)
5. `pages/detail-produk.html` — Detail Produk (tab spesifikasi kain, palet warna, ukuran potong, dan panduan perawatan)
6. `pages/koleksi-varian.html` — Koleksi & Varian (perbandingan varian warna, motif tenun, dan bundle sampel)
7. `pages/produk-unggulan.html` — Produk Unggulan (pilihan kurator + slider testimoni)
8. `pages/promo-penawaran.html` — Promo & Penawaran (paket arsip sampel, matriks bundle, ketentuan demo)
9. `pages/panduan-pemesanan.html` — Panduan Pemesanan (diagram alur pemesanan, form pertanyaan *frontend-only* ke draf WhatsApp, FAQ accordion)
10. `pages/pengiriman-pengembalian.html` — Pengiriman & Pengembalian (zona ekspedisi SVG, kebijakan retur demo, embed OpenStreetMap demo, denah akses atelier)

---

## Struktur Folder

```text
Pola_dan_Bahan_WEBSITE/
├── index.html
├── favicon.svg
├── sitemap.xml
├── robots.txt
├── README.md
├── README_PANDUAN_PENGGANTIAN.md
├── README_TEKNIS.md
├── KONFIGURASI_DAN_INTEGRASI.md
├── CHECKLIST_SEBELUM_PUBLIKASI.md
├── assets/
│   ├── css/style.css
│   ├── js/
│   │   ├── main.js
│   │   └── translations.js
│   └── images/
│       ├── pb-01-hero-atelier.jpg
│       ├── pb-02-linen-weave.jpg
│       ├── pb-03-ceramic-vessels.jpg
│       ├── pb-04-brass-hardware.jpg
│       ├── pb-05-wood-stone-samples.jpg
│       ├── pb-06-table-throw.jpg
│       ├── pb-07-spec-linen-sheet.svg
│       ├── pb-08-swatch-palette.svg
│       ├── pb-09-size-guide.svg
│       ├── pb-10-care-symbols.svg
│       ├── pb-11-bundle-matrix.svg
│       ├── pb-12-order-workflow.svg
│       ├── pb-13-shipping-zones.svg
│       └── pb-14-atelier-map.svg
└── pages/
    ├── tentang-brand.html
    ├── kategori-produk.html
    ├── katalog-produk.html
    ├── detail-produk.html
    ├── koleksi-varian.html
    ├── produk-unggulan.html
    ├── promo-penawaran.html
    ├── panduan-pemesanan.html
    └── pengiriman-pengembalian.html
```

---

## Urutan Membaca Dokumentasi

1. **`README_PANDUAN_PENGGANTIAN.md`** — Panduan lengkap mengganti teks, foto, harga/SKU, kontak, dan **kode SEO verbatim per halaman (Section 7A)**.
2. **`KONFIGURASI_DAN_INTEGRASI.md`** — Nomor WhatsApp, email, peta OpenStreetMap, opsi integrasi form backend, dan Google Analytics (opsional).
3. **`README_TEKNIS.md`** — Arsitektur CSS/JS, kamus dwibahasa `PB_TRANSLATIONS`, komponen interaktif, dan cara hosting.
4. **`CHECKLIST_SEBELUM_PUBLIKASI.md`** — Daftar periksa akhir sebelum domain dipublikasikan.
