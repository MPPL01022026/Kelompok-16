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
    <div class="err" id="e-send" role="alert"></div>
  </div>

  <div class="card">
    <div class="step"><div class="num">01</div><div><b style="font-size:18px;font-weight:400">Kontak pemesan</b><span>Kami menghubungi nomor ini untuk konfirmasi</span></div></div>
    <div class="asakun" id="asAkun"></div>
    <label class="lbl" for="nm">Nama Lengkap</label>
    <input class="fld" id="nm" autocomplete="name" placeholder="Nama lengkap">
    <label class="lbl" for="wa">WhatsApp</label>
    <input class="fld" id="wa" type="tel" inputmode="tel" autocomplete="tel" placeholder="08xxxxxxxxxx">
    <div class="err" id="e-contact"></div>
  </div>

  <div class="card">
    <div class="step"><div class="num">02</div><div><b style="font-size:18px;font-weight:400">Jadwal self-pickup</b><span>Pilih waktu pengambilan</span></div></div>
    <div class="pick"><div class="pin">📍</div><div><b>Ambil Sendiri · Self-Pickup Only</b><span>Tidak tersedia pengantaran / no delivery</span></div></div>
    <div class="modebox" id="mode"></div>
    <label class="lbl" for="dt">Tanggal pengambilan</label>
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
      <label class="lbl" for="jt">Jam transfer (sesuai bukti)</label>
      <input class="fld" id="jt" type="time">
      <div class="modebox">Bukti sah jika waktu transfer maksimal <b>30 menit</b> sebelum pesanan dikirim. Admin memverifikasi dalam <b>15 menit</b>.</div>
    </div>
    <div class="err" id="e-pay"></div>
  </div>
