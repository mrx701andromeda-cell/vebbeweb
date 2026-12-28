# Catatan Teknis — Kost Senandika (D044)

## Arsitektur

- **Tipe proyek**: Website statis murni (**HTML5, CSS3, Vanilla JS ES5/ES6 kompatibel**).
- **Tanpa bundler / dependency runtime**: Tidak memerlukan `npm install`, Vite, React, atau proses build apa pun.
- **Sistem dwibahasa**: Seluruh label antarmuka dan data kamar dikelola dari `assets/js/translations.js`. Preferensi bahasa disimpan di `localStorage` dengan kunci `kost_senandika_lang` (default: `'id'`).

## Identitas Visual D044

- **Palet warna** (CSS custom properties di `:root` pada `assets/css/style.css`):
  - Canvas hangat: `--ks-bg: #FAF7F2`
  - Pasir (Sand): `--ks-sand: #F2EAE0`, `--ks-sand-deep: #E4D6C4`
  - Terakota (Terracotta): `--ks-terracotta: #B55A3A`, `--ks-terracotta-deep: #8F4228`
  - Zaitun gelap (Dark Olive): `--ks-olive: #2D3622`, `--ks-olive-deep: #1E2516`
- **Tipografi** (Google Fonts):
  - Display headings: `Barlow Condensed` (500, 600, 700)
  - Body text: `DM Sans` (400, 500, 600, 700)
- **Tata letak utama**: Galeri editorial dengan ruang foto besar, metadata ringkas tabular (`font-variant-numeric: tabular-nums`), rail filter lengket 2 kolom di `pages/tipe-kamar.html`, panel kaca translusen pada hero (`backdrop-filter: blur`), dan bayangan kedalaman halus.

## Fitur JavaScript (`assets/js/main.js`)

1. **Bilingual Toggle (ID/EN)** — sinkron di 6 halaman melalui `localStorage`.
2. **Active Nav & Mobile Drawer** — deteksi status aktif dan menu layar kecil responsif.
3. **Catalog Filter Rail (`tipe-kamar.html`)** — filter kategori ruang, kapasitas penghuni, pengurutan tarif, empty state, dan tombol reset.
4. **Room Detail Switcher (`detail-kamar.html`)** — membaca parameter `?id=...`, mengganti URL via `history.replaceState`, galeri thumbnail, dan kalkulator estimasi biaya awal (bulanan/tahunan + deposit).
5. **FAQ Accordion (`harga.html`)** — buka/tutup tiap pertanyaan dengan atribut `aria-expanded`.
6. **Client-Side Demo Forms (`detail-kamar.html` & `harga.html`)** — validasi input di browser dan menghasilkan tautan pesan WhatsApp siap kirim tanpa backend.
7. **Scroll Reveal & Back-to-Top** — animasi ringan memakai `IntersectionObserver`.

## Kompatibilitas & Performa

- Responsif pada viewport desktop (`>1080px`), tablet (`561px–1080px`), dan ponsel (`<=560px`).
- Seluruh `<img>` memakai atribut `width` dan `height` eksplisit untuk mencegah pergeseran tata letak (CLS) serta `loading="lazy"` untuk gambar di bawah lipatan layar.
