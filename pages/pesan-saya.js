function formatStatusCustomer(st){
  var s=String(st||"menunggu").toLowerCase().trim();
  if(s==="diproses"||s==="sedang diproses"||s==="sedang_diproses"||s==="proses"){
    return {label:"Sedang Diproses",bg:"#fef3c7",color:"#b45309",border:"#fcd34d"};
  }
  if(s==="selesai"||s==="done"){
    return {label:"Selesai",bg:"#dcfce7",color:"#15803d",border:"#86efac"};
  }
  if(s==="batal"||s==="dibatalkan"||s==="cancelled"||s==="canceled"){
    return {label:"Dibatalkan",bg:"#fee2e2",color:"#b91c1c",border:"#fca5a5"};
  }
  return {label:"Menunggu",bg:"#fce7f3",color:"#be185d",border:"#f9a8d4"};
}

function formatHargaAman(val){
  if(typeof val==="number"){
    return typeof formatRupiah==="function"?formatRupiah(val):("Rp "+val.toLocaleString("id-ID"));
  }
  var num=Number(String(val||"").replace(/[^\d.-]/g,""));
  if(num>0&&typeof formatRupiah==="function")return formatRupiah(num);
  if(num>0)return "Rp "+num.toLocaleString("id-ID");
  return val||"Rp 0";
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
    total:formatHargaAman(r.total),
    ringkas:ringkas,
    catatan:r.catatan||""
  };
}

