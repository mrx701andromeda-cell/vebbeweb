# Dokumentasi Teknis — Tara Maheswari (D058)

Situs portofolio pribadi **Tara Maheswari** adalah website statis murni (**HTML5, CSS3, Vanilla JavaScript**) tanpa bundler, tanpa backend, dan tanpa database. Paket akhir dikemas dalam satu folder tingkat atas `TARA_MAHESWARI_WEBSITE/`.

## 1. Struktur File Paket (31 File)

```text
TARA_MAHESWARI_WEBSITE/
├── index.html                           # Beranda Personal (+ JSON-LD Person, 12-foto Lightbox, FAQ)
├── favicon.svg                          # Ikon monogram melingkar "TM"
├── sitemap.xml                          # Peta situs XML untuk 8 URL
├── robots.txt                           # Arahan crawler + tautan sitemap
├── README_PANDUAN_PENGGANTIAN.md        # Panduan ganti konten, foto, kontak & SEO verbatim
├── README_TEKNIS.md                     # Dokumentasi arsitektur & cara deploy
├── CHECKLIST_SEBELUM_PUBLIKASI.md       # Daftar periksa sebelum publikasi
├── KONFIGURASI_DAN_INTEGRASI.md         # Rincian fitur aktif vs frontend-only vs eksternal
├── pages/
│   ├── tentang.html                     # Tentang Saya
│   ├── keahlian.html                    # Keahlian & Kompetensi
│   ├── layanan.html                     # Layanan Profesional & Estimasi Demo
│   ├── portofolio.html                  # Portofolio Proyek (Filter kategori dinamis)
│   ├── detail-studi-kasus.html          # Detail Studi Kasus (?project=...) + Form Inquiry
│   ├── pengalaman.html                  # Pengalaman Kerja (Timeline)
│   └── pendidikan.html                  # Pendidikan, Sertifikasi & #kontak (Maps + Form)
└── assets/
    ├── css/
    │   └── style.css                    # Sistem desain D058 (Ink Black, Warm Ivory, Aged Brass)
    ├── js/
    │   ├── translations.js              # TARA_CONFIG, 6 studi kasus TARA_PROJECTS, kamus ID/EN
    │   └── main.js                      # Logika bilingual, filter, switcher, lightbox, FAQ, form
    ├── icons/
    │   └── tara-mark.svg                # Motif garis lengkung kuningan
    └── images/                          # Tepat 12 foto lokal teroptimasi WebP
        ├── 01-hero-tara-studio.webp
        ├── 02-proyek-identitas-kriya.webp
        ├── 03-proyek-buku-monograf.webp
        ├── 04-proyek-web-arsitektur.webp
        ├── 05-proyek-ruang-galeri.webp
        ├── 06-proses-kurasi-desain.webp
        ├── 07-detail-tipografi-kertas.webp
        ├── 08-detail-jilid-editorial.webp
        ├── 09-detail-sketsa-konsep.webp
        ├── 10-detail-meja-studio.webp
        ├── 11-detail-material-ruang.webp
        └── 12-detail-ekspresi-kreatif.webp
```

## 2. Sistem Desain & Teknologi

- **Palet Warna:** Ink Black (`#181614`, `#2E2A25`, `#5A534A`), Warm Ivory (`#F7F3EA`, `#EFE8DA`, `#FBF9F4`, `#E5DCC9`), Aged Brass (`#9A7B3E`, `#755B26`, `#C8AD72`).
- **Tipografi:** Google Fonts `Cormorant Garamond` (headline serif) & `DM Sans` (body + uppercase label `.folio-label`).
- **CSS Framework Utility:** Tailwind CSS CDN dimuat ringan di `<head>`, sementara seluruh token desain, layout responsif, komponen, dan motif lengkung (`.curve-divider`) didefinisikan di `assets/css/style.css`.
- **Aset Visual:** seluruh 12 foto disimpan lokal dalam format `.webp` untuk waktu muat cepat.

## 3. Fitur Interaktif (Vanilla JS — `assets/js/main.js`)

- **Pengalih Bahasa ID / EN:** tersimpan di `localStorage` (`tara_lang`), default `id`, menyinkronkan teks (`data-i18n`), placeholder, `aria-label`, `alt` gambar, `document.title`, `meta[name="description"]`, pesan WhatsApp, grid portofolio, studi kasus, dan caption Lightbox.
- **Filter Portofolio:** `#portfolioFilterBar` menyaring 6 entri `window.TARA_PROJECTS` secara dinamis (`all`, `identity`, `editorial`, `artdir`, `web`) di `pages/portofolio.html`.
- **Switcher Studi Kasus:** membaca query string `?project=aeterna|monograf|kiln|webstudio|atelier|editorialweb` serta memperbarui URL lewat `history.replaceState` di `pages/detail-studi-kasus.html`.
- **Galeri Lightbox:** 12 foto di `index.html` mendukung pembesaran modal, navigasi tombol *Sebelumnya/Berikutnya*, tombol keyboard `ArrowLeft`/`ArrowRight`/`Escape`, dan klik backdrop.
- **FAQ Accordion:** 4 pertanyaan umum di `index.html#faq`.
- **Drawer Navigasi Mobile:** aktif di bawah breakpoint `1180px`, dikunci dengan `aria-expanded` dan dukungan tombol `Escape`.
- **Formulir Frontend → WhatsApp:** `#projectInquiryForm` (`pages/detail-studi-kasus.html`) dan `#contactForm` (`pages/pendidikan.html#kontak`) memvalidasi field wajib dan panjang digit nomor WhatsApp (minimal 9 digit), lalu membuat tombol draf `https://wa.me/...`.
- **Scroll Reveal & Back to Top:** `IntersectionObserver` ringan yang menghormati `prefers-reduced-motion` dan guard fallback gambar.

## 4. Cara Menjalankan di Lokal

1. Ekstrak `058_Tara_Maheswari_WEBSITE_FINAL.zip` ke komputer Anda.
2. Buka terminal di dalam folder `TARA_MAHESWARI_WEBSITE/` dan jalankan server statis lokal (disarankan agar `localStorage` dan `?project=` bekerja mulus):
   - **Python 3:** `python3 -m http.server 8080`
   - **Node.js:** `npx serve .`
3. Buka `http://localhost:8080` di browser.

## 5. Cara Deploy

Unggah seluruh **isi** folder `TARA_MAHESWARI_WEBSITE/` ke root server statis seperti:
- **Netlify / Cloudflare Pages / Vercel (Static):** drag-and-drop atau deploy tanpa build command (`output directory: .`).
- **Hosting cPanel / Apache / Nginx:** salin isi folder ke `public_html/`.

Pastikan `https://GANTI-DOMAIN-FINAL.com` sudah diganti terlebih dahulu pada seluruh file HTML, `sitemap.xml`, dan `robots.txt`.

## 6. Batasan Teknis

- Tidak ada backend, CMS, database, email server (SMTP), atau payment gateway.
- Bahasa ID/EN bekerja di sisi klien dengan satu URL per halaman (bukan URL terindeks terpisah `/id/` dan `/en/`).
- Google Fonts, Tailwind CSS CDN, dan iframe Google Maps membutuhkan koneksi internet aktif.
