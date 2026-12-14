window.Gambar=(function(){
  var EXT=["png","webp","jpg","jpeg"];
  var FILE={};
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