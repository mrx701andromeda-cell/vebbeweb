# Checklist Sebelum Publikasi — Kos Tumbuh (D092)

Gunakan daftar ini sebelum memublikasikan website untuk pelanggan sebenarnya.

## 1. Branding & Identitas
- [ ] Pastikan nama brand `Kos Tumbuh` (atau nama brand final klien) konsisten di logo, judul, metadata, footer, dan `README`.
- [ ] Ganti logo SVG dan `favicon.svg` bila pelanggan memiliki logo sendiri.
- [ ] Hapus seluruh kata/penanda `(Demo)`, `(Alamat Demo)`, dan `@kostumbuh.demo` / `kostumbuh.example`.
- [ ] Periksa warna brand (`--plum`, `--rose`, `--charcoal`) di `assets/css/style.css` bila diminta penyesuaian.

## 2. Konten & Data Rumah Kos
- [ ] Perbarui profil pengelola, jam layanan, dan aturan penghuni sesuai kebijakan aktual (`pages/tentang.html`, `pages/aturan.html`).
- [ ] Verifikasi daftar 5 tipe kamar, luas, fasilitas kamar mandi, kapasitas, harga bulanan/tahunan, dan deposit di `assets/js/data.js`.
- [ ] Perbarui status unit di `unitsRoster` (`assets/js/data.js`) agar tidak menyesatkan calon penghuni.
- [ ] Ganti contoh testimoni demo dengan ulasan penghuni asli yang telah disetujui (atau hapus bila belum ada).
- [ ] Periksa seluruh terjemahan ID dan EN di `assets/js/translations.js` dan `assets/js/data.js`.

## 3. Foto & Aset Visual (Batas 14 Aset)
- [ ] Pastikan total file di `assets/images/` tetap **14 file** (atau sesuai kesepakatan revisi).
- [ ] Ganti foto demo dengan foto asli ruangan, kamar mandi, dapur, parkir, dan fasad milik klien.
- [ ] Ganti diagram `12-denah-lantai-kos.svg`, `13-peta-lokasi-akses.svg`, dan `14-diagram-tipologi-kamar.svg` dengan data/denah asli.
- [ ] Periksa teks alternatif (`alt`) setiap gambar pada HTML dan `data.js`.

## 4. Kontak, Peta & Media Sosial
- [ ] Ganti nomor WhatsApp `6281200009202` di `assets/js/data.js` dan 10 file HTML.
- [ ] Ganti telepon `+62 812-0000-9202` dan email `halo@kostumbuh.example`.
- [ ] Ganti URL embed Google Maps dan tautan arah lokasi di `pages/lokasi.html` dan `assets/js/data.js`.
- [ ] Perbarui tautan Instagram dan TikTok di footer seluruh 10 halaman.

## 5. SEO On-Page & Technical SEO
- [ ] Ganti seluruh domain placeholder `https://GANTI-DENGAN-DOMAIN-FINAL.example` pada 10 HTML, `sitemap.xml`, dan `robots.txt`.
- [ ] Pastikan `<title>` dan `<meta name="description">` unik di semua 10 halaman.
- [ ] Pastikan hanya ada satu `<h1>` per halaman dan urutan `<h2>`/`<h3>` rapi.
- [ ] Periksa `og:image`, `twitter:image`, dan JSON-LD `LodgingBusiness` di `index.html`.
- [ ] Validasi JSON-LD dengan Google Rich Results Test setelah domain aktif.
- [ ] Submit `sitemap.xml` di Google Search Console milik pemilik domain.

## 6. Pengujian Fungsional & Responsivitas
- [ ] Uji semua 10 halaman di desktop (1440px), tablet (768px), dan HP (390px) — tidak ada overflow horizontal.
- [ ] Uji switcher **ID / EN** di tiap halaman, pindah halaman, dan reload browser.
- [ ] Uji filter `Tipe Kamar`, dropdown switcher di `Detail Kamar`, tab informasi, toggle tarif & kalkulator di `Harga & Periode Sewa`.
- [ ] Uji filter dan **Lightbox** 14 gambar di `Galeri Hunian` (klik, panah kiri/kanan, `Esc`).
- [ ] Uji slider testimoni (`index.html`), akordeon FAQ (`pages/aturan.html`), filter unit & formulir survei (`pages/ketersediaan.html`).
- [ ] Pastikan Console browser bersih (0 error, 0 broken image, 0 link 404).

**Catatan QA:** _............................................................................._
