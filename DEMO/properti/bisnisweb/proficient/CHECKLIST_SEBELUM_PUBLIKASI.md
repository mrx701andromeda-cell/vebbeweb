# CHECKLIST_SEBELUM_PUBLIKASI.md

Daftar periksa akhir untuk website **Loka Properti** (D055). Centang setiap baris sebelum diserahkan ke pelanggan atau dipublikasikan.
Kolom **Status** diisi: `OK` / `Belum` / `Tidak berlaku`. Kolom **Catatan** untuk nama pemeriksa dan tanggal.

---

## A. Struktur dan kuantitas paket

| # | Item | Status | Catatan |
| --- | --- | --- | --- |
| A1 | Jumlah file HTML **tepat 8**: `index.html` + 7 file di `pages/` | | |
| A2 | Setiap halaman punya URL/file sendiri dan bukan duplikasi halaman lain | | |
| A3 | Menu utama tepat 8 dan semuanya mengarah ke halaman yang benar | | |
| A4 | Jumlah foto **tepat 12** di `assets/images/` dan semuanya dipakai | | |
| A5 | Struktur `assets/css`, `assets/js`, `assets/images` lengkap | | |
| A6 | `sitemap.xml`, `robots.txt`, `favicon.svg`, `README.md` ada di root | | |
| A7 | Lima dokumen Markdown ada di root dan dapat dibuka | | |
| A8 | Tidak ada `node_modules`, cache, file sementara, atau duplikat versi di ZIP | | |

## B. Branding

| # | Item | Status | Catatan |
| --- | --- | --- | --- |
| B1 | Nama brand sudah diganti di header, menu seluler, dan footer 8 halaman | | |
| B2 | Judul tab (`<title>`) 8 halaman sudah memakai brand final | | |
| B3 | Logo/monogram tampil benar di header, menu seluler, dan footer | | |
| B4 | Favicon tampil di tab browser | | |
| B5 | Warna brand dan font sudah sesuai identitas pelanggan | | |
| B6 | Tidak ada sisa kata "Loka" pada konten yang tidak seharusnya | | |

## C. Konten

| # | Item | Status | Catatan |
| --- | --- | --- | --- |
| C1 | Semua harga properti final dan konsisten antarhalaman (katalog, detail, tipe unit, skema) | | |
| C2 | Luas tanah/bangunan, kamar, dan lantai sesuai data penjual | | |
| C3 | Status ketersediaan setiap unit benar | | |
| C4 | Testimoni di beranda sudah diganti kutipan asli yang disetujui klien | | |
| C5 | Nama dan jabatan tim benar | | |
| C6 | Angka pengalaman/transaksi sudah diverifikasi atau dihapus | | |
| C7 | Visi, misi, dan dua aturan kerja disetujui pemilik | | |
| C8 | Tabel kredensial berisi data nyata atau dihapus | | |
| C9 | FAQ (6 item) sesuai kebijakan klien | | |
| C10 | Skema DP/tenor/biaya dikonfirmasi penjual dan bank | | |
| C11 | Persentase progres proyek sudah diperbarui atau dihapus | | |
| C12 | Tidak ada teks lorem ipsum atau placeholder tersisa | | |
| C13 | Semua penanda "contoh"/"demo" sudah dihapus dari versi produksi | | |

## D. Aset visual

| # | Item | Status | Catatan |
| --- | --- | --- | --- |
| D1 | Tepat 12 foto terpasang, tidak lebih | | |
| D2 | Semua foto milik klien atau berlisensi jelas; sumber dicatat di README | | |
| D3 | Tidak ada gambar rusak / area kosong di 8 halaman | | |
| D4 | Format WebP, ukuran wajar, atribut `width`/`height` terisi | | |
| D5 | Alt text setiap foto deskriptif dan sesuai isi | | |
| D6 | Foto sudah dipadatkan agar halaman cepat dimuat | | |

## E. Data khusus kategori properti

