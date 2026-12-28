# README_TEKNIS.md

Penjelasan teknis file demi file untuk website **Loka Properti** (paket D055).
Tidak ada proses build, tidak ada dependensi Node, tidak ada framework.

---

## 1. Peta struktur aktual

```text
Loka_Properti_WEBSITE/
├── index.html                       # 01 Beranda
├── pages/
│   ├── profil-agen.html             # 02 Profil Agen
│   ├── katalog.html                 # 03 Katalog
│   ├── detail-properti.html         # 04 Detail Properti
│   ├── proyek-kawasan.html          # 05 Proyek & Kawasan
│   ├── tipe-unit.html               # 06 Tipe & Denah
│   ├── fasilitas.html               # 07 Fasilitas & Lingkungan
│   └── skema-pembelian.html         # 08 Skema Pembelian
├── assets/
│   ├── css/
│   │   ├── style.css                # 24 blok: token, reset, komponen global
│   │   └── pages.css                # komponen khusus halaman
│   ├── js/
│   │   ├── translations.js          # window.LOKA_I18N + window.LOKA_META
│   │   └── main.js                  # seluruh perilaku situs
│   └── images/
│       ├── hero-rumah.webp          # 1
│       ├── ruang-tamu.webp          # 2
│       ├── udara-kawasan.webp       # 3
│       ├── cluster.webp             # 4
│       ├── apartemen.webp           # 5
│       ├── ruko.webp                # 6
│       ├── dapur.webp               # 7
│       ├── kantor-agen.webp         # 8
│       ├── denah.webp               # 9
│       ├── kolam-clubhouse.webp     # 10
│       ├── taman-pergola.webp       # 11
│       └── tanah.webp               # 12
├── sitemap.xml                      # 8 URL
├── robots.txt
├── favicon.svg
└── 5 file dokumentasi Markdown
```

Total: **8 file HTML**, 2 file CSS, 2 file JS, 12 foto, 4 file SEO/pendukung, 5 dokumen.

---

## 2. Fungsi setiap halaman HTML

| File | Peran | Bagian utama (urutan) |
| --- | --- | --- |
| `index.html` | Beranda | topbar → header → menu seluler → hero (2 panel arch) → ticker → 4 jenis properti → bento 7 sel → 3 listing → 3 testimoni → CTA band → footer → tombol melayang |
| `pages/profil-agen.html` | Profil | page hero + breadcrumb → cerita (split) + 4 kredensial → visi/misi 4 kartu → timeline 4 → 6 layanan → tim 3 + tabel kredensial → CTA band |
| `pages/katalog.html` | Katalog | page hero → filter jenis → filter lokasi + penghitung → 8 kartu unit → keadaan kosong → catatan demo → CTA band |
| `pages/detail-properti.html` | Detail | page hero → media + 3 thumbnail + kotak harga/status + 4 poin → tabel 10 baris spesifikasi → tautan peta → unit lain → CTA band |
| `pages/proyek-kawasan.html` | Proyek | page hero → 3 kartu proyek → konsep kawasan (split) + 4 butir → tabel progres 3 baris → CTA band |
| `pages/tipe-unit.html` | Tipe | page hero → 3 kartu tipe → tabel perbandingan → denah (split) → CTA band |
| `pages/fasilitas.html` | Fasilitas | page hero → 6 kartu fasilitas → tabel akses 5 baris → galeri 9 foto → CTA band → **lightbox** |
| `pages/skema-pembelian.html` | Skema | page hero → 3 kartu skema → tabel simulasi KPR → tabel biaya → FAQ 6 item → bagian `#kontak` (info + sosial + peta + formulir) |

Setiap file HTML bersifat mandiri: berisi `<head>` dengan metadata sendiri, sprite ikon SVG, header, menu seluler, footer, dan tombol melayang. Duplikasi ini disengaja agar setiap halaman dapat dibuka langsung tanpa server dan tanpa komponen bersama.

**Path relatif** — perhatikan perbedaan ini saat menyalin markup antarhalaman:

- `index.html` memakai `assets/...`, `pages/...`, `favicon.svg`
- file di `pages/` memakai `../assets/...`, `../index.html`, `../favicon.svg`

---

## 3. `assets/css/style.css`

Satu file, terbagi dalam 24 blok berkomentar:

