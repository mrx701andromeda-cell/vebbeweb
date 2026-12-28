# Dokumentasi Teknis — Arah Mobility

## 1. Teknologi
- **HTML5 semantik**: 10 halaman terpisah (`index.html` + 9 file di `pages/`).
- **CSS3 murni (`assets/css/style.css`)**: CSS variables, grid asimetris, contact-sheet frame, zero-radius neo-brutalist system, responsive media queries, `prefers-reduced-motion`.
- **JavaScript Vanilla (`assets/js/main.js`)**: tanpa library eksternal (switcher bahasa ID/EN, active nav, dropdown, mobile drawer, filter kelas mobil, tabs, lightbox, testimonial slider, FAQ accordion, validasi form sisi klien).
- **Kamus Bilingual (`assets/js/translations.js`)**: objek `window.AM_TRANSLATIONS` dengan bahasa default `id` dan persistensi `localStorage` kunci `arah_mobility_lang`.
- **Google Fonts**: `Syne`, `DM Sans`, dan `IBM Plex Mono`.

## 2. Catatan SEO Bilingual
Pergantian bahasa ID/EN dilakukan di sisi klien pada URL yang sama sehingga HTML awal yang diindeks mesin pencari adalah versi default Bahasa Indonesia (`id`). Jika membutuhkan indeks terpisah ID/EN di Google, buat struktur sub-folder (mis. `/en/...`) beserta tag `hreflang`.

## 3. Batasan Teknis
- Tidak ada backend, database, login, sistem booking otomatis, maupun payment gateway.
- Formulir di `pages/area-layanan.html#kontak` bersifat frontend-only demo dan meneruskan ringkasan ke WhatsApp bila diklik.
- Google Fonts dan iframe Google Maps membutuhkan koneksi internet.
