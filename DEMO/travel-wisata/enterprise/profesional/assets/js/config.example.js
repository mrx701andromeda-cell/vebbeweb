/**
 * NUSA LANGKAH — Konfigurasi Aplikasi (CONTOH AMAN TANPA KUNCI RAHASIA)
 * Salin file ini menjadi `config.js` di server produksi lalu isi nilai asli Anda.
 * PERINGATAN: JANGAN PERNAH menyimpan SUPABASE_SERVICE_ROLE_KEY di frontend!
 */
window.NL_CONFIG = {
  // Identitas Website (ubah sesuai data pelanggan)
  SITE_DOMAIN: "https://contoh-nusalangkah.com",
  BRAND_NAME: "Nusa Langkah",
  DEMO_MODE: true, // Ubah ke false setelah Supabase aktif

  // Kontak & WhatsApp (format internasional tanpa + atau spasi)
  WHATSAPP_MAIN: "6281234567890",
  WHATSAPP_PRIVATE: "6281234567891",
  WHATSAPP_GROUP: "6281234567892",
  PHONE_DISPLAY: "+62 812-3456-7890",
  EMAIL: "halo@contoh-nusalangkah.com",
  ADDRESS: "Jl. Raya Labuan Bajo No. 18 (Contoh), Manggarai Barat, NTT",

  // Supabase (Publik / Anon Key aman untuk frontend dengan RLS aktif)
  SUPABASE_URL: "",      // contoh: "https://xxxx.supabase.co"
  SUPABASE_ANON_KEY: "", // gunakan anon key, BUKAN service_role key

  // Analitik & SEO Verifikasi (opsional, isi bila diperlukan)
  GOOGLE_SEARCH_CONSOLE_TOKEN: "",
  GA4_MEASUREMENT_ID: "", // contoh: "G-XXXXXXXXXX"
  META_PIXEL_ID: "",      // contoh: "1234567890"

  // Batas Paket Enterprise Professional
  MAX_UNIQUE_PHOTOS: 30,
  MAX_VIDEO_EMBEDS: 3,
  SESSION_TIMEOUT_MINUTES: 30
};