function sinkronSupabase(beriToast){
  var MY_ORDERS_KEY="KW_PESANAN_SAYA";
  var MY_NOTIFS_KEY="KW_NOTIF_PESANAN";

  function bacaLokal(){
    try{var raw=localStorage.getItem(MY_ORDERS_KEY);return raw?JSON.parse(raw):[]}catch(e){return []}
  }
  function simpanLokal(arr){
    try{localStorage.setItem(MY_ORDERS_KEY,JSON.stringify(arr||[]))}catch(e){}
  }
  function bacaNotif(){
    try{var raw=localStorage.getItem(MY_NOTIFS_KEY);return raw?JSON.parse(raw):[]}catch(e){return []}
  }
  function simpanNotif(arr){
    try{localStorage.setItem(MY_NOTIFS_KEY,JSON.stringify(arr||[]))}catch(e){}
  }

  var lokal=bacaLokal();
  if(typeof gambarBubble==="function")gambarBubble(lokal);
  if(!window.sb||!window.sb.from)return Promise.resolve();

  var nomorList=lokal.map(function(x){return x.nomor}).filter(Boolean);
  var queries=[];
  if(nomorList.length){
    queries.push(
      window.sb.from("pesanan")
        .select("nomor,status,catatan,total,tanggal_ambil,jam_ambil,metode_bayar,user_id,pesanan_item")
        .in("nomor",nomorList)
    );
  }

  var ambilUid=Promise.resolve(null);
  if(window.sb.auth&&typeof window.sb.auth.getUser==="function"){
    ambilUid=window.sb.auth.getUser()
      .then(function(u){return u&&u.data&&u.data.user?u.data.user.id:null})
      .catch(function(){return null});
  }

  return ambilUid.then(function(uid){
    if(uid){
      queries.push(
        window.sb.from("pesanan")
          .select("nomor,status,catatan,total,tanggal_ambil,jam_ambil,metode_bayar,user_id,pesanan_item")
          .eq("user_id",uid)
          .order("dibuat_pada",{ascending:false})
          .limit(25)
      );
    }
    if(!queries.length)return;

    return Promise.all(queries).then(function(results){
      var mapRow={};
      results.forEach(function(res){
        if(res&&!res.error&&Array.isArray(res.data)){
          res.data.forEach(function(r){if(r.nomor)mapRow[String(r.nomor)]=r});
        }else if(res&&res.error&&beriToast&&typeof toast==="function"){
          toast("Gagal sinkron: "+res.error.message);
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
        var lamaInfo=formatStatusCustomer(item.status);
        var baruInfo=formatStatusCustomer(match.status);

        if(String(match.status||"").toLowerCase()!==String(item.status||"").toLowerCase()){
          adaPerubahan=true;
          var notifs=bacaNotif();
          notifs.unshift({
            nomor:item.nomor,
            status:baruInfo.label,
            waktu:new Date().toLocaleTimeString("id-ID",{hour:"2-digit",minute:"2-digit"})
          });
          simpanNotif(notifs.slice(0,20));
          ringkasPerubahan.push("#"+item.nomor+" → "+baruInfo.label);
        }

        var hargaBaru=formatHargaAman(match.total);
        return Object.assign({},item,{
          status:match.status||item.status,
          catatan:match.catatan||item.catatan,
          total:(hargaBaru!=="Rp 0"?hargaBaru:formatHargaAman(item.total)),
          tanggal:mapped.tanggal!=="-"?mapped.tanggal:item.tanggal,
          jam:mapped.jam||item.jam,
          metode:mapped.metode!=="-"?mapped.metode:item.metode,
          ringkas:mapped.ringkas||item.ringkas,
          _labelStatus:lamaInfo.label!==baruInfo.label?baruInfo.label:item._labelStatus
        });
      });

      keys.forEach(function(no){
        if(!lokalByNomor[no]){
          merged.unshift(petaRowSupabase(mapRow[no]));
          adaPerubahan=true;
        }
      });

      simpanLokal(merged);
      if(typeof gambarBubble==="function")gambarBubble(merged);
      if(adaPerubahan&&beriToast&&ringkasPerubahan.length&&typeof toast==="function"){
        toast("Status diperbarui: "+ringkasPerubahan.join(", "));
      }
    }).catch(function(){});
  });
}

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
    function $(id){return document.getElementById(id)}

    if(window.Akun&&typeof Akun.sudah==="function"&&!Akun.sudah()){
      Akun.balik="#/pesan-saya";
      location.hash="#/masuk";
      return;
    }

    var MY_ORDERS_KEY="KW_PESANAN_SAYA";
    var MY_NOTIFS_KEY="KW_NOTIF_PESANAN";

    function bacaPesanan(){
      try{var raw=localStorage.getItem(MY_ORDERS_KEY);return raw?JSON.parse(raw):[]}catch(e){return []}
    }
    function bacaNotif(){
      try{var raw=localStorage.getItem(MY_NOTIFS_KEY);return raw?JSON.parse(raw):[]}catch(e){return []}
    }

    function renderTampilan(){
      var daftar=bacaPesanan();
      var notifs=bacaNotif();
      var listEl=$("pesanSayaList");
      var notifBox=$("pesanSayaNotifBox");
      var badgeEl=$("pesanSayaBadge");

      if(badgeEl){
        if(daftar.length>0){
          badgeEl.textContent=String(daftar.length);
          badgeEl.style.display="inline-flex";
        }else{
          badgeEl.style.display="none";
        }
      }

      if(notifBox){
        if(notifs.length>0){
          notifBox.style.display="block";
          notifBox.innerHTML=notifs.slice(0,5).map(function(n){
            return '<div style="padding:8px 12px;margin-bottom:6px;border-radius:12px;background:#fdf2f8;border:1px solid #fbcfe8;font-size:12px;color:#9d174d"><b>#'+(n.nomor||"-")+'</b> → <b>'+(n.status||"Diperbarui")+'</b>'+(n.waktu?' <span style="opacity:.7">('+n.waktu+')</span>':'')+'</div>';
          }).join("");
        }else{
          notifBox.style.display="none";
          notifBox.innerHTML="";
        }
      }

      if(listEl){
        if(!daftar.length){
          listEl.innerHTML='<div style="padding:16px;border-radius:14px;background:#fff5f8;border:1px dashed #f9a8d4;text-align:center;font-size:13px;color:#9d174d">Belum ada pesanan tercatat di perangkat ini.</div>';
          return;
        }
        listEl.innerHTML=daftar.map(function(item){
          var no=item.nomor||"-";
          var info=formatStatusCustomer(item.status);
          var tgl=[item.tanggal,item.jam].filter(Boolean).join(" · ");
          var totalTampil=formatHargaAman(item.total);
          return '<div style="padding:12px 14px;margin-bottom:10px;border-radius:16px;background:#fff;border:1.5px solid '+info.border+';box-shadow:0 4px 12px rgba(236,72,153,.08)">'
            +'<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px">'
            +'<b style="font-size:14px;color:#831843">Pesanan #'+no+'</b>'
            +'<span style="font-size:11px;font-weight:800;padding:3px 10px;border-radius:999px;background:'+info.bg+';color:'+info.color+'">'+info.label+'</span>'
            +'</div>'
            +(item.ringkas?'<div style="font-size:12px;color:#374151;margin-bottom:4px">'+item.ringkas+'</div>':'')
            +'<div style="display:flex;justify-content:space-between;align-items:center;font-size:12px;color:#6b7280">'
            +'<span>'+(tgl||"-")+'</span>'
            +'<b style="color:#be185d">'+totalTampil+'</b>'
            +'</div>'
            +'</div>';
        }).join("");
      }
    }

    window.gambarBubble=function(){
      renderTampilan();
    };

    var btnBack=$("backToPesan");
    if(btnBack){
      btnBack.onclick=function(){location.hash="#/pesan"};
    }

    var btnRefresh=$("refreshPesanSaya");
    if(btnRefresh){
      btnRefresh.onclick=function(){
        renderTampilan();
        var p=sinkronSupabase(true);
        if(p&&typeof p.then==="function"){
          p.then(renderTampilan);
        }
      };
    }

    function jalankanSinkron(){
      renderTampilan();
      var p=sinkronSupabase(false);
      if(p&&typeof p.then==="function"){
        p.then(renderTampilan);
      }
    }

    var onVis=function(){
      if(!document.hidden&&location.hash==="#/pesan-saya"){
        jalankanSinkron();
      }
    };
    document.addEventListener("visibilitychange",onVis);

    jalankanSinkron();
  }
};

Pages.pesanSaya=Pages["pesan-saya"];