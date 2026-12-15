window.Gambar=(function(){
  var EXT=["png","webp","jpg","jpeg"];
  var FILE={
    "lukchup-cabai":"ICON MOCHI N LUCKCHUP/ICON LUCKCHUP/cabai.png",
    "lukchup-cherry":"ICON MOCHI N LUCKCHUP/ICON LUCKCHUP/cherry.png",
    "lukchup-jagung":"ICON MOCHI N LUCKCHUP/ICON LUCKCHUP/jagung.png",
    "lukchup-mangga":"ICON MOCHI N LUCKCHUP/ICON LUCKCHUP/mangga.png",
    "lukchup-peach":"ICON MOCHI N LUCKCHUP/ICON LUCKCHUP/peach.png",
    "lukchup-pisang":"ICON MOCHI N LUCKCHUP/ICON LUCKCHUP/pisang.png",
    "lukchup-strawberry":"ICON MOCHI N LUCKCHUP/ICON LUCKCHUP/strawberry.png",

    "mochi-chococream":"ICON MOCHI N LUCKCHUP/ICON MOCHI/chococream.png",
    "mochi-coklat":"ICON MOCHI N LUCKCHUP/ICON MOCHI/coklat.png",
    "mochi-dubaichewy":"ICON MOCHI N LUCKCHUP/ICON MOCHI/mochidubai.png",
    "mochi-dubai":"ICON MOCHI N LUCKCHUP/ICON MOCHI/mochidubai.png",
    "lukchup-dubai":"ICON MOCHI N LUCKCHUP/ICON LUCKCHUP/mochidubai.png",
    "mochi-mangga":"ICON MOCHI N LUCKCHUP/ICON MOCHI/mochimango.png",
    "mochi-mango":"ICON MOCHI N LUCKCHUP/ICON MOCHI/mochimango.png",
    "lukchup-mango":"ICON MOCHI N LUCKCHUP/ICON LUCKCHUP/mochimango.png",
    "mochi-marshmallowcream":"ICON MOCHI N LUCKCHUP/ICON MOCHI/marshmallowcream.png",
    "mochi-matcha":"ICON MOCHI N LUCKCHUP/ICON MOCHI/matcha.png",
    "mochi-oreo":"ICON MOCHI N LUCKCHUP/ICON MOCHI/oreo.png",
    "mochi-redvelvet":"ICON MOCHI N LUCKCHUP/ICON MOCHI/redvelvet.png",
    "mochi-strawberry":"ICON MOCHI N LUCKCHUP/ICON MOCHI/strawberry.png",
    "mochi-strawberryjam":"ICON MOCHI N LUCKCHUP/ICON MOCHI/strawberryjam.png"
  };
  var G={};
  function dasar(id){
    var raw=String(id||"").trim();
    if(raw.indexOf("m-")===0)return "mochi-"+raw.slice(2);
    return "lukchup-"+raw;
  }
  function tebakKunci(id,name){
    var n=dasar(id);
    var teks=(String(id||"")+" "+String(name||"")).toLowerCase();
    if(teks.indexOf("dubai")!==-1)return "mochi-dubai";
    if(teks.indexOf("mango")!==-1||teks.indexOf("mangga")!==-1)return "mochi-mango";
    return n;
  }
  function kandidat(nama,dir){var a=[];if(FILE[nama])a.push(FILE[nama]);EXT.forEach(function(e){a.push(dir+nama+"."+e)});return a}
  function buat(nama,dir,emoji,pref){
    var k=kandidat(nama,dir);
    return '<img class="pic" alt="" src="'+(pref||"")+k[0]+'" data-n="'+nama+'" data-d="'+dir+'" data-i="0" data-e="'+emoji+'" data-p="'+(pref||"")+'" onerror="Gambar.gagal(this)">';
  }
  G.produk=function(id,emoji,pref,name){return buat(tebakKunci(id,name),"images/produk/",emoji,pref)};
  G.umum=function(nama,emoji,pref){return buat(nama,"images/",emoji,pref)};
  G.gagal=function(img){
    var i=+img.getAttribute("data-i")+1,k=kandidat(img.getAttribute("data-n"),img.getAttribute("data-d"));
    if(i<k.length){img.setAttribute("data-i",i);img.src=img.getAttribute("data-p")+k[i]}
    else{var s=document.createElement("span");s.className="em";s.textContent=img.getAttribute("data-e");img.parentNode.replaceChild(s,img)}
  };
  return G;
})();