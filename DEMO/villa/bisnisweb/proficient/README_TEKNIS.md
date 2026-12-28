# Dokumentasi Teknis — Savana Sembada (D054)

Website statis multipage **Savana Sembada** (Kategori: **Villa** · Paket: **Business Web Proficient**) dibangun dengan HTML5, CSS3, Tailwind CSS CDN, dan JavaScript murni (tanpa framework atau bundler build step).

---

## 1. Struktur Folder Final (`SAVANA_SEMBADA_WEBSITE/`)

```text
SAVANA_SEMBADA_WEBSITE/
├── index.html                        # Halaman Beranda (Hero, Bento, Unit, Paket Band, Galeri 12 Foto, Ulasan, FAQ)
├── favicon.svg                       # Ikon SVG kobalt Savana Sembada
├── sitemap.xml                       # Peta situs XML untuk 8 halaman
├── robots.txt                        # Instruksi crawler & tautan sitemap
├── README_PANDUAN_PENGGANTIAN.md     # Panduan penggantian konten demo & SEO (verbatim)
├── README_TEKNIS.md                  # Dokumentasi teknis ini
├── CHECKLIST_SEBELUM_PUBLIKASI.md    # Checklist QA sebelum go-live
├── KONFIGURASI_DAN_INTEGRASI.md      # Status fitur frontend vs kebutuhan backend/eksternal
├── pages/
│   ├── tentang.html                  # Konsep biophilic & cerita properti
│   ├── tipe-villa.html               # Katalog 4 unit + filter kategori + tabel perbandingan
│   ├── detail-unit.html              # Switcher unit (?unit=lembah|savana|sembada|horizon) + form cek tanggal
│   ├── fasilitas.html                # 6 fasilitas utama + galeri Lightbox fasilitas
│   ├── pengalaman.html               # Aktivitas + kontak + Google Maps embed + form pertanyaan
│   ├── paket.html                    # 3 paket menginap + syarat contoh
│   └── layanan.html                  # 6 layanan tambahan + filter kategori
└── assets/
    ├── css/
    │   └── style.css                 # Design system D054 (Cobalt, Cloud White, Graphite)
    ├── icons/
    │   └── topo-contours.svg         # Motif garis kontur topografi dekoratif
    ├── images/                       # Tepat 12 foto lokal format WebP
    │   ├── 01-hero-villa-savana.webp
    │   ├── 02-villa-satu-kamar.webp
    │   ├── 03-pavilion-keluarga.webp
    │   ├── 04-kolam-taman-organik.webp
    │   ├── 05-dapur-teras-makan.webp
    │   ├── 06-kamar-mandi-terbuka.webp
    │   ├── 07-lengkungan-arsitektur.webp
    │   ├── 08-kolam-privat-kamar.webp
    │   ├── 09-sudut-santai-lembah.webp
    │   ├── 10-daybed-taman-villa.webp
    │   ├── 11-sarapan-teras-privat.webp
    │   └── 12-wastafel-batu-kobalt.webp
    └── js/
        ├── translations.js           # Konfigurasi global, data unit, data layanan, kamus ID/EN
        └── main.js                   # Interaksi UI, bilingual sync, Lightbox, filter, validasi form
```

---

## 2. Sistem Desain & Teknologi

- **Bahasa Visual D054:** *Organic Biophilic Luxury* dengan garis lengkung, whitespace lega, hero terpusat monumental, dan *framed content stages*.
- **Palet Warna (CSS Custom Properties di `assets/css/style.css`):**
  - Cobalt: `#1D4ED8` (`--cobalt`), `#163A9E` (`--cobalt-deep`), `#E9EFFD` (`--cobalt-soft`)
  - Cloud White: `#F6F8FB` (`--cloud`), `#FFFFFF` (`--cloud-pure`), `#EDF2F8` (`--cloud-mist`)
  - Graphite: `#1D232B` (`--graphite`), `#4B5563` (`--graphite-soft`), `#667280` (`--graphite-muted`)
- **Tipografi (Google Fonts):**
  - Heading & Display: `Barlow Condensed` (500, 600, 700)
  - Body & UI: `DM Sans` (400, 500, 600, 700)
- **CSS Utility:** Tailwind CSS via CDN (`https://cdn.tailwindcss.com`) dikombinasikan dengan komponen di `assets/css/style.css`.
- **Aset Grafis:** 12 gambar lokal `.webp` + `assets/icons/topo-contours.svg` + `favicon.svg`.

---

## 3. Cara Menjalankan di Lokal

Karena menggunakan file statis murni, cukup jalankan server statis sederhana di dalam folder `SAVANA_SEMBADA_WEBSITE/`:

```bash
# Menggunakan Python 3
python3 -m http.server 8080

# Atau menggunakan Node.js (npx)
npx serve .
```

Lalu buka `http://localhost:8080` di browser. Disarankan memakai HTTP server lokal (bukan `file://`) agar perilaku `localStorage`, query string `?unit=...`, dan Google Maps embed berjalan optimal.

---

## 4. Cara Deploy ke Hosting Statis

Unggah seluruh **isi** folder `SAVANA_SEMBADA_WEBSITE/` (bukan folder luarnya) ke salah satu layanan berikut:
- **Shared Hosting / cPanel:** Ekstrak ke direktori `public_html/`.
- **Netlify / Vercel / Cloudflare Pages:** Drag & drop folder `SAVANA_SEMBADA_WEBSITE/` atau set *publish directory* ke `.` tanpa build command.
- **GitHub Pages:** Push isi folder ke branch `main` lalu aktifkan Pages dari root `/`.

---

## 5. Keterbatasan Arsitektur Statis

- **Tidak ada backend/database:** Formulir di `pages/detail-unit.html` dan `pages/pengalaman.html` hanya memvalidasi input di browser dan menyiapkan tautan pesan **WhatsApp**. Tidak ada data yang disimpan ke server.
- **Pengalih bahasa berbasis client-side:** Bahasa **ID / EN** disimpan di `localStorage` (`savana_lang`). Tidak tersedia URL terpisah terindeks mesin pencari seperti `/id/` dan `/en/`.
- **Koneksi eksternal yang dibutuhkan:** Google Fonts, Tailwind CSS CDN, Google Maps embed (`iframe`), dan redirect ke `wa.me` saat tamu menekan tombol WhatsApp.
