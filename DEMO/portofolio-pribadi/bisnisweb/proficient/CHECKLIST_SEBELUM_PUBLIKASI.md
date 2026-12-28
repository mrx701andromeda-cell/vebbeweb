# Checklist Sebelum Publikasi — Tara Maheswari (D058)

Gunakan daftar periksa ini sebelum mengunggah paket `TARA_MAHESWARI_WEBSITE/` ke domain produksi.

## A. Data Identitas & Kontak
- [ ] Ganti `brandName`, `whatsappNumber`, `emailDemo`, dan `phoneDisplay` pada `assets/js/translations.js` (`window.TARA_CONFIG`).
- [ ] Ganti seluruh tautan fallback `https://wa.me/6281394005812` dan teks `+62 813-9400-5812` di 8 file HTML.
- [ ] Ganti email `halo@taramaheswari-demo.id` dan alamat studio `Jl. Progo No. 22, Citarum, Bandung 40115` di footer 8 HTML, `pages/pendidikan.html`, dan JSON-LD `index.html`.
- [ ] Ganti jam kerja demo sesuai jadwal operasional asli.
- [ ] Ganti tautan Instagram, LinkedIn, dan Behance di footer 8 HTML serta properti `sameAs` pada JSON-LD `index.html`.

## B. Konten Portofolio, Karier & Legalitas
- [ ] Ganti seluruh 6 proyek demo di `window.TARA_PROJECTS` (`aeterna`, `monograf`, `kiln`, `webstudio`, `atelier`, `editorialweb`) dalam bahasa `id` dan `en`.
- [ ] Ganti metrik pengalaman (`9+ Thn`, `42+`), testimoni klien (`rev1`–`rev3`), estimasi tarif (`svc1`–`svc3`), riwayat kerja (`exp1`–`exp4`), pendidikan (`edu1`–`edu3`), dan penghargaan (`aw1`–`aw3`).
- [ ] Hapus label `(Demo)` / `(Contoh)` setelah seluruh data diganti dengan data resmi yang terverifikasi.
- [ ] Pastikan seluruh 12 foto WebP di `assets/images/` adalah foto resmi dengan hak guna yang sah dan nama file tetap sesuai (`01-...` s.d. `12-...`).
- [ ] Periksa dan ganti titik lokasi peta Google Maps pada `pages/pendidikan.html#kontak`.

## C. SEO, Domain & Indexing
- [ ] Ganti seluruh placeholder **`https://GANTI-DOMAIN-FINAL.com`** di:
  - [ ] 8 file HTML (`canonical`, `og:url`, `og:image`, `twitter:image`)
  - [ ] `index.html` (`Person` JSON-LD: `url`, `image`)
  - [ ] `sitemap.xml` (8 URL)
  - [ ] `robots.txt` (`Sitemap:`)
- [ ] Perbarui `<title>`, `description`, `og:*`, dan `twitter:*` di 8 file HTML serta sinkronkan kunci `meta.*` (`id` & `en`) di `assets/js/translations.js`.
- [ ] Validasi JSON-LD `Person` pada Schema Markup Validator / Google Rich Results Test.
- [ ] Kirim `sitemap.xml` ke Google Search Console setelah website aktif menggunakan HTTPS.

## D. Uji Fungsional & Responsivitas
- [ ] Uji navigasi 8 halaman (desktop header & mobile drawer `< 1180px`).
- [ ] Uji tombol bahasa **ID / EN** dan refresh halaman (memastikan pilihan tersimpan di `localStorage`).
- [ ] Uji filter portofolio (`Semua`, `Identitas Brand`, `Editorial`, `Pengarahan Seni`, `Web & UI`) di `pages/portofolio.html`.
- [ ] Uji switcher 6 studi kasus dan thumbnail galeri di `pages/detail-studi-kasus.html`.
- [ ] Uji Lightbox 12 foto di `index.html` (klik, *Sebelumnya/Berikutnya*, panah keyboard, `Escape`).
- [ ] Uji FAQ accordion di `index.html#faq`.
- [ ] Uji validasi kosong, validasi nomor HP pendek, dan tombol draf WhatsApp pada `#projectInquiryForm` dan `#contactForm`.
- [ ] Uji tampilan di layar HP (~375px), tablet (~768px), dan desktop (~1440px) tanpa overflow horizontal.
