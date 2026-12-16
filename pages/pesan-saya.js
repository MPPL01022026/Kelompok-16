function petaRowSupabase(r){
    var items=Array.isArray(r.pesanan_item)?r.pesanan_item:[];
    var ringkas=items.map(function(i){return (i.nama||"Item")+(Number(i.jumlah)>1?" ×"+i.jumlah:"")}).join(", ");
    return {
      nomor:r.nomor,
      status:r.status||"menunggu",
      tanggal:r.tanggal_ambil||"-",
      jam:r.jam_ambil||"",
      metode:r.metode_bayar==="Qris"?"QRIS":(r.metode_bayar||"-"),
      total:formatRupiah(r.total),
      ringkas:ringkas,
      catatan:r.catatan||""
    };
  }
  function sinkronSupabase(beriToast){
    var lokal=bacaPesananLokal();
    gambarBubble(lokal);
    if(!window.sb||!window.sb.from)return;

    var nomorList=lokal.map(function(x){return x.nomor}).filter(Boolean);
    var queries=[];
    if(nomorList.length){
      queries.push(
        window.sb.from("pesanan")
          .select("nomor,status,catatan,total,tanggal_ambil,jam_ambil,metode_bayar,user_id")
          .in("nomor",nomorList)
      );
    }

    var ambilUid=Promise.resolve(null);
    if(window.sb.auth&&typeof window.sb.auth.getUser==="function"){
      ambilUid=window.sb.auth.getUser()
        .then(function(u){return u&&u.data&&u.data.user?u.data.user.id:null})
        .catch(function(){return null});
    }

    ambilUid.then(function(uid){
      if(uid){
        queries.push(
          window.sb.from("pesanan")
            .select("nomor,status,catatan,total,tanggal_ambil,jam_ambil,metode_bayar,user_id")
            .eq("user_id",uid)
            .order("dibuat_pada",{ascending:false})
            .limit(25)
        );
      }
      if(!queries.length)return;

      Promise.all(queries).then(function(results){
        var mapRow={};
        results.forEach(function(res){
          if(res&&!res.error&&Array.isArray(res.data)){
            res.data.forEach(function(r){if(r.nomor)mapRow[String(r.nomor)]=r});
          }else if(res&&res.error&&beriToast&&typeof toast==="function"){
            toast("Gagal sinkron: "+res.error.message);
          }
        });
        var keys=Object.keys(mapRow);
        if(!keys.length)return;

        var adaPerubahan=false;
        var ringkasPerubahan=[];
        var lokalByNomor={};
        lokal.forEach(function(x){if(x.nomor)lokalByNomor[String(x.nomor)]=x});

        var merged=lokal.map(function(item){
          var match=mapRow[String(item.nomor)];
          if(!match)return item;
          var mapped=petaRowSupabase(match);
          if(match.status&&String(match.status).toLowerCase()!==String(item.status||"").toLowerCase()){
            var infoLama=formatStatusPelanggan(item.status);
            var infoBaru=formatStatusPelanggan(match.status);
            adaPerubahan=true;
            if(infoLama.label!==infoBaru.label){
              tambahNotif(item.nomor,infoBaru.label,infoBaru.letak);
              ringkasPerubahan.push("#"+item.nomor+" → "+infoBaru.label);
            }
          }
          return Object.assign({},item,{
            status:match.status||item.status,
            catatan:match.catatan||item.catatan,
            total:Number(match.total)>0?formatRupiah(match.total):item.total,
            tanggal:mapped.tanggal!="-"?mapped.tanggal:item.tanggal,
            jam:mapped.jam||item.jam,
            metode:mapped.metode!="-"?mapped.metode:item.metode
          });
        });

        keys.forEach(function(no){
          if(!lokalByNomor[no]){
            merged.unshift(petaRowSupabase(mapRow[no]));
            adaPerubahan=true;
          }
        });

        simpanPesananLokal(merged);
        gambarBubble(merged);
        if(adaPerubahan&&beriToast&&ringkasPerubahan.length&&typeof toast==="function"){
          toast("Status diperbarui: "+ringkasPerubahan.join(", "));
        }
      }).catch(function(){});
    });
  }