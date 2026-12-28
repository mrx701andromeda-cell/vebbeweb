# Dokumentasi Teknis — Bumi Jelajah (D065)

Dokumen ini menjelaskan struktur kode, sistem desain **Art-Directed Cinematic Storytelling**, modul JavaScript, serta cara deployment situs statis **Bumi Jelajah**.

---

## 1. Spesifikasi Teknologi

- **Stack**: Pure Static **HTML5 + CSS3 + Vanilla JavaScript** (tanpa bundler/framework)
- **Aset Grafis**: Monogram SVG sirkular kompas **`BJ`** (`favicon.svg` + inline SVG di rel, header, dan footer) serta **6 foto JPEG** di `assets/images/` (±5,5 MB total)
- **Font Eksternal (Google Fonts CDN)**:
  - Display Serif: **`Fraunces`** (`opsz, 400, 500`, termasuk *italic*)
  - Body & Navigasi Sans: **`DM Sans`** (`400, 500, 600, 700`)

---

## 2. Sistem Desain (`assets/css/style.css`)

| Variabel CSS | Nilai | Peran |
|---|---|---|
| `--sand` | `#f5efe6` | Latar utama halaman |
| `--sand-warm` | `#ebe1d1` | Permukaan section sekunder |
| `--sand-deep` | `#d6c5ad` | Garis halus & border pemisah |
| `--ivory` | `#fbf8f3` | Permukaan kartu, caption berlapis, dan teks terang |
| `--olive` | `#252b1f` | Teks utama, section gelap, header sub-halaman |
| `--olive-deep` | `#181d14` | Rel vertikal kiri & footer |
| `--olive-muted` | `#596050` | Teks sekunder / paragraf panjang |
| `--terracotta` | `#b55638` | Aksen primer, CTA, garis penanda bab aktif |
| `--terracotta-deep` | `#8f3f26` | State hover tombol terakota |
| `--terracotta-soft` | `#d48266` | Aksen teks hangat di atas latar *Dark Olive* |
| `--rail-w` | `68px` | Lebar rel navigasi bab vertikal (desktop `>= 1180px`) |
| `--header-h` | `76px` | Tinggi header sticky |

Ciri khas arsitektur:
- **Vertical Storytelling Rail** (`aside.story-rail`) di sisi kiri pada layar `>= 1180px` dengan *scroll-spy* berbasis `IntersectionObserver` pada 5 bab di `index.html`.
- **Layered Captions** (`.layered-caption`) yang menimpa tepi bawah foto dengan garis aksen terakota.
- Mendukung `prefers-reduced-motion: reduce` dan responsif pada desktop, tablet (`<=1120px` / `<=960px`), dan HP (`<=680px`).

---

## 3. Modul JavaScript (`assets/js/`)

1. **`assets/js/utils.js`** (UMD — dapat dipakai browser maupun `node:test`/`tsx --test`):
   - `DEMO_WA_PHONE = '6281290406565'`
   - `normalizeLang(value)` — `'id'` atau `'en'`
   - `formatIDR(amount)` — format angka ke `Rp x.xxx.xxx`
   - `estimateTripCost(pricePerPax, travelers, options)` — diskon grup `8%` (`>= 6` peserta) & `14%` (`>= 10` peserta), add-on *Private Charter* (`+1.850.000`) & *Photo Journal* (`+650.000`)
   - `filterDestinations(items, category)` — filter destinasi berdasarkan kategori
   - `validateInquiryForm(input)` — validasi `name`, `phone`, `email` (opsional), `departureDate`, dan `travelers` (`1–60`)
   - `buildWhatsAppUrl(phone, message)` — menyusun tautan `https://wa.me/...`

2. **`assets/js/translations.js`**:
   - Mengekspos `window.BUMI_TRANSLATIONS` berisi kamus `id` dan `en` dengan kesetaraan kunci 1:1.

3. **`assets/js/main.js`**:
   - Menyimpan pilihan bahasa di `localStorage` (`'bumi_jelajah_lang'`).
   - Memperbarui `<html lang>`, `<title>`, `<meta name="description">`, `[data-i18n]`, `[data-i18n-placeholder]`, dan `[data-i18n-aria]`.
   - Menggerakkan *scroll-spy* rel bab, dropdown *Jelajahi*, mobile drawer, filter destinasi, tab detail destinasi, akordeon itinerary & FAQ, kalkulator estimasi perjalanan, slider testimoni, Lightbox galeri 6 frame, formulir permintaan rute -> ringkasan manual WA, *scroll reveal*, tombol *back to top*, dan fallback gambar rusak.

---

## 4. Aset Gambar (`assets/images/`)

| Nama File | Fungsi Utama |
|---|---|
| `bumi-hero-ridge.jpg` | Hero sinematik beranda, tab Kaldera Jawa, galeri, OG image utama |
| `bumi-coast-phinisi.jpg` | Bab 02 beranda, kartu Pelayaran Sabana, galeri |
| `bumi-temple-mist.jpg` | Bab 05 portrait beranda, destinasi budaya, galeri |
| `bumi-culture-weave.jpg` | Kartu Jejak Tenun, aktivitas lokakarya, galeri |
| `bumi-camp-lodge.jpg` | Kartu Kaldera Jawa, halaman transport & inap, galeri |
| `bumi-reef-lagoon.jpg` | Detail destinasi Flores, aktivitas snorkeling, galeri |

---

## 5. Cara Deployment

Unggah isi folder `BUMI_JELAJAH_WEBSITE/` ke hosting statis apa pun (cPanel `public_html/`, Netlify, Vercel static, Cloudflare Pages, atau GitHub Pages) tanpa proses build. Pastikan domain resmi dan SSL/HTTPS sudah menggantikan `bumijelajah.example`.
