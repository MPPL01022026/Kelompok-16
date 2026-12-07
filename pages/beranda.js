Pages.beranda={
html:`<div class="app">
  <div class="row"><div class="eyebrow">Handmade dessert · Kedai Wulan</div><a class="bln" id="bLog" href="#/masuk">Masuk</a></div>
  <h1 class="bh1">Kecil, manis,<br><i>bikin bahagia.</i></h1>
  <p class="lead">Mochi lembut dan lukchup penuh warna, dibuat segar dalam batch kecil untuk setiap momenmu.</p>
  <a class="bbtn main" href="#/pesan">Pesan <span>➜</span></a>
  <a class="bbtn" href="#/racik">Racik sendiri</a>

  <div class="card brate">
    <div class="rrow"><b>4.9 ★</b><span>500+ pesanan manis</span><button class="rrate" id="bRate" type="button">Beri rating ›</button></div>
    <div class="hero"><div class="heroimg">🍡</div><div class="fresh">freshly<br>made</div></div>
    <div class="chip2">Lembut di luar<br>Surprise di dalam</div>
  </div>

  <section class="top3">
    <small>PILIHAN PELANGGAN</small>
    <h2>Top 3 minggu ini</h2>
    <span class="sub">● Tersinkron dari penjualan</span>
    <div id="top3"></div>
  </section>

  <small class="mk">MENU KEDAI WULAN</small>
  <h2 class="mh">Temukan favoritmu</h2>
  <div class="seg"><button id="tMochi" class="on">Mochi</button><button id="tLuk">Lukchup</button></div>
  <div id="menu"></div>
  <div class="cartbar" id="cartbar" hidden><span id="cinfo"></span><button id="cbtn">Lihat keranjang ➜</button></div>
</div>`,
init:function(){
  function $(i){return document.getElementById(i)}
  var P1="rgba(230,81,117,.29)",P2="rgba(208,238,201,.71)",P3="rgba(249,201,1,.3)",P4="rgba(255,124,165,.54)";
  // [id, nama, emoji, warna panel, harga, lencana, keterangan]
  var MOC=[["m-marshmallow","Mochi Marshmallow","🍡",P1,2000,"Best seller","Marshmallow lembut"],["m-strawberry","Mochi Strawberry","🍓",P2,2000,"","Strawberry segar"],["m-mango","Mochi Mango","🥭",P3,5000,"","Cream putih, mangga manis"],
    ["m-redvelvet","Mochi Red Velvet","🍰",P4,5000,"","Red velvet, krim keju"],["m-strawberryjam","Mochi Strawberry Jam","🍫",P4,5000,"","Selai strawberry"],["m-dubai","Mochi Dubai","🍪",P4,5000,"","Dubai Chewy Cookie"],["m-oreo","Mochi Oreo","🍪",P4,5000,"","Cream putih, oreo"]];
  var LUK=[["leci","Lukchup Leci","🍒",P1,2000,"Best seller","Kacang Hijau"],["alpukat","Lukchup Alpukat","🥑",P2,2000,"","Kacang Hijau"],["pisang","Lukchup Pisang","🍌",P3,2000,"","Kacang Hijau"],["strawberry","Lukchup Strawberry","🍓",P4,5000,"","Kacang Hijau"],["jagung","Lukchup Jagung","🌽","rgba(255,200,60,.35)",5000,"","Kacang Hijau"],["cabai","Lukchup Cabai","🌶️","rgba(255,90,90,.3)",5000,"","Kacang Hijau"],["peach","Lukchup Peach","🍑","rgba(255,170,140,.45)",5000,"","Kacang Hijau"]];
  // Top 3: [id, nama, terjual, warna, emoji]
  var TOP=[["m-strawberry",186,"#ffcadb","🍓"],["pisang",164,"#ecd989","🍌"],["m-dubai",132,"#d0eec9","🍪"]];
  var P={};MOC.concat(LUK).forEach(function(p){P[p[0]]=p});
  Rating.produk=MOC.concat(LUK).map(function(p){return p[1]});
  $("bRate").onclick=function(){Rating.buka()};
  var loc={},tab="mochi";
  function view(){var b=$("cartbar");if(!b)return;var h=Cart.hitung();b.hidden=!h.n;$("cinfo").textContent=h.n+" item · "+Cart.rp(h.t)}
  Cart.view=view;
  function add(id,q){
    var p=P[id];
    if(id==="m-dubai"&&!Cart.menu[id])toast("Mochi Dubai hanya diambil hari Jumat (pesan paling lambat Rabu 18.00)");
    else toast("Ditambahkan ke keranjang");
    Cart.tambah(id,p[1],p[4],q);
  }
  $("top3").innerHTML=TOP.map(function(t,i){var p=P[t[0]];return '<div class="trow"><span class="rk">0'+(i+1)+'</span><div class="tic" style="background:'+t[2]+'">'+t[3]+'</div><div class="tn"><b>'+p[1]+'</b><span>'+t[1]+' terjual</span></div><button class="tplus" data-id="'+t[0]+'" aria-label="Tambah '+p[1]+'">+</button></div>'}).join("");
  $("top3").onclick=function(e){var b=e.target.closest(".tplus");if(b)add(b.getAttribute("data-id"),1)};
  function draw(){
    $("tMochi").className=tab==="mochi"?"on":"";$("tLuk").className=tab==="luk"?"on":"";
    $("menu").innerHTML=(tab==="mochi"?MOC:LUK).map(function(p){var q=loc[p[0]]||1;
      return '<div class="pcard"><div class="pimg" style="background:'+p[3]+'">'+(p[5]?'<span class="bs">'+p[5]+'</span>':'')+'<span class="em">'+p[2]+'</span></div><div class="pn">'+p[1]+'</div><div class="ps">'+(p[6]||"&nbsp;")+'</div><div class="pr"><b>'+Cart.rp(p[4])+'</b><div class="qs"><button data-a="m" data-id="'+p[0]+'" aria-label="Kurangi">−</button><b>'+q+'</b><button data-a="p" data-id="'+p[0]+'" aria-label="Tambah">+</button></div><button class="addb" data-a="add" data-id="'+p[0]+'">Tambahkan</button></div></div>'}).join("");
  }
  $("menu").onclick=function(e){var b=e.target.closest("button[data-a]");if(!b)return;var id=b.getAttribute("data-id"),a=b.getAttribute("data-a"),q=loc[id]||1;
    if(a==="p")loc[id]=Math.min(q+1,20);else if(a==="m")loc[id]=Math.max(q-1,1);else{add(id,q);loc[id]=1}
    draw()};
  $("tMochi").onclick=function(){tab="mochi";draw()};$("tLuk").onclick=function(){tab="luk";draw()};
  $("cbtn").onclick=function(){Cart.buka()};
  var lg=$("bLog");
  function akun(){lg.textContent=Akun.sudah()?"Keluar":"Masuk";lg.setAttribute("href",Akun.sudah()?"#/beranda":"#/masuk")}
  lg.onclick=function(e){if(Akun.sudah()){e.preventDefault();Akun.keluar();akun();toast("Kamu sudah keluar")}};
  akun();draw();Cart.notif();
}};
