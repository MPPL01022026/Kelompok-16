// Sambungan ke Supabase. Kunci "publishable" memang boleh ada di sini (publik), keamanan dijaga oleh RLS di database.
// JANGAN PERNAH menaruh kunci "secret" atau password database di file mana pun di repo.
window.SB_URL="https://vmpeqldtznyyxbtaioef.supabase.co";
window.SB_KEY="sb_publishable_oDVuSvcHnAlW1mfFKA11Cw_OjxbokdH";
(function(){
  // Kalau library gagal dimuat (offline), aplikasi tetap jalan dengan data contoh.
  if(!window.supabase||!window.supabase.createClient){window.sb=null;window.SB_ERR="Library Supabase tidak termuat (cek internet, matikan pemblokir iklan, lalu tekan Ctrl+F5).";return}
  try{window.sb=window.supabase.createClient(window.SB_URL,window.SB_KEY,{auth:{flowType:"pkce",persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}})}catch(e){window.sb=null;window.SB_ERR="Gagal membuat sambungan: "+(e&&e.message);return}
  // "Ingat Saya" tidak dicentang: keluar otomatis setelah browser ditutup
  try{window.SB_RESET=(localStorage.getItem("kw_ingat")==="0"&&!sessionStorage.getItem("kw_temp"))}catch(e){window.SB_RESET=false}
})();
