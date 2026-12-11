// Login pelanggan tanpa pemicu Google OAuth Supabase (mode bypass lokal).
(function(){
  var KEY="kw_sesi_lokal";
  var cache=null;
  var defaultProfil={nama:"Pelanggan",email:"pelanggan@lokal.test",id:"lokal-pelanggan"};

  function bacaSesi(){
    try{
      var raw=localStorage.getItem(KEY)||sessionStorage.getItem(KEY);
      return raw?JSON.parse(raw):null;
    }catch(e){return null}
  }

  function simpanSesi(data,ingat){
    try{
      var str=JSON.stringify(data);
      localStorage.removeItem(KEY);
      sessionStorage.removeItem(KEY);
      if(ingat!==false){
        localStorage.setItem(KEY,str);
        localStorage.setItem("kw_ingat","1");
      }else{
        sessionStorage.setItem(KEY,str);
        sessionStorage.setItem("kw_temp","1");
      }
    }catch(e){}
  }

  function hapusSesi(){
    try{
      localStorage.removeItem(KEY);
      sessionStorage.removeItem(KEY);
    }catch(e){}
  }

  function arahkanTujuan(fallbackHash){
    var target=fallbackHash||"#/pesan";
    try{
      var t=sessionStorage.getItem("kw_balik");
      if(t){
        sessionStorage.removeItem("kw_balik");
        target=t;
      }
    }catch(e){}
    if(location.search)history.replaceState(null,"",location.pathname);
    if(location.hash!==target)location.hash=target;
    else if(window.go)window.go();
  }

  cache=bacaSesi();
  window.SIAP=(window.SIAP||Promise.resolve()).then(function(){
    if(window.SB_RESET){
      hapusSesi();
      cache=null;
    }
    return cache;
  }).catch(function(){});

  window.Akun={
    googleSaja:false,
    demo:"",
    balik:null,
    sudah:function(){return !!cache},
    profil:function(){return cache||null},
    userId:function(){return cache&&cache.id?cache.id:null},
    masuk:function(email,pw,ingat){
      var namaBagian=(email||"").split("@")[0]||"Pelanggan";
      cache={
        nama:namaBagian,
        email:email||defaultProfil.email,
        id:"lokal-"+Date.now()
      };
      simpanSesi(cache,ingat);
      arahkanTujuan(Akun.balik||"#/pesan");
      return Promise.resolve(true);
    },
    masukGoogle:function(){
      var tujuan=Akun.balik||"#/pesan";
      Akun.balik=null;
      cache={
        nama:defaultProfil.nama,
        email:defaultProfil.email,
        id:defaultProfil.id
      };
      simpanSesi(cache,true);
      arahkanTujuan(tujuan);
      return Promise.resolve(true);
    },
    keluar:function(){
      hapusSesi();
      cache=null;
      if(window.go)window.go();
      return Promise.resolve(true);
    }
  };
})();