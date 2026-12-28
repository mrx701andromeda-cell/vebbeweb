# Dokumentasi Teknis — Putih Pualam (D047)

Dokumen ini menjelaskan arsitektur teknis situs statis murni **Putih Pualam** (**D047**) agar mudah dirawat, dikembangkan, atau dipindahkan ke *hosting* statis mana pun.

---

## 1. Arsitektur Tanpa Build / Tanpa Bundler

- **Format file**: HTML5 murni + CSS3 kustom + Vanilla JavaScript (`ES5/ES6` klasik tanpa `type="module"`).
- **Kompatibel `file://`**: Tidak memakai `fetch()` lokal, `import/export` modul, maupun *bundler*, sehingga halaman bisa dibuka langsung dari File Explorer / Finder dengan mengklik dua kali `index.html`.
- **Prefiks path dinamis**: Setiap `<body>` memiliki atribut `data-root-prefix`:
  - `index.html`: `data-root-prefix=""`
  - `pages/*.html`: `data-root-prefix="../"`
  Nilai ini dipakai `assets/js/main.js` saat merender path gambar dinamis (`assets/images/...`).

---

## 2. Sistem CSS (`assets/css/style.css`)

Token utama pada `:root`:
- **Warna**:
  - `--cream`: `#FBF7F1` (latar lembut utama)
  - `--surface`: `#FFFDF9` (kartu dan panel terang)
  - `--clay`: `#C98A6B` / `--clay-deep`: `#96573C` / `--clay-soft`: `#F2E4DC`
  - `--teal`: `#0F474C` / `--teal-deep`: `#092F33` / `--teal-soft`: `#E1ECEB`
  - `--ink`: `#1F2D2E` / `--muted`: `#4E5D5E`
- **Tipografi**: `Newsreader` (serif editorial dengan aksen miring) & `Plus Jakarta Sans` (sans-serif navigasi, tombol, dan tabel), dimuat dari Google Fonts dengan *fallback* sistem.
- **Latar grid halus**: `.grid-canvas` dan `.grid-canvas--teal` menggambar kisi tipis `56px` menggunakan `linear-gradient` CSS murni (tanpa file gambar tambahan).
- **Keamanan responsif mobile (`390px`)**: `overflow-x: clip` pada `html, body`, media query `@media (max-width: 960px)` dan `@media (max-width: 480px)` agar *header*, tombol bahasa, dan tombol menu tidak terpotong atau menyebabkan *scroll* horizontal.

---

## 3. Arsitektur JavaScript

### `assets/js/translations.js`
Mendeklarasikan 5 variabel global pada `window`:
1. `window.PUALAM_CONFIG` — data merek, nomor WhatsApp, email, alamat, jam buka, dan `storageKey: 'putih_pualam_lang'`.
2. `window.PUALAM_SERVICES` — 6 objek layanan (`cuci-kiloan`, `cuci-satuan`, `dry-clean`, `setrika-uap`, `perawatan-sepatu`, `linen-rumah`) dengan kategori `harian` / `spesial` / `sepatu`.
3. `window.PUALAM_CARE_GUIDES` — 4 panduan perawatan kain (`sutra-linen`, `jas-wol`, `katun-putih`, `sepatu-kulit`).
4. `window.PUALAM_PRICES` — 3 grup tabel harga (`kiloan`, `satuan`, `sepatu`).
5. `window.PUALAM_TRANSLATIONS` — kamus dwibahasa lengkap (`id` & `en`) termasuk metadata `<title>` dan `<meta name="description">`.

### `assets/js/main.js`
Mengatur interaksi berikut:
- **Bahasa (`ID | EN`)**: membaca & menyimpan preferensi ke `localStorage` (`putih_pualam_lang`), menerjemahkan elemen `[data-i18n]`, `[data-i18n-placeholder]`, `[data-i18n-aria]`, serta memperbarui `document.title` dan `meta[name="description"]`.
- **Render dinamis**:
  - `index.html`: 3 layanan dengan `popular: true` ke `#popular-services-grid`.
  - `pages/layanan.html`: semua 6 layanan ke `#services-directory-grid` + filter `[data-service-cat]`.
  - `pages/detail-perawatan.html`: tombol tab ke `#care-tabs`, panel detail ke `#care-stage`, sinkronisasi parameter URL `?fabric=<id>` via `history.replaceState`.
  - `pages/harga.html`: baris tabel ke `#price-table-body` berdasarkan tab `[data-price-tab]`.
- **Formulir simulasi jemput** (`#pickup-order-form` di `pages/pemesanan.html`): validasi sisi *browser* (nama, nomor WhatsApp, alamat minimal), lalu menyusun ringkasan pesanan dan tautan `https://wa.me/...` tanpa mengirim data ke server mana pun.
- **Navigasi & UI**: *header* berubah gaya saat digulir, drawer seluler (`#menu-toggle`, `#drawer-sheet`, `#drawer-scrim`, tombol `Esc`), akordeon FAQ, dan tombol kembali ke atas (`#back-top`).

---

## 4. Keamanan & Privasi Dasar

- Tidak ada *cookie tracking*, analitik pihak ketiga, maupun penyimpanan data pelanggan di server.
- Formulir pemesanan tidak menggunakan `eval()` atau *backend*; seluruh string yang dimasukkan pengguna disisipkan secara aman atau dikodekan dengan `encodeURIComponent()` saat membentuk URL WhatsApp.
- Semua tautan eksternal `target="_blank"` memakai `rel="noopener noreferrer"`.
