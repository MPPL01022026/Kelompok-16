Pages.pesanan={
html:`<header class="ad-head">
  <small>PO BOX</small>
  <h1>Kelola Pesanan</h1>
  <span>Semua pesanan manis ada di sini.</span>
</header>
<div class="app ad-app">
  <div class="kp-tabs" id="kpTabs"><button data-f="semua" class="on">SEMUA</button><button data-f="hari">HARI INI</button><button data-f="besok">BESOK</button></div>
  <div class="row kp-sub"><b>PESANAN TERBARU</b><span id="kpDate"></span></div>
  <div id="kpList"></div>
</div>
<div class="st-modal" id="kpSheet"><div class="st-card bk-card" role="dialog" aria-modal="true" aria-label="Verifikasi pembayaran">
  <button class="st-x" id="kpX" aria-label="Tutup">×</button>
  <div class="bk-head"><div class="bk-badge">QR</div><div><small>VERIFIKASI PEMBAYARAN</small><h3 id="bkT">Bukti Qris</h3><span id="bkS"></span></div></div>
  <div class="bk-panel">
    <img id="bkImg" class="bk-img" alt="Bukti pembayaran dari pelanggan" hidden>
    <div class="bk-rc">
      <div class="bk-top"><div class="bk-q">Q</div><div><b id="bkM">QRIS Payment</b><span class="bk-ok">Transaksi berhasil</span></div><i class="bk-tick">✓</i></div>
      <div class="bk-tot"><small>Total Pembayaran</small><b id="bkTot">Rp 0</b></div>
      <dl class="bk-dl"><dt>Merchant</dt><dd id="bkMer"></dd><dt>Metode</dt><dd id="bkMet"></dd><dt>ID Transaksi</dt><dd id="bkTx"></dd></dl>
      <div class="bk-bar" id="bkBar"></div>
    </div>
    <p class="bk-up">Gambar bukti pembayaran terunggah</p>
  </div>
  <div class="bk-two"><div><small>Nominal</small><b id="bkNom"></b></div><div><small>Waktu transfer</small><b id="bkWkt"></b></div></div>
  <div id="bkNomManualWrap" style="display:none;margin:8px 0"><input id="bkNomManual" type="number" min="0" step="1000" placeholder="Isi nominal sesuai bukti transfer (contoh: 25000)" style="width:100%;padding:10px 12px;border-radius:12px;border:1.5px solid #f9a8d4;font-size:13px"></div>
  <div class="bk-sel" id="bkSel"></div>
  <div class="bk-res" id="bkRes"><b id="bkRt"></b><span id="bkRs"></span>
    <div class="bk-act" id="bkAct"><button id="bkOk" class="bk-okb">✓ Konfirmasi Pembayaran</button><button id="bkNo" class="bk-no">Tolak</button></div>
    <div class="bk-tl" id="bkTl"><span>Tolak bukti ini? Pilih tindak lanjut:</span><input class="bk-al" id="bkAl" maxlength="80" placeholder="Alasan (opsional), ikut terkirim ke pelanggan"><button id="bkUlang">Minta upload ulang</button><button id="bkBatal">Batalkan pesanan</button><button id="bkKembali" class="bk-back">Kembali</button></div>
    <button id="bkWa" class="bk-back">Kirim pengingat WhatsApp</button><button id="bkBack" class="bk-back">Kembali ke Pesanan</button>
  </div>
</div></div>`,
init:function(){
  function $(i){return document.getElementById(i)}
  function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/'/g,"&#39;").replace(/\x22/g,"&quot;")}
  function rp(n){return "Rp "+Number(n||0).toString().replace(/\B(?=(\d{3})+(?!\d))/g,".")}
  var M=["Januari","Februari","Maret","April","Mei","Juni","Juli","Agustus","September","Oktober","November","Desember"],t=new Date(),f="semua",cur=null,armed=null,armedDone=null;
  $("kpDate").textContent="Hari ini, "+t.getDate()+" "+M[t.getMonth()]+" "+t.getFullYear();
  function warnaDot(x){
    var s=String(x||"").toLowerCase();
    if(s.indexOf("straw")>=0||s.indexOf("berry")>=0||s.indexOf("leci")>=0)return "#ff7f9c";
    if(s.indexOf("matcha")>=0||s.indexOf("alpukat")>=0)return "#4fad1c";
    if(s.indexOf("choco")>=0||s.indexOf("oreo")>=0||s.indexOf("dubai")>=0)return "#6b3b3b";
    if(s.indexOf("mango")>=0||s.indexOf("mangga")>=0||s.indexOf("pisang")>=0||s.indexOf("jagung")>=0)return "#f59e0b";
    if(s.indexOf("velvet")>=0||s.indexOf("peach")>=0||s.indexOf("cabai")>=0)return "#f43f5e";
    return "#ec4899";
  }
  var ST={menunggu:["Konfirmasi Pesanan","kp-s0"],diproses:["Sedang Disiapkan","kp-s1"],selesai:["Pesanan Selesai","kp-s2"],batal:["Dibatalkan","kp-s3"]};
  var PAY={tunai:["Bayar di tempat","kp-p1"],verifikasi:["Menunggu verifikasi","kp-p1"],ditolak:["Bukti ditolak","kp-p2"],dp:["DP terbayar","kp-p0"],terbayar:["Lunas","kp-p0"],kedaluwarsa:["Kedaluwarsa","kp-p2"]};
  function ini(n){return n.split(/\s+/).map(function(w){return w[0]}).join("").slice(0,2).toUpperCase()}
  function tgl(d){var p=d.split("-");return +p[2]+" "+M[+p[1]-1].slice(0,3)}
  function wkt(iso){var d=new Date(iso);return d.getDate()+" "+M[d.getMonth()]+" "+d.getFullYear()+", "+("0"+d.getHours()).slice(-2)+"."+("0"+d.getMinutes()).slice(-2)+" WIB"}
  function wa(o,teks){window.open("https://wa.me/"+o.wa+"?text="+encodeURIComponent(teks),"_blank")}
  function belumLunas(o){return o.payStatus==="tunai"||o.payStatus==="dp"}
  function gagal(e){toast((e&&e.message)||"Gagal, coba lagi")}
  function load(){Api.pesanan(f).then(function(L){
    if(!L.length){$("kpList").innerHTML='<div class="kp-empty">🍡<b>Belum ada pesanan</b><span>Pesanan dari pelanggan akan muncul di sini.</span></div>';return}
    $("kpList").innerHTML=L.map(function(o){var s=ST[o.status],p=PAY[o.payStatus],cash=o.pay==="Cash",aktif=o.status==="menunggu"||o.status==="diproses";
      var chips=(o.flavors&&o.flavors.length)?o.flavors:(o.catatan?[o.catatan]:["Item Pesanan"]);
      var totalTampil=Number(o.total||o.bayar||0);
      var waBtn=o.wa?'<a class="kp-wa" href="https://wa.me/'+esc(o.wa)+'" target="_blank" rel="noopener" aria-label="WhatsApp '+esc(o.name)+'" style="width:auto;padding:0 10px;border-radius:999px;display:inline-flex;align-items:center;gap:5px;font-size:12px;font-weight:600;text-decoration:none">📞 '+esc(o.wa)+'</a>':'<span class="kp-wa" style="width:auto;padding:0 10px;border-radius:999px;display:inline-flex;align-items:center;gap:5px;font-size:12px;opacity:.65">📞 Tanpa no. HP</span>';
      return '<div class="kp-card" data-id="'+o.id+'"><div class="kp-top"><div class="kp-av">'+esc(ini(o.name))+'</div>'+waBtn+'<span class="kp-pay '+p[1]+'">'+p[0]+'</span></div>'
      +'<div class="row kp-id"><span>Pesanan #'+esc(o.no)+' · '+esc(o.name)+(o.po?'<em class="kp-po">PO</em>':'')+'</span><b>'+o.box+' box</b></div>'
      +'<div class="kp-chips">'+chips.map(function(x){return '<span><i style="background:'+warnaDot(x)+'"></i>'+esc(x)+'</span>'}).join("")+'</div>'
      +(o.catatan?'<div class="kp-pick">📝 '+esc(o.catatan)+'</div>':'')
      +'<div class="kp-pick">🕒 Pickup '+tgl(o.date)+' · '+esc(o.time)+'</div>'
      +(o.payStatus==="verifikasi"&&o.deadline?'<div class="kp-sla" data-d="'+o.deadline+'"></div>':'')
      +(o.dpRequired?'<div class="kp-pick">💳 DP 50% '+rp(o.bayar)+' · sisa '+rp(o.sisa)+' saat pickup</div>':'')
      +(cash?'<div class="kp-pick">💵 Bayar tunai saat pickup · '+rp(totalTampil)+'</div>'
        :'<button class="kp-proofbtn" data-a="bukti"><em>QR</em>Lihat Bukti '+esc(o.pay)+' · '+rp(totalTampil)+'<span>›</span></button>')
      +'<button class="kp-st '+s[1]+'" data-a="next"'+(o.status==="selesai"||o.status==="batal"?" disabled":"")+'>'+s[0]+(aktif?" <span>➜</span>":"")+'</button>'
      +(aktif?'<button class="kp-cancel" data-a="batal">Batalkan pesanan</button>':"")
      +(o.status==="batal"&&o.alasan?'<div class="kp-why">Dibatalkan: '+esc(o.alasan)+'</div>':"")+'</div>'}).join("");
  tick()}).catch(gagal)}
  function tick(){
    var l=$("kpList");if(!l){clearInterval(window._slaT);return}
    [].forEach.call(l.querySelectorAll(".kp-sla"),function(e){var ms=+e.getAttribute("data-d")-Date.now();
      if(ms>=0){e.textContent="⏱ Verifikasi sisa "+Math.floor(ms/60000)+":"+("0"+Math.floor(ms%60000/1000)).slice(-2)+" (maks. 15 menit)";e.className="kp-sla"}
      else{e.textContent="⏱ Terlambat "+Math.ceil(-ms/60000)+" menit, segera verifikasi";e.className="kp-sla late"}});
  }
  clearInterval(window._slaT);window._slaT=setInterval(tick,1000);
  function bukti(o){
    cur=o;
    $("bkImg").hidden=true;$("bkImg").removeAttribute("src");document.querySelector(".bk-rc").style.display="";
    if(o.buktiPath&&Api.buktiUrl){Api.buktiUrl(o.buktiPath).then(function(u){if(u&&cur===o){$("bkImg").src=u;$("bkImg").hidden=false;document.querySelector(".bk-rc").style.display="none"}})}
    var st=o.payStatus,nama=o.pay.charAt(0)+o.pay.slice(1).toLowerCase(),jmlBayar=Number(o.bayar||o.total||0),nominal=rp(jmlBayar)+(o.dpRequired?" (DP 50%)":"");
    $("bkT").textContent="Bukti "+nama;$("bkS").textContent="Pesanan #"+o.no+" • "+o.name;
    $("bkM").textContent=o.pay+" Payment";$("bkTot").textContent=rp(jmlBayar);$("bkNom").textContent=nominal;
    $("bkNomManual").value="";
    $("bkNomManualWrap").style.display=(st==="verifikasi"&&jmlBayar<=0)?"block":"none";
    $("bkMer").textContent=SHOP.name;$("bkMet").textContent=o.pay;$("bkTx").textContent=o.tx||"-";$("bkBar").textContent="*"+(o.tx||"")+"*";
    $("bkWkt").textContent=o.paidAt?wkt(o.paidAt):"-";
    if(o.selisih!=null){var oke=o.selisih<=30&&o.selisih>=0;$("bkSel").textContent="Transfer "+o.selisih+" menit sebelum pesanan dikirim "+(oke?"✓ (batas 30 menit)":"✗ melewati batas 30 menit");$("bkSel").className="bk-sel "+(oke?"ok":"bad")}else{$("bkSel").textContent="";$("bkSel").className="bk-sel"}
    var tone=st==="verifikasi"?"wait":(st==="ditolak"||st==="kedaluwarsa")?"bad":"";
    $("bkRes").className="bk-res "+tone;
    var T={verifikasi:["Periksa bukti pembayaran","Cocokkan nominal dan waktu, lalu konfirmasi atau tolak."],
      dp:["DP 50% terkonfirmasi","Sisa "+rp(o.sisa)+" dibayar saat pickup."],
      terbayar:["Pembayaran terkonfirmasi","Pesanan siap diterima dan diproses."],
      ditolak:(o.status==="batal"?["Pembayaran ditolak","Pesanan tidak dilanjutkan."]:["Bukti ditolak","Menunggu pelanggan mengirim bukti baru."]),
      kedaluwarsa:["Pembayaran kedaluwarsa","Transfer lebih dari 30 menit sebelum pesanan dikirim. Pesanan dibatalkan otomatis."]}[st]||["",""];
    $("bkRt").textContent=T[0];$("bkRs").textContent=T[1];
    $("bkAct").style.display=st==="verifikasi"?"flex":"none";$("bkTl").style.display="none";
    $("bkWa").style.display=(st==="ditolak"&&o.status!=="batal")?"":"none";$("bkAl").value="";
    $("bkBack").style.display=st==="verifikasi"?"none":"";
    $("kpSheet").classList.add("show");
  }
  function tutup(){$("kpSheet").classList.remove("show")}
  $("kpTabs").onclick=function(e){var b=e.target.closest("button");if(!b)return;f=b.getAttribute("data-f");[].forEach.call(this.children,function(x){x.classList.toggle("on",x===b)});load()};
  $("kpList").onclick=function(e){
    var b=e.target.closest("button[data-a]");if(!b)return;var id=b.closest(".kp-card").getAttribute("data-id"),a=b.getAttribute("data-a");
    Api.pesanan("semua").then(function(L){var o=L.filter(function(x){return x.id===id})[0];if(!o)return;
      if(a==="bukti")bukti(o);
      else if(a==="next"){
        if(o.status==="menunggu"){
          if(o.payStatus==="verifikasi"||o.payStatus==="ditolak"){toast("Verifikasi bukti pembayaran dulu");bukti(o);return}
          Api.ubahStatus(id,"diproses").then(function(){toast("Pesanan dikonfirmasi");load()}).catch(gagal);
        }else if(belumLunas(o)&&armedDone!==id){armedDone=id;b.textContent="Sisa "+rp(o.sisa)+" sudah diterima? Ketuk lagi";setTimeout(function(){armedDone=null;load()},4000)}
        else Api.lunasi(id).then(function(){return Api.ubahStatus(id,"selesai")}).then(function(){armedDone=null;toast("Pesanan selesai");load()}).catch(gagal);
      }
      else if(a==="batal"){if(armed!==id){armed=id;b.textContent="Yakin batalkan? Ketuk lagi";setTimeout(function(){armed=null;if(b.isConnected)b.textContent="Batalkan pesanan"},3000)}else{armed=null;Api.ubahStatus(id,"batal").then(function(){toast("Pesanan dibatalkan");load()}).catch(gagal)}}
    });
  };
  $("kpX").onclick=tutup;$("bkBack").onclick=tutup;
  $("kpSheet").onclick=function(e){if(e.target===this)tutup()};
  $("bkOk").onclick=function(){
    var nomManual=Number($("bkNomManual").value||0);
    Api.konfirmasiBayar(cur.id,nomManual).then(function(){tutup();toast("Pembayaran dikonfirmasi & masuk omzet");load()}).catch(gagal);
  };
  $("bkNo").onclick=function(){$("bkAct").style.display="none";$("bkTl").style.display="block"};
  $("bkKembali").onclick=function(){$("bkTl").style.display="none";$("bkAct").style.display="flex"};
  $("bkUlang").onclick=function(){var o=cur,al=$("bkAl").value.trim();wa(o,"Halo "+o.name+", bukti pembayaran pesanan #"+o.no+" belum sesuai"+(al?" ("+al+")":"")+". Mohon kirim ulang bukti pembayaran ya. Terima kasih.");Api.tolakBukti(o.id,"ulang",al).then(function(){tutup();toast("Bukti ditolak, pelanggan diminta upload ulang");load()}).catch(gagal)};
  $("bkBatal").onclick=function(){var o=cur,al=$("bkAl").value.trim();wa(o,"Halo "+o.name+", mohon maaf, pesanan #"+o.no+" kami batalkan karena bukti pembayaran tidak sesuai"+(al?" ("+al+")":"")+". Silakan pesan kembali ya.");Api.tolakBukti(o.id,"batal",al).then(function(){tutup();toast("Bukti ditolak, pesanan dibatalkan");load()}).catch(gagal)};
  $("bkWa").onclick=function(){var o=cur;wa(o,"Halo "+o.name+", bukti pembayaran pesanan #"+o.no+" belum kami terima. Mohon kirim ulang ya.")};
  load();
  clearInterval(window._pollT);
  if(!Api.DEMO){window._pollT=setInterval(function(){if(!$("kpList")){clearInterval(window._pollT);return}if(!$("kpSheet").classList.contains("show"))load()},30000)}
}};