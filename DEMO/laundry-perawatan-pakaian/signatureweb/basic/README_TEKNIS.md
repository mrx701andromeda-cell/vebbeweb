# README Teknis — Serat Studio (D083)

## Arsitektur
- **Murni statis:** HTML5 semantik, CSS3 (`assets/css/style.css`), dan Vanilla JavaScript (`assets/js/translations.js`, `assets/js/main.js`).
- **Tidak memerlukan build step:** Tidak ada Node.js, npm, Vite, atau database untuk menjalankan paket ini di hosting produksi.

## Mekanisme Bilingual (`serat_lang`)
- Nilai bahasa default: `id` (Bahasa Indonesia).
- Pilihan user disimpan di `localStorage` dengan key `serat_lang` (`'id'` atau `'en'`).
- Fungsi `applyLang()` memperbarui:
  - `<html lang="...">`
  - Elemen dengan atribut `data-i18n`, `data-i18n-placeholder`, dan `data-i18n-aria`
  - `<title>` dan `<meta name="description">` berdasarkan `body[data-page]`
  - Render ulang kartu layanan, detail perawatan, tabel harga, estimator biaya, dan teks alt/caption galeri

## Peta ID & Atribut Penting HTML–JS
- `body[data-page]`: `home`, `about`, `services`, `care`, `prices`, `flow`, `pickup`, `standards`
- Header & drawer: `[data-lang-btn="id|en"]`, `#menu-toggle-btn`, `#mobile-drawer`, `#drawer-close-btn`
- Aksi mengambang: `#fab-top-btn`, `#fab-wa-link`
- Beranda (`index.html`): `#home-services-grid`
- Layanan (`pages/layanan.html`): `[data-srv-filter]`, `#srv-search`, `#srv-count`, `#services-catalog-grid`
- Detail Perawatan (`pages/detail-perawatan.html`): `#care-hero-title`, `#care-rail-list`, `#care-detail-mount` (membaca parameter URL `?layanan=...`)
- Harga (`pages/harga.html`): `#rate-body-kiloan`, `#rate-body-satuan`, `#rate-body-sepatu`, `#rate-body-tambahan`, `#est-service`, `#est-qty`, `#est-stain`, `#est-total`, `#est-wa-link`
- Jemput (`pages/jemput.html`): `#pickup-form`, `#pk-name`, `#pk-phone`, `#pk-addr`, `#pk-slot`, `#pk-srv`, `#pk-note`, `#pickup-feedback`
- Galeri & Lightbox: `[data-gal-idx="0..9"]`, `[data-gal-cap="0..9"]`, `[data-lb="0..9"]`

## Daftar 10 Foto Lokal (`assets/images/`)
1. `01-hero-atelier-serat.jpg`
2. `02-mesin-cuci-modern.jpg`
3. `03-dry-clean-blazer.jpg`
4. `04-setrika-uap-presisi.jpg`
5. `05-perawatan-sepatu.jpg`
6. `06-paket-antar-jemput.jpg`
7. `07-detail-serat-linen.jpg`
8. `08-detail-drum-logam.jpg`
9. `09-detail-uap-kerah.jpg`
10. `10-detail-tas-kirim.jpg`

## Keamanan & Aksesibilitas
- Escaping teks dinamis lewat helper `esc()` sebelum dimasukkan ke DOM.
- `skip-link`, `aria-label`, `aria-expanded`, `aria-pressed`, `focus-visible`, dan dukungan `prefers-reduced-motion`.
- Link eksternal menggunakan `target="_blank" rel="noopener noreferrer"`.
