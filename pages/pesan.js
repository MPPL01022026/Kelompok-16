Pages.pesan={
html:`<div class="app">
  <div class="eyebrow">Order &amp; Pre-Order</div>
  <h1>Selesaikan Pesananmu.</h1>
  <p class="lead">Melayani pesanan mulai dari satu box hingga kebutuhan berbagai acara. Seluruh detail pesanan akan kami rangkum otomatis untuk konfirmasi dengan Kedai Wulan.</p>

  <div class="card">
    <div class="row"><h2 style="font-size:16px;font-weight:800">Ringkasan Pesanan</h2><button class="ubah" id="ubah" type="button">Ubah</button></div>
    <div id="items" style="margin-top:8px"></div>
    <div class="row sumrow tot"><span>Total</span><span id="grand">Rp 0</span></div>
    <label class="acara"><input type="checkbox" id="ac"> Pesanan untuk acara (ulang tahun, kantor, hampers, dll.)</label>
    <div class="dpnote" id="dpn" hidden></div>
    <div class="okbox"><b>Siap untuk Admin Order Card</b><span>Item, jadwal pickup, metode &amp; bukti bayar, dan total</span></div>
    <button class="submit" id="send">Kirim Pesanan <span>➜</span></button>
  </div>

  <div class="card">
    <div class="step"><div class="num">01</div><div><b style="font-size:18px;font-weight:400">Kontak pemesan</b><span>Kami menghubungi nomor ini untuk konfirmasi</span></div></div>
    <label class="lbl" for="nm">Nama Lengkap</label>
    <input class="fld" id="nm" autocomplete="name" placeholder="Nama lengkap">
    <label class="lbl" for="wa">WhatsApp</label>
    <input class="fld" id="wa" type="tel" inputmode="tel" autocomplete="tel" placeholder="08xxxxxxxxxx">
    <div class="err" id="e-contact"></div>
  </div>

  <div class="card">
    <div class="step"><div class="num">02</div><div><b style="font-size:18px;font-weight:400">Jadwal self-pickup</b><span>Pilih waktu pengambilan</span></div></div>
    <div class="pick"><div class="pin">📍</div><div><b>Ambil Sendiri · Self-Pickup Only</b><span>Tidak tersedia pengantaran / no delivery</span></div></div>
    <label class="lbl" for="dt">Tanggal (PO minimal H-2)</label>
    <input class="fld" id="dt" type="date">
    <label class="lbl" for="tm">Waktu</label>
    <select class="fld" id="tm"><option value="">Pilih jam</option></select>
    <label class="lbl" for="nt">Catatan Khusus</label>
    <textarea class="fld" id="nt" rows="3" placeholder="Contoh: tulisan di box, alergi, dll."></textarea>
    <div class="note"><b>Khusus Mochi Dubai</b> tersedia untuk pengambilan hari Jumat. Pesan paling lambat Rabu pukul 18.00.</div>
    <div class="map"><div class="mapbg"></div><div class="mpin">📍</div><div class="mcap"><b>Titik pickup Kedai Wulan</b><a id="mapLink" href="#" target="_blank" rel="noopener">Buka Maps ↗</a></div></div>
    <div class="err" id="e-sched"></div>
  </div>

  <div class="card">
    <div class="step"><div class="num">03</div><div><b style="font-size:18px;font-weight:400">Pembayaran &amp; bukti</b><span>Bukti yang diunggah disiapkan untuk viewer kartu pesanan Admin.</span></div></div>
    <div id="pays"></div>
    <div class="paynow" id="paynow" hidden></div>
    <div class="paydet" id="paydet"></div>
    <div id="uplw" hidden>
      <label class="upl" for="fl"><span class="ic">⬆</span><b id="flName">Upload Bukti Pembayaran</b><span>JPG / PNG dapat dilihat admin</span></label>
      <input id="fl" type="file" accept="image/*" hidden>
    </div>
    <div class="err" id="e-pay"></div>
  </div>
</div>
<div class="sheet" id="psheet"><div class="box"><h3>Order Card</h3><pre id="psum"></pre><button id="pwa">Kirim ke WhatsApp</button><button id="pcopy">Salin pesanan</button><button class="alt" id="pclose">Tutup</button></div></div>`,
init:function(){
  function $(i){return document.getElementById(i)}
  function rp(n){return "Rp "+n.toString().replace(/\B(?=(\d{3})+(?!\d))/g,".")}
  function salin(teks,ok){var i=document.createElement("textarea");i.value=teks;i.style.position="fixed";i.style.opacity="0";document.body.appendChild(i);i.select();var b=false;try{b=document.execCommand("copy")}catch(e){}document.body.removeChild(i);toast(b?ok:"Tekan lama untuk menyalin")}
  // Metode bayar: COD dihapus (hanya self-pickup). Cash = bayar tunai saat pengambilan.
  var rek=SHOP.rek.no?SHOP.rek.bank+" "+SHOP.rek.no+" a.n. "+SHOP.rek.an:"Nomor rekening dikirim admin lewat WhatsApp";
  var PAYS=[["Transfer",rek],["Cash","Bayar tunai saat pengambilan"],["Qris","Scan QR di bawah"]];
  var items=[],custom=false,tot=0,pay=null;
  // Isi ringkasan dari keranjang bersama. Kalau keranjang belum pernah diisi, tampil contoh supaya halaman tidak kosong.
  function muat(){
    if(!$("items"))return;
    var nyata=window.Cart&&Cart.items&&Cart.items.length;
    items=nyata?Cart.items:(Cart.touched?[]:[{name:"Mochi Mango ×5",price:25000},{name:"Lukchup Pisang ×5",price:10000}]);
    custom=items.some(function(x){return x.src==="racik"});tot=0;
    $("items").innerHTML=items.length?items.map(function(x){tot+=x.price;return '<div class="row sumrow"><span>'+x.name+(x.detail?'<small>'+x.detail+'</small>':'')+'</span><span>'+rp(x.price)+'</span></div>'}).join(""):'<div class="sumrow">Keranjang kosong. <a href="#/beranda" style="color:var(--pink);font-weight:700">Pilih menu</a></div>';
    $("grand").textContent=rp(tot);
    gambar();
  }
  $("mapLink").href=SHOP.maps;
  var d=new Date();d.setDate(d.getDate()+2);
  $("dt").min=d.getFullYear()+"-"+("0"+(d.getMonth()+1)).slice(-2)+"-"+("0"+d.getDate()).slice(-2);
  for(var h=9;h<=17;h++){var o=document.createElement("option");o.value=o.textContent=("0"+h).slice(-2)+":00";$("tm").appendChild(o)}
  // Aturan DP: hanya pesanan custom (dari Racik) atau acara. DP 50% dibayar lewat Transfer/QRIS.
  function dp(){return custom||$("ac").checked}
  function bayar(){var half=Math.ceil(tot/2);return pay==="Cash"?{now:0,rest:tot}:dp()?{now:half,rest:tot-half}:{now:tot,rest:0}}
  function gambar(){
    if(dp()&&pay==="Cash")pay=null;
    $("dpn").hidden=!dp();
    $("dpn").innerHTML='<b>Wajib DP 50%</b> untuk pesanan '+(custom?'custom':'acara')+': bayar <b>'+rp(Math.ceil(tot/2))+'</b> sekarang lewat Transfer atau QRIS, sisa <b>'+rp(tot-Math.ceil(tot/2))+'</b> dibayar saat pickup.';
    $("pays").innerHTML="";
    PAYS.forEach(function(p){var off=dp()&&p[0]==="Cash";var b=document.createElement("button");b.type="button";b.disabled=off;
      b.className="payopt"+(pay===p[0]?" on":"")+(off?" dis":"");
      b.innerHTML='<i class="dot"></i><span><b>'+p[0]+'</b><small>'+(off?"Tidak tersedia untuk pesanan dengan DP":p[1])+'</small></span>';
      b.onclick=function(){pay=p[0];gambar()};$("pays").appendChild(b)});
    var a=bayar();
    $("paynow").hidden=!pay;
    $("paynow").innerHTML=pay==="Cash"?'Bayar tunai saat pickup: <b>'+rp(tot)+'</b>':pay?'Bayar sekarang: <b>'+rp(a.now)+'</b>'+(a.rest?' (DP 50%) · sisa <b>'+rp(a.rest)+'</b> saat pickup':''):"";
    var det="";
    if(pay==="Qris")det='<div class="qr"><img src="'+SHOP.qris+'" alt="QRIS Kedai Wulan" onerror="this.parentNode.innerHTML=\'QR<br>QRIS<br><small>menyusul</small>\'"></div>';
    if(pay==="Transfer"&&SHOP.rek.no)det='<div class="rekbox"><span>'+SHOP.rek.bank+' · a.n. '+SHOP.rek.an+'</span><b>'+SHOP.rek.no+'</b><button type="button" id="cprek">Salin nomor</button></div>';
    $("paydet").innerHTML=det;
    if($("cprek"))$("cprek").onclick=function(){salin(SHOP.rek.no,"Nomor rekening tersalin")};
    $("uplw").hidden=!(pay==="Transfer"||pay==="Qris");
  }
  $("ac").onchange=gambar;
  $("ubah").onclick=function(){Cart.buka()};
  Cart.view=muat;muat();
  $("fl").onchange=function(){$("flName").textContent=this.files[0]?this.files[0].name:"Upload Bukti Pembayaran"};
  function bad(id,msg,fields){$(id).textContent=msg;(fields||[]).forEach(function(f){$(f).classList.add("bad")})}
  $("send").onclick=function(){
    document.querySelectorAll(".err").forEach(function(e){e.textContent=""});
    document.querySelectorAll(".fld").forEach(function(e){e.classList.remove("bad")});
    if(!items.length){toast("Keranjang masih kosong");return}
    var ok=true,nm=$("nm").value.trim(),wa=$("wa").value.replace(/[\s-]/g,"");
    if(!nm||!/^(\+?62|0)8\d{7,12}$/.test(wa)){bad("e-contact","Isi nama dan nomor WhatsApp yang valid (contoh 08123456789).",[!nm?"nm":"wa"]);ok=false}
    if(!$("dt").value||!$("tm").value){bad("e-sched","Pilih tanggal dan jam pengambilan.",[!$("dt").value?"dt":"tm"]);ok=false}
    else if($("dt").value<$("dt").min){bad("e-sched","PO minimal H-2 dari hari ini.",["dt"]);ok=false}
    if(!pay){bad("e-pay","Pilih metode pembayaran.");ok=false}
    else if((pay==="Transfer"||pay==="Qris")&&!$("fl").files[0]){bad("e-pay","Upload bukti pembayaran untuk "+pay+".");ok=false}
    if(!ok){toast("Lengkapi data yang ditandai");return}
    var a=bayar();
    var t="Order Card · Kedai Wulan\n\nPemesan: "+nm+" ("+wa+")\nJenis: "+(custom?"Custom":"Menu")+($("ac").checked?" · Acara":"")+"\nPickup: "+$("dt").value+" "+$("tm").value+"\nPembayaran: "+pay+(a.now?" "+rp(a.now)+(dp()?" (DP 50%)":""):" (bayar saat pickup)")+($("fl").files[0]?" · bukti: "+$("fl").files[0].name:"")+(a.rest?"\nSisa dibayar saat pickup: "+rp(a.rest):"")+"\nCatatan: "+($("nt").value||"-")+"\n\n";
    items.forEach(function(x){t+="• "+x.name+(x.detail?" — "+x.detail:"")+" · "+rp(x.price)+"\n"});
    $("psum").textContent=t+"\nTotal: "+rp(tot);$("psheet").classList.add("show");
  };
  $("pwa").onclick=function(){window.open("https://wa.me/"+SHOP.wa+"?text="+encodeURIComponent($("psum").textContent),"_blank")};
  $("pclose").onclick=function(){$("psheet").classList.remove("show")};
  $("psheet").onclick=function(e){if(e.target===this)this.classList.remove("show")};
  $("pcopy").onclick=function(){salin($("psum").textContent,"Pesanan tersalin")};
}};
