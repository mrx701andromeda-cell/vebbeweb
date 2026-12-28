# CHECKLIST SEBELUM PUBLIKASI — Merekala Website

Cara pakai: centang `[x]` bila sudah benar, tulis nama & tanggal di kolom catatan bila perlu.
Semua item di bawah sudah disesuaikan dengan file yang benar-benar ada di folder ini.

---

## 1. Identitas & branding

| ✔ | Item | Catatan / status |
| --- | --- | --- |
| [ ] | Nama brand sudah diganti dari "Merekala" bila perlu | Ada di 10 file HTML, `favicon.svg`, `sitemap.xml`, `robots.txt`, `assets/js/translations.js` |
| [ ] | Tagline `Kriya Rumah · Yogyakarta` sesuai brand asli | `data-i18n="brand.sub"` di setiap header |
| [ ] | Favicon `favicon.svg` sudah diganti logo asli | Root folder |
| [ ] | Warna brand (`--oxblood`, `--parchment`, `--gold`) sesuai | `assets/css/style.css` blok 1 |
| [ ] | Nama "Merekala" tidak tertinggal di alt text & metadata | Cari `Merekala` di seluruh file |

## 2. Konten

| ✔ | Item | Catatan / status |
| --- | --- | --- |
| [ ] | Seluruh teks Indonesia sudah sesuai bisnis asli | 10 file HTML |
| [ ] | Seluruh teks Inggris sudah sesuai bisnis asli | `assets/js/translations.js` |
| [ ] | Testimoni diganti atau dihapus (masih contoh) | `index.html` bagian testimoni |
| [ ] | Harga produk sudah harga asli | Katalog, detail, promo |
| [ ] | Nama & SKU produk sudah benar | `MKLA-KR-01` dst. |
| [ ] | Kebijakan retur disetujui pemilik | `pages/pengiriman-retur.html` |
| [ ] | Syarat & periode promo benar | `pages/promo.html` |
| [ ] | Tidak ada klaim sertifikasi/penghargaan tanpa bukti | — |

## 3. Aset foto

| ✔ | Item | Catatan / status |
| --- | --- | --- |
| [ ] | Tepat 14 foto, tidak kurang/tidak lebih | `assets/images/` |
| [ ] | Semua foto tampil (tidak ada gambar rusak) | Uji semua halaman |
| [ ] | Alt text deskriptif untuk setiap foto | `alt` + `data-i18n-alt` |
| [ ] | Nama file foto dipertahankan saat mengganti | Supaya path tidak rusak |
| [ ] | Hak pakai foto jelas (foto klien atau berlisensi) | Catat sumbernya |

## 4. Informasi bisnis & kontak

| ✔ | Item | Catatan / status |
| --- | --- | --- |
| [ ] | Nomor WhatsApp asli (format `628xxx`) | `wa.me/...` + `data-wa-number` |
| [ ] | Email asli | Footer + halaman Panduan |
| [ ] | Alamat lengkap asli | Footer + halaman Panduan |
| [ ] | Jam operasional benar | `pages/panduan-pemesanan.html` |
| [ ] | Tautan Google Maps menunjuk lokasi asli | `pages/panduan-pemesanan.html` |
| [ ] | Instagram & TikTok asli | Footer semua halaman |

## 5. Data khusus kategori (katalog produk)

| ✔ | Item | Catatan / status |
| --- | --- | --- |
| [ ] | Nama & kode produk benar | 6 produk |
| [ ] | Kategori produk benar (keramik/tenun/kayu/anyaman) | Filter katalog |
| [ ] | Harga & keterangan harga benar | Katalog, detail, promo |
| [ ] | Varian warna/ukuran benar | Detail produk, halaman Koleksi |
| [ ] | Spesifikasi bahan, ukuran, berat benar | Tab Spesifikasi |
| [ ] | Informasi perawatan benar | Tab Perawatan |
| [ ] | Status stok realistis | Catatan stok katalog |

