# README Teknis — Piring Pertama (D098)

- **Teknologi**: HTML5 semantik, CSS3 murni (`assets/css/style.css`), Vanilla JavaScript ES6 (`assets/js/translations.js`, `assets/js/main.js`), tanpa build step maupun dependensi eksternal.
- **Perbedaan Desain & Navbar**: Menggunakan **2-tier masthead logo di tengah** (pita tipis espresso di atas berisi alamat + switcher bahasa `ID/EN`, navigasi kiri/kanan simetris mengapit wordmark tengah), tombol pill membulat lembut, dan **mobile sheet drawer turun dari atas** (`#mobileSheet`).
- **Sistem Dwibahasa**: Disimpan di `localStorage` (`piring_lang`), memperbarui atribut `data-i18n`, `data-i18n-placeholder`, `data-i18n-aria`, `data-i18n-alt`, `document.title`, dan `meta[name="description"]`.
- **Komponen Interaktif**: Dropdown header (`[data-dropdown]`), filter menu & suhu minuman & galeri (`initFilters`), tab & kalkulator add-on di `detail-menu.html` (`DISH_DATA`), lightbox keyboard (`ArrowLeft`, `ArrowRight`, `Escape`), slider testimoni, akordeon FAQ, dan modal ringkasan reservasi WhatsApp (`#reservationForm`).
- **Responsivitas**: Mobile-first dengan breakpoint `600px`, `640px`, `768px`, `900px`, `920px`, `1024px`, `1080px`, `1120px`, overflow horizontal dicegah, tabel dibungkus `.table-wrap`, seluruh kontrol sentuh ≥ 44px.
- **Aksesibilitas & Performa**: Skip link, label ARIA, kontras tinggi, `loading="lazy"` untuk gambar sekunder, `fetchpriority="high"` pada hero, fallback gambar otomatis, dan dukungan `prefers-reduced-motion`.
