# Jelajah Sora — Website Statis Travel & Wisata (D041)

Paket website statis murni (**HTML, CSS, JavaScript**) untuk **Jelajah Sora**, studio kurasi perjalanan privat dan kelompok kecil (kategori *Travel & Wisata*, paket *Business Web Basic*). Dirancang dengan karakter **organic biophilic** yang mewah dan tenang—palet *oxblood*, *warm parchment*, dan *muted gold* dengan tipografi `Manrope`, pembatas gelombang organik SVG, bingkai foto melengkung (*arch*), serta navigasi yang jelas di desktop, tablet, dan ponsel.

> **Catatan Data Demo:** Seluruh harga indikatif, nama tim pendamping, testimoni tamu, alamat studio di Ubud, nomor telepon, email, nomor WhatsApp (`6281300004100`), tautan media sosial, dan domain (`https://jelajahsora-demo.id/`) adalah data demonstrasi yang wajib diganti sebelum publikasi nyata.

## Pemetaan Halaman (Tepat 6 File HTML)

| No | File HTML | Peran Halaman | Nilai `data-page` |
|---|---|---|---|
| 1 | `index.html` | Beranda Travel — hero terpusat, 3 paket unggulan, pengalaman & testimoni, galeri 8 foto, peta lokasi studio | `home` |
| 2 | `pages/tentang-operator.html` | Tentang Operator — kisah & spesialisasi, tim pendamping (demo), komitmen wisata bertanggung jawab | `tentang` |
| 3 | `pages/destinasi-wisata.html` | Destinasi Wisata — 6 destinasi kurasi dengan filter kategori interaktif (Semua, Alam & Perbukitan, Pesisir & Pulau, Budaya & Warisan) | `destinasi` |
| 4 | `pages/detail-destinasi.html` | Detail Destinasi — highlight koridor Sumba–Flores, info praktis (durasi, akses, musim, kenyamanan), 4 aktivitas utama, 4 tips wisata | `detailDest` |
| 5 | `pages/paket-perjalanan.html` | Paket Perjalanan — 3 paket dengan harga indikatif demo, rincian Termasuk vs Belum Termasuk, syarat ringkas | `paket` |
| 6 | `pages/detail-paket-itinerary.html` | Detail Paket & Itinerary — sorotan akomodasi, accordion itinerari 4H3M, formulir konsultasi rute frontend demo, peta studio | `itinerary` |

## Batas Aset Foto

Seluruh situs menggunakan **tepat 8 file gambar lokal** di `assets/images/` (tidak kurang, tidak lebih):
`photo-01-sumba-hero.jpg` hingga `photo-08-horizon.jpg`.

## Cara Menjalankan di Lokal

1. Ekstrak folder `JELAJAH_SORA_WEBSITE/` dari file ZIP.
2. Untuk pengujian cepat, klik ganda `index.html` di browser modern.
3. **Disarankan** menjalankan via server lokal agar penyimpanan preferensi bahasa (`localStorage`) dan jalur relatif bekerja konsisten:
   - **VS Code Live Server:** Buka folder `JELAJAH_SORA_WEBSITE/`, klik kanan `index.html` → *Open with Live Server*.
   - **Python 3:** Jalankan `python3 -m http.server 8080` di dalam folder `JELAJAH_SORA_WEBSITE/`, lalu buka `http://localhost:8080/`.

## Fitur Frontend yang Sudah Berfungsi

- Navigasi responsif 6 halaman dengan penanda halaman aktif (`is-active` & `aria-current="page"`) dan drawer seluler (mendukung tombol `Escape`).
- Pengalih bahasa **ID (default) / EN** tanpa widget pihak ketiga, tersimpan otomatis di `localStorage` (`sora_lang`), menyinkronkan teks, placeholder, `alt`, `aria-label`, `<title>`, dan meta deskripsi.
- Filter kategori destinasi interaktif pada `pages/destinasi-wisata.html`.
- Accordion jadwal perjalanan harian (4H3M) pada `pages/detail-paket-itinerary.html` (Hari 01 terbuka secara default).
- Formulir konsultasi rute (`#trip-form`) dengan validasi sisi klien dan pratinjau ringkasan permintaan (simulasi frontend, tanpa backend).
- Tombol WhatsApp mengambang & tautan CTA WhatsApp, peta Google Maps Ubud, serta tombol *kembali ke atas*.

## Kebutuhan Eksternal Sebelum Go-Live

- Domain resmi dan hosting statis HTTPS (Netlify, Cloudflare Pages, Vercel Static, cPanel/Apache, atau Nginx).
- Backend/layanan formulir (misalnya Formspree, Web3Forms, atau endpoint server sendiri) jika ingin permintaan konsultasi benar-benar masuk ke email/CRM.
- Akun WhatsApp Business, titik Google Maps studio asli, akun media sosial asli, serta verifikasi Google Search Console (opsional).
- Font Google `Manrope` dimuat dari Google Fonts CDN (fallback sistem tersedia bila offline).

## Daftar File Dokumentasi

1. `README.md` — Ringkasan paket, pemetaan halaman, dan cara menjalankan.
2. `README_PANDUAN_PENGGANTIAN.md` — Panduan penggantian konten, foto, kontak, serta panduan SEO lengkap dengan potongan kode HTML asli & pengganti per halaman.
3. `README_TEKNIS.md` — Struktur folder aktual, arsitektur CSS/JS, mekanisme bilingual, dan panduan deployment.
4. `KONFIGURASI_DAN_INTEGRASI.md` — Status setiap fitur dan integrasi (aktif frontend vs demo vs belum terhubung).
5. `CHECKLIST_SEBELUM_PUBLIKASI.md` — Daftar periksa QA sebelum website dipublikasikan ke domain resmi.
