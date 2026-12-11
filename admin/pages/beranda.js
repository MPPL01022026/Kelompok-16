Pages.beranda={
html:`<header class="ad-head">
  <button class="ad-out" id="adOut">Keluar</button>
  <small id="adDate"></small>
  <h1 id="adHi">HALO, Admin!</h1>
  <span>Semoga harimu semanis mochi.</span>
</header>
<div class="app ad-app">
  <small class="ad-k">RINGKASAN MINGGU INI</small>
  <h2 class="ad-t">Bisnis makin manis</h2>
  <div class="ad-two">
    <div class="ad-stat" style="background:var(--chip)"><i>🧾</i><small>Omzet Mingguan</small><b id="adOm">-</b><span id="adOmN"></span></div>
    <div class="ad-stat" style="background:var(--ad-peach)"><i>🛍️</i><small>Total Pesanan</small><b id="adTot">-</b><span id="adTotN"></span></div>
  </div>
  <div class="ad-top"><i>✨</i><div><small>Terlaris minggu ini</small><b id="adTopN">-</b><span id="adTopB"></span></div><em>🍡</em></div>
  <div class="ad-chart">
    <div class="ad-ch"><div><small>Penjualan Mingguan</small><b id="adSum">-</b></div><span class="ad-badge" id="adGr"></span></div>
    <div class="ad-bars" id="adBars"></div>
  </div>
  <a class="ad-pend" href="#/pesanan"><i>🛍️</i><div><b id="adPend">0 pesanan menunggu</b><span id="adPendS">Yuk, cek pesanan masuk hari ini</span></div><em>➜</em></a>
</div>`,
init:function(){
  function $(i){return document.getElementById(i)}
  function rp(n){return "Rp "+n.toString().replace(/\B(?=(\d{3})+(?!\d))/g,".")}
  var D=["MINGGU","SENIN","SELASA","RABU","KAMIS","JUM’AT","SABTU"],M=["JANUARI","FEBRUARI","MARET","APRIL","MEI","JUNI","JULI","AGUSTUS","SEPTEMBER","OKTOBER","NOVEMBER","DESEMBER"],t=new Date();
  $("adDate").textContent=D[t.getDay()]+", "+t.getDate()+" "+M[t.getMonth()];
  $("adOut").onclick=function(){Api.keluar().then(function(){location.hash="#/login"})};
  Api.admin().then(function(a){$("adHi").textContent="HALO, "+a.name+"!"});
  Api.ringkasan().then(function(r){
    var tot=r.harian.reduce(function(s,x){return s+x[1]},0),max=Math.max.apply(null,r.harian.map(function(x){return x[1]}).concat([1]));
    $("adOm").textContent="Rp "+(r.omzet/1e6).toFixed(1).replace(".",",")+"jt";
    $("adOmN").innerHTML=r.omzetNaik==null?"Belum ada data minggu lalu":'<u>+'+r.omzetNaik+'%</u> dari minggu lalu';
    $("adTot").textContent=r.totalPesanan;
    $("adTotN").innerHTML=r.pesananBaru?'<u>+'+r.pesananBaru+'</u> pesanan baru':"Belum ada pesanan baru";
    $("adTopN").textContent=r.terlaris?r.terlaris.name:"Belum ada penjualan";
    $("adTopB").textContent=r.terlaris?r.terlaris.box+" box terjual minggu ini":"Produk terlaris akan muncul di sini";
    $("adSum").textContent=rp(tot);
    $("adGr").textContent=r.growth==null?"":String(r.growth).replace(".",",")+" %";$("adGr").style.display=r.growth==null?"none":"";
    $("adPend").textContent=r.pending?r.pending+" pesanan menunggu":"Belum ada pesanan menunggu";
    $("adPendS").textContent=r.pending?"Yuk, cek pesanan masuk hari ini":"Pesanan baru akan muncul di sini";
    $("adBars").innerHTML=r.harian.map(function(x){return '<div class="ad-bar"><span style="height:'+(x[1]?Math.max(4,Math.round(x[1]/max*100)):3)+'%;'+(x[1]?'':'opacity:.35')+'" title="'+rp(x[1])+'"></span><small>'+x[0]+'</small></div>'}).join("");
  }).catch(function(e){toast((e&&e.message)||"Gagal memuat ringkasan")});
}};
