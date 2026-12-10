Pages.racik={
html:`<div class="app">
  <div class="eyebrow">Custom Box Builder</div>
  <h1>Racik per box.</h1>
  <p class="lead">Atur rasa dan topping setiap box secara terpisah. Semua custom box dibuat khusus melalui sistem pre-order.</p>
  <div class="po">🕒 Pre-Order (PO) wajib minimal H-2</div>

  <div class="card">
    <div class="row"><h2>Pratinjau Langsung</h2><button class="btn2d" id="b2d">2D</button></div>
    <div class="stage" id="stage">
      <img id="previewImg" class="preview-img" src="ICON MOCHI N LUCKCHUP/ICON MOCHI/coklat.png" alt="Pratinjau mochi Coklat" hidden>
      <svg id="previewSvg" viewBox="0 0 150 120" aria-label="Pratinjau mochi" hidden>
        <ellipse cx="75" cy="108" rx="48" ry="7" fill="#000" opacity=".12"/>
        <path id="skin" d="M22 72 C22 36 50 14 78 14 C108 14 130 38 130 72 C130 96 108 106 76 106 C44 106 22 96 22 72Z" fill="#7b4a3a"/>
        <path id="fill" d="M92 40 C112 42 126 56 124 76 C120 92 100 98 88 92 C80 80 80 56 92 40Z" fill="#fff6e8"/>
        <path d="M40 40 C48 28 62 22 74 22" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none" opacity=".35"/>
      </svg>
    </div>
    <div class="tag"><span id="ptype">Mochi</span><b id="pname">Coklat + Coklat</b></div>
    <div class="made"><i>★</i><span><b>Dibuat Khusus Untukmu</b><span id="pcount">6 buah dalam box 6</span></span></div>
  </div>

  <div class="card">
    <div class="step"><div class="num">01</div><div><b>Jumlah &amp; jenis box</b><span>Maksimal 6 jenis dalam satu box</span></div></div>
    <div class="bar">Jumlah &amp; jenis box
      <div class="stepper"><button id="plus" aria-label="Tambah">+</button><b id="qty">1</b><button id="minus" aria-label="Kurangi">−</button></div>
    </div>
    <div class="lbl">Jenis Produk</div>
    <div class="grid two" id="types"></div>
    <hr>
    <div class="step"><div class="num">02</div><div><b>Racik setiap box</b><span>Pilih box lalu atur kombinasinya</span></div></div>
    <div class="tabs" id="tabs"></div>
    <div class="lbl" id="fillLbl">Isian / rasa · Box 1</div>
    <div class="grid" id="fills"></div>
    <div class="lbl">Varian Kulit</div>
    <div class="grid" id="skins"></div>
    <hr>
    <div class="step"><div class="num">03</div><div><b>Kemasan</b><span>Pilih kemasan untuk pesananmu</span></div></div>
    <div class="grid two" id="packs"></div>
    <div class="total" style="margin-top:18px">
      <small id="totLbl">Total Harga 1 Box</small>
      <div class="price" id="price">Rp 98.000</div>
      <div class="note">PO wajib · harga final dikonfirmasi Kedai Wulan</div>
      <button class="order" id="order">Pesan Custom Box <span>➜</span></button>
    </div>
  </div>

<div class="sheet" id="sheet"><div class="box"><h3>Ringkasan Pesanan</h3><pre id="sum"></pre><button id="copy">Salin pesanan</button><button class="alt" id="close">Tutup</button></div></div>`,
init:function(){
var FILLS=["Coklat","Strawberry","Mangga","Krim Putih","Krim Keju","Krim Oreo","Krim Milo","Krim Coklat"];
var SKINS=["Coklat","Strawberry","Mangga","Krim Putih","Krim Keju","Krim Oreo"];
var COL={"Coklat":"#7b4a3a","Strawberry":"#f46d92","Mangga":"#ffb52e","Krim Putih":"#fff6e8","Krim Keju":"#ffe08a","Krim Oreo":"#d9d2d0","Krim Milo":"#c49a6c","Krim Coklat":"#a8664d"};

// Nama file disesuaikan dengan isi folder ICON MOCHI.
// Pilihan yang belum mempunyai foto tetap memakai pratinjau 2D sebagai cadangan.
var IMG={
  "Coklat":"coklat.png",
  "Strawberry":"strawberry.png",
  "Mangga":"mangga.png",
  "Krim Putih":"marshmallowcream.png",
  "Krim Oreo":"oreo.png",
  "Krim Coklat":"chococream.png"
};
var IMG_PATH="ICON MOCHI N LUCKCHUP/ICON MOCHI/";

var PACKS={"Box isi 6":{n:6,p:98000},"Box isi 12":{n:12,p:185000},"Gift Box":{n:6,p:120000}};
var TYPES=["Mochi","Lukchup"];
var MAXQ=10,MAXF=6;
var boxes=[mk()],cur=0;
function mk(t){return{type:t||"Mochi",fills:["Coklat"],skin:"Coklat",pack:"Box isi 6"}}
function $(i){return document.getElementById(i)}
function rp(n){return "Rp "+n.toString().replace(/\B(?=(\d{3})+(?!\d))/g,".")}
function mkBtns(el,list,isOn,fn,dis,withImages){
  el.innerHTML="";
  list.forEach(function(x){
    var b=document.createElement("button");
    var file=withImages&&IMG[x]?IMG_PATH+IMG[x]:null;
    b.className="chip"+(isOn(x)?" on":"")+(file?" has-image":"");
    if(file){
      var im=document.createElement("img");
      im.className="chip-img";
      im.src=file;
      im.alt=x;
      im.loading="lazy";
      im.onerror=function(){b.classList.remove("has-image");im.remove();b.textContent=x};
      var label=document.createElement("span");
      label.className="chip-label";
      label.textContent=x;
      b.appendChild(im);
      b.appendChild(label);
    }else{
      b.textContent=x;
    }
    if(dis&&dis(x))b.disabled=true;
    b.onclick=function(){fn(x)};
    el.appendChild(b);
  });
}
function render(){
  var b=boxes[cur];
  $("qty").textContent=boxes.length;
  mkBtns($("types"),TYPES,function(x){return b.type===x},function(x){b.type=x;render()});
  var t=$("tabs");t.innerHTML="";
  boxes.forEach(function(bx,i){
    var e=document.createElement("button");e.className="tab"+(i===cur?" on":"");
    e.innerHTML="BOX "+(i+1)+"<br>"+bx.type;e.onclick=function(){cur=i;render()};t.appendChild(e);
  });
  $("fillLbl").textContent="Isian / rasa · Box "+(cur+1);
  mkBtns($("fills"),FILLS,function(x){return b.fills.indexOf(x)>-1},function(x){
    var i=b.fills.indexOf(x);
    if(i>-1){if(b.fills.length>1)b.fills.splice(i,1);else toast("Pilih minimal 1 isian")}
    else if(b.fills.length<MAXF)b.fills.push(x);else toast("Maksimal 6 jenis dalam satu box");
    render();
  },null,true);
  mkBtns($("skins"),SKINS,function(x){return b.skin===x},function(x){b.skin=x;render()},null,true);
  mkBtns($("packs"),Object.keys(PACKS),function(x){return b.pack===x},function(x){b.pack=x;render()});
  var tot=boxes.reduce(function(s,x){return s+PACKS[x.pack].p},0);
  $("price").textContent=rp(tot);
  $("totLbl").textContent="Total Harga "+boxes.length+" Box";

  // Foto pratinjau mengikuti isian/rasa pertama yang dipilih.
  var previewFile=IMG[b.fills[0]];
  if(previewFile){
    $("previewImg").onerror=function(){
      $("previewImg").hidden=true;
      $("previewSvg").hidden=false;
      $("skin").setAttribute("fill",COL[b.skin]);
      $("fill").setAttribute("fill",COL[b.fills[0]]);
    };
    $("previewImg").src=IMG_PATH+previewFile;
    $("previewImg").alt="Mochi "+b.fills[0];
    $("previewImg").hidden=false;
    $("previewSvg").hidden=true;
  }else{
    $("previewImg").hidden=true;
    $("previewSvg").hidden=false;
    $("skin").setAttribute("fill",COL[b.skin]);
    $("fill").setAttribute("fill",COL[b.fills[0]]);
  }
  $("ptype").textContent=b.type;
  $("pname").textContent=b.skin+" + "+b.fills.join(" + ");
  $("pcount").textContent=PACKS[b.pack].n+" buah dalam "+b.pack.toLowerCase();
}
$("plus").onclick=function(){if(boxes.length<MAXQ){boxes.push(mk());cur=boxes.length-1;render()}else toast("Maksimal "+MAXQ+" box")};
$("minus").onclick=function(){if(boxes.length>1){boxes.pop();if(cur>=boxes.length)cur=boxes.length-1;render()}};
$("b2d").onclick=function(){var s=$("stage");s.classList.toggle("flip");$("b2d").textContent=s.classList.contains("flip")?"Balik":"2D"};
$("order").onclick=function(){
  var tot=0,txt="Halo Kedai Wulan, saya mau pesan custom box (PO):\n\n";
  boxes.forEach(function(x,i){tot+=PACKS[x.pack].p;
    txt+="BOX "+(i+1)+" · "+x.type+" · "+x.pack+"\n  Isian: "+x.fills.join(", ")+"\n  Kulit: "+x.skin+"\n  "+rp(PACKS[x.pack].p)+"\n\n"});
  txt+="Total: "+rp(tot)+"\n(harga final dikonfirmasi Kedai Wulan)";
  $("sum").textContent=txt;$("sheet").classList.add("show");
};
$("close").onclick=function(){$("sheet").classList.remove("show")};
$("sheet").onclick=function(e){if(e.target===this)this.classList.remove("show")};
$("copy").onclick=function(){
  var r=document.createRange();r.selectNodeContents($("sum"));var s=getSelection();s.removeAllRanges();s.addRange(r);
  var ok=false;try{ok=document.execCommand("copy")}catch(e){}
  toast(ok?"Pesanan tersalin":"Tekan lama untuk menyalin");
};
render();
$("order").onclick=function(){window.Cart=window.Cart||{items:[]};var keep=(Cart.items||[]).filter(function(x){return x.src!=="racik"});Cart.items=keep.concat(boxes.map(function(x,i){return{name:"Box "+(i+1)+" · "+x.type+" · "+x.pack,detail:x.fills.join(", ")+"; kulit "+x.skin,price:PACKS[x.pack].p,src:"racik"}}));Cart.touched=true;if(Cart.notif)Cart.notif();location.hash="#/pesan"};
}
};
