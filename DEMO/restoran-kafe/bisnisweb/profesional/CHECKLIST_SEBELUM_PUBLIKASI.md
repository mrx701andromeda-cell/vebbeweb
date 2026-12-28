# CHECKLIST SEBELUM PUBLIKASI — Lauk Loka (D062)

Gunakan daftar ini sebelum menyerahkan atau memublikasikan website ke domain produksi pelanggan.

## 1. Branding & Identitas
- [ ] Nama brand, tagline, dan keterangan hak cipta footer sudah sesuai data pelanggan (Catatan: ___)
- [ ] Logo SVG header/footer dan `favicon.svg` sudah diganti bila pelanggan memiliki logo sendiri (Catatan: ___)
- [ ] Warna utama (`--obsidian`, `--alabaster`, `--brass` di `assets/css/style.css`) sudah disetujui pelanggan (Catatan: ___)
- [ ] Tidak ada nama/alamat/kontak contoh (`laukloka.example`, `6281234567890`, `Contoh Ulasan`) yang tersisa bila sudah masuk produksi (Catatan: ___)

## 2. Konten & Data Bisnis Restoran
- [ ] Cerita brand, filosofi, dan tahun perjalanan di `pages/tentang.html` & `translations.js` sudah diverifikasi (Catatan: ___)
- [ ] Daftar menu makanan, deskripsi, harga, dan catatan alergen di `pages/menu-makanan.html` sudah akurat (Catatan: ___)
- [ ] Komposisi, tingkat kepedasan, dan harga tambahan di `pages/detail-menu.html` sudah sesuai dapur asli (Catatan: ___)
- [ ] Daftar minuman serta selisih harga ukuran/suhu di `pages/menu-minuman.html` dan `assets/js/utils.js` sudah sesuai (Catatan: ___)
- [ ] Paket makan, promo musiman, masa berlaku, dan syarat di `pages/paket-promo.html` sudah terbaru (Catatan: ___)
- [ ] Kapasitas 3 area duduk di `pages/suasana-area.html` sudah akurat (Catatan: ___)
- [ ] Daftar fasilitas & jawaban FAQ di `pages/fasilitas.html` dan `index.html` sudah sesuai kondisi lokasi (Catatan: ___)
- [ ] Testimoni contoh di `index.html` sudah diganti dengan ulasan nyata pelanggan (Catatan: ___)
- [ ] Paket & tarif catering di `pages/catering-acara.html` dan `assets/js/main.js` sudah final (Catatan: ___)

## 3. Foto & Aset Visual
- [ ] Seluruh 6 file foto di `assets/images/` sudah ditinjau hak pakainya atau diganti foto asli restoran (Catatan: ___)
- [ ] Jumlah total foto tidak melebihi batas paket (**14 foto** konservatif / konfirmasi pemilik paket bila mengacu 16) (Catatan: ___)
- [ ] Seluruh gambar tampil tajam tanpa broken image dan rasio tidak terpotong aneh (Catatan: ___)
- [ ] Alt text deskriptif pada seluruh `<img>` sudah sesuai isi foto terbaru (Catatan: ___)

## 4. Bilingual (Bahasa Indonesia & Inggris)
- [ ] Semua halaman (10 file HTML) diuji dalam mode `ID` dan `EN` tanpa teks tertinggal (Catatan: ___)
- [ ] Pilihan bahasa tersimpan saat berpindah antarhalaman dan saat reload browser (Catatan: ___)
- [ ] Tidak ada tombol, label navigasi, atau teks kartu yang terpotong pada Bahasa Inggris maupun Indonesia (Catatan: ___)

## 5. Kontak, Formulir & Interaksi
- [ ] Nomor WhatsApp di `assets/js/utils.js` (`DEMO_WA_PHONE`) dan seluruh tautan `wa.me` sudah diganti (Catatan: ___)
- [ ] Email, nomor telepon, alamat, jam buka, dan tautan media sosial di footer sudah akurat (Catatan: ___)
- [ ] Embed Google Maps di `index.html` dan `pages/reservasi.html` sudah mengarah ke titik lokasi asli (Catatan: ___)
- [ ] Formulir reservasi & catering diuji validasinya (input kosong/salah dan input valid) (Catatan: ___)
- [ ] Status non-otomatis formulir dipahami pemilik bisnis (atau sudah dihubungkan ke layanan eksternal bila diminta) (Catatan: ___)
- [ ] Filter menu, tab detail, tab paket, kalkulator minuman, slider testimoni, FAQ accordion, dan Lightbox galeri berjalan lancar (Catatan: ___)

## 6. SEO On-Page & Technical SEO
- [ ] Seluruh placeholder `https://laukloka.example` diganti domain final di 10 file HTML, `sitemap.xml`, dan `robots.txt` (Catatan: ___)
- [ ] `<title>`, `<meta name="description">`, Open Graph, dan Twitter Card unik & relevan di semua 10 halaman (Catatan: ___)
- [ ] `<meta name="robots" content="index, follow">` aktif di seluruh halaman produksi (Catatan: ___)
- [ ] JSON-LD `Restaurant` di `index.html` sudah memakai alamat, telepon, email, dan jam buka asli (Catatan: ___)
- [ ] URL `og:image` dan `twitter:image` dapat diakses publik melalui HTTPS (Catatan: ___)
- [ ] Domain sudah diverifikasi dan `sitemap.xml` sudah dikirim ke Google Search Console (opsional/akun pelanggan) (Catatan: ___)

## 7. Responsivitas, Keamanan, Performa & QA
- [ ] Diuji pada lebar desktop (`1440px`), tablet, dan HP (`390px`) tanpa horizontal overflow (Catatan: ___)
- [ ] Console browser bersih dari error JavaScript dan tidak ada aset 404 (Catatan: ___)
- [ ] Tidak ada API key, password, atau kredensial rahasia di file frontend (Catatan: ___)
- [ ] SSL/HTTPS aktif pada domain produksi dan redirect HTTP → HTTPS berjalan (Catatan: ___)
- [ ] Kebijakan privasi / ketentuan layanan ditinjau pemilik bisnis bila diperlukan (Catatan: ___)
