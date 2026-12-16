// Data admin sungguhan (Supabase). Menggantikan Api contoh kalau Supabase aktif.
(function(){
  if(!window.sb)return;
  var admin=false,sesi=null,dasar=window.Api||{};
  var EMOJI={"m-dubai":"🍪","m-marshmallow":"🍡","m-strawberry":"🍓","m-mango":"🥭","m-redvelvet":"🍰","m-strawberryjam":"🍫","m-oreo":"🍪",jagung:"🌽",pisang:"🍌",alpukat:"🥑",strawberry:"🍓",peach:"🍑",leci:"🍒",cabai:"🌶️"};
  var NAMA_PRODUK={
    "m-dubai":"Mochi Dubai","m-marshmallow":"Mochi Marshmallow","m-strawberry":"Mochi Strawberry",
    "m-mango":"Mochi Mango","m-redvelvet":"Mochi Red Velvet","m-strawberryjam":"Mochi Strawberry Jam","m-oreo":"Mochi Oreo",
    "jagung":"Lukchup Jagung","pisang":"Lukchup Pisang","alpukat":"Lukchup Alpukat",
    "strawberry":"Lukchup Strawberry","peach":"Lukchup Peach","leci":"Lukchup Leci","cabai":"Lukchup Cabai"
  };
  function ymd(n){var x=new Date();x.setDate(x.getDate()+n);return x.getFullYear()+"-"+("0"+(x.getMonth()+1)).slice(-2)+"-"+("0"+x.getDate()).slice(-2)}
  function cek(r){if(r.error)throw new Error(r.error.message||"Gagal");return r.data}
  function cekAdmin(){return sb.rpc("is_admin").then(function(r){admin=!r.error&&r.data===true;return admin})}
  window.SIAP=(window.SIAP||Promise.resolve()).then(function(){return sb.auth.getSession()}).then(function(r){
    sesi=r.data&&r.data.session||null;
    if(!sesi)return;
    if(window.SB_RESET)return sb.auth.signOut().then(function(){sesi=null});
    return cekAdmin();
  }).catch(function(){});
  sb.auth.onAuthStateChange(function(ev,s){sesi=s;if(!s)admin=false});
  function wa(n){var d=String(n||"").replace(/\D/g,"");return d.indexOf("0")===0?"62"+d.slice(1):d}

  function ekstrakMetaCatatan(raw){
    var teks=String(raw||"");
    var m=teks.match(/\[Rincian:\s*([\s\S]*?)\s*\|\s*Total:\s*(\d+)\s*\]/i);
    if(!m){
      var mTot=teks.match(/Total\s*:\s*Rp?\s*([\d.]+)/i);
      return{catatan:teks.trim(),rincian:[],totalTag:mTot?Number(String(mTot[1]).replace(/\./g,""))||0:0};
    }
    var bersih=teks.replace(m[0],"").trim();
    var daftar=m[1].split(/\s*\|\s*|\s*;\s*/).map(function(s){return s.trim()}).filter(Boolean);
    return{catatan:bersih,rincian:daftar,totalTag:Number(m[2])||0};
  }

  function parseTanggalAman(val,fallback){
    if(!val)return fallback||new Date();
    if(val instanceof Date)return isNaN(val.getTime())?(fallback||new Date()):val;
    var s=String(val).trim();
    if(/^\d{4}-\d{2}-\d{2}$/.test(s)){
      var p=s.split("-");
      return new Date(Number(p[0]),Number(p[1])-1,Number(p[2]),12,0,0,0);
    }
    var d=new Date(s);
    return isNaN(d.getTime())?(fallback||new Date()):d;
  }

  function nominalPesanan(o,hargaProdukMap){
    var tot=Number(o.total||o.total_harga||o.grand_total||0);
    if(tot>0)return tot;
    var bayar=Number(o.bayar_sekarang||o.nominal||o.jumlah_bayar||o.bayar||0);
    if(bayar>0)return bayar;
    var meta=ekstrakMetaCatatan(o.catatan);
    if(meta.totalTag>0)return meta.totalTag;
    var it=Array.isArray(o.pesanan_item)?o.pesanan_item:[];
    var sum=0;
    it.forEach(function(i){
      var jml=Number(i.jumlah||i.qty||1);
      var hrg=Number(i.harga||i.harga_satuan||i.price||i.subtotal||0);
      if(i.subtotal&&!i.harga&&!i.harga_satuan){
        sum+=Number(i.subtotal)||0;
      }else if(hrg>0){
        sum+=hrg*jml;
      }else if(hargaProdukMap){
        var hMaster=hargaProdukMap[i.produk_id]||hargaProdukMap[i.nama]||0;
        sum+=Number(hMaster)*jml;
      }
    });
    if(sum>0)return sum;
    var jmlBox=Number(o.jumlah_box||o.box||0);
    if(jmlBox>0&&hargaProdukMap){
      var vals=Object.keys(hargaProdukMap).map(function(k){return Number(hargaProdukMap[k])}).filter(function(n){return n>0});
      if(vals.length){
        var minHarga=Math.min.apply(null,vals);
        return jmlBox*minHarga;
      }
    }
    return 0;
  }

  function peta(o,hargaProdukMap){
    var it=Array.isArray(o.pesanan_item)?o.pesanan_item:[],jml=0;
    it.forEach(function(i){jml+=Number(i.jumlah||i.qty)||0});
    var meta=ekstrakMetaCatatan(o.catatan);
    var flavors=it.map(function(i){
      var nm=(i.nama&&i.nama!=="Item Pesanan")?i.nama:(NAMA_PRODUK[i.produk_id]||i.varian||i.isi||i.nama||"");
      var extra=(i.varian&&i.varian!==nm)?" ("+i.varian+")":((i.detail&&i.detail!==nm)?" ("+i.detail+")":"");
      var q=Number(i.jumlah||i.qty)||1;
      return nm?(nm+extra+(q>1?" ×"+q:"")):"";
    }).filter(Boolean);
    if(meta.rincian.length&&(!flavors.length||flavors.every(function(f){return f.indexOf("Item Pesanan")===0}))){
      flavors=meta.rincian;
    }
    if(!flavors.length&&meta.catatan){
      flavors=[meta.catatan];
    }
    if(!jml){
      jml=Number(o.jumlah_box||o.box)||0;
    }
    if(!jml&&flavors.length){
      jml=flavors.length;
    }
    var cash=o.metode_bayar==="Cash";
    var tot=nominalPesanan(o,hargaProdukMap||null);
    var bayarRaw=Number(o.bayar_sekarang||o.nominal||o.jumlah_bayar||0);
    var bayar=cash?0:(bayarRaw>0?bayarRaw:(o.dp_wajib?Math.ceil(tot/2):tot));
    var waktuTf=o.waktu_transfer||o.paid_at||((o.bukti_path||o.status_bayar==="verifikasi"||o.status_bayar==="terbayar"||o.status_bayar==="dp")?(o.diubah_pada||o.updated_at||o.dibuat_pada):null);
    var noWa=wa(o.whatsapp||o.no_wa||o.no_hp||o.telepon||"");
    var c={id:o.id,no:o.nomor,name:o.nama,wa:noWa,box:jml,
      flavors:flavors,
      date:o.tanggal_ambil,time:o.jam_ambil,pay:o.metode_bayar==="Qris"?"QRIS":o.metode_bayar,
      payStatus:o.status_bayar,status:o.status,total:tot,dpRequired:o.dp_wajib,po:o.po,
      tx:o.nomor,paidAt:waktuTf,dikirim:o.dibuat_pada,alasan:o.alasan,buktiPath:o.bukti_path,
      catatan:meta.catatan,bayar:bayar,sisa:cash?tot:Math.max(0,tot-bayar)};
    if(o.dibuat_pada){c.deadline=new Date(o.dibuat_pada).getTime()+15*60000;
      if(waktuTf)c.selisih=Math.round((new Date(o.dibuat_pada)-new Date(waktuTf))/60000)}
    return c;
  }

  function awalMinggu(d){
    var x=new Date(d.getFullYear(),d.getMonth(),d.getDate());
    var hari=x.getDay();
    var selisih=hari===0?-6:1-hari;
    x.setDate(x.getDate()+selisih);
    x.setHours(0,0,0,0);
    return x;
  }

  function ambilHargaProduk(){
    if(!sb.from)return Promise.resolve({});
    return sb.from("produk").select("*").then(function(r){
      if(r.error||!Array.isArray(r.data))return {};
      var map={};
      r.data.forEach(function(p){
        var h=Number(p.harga||p.harga_satuan||p.price||0);
        if(h>0){
          if(p.id)map[p.id]=h;
          if(p.nama)map[p.nama]=h;
        }
      });
      return map;
    }).catch(function(){return {}});
  }

  function hitungRingkasanLokal(){
    return Promise.all([
      sb.from("pesanan").select("*, pesanan_item(*)").order("dibuat_pada",{ascending:false}).limit(300).then(cek),
      ambilHargaProduk()
    ]).then(function(res){
      var rows=res[0]||[];
      var hargaProdukMap=res[1]||{};

      var sekarang=new Date();
      var awalIni=awalMinggu(sekarang);
      var akhirIni=new Date(awalIni);akhirIni.setDate(awalIni.getDate()+7);
      var awalLalu=new Date(awalIni);awalLalu.setDate(awalLalu.getDate()-7);

      var labelHari=["Sen","Sel","Rab","Kam","Jum","Sab","Min"];
      var harianMap=[0,0,0,0,0,0,0];
      var omzetIni=0,omzetLalu=0,totalPesanan=0,pesananBaru=0,pending=0;
      var produkMap={};

      rows.forEach(function(o){
        var st=String(o.status||"").toLowerCase();
        var sbStatus=String(o.status_bayar||"").toLowerCase();
        var isBatal=st.indexOf("batal")>=0||sbStatus==="ditolak"||sbStatus==="kedaluwarsa";
        var isTerkonfirmasi=sbStatus==="terbayar"||sbStatus==="dp"||st==="selesai";
        var dt=parseTanggalAman(o.dibuat_pada||o.tanggal_ambil,sekarang);

        var nilTotal=isBatal?0:nominalPesanan(o,hargaProdukMap);
        var nilMasuk=isTerkonfirmasi?(sbStatus==="dp"?(Number(o.bayar_sekarang)||Math.ceil(nilTotal/2)):nilTotal):0;
        var inIni=dt>=awalIni&&dt<akhirIni;
        var inLalu=dt>=awalLalu&&dt<awalIni;

        if(inIni&&!isBatal){
          totalPesanan+=1;
          if(isTerkonfirmasi){
            omzetIni+=nilMasuk;
            var idxHari=dt.getDay()===0?6:dt.getDay()-1;
            harianMap[idxHari]+=nilMasuk;
          }

          var selisihJam=(sekarang.getTime()-dt.getTime())/3600000;
          if(selisihJam<=24)pesananBaru+=1;

          var meta=ekstrakMetaCatatan(o.catatan);
          if(meta.rincian.length){
            meta.rincian.forEach(function(nmR){
              produkMap[nmR]=(produkMap[nmR]||0)+1;
            });
          }else{
            var it=o.pesanan_item||[];
            it.forEach(function(i){
              var key=(i.nama&&i.nama!=="Item Pesanan")?i.nama:(NAMA_PRODUK[i.produk_id]||i.nama||"Item Pesanan");
              produkMap[key]=(produkMap[key]||0)+(Number(i.jumlah)||1);
            });
          }
        }else if(inLalu&&!isBatal&&isTerkonfirmasi){
          omzetLalu+=nilMasuk;
        }

        if(st==="menunggu"||sbStatus==="verifikasi")pending+=1;
      });

      var terlaris=null;
      Object.keys(produkMap).forEach(function(nama){
        var jml=produkMap[nama];
        if(!terlaris||jml>terlaris.box)terlaris={name:nama,box:jml};
      });

      var harian=labelHari.map(function(lbl,i){return [lbl,harianMap[i]]});
      var omzetNaik=omzetLalu>0?Math.round(((omzetIni-omzetLalu)/omzetLalu)*100):null;

      return {
        omzet:omzetIni,
        omzetNaik:omzetNaik,
        totalPesanan:totalPesanan,
        pesananBaru:pesananBaru,
        terlaris:terlaris,
        harian:harian,
        growth:omzetNaik,
        pending:pending
      };
    });
  }

  window.Api=Object.assign({},dasar,{
    DEMO:false,demoLogin:"",
    sudahLogin:function(){return !!sesi&&admin},
    masuk:function(email,pw,ingat){
      return sb.auth.signInWithPassword({email:email,password:pw}).then(function(r){
        if(r.error)throw new Error("salah");
        sesi=r.data.session;
        return cekAdmin().then(function(ok){
          if(!ok){return sb.auth.signOut().then(function(){sesi=null;throw new Error("bukan admin")})}
          try{localStorage.setItem("kw_ingat",ingat?"1":"0");if(!ingat)sessionStorage.setItem("kw_temp","1")}catch(e){}
          return true;
        });
      });
    },
    keluar:function(){admin=false;sesi=null;return sb.auth.signOut().then(function(){return true})},
    admin:function(){var u=sesi&&sesi.user,m=(u&&u.user_metadata)||{};return Promise.resolve({name:m.full_name||m.name||(u&&u.email?u.email.split("@")[0]:"Admin")})},
    ringkasan:function(){
      return hitungRingkasanLokal().catch(function(){
        return sb.rpc("admin_ringkasan").then(cek);
      });
    },
    pesanan:function(filter){
      var q=sb.from("pesanan").select("*, pesanan_item(*)").order("dibuat_pada",{ascending:false}).limit(100);
      if(filter==="hari")q=q.eq("tanggal_ambil",ymd(0));else if(filter==="besok")q=q.eq("tanggal_ambil",ymd(1));
      return Promise.all([q.then(cek),ambilHargaProduk()]).then(function(res){
        var L=res[0]||[],hargaMap=res[1]||{};
        return L.map(function(o){return peta(o,hargaMap)});
      });
    },
    ubahStatus:function(id,s){return sb.from("pesanan").update({status:s}).eq("id",id).then(cek).then(function(){return true})},
    konfirmasiBayar:function(id,nominalManual){
      return Promise.all([
        sb.from("pesanan").select("*, pesanan_item(*)").eq("id",id).single().then(cek),
        ambilHargaProduk()
      ]).then(function(res){
        var o=res[0],hargaMap=res[1]||{};
        var tot=Number(nominalManual)>0?Number(nominalManual):nominalPesanan(o,hargaMap);
        var stBaru=o.dp_wajib?"dp":"terbayar";
        var bayarBaru=o.dp_wajib?Math.ceil(tot/2):tot;
        var upd={status_bayar:stBaru};
        if(tot>0){upd.total=tot;upd.bayar_sekarang=bayarBaru;}
        return sb.from("pesanan").update(upd).eq("id",id).then(cek);
      }).then(function(){return true});
    },
    tolakBukti:function(id,aksi,alasan){
      var u={status_bayar:"ditolak"};
      if(aksi==="batal"){u.status="batal";u.alasan="Bukti pembayaran ditolak"+(alasan?" ("+alasan+")":"")}else if(alasan){u.alasan=alasan}
      return sb.from("pesanan").update(u).eq("id",id).then(cek).then(function(){return true});
    },
    lunasi:function(id){return sb.from("pesanan").update({status_bayar:"terbayar"}).eq("id",id).then(cek).then(function(){return true})},
    buktiUrl:function(path){
      if(!path)return Promise.resolve(null);
      return sb.storage.from("bukti").createSignedUrl(path,300).then(function(r){return r.error?null:r.data.signedUrl});
    },
    produk:function(tipe){
      var q=sb.from("produk").select("*").order("urutan");
      if(tipe&&tipe!=="semua")q=q.eq("tipe",tipe);
      return q.then(cek).then(function(L){return L.map(function(p){return{id:p.id,name:p.nama,type:p.tipe,emoji:EMOJI[p.id]||"🍡",stock:p.stok,avail:p.tersedia,friday:p.khusus_jumat}})});
    },
    ubahTersedia:function(id,v){return sb.from("produk").update({tersedia:v}).eq("id",id).then(cek).then(function(){return true})},
    ubahStok:function(id,n){return sb.from("produk").update({stok:n,tersedia:n>0}).eq("id",id).then(cek).then(function(){return true})}
  });
})();