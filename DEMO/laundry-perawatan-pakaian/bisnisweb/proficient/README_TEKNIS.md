# Dokumentasi Teknis — Rapi Kembali (D059)

## 1. Arsitektur & Teknologi

| Lapisan | Implementasi |
| :--- | :--- |
| Markup | HTML5 semantik (8 file terpisah), `skip-link`, `aria-*`, `data-page`, `data-i18n` |
| Styling | CSS3 murni (`assets/css/style.css`) dengan Custom Properties (`:root`), CSS Grid Bento, dan `@media (prefers-reduced-motion)` |
| Skrip | Vanilla JavaScript ES6 (`assets/js/translations.js` + `assets/js/main.js`) tanpa bundler atau framework |
| Tipografi | Google Fonts (`Plus Jakarta Sans` + `IBM Plex Mono`) dengan fallback sistem lokal |
| Media | 12 gambar `.webp` teroptimasi di `assets/images/` (tanpa folder duplikat) |
| SEO | Canonical URL, Open Graph, Twitter Card, Schema.org JSON-LD per halaman, `robots.txt`, dan `sitemap.xml` |

## 2. Sistem Warna & Tipografi (`assets/css/style.css`)

- **Cobalt Primary:** `#1D4ED8` / Dark `#1E40AF` — aksen tombol utama, penanda aktif, dan panel jadwal.
- **Cloud White Surfaces:** `#F5F7FA` (canvas), `#FFFFFF` (panel), `#EBF0F6` (section alternatif).
- **Graphite Ink & Shell:** `#1E242B` (teks/header border), `#12161B` (footer & panel gelap).
- **Identitas Visual:** Latar grid blueprint tipis (`.bp-grid`), bingkai foto contact-sheet (`.cs-frame`), dan pita metadata monospace (`.cs-strip`).

## 3. Daftar Tepat 12 Aset Foto (`assets/images/`)

| Kode | Nama File | Peruntukan |
| :--- | :--- | :--- |
| F-01 | `hero-workshop-drums.webp` | Hero utama beranda & layanan Bedcover |
| F-02 | `service-folded-stacks.webp` | Layanan Cuci Setrika Kiloan |
| F-03 | `service-steam-press.webp` | Layanan Setrika Uap Saja |
| F-04 | `service-dryclean-rail.webp` | Layanan Dry Clean Jas & Blazer |
| F-05 | `service-sneaker-kit.webp` | Layanan Deep Clean Sepatu |
| F-06 | `service-pickup-bags.webp` | Layanan Paket Pickup Rutin & hero Pickup |
| F-07 | `detail-drum-controls.webp` | Detail panel kontrol drum & halaman Tentang |
| F-08 | `detail-linen-strap.webp` | Detail lipatan & label nota |
| F-09 | `detail-collar-steam.webp` | Detail setrika uap kerah |
| F-10 | `detail-blazer-spacing.webp` | Detail gantungan jarak blazer |
| F-11 | `detail-brush-bottle.webp` | Detail sikat & pembersih netral (SOP & FAQ) |
| F-12 | `detail-dispatch-trays.webp` | Detail baki sortir & pengiriman |

## 4. Konfigurasi Kunci di `assets/js/translations.js`

- `window.RAPI_CONFIG`: Identitas merek, domain, nomor WhatsApp, email, tautan sosial, koordinat peta, dan `storageKey` (`rapi_kembali_lang`).
- `window.RAPI_SERVICES`: Array 6 objek layanan (kode `SRV-01` s.d. `SRV-06`, tarif reguler/ekspres, minimum order, ETA, dan pasangan foto utama/detail).
- `window.RAPI_GALLERY`: Array 12 objek foto contact-sheet untuk grid galeri dan modal Lightbox pada `index.html`.
- `window.RAPI_I18N`: Kamus terjemahan lengkap `id` dan `en` termasuk objek `meta` per halaman (`<title>`, `<meta name="description">`, `og:title`, `og:description`).

## 5. Modul Interaktif di `assets/js/main.js`

1. **Bilingual Switcher:** Membaca/menyimpan pilihan bahasa ke `localStorage.getItem('rapi_kembali_lang')`, menerjemahkan atribut `data-i18n`, `data-i18n-placeholder`, `data-i18n-aria`, serta memperbarui metadata `<head>`.
2. **Navigasi & Drawer Seluler:** Mendukung tombol Escape, fokus keyboard, dan penutupan otomatis saat tautan diklik.
3. **Filter Layanan (`layanan.html`):** Filter dinamis `all`, `kiloan`, `satuan`, dan `khusus`.
4. **Detail Switcher & Kalkulator (`detail-perawatan.html`):** Mengganti detail layanan, menukar foto utama/detail, menghitung simulasi total biaya + ongkir, dan menghasilkan tautan pesan WhatsApp otomatis.
5. **Lightbox Galeri (`index.html`):** Navigasi keyboard (`ArrowLeft`, `ArrowRight`, `Escape`) serta tombol Previous/Next untuk ke-12 foto.
6. **Tabel Harga & Zona Pickup (`harga.html` & `pickup-delivery.html`):** Dirender dinamis dari `RAPI_SERVICES` dan `RAPI_I18N[lang].pickup.zones`.
7. **Formulir Pickup Frontend (`pickup-delivery.html`):** Validasi nama, nomor WhatsApp, dan alamat di sisi klien; menyusun ringkasan pesanan dan tautan `wa.me`.
8. **FAQ Accordion (`standar-penanganan.html`):** Dirender dari `RAPI_I18N[lang].standards.faqs` dengan atribut `aria-expanded`.
9. **Scroll Reveal & Floating Stack:** Transisi halus berbasis `IntersectionObserver` dan tombol kembali ke atas.

## 6. Perintah Pengemasan ZIP Lokal

Jalankan perintah berikut dari folder induk yang berisi `Rapi_Kembali_WEBSITE`:

```bash
zip -r 059_Rapi_Kembali_WEBSITE_FINAL.zip Rapi_Kembali_WEBSITE
```
