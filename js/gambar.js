window.Gambar=(function(){
  var EXT=["png","webp","jpg","jpeg"];
  var FILE={
    "hero": "ICON MOCHI N LUCKCHUP/ICON MOCHI/mochidubai.png",
    "mochi-marshmallow": "ICON MOCHI N LUCKCHUP/ICON MOCHI/marshmallowcream.png",
    "mochi-strawberry": "ICON MOCHI N LUCKCHUP/ICON MOCHI/strawberry.png",
    "mochi-mango": "ICON MOCHI N LUCKCHUP/ICON MOCHI/mochimango.png",
    "mochi-redvelvet": "ICON MOCHI N LUCKCHUP/ICON MOCHI/redvelvet.png",
    "mochi-strawberryjam": "ICON MOCHI N LUCKCHUP/ICON MOCHI/strawberryjam.png",
    "mochi-dubai": "ICON MOCHI N LUCKCHUP/ICON MOCHI/mochidubai.png",
    "mochi-oreo": "ICON MOCHI N LUCKCHUP/ICON MOCHI/oreo.png"
  };
  var G={};
  function dasar(id){return id.indexOf("m-")===0?"mochi-"+id.slice(2):"lukchup-"+id}
  function kandidat(nama,dir){
    var a=[];
    if(FILE[nama])a.push(FILE[nama]);
    if(nama==="hero")a.push("ICON MOCHI N LUCKCHUP/ICON MOCHI/dubaichewy.png");
    if(nama.indexOf("lukchup-")===0){
      var buah=nama.slice(8);
      EXT.forEach(function(e){
        a.push("ICON MOCHI N LUCKCHUP/ICON LUCKCHUP/"+buah+"."+e);
        a.push("ICON MOCHI N LUCKCHUP/ICON LUCKCHUP/lukchup"+buah+"."+e);
        a.push("ICON MOCHI N LUCKCHUP/ICON LUCKCHUP/luckchup"+buah+"."+e);
      });
    }
    EXT.forEach(function(e){a.push(dir+nama+"."+e)});
    return a;
  }
  function buat(nama,dir,emoji,pref){
    var k=kandidat(nama,dir);
    return '<img class="pic" alt="" src="'+encodeURI((pref||"")+k[0])+'" data-n="'+nama+'" data-d="'+dir+'" data-i="0" data-e="'+emoji+'" data-p="'+(pref||"")+'" onerror="Gambar.gagal(this)">';
  }
  G.produk=function(id,emoji,pref){return buat(dasar(id),"images/produk/",emoji,pref)};
  G.umum=function(nama,emoji,pref){return buat(nama,"images/",emoji,pref)};
  G.gagal=function(img){
    var i=+img.getAttribute("data-i")+1,k=kandidat(img.getAttribute("data-n"),img.getAttribute("data-d"));
    if(i<k.length){img.setAttribute("data-i",i);img.src=encodeURI(img.getAttribute("data-p")+k[i])}
    else{var s=document.createElement("span");s.className="em";s.textContent=img.getAttribute("data-e");img.parentNode.replaceChild(s,img)}
  };
  return G;
})();