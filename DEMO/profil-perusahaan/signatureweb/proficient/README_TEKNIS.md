# Dokumentasi Teknis — Teras Kreasi (D085)

## Arsitektur Proyek
Website ini adalah **situs statis murni** (*HTML5 + CSS3 + Vanilla JavaScript ES5/ES6*) tanpa framework runtime, tanpa proses build wajib, dan tanpa database. Seluruh path aset bersifat relatif (`assets/...` pada `index.html`, `../assets/...` pada `pages/*.html`) sehingga aman dipindahkan ke komputer atau hosting mana pun.

## Fungsi File Utama
- **`index.html`**: Halaman beranda (full-bleed hero, metrik, gambaran perusahaan, nilai merek, layanan, keunggulan, sorotan proyek, slider testimoni, CTA).
- **`pages/profil-sejarah.html`**: Profil latar belakang, visi-misi, lini masa perjalanan, dan halaman studio.
- **`pages/tim-manajemen.html`**: Potret pimpinan, budaya kerja mingguan, dan struktur tanggung jawab inti.
- **`pages/layanan-utama.html`**: Tab interaktif 3 kelompok layanan & penyajian 3 skema paket kerja sama (ilustratif).
- **`pages/detail-layanan.html`**: Alur kerja 5 tahap, persyaratan awal klien, dan daftar keluaran dokumen.
- **`pages/solusi-industri.html`**: Filter sektor usaha (Perhotelan, Kuliner, Budaya & Ritel, Hunian & Kerja).
- **`pages/keunggulan-standar.html`**: Prosedur mutu 4 pilar dan komitmen pelayanan komunikasi.
- **`pages/portofolio-proyek.html`**: Filter kategori proyek + galeri Lightbox layar penuh (mendukung tombol panah keyboard & `Escape`).
- **`pages/studi-kasus.html`**: Tab interaktif 3 studi kasus lengkap (masalah, pendekatan, hasil ilustratif).
- **`pages/klien-mitra.html`**: Daftar klien & mitra, akordeon FAQ, embed peta lokasi, serta formulir konsultasi demo.
- **`assets/css/style.css`**: Sistem desain terpusat berbasis CSS Custom Properties (`:root`), layout responsif desktop/tablet/HP (`1080px`, `860px`, `620px`), `prefers-reduced-motion`, dan `:focus-visible`.
- **`assets/js/translations.js`**: Objek global `window.TK_TRANSLATIONS` berisi pasangan `id` dan `en` (411 kunci masing-masing).
- **`assets/js/main.js`**: Mengatur penggantian bahasa persisten (`localStorage`), dropdown & drawer seluler, status link aktif, scroll reveal (`IntersectionObserver`), tab, filter, slider testimoni, akordeon FAQ, modal Lightbox, validasi form demo, tombol WhatsApp dinamis, dan tombol kembali ke atas.
- **`favicon.svg`**: Ikon tab browser berformat SVG ringan.
- **`sitemap.xml` & `robots.txt`**: Berkas Technical SEO dasar untuk pengindeksan mesin pencari.

## Dependensi Eksternal
- **Google Fonts**: `Fraunces` (display serif) dan `Plus Jakarta Sans` (body sans-serif). Jika tidak ada koneksi internet, browser otomatis beralih ke fallback sistem (`Georgia` & `sans-serif`).
- **OpenStreetMap Embed (`<iframe>`)**: Digunakan pada `pages/klien-mitra.html` agar peta dapat langsung tampil tanpa API key berbayar. Dapat diganti dengan kode embed Google Maps resmi milik pelanggan.

## Cara Publikasi (Deployment)
1. Pastikan seluruh data demo, 14 foto, domain `sitemap.xml`, `robots.txt`, canonical, OG URL, dan JSON-LD telah diperbarui.
2. Unggah **seluruh isi folder** `TerasKreasi_WEBSITE/` ke direktori root publik hosting (`public_html/`, Netlify, Vercel Static, Cloudflare Pages, atau cPanel).
3. Pastikan sertifikat SSL/HTTPS aktif dan arahkan HTTP ke HTTPS melalui pengaturan hosting.

## Batasan Teknis yang Diketahui
- Penggantian bahasa `ID / EN` berlangsung di sisi klien pada URL yang sama (bukan sub-folder `/en/`), sehingga mesin pencari mengindeks versi default Bahasa Indonesia pada HTML statis.
- Formulir konsultasi bersifat frontend-only dan belum mengirimkan data ke email atau database tanpa layanan eksternal.
