// Rating bintang 0-5 (komponen dari desain) + lembar "Beri rating".
// CONTOH: disimpan di browser (localStorage). Nanti disimpan di database, satu rating per item pesanan yang sudah selesai.
window.Rating=(function(){
  var KEY="kw_rating",R={produk:[]};
  var STAR='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8l2.7 6 6.5.6-4.9 4.3 1.5 6.4L12 16.7 6.2 20.1l1.5-6.4L2.8 9.4l6.5-.6z"/></svg>';
  // Komponen bintang: Rating.bintang(elemen, {nilai}) -> {get, set, kunci}
  R.bintang=function(w,o){
    o=o||{};var n=o.nilai||0,kunci=false;
    w.className="rt";w.setAttribute("role","radiogroup");w.setAttribute("aria-label","Rating");
    w.innerHTML=[1,2,3,4,5].map(function(i){return '<button type="button" class="rt-s" role="radio" aria-label="'+i+' bintang" data-v="'+i+'">'+STAR+'</button>'}).join("")+'<span class="rt-n"><b>0</b><i>/5</i></span>';
    function gambar(){
      [].forEach.call(w.querySelectorAll(".rt-s"),function(b){var v=+b.getAttribute("data-v");b.classList.toggle("on",v<=n);b.setAttribute("aria-checked",v===n)});
      w.querySelector("b").textContent=n;w.classList.toggle("lock",kunci);
    }
    w.onclick=function(e){if(kunci)return;var b=e.target.closest(".rt-s");if(!b)return;var v=+b.getAttribute("data-v");n=(v===n)?0:v;gambar();if(o.ubah)o.ubah(n)};
    gambar();
    return{get:function(){return n},set:function(v){n=v;gambar()},kunci:function(){kunci=true;gambar()}};
  };
  function simpan(r){try{var a=JSON.parse(localStorage.getItem(KEY)||"[]");a.push(r);localStorage.setItem(KEY,JSON.stringify(a))}catch(e){}}
  var bt;
  function sheet(){
    var s=document.getElementById("ratingSheet");if(s)return s;
    s=document.createElement("div");s.className="sheet";s.id="ratingSheet";
    s.innerHTML='<div class="box" role="dialog" aria-modal="true" aria-label="Beri rating"><h3>Beri rating</h3><label class="lbl" for="rtUntuk">Untuk</label><select class="fld" id="rtUntuk"></select><div id="rtStars" style="margin:16px 0 12px"></div><textarea class="fld" id="rtK" rows="3" maxlength="140" placeholder="Ceritakan pengalamanmu (opsional)"></textarea><div class="err" id="rtE"></div><p id="rtOk" class="rt-ok" hidden>Terima kasih atas ratingmu! 🍡</p><button id="rtKirim">Kirim rating</button><button class="alt" id="rtX">Tutup</button></div>';
    (document.querySelector(".phone")||document.body).appendChild(s);
    s.onclick=function(e){if(e.target===s)s.classList.remove("show")};
    s.querySelector("#rtX").onclick=function(){s.classList.remove("show")};
    s.querySelector("#rtKirim").onclick=function(){
      var n=bt.get(),untuk=s.querySelector("#rtUntuk").value,kom=s.querySelector("#rtK").value.trim();
      if(!n){s.querySelector("#rtE").textContent="Pilih minimal 1 bintang.";return}
      function selesai(){bt.kunci();s.querySelector("#rtOk").hidden=false;s.querySelector("#rtKirim").style.display="none";s.querySelector("#rtX").textContent="Selesai"}
      if(window.sb&&window.Pesanan){
        // Rating sungguhan: wajib masuk, dan hanya untuk pesanan yang sudah selesai (dicek server)
        if(!(window.Akun&&Akun.sudah())){s.classList.remove("show");Akun.balik=location.hash||"#/beranda";location.hash="#/masuk";return}
        Pesanan.beriRating(untuk,n,kom).then(selesai,function(e){s.querySelector("#rtE").textContent=e.message});
      }else{simpan({untuk:untuk,nilai:n,komentar:kom,waktu:new Date().toISOString()});selesai()}
    };
    return s;
  }
  R.buka=function(){
    var s=sheet();
    s.querySelector("#rtUntuk").innerHTML='<option>Kedai Wulan (keseluruhan)</option>'+R.produk.map(function(p){return '<option>'+p+'</option>'}).join("");
    bt=R.bintang(s.querySelector("#rtStars"),{ubah:function(){s.querySelector("#rtE").textContent=""}});
    s.querySelector("#rtK").value="";s.querySelector("#rtE").textContent="";s.querySelector("#rtOk").hidden=true;
    s.querySelector("#rtKirim").style.display="";s.querySelector("#rtX").textContent="Tutup";
    s.classList.add("show");
  };
  return R;
})();
