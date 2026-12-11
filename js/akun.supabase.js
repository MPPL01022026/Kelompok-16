// Login pelanggan sungguhan (Google lewat Supabase). Menggantikan Akun contoh kalau Supabase aktif.
(function(){
  if(!window.sb)return;
  var cache=null;
  function profil(s){var u=s&&s.user;if(!u)return null;var m=u.user_metadata||{};return{nama:m.full_name||m.name||(u.email||"").split("@")[0],email:u.email,id:u.id}}
  window.SIAP=(window.SIAP||Promise.resolve()).then(function(){return sb.auth.getSession()}).then(function(r){
    cache=r.data&&r.data.session||null;
    if(cache&&window.SB_RESET){return sb.auth.signOut().then(function(){cache=null})}
  }).catch(function(){});
  sb.auth.onAuthStateChange(function(ev,s){
    cache=s;
    if(ev==="SIGNED_IN"){
      var t=null;try{t=sessionStorage.getItem("kw_balik")}catch(e){}
      if(t){try{sessionStorage.removeItem("kw_balik")}catch(e){}
        if(location.search)history.replaceState(null,"",location.pathname);
        if(location.hash!==t)location.hash=t;else if(window.go)window.go();
      }
    }
    if(ev==="SIGNED_OUT"&&window.go)window.go();
  });
  window.Akun={
    googleSaja:true,
    demo:"",
    balik:null,
    sudah:function(){return !!cache},
    profil:function(){return profil(cache)},
    userId:function(){return cache&&cache.user?cache.user.id:null},
    masuk:function(email,pw,ingat){
      return sb.auth.signInWithPassword({email:email,password:pw}).then(function(r){
        if(r.error)throw r.error;
        try{localStorage.setItem("kw_ingat",ingat?"1":"0");if(!ingat)sessionStorage.setItem("kw_temp","1")}catch(e){}
        return true;
      });
    },
    masukGoogle:function(){
      try{sessionStorage.setItem("kw_balik",Akun.balik||"#/beranda")}catch(e){}
      try{localStorage.setItem("kw_ingat","1")}catch(e){}
      Akun.balik=null;
      return sb.auth.signInWithOAuth({provider:"google",options:{redirectTo:location.origin+location.pathname}}).then(function(r){if(r.error)throw r.error;return new Promise(function(){})});
    },
    keluar:function(){return sb.auth.signOut()}
  };
})();
