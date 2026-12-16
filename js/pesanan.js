// Data pelanggan di Supabase: menu, kirim pesanan, rating. Tanpa Supabase, fungsi ini memberi data kosong (mode contoh).
window.Pesanan=(function(){
  var P={};
  function gagal(e){return new Error((e&&e.message)||"Terjadi kesalahan, coba lagi")}
  P.produk=function(){
    if(!window.sb)return Promise.resolve(null);
    return sb.from("produk").select("id,nama,harga,stok,tersedia,khusus_jumat").order("urutan").then(function(r){if(r.error)return null;return r.data}).catch(function(){return null});
  };
  P.rating=function(){
    if(!window.sb)return Promise.resolve(null);
    return sb.rpc("rating_ringkas").then(function(r){return r.error?null:r.data}).catch(function(){return null});
  };
  P.topProduk=function(){
    if(!window.sb)return Promise.resolve(null);
    return sb.rpc("top_produk").then(function(r){return r.error?null:r.data}).catch(function(){return null});
  };
  P.unggah=function(file){
    var uid=window.Akun&&Akun.userId&&Akun.userId();
    if(!uid)return Promise.reject(new Error("Silakan masuk dulu"));
    var nama=Date.now()+"-"+String(file.name||"bukti").replace(/[^a-zA-Z0-9._-]/g,"_").slice(-60),path=uid+"/"+nama;
    return sb.storage.from("bukti").upload(path,file,{contentType:file.type||"image/jpeg",upsert:false}).then(function(r){if(r.error)throw gagal(r.error);return path});
  };
  P.kirim=function(payload){
    if(!window.sb)return Promise.resolve({nomor:"KW-DEMO",total:payload.total||0,demo:true});
    var p=Object.assign({},payload);
    var daftarRasa=[];
    (p.items||[]).forEach(function(it){
      if(it.detail){
        String(it.detail).split(",").forEach(function(bag){
          var bersih=bag.trim();
          if(bersih)daftarRasa.push(bersih);
        });
      }else{
        var nm=it.nama||it.name||"";
        if(nm&&nm!=="Item Pesanan"){
          var q=Number(it.jumlah)||1;
          daftarRasa.push(nm+(q>1&&nm.indexOf("×")===-1?" ×"+q:""));
        }
      }
    });
    var catatanAsli=String(p.catatan||"").trim();
    if(catatanAsli.indexOf("[Rincian:")===-1&&(daftarRasa.length||Number(p.total)>0)){
      var tag="[Rincian: "+daftarRasa.join(" | ")+" | Total: "+(Number(p.total)||0)+"]";
      p.catatan=catatanAsli?(catatanAsli+"\n"+tag):tag;
    }
    return sb.rpc("buat_pesanan",{p:p}).then(function(r){
      if(r.error)throw gagal(r.error);
      var res=r.data||{};
      if(res.id&&sb.from){
        var upd={};
        if(Number(p.total)>0)upd.total=Number(p.total);
        if(p.metode!=="Cash"&&Number(p.total)>0)upd.bayar_sekarang=Number(p.total);
        if(p.waktu_transfer)upd.waktu_transfer=p.waktu_transfer;
        if(Object.keys(upd).length){
          sb.from("pesanan").update(upd).eq("id",res.id).then(function(){}).catch(function(){});
        }
      }
      return res;
    });
  };
  P.beriRating=function(untuk,bintang,komentar){
    if(!window.sb)return Promise.resolve(true);
    return sb.rpc("beri_rating",{p_untuk:untuk,p_bintang:bintang,p_komentar:komentar||null}).then(function(r){if(r.error)throw gagal(r.error);return true});
  };
  return P;
})();