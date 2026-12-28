# README Teknis — Pola & Bahan (D069)

Dokumentasi arsitektur teknis untuk pengembang atau operator hosting yang mengelola paket statis **Pola & Bahan**.

---

## 1. Tumpukan Teknologi

- **Markup:** HTML5 semantik (tepat satu `<h1>` per halaman, landmark `<header>`, `<nav>`, `<main>`, `<footer>`, `aria-label` untuk aksesibilitas).
- **Styling:** Satu file stylesheet `assets/css/style.css` tanpa preprocessor/bundler, memanfaatkan CSS Custom Properties (`:root`) dan CSS Grid / Flexbox responsif (desktop, tablet, mobile).
- **JavaScript:** Vanilla ES6+ tanpa library eksternal (`assets/js/main.js` + `assets/js/translations.js`).
- **Font:** Google Fonts (`Fraunces`, `Plus Jakarta Sans`, `IBM Plex Mono`) dengan fallback sistem serif/sans/mono apabila offline.
- **Gambar & Diagram:** 6 foto JPG teroptimasi + 8 file vektor SVG presisi (`pb-07` s.d. `pb-14`).

---

## 2. Sistem Dwibahasa (`PB_TRANSLATIONS`)

- File: `assets/js/translations.js`
- Objek global: `window.PB_TRANSLATIONS = { id: { ... }, en: { ... } }`
- Jumlah kunci saat ini: **239 kunci `id`** dan **239 kunci `en`** (simetris 1:1).
- Penyimpanan preferensi: `localStorage` dengan kunci **`pola_bahan_lang`**.
- Atribut DOM yang didukung oleh `main.js`:
  - `data-i18n="kunci"` → mengganti `textContent`.
  - `data-i18n-html="kunci"` → mengganti `innerHTML` (hanya untuk markup inline aman dari kamus lokal).
  - `data-i18n-placeholder="kunci"` → mengganti atribut `placeholder` input/textarea.
  - `data-i18n-aria="kunci"` → mengganti `aria-label`.
  - `data-i18n-alt="kunci"` → mengganti `alt` gambar.
- **SEO dinamis saat ganti bahasa:** Saat pengguna berpindah antara ID dan EN, `main.js` ikut memperbarui `document.title`, `meta[name="description"]`, `og:title`, `og:description`, `twitter:title`, `twitter:description`, dan `og:locale` (`id_ID` / `en_US`) dari kamus sesuai slug halaman. Namun **HTML statis di `<head>`** tetap merupakan sumber utama untuk *crawler* mesin pencari dan *preview* WhatsApp/media sosial — selalu perbarui `<head>` sesuai Section 7A di `README_PANDUAN_PENGGANTIAN.md`.

---

## 3. Modul Interaktif (`assets/js/main.js`)

| Fitur | Selector / ID | Halaman | Keterangan |
| --- | --- | --- | --- |
| Language Switcher | `[data-lang-btn]` | Semua halaman | Toggle ID/EN, simpan ke `localStorage` (`pola_bahan_lang`) |
| Sticky Header | `.site-header` | Semua halaman | Ubah tampilan ringkas saat halaman digulir |
| Dropdown Menu | `.nav-dropdown` | Semua halaman | Navigasi sub-menu katalog dengan dukungan klik & keyboard |
| Mobile Drawer | `.mobile-toggle`, `.mobile-drawer` | Semua halaman | Menu samping responsif pada layar kecil + tutup via `Escape` |
| Filter Kategori & Pencarian | `.filter-btn`, `#pb-search`, `[data-category]` | `pages/katalog-produk.html` | Filter langsung berdasarkan kategori + teks nama/SKU + pesan hasil kosong |
| Lightbox Pratinjau | `[data-lightbox-src]`, `#pb-lightbox` | `pages/katalog-produk.html` | Pratinjau gambar penuh + tombol tutup + navigasi panah kiri/kanan & `Escape` |
| Tab Spesifikasi | `[data-tab-target]`, `[data-tab-panel]` | `pages/detail-produk.html` | Ganti tab Spesifikasi Kain, Palet Warna, Ukuran Potong, Panduan Rawat |
| Slider Testimoni | `[data-slide]`, `[data-slider-prev]`, `[data-slider-next]` | `pages/produk-unggulan.html` | Navigasi testimoni kurator/klien |
| Accordion FAQ | `.accordion-trigger` | `pages/panduan-pemesanan.html` | Buka/tutup jawaban FAQ secara aksesibel (`aria-expanded`) |
| Form Pertanyaan Frontend | `#pb-order-form` | `pages/panduan-pemesanan.html` | Validasi input dasar di browser lalu menyusun tautan draf WhatsApp (`wa.me/6281311223344`) |
| Scroll Reveal | `.reveal` | Semua halaman | Transisi masuk halus via `IntersectionObserver` |

---

## 4. Menjalankan Secara Lokal

1. Ekstrak `069_Pola_dan_Bahan_WEBSITE_FINAL.zip`.
2. Anda dapat langsung membuka `Pola_dan_Bahan_WEBSITE/index.html`, atau menjalankan server lokal agar semua *path* dan `localStorage` berjalan konsisten lintas halaman:
   ```bash
   cd Pola_dan_Bahan_WEBSITE
   python3 -m http.server 8080
   ```
3. Buka `http://localhost:8080` di browser.

---

## 5. Cara Deploy ke Hosting Statis

Unggah **isi folder** `Pola_dan_Bahan_WEBSITE/` (sehingga `index.html` berada di root domain) ke:
- **Cloudflare Pages / Netlify / Vercel (Static):** drag-and-drop folder atau sambungkan repositori tanpa build command.
- **cPanel / Shared Hosting:** unggah isi folder ke `public_html/`.
- **Nginx / Apache:** pastikan MIME type `.svg` terpasang (`image/svg+xml`) dan `robots.txt` + `sitemap.xml` dapat diakses di root.

---

## 6. Batasan Teknis Paket Statis

- **Tidak ada backend / database / payment gateway:** Katalog bersifat statis, keranjang/checkout *live* tidak disertakan, stok dan harga tidak tersinkronisasi otomatis.
- **Form `#pb-order-form` hanya sisi klien:** Mengarahkan pengguna ke draf WhatsApp dengan data yang diisi; tidak menyimpan data di server maupun mengirim email otomatis.
- **Pengujian:** Paket ini tidak mengklaim hasil uji *cross-device* fisik atau skor Lighthouse tertentu — selalu jalankan verifikasi akhir pada domain produksi setelah gambar dan teks diganti.
