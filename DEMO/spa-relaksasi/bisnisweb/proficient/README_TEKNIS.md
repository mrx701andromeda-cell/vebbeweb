# Dokumentasi Teknis — Santiara Spa (D060)

Dokumen ini menjelaskan struktur folder aktual, arsitektur frontend statis, fitur interaktif, cara menjalankan secara lokal, opsi deployment, serta batasan teknis paket **`SANTIARA_SPA_WEBSITE/`**.

---

## 1. Struktur Proyek Aktual (`SANTIARA_SPA_WEBSITE/`)

```text
SANTIARA_SPA_WEBSITE/
├── index.html                        # Beranda (Home, Hero, Stats, Bento, Promo, Galeri 12 Foto, Testimoni, FAQ)
├── favicon.svg                       # Ikon tab browser (Monogram S)
├── sitemap.xml                       # Peta situs XML untuk 8 URL halaman
├── robots.txt                        # Instruksi crawler & tautan sitemap
├── README_PANDUAN_PENGGANTIAN.md     # Panduan penggantian konten demo & SEO verbatim
├── README_TEKNIS.md                  # Dokumentasi teknis ini
├── CHECKLIST_SEBELUM_PUBLIKASI.md    # Daftar cek QA pra-peluncuran
├── KONFIGURASI_DAN_INTEGRASI.md      # Status fitur aktif vs frontend-only vs eksternal
├── pages/
│   ├── tentang.html                  # Filosofi, cerita ruang, visi, misi, nilai
│   ├── treatment.html                # Daftar 6 treatment dengan filter kategori & tabel tarif
│   ├── detail-treatment.html         # Detail dinamis (?item=...) + form permintaan jadwal WA
│   ├── paket.html                    # 3 paket perawatan & ketentuan demo
│   ├── terapis.html                  # 4 profil demo terapis & standar higienitas
│   ├── fasilitas.html                # 6 area fasilitas + galeri Lightbox
│   └── pengalaman.html               # 5 langkah ritual + #lokasi (kontak, Google Maps, form pesan)
└── assets/
    ├── css/
    │   └── style.css                 # Design system D060 (Midnight Navy, Pale Blue, Brushed Silver)
    ├── icons/
    │   └── santiara-mark.svg         # Watermark monogram geometris S
    ├── images/                       # Tepat 12 file foto lokal berformat WebP
    │   ├── 01-hero-santiara-sanctuary.webp
    │   ├── 02-ruang-treatment-suite.webp
    │   ├── 03-pijat-aromaterapi.webp
    │   ├── 04-sauna-hydro-lounge.webp
    │   ├── 05-facial-botanical-care.webp
    │   ├── 06-ritual-mandi-bunga.webp
    │   ├── 07-detail-kolam-refleksi.webp
    │   ├── 08-lengkungan-suite-privat.webp
    │   ├── 09-minyak-esensial-pijat.webp
    │   ├── 10-sudut-teh-relaksasi.webp
    │   ├── 11-serum-botanical-silver.webp
    │   └── 12-baskom-batu-kelopak.webp
    └── js/
        ├── translations.js           # Konfigurasi, 6 data treatment, kamus ID/EN
        └── main.js                   # Logika UI, i18n, Lightbox, filter, FAQ, form WA
```

**Total file inti situs:** 8 HTML + 12 WebP + 2 SVG + 1 CSS + 2 JS + 1 XML + 1 TXT + 4 MD = **31 file**.

---

## 2. Stack & Sistem Desain

- **Teknologi:** HTML5 statis murni, CSS3 custom properties (`assets/css/style.css`), JavaScript Vanilla ES6 tanpa bundler/build step.
- **CDN eksternal yang dimuat:**
  - Tailwind CSS CDN (`https://cdn.tailwindcss.com`)
  - Google Fonts: **`Plus Jakarta Sans`** (display/judul) & **`Manrope`** (isi/UI)
  - Google Maps Embed iframe pada `pages/pengalaman.html#lokasi`
