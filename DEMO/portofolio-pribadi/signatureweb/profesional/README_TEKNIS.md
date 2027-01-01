# Dokumentasi Teknis — Naya Larasati (D106)

## Arsitektur & Teknologi
- **Model:** Website statis multipage murni (12 file HTML, tanpa framework JS/CSS dan tanpa langkah build).
- **Tipografi:** Google Fonts `Manrope` (300, 400, 500, 600, 700) dengan fallback sistem `sans-serif`.
- **Palet Warna (`assets/css/style.css`):**
  - Cobalt Primary: `#1D4ED8` / Hover `#1E40AF`
  - Cloud White Background: `#F7F9FC`
  - Graphite Surface & Teks: `#181C23` / Muted `#4B5563`
  - Pure Surface: `#FFFFFF`
- **Karakter Visual D106:** Pendekatan organik dengan bingkai foto melengkung (`arch` dan `rounded organic`), stempel lingkaran SVG berputar (`KP`), header pil melayang dengan 4 kelompok dropdown (`Karya / Profil / Layanan / Arsip`), toggle bahasa `ID / EN`, CTA `Kontak`, drawer mobile sisi kanan, dan footer undangan kobalt-grafit terpusat.

## Komponen JavaScript (`assets/js/main.js`)
| Fungsi | Halaman / Selector | Keterangan |
|---|---|---|
| Sistem Dwi-Bahasa ID/EN | `[data-lang-btn]`, `[data-i18n*]` | Menyimpan pilihan di `localStorage` kunci `naya_larasati_lang` |
| Dropdown Header & Scroll Chrome | `.site-header`, `.nav-group` | Transisi pil header saat scroll + dropdown aksesibel keyboard |
| Mobile Drawer | `[data-drawer-open]`, `.mobile-drawer` | Navigasi sisi kanan dengan backdrop gelap & kunci scroll |
| Scroll Reveal | `.reveal` | `IntersectionObserver` ringan (menghormati `prefers-reduced-motion`) |
| Filter Portofolio & Galeri | `[data-filter-group]` | Menyaring proyek dan 18 foto galeri tanpa reload |
| Tab Studi Kasus | `[data-tabs]` | Berpindah tab ringkasan, tantangan, solusi, dan hasil |
| Accordion FAQ | `.accordion-item` | Buka/tutup jawaban di `pages/testimoni.html` |
| Slider Testimoni | `[data-slider]` | Navigasi geser ulasan dengan penghitung `01 / 03` |
| Lightbox Galeri | `.gallery-item`, `.lightbox` | Pembesar foto 18 karya + tombol `←` / `→` / `Esc` |
| Form Brief Demo | `[data-contact-form]` | Validasi lokal & generator tautan WhatsApp (tanpa backend) |
| Tombol Atas & WhatsApp | `.float-actions` | Kembali ke atas muncul setelah scroll |

## Performa & Aksesibilitas
- Seluruh foto menggunakan format modern `.webp` lokal dengan atribut `width`, `height`, dan `loading="lazy"` (foto lipatan atas eager).
- Komponen navigasi memakai `aria-expanded`, `aria-current="page"`, `aria-hidden`, dan `role="status"` untuk umpan balik form.
- Diuji dengan responsif pada desktop (`≥ 1024px`), tablet (`768px`), dan HP (`390px`).
