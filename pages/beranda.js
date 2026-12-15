Pages.beranda={
html:`<div class="app">
  <div class="row"><div class="eyebrow">Handmade dessert · Kedai Wulan</div><a class="bln" id="bLog" href="#/masuk">Masuk</a></div>
  <h1 class="bh1">Kecil, manis,<br><i>bikin bahagia.</i></h1>
  <p class="lead">Mochi lembut dan lukchup penuh warna, dibuat segar dalam batch kecil untuk setiap momenmu.</p>
  <a class="bbtn main" href="#/pesan">Pesan <span>➜</span></a>
  <a class="bbtn" href="#/racik">Racik sendiri</a>

  <div class="card brate">
    <div class="rrow"><b id="rrB">4.9 ★</b><span id="rrS">500+ pesanan manis</span><button class="rrate" id="bRate" type="button">Beri rating ›</button></div>
    <div class="hero"><div class="heroimg" id="heroImg">🍡</div><div class="fresh">freshly<br>made</div></div>
    <div class="chip2">Lembut di luar<br>Surprise di dalam</div>
  </div>

  <section class="top3" id="top3s">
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
  var MOC=[["m-marshmallow","Mochi Marshmallow","🍡",P1,5000,"Best seller","Marshmallow lembut"],["m-strawberry","Mochi Strawberry","🍓",P2,5000,"","Strawberry segar"],["m-mango","Mochi Mango","🥭",P3,5000,"","Cream putih, mangga manis"],
    ["m-redvelvet","Mochi Red Velvet","🍰",P4,5000,"","Red velvet, krim keju"],["m-strawberryjam","Mochi Strawberry Jam","🍫",P4,5000,"","Selai strawberry"],["m-dubai","Mochi Dubai","🍪",P4,7000,"","Dubai Chewy Cookie"],["m-oreo","Mochi Oreo","🍪",P4,5000,"","Cream putih, oreo"]];
  var LUK=[["leci","Lukchup Leci","🍒",P1,2000,"Best seller","Kacang Hijau"],["alpukat","Lukchup Alpukat","🥑",P2,2000,"","Kacang Hijau"],["pisang","Lukchup Pisang","🍌",P3,2000,"","Kacang Hijau"],["strawberry","Lukchup Strawberry","🍓",P4,5000,"","Kacang Hijau"],["jagung","Lukchup Jagung","🌽","rgba(255,200,60,.35)",5000,"","Kacang Hijau"],["cabai","Lukchup Cabai","🌶️","rgba(255,90,90,.3)",5000,"","Kacang Hijau"],["peach","Lukchup Peach","🍑","rgba(255,170,140,.45)",5000,"","Kacang Hijau"]];
  // Top 3: [id, nama, terjual, warna, emoji]
  var TOP=[["m-strawberry",186,"#ffcadb","🍓"],["pisang",164,"#ecd989","🍌"],["m-dubai",132,"#d0eec9","🍪"]];
  var P={};MOC.concat(LUK).forEach(function(p){P[p[0]]=p});
  Rating.produk=MOC.concat(LUK).map(function(p){return p[1]});
  $("bRate").onclick=function(){Rating.buka()};
  var loc={},tab="mochi",STOK={};
  function view(){var b=$("cartbar");if(!b)return;var h=Cart.hitung();b.hidden=!h.n;$("cinfo").textContent=h.n+" item · "+Cart.rp(h.t)}
  Cart.view=view;
  $("heroImg").innerHTML=Gambar.umum("hero","🍡","");
  function add(id,q){
    var p=P[id];
    if(STOK[id]&&(!STOK[id].tersedia||STOK[id].stok<=0)){toast(p[1]+" sedang habis");return}
    if(id==="m-dubai"&&!Cart.menu[id])toast("Mochi Dubai hanya diambil hari Jumat (pesan paling lambat Rabu 18.00)");
    else toast("Ditambahkan ke keranjang");
    Cart.tambah(id,p[1],p[4],q);
  }
  function drawTop(L){
    $("top3").innerHTML=L.map(function(t,i){var p=P[t[0]];if(!p)return "";return '<div class="trow"><span class="rk">0'+(i+1)+'</span><div class="tic" style="background:'+t[2]+'">'+Gambar.produk(t[0],t[3],"",p[1])+'</div><div class="tn"><b>'+p[1]+'</b><span>'+t[1]+' terjual</span></div><button class="tplus" data-id="'+t[0]+'" aria-label="Tambah '+p[1]+'">+</button></div>'}).join("");
  }
  drawTop(TOP);
  $("top3").onclick=function(e){var b=e.target.closest(".tplus");if(b)add(b.getAttribute("data-id"),1)};
  function draw(){
    $("tMochi").className=tab==="mochi"?"on":"";$("tLuk").className=tab==="luk"?"on":"";
    $("menu").innerHTML=(tab==="mochi"?MOC:LUK).map(function(p){var q=loc[p[0]]||1;
      var hb=STOK[p[0]]&&(!STOK[p[0]].tersedia||STOK[p[0]].stok<=0);
      return '<div class="pcard'+(hb?' habis':'')+'"><div class="pimg" style="background:'+p[3]+'">'+(p[5]?'<span class="bs">'+p[5]+'</span>':'')+(Gambar.produk(p[0],p[2],"",p[1]))+'</div><div class="pn">'+p[1]+'</div><div class="ps">'+(p[6]||"&nbsp;")+'</div><div class="pr"><b>'+Cart.rp(p[4])+'</b><div class="qs"><button data-a="m" data-id="'+p[0]+'" aria-label="Kurangi"'+(hb?' disabled':'')+'>−</button><b>'+q+'</b><button data-a="p" data-id="'+p[0]+'" aria-label="Tambah"'+(hb?' disabled':'')+'>+</button></div><button class="addb" data-a="add" data-id="'+p[0]+'"'+(hb?' disabled':'')+'>'+(hb?'Habis':'Tambahkan')+'</button></div></div>'}).join("");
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
  // Data dari database (kalau Supabase aktif): harga, stok, rating, Top 3
  if(window.sb){$("rrB").textContent="– ★";$("rrS").textContent="Memuat…";$("top3s").style.display="none"}
  Pesanan.produk().then(function(L){if(!L)return;L.forEach(function(r){var p=P[r.id];if(p)p[4]=r.harga;STOK[r.id]=r});draw()});
  Pesanan.rating().then(function(r){if(!r)return;if(r.jumlah>0){$("rrB").textContent=r.rata+" ★";$("rrS").textContent=r.jumlah+" ulasan"}else{$("rrB").textContent="Baru ★";$("rrS").textContent="Belum ada ulasan"}});
  Pesanan.topProduk().then(function(L){if(!L)return;var w={"m-strawberry":"#ffcadb",pisang:"#ecd989","m-dubai":"#d0eec9"};
    var d=L.filter(function(r){return P[r.produk_id]}).map(function(r){return [r.produk_id,r.terjual,w[r.produk_id]||"#ffcadb",P[r.produk_id][2]]});
    if(d.length){drawTop(d);$("top3s").style.display=""}});
}};
