# CHECKLIST SEBELUM PUBLIKASI — JalanJauh Rent

Gunakan daftar ini untuk memastikan seluruh data demo telah diganti dan diuji sebelum website dipublikasikan ke domain pelanggan.

## 1. Branding & Identitas
- [ ] Nama brand `JalanJauh Rent` sudah diganti (atau dipertahankan jika memang milik pelanggan) di `JJ_CONFIG`, seluruh HTML, metadata, footer, dan JSON-LD. — *Catatan:*
- [ ] Logo SVG monogram & `favicon.svg` sudah sesuai merek pelanggan. — *Catatan:*
- [ ] Palet warna (`--oxblood`, `--parchment`, `--gold`) pada `assets/css/style.css` sudah disetujui. — *Catatan:*
- [ ] Tidak ada kata `demo`, `contoh`, `CONTOH-DOMAIN-PELANGGAN`, atau `VEBBEWEB` yang tertinggal pada konten publik pelanggan. — *Catatan:*

## 2. Konten & Data Khusus Rental
- [ ] Profil usaha, cerita, visi, misi, dan prinsip di `pages/tentang.html` sesuai fakta bisnis asli. — *Catatan:*
- [ ] Daftar 5 unit armada di `assets/js/translations.js` (`JJ_FLEET`) sudah mencocokkan merek/model, tahun, kapasitas, transmisi, deposit, dan harga sewa sebenarnya. — *Catatan:*
- [ ] Syarat dokumen, usia minimum, SIM, dan aturan larangan di `pages/syarat-penyewaan.html` sudah diverifikasi pemilik bisnis. — *Catatan:*
- [ ] Tabel zona biaya antar-jemput & batas jam di `pages/antar-jemput.html` sudah akurat. — *Catatan:*
- [ ] Kebijakan asuransi, tanggung jawab, dan hotline darurat di `pages/asuransi-keamanan.html` sudah diverifikasi (tidak ada klaim polis palsu). — *Catatan:*
- [ ] Testimoni contoh pada `index.html` sudah diganti dengan ulasan nyata yang disetujui pelanggan. — *Catatan:*

## 3. Aset Foto (Batas Paket: Tepat 10 Foto)
- [ ] Seluruh 10 file WebP di `assets/images/` sudah diganti dengan foto armada/operasional asli berhak pakai (jumlah tetap ≤ 10 foto). — *Catatan:*
- [ ] Tidak ada gambar pecah, terpotong buruk, atau gagal dimuat di semua 10 halaman. — *Catatan:*
- [ ] Teks alternatif (`alt`) ID dan EN pada `JJ_GALLERY` dan HTML sudah menggambarkan isi foto asli. — *Catatan:*

## 4. Kontak & Lokasi
- [ ] Nomor WhatsApp di `JJ_CONFIG.whatsappNumber` & link statis `wa.me` sudah aktif dan teruji. — *Catatan:*
- [ ] Telepon, email, alamat lengkap, dan jam operasional sudah akurat. — *Catatan:*
- [ ] Embed Google Maps dan tombol *Buka di Google Maps* di `pages/area-layanan.html` mengarah ke titik lokasi asli. — *Catatan:*
- [ ] Tautan Instagram, TikTok, Facebook, YouTube mengarah ke akun aktif (atau hapus jika tidak dipakai). — *Catatan:*

## 5. Bilingual (ID / EN)
- [ ] Seluruh teks pada kedua bahasa (Indonesia & English) sudah diperiksa; tidak ada teks tercampur atau terpotong. — *Catatan:*
- [ ] Pilihan bahasa bertahan saat berpindah antar 10 halaman dan saat halaman di-refresh. — *Catatan:*

## 6. SEO On-Page & Technical SEO
- [ ] `<title>` dan `<meta name="description">` unik di ke-10 halaman HTML. — *Catatan:*
- [ ] Seluruh `<link rel="canonical">`, `og:url`, `og:image`, `twitter:image`, dan `AutoRental` JSON-LD memakai domain final HTTPS. — *Catatan:*
- [ ] `sitemap.xml` dan `robots.txt` sudah memperbarui domain final dan dapat diakses publik. — *Catatan:*
- [ ] Hanya ada 1 `<h1>` utama per halaman dan urutan `<h2>`/`<h3>` rapi. — *Catatan:*
- [ ] `<meta name="robots" content="index, follow">` terpasang (tidak ada `noindex` yang tidak sengaja). — *Catatan:*

## 7. Fitur & Pengujian Kualitas (QA)
- [ ] Navigasi desktop, dropdown *Informasi*, dan drawer menu mobile menampilkan serta membuka ke-10 halaman tanpa error. — *Catatan:*
- [ ] Filter kategori & transmisi di `pages/katalog-kendaraan.html` bekerja akurat. — *Catatan:*
- [ ] Selector unit `?unit=...` dan tab di `pages/detail-kendaraan.html` bekerja. — *Catatan:*
- [ ] Kalkulator estimasi di `pages/paket-sewa.html` menghitung harian/mingguan/bulanan dengan benar. — *Catatan:*
- [ ] Checklist dokumen di `pages/syarat-penyewaan.html`, FAQ accordion, dan validasi formulir demo di `pages/panduan-penyewaan.html` berfungsi. — *Catatan:*
- [ ] Lightbox 10 foto dapat dibuka, digeser panah kiri/kanan, dan ditutup tombol `Escape`. — *Catatan:*
- [ ] Diuji di layar desktop, tablet, dan HP tanpa horizontal overflow. — *Catatan:*
- [ ] Console browser bersih dari error JavaScript dan file 404. — *Catatan:*
- [ ] Tidak ada API key, password, atau token privat yang tersimpan di file publik. — *Catatan:*

## 8. Hosting, Domain & Pasca-Rilis
- [ ] SSL/HTTPS aktif dan HTTP diarahkan otomatis ke HTTPS. — *Catatan:*
- [ ] Property Google Search Console diverifikasi & `sitemap.xml` sudah dikirim (opsional oleh pemilik). — *Catatan:*
- [ ] Jika nanti menambahkan Google Analytics / Meta Pixel, ID dipasang dan diuji oleh pemilik. — *Catatan:*