## 6. Bilingual ID/EN

| ✔ | Item | Catatan / status |
| --- | --- | --- |
| [ ] | Default bahasa Indonesia saat pertama dibuka | `initLanguage()` |
| [ ] | Tombol ID/EN terlihat di header semua halaman | `.lang-switch` |
| [ ] | Semua teks berubah saat EN dipilih | Uji 10 halaman |
| [ ] | Tidak ada teks tertinggal berbahasa Indonesia pada mode EN | Periksa navigasi, footer, form, modal, tab, FAQ |
| [ ] | Pilihan bahasa tetap setelah pindah halaman & reload | `localStorage` |
| [ ] | Layout tidak rusak pada teks Inggris yang lebih panjang | Uji desktop & ponsel |

## 7. Halaman & navigasi

| ✔ | Item | Catatan / status |
| --- | --- | --- |
| [ ] | Tepat 10 file HTML | `index.html` + 9 di `pages/` |
| [ ] | Semua menu mengarah ke halaman yang benar | Uji 9 menu |
| [ ] | Penanda halaman aktif benar | `.nav-link.is-active` |
| [ ] | Breadcrumb benar di halaman dalam | Tentang, Kategori, Katalog, Detail, Koleksi, Unggulan, Promo, Panduan, Pengiriman |
| [ ] | Footer memuat tautan ke semua halaman | Termasuk Detail Produk |
| [ ] | Tidak ada tautan `#` tanpa fungsi | Cari `href="#"` |
| [ ] | Menu mobile membuka & menutup dengan benar | Uji di ponsel |

## 8. Fitur & interaksi

| ✔ | Item | Catatan / status |
| --- | --- | --- |
| [ ] | Filter katalog berfungsi & jumlah produk berubah | Halaman Katalog |
| [ ] | Lightbox membuka, panah, dan Esc bekerja | Halaman Katalog |
| [ ] | Tab koleksi berfungsi | Halaman Koleksi |
| [ ] | Tab spesifikasi/bahan/perawatan berfungsi | Halaman Detail |
| [ ] | Pemilih ukuran memperbarui label | Halaman Detail |
| [ ] | Slider testimoni berfungsi | Beranda |
| [ ] | Akordeon FAQ buka/tutup | Halaman Panduan |
| [ ] | Formulir menampilkan pesan kesalahan & ringkasan | Halaman Panduan |
| [ ] | Tombol kembali ke atas muncul setelah scroll | Semua halaman |
| [ ] | Tombol WhatsApp mengarah ke nomor benar | Semua halaman |

## 9. SEO on-page

| ✔ | Item | Catatan / status |
| --- | --- | --- |
| [ ] | Title unik untuk 10 halaman | Cek `<title>` |
| [ ] | Meta description unik untuk 10 halaman | Cek `<meta name="description">` |
| [ ] | Canonical memakai domain final | Ganti `https://merekala.example.com` |
| [ ] | Satu H1 per halaman | Cek struktur heading |
| [ ] | Hierarki H2/H3 logis | — |
| [ ] | Alt text semua gambar terisi | — |
| [ ] | Internal link antarhalaman lengkap | — |
| [ ] | Open Graph (`og:title`, `og:description`, `og:image`, `og:url`) benar | Domain & gambar final |
| [ ] | Gambar OG dapat diakses publik | `assets/images/hero-atelier.png` |
| [ ] | Twitter Card terpasang | `summary_large_image` |
| [ ] | Meta robots tidak memblokir indeks | `index, follow` |

## 10. Technical SEO