| Blok | Isi |
| --- | --- |
| 1 | Token warna & tipografi (`:root`) — ubah palet di sini |
| 2–3 | Reset, tipografi dasar, kontainer, padding section |
| 4–5 | Skala tipografi (`.h1`–`.h3`, `.lead`, `.eyebrow`), tombol (`.btn` dan varian) |
| 6–7 | Topbar, header sticky, wordmark, navigasi desktop (8 menu), pengalih bahasa, hamburger, menu seluler |
| 8–10 | Hero + panel arch, ticker diagonal, kepala section |
| 11–14 | Bento Grid, kartu properti, testimoni, CTA band |
| 15–17 | Page hero + breadcrumb, split/visi/timeline/tim, galeri + lightbox |
| 18–20 | Kartu layanan, filter/chip, tabel data, kartu harga, FAQ, halaman kontak, formulir, peta |
| 21–22 | Footer, tombol melayang |
| 23–24 | Animasi reveal, dukungan `prefers-reduced-motion`, utilitas (`.ico--xs`, `.ico--sm`, `.mt-4/6/8`, `.sr-only`), gaya cetak |

Variabel penting:

```css
--navy: #0a1a2a;      /* latar gelap utama */
--pale: #dce9f5;      /* teks di atas navy, tombol terang */
--silver-2: #6f7d8c;  /* teks sekunder */
--paper: #f5f8fa;     /* latar halaman */
--arch: 50% 50% 4px 4px / 30% 30% 4px 4px;  /* motif arch */
--r: 8px;             /* radius komponen */
```

Navigasi memuat 8 menu, sehingga ukuran huruf dan padding `.nav__link` dibuat lebih rapat dan menu disembunyikan di bawah 1180 px (diganti tombol hamburger).

---

## 4. `assets/css/pages.css`

Komponen khusus halaman, dimuat setelah `style.css`:

| Bagian | Kelas |
| --- | --- |
| Katalog | `.kat-toolbar`, `.kat-grid` |
| Detail properti | `.det-grid`, `.det-media`, `.det-thumbs`, `.det-price-box`, `.det-status`, `.det-actions`, `.hl-list` |
| Proyek & kawasan | `.proj-grid`, `.proj-card`, `.concept-list` |
| Tipe unit | `.type-grid`, `.type-card` |
| Fasilitas | `.facility-grid`, `.facility-card` |
| Skema pembelian | `.sim-note`, `.fee-table` |

---

## 5. `assets/js/translations.js`

Dua objek global, dimuat **sebelum** `main.js`:

1. **`window.LOKA_I18N`** — kamus `"kunci": ["Indonesia", "English"]`, ± 300 kunci, dikelompokkan per awalan: `ui.`, `nav.`, `foot.`, `ct.`, `wa.`, `spec.`, `home.`, `prof.`, `kat.`, `det.`, `proj.`, `tipe.`, `fas.`, `skema.`, `faq.`, `ct2.`, `form.`.
2. **`window.LOKA_META`** — judul tab dan meta description per nama file halaman, per bahasa:

```js
"katalog.html": {
  id: { title: "...", desc: "..." },
  en: { title: "...", desc: "..." }
},
```

Kunci objek adalah **nama file** (`index.html`, `katalog.html`, …), bukan path penuh, karena `main.js` mendeteksinya dari `location.pathname`.

---

## 6. `assets/js/main.js`

Satu IIFE, tanpa dependensi. Struktur:

1. **`WA_NUMBER`** — satu-satunya tempat nomor WhatsApp (format internasional tanpa `+`).
2. **`applyLang(lang, persist)`** — menulis ulang `[data-i18n]`, `[data-i18n-html]`, `[data-i18n-placeholder]`, `[data-i18n-aria]`, `<html lang>`, `<title>`, meta description, status tombol bahasa, tautan WhatsApp, dan penghitung filter.
3. **`buildWaLinks()`** — menyusun `href="https://wa.me/<nomor>?text=<pesan>"` untuk setiap elemen `[data-wa]`, mengikuti bahasa aktif.
4. **`initHeader()`** — bayangan header saat digulir, buka/tutup menu seluler, Escape, tombol kembali ke atas.
5. **`initReveal()`** — `IntersectionObserver` untuk `[data-reveal]`; menambahkan kelas `js-ready` ke `<html>`.
6. **`initFaq()`** — accordion satu-panel-terbuka memakai `aria-expanded` dan `max-height`.
7. **`initLightbox()`** — galeri `[data-gallery]` → `#lightbox`, navigasi panah, Escape, klik latar, penghitung foto.
8. **`initFilter()`** — filter dua dimensi pada `#catalog` (atribut `data-type` dan `data-loc`), memakai `hidden` + penghitung.
9. **`initForm()`** — validasi `#contactForm`, pesan galat per kolom, ringkasan hasil di browser.
10. **`init()`** — menjalankan semuanya, membaca `localStorage["loka-lang"]`, memasang tombol bahasa.

Atribut data yang dipakai:

| Atribut | Arti |
| --- | --- |
| `data-i18n` | Ganti `textContent` |
| `data-i18n-html` | Ganti `innerHTML` (boleh berisi tag) |
| `data-i18n-placeholder` | Ganti `placeholder` |
| `data-i18n-aria` | Ganti `aria-label` |
| `data-wa="kunci"` | Bangun tautan WhatsApp dengan pesan `wa.kunci` |
| `data-reveal` | Elemen ikut animasi muncul |
| `data-type` / `data-loc` | Nilai filter pada kartu katalog |
| `data-filter-type` / `data-filter-loc` | Tombol filter; nilai `all` menampilkan semua |
| `data-gallery` | Item galeri yang membuka lightbox |
| `data-lb` | Tombol lightbox: `prev`, `next`, `close` |

---

## 7. Lokasi konten

| Jenis konten | Lokasi |
| --- | --- |
| Teks dua bahasa | `assets/js/translations.js` → `LOKA_I18N` |
| Metadata dua bahasa | `assets/js/translations.js` → `LOKA_META` |
| Metadata statis per halaman (canonical, OG, Twitter) | `<head>` masing-masing file HTML |
| Foto | `assets/images/*.webp`, dirujuk dari HTML |
| Ikon | Sprite `<symbol>` inline di awal `<body>` setiap file HTML |
| Warna | `assets/css/style.css` blok 1 |
| Nomor WhatsApp | `assets/js/main.js` → `WA_NUMBER` |
| Alamat peta | `pages/skema-pembelian.html` → `iframe[src]` dan tautan "Buka di Google Maps" |

Menambah ikon baru: tambahkan `<symbol id="i-nama" viewBox="0 0 24 24">…</symbol>` di sprite halaman terkait, lalu panggil dengan `<svg class="ico"><use href="#i-nama"/></svg>`. Sprite bersifat per halaman.

---

## 8. Teknologi dan cara pakai

| Teknologi | Sumber | Catatan |
| --- | --- | --- |
| HTML5 | — | Semantik: `header`, `main`, `section`, `nav`, `article`, `figure`, `footer` |
| CSS3 | lokal | Custom properties, Grid, `clamp()`, animasi, `prefers-reduced-motion` |
| JavaScript | lokal | ES5/ES2015 vanilla, tanpa modul, tanpa transpilasi |
| Google Fonts | CDN | Archivo + Inter, dimuat dengan `preconnect` |
| Google Maps Embed | `https://www.google.com/maps?q=...&output=embed` | Tanpa kunci API |

**Kenapa tidak ada `assets/fonts/`?** Font dimuat dari Google Fonts, bukan file lokal. Bila ingin sepenuhnya lokal, unduh berkas font lalu ganti `<link>` di `<head>` dengan aturan `@font-face` di `assets/css/style.css`.

**Kenapa tidak ada `assets/icons/`?** Semua ikon adalah SVG inline di dalam HTML (sprite `<symbol>`), sehingga tidak ada file ikon terpisah yang perlu dimuat.

---

## 9. Menjalankan secara lokal

```bash
cd Loka_Properti_WEBSITE
python3 -m http.server 8000
```

Buka `http://localhost:8000/`. Alternatif: ekstensi Live Server di VS Code, atau `php -S localhost:8000`.

Membuka `index.html` langsung lewat `file://` juga berfungsi, kecuali bila browser memblokir `localStorage` atau iframe peta pada konteks tersebut.

Tidak ada perintah build, tidak ada `npm install`.

---

## 10. Deploy

Unggah seluruh isi folder `Loka_Properti_WEBSITE` ke direktori publik hosting statis apa pun (cPanel `public_html`, Netlify, Vercel, Cloudflare Pages, GitHub Pages). Pastikan:

1. `index.html` berada di root, bukan di dalam subfolder.
2. Folder `pages/` dan `assets/` ikut terunggah dengan struktur yang sama.
3. SSL/HTTPS aktif.

---

## 11. Integrasi eksternal dan prasyarat

| Integrasi | Prasyarat |
| --- | --- |
| Google Fonts | Koneksi internet (atau hosting font lokal) |
| Google Maps Embed | Koneksi internet; alamat final |
| WhatsApp `wa.me` | Nomor WhatsApp Business aktif |
| Formulir kontak | **Belum terhubung** — perlu endpoint pihak ketiga/backend |

---

## 12. Batasan teknis yang diketahui

- Tanpa backend: tidak ada penyimpanan data, pencarian server, atau email otomatis.
- Lightbox hanya dimuat di `pages/fasilitas.html`.
- Metadata bahasa Inggris diubah di sisi klien; tidak ada URL terpisah per bahasa, sehingga `hreflang` tidak dipasang.
- Sprite ikon diduplikasi per halaman (konsekuensi halaman statis mandiri).
- Tabel lebar (`.table-scroll`) bergulir horizontal di layar kecil — disengaja agar data tidak terpotong.
- Tidak ada `srcset` responsif; tambahkan bila mengganti foto dengan beberapa ukuran.
- `index.html` memakai JSON-LD `RealEstateAgent`; halaman lain tidak memakai structured data agar tidak duplikat.
