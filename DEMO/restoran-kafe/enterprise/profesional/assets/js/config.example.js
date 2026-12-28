/**
 * Temu Rasa — Konfigurasi Integrasi Produksi (Contoh)
 * Salin berkas ini menjadi config.js dan isi kredensial Anda sendiri.
 * PENTING: Jangan pernah menaruh Service Role Key atau kunci rahasia di frontend.
 */
window.TEMU_RASA_CONFIG = {
  mode: 'demo', // Ubah ke 'supabase' setelah kredensial diisi & schema.sql dijalankan
  siteUrl: 'https://temurasa-demo.example',
  whatsappNumber: '6281234567890',
  supabase: {
    url: 'https://PROJECT_ID.supabase.co',
    anonKey: 'SUPABASE_ANON_PUBLIC_KEY',
  },
  analytics: {
    ga4MeasurementId: '', // Contoh: G-XXXXXXXXXX
    googleSearchConsoleToken: '',
    metaPixelId: '',
  },
};
