// LOGIN PELANGGAN CONTOH (belum aman). Nanti diganti Supabase Auth.
window.Akun=(function(){
  var DEMO_EMAIL="pelanggan@kedaiwulan.com",DEMO_PW="mochi123",KEY="kw_cust";
  function simpan(v,ingat){try{sessionStorage.removeItem(KEY);localStorage.removeItem(KEY);if(v)(ingat?localStorage:sessionStorage).setItem(KEY,"1")}catch(e){}}
  return{
    demo:DEMO_EMAIL+" / "+DEMO_PW,
    sudah:function(){try{return !!(sessionStorage.getItem(KEY)||localStorage.getItem(KEY))}catch(e){return false}},
    masuk:function(email,pw,ingat){return new Promise(function(ok,gagal){setTimeout(function(){
      if(String(email).trim().toLowerCase()===DEMO_EMAIL&&pw===DEMO_PW){simpan(true,ingat);ok(true)}else gagal(new Error("salah"))},450)})},
    // CONTOH: pura-pura berhasil. Aslinya: supabase.auth.signInWithOAuth({provider:"google"}) lalu kembali ke aplikasi.
    masukGoogle:function(){return new Promise(function(ok){setTimeout(function(){simpan(true,true);ok(true)},600)})},
    keluar:function(){simpan(false)}
  };
})();