- **Identitas visual D060:**
  - Palet utama: **Midnight Navy** (`#0B192C`, `#132844`, `#1D395C`, `#284B76`), **Pale Blue** (`#E6EFF8`, `#D0E1F2`, `#F3F7FC`), **Brushed Silver** (`#C6D0DC`, `#DDE5EE`, `#5D6F85`).
  - Komposisi: *Immersive Color-Field Hero*, lapisan konten bertumpuk (`layer-curve-top`), sudut membulat lembut, serta ritme visual tenang.
  - Tanpa framework SPA, tanpa `node_modules` untuk menjalankan situs akhir.

---

## 3. Fitur Interaktif Utama (`assets/js/main.js`)

- **Pengalih Bahasa ID / EN Persisten:** menyimpan pilihan di `localStorage` dengan kunci `santiara_lang`, menerjemahkan atribut `data-i18n`, `data-i18n-placeholder`, `data-i18n-aria`, `data-i18n-alt`, `<title>`, `<meta name="description">`, pesan WhatsApp, kartu/tabel treatment, halaman detail, dan caption Lightbox.
- **Menu Drawer Mobile:** otomatis tampil di bawah `1140px`, mendukung `aria-expanded`, penutupan tombol `Escape`, serta klik di luar tautan.
- **Filter Treatment & Tabel Tarif (`pages/treatment.html`):** menyaring 6 treatment berdasarkan kategori `all`, `massage`, `body`, `facial`, `ritual`.
- **Switcher Detail Treatment (`pages/detail-treatment.html?item=...`):** membaca query string `?item=balinese|stone|scrub|facial|bath|scalp`, menukar galeri thumbnail, spesifikasi, manfaat, tahapan, catatan, serta pesan WhatsApp dinamis.
- **Lightbox Galeri (`index.html` & `pages/fasilitas.html`):** navigasi klik tombol maupun keyboard (`Escape`, `ArrowLeft`, `ArrowRight`).
- **Accordion FAQ (`index.html#faq`):** hanya satu jawaban terbuka pada satu waktu dengan atribut aksesibilitas `aria-expanded` dan `aria-controls`.
- **Validasi Form Frontend → WhatsApp:** `#treatmentInquiryForm` (`pages/detail-treatment.html`) dan `#spaContactForm` (`pages/pengalaman.html`) memvalidasi isian dan menyusun tautan `https://wa.me/...` tanpa mengirim data ke server.
- **Utilitas:** tombol Back to Top (`#backToTopBtn`), animasi scroll-reveal hemat performa (`.calm-reveal`, menghormati `prefers-reduced-motion`), dan guard fallback jika gambar gagal dimuat.

---

## 4. Cara Menjalankan Lokal

Tidak perlu `npm install`. Cukup jalankan server statis sederhana dari dalam folder `SANTIARA_SPA_WEBSITE/`:

```bash
# Opsi 1 — Python 3
python3 -m http.server 8080

# Opsi 2 — Node.js
npx serve .
```
Lalu buka `http://localhost:8080`. (Membuka langsung `index.html` via `file://` tetap berjalan untuk navigasi dasar, tetapi disarankan melalui HTTP lokal agar `localStorage` dan iframe peta bekerja konsisten.)

---

## 5. Deployment

Unggah seluruh isi folder **`SANTIARA_SPA_WEBSITE/`** (sehingga `index.html` berada di root domain) ke hosting statis pilihan:
- **cPanel / Shared Hosting:** ekstrak ke `public_html/`.
- **Netlify / Vercel / Cloudflare Pages:** upload folder langsung tanpa build command (`Output directory: .`).
- **GitHub Pages:** dorong isi folder ke branch publikasi dan aktifkan HTTPS.

---

## 6. Batasan Teknis (Harap Diperhatikan)

- Tidak terdapat backend, database, sistem booking real-time, payment gateway, login pelanggan, maupun dashboard admin.
- Mode bilingual ID/EN berjalan sisi klien (*client-side*). Situs tidak menyediakan URL terpisah terindeks seperti `/id/` dan `/en/` maupun tag `hreflang`.
- Tailwind CSS CDN dan Google Fonts memerlukan koneksi internet saat situs dibuka di browser pengguna.
- Fitur analitik (GA4/Meta Pixel) tidak dipasang secara bawaan dan dapat ditambahkan sendiri oleh pemilik jika diperlukan.
