Pages.stok={
html:`<header class="ad-head st-head">
  <small>INVENTORY</small>
  <h1>Stok &amp; Produk</h1>
  <span>Pastikan etalase selalu siap.</span>
  <div class="st-count"><b id="stN">0</b><span>Produk</span></div>
</header>
<div class="app ad-app">
  <div class="st-tabs" id="stTabs"><button data-f="semua" class="on">Semua</button><button data-f="mochi" id="stM">Mochi</button><button data-f="lukchup" id="stL">Lukchup</button></div>
  <div class="row kp-sub"><b>DAFTAR PRODUK</b><span id="stDate"></span></div>
  <div class="st-hint">Ketuk sakelar untuk ubah ketersediaan</div>
  <div id="stList"></div>
</div>
<div class="st-modal" id="stSheet"><div class="st-card" role="dialog" aria-modal="true" aria-label="Atur stok">
  <button class="st-x" id="stX" aria-label="Tutup">×</button>
  <div class="st-badge" id="stTopPic">📦</div>
  <label class="st-lb" for="stSel">Pilih Menu</label>
  <div class="st-pick"><span class="st-pth" id="stPth">🍪</span><select id="stSel"></select></div>
  <div class="st-cur" id="stCur">Stok saat ini</div>
  <label class="st-lb" for="stQ">Jumlah Stok</label>
  <div class="st-qrow"><button class="st-qb" id="stMin" aria-label="Kurangi">−</button><div class="st-qbox"><input id="stQ" type="number" min="0" max="9999" inputmode="numeric"><span>Pcs</span></div><button class="st-qb" id="stPl" aria-label="Tambah">+</button></div>
  <div class="st-chips"><button data-add="5">+5</button><button data-add="10">+10</button><button data-add="20">+20</button></div>
  <div class="st-ok"><i></i><span id="stOk">Status diperbarui otomatis setelah disimpan</span></div>
  <button class="st-save" id="stSave">Simpan Stok Baru <span>➜</span></button>
</div></div>`,
init:function(){
  if(!document.getElementById("stPicFixStyle")){
    var st=document.createElement("style");
    st.id="stPicFixStyle";
    st.textContent="#stTopPic,#stPth{display:inline-flex;align-items:center;justify-content:center;overflow:hidden;flex-shrink:0}"+
      "#stTopPic{width:56px;height:56px;border-radius:16px}"+
      "#stPth{width:32px;height:32px;border-radius:10px;margin-right:8px}"+
      "#stTopPic img.pic,#stPth img.pic{width:100%!important;height:100%!important;max-width:100%!important;max-height:100%!important;object-fit:cover;border-radius:inherit;display:block}"+
      "#stTopPic .em,#stPth .em{font-size:22px;line-height:1}";
    document.head.appendChild(st);
  }
  function $(i){return document.getElementById(i)}
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
  var M=["Januari","Februari","Maret","April","Mei","Juni","Juli","Agustus","September","Oktober","November","Desember"],t=new Date(),f="semua",ALL=[];
  $("stDate").textContent="Hari ini, "+t.getDate()+" "+M[t.getMonth()]+" "+t.getFullYear();
  function byId(id){return ALL.filter(function(p){return p.id===id})[0]}
  function load(){
    return Api.produk("semua").then(function(all){
      ALL=all;$("stN").textContent=all.length;
      $("stM").textContent="Mochi "+all.filter(function(p){return p.type==="mochi"}).length;
      $("stL").textContent="Lukchup "+all.filter(function(p){return p.type==="lukchup"}).length;
      var L=all.filter(function(p){return f==="semua"||p.type===f});
      $("stList").innerHTML=L.length?L.map(function(p){
        return '<div class="st-row" data-id="'+p.id+'"><div class="st-th">'+Gambar.produk(p.id,p.emoji,"../",p.name)+'</div><div class="st-nm">'+(p.friday?'<em>KHUSUS JUMAT</em>':'')+'<span>'+esc(p.name)+'</span><small>Sisa '+p.stock+'</small><button class="st-atur" data-a="atur">Atur Stok</button></div>'
        +'<button class="st-sw'+(p.avail?' on':'')+'" role="switch" aria-checked="'+p.avail+'" aria-label="Ketersediaan '+esc(p.name)+'" data-a="sw"><i></i></button></div>'}).join("")
        :'<div class="kp-empty">🍡<b>Belum ada produk</b><span>Produk yang kamu tambahkan akan muncul di sini.</span></div>';
    });
  }
  function q(){return Math.min(9999,Math.max(0,parseInt($("stQ").value,10)||0))}
  function hint(){$("stOk").textContent="Status diperbarui otomatis setelah disimpan · akan menjadi: "+(q()>0?"Tersedia":"Habis")}
  function pilih(p){
    var g=Gambar.produk(p.id,p.emoji,"../",p.name);
    $("stSel").value=p.id;
    $("stTopPic").innerHTML=g;
    $("stPth").innerHTML=g;
    $("stCur").textContent="Stok saat ini: "+p.stock+" pcs";
    $("stQ").value=p.stock;
    hint();
  }
  function buka(id){
    $("stSel").innerHTML=ALL.map(function(p){return '<option value="'+p.id+'">'+esc(p.name)+'</option>'}).join("");
    pilih(byId(id));$("stSheet").classList.add("show");$("stQ").focus();
  }
  function tutup(){$("stSheet").classList.remove("show")}
  $("stTabs").onclick=function(e){var b=e.target.closest("button");if(!b)return;f=b.getAttribute("data-f");[].forEach.call(this.children,function(x){x.classList.toggle("on",x===b)});load()};
  $("stList").onclick=function(e){
    var b=e.target.closest("button[data-a]");if(!b)return;var id=b.closest(".st-row").getAttribute("data-id"),p=byId(id);if(!p)return;
    if(b.getAttribute("data-a")==="sw"){
      if(!p.avail&&p.stock===0){toast("Stok 0. Atur stok dulu supaya bisa dijual.");return}
      Api.ubahTersedia(id,!p.avail).then(function(){toast(p.name+(p.avail?" ditandai habis":" tersedia"));load()}).catch(function(e){toast((e&&e.message)||"Gagal menyimpan")});
    }else buka(id);
  };
  $("stSel").onchange=function(){pilih(byId(this.value))};
  $("stQ").oninput=hint;
  $("stMin").onclick=function(){$("stQ").value=Math.max(0,q()-1);hint()};
  $("stPl").onclick=function(){$("stQ").value=Math.min(9999,q()+1);hint()};
  [].forEach.call(document.querySelectorAll(".st-chips button"),function(b){b.onclick=function(){$("stQ").value=Math.min(9999,q()+parseInt(b.getAttribute("data-add"),10));hint()}});
  $("stSave").onclick=function(){var id=$("stSel").value,n=q();Api.ubahStok(id,n).then(function(){tutup();toast("Stok disimpan");load()}).catch(function(e){toast((e&&e.message)||"Gagal menyimpan")})};
  $("stX").onclick=tutup;
  $("stSheet").onclick=function(e){if(e.target===this)tutup()};
  load().catch(function(e){toast((e&&e.message)||"Gagal memuat produk")});
}};