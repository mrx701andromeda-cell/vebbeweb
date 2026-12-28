# Checklist Sebelum Publikasi — Mira Anindya (D082)

Gunakan daftar periksa ini sebelum mengunggah website ke domain produksi dan menyerahkan proyek kepada pemilik.

## 1. Identitas & Konten Demo
- [ ] Seluruh nama, tagline, biografi, dan nilai kerja sudah sesuai profil asli pemilik.
- [ ] Data demo di `pages/pengalaman.html` (perusahaan, jabatan, tahun) telah diganti dengan riwayat asli.
- [ ] Data demo di `pages/pendidikan.html` (universitas, pelatihan, sertifikasi, penghargaan) telah diganti dengan kredensial terverifikasi.
- [ ] Seluruh 4 proyek di `assets/js/data.js` telah diganti dengan proyek nyata klien (atau ditandai bila konsep pribadi).
- [ ] Catatan *"Data Demo"* / *"Demo Data"* di footer, formulir, dan halaman terkait sudah dibersihkan setelah seluruh data asli masuk.

## 2. Kontak, WhatsApp & Peta
- [ ] Nomor WhatsApp di `assets/js/data.js` dan tautan `wa.me/` di seluruh 8 halaman HTML sudah diganti ke nomor aktif.
- [ ] Alamat email `halo@miraanindya.demo` sudah diganti ke email aktif pemilik.
- [ ] Iframe Google Maps dan tautan peta di `pages/layanan.html` menunjuk ke lokasi asli (atau diganti informasi layanan daring bila tidak ada studio fisik).
- [ ] Handle media sosial (Instagram / LinkedIn) sudah diarahkan ke tautan profil aktif.

## 3. Aset Visual (Tepat 10 Foto)
- [ ] Semua 10 foto di `assets/images/` sudah merupakan foto milik pemilik / berlisensi komersial sah.
- [ ] Foto crop detail `07`–`10` sudah diganti dengan foto proyek/detail asli bila tersedia.
- [ ] Monogram `assets/icons/logo-mark.svg` dan `favicon.svg` sesuai inisial merek pemilik.
- [ ] Tidak ada gambar pecah, kosong, atau melampaui batas maksimal 10 foto paket.

## 4. Bilingual (ID / EN)
- [ ] Seluruh perubahan teks di `assets/js/translations.js` sudah diperbarui untuk kedua bahasa (`id` dan `en`).
- [ ] Pengujian klik `ID` / `EN` di header dan drawer mobile berhasil mengubah teks, `<title>`, meta description, `<select>` formulir, filter, Lightbox, dan studi kasus.
- [ ] Pilihan bahasa bertahan setelah berpindah halaman dan reload.

## 5. SEO & Domain Final
- [ ] Domain placeholder `https://miraanindya.demo` sudah diganti di semua 8 HTML (`canonical`, `og:url`, `og:image`, `twitter:image`, JSON-LD).
- [ ] `sitemap.xml` dan `robots.txt` sudah memakai domain final HTTPS.
- [ ] Setiap halaman memiliki tepat 1 `<h1>`, `<title>` unik, dan `<meta name="description">` unik.
- [ ] Alt text seluruh foto sudah akurat dan deskriptif.
- [ ] Data JSON-LD `Person` di `index.html` sudah sesuai nama, email, kota, dan foto asli (tanpa rating fiktif).

## 6. Pengujian Teknis & Responsivitas
- [ ] Semua 8 halaman dapat dibuka tanpa HTTP 404 atau error pada DevTools Console.
- [ ] Tampilan rapi tanpa horizontal overflow di desktop (`1440px`), tablet (`1024px`), dan HP (`390px`).
- [ ] Filter portofolio, switcher `?project=...`, modal Lightbox (klik + keyboard), accordion FAQ, tombol kembali ke atas, dan validasi formulir bekerja lancar.
- [ ] Formulir diskusi proyek sudah dijelaskan ke pemilik (status demo front-end atau sudah disambungkan ke Formspree/backend).
- [ ] HTTPS aktif dan website telah diuji setelah diunggah ke hosting final.
