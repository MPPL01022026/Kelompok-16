Pages.beranda={
html:`<div class="app">
  <div class="row"><div class="eyebrow">Handmade dessert · Kedai Wulan</div><a class="bln" id="bLog" href="#/masuk">Masuk</a></div>
  <h1 class="bh1">Kecil, manis,<br><i>bikin bahagia.</i></h1>
 <div style="margin:10px 0 14px;border-radius:18px;overflow:hidden;background:#fff5f8;border:1.5px solid #f7c6d4;box-shadow:0 6px 18px rgba(230,81,117,.1)">
    <img src="ICON MOCHI N LUCKCHUP/owner-wulan.gif" alt="Owner Kedai Wulan" style="width:100%;height:auto;display:block">
  </div>
  <div id="bgMusicBox" style="display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 12px;margin:0 0 14px;border-radius:16px;background:#fff5f8;border:1.5px solid #f7c6d4;box-shadow:0 4px 12px rgba(230,81,117,.08)">
    <div style="min-width:0">
      <div style="font-size:11px;font-weight:800;color:#be185d">🎵 Lagu Kedai Wulan</div>
      <div id="bgMusicStatus" style="font-size:10px;color:#666;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">Satu_Gigitan_Bahagia.mp3</div>
    </div>
    <button type="button" id="bgMusicBtn" style="flex-shrink:0;padding:7px 14px;border-radius:999px;border:none;background:#ec4899;color:#fff;font-weight:700;font-size:11px;cursor:pointer">Putar</button>
    <audio id="bgAudio" src="Satu_Gigitan_Bahagia.mp3" loop preload="metadata"></audio>
  </div>
  <a class="bbtn main" href="#/pesan">Pesan <span>➜</span></a>
  <a class="bbtn" href="#/racik">Racik sendiri</a>

<div style="text-align:center;margin:9px 0 4px">
    <a href="#/pengembang" style="display:inline-flex;align-items:center;gap:6px;padding:7px 16px;border-radius:999px;background:#fff5f8;border:1px solid #f4bfd0;color:#b44b67;font-size:12px;font-weight:700;text-decoration:none;box-shadow:0 3px 10px rgba(230,81,117,.08)">
      <span>✨</span>
      <span>Tentang pengembang</span>
      <span>›</span>
    </a>
  </div>

  <!-- BANNER OVERSLIDE -->
  <div class="os-wrap" id="osBanner">
    <style>
      .os-wrap{position:relative;margin:14px -6px 16px;padding:6px 0 22px;overflow:hidden;user-select:none;touch-action:pan-y}
      .os-stage{position:relative;height:168px;display:flex;align-items:center;justify-content:center}

      /* Kartu Slide Mode Overslide */
      .os-slide{
        position:absolute;width:78%;max-width:295px;height:156px;border-radius:20px;padding:3.5px;
        background:#f7c6d4;
        transition:transform .42s cubic-bezier(.22,1,.36,1),opacity .42s ease,filter .42s ease,box-shadow .42s ease;
        cursor:pointer;will-change:transform;
      }
      .os-slide-in{width:100%;height:100%;border-radius:16.5px;overflow:hidden;background:#fde8ee;position:relative}
      .os-slide-in img{width:100%;height:100%;object-fit:cover;display:block;pointer-events:none}

      /* Posisi Tengah (Aktif) */
      .os-slide.is-center{
        z-index:3;transform:translateX(0) scale(1);opacity:1;filter:brightness(1);
        background:linear-gradient(120deg,#ff6b95,#ffb88c,#ff4d79,#ffd1a9,#ff6b95);
        background-size:260% 260%;
        animation:osBorderIdle 4s ease infinite;
        box-shadow:0 10px 24px rgba(230,81,117,.22);
      }

      /* Posisi Kiri & Kanan (Mengintip di belakang kartu tengah) */
      .os-slide.is-left{
        z-index:1;transform:translateX(-34%) scale(.84);opacity:.72;filter:brightness(.92);
        box-shadow:0 4px 12px rgba(0,0,0,.08);
      }
      .os-slide.is-right{
        z-index:1;transform:translateX(34%) scale(.84);opacity:.72;filter:brightness(.92);
        box-shadow:0 4px 12px rgba(0,0,0,.08);
      }

      /* Animasi Border Menyala Saat Digeser Kiri / Kanan */
      .os-wrap.swipe-left .os-slide.is-center,
      .os-wrap.swipe-right .os-slide.is-center{
        background:linear-gradient(90deg,#ff2e63,#ff9a44,#ffe66d,#ff2e63,#ff758f);
        background-size:300% 300%;
        box-shadow:0 0 0 3px rgba(255,107,149,.35),0 12px 28px rgba(255,77,121,.45);
      }
      .os-wrap.swipe-left .os-slide.is-center{animation:osSweepLeft .55s linear infinite}
      .os-wrap.swipe-right .os-slide.is-center{animation:osSweepRight .55s linear infinite}

      /* Kilau Cahaya pada Border saat Pindah Slide */
      .os-slide.is-center::after{
        content:"";position:absolute;inset:-2px;border-radius:22px;pointer-events:none;opacity:0;
        border:2.5px solid #fff;box-shadow:0 0 14px #ff6b95,inset 0 0 10px #ffb88c;
        transition:opacity .25s ease;
      }
      .os-wrap.swipe-left .os-slide.is-center::after,
      .os-wrap.swipe-right .os-slide.is-center::after{opacity:.9}

      /* Indikator Titik Bawah */
      .os-dots{position:absolute;bottom:2px;left:0;right:0;display:flex;justify-content:center;gap:6px;z-index:4}
      .os-dot{width:7px;height:7px;border-radius:999px;background:#f3bfd0;border:0;padding:0;cursor:pointer;transition:all .3s ease}
      .os-dot.active{width:20px;background:#e65175}

      @keyframes osBorderIdle{0%{background-position:0% 50%}50%{background-position:100% 50%}100%{background-position:0% 50%}}
      @keyframes osSweepLeft{0%{background-position:100% 50%}100%{background-position:0% 50%}}
      @keyframes osSweepRight{0%{background-position:0% 50%}100%{background-position:100% 50%}}
    </style>

    <div class="os-stage" id="osStage">
      <div class="os-slide is-center" data-idx="0">
        <div class="os-slide-in"><img src="ICON MOCHI N LUCKCHUP/ICON MOCHI/banner.jpeg" alt="Banner 1"></div>
      </div>
      <div class="os-slide is-right" data-idx="1">
        <div class="os-slide-in"><img src="ICON MOCHI N LUCKCHUP/ICON MOCHI/banner2.jpg" alt="Banner 2"></div>
      </div>
      <div class="os-slide is-left" data-idx="2">
        <div class="os-slide-in"><img src="ICON MOCHI N LUCKCHUP/ICON MOCHI/banner3.jpg" alt="Banner 3"></div>
      </div>
    </div>

    <div class="os-dots" id="osDots">
      <button type="button" class="os-dot active" data-dot="0"></button>
      <button type="button" class="os-dot" data-dot="1"></button>
      <button type="button" class="os-dot" data-dot="2"></button>
    </div>
  </div>

  <div class="card brate">
    <div class="rrow"><b id="rrB">4.9 ★</b><span id="rrS">500+ pesanan manis</span><button class="rrate" id="bRate" type="button">Beri rating ›</button></div>
    <div class="hero"><div class="heroimg" id="heroImg">🍡</div><div class="fresh">freshly<br>made</div></div>
    <div class="chip2">Lembut di luar<br>Surprise di dalam</div>
  </div>

  <div class="card" id="ulasanBox">
    <div class="row" style="margin-bottom:8px">
      <h2 style="margin:0;font-size:15px;font-weight:800">Ulasan Pelanggan</h2>
      <span id="ulasanCount" style="font-size:11px;color:var(--muted)">Memuat...</span>
    </div>
    <div id="ulasanList"></div>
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

  <div class="sheet" id="ulasanSheet">
    <div class="box">
      <div class="row" style="margin-bottom:10px">
        <h3 style="margin:0">Ulasan Pelanggan</h3>
        <span id="ulasanModalCount" style="font-size:11px;color:var(--muted)"></span>
      </div>
      <div id="ulasanModalList" style="max-height:55vh;overflow-y:auto;text-align:left"></div>
      <button class="alt" id="ulasanClose" type="button" style="margin-top:10px">Tutup</button>
    </div>
  </div>
</div>`,
init:function(){
  (function initBgMusic(){
    var audioEl=document.getElementById("bgAudio");
    var musicBtn=document.getElementById("bgMusicBtn");
    var musicStatus=document.getElementById("bgMusicStatus");
    if(!audioEl||!musicBtn)return;

    musicBtn.onclick=function(){
      if(audioEl.paused){
        audioEl.play().then(function(){
          musicBtn.textContent="Jeda";
          if(musicStatus)musicStatus.textContent="Sedang diputar · Satu_Gigitan_Bahagia.mp3";
        }).catch(function(){
          if(musicStatus)musicStatus.textContent="Gagal memutar audio";
        });
      }else{
        audioEl.pause();
        musicBtn.textContent="Putar";
        if(musicStatus)musicStatus.textContent="Dijeda · Satu_Gigitan_Bahagia.mp3";
      }
    };

    audioEl.onended=function(){
      musicBtn.textContent="Putar";
      if(musicStatus)musicStatus.textContent="Satu_Gigitan_Bahagia.mp3";
    };
  })();

  (function initOverslide(){
    var wrap=document.getElementById("osBanner");
    var stage=document.getElementById("osStage");
    if(!wrap||!stage)return;
    var slides=Array.prototype.slice.call(stage.querySelectorAll(".os-slide"));
    var dots=Array.prototype.slice.call(wrap.querySelectorAll(".os-dot"));
    var cur=0, total=slides.length, startX=0, dx=0, dragging=false, sweepTimer=null, autoTimer=null;

    function triggerBorderAnim(dir){
      wrap.classList.remove("swipe-left","swipe-right");
      void wrap.offsetWidth;
      wrap.classList.add(dir==="left"?"swipe-left":"swipe-right");
      clearTimeout(sweepTimer);
      sweepTimer=setTimeout(function(){wrap.classList.remove("swipe-left","swipe-right")},650);
    }

    function render(dir){
      if(dir)triggerBorderAnim(dir);
      var prev=(cur-1+total)%total;
      var next=(cur+1)%total;
      slides.forEach(function(el,i){
        el.style.transition="";
        el.style.transform="";
        el.classList.remove("is-center","is-left","is-right");
        if(i===cur)el.classList.add("is-center");
        else if(i===prev)el.classList.add("is-left");
        else if(i===next)el.classList.add("is-right");
      });
      dots.forEach(function(d,i){d.classList.toggle("active",i===cur)});
    }

    function goNext(){cur=(cur+1)%total;render("left")}
    function goPrev(){cur=(cur-1+total)%total;render("right")}

    function startAuto(){
      clearInterval(autoTimer);
      autoTimer=setInterval(function(){
        if(!document.getElementById("osBanner")){clearInterval(autoTimer);return;}
        goNext();
      },4000);
    }

    slides.forEach(function(el,i){
      el.addEventListener("click",function(){
        if(Math.abs(dx)>8)return;
        if(el.classList.contains("is-right"))goNext();
        else if(el.classList.contains("is-left"))goPrev();
        startAuto();
      });
    });

    dots.forEach(function(d,i){
      d.addEventListener("click",function(){
        if(i===cur)return;
        var dir=i>cur?"left":"right";
        cur=i;render(dir);startAuto();
      });
    });

    function onStart(x){
      dragging=true;startX=x;dx=0;
      clearInterval(autoTimer);
      slides[cur].style.transition="none";
    }
    function onMove(x){
      if(!dragging)return;
      dx=x-startX;
      slides[cur].style.transform="translateX("+(dx*0.45)+"px) scale(1)";
      wrap.classList.toggle("swipe-left",dx<-12);
      wrap.classList.toggle("swipe-right",dx>12);
    }
    function onEnd(){
      if(!dragging)return;
      dragging=false;
      if(dx<-35)goNext();
      else if(dx>35)goPrev();
      else{wrap.classList.remove("swipe-left","swipe-right");render();}
      setTimeout(function(){dx=0},50);
      startAuto();
    }

    stage.addEventListener("touchstart",function(e){onStart(e.touches[0].clientX)},{passive:true});
    stage.addEventListener("touchmove",function(e){onMove(e.touches[0].clientX)},{passive:true});
    stage.addEventListener("touchend",onEnd);

    stage.addEventListener("mousedown",function(e){onStart(e.clientX)});
    window.addEventListener("mousemove",function(e){onMove(e.clientX)});
    window.addEventListener("mouseup",onEnd);

    render();
    startAuto();
  })();
  
  function $(i){return document.getElementById(i)}
  var P1="rgba(230,81,117,.29)",P2="rgba(208,238,201,.71)",P3="rgba(249,201,1,.3)",P4="rgba(255,124,165,.54)";
  // [id, nama, emoji, warna panel, harga, lencana, keterangan]
  var MOC=[["m-marshmallow","Mochi Marshmallow","🍡",P1,5000,"Best seller","Marshmallow lembut"],["m-strawberry","Mochi Strawberry","🍓",P2,5000,"","Strawberry segar"],["m-mango","Mochi Mango","🥭",P3,5000,"","Cream putih, mangga manis"],
    ["m-redvelvet","Mochi Red Velvet","🍰",P4,5000,"","Red velvet, krim keju"],["m-strawberryjam","Mochi Strawberry Jam","🍫",P4,5000,"","Selai strawberry"],["m-dubai","Mochi Dubai","🍪",P4,15000,"","Dubai Chewy Cookie"],["m-oreo","Mochi Oreo","🍪",P4,5000,"","Cream putih, oreo"]];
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

  (function initDaftarUlasan(){
    var listEl=$("ulasanList");
    var countEl=$("ulasanCount");
    var modalList=$("ulasanModalList");
    var modalCount=$("ulasanModalCount");
    var sheet=$("ulasanSheet");
    var closeBtn=$("ulasanClose");
    var trigger=$("rrS");

    function esc(s){
      return String(s||"").replace(/[&<>"']/g,function(c){
        return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];
      });
    }

    function buatHTMLUlasan(rows){
      var arr=Array.isArray(rows)?rows:[];
      if(!arr.length){
        return '<p style="margin:0;font-size:12px;color:var(--muted)">Belum ada komentar ulasan.</p>';
      }
      return arr.map(function(r){
        var skor=Math.max(0,Math.min(5,Number(r.bintang||r.rating||0)));
        var produk=r.untuk||r.produk||r.target||"Kedai Wulan";
        var komentar=r.komentar||r.ulasan||"(Tanpa komentar)";
        return (
          '<div style="padding:10px 12px;border-radius:12px;background:#fff5f8;border:1px solid #f7c6d4;margin-bottom:8px">'+
            '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;font-size:12px">'+
              '<b style="color:#e0b100">'+"★".repeat(skor)+"☆".repeat(5-skor)+'</b>'+
              '<span style="font-size:11px;color:#b44b67;font-weight:700">'+esc(produk)+'</span>'+
            '</div>'+
            '<p style="margin:5px 0 0;font-size:12px;color:#333;line-height:1.45">'+esc(komentar)+'</p>'+
          '</div>'
        );
      }).join("");
    }

    function muatUlasan(){
      if(!window.sb)return;
      if(modalList)modalList.innerHTML='<p style="font-size:12px;color:var(--muted)">Memuat ulasan…</p>';
      window.sb
        .from("rating")
        .select("*")
        .limit(20)
        .then(function(res){
          if(res.error){
            var errHtml='<p style="margin:0;font-size:11px;color:#d00">'+esc(res.error.message)+'</p>';
            if(listEl)listEl.innerHTML=errHtml;
            if(modalList)modalList.innerHTML=errHtml;
            return;
          }
          var rows=res.data||[];
          var html=buatHTMLUlasan(rows);
          if(countEl)countEl.textContent=rows.length+" ulasan";
          if(modalCount)modalCount.textContent=rows.length+" ulasan";
          if(listEl)listEl.innerHTML=html;
          if(modalList)modalList.innerHTML=html;
        });
    }

    if(trigger){
      trigger.style.cursor="pointer";
      trigger.style.textDecoration="underline";
      trigger.title="Klik untuk lihat komentar ulasan";
      trigger.onclick=function(){
        muatUlasan();
        if(sheet)sheet.classList.add("show");
      };
    }
    if(closeBtn&&sheet){
      closeBtn.onclick=function(){sheet.classList.remove("show")};
      sheet.onclick=function(e){if(e.target===sheet)sheet.classList.remove("show")};
    }

    muatUlasan();
  })();

  // Data dari database (kalau Supabase aktif): harga, stok, rating, Top 3
  if(window.sb){$("rrB").textContent="– ★";$("rrS").textContent="Memuat…";$("top3s").style.display="none"}
  Pesanan.produk().then(function(L){if(!L)return;L.forEach(function(r){var p=P[r.id];if(p)p[4]=r.harga;STOK[r.id]=r});draw()});
  Pesanan.rating().then(function(r){if(!r)return;if(r.jumlah>0){$("rrB").textContent=r.rata+" ★";$("rrS").textContent=r.jumlah+" ulasan"}else{$("rrB").textContent="Baru ★";$("rrS").textContent="Belum ada ulasan"}});
  Pesanan.topProduk().then(function(L){if(!L)return;var w={"m-strawberry":"#ffcadb",pisang:"#ecd989","m-dubai":"#d0eec9"};
    var d=L.filter(function(r){return P[r.produk_id]}).map(function(r){return [r.produk_id,r.terjual,w[r.produk_id]||"#ffcadb",P[r.produk_id][2]]});
    if(d.length){drawTop(d);$("top3s").style.display=""}});
}};