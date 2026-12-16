Pages.tentang={
html:`<div class="app">
  <div class="eyebrow">Handmade dessert · Kedai Wulan</div>
  <h1 class="bh1">Kecil, manis,<br><i>bikin bahagia.</i></h1>
  <div class="card brate">
    <div class="rrow"><b>4.9 ★</b><span>500+ pesanan manis</span></div>
    <div class="hero"><div class="heroimg" id="tgHero">🍪</div><div class="fresh">sejak<br>2021</div></div>
    <div class="chip2">Lembut di luar<br>Surprise di dalam</div>
  </div>

  <h2 class="tg-h">1. Cerita Awal Kami & Rahasia Kelembutannya</h2>
  <div class="tg-two"><div class="tg-ph" id="tgMochiImg" style="overflow:hidden;padding:0">🍡🍡</div><p class="tg-cap">Dibikin fresh tiap pagi dengan adonan kulit tipis yang super lentur.</p></div>
  <p class="tg-p">Semua berawal dari rasa penasaran kami yang hobi banget jajan <i>dessert</i>. Sering kali kami nemu mochi yang kulitnya terlalu tebal, keras pas masuk kulkas, atau isiannya kemanisan sampai bikin enek. Akhirnya, kami nekat eksperimen sendiri di dapur buat nemuin resep mochi yang bener-bener pas di lidah: kulitnya tipis, super kenyal, dan lembut banget.</p>
  <p class="tg-p">Setelah puluhan kali gagal dan nyobain berbagai takaran, kami bangunlah <b>KEDAI WULAN</b>! Buat kami, bikin mochi itu soal rasa dan ketulusan. Makanya, semua mochi di sini selalu dibuat <i>fresh</i> setiap hari pakai bahan-bahan pilihan mulai dari tepung ketan pilihan, susu segar, sampai buah-buahan asli nan segar, tanpa tambahan pengawet sama sekali.</p>

  <hr class="tg-hr">
  <h2 class="tg-h">2. Kenapa Sih Harus Cobain Mochi di Sini?</h2>
  <div class="tg-why">
    <div><b>Anti Keras-Keras Club</b><span>Kulit mochi kami tetap lembut dan lentur meskipun baru keluar dari kulkas.</span></div>
    <div><b>Isiannya Gak Pelit</b><span>Mau varian cokelat lumer, <i>matcha</i> yang <i>earthy</i>, atau stroberi utuh yang <i>juicy</i>, semuanya diisi sampai penuh di tiap gigitan.</span></div>
    <div><b>Manisnya Pas</b><span>Cocok banget buat nemenin kamu nugas, kerja, atau sekadar santai sore tanpa rasa bersalah.</span></div>
    <div><b>100% Halal & Higienis</b><span>Dibuat dengan standar kebersihan ekstra, jadi aman dan tenang dinikmati bareng keluarga.</span></div>
  </div>

  <div class="tg-racik"><h3>Bisa Diracik loh</h3><p>Nah, ini nih bagian paling serunya! Kamu bisa ngeracik sendiri tampilan dan rasa mochi impianmu. Mulai dari warna, isian rasa, sampai kemasannya bisa disesuaikan dengan keinginanmu, lho. Yuk, cobain fiturnya sekarang dan bikin mochi versimu!</p><a class="btnlink" href="#/racik">Racik sekarang ➜</a></div>

  <hr class="tg-hr">
  <h2 class="tg-h">3. Yuk, Pilih Favoritmu!</h2>
  <a class="bbtn main" href="#/pesan">Pesan <span>➜</span></a>

  <hr class="tg-hr">
  <div class="card tg-guide">
    <small>Panduan pemesanan</small>
    <h3>Supaya manisnya tiba tepat waktu.</h3>
    <ol>
      <li><b>Ready stock</b><span>Pesan sebelum pukul 14.00 untuk pengambilan di hari yang sama.</span></li>
      <li><b>Pre-order (Racik)</b><span>Pesanan custom dari Racik minimal H-2 dan wajib DP 50%. Pesanan acara juga wajib DP 50% dan disarankan H-7.</span></li>
      <li><b>Konfirmasi</b><span>Memesan lewat akun Google. Bukti sah jika transfer maksimal 30 menit sebelum pesanan dikirim, dan admin memverifikasi dalam 15 menit. Sisa DP dibayar saat pickup.</span></li>
    </ol>
  </div>

  <div class="card tg-contact">
    <div class="tg-row"><span class="tg-ic">📍</span><div><b>Self Pick up Only</b><span>Tidak tersedia layanan delivery</span></div></div>
    <a class="tg-map" id="tgMap" href="https://maps.app.goo.gl/kzM7FFPwKKhsdMau8" target="_blank" rel="noopener noreferrer"><div class="mapbg"></div><div class="mpin">📍</div><div class="mcap"><b>Titik pickup Kedai Wulan</b><span>Buka Maps ↗</span></div></a>
    <div class="tg-row"><span class="tg-ic">💬</span><div><b id="tgPhone"></b><span>Jika ada pertanyaan. Balasan tercepat di jam operasional</span></div></div>
    <a class="btnlink" id="tgWa" target="_blank" rel="noopener noreferrer">Chat WhatsApp ➜</a>
  </div>

  <footer class="tg-foot">
    <div class="tg-brand"><span class="tg-lw">LW</span><div><b id="tgBrand"></b><span>Kedai Wulan</span></div></div>
    <p>Mochi lembut & lukchup penuh warna,<br>dibuat dengan hati di Kedai Wulan.</p>
    <div class="tg-links"><a href="#/beranda">Beranda</a><a href="#/pesan">Pesan</a><a href="#/racik">Racik</a><a href="#/tentang">Tentang</a></div>
  </footer>
</div>`,
init:function(){
  document.getElementById("tgBrand").textContent=SHOP.brand;
  document.getElementById("tgHero").innerHTML='<img class="pic" alt="Dubai Chewy Cookie" src="ICON MOCHI N LUCKCHUP/ICON MOCHI/mochidubai.png" onerror="if(!this.dataset.t){this.dataset.t=1;this.src=\'ICON MOCHI N LUCKCHUP/ICON MOCHI/dubaichewy.png\'}else{this.outerHTML=\'🍪\'}">';
  document.getElementById("tgMochiImg").innerHTML='<img class="pic" alt="Mochi Kedai Wulan" src="ICON MOCHI N LUCKCHUP/ICON MOCHI/mochi.jpg" style="width:100%;height:100%;object-fit:cover;object-position:center 75%;display:block" onerror="this.outerHTML=\'🍡🍡\'">';
  var tgMap=document.getElementById("tgMap");
  if(tgMap)tgMap.href=(window.SHOP&&SHOP.maps)||"https://maps.app.goo.gl/kzM7FFPwKKhsdMau8";
  document.getElementById("tgPhone").textContent=SHOP.phone;
  document.getElementById("tgWa").href="https://wa.me/"+SHOP.wa+"?text="+encodeURIComponent("Halo Kedai Wulan, saya mau tanya...");
}};