| ✔ | Item | Catatan / status |
| --- | --- | --- |
| [ ] | `sitemap.xml` memakai domain final | Ganti 10 URL |
| [ ] | `robots.txt` tidak memblokir halaman penting | `Allow: /` |
| [ ] | Sitemap terdaftar di Search Console | Setelah domain aktif |
| [ ] | JSON-LD valid (Organization, ItemList, Product, FAQPage) | Uji di validator schema.org |
| [ ] | Isi JSON-LD sama dengan isi halaman | Nama, SKU, alamat |
| [ ] | HTTPS aktif dan redirect HTTP → HTTPS | Pengaturan hosting |
| [ ] | Tidak ada URL demo/placeholder tersisa | Cari `example.com` |
| [ ] | Tidak ada halaman duplikat | 10 URL unik |

## 11. Analytics & privasi

| ✔ | Item | Catatan / status |
| --- | --- | --- |
| [ ] | Analytics dipasang (opsional) dengan ID asli | Saat ini tidak dipasang |
| [ ] | Banner persetujuan cookie bila memasang pelacak | Wajib bila ada pelacakan |
| [ ] | Kebijakan privasi tersedia bila formulir diaktifkan | Belum ada halaman kebijakan |
| [ ] | Tidak ada kunci API/token di file publik | Cari `api_key`, `token` |
| [ ] | Tujuan penggunaan data formulir dijelaskan | Teks `form.disclaimer` |

## 12. Performa & aksesibilitas

| ✔ | Item | Catatan / status |
| --- | --- | --- |
| [ ] | Semua gambar memakai `width`/`height` | Mencegah layout shift |
| [ ] | Gambar bawah lipatan memakai `loading="lazy"` | — |
| [ ] | Tidak ada error JavaScript di Console | Uji semua halaman |
| [ ] | Kontras teks memadai | Cek teks kecil di atas parchment |
| [ ] | Focus state terlihat pada semua kontrol | `:focus-visible` |
| [ ] | Label formulir terhubung (`for`/`id`) | Halaman Panduan |
| [ ] | Animasi menghormati `prefers-reduced-motion` | Blok 21 CSS |

## 13. Responsivitas

| ✔ | Item | Catatan / status |
| --- | --- | --- |
| [ ] | Tidak ada horizontal overflow di 360 px | Uji ponsel |
| [ ] | Tidak ada horizontal overflow di 768 px | Uji tablet |
| [ ] | Navigasi desktop tampil rapi di 1280 px+ | Uji laptop |
| [ ] | Tombol tidak bertumpuk di layar kecil | — |
| [ ] | Tabel spesifikasi terbaca di ponsel | — |
| [ ] | Teks Inggris tidak terpotong | Uji mode EN |

## 14. Domain, hosting, dan publikasi

| ✔ | Item | Catatan / status |
| --- | --- | --- |
| [ ] | Domain final ditentukan | `merekala.example.com` masih placeholder |
| [ ] | Semua canonical, OG URL, sitemap diperbarui | — |
| [ ] | Folder `Merekala_WEBSITE` diunggah utuh | Termasuk `assets/` |
| [ ] | `index.html` ada di root publik | — |
| [ ] | SSL aktif | — |
| [ ] | Uji ulang setelah unggah (bukan hanya lokal) | Buka semua halaman dari domain |

## 15. Serah terima

| ✔ | Item | Catatan / status |
| --- | --- | --- |
| [ ] | Empat dokumen ada di root: `README.md`, `README_PANDUAN_PENGGANTIAN.md`, `README_TEKNIS.md`, `KONFIGURASI_DAN_INTEGRASI.md`, `CHECKLIST_SEBELUM_PUBLIKASI.md` | — |
| [ ] | Pemilik menerima akses hosting & domain | — |
| [ ] | Daftar data yang masih menunggu pelanggan dicatat | Lihat bagian akhir panduan |
| [ ] | Tanggal serah terima dicatat | — |

---

**Catatan QA terakhir:** website diuji di browser desktop modern (lebar 1440 px dan 1280 px) serta pada lebar ponsel 390 px. Pengujian perangkat fisik tertentu (merek ponsel/tablet tertentu) **belum** dilakukan dan sebaiknya dicoba sendiri sebelum publikasi.
