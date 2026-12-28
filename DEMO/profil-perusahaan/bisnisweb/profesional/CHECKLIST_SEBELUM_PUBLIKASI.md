# Checklist Sebelum Publikasi — Citra Karya Website

Gunakan daftar periksa ini sebelum mengunggah website ke domain produksi.

## 1. Branding & Identitas
- [ ] Nama brand, nama legal perusahaan, dan tagline sudah sesuai data resmi pelanggan. | Catatan:
- [ ] Logo monogram SVG header/footer dan `favicon.svg` sudah diganti (jika klien memiliki logo sendiri). | Catatan:
- [ ] Palet warna (`--accent-plum`, `--accent-rose`, `--bg-canvas`) di `assets/css/style.css` sudah disetujui. | Catatan:
- [ ] Tidak ada kata `demo`, `contoh`, `citrakarya-demo.id`, atau nama klien fiktif yang tertinggal di teks maupun footer. | Catatan:

## 2. Konten & Data Khusus Profil Perusahaan
- [ ] Seluruh teks di 10 halaman (ID & EN) sudah dibaca ulang dan disetujui. | Catatan:
- [ ] Sejarah, visi, misi, nilai, dan timeline (`pages/profil-sejarah.html`) sesuai fakta perusahaan. | Catatan:
- [ ] Daftar nama, jabatan, dan foto tim (`pages/tim-manajemen.html`) sesuai struktur asli. | Catatan:
- [ ] Klaim angka (tahun pengalaman, jumlah proyek, tingkat kepuasan, tolok ukur akustik/cahaya) sudah diverifikasi. | Catatan:
- [ ] Testimoni dan nama perusahaan klien/mitra sudah mendapat izin publikasi. | Catatan:
- [ ] Tidak ada klaim sertifikasi palsu (ISO, WELL, dll.) yang belum dimiliki klien. | Catatan:

## 3. Aset Visual (Tepat 14 File)
- [ ] Seluruh 6 foto utama (`ck-01` s.d. `ck-06`) sudah diganti dengan foto asli klien atau aset berlisensi sah. | Catatan:
- [ ] Seluruh 8 diagram/plate (`ck-07` s.d. `ck-14`) sudah diperiksa teks/labelnya. | Catatan:
- [ ] Tidak ada gambar pecah, rasio gepeng, atau tautan gambar rusak (`404`). | Catatan:
- [ ] Seluruh teks `alt` gambar di `translations.js` dan HTML sudah menggambarkan gambar final. | Catatan:

## 4. Kontak, WhatsApp, Maps & Formulir
- [ ] Nomor WhatsApp `6281234567890` sudah diganti di semua 10 HTML dan `assets/js/main.js`. | Catatan:
- [ ] Email `halo@citrakarya-demo.id`, alamat, dan jam operasional sudah diperbarui di semua halaman. | Catatan:
- [ ] Embed Google Maps di `pages/klien-mitra.html` mengarah ke lokasi kantor asli. | Catatan:
- [ ] Tautan Instagram, LinkedIn, YouTube di footer mengarah ke akun resmi. | Catatan:
- [ ] Formulir kontak `#ck-contact-form` sudah diintegrasikan ke endpoint pengiriman email/backend **atau** catatan demo dihapus hanya setelah integrasi aktif. | Catatan:

## 5. Bilingual (ID / EN)
- [ ] Switcher `ID` / `EN` diuji di seluruh 10 halaman. | Catatan:
- [ ] Pilihan bahasa tetap tersimpan saat berpindah halaman dan reload browser. | Catatan:
- [ ] Tidak ada label, tombol, pesan error form, atau caption lightbox yang tertinggal dalam bahasa lain. | Catatan:

## 6. SEO On-Page & Technical SEO
- [ ] `<title>` unik dan deskriptif di semua 10 file HTML (dan di `translations.js`). | Catatan:
- [ ] `<meta name="description">` unik di semua 10 file HTML. | Catatan:
- [ ] Seluruh placeholder `GANTI_DENGAN_DOMAIN_FINAL` sudah diganti di 10 HTML, `sitemap.xml`, dan `robots.txt`. | Catatan:
- [ ] `<meta name="robots" content="index, follow">` terpasang dengan benar (tidak ada `noindex` tak sengaja). | Catatan:
- [ ] Metadata Open Graph (`og:*`) dan Twitter Card (`twitter:*`) menggunakan URL gambar yang bisa diakses publik. | Catatan:
- [ ] Structured data JSON-LD divalidasi dengan Schema Markup Validator / Rich Results Test. | Catatan:
- [ ] Hanya ada satu tag `<h1>` utama per halaman. | Catatan:
- [ ] Domain terverifikasi di Google Search Console dan `sitemap.xml` sudah dikirim (bila dimiliki pelanggan). | Catatan:

## 7. Keamanan, Performa & QA Lintas Perangkat
- [ ] SSL/HTTPS aktif di hosting dan HTTP diarahkan otomatis ke HTTPS. | Catatan:
- [ ] Tidak ada API key, password, atau kredensial rahasia di file HTML/CSS/JS publik. | Catatan:
- [ ] Seluruh 10 halaman diuji pada desktop (1440px), tablet (768px), dan mobile (390px) tanpa horizontal overflow. | Catatan:
- [ ] Console browser bebas error JavaScript dan bebas permintaan file `404`. | Catatan:
- [ ] Semua fitur interaktif diuji: dropdown, drawer mobile, lightbox, filter, tab, slider, accordion, form, back-to-top. | Catatan:
- [ ] Folder ZIP bersih (tidak ada file sementara, `.DS_Store`, atau `node_modules`). | Catatan:
