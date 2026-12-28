# Checklist Sebelum Publikasi — Pradana Group (D037)

Gunakan daftar periksa ini sebelum mengunggah website ke domain final pelanggan.

## 1. Branding & Identitas
- [ ] Nama brand "Pradana Group" (atau nama klien final) konsisten di header, footer, `<title>`, dan teks isi seluruh 6 halaman. Catatan: `_______`
- [ ] Monogram `PG` pada header, footer, dan `favicon.svg` telah disesuaikan dengan identitas klien. Catatan: `_______`
- [ ] Tidak ada nama contoh, label `(Contoh)`, `(Demo)`, atau placeholder yang tertinggal. Catatan: `_______`

## 2. Konten & Data Kategori Profil Perusahaan
- [ ] Visi, misi, sejarah/lini masa, nilai kerja, dan tahun berdiri sudah diverifikasi pelanggan. Catatan: `_______`
- [ ] Profil direksi & tim (nama, foto, jabatan, keahlian) di `pages/tim-manajemen.html` sudah data asli atau disetujui klien. Catatan: `_______`
- [ ] Daftar layanan, ruang lingkup, keluaran, persyaratan awal, dan FAQ sesuai layanan nyata klien. Catatan: `_______`
- [ ] Proyek unggulan, angka capaian (28 tahun, 42 proyek, dll.), dan testimoni sudah diverifikasi (tidak fiktif). Catatan: `_______`
- [ ] Semua teks pada 4 tab di `pages/solusi-industri.html` sudah sesuai sektor bisnis klien. Catatan: `_______`

## 3. Aset Foto (Batas 8 Foto)
- [ ] Seluruh 8 file di `assets/images/` (`photo-01` s.d. `photo-08`) telah diganti foto resmi atau foto berlisensi komersial yang sah. Catatan: `_______`
- [ ] Jumlah total foto tidak melebihi batas paket (8 foto pada `assets/images/`). Catatan: `_______`
- [ ] Tidak ada gambar pecah, terpotong tidak rapi (khususnya potret wajah), atau gagal dimuat. Catatan: `_______`
- [ ] Atribut `alt` pada setiap `<img>` dan kamus `translations.js` sudah mendeskripsikan foto baru. Catatan: `_______`

## 4. Kontak, WhatsApp, Peta & Media Sosial
- [ ] Nomor WhatsApp `6281200003700` telah diganti di `assets/js/translations.js` dan seluruh 6 file HTML. Catatan: `_______`
- [ ] Alamat, jam operasional, telepon `(021) 555-0137`, dan email `halo@pradanagroup-demo.id` telah diganti. Catatan: `_______`
- [ ] Embed Google Maps (`<iframe>`) dan tautan Google Maps di `index.html`, `pages/detail-layanan.html`, serta `pages/solusi-industri.html` sudah mengarah ke lokasi asli. Catatan: `_______`
- [ ] Tautan LinkedIn, Instagram, YouTube di footer dan JSON-LD `index.html` sudah mengarah ke akun asli. Catatan: `_______`

## 5. Bilingual (Bahasa Indonesia & English)
- [ ] Pengalih ID / EN diuji di seluruh 6 halaman dan tidak ada teks yang tertinggal dalam bahasa lain. Catatan: `_______`
- [ ] Pilihan bahasa tetap bertahan saat berpindah halaman dan setelah refresh. Catatan: `_______`
- [ ] Pesan validasi & konfirmasi formulir konsultasi di `pages/detail-layanan.html` diuji dalam ID dan EN. Catatan: `_______`

## 6. SEO On-Page & Technical SEO
- [ ] `<title>` unik dan sesuai di seluruh 6 file HTML. Catatan: `_______`
- [ ] `<meta name="description">` unik dan sesuai di seluruh 6 file HTML. Catatan: `_______`
- [ ] `<link rel="canonical">`, `og:url`, `og:image`, dan `twitter:image` sudah memakai domain final HTTPS (bukan `pradanagroup-demo.id`). Catatan: `_______`
- [ ] `<meta name="robots" content="index, follow">` terpasang (tidak ada `noindex`). Catatan: `_______`
- [ ] Blok JSON-LD `Organization` di `index.html` telah diperbarui dan diuji validitasnya. Catatan: `_______`
- [ ] `sitemap.xml` dan `robots.txt` sudah memakai domain final. Catatan: `_______`
- [ ] Google Search Console (opsional/bila pemilik punya akun): verifikasi domain & submit `sitemap.xml`. Catatan: `_______`

## 7. Formulir, Keamanan, Privasi & Performa
- [ ] Formulir konsultasi dipahami statusnya (demo frontend) atau sudah dihubungkan ke layanan penerima formulir nyata. Catatan: `_______`
- [ ] Tidak ada API key, password, atau token rahasia di file HTML/CSS/JS. Catatan: `_______`
- [ ] SSL/HTTPS aktif pada domain final dan redirect HTTP → HTTPS berjalan. Catatan: `_______`
- [ ] Ukuran file gambar tetap ringan dan atribut `loading="lazy"` aktif pada gambar di bawah lipatan layar. Catatan: `_______`

## 8. Pengujian Akhir (Responsif & Interaksi)
- [ ] Tampilan diuji rapi tanpa overflow horizontal pada HP (360–430px), tablet (768px), laptop (1280px), dan desktop (1440px). Catatan: `_______`
- [ ] Menu mobile drawer membuka/menutup normal termasuk tombol `ESC`. Catatan: `_______`
- [ ] Tidak ada error di Developer Console browser maupun request 404 pada tab Network. Catatan: `_______`
- [ ] Seluruh 6 halaman, tombol CTA, WhatsApp, tab sektor, accordion FAQ, dan tombol Back to Top berfungsi. Catatan: `_______`
