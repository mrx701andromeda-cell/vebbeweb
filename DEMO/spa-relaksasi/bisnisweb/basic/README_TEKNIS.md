# Catatan Teknis — Ruang Hening (D048)

- **Stack**: HTML5, CSS3, Vanilla JavaScript murni tanpa bundler atau dependensi runtime.
- **Identitas Visual D048**: Playful modernism dengan modul bentuk melengkung, *color blocking* (Deep Forest `#1B3A2D`, Limestone `#EFECE4`, Muted Copper `#B46B43`), tipografi `Playfair Display` + `Manrope`, kapsul label bulat, serta piktogram botani SVG kustom.
- **Sistem Bahasa**: `assets/js/translations.js` menyimpan objek `window.RH_CONFIG`, `window.RH_TREATMENTS`, `window.RH_PACKAGES`, `window.RH_THERAPISTS`, dan kamus `window.RH_TRANSLATIONS` (`id`/`en`). Pilihan disimpan di `localStorage` (`ruang_hening_lang`).
- **Interaksi (`assets/js/main.js`)**: Switcher bahasa ID/EN, strip kategori horizontal, switcher detail `?id=...` + galeri thumbnail, FAQ akordeon, validasi form reservasi demo sisi klien, tautan WhatsApp dinamis, menu mobile, dan tombol kembali ke atas.
- **Responsivitas & Performa**: Grid adaptif desktop, tablet, dan ponsel (`<=560px`), dimensi `width`/`height` eksplisit, serta `loading="lazy"` pada gambar di bawah lipatan layar.
