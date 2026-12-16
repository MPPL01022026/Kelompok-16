Pages["pesan-saya"]={
html:`<div class="app">
  <div class="row" style="align-items:center;gap:10px">
    <div>
      <div class="eyebrow">Status &amp; Notifikasi</div>
      <h1>Pesanan Saya.</h1>
    </div>
    <button type="button" id="backToPesan" class="ubah" style="padding:9px 14px;border-radius:999px">← Form Pesan</button>
  </div>
  <p class="lead">Pantau status pesananmu dalam bentuk bubble dan dapatkan notifikasi saat admin memperbarui status pesanan.</p>

  <div class="card">
    <div class="row">
      <div style="display:flex;align-items:center;gap:8px">
        <h2 style="font-size:16px;font-weight:800">Notifikasi &amp; Bubble Pesanan</h2>
        <span id="pesanSayaBadge" style="display:none;font-size:11px;font-weight:800;padding:2px 8px;border-radius:999px;background:#ec4899;color:#fff">0</span>
      </div>
      <button class="ubah" id="refreshPesanSaya" type="button">Muat Ulang</button>
    </div>

    <div id="pesanSayaNotifBox" style="display:none;margin-top:10px"></div>
    <div id="pesanSayaList" style="margin-top:12px"></div>
  </div>
</div>`,
init:function(){
  function $(i){return document.getElementById(i)}
  if(!Akun.sudah()){Akun.balik="#/pesan-saya";location.hash="#/masuk";return}

  var MY_ORDERS_KEY="KW_PESANAN_SAYA";
  var MY_NOTIFS_KEY="KW_NOTIF_PESANAN";

  function bacaPesananLokal(){
    try{var raw=localStorage.getItem(MY_ORDERS_KEY);return raw?JSON.parse(raw):[]}catch(e){return []}
  }
  function simpanPesananLokal(arr){
    try{localStorage.setItem(MY_ORDERS_KEY,JSON.stringify(arr.slice(0,30)))}catch(e){}
  }
  function bacaNotifLokal(){
    try{var raw=localStorage.getItem(MY_NOTIFS_KEY);return raw?JSON.parse(raw):[]}catch(e){return []}
  }
  function simpanNotifLokal(arr){
    try{localStorage.setItem(MY_NOTIFS_KEY,JSON.stringify(arr.slice(0,15)))}catch(e){}
  }
  function tambahNotif(nomor,labelBaru,letakBaru){
    var list=bacaNotifLokal();
    list.unshift({
      id:Date.now()+"_"+Math.random().toString(36).slice(2,6),
      nomor:nomor,
      label:labelBaru,
      pesan:"Pesanan #"+nomor+" berubah menjadi "+labelBaru+" — "+letakBaru,
      waktu:new Date().toLocaleTimeString("id-ID",{hour:"2-digit",minute:"2-digit"})
    });
    simpanNotifLokal(list);
  }
  function formatRupiah(val){
    if(typeof val==="string"&&val.trim().indexOf("Rp")===0)return val.trim();
    var num=Number(val)||0;
    return num>0?"Rp "+num.toString().replace(/\B(?=(\d{3})+(?!\d))/g,"."):"Rp 0";
  }
  function formatStatusPelanggan(rawStatus){
    var s=String(rawStatus||"menunggu").toLowerCase().trim();
    if(s.indexOf("batal")>=0||s.indexOf("cancel")>=0||s.indexOf("tolak")>=0){
      return {label:"Dibatalkan",letak:"Pesanan dibatalkan · tidak dilanjutkan ke pickup",warna:"#b91c1c",bg:"#fef2f2",border:"#fecaca",bubbleBg:"#fffafa"};
    }
    if(s.indexOf("selesai")>=0||s.indexOf("complet")>=0||s.indexOf("done")>=0){
      return {label:"Pesanan Selesai",letak:"Pesanan sudah selesai dan siap diambil di Kedai Wulan",warna:"#15803d",bg:"#dcfce7",border:"#86efac",bubbleBg:"#f7fef9"};
    }
    if(s.indexOf("disiap")>=0||s.indexOf("dibuat")>=0||s.indexOf("buat")>=0||s.indexOf("proses")>=0||s.indexOf("process")>=0||s.indexOf("racik")>=0){
      return {label:"Pesanan Sedang Dibuat",letak:"Pesanan sedang dibuat / disiapkan di Kedai Wulan (Self-Pickup)",warna:"#b45309",bg:"#fef3c7",border:"#fcd34d",bubbleBg:"#fffdf7"};
    }
    if(s.indexOf("konfirm")>=0||s.indexOf("confirm")>=0||s.indexOf("terima")>=0||s.indexOf("accept")>=0||s.indexOf("siap")>=0||s.indexOf("ready")>=0||s.indexOf("ambil")>=0||s.indexOf("pickup")>=0){
      return {label:"Dikonfirmasi",letak:"Sudah dikonfirmasi admin · masuk antrean pembuatan di Kedai Wulan",warna:"#1d4ed8",bg:"#dbeafe",border:"#93c5fd",bubbleBg:"#f8fbff"};
    }
    return {label:"Menunggu Konfirmasi",letak:"Pesanan sudah masuk ke admin · menunggu konfirmasi",warna:"#4b5563",bg:"#f3f4f6",border:"#e5e7eb",bubbleBg:"#ffffff"};
  }
  function gambarNotif(){
    var box=$("pesanSayaNotifBox");
    var badge=$("pesanSayaBadge");
    var notifs=bacaNotifLokal();
    if(badge){
      if(notifs.length>0){
        badge.style.display="inline-block";
        badge.textContent=notifs.length+" Baru";
      }else{
        badge.style.display="none";
      }
    }
    if(!box)return;
    if(!notifs.length){
      box.style.display="none";
      box.innerHTML="";
      return;
    }
    box.style.display="block";
    box.innerHTML='<div style="background:#fdf2f8;border:1.5px solid #f9a8d4;border-radius:16px;padding:10px 12px">'+
      '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px">'+
        '<span style="font-size:12px;font-weight:800;color:#be185d">🔔 Notifikasi Status Pesanan</span>'+
        '<button type="button" id="clearNotifBtn" style="border:1px solid #f9a8d4;background:#fff;color:#be185d;font-size:11px;font-weight:700;padding:3px 9px;border-radius:999px;cursor:pointer">Tandai Dibaca</button>'+
      '</div>'+
      notifs.slice(0,5).map(function(n){
        return '<div style="background:#fff;border:1px solid #fce7f3;border-radius:12px;padding:8px 10px;margin-top:6px;font-size:12px;color:#1f2937">'+
          '<b>'+n.pesan+'</b>'+
          '<div style="font-size:10.5px;color:#9ca3af;margin-top:2px">Pukul '+n.waktu+'</div>'+
        '</div>';
      }).join("")+
    '</div>';
    var btnClear=$("clearNotifBtn");
    if(btnClear){
      btnClear.onclick=function(){
        simpanNotifLokal([]);
        gambarNotif();
      };
    }
  }
  function gambarBubble(list){
    var box=$("pesanSayaList");
    if(!box)return;
    gambarNotif();
    if(!list||!list.length){
      box.innerHTML='<div style="border:1px dashed #f9a8d4;border-radius:18px;padding:16px;background:#fffafd;text-align:center;font-size:12.5px;color:#6b7280">Belum ada pesanan tersimpan di perangkat ini. Klik <b>← Form Pesan</b> untuk membuat pesanan baru.</div>';
      return;
    }
    box.innerHTML=list.map(function(o){
      var st=formatStatusPelanggan(o.status);
      var jadwal=(o.tanggal&&o.tanggal!=="-")?(o.tanggal+(o.jam?" · "+o.jam:"")):"Jadwal belum tercatat";
      var totalTampil=formatRupiah(o.total);
      return '<div style="border:1.5px solid '+st.border+';border-radius:20px;padding:13px 14px;margin-bottom:10px;background:'+st.bubbleBg+';box-shadow:0 4px 12px rgba(236,72,153,0.06)">'+
        '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">'+
          '<span style="font-size:13px;font-weight:800;color:#be185d;background:#fdf2f8;padding:4px 10px;border-radius:999px">🛒 #'+o.nomor+'</span>'+
          '<span style="font-size:11.5px;font-weight:800;padding:4px 11px;border-radius:999px;color:'+st.warna+';background:'+st.bg+'">'+st.label+'</span>'+
        '</div>'+
        '<div style="margin-top:9px;background:#fff;border:1px solid #f3f4f6;border-radius:14px;padding:9px 11px;font-size:12px;color:#1f2937">'+
          '<b>Letak &amp; Status:</b> '+st.letak+
        '</div>'+
        '<div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px;font-size:11px;color:#4b5563">'+
          '<span style="background:#fff;border:1px solid #f3f4f6;padding:3px 9px;border-radius:999px">Pickup: '+jadwal+'</span>'+
          '<span style="background:#fff;border:1px solid #f3f4f6;padding:3px 9px;border-radius:999px">Bayar: '+(o.metode||"-")+'</span>'+
          (totalTampil&&totalTampil!=="Rp 0"?'<span style="background:#fff;border:1px solid #f3f4f6;padding:3px 9px;border-radius:999px;font-weight:700;color:#111827">'+totalTampil+'</span>':'')+
        '</div>'+
        (o.ringkas?'<div style="font-size:11.5px;color:#4b5563;margin-top:8px"><b>Item:</b> '+o.ringkas+'</div>':'')+
        (o.catatan?'<div style="font-size:11.5px;color:#6b7280;margin-top:3px"><b>Catatan:</b> '+o.catatan+'</div>':'')+
      '</div>';
    }).join("");
  }
  function petaRowSupabase(r){
    var items=Array.isArray(r.pesanan_item)?r.pesanan_item:[];
    var ringkas=items.map(function(i){return (i.nama||"Item")+(Number(i.jumlah)>1?" ×"+i.jumlah:"")}).join(", ");
    return {
      nomor:r.nomor,
      status:r.status||"menunggu",
      tanggal:r.tanggal_ambil||"-",
      jam:r.jam_ambil||"",
      metode:r.metode_bayar==="Qris"?"QRIS":(r.metode_bayar||"-"),
      total:formatRupiah(r.total),
      ringkas:ringkas,
      catatan:r.catatan||""
    };
  }
  function sinkronSupabase(beriToast){
    var lokal=bacaPesananLokal();
    gambarBubble(lokal);
    if(!window.sb||!window.sb.from)return;

    var ambilUserId=Promise.resolve(null);
    if(window.sb.auth&&typeof window.sb.auth.getUser==="function"){
      ambilUserId=window.sb.auth.getUser().then(function(u){return u&&u.data&&u.data.user?u.data.user.id:null}).catch(function(){return null});
    }

    ambilUserId.then(function(uid){
      var queries=[];
      var nomorList=lokal.map(function(x){return x.nomor}).filter(Boolean);
      if(nomorList.length){
        queries.push(window.sb.from("pesanan").select("*, pesanan_item(*)").in("nomor",nomorList));
      }
      if(uid){
        queries.push(window.sb.from("pesanan").select("*, pesanan_item(*)").eq("user_id",uid).order("dibuat_pada",{ascending:false}).limit(25));
      }
      if(!queries.length)return;

      Promise.all(queries).then(function(results){
        var mapRow={};
        results.forEach(function(res){
          if(res&&!res.error&&Array.isArray(res.data)){
            res.data.forEach(function(r){if(r.nomor)mapRow[String(r.nomor)]=r});
          }
        });
        var keys=Object.keys(mapRow);
        if(!keys.length)return;

        var adaPerubahan=false;
        var ringkasPerubahan=[];
        var lokalByNomor={};
        lokal.forEach(function(x){if(x.nomor)lokalByNomor[String(x.nomor)]=x});

        var merged=lokal.map(function(item){
          var match=mapRow[String(item.nomor)];
          if(!match)return item;
          var mapped=petaRowSupabase(match);
          if(match.status&&String(match.status)!==String(item.status)){
            var infoLama=formatStatusPelanggan(item.status);
            var infoBaru=formatStatusPelanggan(match.status);
            adaPerubahan=true;
            if(infoLama.label!==infoBaru.label){
              tambahNotif(item.nomor,infoBaru.label,infoBaru.letak);
              ringkasPerubahan.push("#"+item.nomor+" → "+infoBaru.label);
            }
          }
          return Object.assign({},item,{
            status:match.status||item.status,
            catatan:match.catatan||item.catatan,
            total:Number(match.total)>0?formatRupiah(match.total):item.total,
            ringkas:mapped.ringkas||item.ringkas,
            tanggal:mapped.tanggal!="-"?mapped.tanggal:item.tanggal,
            jam:mapped.jam||item.jam,
            metode:mapped.metode!="-"?mapped.metode:item.metode
          });
        });

        keys.forEach(function(no){
          if(!lokalByNomor[no]){
            merged.unshift(petaRowSupabase(mapRow[no]));
            adaPerubahan=true;
          }
        });

        simpanPesananLokal(merged);
        gambarBubble(merged);
        if(adaPerubahan&&beriToast&&ringkasPerubahan.length&&typeof toast==="function"){
          toast("Notifikasi baru: "+ringkasPerubahan.join(", "));
        }
      }).catch(function(){});
    });
  }

  if($("backToPesan")){
    $("backToPesan").onclick=function(){location.hash="#/pesan"};
  }
  if($("refreshPesanSaya")){
    $("refreshPesanSaya").onclick=function(){
      sinkronSupabase(true);
      if(typeof toast==="function")toast("Status pesanan diperbarui");
    };
  }
  sinkronSupabase(true);
  clearInterval(window._psPoll);
  window._psPoll=setInterval(function(){
    if(!$("pesanSayaList")){clearInterval(window._psPoll);return}
    sinkronSupabase(false);
  },15000);
}};
Pages.pesanSaya=Pages["pesan-saya"];