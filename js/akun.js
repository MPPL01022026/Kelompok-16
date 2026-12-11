// LOGIN PELANGGAN CONTOH (belum aman). Nanti diganti Supabase Auth.
window.Akun=(function(){
  var DEMO_EMAIL="pelanggan@kedaiwulan.com",DEMO_PW="mochi123",KEY="kw_cust";
  var PK="kw_cust_p";
  function simpan(v,ingat,profil){try{[sessionStorage,localStorage].forEach(function(s){s.removeItem(KEY);s.removeItem(PK)});if(v){var s=ingat?localStorage:sessionStorage;s.setItem(KEY,"1");s.setItem(PK,JSON.stringify(profil||{}))}}catch(e){}}
  return{
    demo:DEMO_EMAIL+" / "+DEMO_PW,
    sudah:function(){try{return !!(sessionStorage.getItem(KEY)||localStorage.getItem(KEY))}catch(e){return false}},
    masuk:function(email,pw,ingat){return new Promise(function(ok,gagal){setTimeout(function(){
      if(String(email).trim().toLowerCase()===DEMO_EMAIL&&pw===DEMO_PW){simpan(true,ingat,{nama:"Pelanggan Demo",email:DEMO_EMAIL});ok(true)}else gagal(new Error("salah"))},450)})},
    // CONTOH: pura-pura berhasil. Aslinya: supabase.auth.signInWithOAuth({provider:"google"}) lalu kembali ke aplikasi.
    masukGoogle:function(){return new Promise(function(ok){setTimeout(function(){simpan(true,true,{nama:"Pengguna Google",email:"pengguna@gmail.com"});ok(true)},600)})},
    // Profil dari akun (nama dan email Google). Dipakai untuk mengisi data pemesan.
    profil:function(){try{return JSON.parse(sessionStorage.getItem(PK)||localStorage.getItem(PK)||"null")}catch(e){return null}},
    balik:null, // alamat halaman tujuan setelah login, misalnya "#/pesan"
    keluar:function(){simpan(false)}
  };
})();