</div>
<div class="sheet" id="psheet"><div class="box"><h3>Order Card</h3><pre id="psum"></pre><button id="pwa">Kirim ke WhatsApp</button><button id="pcopy">Salin pesanan</button><button class="alt" id="pclose">Tutup</button></div></div>`,
init:function(){
  function $(i){return document.getElementById(i)}
  // Memesan wajib masuk dengan akun (Google). Setelah masuk, kembali ke halaman ini.
  if(!Akun.sudah()){Akun.balik="#/pesan";location.hash="#/masuk";return}
  var pf=Akun.profil();if(pf){if(pf.nama)$("nm").value=pf.nama;$("asAkun").textContent="Masuk sebagai "+(pf.email||pf.nama)}
  function rp(n){return "Rp "+n.toString().replace(/\B(?=(\d{3})+(?!\d))/g,".")}
  function salin(teks,ok){var i=document.createElement("textarea");i.value=teks;i.style.position="fixed";i.style.opacity="0";document.body.appendChild(i);i.select();var b=false;try{b=document.execCommand("copy")}catch(e){}document.body.removeChild(i);toast(b?ok:"Tekan lama untuk menyalin")}
  // Metode bayar: COD dihapus (hanya self-pickup). Cash = bayar tunai saat pengambilan.
  var rek=SHOP.rek.no?(SHOP.rek.bank?SHOP.rek.bank+" ":"Rekening ")+SHOP.rek.no+" a.n. "+SHOP.rek.an:"Nomor rekening dikirim admin lewat WhatsApp";
  var PAYS=[["Transfer",rek],["Cash","Bayar tunai saat pengambilan"],["Qris","Scan QR di bawah"]];
  var items=[],custom=false,tot=0,pay=null;
  // Isi ringkasan dari keranjang bersama. Kalau keranjang belum pernah diisi, tampil contoh supaya halaman tidak kosong.
  function muat(){
    if(!$("items"))return;
    var nyata=window.Cart&&Cart.items&&Cart.items.length;
    items=nyata?Cart.items:((Cart.touched||window.sb)?[]:[{name:"Mochi Mango ×5",price:25000},{name:"Lukchup Pisang ×5",price:10000}]);
    custom=items.some(function(x){return x.src==="racik"});tot=0;
    $("items").innerHTML=items.length?items.map(function(x){tot+=x.price;return '<div class="row sumrow"><span>'+x.name+(x.detail?'<small>'+x.detail+'</small>':'')+'</span><span>'+rp(x.price)+'</span></div>'}).join(""):'<div class="sumrow">Keranjang kosong. <a href="#/beranda" style="color:var(--pink);font-weight:700">Pilih menu</a></div>';
    $("grand").textContent=rp(tot);
    aturJadwal();
    gambar();
  }
  $("mapLink").href=SHOP.maps;
  // ATURAN JADWAL
  //  Ready stock (hanya item menu): pesan sebelum 14.00 untuk diambil hari ini, lewat itu paling cepat besok.
  //  Pre-Order (ada item Racik): minimal H-2.
  //  Mochi Dubai: hanya Jumat, pesan paling lambat Rabu 18.00.
  var BATAS_JAM=14;
  function ymd(d){return d.getFullYear()+"-"+("0"+(d.getMonth()+1)).slice(-2)+"-"+("0"+d.getDate()).slice(-2)}
  function hariKe(n){var d=new Date();d.setDate(d.getDate()+n);return d}
  function aturan(){
    var now=new Date(),dubai=items.some(function(x){return x.id==="m-dubai"}),mulai=custom?hariKe(2):(now.getHours()<BATAS_JAM?hariKe(0):hariKe(1));
    var ket=custom?"<b>Pre-Order (PO)</b>: pesanan custom dari Racik wajib dipesan minimal H-2.":"<b>Ready stock</b>: pesan sebelum 14.00 untuk diambil hari ini. Lewat dari itu, paling cepat besok.";
    if(dubai){var j=new Date(mulai);while(j.getDay()!==5)j.setDate(j.getDate()+1);var rabu=new Date(j);rabu.setDate(rabu.getDate()-2);rabu.setHours(18,0,0,0);if(now>rabu)j.setDate(j.getDate()+7);mulai=j;ket+=" <b>Mochi Dubai</b> hanya bisa diambil hari Jumat (pesan paling lambat Rabu 18.00)."}
    return{min:ymd(mulai),ket:ket,jumat:dubai,po:custom};
  }
  function isiJam(){
    var tm=$("tm"),v=tm.value,hariIni=$("dt").value===ymd(new Date()),jam=new Date().getHours();
    tm.innerHTML='<option value="">Pilih jam</option>';
    for(var h=9;h<=17;h++){if(hariIni&&h<=jam)continue;var o=document.createElement("option");o.value=o.textContent=("0"+h).slice(-2)+":00";tm.appendChild(o)}
    if(v&&[].some.call(tm.options,function(x){return x.value===v}))tm.value=v;
  }
  $("dt").onchange=isiJam;
  function aturJadwal(){var a=aturan();$("dt").min=a.min;$("mode").innerHTML=a.ket;if($("dt").value&&$("dt").value<a.min)$("dt").value="";isiJam()}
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
    if(pay==="Qris")det='<div class="qr big"><img src="'+SHOP.qris+'" alt="QRIS Kedai Wulan" onerror="this.parentNode.className=\'qr\';this.parentNode.innerHTML=\'QR<br>QRIS<br><small>menyusul</small>\'"></div>';
    if(pay==="Transfer"&&SHOP.rek.no)det='<div class="rekbox"><span>'+(SHOP.rek.bank?SHOP.rek.bank+' · ':'')+'a.n. '+SHOP.rek.an+'</span><b>'+SHOP.rek.no+'</b><button type="button" id="cprek">Salin nomor</button></div>';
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
    else{var a2=aturan(),tg=new Date(a2.min+"T00:00").toLocaleDateString("id-ID",{day:"numeric",month:"long",year:"numeric"});
      if($("dt").value<a2.min){bad("e-sched","Tanggal paling cepat untuk pesanan ini: "+tg+".",["dt"]);ok=false}
      else if(a2.jumat&&new Date($("dt").value+"T00:00").getDay()!==5){bad("e-sched","Mochi Dubai hanya bisa diambil hari Jumat.",["dt"]);ok=false}}
    if(!pay){bad("e-pay","Pilih metode pembayaran.");ok=false}
    else if((pay==="Transfer"||pay==="Qris")&&!$("fl").files[0]){bad("e-pay","Upload bukti pembayaran untuk "+pay+".");ok=false}
    else if(pay==="Transfer"||pay==="Qris"){
      if(!$("jt").value){bad("e-pay","Isi jam transfer sesuai bukti.",["jt"]);ok=false}
      else{var tp=$("jt").value.split(":"),tt=new Date();tt.setHours(+tp[0],+tp[1],0,0);var sel=(Date.now()-tt.getTime())/60000;
        if(sel<0){tt.setDate(tt.getDate()-1);sel=(Date.now()-tt.getTime())/60000}
        if(sel>30){bad("e-pay","Bukti hanya sah jika transfer dilakukan maksimal 30 menit sebelum pesanan dikirim. Silakan transfer ulang, lalu kirim bukti baru.",["jt"]);ok=false}}
    }
    if(!ok){toast("Lengkapi data yang ditandai");return}
    var a=bayar();
    var t="Order Card · Kedai Wulan\n\nPemesan: "+nm+" ("+wa+")\nJenis: "+(custom?"Custom":"Menu")+($("ac").checked?" · Acara":"")+"\nPickup: "+$("dt").value+" "+$("tm").value+"\nPembayaran: "+pay+(a.now?" "+rp(a.now)+(dp()?" (DP 50%)":""):" (bayar saat pickup)")+($("fl").files[0]?" · bukti: "+$("fl").files[0].name+" (jam transfer "+$("jt").value+")":"")+(a.rest?"\nSisa dibayar saat pickup: "+rp(a.rest):"")+"\nCatatan: "+($("nt").value||"-")+"\n\n";
    items.forEach(function(x){t+="• "+x.name+(x.detail?" — "+x.detail:"")+" · "+rp(x.price)+"\n"});
    var teks=t+"\nTotal: "+rp(tot);
    function tampilkan(nomor){
      $("psum").textContent=(nomor?"Nomor pesanan: #"+nomor+"\n":"")+teks;
      $("psheet").querySelector("h3").textContent=nomor?"Pesanan Terkirim":"Order Card";
      $("psheet").classList.add("show");
    }
    if(!window.sb){tampilkan(null);return} // mode contoh (tanpa Supabase)
    // Supabase: unggah bukti, lalu buat pesanan. Harga dan aturan dicek ulang oleh server.
    var btn=$("send"),lama=btn.firstChild.nodeValue,butuhBukti=(pay==="Transfer"||pay==="Qris");
    btn.disabled=true;btn.firstChild.nodeValue="Mengirim… ";
    (butuhBukti?Pesanan.unggah($("fl").files[0]):Promise.resolve(null)).then(function(path){
      var p2=$("jt").value.split(":"),t2=new Date();t2.setHours(+p2[0]||0,+p2[1]||0,0,0);if(t2.getTime()>Date.now()+60000)t2.setDate(t2.getDate()-1);
      return Pesanan.kirim({nama:nm,whatsapp:wa,tanggal:$("dt").value,jam:$("tm").value,catatan:$("nt").value,acara:$("ac").checked,metode:pay,
        bukti_path:path,waktu_transfer:butuhBukti?t2.toISOString():null,
        items:items.map(function(x){return(x.id&&x.src==="menu")?{produk_id:x.id,jumlah:x.qty}:{custom:true,nama:(x.id?Cart.info[x.id].name:x.name),detail:x.detail||"",jumlah:x.qty||1}})});
    }).then(function(r){
      Cart.menu={};Cart.info={};Cart.items=[];Cart.touched=true;Cart.notif();
      tampilkan(r.nomor);
    }).catch(function(e){
      $("e-send").textContent=(e&&e.message)||"Pesanan gagal dikirim, coba lagi.";toast("Pesanan belum terkirim");
    }).then(function(){btn.disabled=false;btn.firstChild.nodeValue=lama});
  };
  $("pwa").onclick=function(){window.open("https://wa.me/"+SHOP.wa+"?text="+encodeURIComponent($("psum").textContent),"_blank")};
  $("pclose").onclick=function(){$("psheet").classList.remove("show")};
  $("psheet").onclick=function(e){if(e.target===this)this.classList.remove("show")};
  $("pcopy").onclick=function(){salin($("psum").textContent,"Pesanan tersalin")};
}};
