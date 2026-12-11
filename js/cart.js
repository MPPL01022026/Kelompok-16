// Keranjang bersama: dipakai Beranda, Racik, dan Pesan.
// Cart.items = daftar baris untuk halaman Pesan: { name, detail?, price, qty?, src: "menu" | "racik", id? }
// Cart.menu  = { idProduk: jumlah } untuk item dari menu. Cart.info = { idProduk: { name, price } }.
window.Cart=window.Cart||{items:[]};
(function(){
  var C=window.Cart;C.menu=C.menu||{};C.info=C.info||{};C.touched=C.touched||false;
  function rp(n){return "Rp "+n.toString().replace(/\B(?=(\d{3})+(?!\d))/g,".")}
  C.rp=rp;
  function sync(){
    var lines=[];
    Object.keys(C.menu).forEach(function(id){var q=C.menu[id],i=C.info[id];if(q>0&&i)lines.push({name:i.name+" ×"+q,detail:i.detail||undefined,qty:q,price:i.price*q,src:i.racik?"racik":"menu",id:id})});
    C.items=lines.concat((C.items||[]).filter(function(x){return !x.id}));
  }
  C.hitung=function(){var n=0,t=0;(C.items||[]).forEach(function(x){t+=x.price;n+=(x.qty||1)});return{n:n,t:t}};
  C.notif=function(){
    var h=C.hitung(),a=document.querySelector('#nav a[data-k="pesan"]');
    if(a)a.setAttribute("data-n",h.n?String(h.n):"");
    if(C.view)C.view();
    if(document.getElementById("cartSheet")&&document.getElementById("cartSheet").classList.contains("show"))gambar();
  };
  C.tambah=function(id,nama,harga,q,extra){C.info[id]={name:nama,price:harga,racik:!!(extra&&extra.racik),detail:(extra&&extra.detail)||""};C.menu[id]=(C.menu[id]||0)+q;C.touched=true;sync();C.notif()};
  C.ubah=function(id,q){if(q<=0)delete C.menu[id];else C.menu[id]=q;C.touched=true;sync();C.notif()};
  C.hapusBaris=function(i){C.items.splice(i,1);C.touched=true;C.notif()};
  function sheet(){
    var s=document.getElementById("cartSheet");if(s)return s;
    s=document.createElement("div");s.className="sheet";s.id="cartSheet";
    s.innerHTML='<div class="box" role="dialog" aria-modal="true" aria-label="Keranjang"><h3>Keranjang</h3><div id="cartList"></div><div class="row cart-tot"><span>Total</span><b id="cartTot"></b></div><button id="cartGo">Lanjut Pesan ➜</button><button class="alt" id="cartX">Tutup</button></div>';
    (document.querySelector(".phone")||document.body).appendChild(s);
    s.onclick=function(e){
      if(e.target===s){tutup();return}
      var b=e.target.closest("button[data-a]");if(!b)return;
      var a=b.getAttribute("data-a"),id=b.getAttribute("data-id"),i=+b.getAttribute("data-i");
      if(a==="p")C.ubah(id,Math.min((C.menu[id]||0)+1,99));
      else if(a==="m")C.ubah(id,(C.menu[id]||0)-1);
      else if(a==="x"){var x=C.items[i];if(x&&x.id)C.ubah(x.id,0);else C.hapusBaris(i)}
    };
    s.querySelector("#cartX").onclick=tutup;
    s.querySelector("#cartGo").onclick=function(){tutup();if(location.hash!=="#/pesan")location.hash="#/pesan"};
    return s;
  }
  function gambar(){
    var h=C.hitung(),L=C.items||[];
    document.getElementById("cartList").innerHTML=L.length?L.map(function(x,i){
      return '<div class="cart-row"><div class="cart-n"><b>'+(x.id?C.info[x.id].name:x.name)+'</b>'+(x.detail?'<small>'+x.detail+'</small>':'')+'<small>'+(x.id?rp(C.info[x.id].price)+' / pcs':'')+'</small></div>'
        +(x.id?'<div class="cart-q"><button data-a="m" data-id="'+x.id+'" aria-label="Kurangi">−</button><b>'+x.qty+'</b><button data-a="p" data-id="'+x.id+'" aria-label="Tambah">+</button></div>':'')
        +'<div class="cart-p">'+rp(x.price)+'</div><button class="cart-x" data-a="x" data-i="'+i+'" aria-label="Hapus">✕</button></div>'}).join("")
      :'<div class="cart-empty">🍡<br>Keranjang masih kosong</div>';
    document.getElementById("cartTot").textContent=rp(h.t);
    document.getElementById("cartGo").style.display=L.length?"":"none";
    document.getElementById("cartGo").textContent=location.hash==="#/pesan"?"Selesai":"Lanjut Pesan ➜";
  }
  function tutup(){var s=document.getElementById("cartSheet");if(s)s.classList.remove("show")}
  C.buka=function(){sheet();gambar();document.getElementById("cartSheet").classList.add("show")};
  C.tutup=tutup;
})();