| # | Item | Status | Catatan |
| --- | --- | --- | --- |
| E1 | Nama unit/proyek konsisten di katalog, detail, proyek, dan tipe unit | | |
| E2 | Atribut `data-type` dan `data-loc` setiap kartu katalog cocok dengan chip filter | | |
| E3 | Tabel detail properti (10 baris) lengkap dan benar | | |
| E4 | Perbandingan tipe unit sesuai gambar kerja resmi | | |
| E5 | Denah hanya ditandai ilustrasi bila belum ada gambar kerja | | |
| E6 | Fasilitas kawasan sesuai kondisi nyata | | |
| E7 | Jarak akses (tol, MRT, sekolah, RS, pusat belanja) sudah diukur ulang | | |
| E8 | Sertifikat/legalitas hanya dicantumkan bila sudah diverifikasi | | |

## F. Bilingual

| # | Item | Status | Catatan |
| --- | --- | --- | --- |
| F1 | Tombol ID/EN berfungsi di 8 halaman | | |
| F2 | Pilihan bahasa tetap tersimpan saat berpindah halaman dan setelah reload | | |
| F3 | Tidak ada teks Indonesia tersisa saat EN aktif (menu, formulir, FAQ, galeri, footer, tabel) | | |
| F4 | Pesan awal WhatsApp ikut berubah sesuai bahasa dan halaman | | |
| F5 | Judul tab dan meta description berubah sesuai bahasa di setiap halaman | | |
| F6 | Teks pesan galat formulir ikut berubah bahasa | | |
| F7 | Tata letak tetap rapi pada teks Inggris (tidak ada tombol/kartu pecah) | | |
| F8 | Bahasa default Indonesia saat demo pertama kali dibuka | | |

## G. Kontak

| # | Item | Status | Catatan |
| --- | --- | --- | --- |
| G1 | Nomor WhatsApp sudah diganti di `WA_NUMBER` (`assets/js/main.js`) dan berfungsi di 8 halaman | | |
| G2 | Nomor telepon & tautan `tel:` benar di semua halaman | | |
| G3 | Email & tautan `mailto:` benar | | |
| G4 | Alamat kantor konsisten di kontak, footer, dan menu seluler | | |
| G5 | Jam operasional benar | | |
| G6 | Google Maps menampilkan lokasi yang benar | | |
| G7 | Tautan media sosial mengarah ke profil nyata (atau dihapus) | | |

## H. Fitur per halaman

| # | Item | Status | Catatan |
| --- | --- | --- | --- |
| H1 | Beranda: hero, ticker, bento, listing, testimoni tampil benar | | |
| H2 | Profil Agen: timeline, layanan, tim, tabel kredensial tampil benar | | |
| H3 | Katalog: filter jenis dan filter lokasi bekerja, penghitung sesuai, keadaan kosong muncul | | |
| H4 | Detail Properti: foto utama, 3 thumbnail, kotak harga, tabel spesifikasi tampil benar | | |
| H5 | Proyek & Kawasan: 3 kartu proyek dan tabel progres tampil benar | | |
| H6 | Tipe & Denah: 3 kartu tipe, tabel perbandingan, denah tampil benar | | |
| H7 | Fasilitas: 6 kartu, tabel akses, galeri 9 foto dengan lightbox bekerja | | |
| H8 | Skema Pembelian: 3 kartu skema, tabel simulasi, tabel biaya, FAQ accordion bekerja | | |
| H9 | Formulir kontak menampilkan galat pada isian kosong dan ringkasan pada isian valid | | |
| H10 | Formulir dijelaskan sebagai belum mengirim data | | |
| H11 | Menu seluler: buka, tutup, Escape, dan kunci scroll berfungsi | | |
| H12 | Tombol kembali ke atas muncul setelah digulir | | |
| H13 | Animasi muncul saat digulir berjalan dan tidak menyembunyikan konten | | |

## I. SEO on-page

| # | Item | Status | Catatan |
| --- | --- | --- | --- |
| I1 | Title unik untuk 8 halaman | | |
| I2 | Meta description unik untuk 8 halaman | | |
| I3 | Canonical setiap halaman menunjuk URL-nya sendiri | | |
| I4 | Hanya satu `<h1>` per halaman, hierarki H2/H3 logis | | |
| I5 | Alt text semua gambar terisi | | |
| I6 | Internal link antarhalaman berfungsi, tidak ada `href="#"` tanpa fungsi | | |
| I7 | Breadcrumb tampil di 7 halaman dalam | | |

