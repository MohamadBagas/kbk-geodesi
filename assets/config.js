// Konfigurasi koneksi Supabase.
// Isi dengan nilai dari Dashboard Supabase → Project Settings → API.
//
// Kunci "anon"/"publishable" MEMANG BOLEH publik: keamanan data dijamin oleh
// Row Level Security di database. JANGAN PERNAH menaruh kunci "service_role"
// atau "secret" di sini atau di file mana pun dalam repositori.
//
// Biarkan kosong untuk menjalankan website dengan data bawaan (tanpa database).
window.KBK_CONFIG = {
  supabaseUrl: "", // contoh: "https://abcdefghijkl.supabase.co"
  supabaseAnonKey: "", // contoh: "sb_publishable_..." atau "eyJhbGciOi..."
};
