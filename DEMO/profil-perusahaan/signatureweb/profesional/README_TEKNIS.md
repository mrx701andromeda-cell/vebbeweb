# README Teknis — Website Karsa Mandiri

## Ringkasan proyek
Website company profile statis berbasis HTML, CSS, dan JavaScript, dengan halaman terpisah dan dukungan terjemahan Inggris.

## Struktur file aktual
- `assets/`
- `assets/favicon.svg`
- `assets/i18n-en.js`
- `assets/site-config.js`
- `assets/site.js`
- `assets/style.css`
- `detail-layanan.html`
- `galeri.html`
- `index.html`
- `keunggulan.html`
- `klien.html`
- `layanan.html`
- `portofolio.html`
- `profil.html`
- `robots.txt`
- `sertifikasi.html`
- `sitemap.xml`
- `solusi.html`
- `studi-kasus.html`
- `tim.html`

## Fungsi file utama

### Halaman HTML
- `detail-layanan.html`
- `galeri.html`
- `index.html`
- `keunggulan.html`
- `klien.html`
- `layanan.html`
- `portofolio.html`
- `profil.html`
- `sertifikasi.html`
- `solusi.html`
- `studi-kasus.html`
- `tim.html`

Setiap file HTML adalah halaman mandiri. Seluruh halaman perlu diuji setelah perubahan navigasi, konten, dan metadata.

### Aset dan skrip
- `assets/style.css` — stylesheet utama dan aturan tampilan/responsif.
- `assets/site.js` — perilaku situs, navigasi/header/footer, tautan kontak dan interaksi.
- `assets/site-config.js` — objek `window.SITE_CONFIG` yang digunakan untuk nama brand, kontak, alamat, jam, pesan WhatsApp, dan media sosial.
- `assets/i18n-en.js` — kamus terjemahan bahasa Inggris.
- `assets/favicon.svg` — ikon tab browser.
- `robots.txt` — aturan crawling.
- `sitemap.xml` — daftar URL untuk mesin pencari.

## Cara mengubah data bisnis
Edit `assets/site-config.js` untuk data yang tersedia di `window.SITE_CONFIG`. Komentar file menyebutkan bahwa file ini dihasilkan dari `config/site.json` oleh `build.py`, tetapi kedua file sumber tersebut tidak ada di ZIP. Untuk paket ZIP ini, perubahan langsung pada `assets/site-config.js` adalah jalur yang tersedia. Simpan salinan cadangan sebelum mengedit.

Properti konfigurasi yang terlihat:
- `name`, `legalName`, `tagline`, `logoLetter`
- `footerSince`, `footerAbout`, `footerDemoNote`, `copyrightYear`
- `phone`, `phoneIntl`, `whatsapp`, `email`, `hours`
- `waMessage`, `waMessageEn`, `addressFull`
- `socials`
- `i18nExtra`

## Bahasa
`assets/i18n-en.js` menyimpan pemetaan teks Indonesia ke Inggris. `assets/site.js` dan markup halaman menangani penerapan bahasa. Saat teks Indonesia diubah, periksa dan perbarui padanan Inggrisnya. Uji seluruh halaman.

## SEO
Metadata utama ditulis langsung di `<head>` setiap file HTML. `sitemap.xml` dan `robots.txt` berada di root. Ganti domain `.example` sebelum publikasi.

## Menjalankan dan mempublikasikan
Website ini berupa file statis. Untuk pemeriksaan lokal, buka melalui server HTTP lokal sederhana agar path dan perilaku JavaScript diuji seperti saat hosting; hindari mengandalkan `file://` jika ada perilaku browser yang membatasi resource. Upload seluruh isi ZIP ke document root/public directory hosting statis. Setelah domain aktif, pasang SSL/HTTPS dan perbarui seluruh URL absolut.

## Dependensi dan layanan eksternal
- Google Fonts digunakan melalui stylesheet eksternal pada halaman HTML.
- Foto tertentu dimuat dari host eksternal Base44; tinjau izin, ketersediaan, dan ganti bila perlu.
- Tidak ada `package.json`, framework build, atau `build.py` dalam ZIP ini.
- Belum ada bukti konfigurasi GA4/GTM/Meta Pixel atau koneksi Search Console.
- Integrasi formulir harus diperiksa dari implementasi halaman; jangan anggap aktif tanpa endpoint/layanan penerima.

## Batasan
Tidak ada backend/database/admin panel yang terlihat dalam struktur ZIP. Jangan menganggap website memiliki login, CMS, booking, pembayaran, atau penyimpanan formulir kecuali benar-benar ditambahkan dan diuji.
