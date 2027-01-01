# Checklist Sebelum Publikasi — Naya Larasati (D106)

Gunakan daftar periksa ini sebelum meluncurkan website ke domain produksi:

## Identitas & Konten
- [ ] Seluruh nama, bio, riwayat pengalaman, pendidikan, sertifikasi, dan klien demo sudah diganti dengan data asli.
- [ ] Nomor WhatsApp demo `6281201062026` dan tampilan `+62 812-0106-2026 (Demo)` sudah diganti.
- [ ] Email `halo@nayalarasati-demo.example` dan alamat `Jl. Kemang Raya No. 14...` sudah diganti.
- [ ] Tautan Instagram, LinkedIn, dan Behance di footer 12 halaman sudah diarahkan ke profil resmi.
- [ ] Testimoni demo di `pages/testimoni.html` sudah diganti dengan ulasan klien nyata (dengan izin).
- [ ] Catatan `(Demo)` dan banner simulasi frontend sudah diperbarui bila formulir telah dihubungkan ke backend nyata.

## Bahasa & Foto
- [ ] Semua perubahan teks bahasa Indonesia juga telah disinkronkan di `assets/js/translations.js` (objek `id` dan `en`).
- [ ] Uji toggle `ID` ↔ `EN` di beberapa halaman dan pastikan tidak ada teks yang masih tercampur bahasa atau terpotong.
- [ ] Seluruh 18 foto `.webp` di `assets/images/` sudah menggunakan dokumentasi/karya asli (resolusi tajam, tanpa watermark).

## SEO & File Teknis
- [ ] Semua kemunculan `https://nayalarasati-demo.example` telah diganti dengan domain HTTPS produksi pada 12 HTML, `sitemap.xml`, dan `robots.txt`.
- [ ] `<title>`, `<meta name="description">`, `og:title`, `og:description`, `og:image`, `twitter:*`, dan `JSON-LD` sudah diverifikasi di tiap file HTML.
- [ ] `sitemap.xml` sudah disubmit ke Google Search Console setelah website aktif.
- [ ] Favicon `favicon.svg` tampil benar di tab browser.

## Pengujian Perangkat & Browser
- [ ] Desktop (`1280px` / `1440px`): header pil, dropdown 4 grup, animasi stempel SVG, dan semua grid sejajar rapi.
- [ ] Tablet (`768px`): navigasi, kartu, dan foto tetap proporsional tanpa scroll horizontal.
- [ ] HP (`390px`): tombol menu mobile membuka drawer sisi kanan dengan nyaman, tombol WhatsApp tidak menutupi konten penting.
- [ ] Filter proyek (`pages/portofolio.html`), tab studi kasus (`pages/studi-kasus.html`), lightbox 18 foto (`pages/galeri.html`), slider & accordion FAQ (`pages/testimoni.html`), serta form brief demo diuji berfungsi tanpa error di DevTools Console.
