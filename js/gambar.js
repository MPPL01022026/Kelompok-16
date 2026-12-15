// Gambar produk dengan cadangan emoji. Taruh file di folder images/ pada repo GitHub.
//   Produk : images/produk/<nama>.png  (juga dicoba .webp, .jpg, .jpeg)
//     id "m-mango" -> mochi-mango, id "leci" -> lukchup-leci (lihat images/README.txt untuk daftar lengkap)
//   Umum   : images/<nama>.png  (hero, maskot)
// Kalau nama file di GitHub-mu berbeda, isi FILE di bawah ini (kunci = nama dasar, nilai = alamat file).
window.Gambar=(function(){
  var EXT=["png","webp","jpg","jpeg"];
  var FILE={
    // --- LUKCHUP ---
    "lukchup-cabai":"ICON MOCHI N LUCKCHUP/ICON LUCKCHUP/cabai.png",
    "lukchup-cherry":"ICON MOCHI N LUCKCHUP/ICON LUCKCHUP/cherry.png",
    "lukchup-jagung":"ICON MOCHI N LUCKCHUP/ICON LUCKCHUP/jagung.png",
    "lukchup-mangga":"ICON MOCHI N LUCKCHUP/ICON LUCKCHUP/mangga.png",
    "lukchup-peach":"ICON MOCHI N LUCKCHUP/ICON LUCKCHUP/peach.png",
    "lukchup-pisang":"ICON MOCHI N LUCKCHUP/ICON LUCKCHUP/pisang.png",
    "lukchup-strawberry":"ICON MOCHI N LUCKCHUP/ICON LUCKCHUP/strawberry.png",

    // --- MOCHI ---
    "mochi-chococream":"ICON MOCHI N LUCKCHUP/ICON MOCHI/chococream.png",
    "mochi-coklat":"ICON MOCHI N LUCKCHUP/ICON MOCHI/coklat.png",
    "mochi-dubaichewy":"ICON MOCHI N LUCKCHUP/ICON MOCHI/dubaichewy.png",
    "mochi-dubai":"ICON MOCHI N LUCKCHUP/ICON MOCHI/dubaichewy.png",
    "lukchup-dubai":"ICON MOCHI N LUCKCHUP/ICON MOCHI/dubaichewy.png",
    "mochi-mangga":"ICON MOCHI N LUCKCHUP/ICON MOCHI/mangga.png",
    "mochi-mango":"ICON MOCHI N LUCKCHUP/ICON MOCHI/mangga.png",
    "lukchup-mango":"ICON MOCHI N LUCKCHUP/ICON MOCHI/mangga.png",
    "mochi-marshmallowcream":"ICON MOCHI N LUCKCHUP/ICON MOCHI/marshmallowcream.png",
    "mochi-matcha":"ICON MOCHI N LUCKCHUP/ICON MOCHI/matcha.png",
    "mochi-oreo":"ICON MOCHI N LUCKCHUP/ICON MOCHI/oreo.png",
    "mochi-redvelvet":"ICON MOCHI N LUCKCHUP/ICON MOCHI/redvelvet.png",
    "mochi-strawberry":"ICON MOCHI N LUCKCHUP/ICON MOCHI/strawberry.png",
    "mochi-strawberryjam":"ICON MOCHI N LUCKCHUP/ICON MOCHI/strawberryjam.png"
  };
  var G={};
  function dasar(id){return id.indexOf("m-")===0?"mochi-"+id.slice(2):"lukchup-"+id}
  function kandidat(nama,dir){var a=[];if(FILE[nama])a.push(FILE[nama]);EXT.forEach(function(e){a.push(dir+nama+"."+e)});return a}
  function buat(nama,dir,emoji,pref){
    var k=kandidat(nama,dir);
    return '<img class="pic" alt="" src="'+(pref||"")+k[0]+'" data-n="'+nama+'" data-d="'+dir+'" data-i="0" data-e="'+emoji+'" data-p="'+(pref||"")+'" onerror="Gambar.gagal(this)">';
  }
  G.produk=function(id,emoji,pref){return buat(dasar(id),"images/produk/",emoji,pref)};
  G.umum=function(nama,emoji,pref){return buat(nama,"images/",emoji,pref)};
  G.gagal=function(img){
    var i=+img.getAttribute("data-i")+1,k=kandidat(img.getAttribute("data-n"),img.getAttribute("data-d"));
    if(i<k.length){img.setAttribute("data-i",i);img.src=img.getAttribute("data-p")+k[i]}
    else{var s=document.createElement("span");s.className="em";s.textContent=img.getAttribute("data-e");img.parentNode.replaceChild(s,img)}
  };
  return G;
})();