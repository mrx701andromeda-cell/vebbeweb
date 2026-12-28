# Checklist Sebelum Publikasi — Bima Santosa (D070)

Gunakan daftar centang ini sebelum menyerahkan website kepada pelanggan atau mempublikasikannya ke domain final.

## 1. Identitas & Branding
- [ ] Nama brand demo **Bima Santosa** telah diganti (bila digunakan untuk pelanggan berbeda) di seluruh 10 file HTML, `translations.js`, `favicon.svg`, `sitemap.xml`, dan `robots.txt`.
- [ ] Logo monogram (`favicon.svg` & `#pic-brand-mark` di `assets/js/main.js`) sudah sesuai identitas pelanggan.
- [ ] Warna utama (`--bg-canvas`, `--bg-olive`, `--accent-terracotta`) di `assets/css/style.css` sudah diverifikasi kontrasnya (minimal WCAG AA 4.5:1).

## 2. Konten & Klaim Portofolio
- [ ] Seluruh label `(Demo)` / `(Contoh)` / `(Sample)` pada metrik, proyek, testimoni, pengalaman, pendidikan, dan daftar klien telah diganti fakta nyata pelanggan.
- [ ] Teks biografi, deskripsi layanan, estimasi harga/durasi, studi kasus, dan FAQ sudah diperiksa ejaan serta konsistensinya.
- [ ] Tidak ada placeholder seperti `halo@bimasantosa.example` atau `bimasantosa.example` yang tertinggal.

## 3. Foto, Alt Text & Aset Visual
- [ ] Seluruh 14 gambar di `assets/images/` telah diganti/diverifikasi hak pakainya (catatan: file `07`–`14` adalah crop/detail dari 6 foto utama).
- [ ] Semua gambar tampil tajam tanpa broken image di seluruh 10 halaman.
- [ ] Atribut `alt` pada setiap tag `<img>` akurat dan deskriptif.
- [ ] Jumlah total foto tidak melebihi batas paket (14 foto konservatif).

## 4. Dwibahasa (ID / EN)
- [ ] Setiap halaman diuji dalam mode Bahasa Indonesia (`ID`) dan Bahasa Inggris (`EN`).
- [ ] Tidak ada teks yang tertinggal dalam bahasa berbeda ketika switch diganti.
- [ ] Pilihan bahasa tetap tersimpan saat berpindah antarhalaman maupun di-refresh.
- [ ] Tidak ada teks tombol/menu yang meluber atau terpotong saat menggunakan teks Bahasa Inggris.

## 5. Kontak, Formulir & Interaksi
- [ ] Nomor WhatsApp `6281234567890` sudah diganti di `assets/js/main.js` dan seluruh tautan `wa.me` di 10 halaman HTML.
- [ ] Email, Instagram, LinkedIn, jam operasional, dan alamat pada footer & `pages/klien.html` sudah asli.
- [ ] Embed Google Maps pada `pages/klien.html` sudah menunjuk ke lokasi sebenarnya.
- [ ] Formulir `#inquiry-form` sudah diintegrasikan ke backend/Formspree (atau catatan demo dipertahankan bila belum diaktifkan).
- [ ] Seluruh interaksi diuji: navigasi desktop & mobile drawer, filter portofolio, tab keahlian/studi kasus/proses, slider testimoni, FAQ accordion, Lightbox (`ESC` & panah), tombol Back to Top, dan cetak CV.

## 6. SEO On-Page & Technical SEO
- [ ] `<title>` dan `<meta name="description">` unik di semua 10 halaman HTML.
- [ ] `<link rel="canonical">`, `og:url`, `og:image`, `twitter:image`, dan JSON-LD sudah menggunakan domain final HTTPS.
- [ ] `sitemap.xml` dan `robots.txt` sudah diperbarui ke domain final dan siap dikirim ke Google Search Console.
- [ ] Tidak ada halaman produksi yang tidak sengaja menggunakan `noindex`.

## 7. Performa, Keamanan & Responsivitas
- [ ] Tampilan diuji rapi tanpa horizontal overflow pada Desktop (1440px), Tablet (768px), dan Ponsel (390px).
- [ ] Console browser bebas error JavaScript / 404 aset.
- [ ] HTTPS / SSL aktif pada hosting final.
- [ ] Tidak ada API key, password, atau kredensial rahasia di file frontend publik.

| Bagian | Tanggal Periksa | Diperiksa Oleh | Catatan / Tindak Lanjut |
|---|---|---|---|
| Branding & Konten | | | |
| Kontak & Formulir | | | |
| SEO & Domain | | | |
| QA Responsif & Browser | | | |
