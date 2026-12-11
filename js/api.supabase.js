// Data admin sungguhan (Supabase). Menggantikan Api contoh kalau Supabase aktif.
(function(){
  if(!window.sb)return;
  var admin=false,sesi=null,dasar=window.Api||{};
  var EMOJI={"m-dubai":"🍪","m-marshmallow":"🍡","m-strawberry":"🍓","m-mango":"🥭","m-redvelvet":"🍰","m-strawberryjam":"🍫","m-oreo":"🍪",jagung:"🌽",pisang:"🍌",alpukat:"🥑",strawberry:"🍓",peach:"🍑",leci:"🍒",cabai:"🌶️"};
  function ymd(n){var x=new Date();x.setDate(x.getDate()+n);return x.getFullYear()+"-"+("0"+(x.getMonth()+1)).slice(-2)+"-"+("0"+x.getDate()).slice(-2)}
  function cek(r){if(r.error)throw new Error(r.error.message||"Gagal");return r.data}
  function cekAdmin(){return sb.rpc("is_admin").then(function(r){admin=!r.error&&r.data===true;return admin})}
  window.SIAP=(window.SIAP||Promise.resolve()).then(function(){return sb.auth.getSession()}).then(function(r){
    sesi=r.data&&r.data.session||null;
    if(!sesi)return;
    if(window.SB_RESET)return sb.auth.signOut().then(function(){sesi=null});
    return cekAdmin();
  }).catch(function(){});
  sb.auth.onAuthStateChange(function(ev,s){sesi=s;if(!s)admin=false});
  function wa(n){var d=String(n||"").replace(/\D/g,"");return d.indexOf("0")===0?"62"+d.slice(1):d}
  function peta(o){
    var it=o.pesanan_item||[],jml=0;it.forEach(function(i){jml+=i.jumlah});
    var cash=o.metode_bayar==="Cash",bayar=o.bayar_sekarang||0;
    var c={id:o.id,no:o.nomor,name:o.nama,wa:wa(o.whatsapp),box:jml,
      flavors:it.map(function(i){return i.nama+(i.jumlah>1?" ×"+i.jumlah:"")}),
      date:o.tanggal_ambil,time:o.jam_ambil,pay:o.metode_bayar==="Qris"?"QRIS":o.metode_bayar,
      payStatus:o.status_bayar,status:o.status,total:o.total,dpRequired:o.dp_wajib,po:o.po,
      tx:o.nomor,paidAt:o.waktu_transfer,dikirim:o.dibuat_pada,alasan:o.alasan,buktiPath:o.bukti_path,
      catatan:o.catatan,bayar:cash?0:bayar,sisa:cash?o.total:o.total-bayar};
    if(o.dibuat_pada){c.deadline=new Date(o.dibuat_pada).getTime()+15*60000;
      if(o.waktu_transfer)c.selisih=Math.round((new Date(o.dibuat_pada)-new Date(o.waktu_transfer))/60000)}
    return c;
  }
  window.Api=Object.assign({},dasar,{
    DEMO:false,demoLogin:"",
    sudahLogin:function(){return !!sesi&&admin},
    masuk:function(email,pw,ingat){
      return sb.auth.signInWithPassword({email:email,password:pw}).then(function(r){
        if(r.error)throw new Error("salah");
        sesi=r.data.session;
        return cekAdmin().then(function(ok){
          if(!ok){return sb.auth.signOut().then(function(){sesi=null;throw new Error("bukan admin")})}
          try{localStorage.setItem("kw_ingat",ingat?"1":"0");if(!ingat)sessionStorage.setItem("kw_temp","1")}catch(e){}
          return true;
        });
      });
    },
    keluar:function(){admin=false;sesi=null;return sb.auth.signOut().then(function(){return true})},
    admin:function(){var u=sesi&&sesi.user,m=(u&&u.user_metadata)||{};return Promise.resolve({name:m.full_name||m.name||(u&&u.email?u.email.split("@")[0]:"Admin")})},
    ringkasan:function(){return sb.rpc("admin_ringkasan").then(cek)},
    pesanan:function(filter){
      var q=sb.from("pesanan").select("*, pesanan_item(*)").order("dibuat_pada",{ascending:false}).limit(100);
      if(filter==="hari")q=q.eq("tanggal_ambil",ymd(0));else if(filter==="besok")q=q.eq("tanggal_ambil",ymd(1));
      return q.then(cek).then(function(L){return L.map(peta)});
    },
    ubahStatus:function(id,s){return sb.from("pesanan").update({status:s}).eq("id",id).then(cek).then(function(){return true})},
    konfirmasiBayar:function(id){
      return sb.from("pesanan").select("dp_wajib").eq("id",id).single().then(cek).then(function(o){
        return sb.from("pesanan").update({status_bayar:o.dp_wajib?"dp":"terbayar"}).eq("id",id).then(cek)}).then(function(){return true});
    },
    tolakBukti:function(id,aksi,alasan){
      var u={status_bayar:"ditolak"};
      if(aksi==="batal"){u.status="batal";u.alasan="Bukti pembayaran ditolak"+(alasan?" ("+alasan+")":"")}else if(alasan){u.alasan=alasan}
      return sb.from("pesanan").update(u).eq("id",id).then(cek).then(function(){return true});
    },
    lunasi:function(id){return sb.from("pesanan").update({status_bayar:"terbayar"}).eq("id",id).then(cek).then(function(){return true})},
    buktiUrl:function(path){
      if(!path)return Promise.resolve(null);
      return sb.storage.from("bukti").createSignedUrl(path,300).then(function(r){return r.error?null:r.data.signedUrl});
    },
    produk:function(tipe){
      var q=sb.from("produk").select("*").order("urutan");
      if(tipe&&tipe!=="semua")q=q.eq("tipe",tipe);
      return q.then(cek).then(function(L){return L.map(function(p){return{id:p.id,name:p.nama,type:p.tipe,emoji:EMOJI[p.id]||"🍡",stock:p.stok,avail:p.tersedia,friday:p.khusus_jumat}})});
    },
    ubahTersedia:function(id,v){return sb.from("produk").update({tersedia:v}).eq("id",id).then(cek).then(function(){return true})},
    ubahStok:function(id,n){return sb.from("produk").update({stok:n,tersedia:n>0}).eq("id",id).then(cek).then(function(){return true})}
  });
})();