## J. Technical SEO

| # | Item | Status | Catatan |
| --- | --- | --- | --- |
| J1 | `sitemap.xml` memakai domain final dan 8 URL benar | | |
| J2 | `robots.txt` memakai domain final dan tidak memblokir halaman | | |
| J3 | Tidak ada `noindex` pada versi produksi | | |
| J4 | JSON-LD `RealEstateAgent` valid (Rich Results Test) dan datanya sesuai halaman | | |
| J5 | Open Graph & Twitter Card tampil benar di pratinjau | | |
| J6 | `og:image` dapat diakses publik (1200×630 px) | | |
| J7 | Favicon tersedia | | |
| J8 | Halaman 404 disiapkan di hosting | | |
| J9 | Search Console terverifikasi dan sitemap dikirim (bila klien mengizinkan) | | |

## K. Analytics (hanya bila digunakan)

| # | Item | Status | Catatan |
| --- | --- | --- | --- |
| K1 | ID pengukuran asli sudah dipasang (bukan placeholder) | | |
| K2 | Skrip ditempatkan di dalam `<body>`, bukan `<head>` | | |
| K3 | Banner persetujuan cookie tersedia bila diwajibkan | | |
| K4 | Event utama diuji | | |
| K5 | Tidak ada ID palsu yang diklaim aktif | | |

## L. Keamanan dan privasi

| # | Item | Status | Catatan |
| --- | --- | --- | --- |
| L1 | HTTPS aktif dan HTTP dialihkan ke HTTPS | | |
| L2 | Tidak ada kunci API/token/kata sandi di file frontend | | |
| L3 | Tujuan penggunaan data formulir dijelaskan | | |
| L4 | Kebijakan privasi/syarat (bila ada) sudah diperiksa pemilik — status draft | | |
| L5 | Validasi sisi server disiapkan bila formulir diaktifkan | | |
| L6 | Proteksi spam dipertimbangkan bila formulir diaktifkan | | |

## M. Performa dan aksesibilitas

| # | Item | Status | Catatan |
| --- | --- | --- | --- |
| M1 | Gambar dioptimalkan (WebP), `loading="lazy"` untuk gambar bawah lipatan | | |
| M2 | Tidak ada layout shift besar saat halaman dimuat | | |
| M3 | Skip link berfungsi | | |
| M4 | Semua kolom formulir punya `<label>` | | |
| M5 | Fokus keyboard terlihat di semua kontrol | | |
| M6 | Kontras teks memadai (periksa ulang bila palet diubah) | | |
| M7 | `prefers-reduced-motion` dihormati | | |

## N. Responsivitas

| # | Item | Status | Catatan |
| --- | --- | --- | --- |
| N1 | Desktop (±1440 px): tidak ada gulir horizontal | | |
| N2 | Laptop (±1280 px): 8 menu muat satu baris | | |
| N3 | Tablet (±768 px): grid menyesuaikan, menu berubah jadi hamburger | | |
| N4 | HP (±390 px): navigasi, kartu, tabel, dan footer rapi | | |
| N5 | Tabel lebar bergulir di dalam kontainernya, bukan memaksa halaman melebar | | |

## O. Uji akhir

| # | Item | Status | Catatan |
| --- | --- | --- | --- |
| O1 | 8 halaman terbuka tanpa error di console browser | | |
| O2 | Tidak ada permintaan file 404 (CSS, JS, gambar, font) | | |
| O3 | Semua tautan internal diuji satu per satu, termasuk dari `pages/` ke `../index.html` | | |
| O4 | Ekstrak ulang ZIP ke folder baru, buka `index.html`, semua masih berfungsi | | |
| O5 | Pencarian kata `GANTI_`, `contoh`, `demo`, `Loka` di semua file sudah ditinjau | | |

---

## Catatan serah terima

| Hal | Isi |
| --- | --- |
| Diperiksa oleh | |
| Tanggal | |
| Domain final | |
| Catatan tambahan | |
