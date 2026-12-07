// VERSI PURA-PURA. Nanti isi fungsi-fungsi ini diganti pemanggilan Supabase.
// Halaman tidak perlu berubah, karena semua memanggil Api.nama() yang mengembalikan Promise.
//
// Status pembayaran (payStatus):
//   tunai       = Cash, dibayar saat pickup
//   verifikasi  = bukti sudah diunggah, menunggu admin
//   ditolak     = admin menolak bukti, pelanggan diminta upload ulang
//   dp          = DP 50% terkonfirmasi, sisa dibayar saat pickup
//   terbayar    = lunas
//   kedaluwarsa = bukti kedaluwarsa (pesanan otomatis batal)
window.Api=(function(){
  // true  = tampilkan DATA CONTOH (untuk gambaran / presentasi)
  // false = tampilkan KEADAAN KOSONG seperti aplikasi baru yang belum punya pesanan
  var DEMO=true;
  function ymd(n){var x=new Date();x.setDate(x.getDate()+n);return x.getFullYear()+"-"+("0"+(x.getMonth()+1)).slice(-2)+"-"+("0"+x.getDate()).slice(-2)}
  function ts(n,h,m){var x=new Date();x.setDate(x.getDate()+n);x.setHours(h,m,0,0);return x.toISOString()}
  // LOGIN CONTOH (belum aman). Nanti diganti Supabase Auth.
  var DEMO_EMAIL="admin@kedaiwulan.com",DEMO_PW="wulan123",KEY="kw_admin";
  function simpan(v,ingat){try{sessionStorage.removeItem(KEY);localStorage.removeItem(KEY);if(v)(ingat?localStorage:sessionStorage).setItem(KEY,"1")}catch(e){}}
  function ada(){try{return !!(sessionStorage.getItem(KEY)||localStorage.getItem(KEY))}catch(e){return false}}
  var orders=DEMO?[
    {id:"o1",no:"KW-012",name:"Kirana T.",wa:"6281200000001",box:3,flavors:["Strawberry","Matcha","Choco"],date:ymd(0),time:"10:00",pay:"QRIS",payStatus:"verifikasi",status:"menunggu",total:285000,dpRequired:true,tx:"QR2605KW012",paidAt:ts(0,10,42)},
    {id:"o2",no:"KW-012",name:"Lia B.",wa:"6281200000002",box:3,flavors:["Strawberry","Matcha","Choco"],date:ymd(0),time:"13:00",pay:"QRIS",payStatus:"terbayar",status:"diproses",total:285000,dpRequired:false,tx:"QR2605KW013",paidAt:ts(0,10,42)},
    {id:"o3",no:"KW-012",name:"Salsa U.",wa:"6281200000003",box:3,flavors:["Strawberry","Matcha","Choco"],date:ymd(1),time:"09:00",pay:"QRIS",payStatus:"kedaluwarsa",status:"batal",total:142000,dpRequired:false,tx:"QR2605KW014",paidAt:ts(-1,9,5)},
    {id:"o5",no:"KW-016",name:"Dewi A.",wa:"6281200000005",box:3,flavors:["Strawberry","Matcha","Choco"],date:ymd(0),time:"15:00",pay:"QRIS",payStatus:"ditolak",status:"batal",alasan:"Bukti pembayaran ditolak",total:285000,dpRequired:false,tx:"QR2605KW016",paidAt:ts(0,8,15)},
    {id:"o4",no:"KW-015",name:"Rani P.",wa:"6281200000004",box:2,flavors:["Mangga","Oreo"],date:ymd(1),time:"11:00",pay:"Cash",payStatus:"tunai",status:"menunggu",total:98000,dpRequired:false}
  ]:[];
  // Aturan: pembayaran kedaluwarsa = pesanan otomatis dibatalkan
  function rapikan(){orders.forEach(function(o){if(o.payStatus==="kedaluwarsa"&&(o.status==="menunggu"||o.status==="diproses")){o.status="batal";o.alasan="Pembayaran kedaluwarsa"}})}
  function bayarSekarang(o){return o.pay==="Cash"?0:(o.dpRequired?Math.ceil(o.total/2):o.total)}
  var produk=[
    ["m1","Mochi Dubai","mochi","🍪",20,true,true],["m2","Mochi Marshmallow","mochi","🍡",40,true,false],["m3","Mochi Strawberry","mochi","🍓",30,true,false],
    ["m4","Mochi Mango","mochi","🥭",15,true,false],["m5","Mochi Red Velvet","mochi","🍰",12,true,false],["m6","Mochi Strawberry Jam","mochi","🍫",10,false,false],
    ["m7","Mochi Oreo","mochi","🍪",0,false,false],
    ["l1","Lukchup Jagung","lukchup","🌽",25,true,false],["l2","Lukchup Pisang","lukchup","🍌",40,true,false],["l3","Lukchup Alpukat","lukchup","🥑",22,true,false],
    ["l4","Lukchup Strawberry","lukchup","🍓",35,true,false],["l5","Lukchup Peach","lukchup","🍑",0,false,false],["l6","Lukchup Leci","lukchup","🍒",50,true,false],["l7","Lukchup Cabai","lukchup","🌶️",14,true,false]
  ].map(function(r){return{id:r[0],name:r[1],type:r[2],emoji:r[3],stock:r[4],avail:r[5],friday:r[6]}});
  function findP(id){return produk.filter(function(p){return p.id===id})[0]}
  function find(id){return orders.filter(function(o){return o.id===id})[0]}
  return{
    DEMO:DEMO,
    demoLogin:DEMO_EMAIL+" / "+DEMO_PW,
    sudahLogin:function(){return ada()},
    masuk:function(email,pw,ingat){
      return new Promise(function(ok,gagal){setTimeout(function(){
        if(String(email).trim().toLowerCase()===DEMO_EMAIL&&pw===DEMO_PW){simpan(true,ingat);ok(true)}else gagal(new Error("salah"))},450)});
    },
    keluar:function(){simpan(false);return Promise.resolve(true)},
    admin:function(){return Promise.resolve({name:"Admin Wulan"})},
    ringkasan:function(){
      rapikan();
      var pending=orders.filter(function(o){return o.status==="menunggu"}).length;
      if(!DEMO)return Promise.resolve({omzet:0,omzetNaik:null,totalPesanan:0,pesananBaru:0,pending:pending,growth:null,terlaris:null,
        harian:["Sen","Sel","Rab","Kam","Jum","Sab","Min"].map(function(d){return[d,0]})});
      return Promise.resolve({omzet:4820000,omzetNaik:12,totalPesanan:128,pesananBaru:8,pending:pending,growth:12.4,
        terlaris:{name:"Mochi Strawberry",box:42},
        harian:[["Sen",532000],["Sel",737000],["Rab",593000],["Kam",686000],["Jum",686000],["Sab",900000],["Min",686000]]});
    },
    pesanan:function(filter){
      rapikan();var t=ymd(0),b=ymd(1);
      return Promise.resolve(orders.filter(function(o){return filter==="hari"?o.date===t:filter==="besok"?o.date===b:true}).map(function(o){var c=Object.assign({},o);c.bayar=bayarSekarang(o);c.sisa=o.total-(o.pay==="Cash"?0:bayarSekarang(o));if(o.pay==="Cash")c.sisa=o.total;return c}));
    },
    ubahStatus:function(id,s){var o=find(id);if(o)o.status=s;return Promise.resolve(true)},
    // admin: konfirmasi bukti. DP -> "dp", bayar penuh -> "terbayar"
    konfirmasiBayar:function(id){var o=find(id);if(o)o.payStatus=o.dpRequired?"dp":"terbayar";return Promise.resolve(true)},
    // admin: tolak bukti. aksi "ulang" = pelanggan upload ulang (pesanan tetap menunggu), "batal" = pesanan dibatalkan
    tolakBukti:function(id,aksi,alasan){var o=find(id);if(o){o.payStatus="ditolak";if(aksi==="batal"){o.status="batal";o.alasan="Bukti pembayaran ditolak"+(alasan?" ("+alasan+")":"")}}return Promise.resolve(true)},
    // admin: sisa pembayaran diterima saat pickup
    lunasi:function(id){var o=find(id);if(o)o.payStatus="terbayar";return Promise.resolve(true)},
    produk:function(tipe){return Promise.resolve(produk.filter(function(p){return !tipe||tipe==="semua"||p.type===tipe}).map(function(p){return Object.assign({},p)}))},
    ubahTersedia:function(id,v){var p=findP(id);if(p)p.avail=v;return Promise.resolve(true)},
    ubahStok:function(id,n){var p=findP(id);if(p){p.stock=n;p.avail=n>0}return Promise.resolve(true)}
  };
})();
