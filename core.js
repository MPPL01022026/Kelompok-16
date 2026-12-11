window.Pages={};
// data toko yang dipakai banyak halaman (ubah di sini saja)
window.SHOP={name:"Kedai Wulan",brand:"LUKCHUP & MOCHI",
  hargaCustom:7000, // harga satu Mochi custom (belum ada di desain, ubah di sini)maps:"https://maps.app.goo.gl/egcATUEGhPN78sGG6",wa:"6281240716723",phone:"+62 812 4071 6723",
  // ISI DI SINI. Kalau kosong, pelanggan diberi tahu nomor rekening dikirim admin lewat WhatsApp.
  rek:{bank:"",no:"123456321",an:"Kak Wulan"},
  // Gambar QRIS: images/qris.jpg. Kalau file tidak ada, tampil kotak placeholder.
  qris:"images/qris.jpg"};
window.toast=function(m){var t=document.getElementById("toast");t.textContent=m;t.classList.add("show");clearTimeout(window.toast.h);window.toast.h=setTimeout(function(){t.classList.remove("show")},1600)};
// Menu bawah dan halaman awal diisi oleh index.html masing-masing aplikasi:
//   window.NAV = [["alamat","Teks","ikon(opsional)"], ...];  window.HOME = "alamat";  window.NAVCLASS = "admin";
function buildNav(){
  var nv=document.getElementById("nav");
  nv.parentNode.className="nav "+(window.NAVCLASS||"");
  (window.NAV||[]).forEach(function(o){var a=document.createElement("a");a.href="#/"+o[0];a.setAttribute("data-k",o[0]);
    a.innerHTML=(o[2]?'<span class="ic">'+o[2]+'</span>':'')+o[1];nv.appendChild(a)});
}
function go(){
  var home=window.HOME||"beranda",k=(location.hash||"#/"+home).replace("#/","");
  if(!Pages[k])k=home;
  // Penjaga login (hanya aplikasi yang mengisi window.AUTH, yaitu admin). Ini hanya untuk alur tampilan, bukan keamanan.
  var A=window.AUTH;
  if(A){var ok=A.check();if(!ok&&k!==A.page){location.hash="#/"+A.page;return}if(ok&&k===A.page){location.hash="#/"+home;return}}
  document.querySelector(".nav").style.display=Pages[k].bare?"none":"";
  document.getElementById("view").innerHTML=Pages[k].html;
  if(Pages[k].init)Pages[k].init();
  document.querySelectorAll("#nav a").forEach(function(a){a.classList.toggle("on",a.getAttribute("data-k")===k)});
  document.querySelector(".scroll").scrollTop=0;
}
function boot(){
  buildNav();
  // Tunggu pemeriksaan sesi login (Supabase) sebelum menampilkan halaman, supaya tidak sempat terlempar ke halaman login.
  function mulai(){window.addEventListener("hashchange",go);go()}
  (window.SIAP||Promise.resolve()).then(mulai,mulai);
}
