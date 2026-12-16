function sinkronSupabase(beriToast){
    var lokal=bacaPesananLokal();
    gambarBubble(lokal);

    function info(msg){
      if(typeof toast==="function")toast(msg);
      else alert(msg);
    }

    if(!window.sb||!window.sb.from){
      if(beriToast)info("Koneksi Supabase (window.sb) tidak aktif");
      return;
    }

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
      if(!queries.length){
        if(beriToast)info("Tidak ada nomor pesanan lokal & user_id kosong");
        return;
      }

      Promise.all(queries).then(function(results){
        var mapRow={};
        var errMsg="";
        results.forEach(function(res){
          if(res&&!res.error&&Array.isArray(res.data)){
            res.data.forEach(function(r){if(r.nomor)mapRow[String(r.nomor)]=r});
          }else if(res&&res.error){
            errMsg=res.error.message;
          }
        });

        var keys=Object.keys(mapRow);
        if(!keys.length){
          if(beriToast)info(errMsg?("Error DB: "+errMsg):"Data kosong dari DB (cek RLS policy SELECT pesanan)");
          return;
        }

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
        if(beriToast){
          if(ringkasPerubahan.length){
            info("Berhasil update: "+ringkasPerubahan.join(", "));
          }else{
            info("DB terbaca ("+keys.map(function(k){return k+"="+mapRow[k].status}).join(", ")+")");
          }
        }
      }).catch(function(err){
        if(beriToast)info("Gagal koneksi: "+(err&&err.message?err.message:err));
      });
    });
  }