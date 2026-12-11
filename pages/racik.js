Pages.racik={
html:`<div class="app rkp">
  <div class="eyebrow">Custom Mochi Builder</div>
  <h1 class="rk-t">Kustomisasi Mochi</h1>
  <div class="po">🕒 Pre-Order (PO) wajib minimal H-2 · DP 50%</div>
  <div class="rk-stick"><div class="rk-prev">
    <svg id="rkSvg" viewBox="40 48 320 252" role="img" aria-label="Pratinjau mochi custom"></svg>
    <div class="rk-cap" id="rkCap"></div>
    <div class="rk-sl"><span>Tutup</span><input type="range" id="rkS" min="0" max="100" value="100" aria-label="Tutup sampai belah"><span>Belah</span></div>
  </div></div>
  <h2 class="rk-g">Kulit</h2><div class="rk-grid" id="rkKulit"></div>
  <h2 class="rk-g">Cream</h2><div class="rk-grid c5" id="rkCream"></div>
  <h2 class="rk-g">Buah</h2><div class="rk-grid" id="rkBuah"></div>
  <h2 class="rk-g">Kemasan</h2><div class="rk-pack" id="rkPack"></div>
  <div class="rk-qty"><b>Jumlah</b><div class="rk-st"><button id="rkMin" aria-label="Kurangi">-</button><b id="rkQ">1</b><button id="rkPl" aria-label="Tambah">+</button></div></div>
  <div class="rk-price"><span id="rkHarga"></span><b id="rkTot"></b></div>
  <button class="rk-add" id="rkAdd">Tambah ke Keranjang</button>
  <a class="rk-go" href="#/pesan">Lanjut pesan ➜</a>
</div>`,
init:function(){
  function $(i){return document.getElementById(i)}
  var KULIT=[["Oranye","#f4a748"],["Matcha","#a8d58e"],["Coklat","#a86d4c"],["Strawberry","#ff9bb8"]];
  var CREAM=[["Putih","#fbf8f1"],["Coklat","#5b3a2b"],["Keju","#ffd45f"],["Oreo","#fafaf6"],["Milo","#e2c89d"]];
  var BUAH=[["Tanpa buah",""],["Mangga","#fbbf24"],["Strawberry","#ef4444"],["Anggur","#8b46c1"]];
  var PACK=["Mika","Box kraft"];
  var st={k:0,c:2,b:1,p:0,q:1,v:1};
  function mix(hex,t){var n=parseInt(hex.slice(1),16),r=n>>16,g=n>>8&255,b=n&255;function f(x){return Math.max(0,Math.min(255,Math.round(t<0?x*(1+t):x+(255-x)*t)))}return "#"+((1<<24)+(f(r)<<16)+(f(g)<<8)+f(b)).toString(16).slice(1)}
  // titik taburan (x, y, putaran)
  var SPR=[[150,112,-30],[172,96,20],[196,88,-10],[222,92,35],[246,104,-25],[268,122,15],[128,140,40],[285,150,-35],[160,130,10],[238,128,-20],[205,114,50],[182,120,-45],[258,142,30],[140,168,-15],[276,174,25]];
  var CRUMB=[[160,180,20],[246,176,-30],[226,206,60],[176,206,-10],[252,150,80],[168,150,35]];
  var DOME="M82 195 C82 118 135 72 200 72 C265 72 318 118 318 195 C318 215 270 228 200 228 C130 228 82 215 82 195 Z";
  var FACE="M97 195 C97 128 143 88 200 88 C257 88 303 128 303 195 C303 207 262 215 200 215 C138 215 97 207 97 195 Z";
  var RING=[];for(var a=-166;a<=-14;a+=12){var rd=a*Math.PI/180;RING.push([200+110*Math.cos(rd),194+114*Math.sin(rd),a+90])}
  function sprinkles(col,L){return (L||SPR).map(function(s){return '<rect x="'+(s[0]-6)+'" y="'+(s[1]-2.5)+'" width="12" height="5" rx="2.5" fill="'+col+'" transform="rotate('+s[2]+' '+s[0]+' '+s[1]+')"/>'}).join("")}
  function buah(n){
    if(n==="Mangga")return '<g transform="translate(206 160) rotate(14)"><rect x="-36" y="-36" width="72" height="72" rx="18" fill="url(#gGold)" stroke="#f0a30a" stroke-width="4"/><rect x="-26" y="-26" width="52" height="52" rx="12" fill="none" stroke="#fde68a" stroke-width="3" opacity=".8"/><ellipse cx="-12" cy="-18" rx="14" ry="6" fill="#fff" opacity=".45" transform="rotate(-20)"/></g>';
    if(n==="Strawberry")return '<g transform="translate(205 160)"><path d="M0 -36 C24 -48 52 -34 52 -6 C52 26 24 46 0 60 C-24 46 -52 26 -52 -6 C-52 -34 -24 -48 0 -36Z" fill="#e5363f" stroke="#c42229" stroke-width="3"/><ellipse cx="0" cy="8" rx="15" ry="28" fill="#ffd9df"/>'+[[-30,-10],[30,-10],[-36,14],[36,14],[-22,34],[22,34],[0,-24],[-10,48],[10,48]].map(function(p){return '<ellipse cx="'+p[0]+'" cy="'+p[1]+'" rx="3" ry="4.5" fill="#fff" opacity=".9"/>'}).join("")+'</g>';
    if(n==="Anggur")return '<g transform="translate(205 160)"><circle r="32" fill="url(#gGrape)" stroke="#6b2fa0" stroke-width="3"/><ellipse cx="-11" cy="-13" rx="9" ry="5" fill="#fff" opacity=".5" transform="rotate(-30 -11 -13)"/></g>';
    return "";
  }
  function creamDeco(n){
    if(n==="Oreo")return CRUMB.map(function(s){return '<rect x="'+(s[0]-7)+'" y="'+(s[1]-4)+'" width="14" height="8" rx="2.5" fill="#262626" transform="rotate('+s[2]+' '+s[0]+' '+s[1]+')"/>'}).join("");
    if(n==="Milo")return CRUMB.map(function(s){return '<circle cx="'+s[0]+'" cy="'+s[1]+'" r="3.5" fill="#a9825a"/>'}).join("");
    return "";
  }
  function tray(p){
    if(p==="Mika")return '<path d="M52 214 H348 L330 290 H70 Z" fill="rgba(240,238,252,.62)" stroke="#a9c8e4" stroke-width="6" stroke-linejoin="round"/><path d="M92 232 L86 272" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".85"/><path d="M114 232 L108 270" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".85"/>';
    return '<path d="M52 214 H348 L330 290 H70 Z" fill="#d9bb8c" stroke="#a47e4c" stroke-width="6" stroke-linejoin="round"/><path d="M62 246 H338 M66 268 H334" stroke="#c19f6d" stroke-width="3" opacity=".7"/><path d="M52 214 H348" stroke="#b78f5a" stroke-width="9" stroke-linecap="round"/>';
  }
  function gambar(){
    var sk=KULIT[st.k],cr=CREAM[st.c],bh=BUAH[st.b],v=st.v,coklat=sk[0]==="Coklat",dot=coklat?"#f7a8c8":"#2a2a2a";
    var op=v<.85?1:Math.max(0,1-(v-.85)/.15),tx=-v*300,rot=-v*7;
    var defs='<defs><radialGradient id="gSkin" cx=".35" cy=".28" r=".95"><stop offset="0" stop-color="'+mix(sk[1],.32)+'"/><stop offset=".6" stop-color="'+sk[1]+'"/><stop offset="1" stop-color="'+mix(sk[1],-.12)+'"/></radialGradient><linearGradient id="gGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fde047"/><stop offset="1" stop-color="#f59e0b"/></linearGradient><radialGradient id="gGrape" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="#b57be0"/><stop offset="1" stop-color="#7a35b3"/></radialGradient></defs>';
    var edge=mix(sk[1],-.28),shadow='<ellipse cx="200" cy="262" rx="150" ry="16" fill="#000" opacity=".1"/>';
    var back='<path d="'+DOME+'" fill="url(#gSkin)" stroke="'+edge+'" stroke-width="5"/>'+sprinkles(dot,RING);
    var face='<path d="'+FACE+'" fill="'+cr[1]+'" stroke="'+mix(cr[1],-.12)+'" stroke-width="3"/>'+creamDeco(cr[0])+buah(bh[0]);
    var front='<g opacity="'+op+'" transform="translate('+tx.toFixed(1)+' 0) rotate('+rot.toFixed(1)+' 200 200)"><path d="'+DOME+'" fill="url(#gSkin)" stroke="'+edge+'" stroke-width="5"/><ellipse cx="148" cy="118" rx="34" ry="15" fill="#fff" opacity=".32" transform="rotate(-28 148 118)"/>'+sprinkles(dot)+'</g>';
    $("rkSvg").innerHTML=defs+shadow+back+face+front+tray(PACK[st.p]);
    var nama=function(s){return s.toLowerCase()};
    $("rkCap").textContent="Mochi custom: kulit "+nama(sk[0])+", cream "+nama(cr[0])+", "+(bh[0]==="Tanpa buah"?"tanpa buah":"buah "+nama(bh[0]));
  }
  function opsi(el,list,key,swatch){
    el.innerHTML=list.map(function(o,i){var nm=Array.isArray(o)?o[0]:o;return '<button type="button" class="rk-opt'+(st[key]===i?" on":"")+'" data-i="'+i+'" aria-pressed="'+(st[key]===i)+'">'+(swatch?'<i class="rk-sw'+(nm==="Tanpa buah"?" none":"")+'" style="background:'+(o[1]||"")+'"></i>':'')+'<span>'+nm+'</span></button>'}).join("");
    el.onclick=function(e){var b=e.target.closest(".rk-opt");if(!b)return;st[key]=+b.getAttribute("data-i");tampil()};
  }
  function harga(){return SHOP.hargaCustom}
  function tampil(){
    opsi($("rkKulit"),KULIT,"k",true);opsi($("rkCream"),CREAM,"c",true);opsi($("rkBuah"),BUAH,"b",true);
    $("rkPack").innerHTML=PACK.map(function(p,i){return '<button type="button" class="rk-chip'+(st.p===i?" on":"")+'" data-i="'+i+'" aria-pressed="'+(st.p===i)+'">'+p+'</button>'}).join("");
    $("rkQ").textContent=st.q;
    $("rkHarga").textContent=Cart.rp(harga())+" / mochi";$("rkTot").textContent=Cart.rp(harga()*st.q);
    gambar();
  }
  $("rkPack").onclick=function(e){var b=e.target.closest(".rk-chip");if(!b)return;st.p=+b.getAttribute("data-i");tampil()};
  $("rkS").oninput=function(){st.v=this.value/100;this.style.setProperty("--v",this.value+"%");gambar()};
  $("rkS").style.setProperty("--v","100%");
  $("rkMin").onclick=function(){st.q=Math.max(1,st.q-1);tampil()};
  $("rkPl").onclick=function(){st.q=Math.min(99,st.q+1);tampil()};
  $("rkAdd").onclick=function(){
    var sk=KULIT[st.k][0],cr=CREAM[st.c][0],bh=BUAH[st.b][0],pk=PACK[st.p];
    var id="r:"+[sk,cr,bh,pk].join("|");
    Cart.tambah(id,"Mochi Custom",harga(),st.q,{racik:true,detail:"Kulit "+sk.toLowerCase()+" · cream "+cr.toLowerCase()+" · "+(bh==="Tanpa buah"?"tanpa buah":"buah "+bh.toLowerCase())+" · "+pk});
    toast("Ditambahkan ke keranjang");
  };
  Cart.view=null;
  tampil();
}};
