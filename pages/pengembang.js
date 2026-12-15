Pages.pengembang={
html:`<div class="app pg-wrap" id="pgRoot">
<style>
  .pg-wrap{text-align:center;padding-bottom:36px}
  .pg-back{display:inline-flex;align-items:center;gap:6px;font-size:13px;font-weight:700;color:#9d4d63;text-decoration:none;background:#fff;padding:7px 14px;border-radius:999px;border:1px solid #f7c6d4;margin-bottom:14px}
  .pg-title{font-family:'DM Serif Display',serif;font-size:30px;line-height:1.15;color:#4a2530;margin:4px 0 6px}
  .pg-sub{font-size:12.5px;font-weight:700;color:#b86b7f;letter-spacing:.3px;margin-bottom:18px}

  /* Pemutar Musik Mini */
  .pg-player{display:flex;align-items:center;justify-content:space-between;gap:8px;background:#fff;border:1.5px solid #f7c6d4;border-radius:999px;padding:6px 10px 6px 14px;margin:0 auto 20px;max-width:340px;box-shadow:0 6px 18px rgba(230,81,117,.1)}
  .pg-song{display:flex;align-items:center;gap:8px;text-align:left;overflow:hidden}
  .pg-disc{width:28px;height:28px;border-radius:50%;background:linear-gradient(135deg,#ff5e7e,#ff9a44);color:#fff;display:grid;place-items:center;font-size:13px;flex-shrink:0}
  .pg-disc.spin{animation:pgSpin 4s linear infinite}
  .pg-stitle{font-size:11.5px;font-weight:800;color:#4a2530;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .pg-sstat{font-size:10px;color:#a86477;display:block}
  .pg-pbtns{display:flex;gap:5px;flex-shrink:0}
  .pg-pbtn{border:0;border-radius:999px;padding:6px 11px;font-size:11px;font-weight:800;cursor:pointer;background:#e65175;color:#fff}
  .pg-pbtn.fire-test{background:#fff0e6;color:#d9480f;border:1px solid #ffc09f}
  .pg-pbtn.fire-test.active{background:linear-gradient(135deg,#ff4500,#ff9900);color:#fff;border-color:transparent}

  /* Konten Sesuai Desain Figma */
  .pg-sec{margin:18px 0}
  .pg-h{font-size:13px;font-weight:800;color:#9d4d63;margin:0 0 12px;text-align:left;padding-left:6px}
  .pg-p{font-size:12.5px;line-height:1.65;color:#7a4453;font-style:italic;margin:12px 6px 0;text-align:center}
  .pg-hr{border:0;height:1px;background:rgba(184,107,127,.22);margin:22px 10px}

  /* Bingkai Foto Pengembang + Efek Border Api Saat Reff */
  .pg-frame{position:relative;width:100%;max-width:310px;height:195px;margin:0 auto;border-radius:20px;padding:4px;background:#f7c6d4;transition:transform .35s ease,box-shadow .35s ease;overflow:visible}
  .pg-frame-in{position:relative;width:100%;height:100%;border-radius:16px;overflow:hidden;background:#fde8ee;z-index:2}
  .pg-frame-in img{width:100%;height:100%;object-fit:cover;display:block;transition:transform .4s ease}

  /* Lapisan Api Menyala (Aktif saat .on-fire) */
  .pg-frame.on-fire{
    transform:scale(1.03);
    background:linear-gradient(45deg,#ff1e00,#ff7b00,#ffd000,#ff2a00,#ff8800);
    background-size:300% 300%;
    animation:pgFlameGrad 1.1s ease infinite, pgFlamePulse .55s ease-in-out infinite alternate;
  }
  .pg-frame.on-fire .pg-frame-in img{transform:scale(1.04)}
  .pg-fire-ring{
    position:absolute;inset:-8px;border-radius:26px;pointer-events:none;opacity:0;z-index:1;
    background:radial-gradient(circle at 50% 100%,rgba(255,215,0,.85),rgba(255,94,0,.7) 45%,rgba(255,0,0,0) 72%);
    filter:blur(7px);transition:opacity .3s ease;
  }
  .pg-frame.on-fire .pg-fire-ring{opacity:1;animation:pgFlicker .35s infinite alternate}

  .pg-flames{position:absolute;inset:-14px -8px -6px -8px;pointer-events:none;z-index:3;opacity:0;transition:opacity .3s ease;overflow:hidden;border-radius:24px}
  .pg-frame.on-fire .pg-flames{opacity:1}
  .pg-flame-top,.pg-flame-bot{
    position:absolute;left:-10%;width:120%;height:26px;
    background:repeating-radial-gradient(circle at 50% 100%,#ffea00 0,#ff7b00 8px,#ff1e00 15px,transparent 20px);
    background-size:36px 26px;filter:blur(1.5px);
  }
  .pg-flame-top{top:-8px;transform:rotate(180deg);animation:pgWave .7s linear infinite}
  .pg-flame-bot{bottom:-8px;animation:pgWave .6s linear infinite reverse}

  .pg-fire-badge{
    position:absolute;top:10px;right:10px;z-index:4;
    background:linear-gradient(135deg,#ff2a00,#ff8c00);color:#fff;
    font-size:10px;font-weight:800;padding:4px 10px;border-radius:999px;
    box-shadow:0 4px 12px rgba(255,50,0,.5);opacity:0;transform:translateY(-6px);transition:all .3s ease;
  }
  .pg-frame.on-fire .pg-fire-badge{opacity:1;transform:translateY(0)}

  .pg-quote{font-size:14px;font-weight:800;color:#7a384b;line-height:1.45;margin:24px 12px 6px}

  @keyframes pgSpin{to{transform:rotate(360deg)}}
  @keyframes pgFlameGrad{0%{background-position:0% 50%}50%{background-position:100% 50%}100%{background-position:0% 50%}}
  @keyframes pgFlamePulse{
    0%{box-shadow:0 0 16px #ff3c00,0 0 32px #ff7b00,0 -8px 26px rgba(255,180,0,.85)}
    100%{box-shadow:0 0 26px #ff1e00,0 0 50px #ff9500,0 -14px 38px rgba(255,220,0,.95)}
  }
  @keyframes pgFlicker{0%{transform:scale(1) rotate(-.6deg)}100%{transform:scale(1.05) rotate(.6deg)}}
  @keyframes pgWave{0%{background-position-x:0}100%{background-position-x:36px}}
</style>

  <div style="text-align:left"><a class="pg-back" href="#/tentang">‹ Kembali</a></div>
  <h1 class="pg-title">Tim Pengembang</h1>
  <div class="pg-sub">Our Journey – Behind the Sweetness</div>

  <div class="pg-player">
    <div class="pg-song">
      <div class="pg-disc" id="pgDisc">🎵</div>
      <div>
        <div class="pg-stitle">Playing With Fire – BLACKPINK</div>
        <span class="pg-sstat" id="pgStat">Ketuk Play untuk putar lagu</span>
      </div>
    </div>
    <div class="pg-pbtns">
      <button type="button" class="pg-pbtn" id="pgPlayBtn">Play</button>
      <button type="button" class="pg-pbtn fire-test" id="pgFireTest" title="Tes efek api">🔥</button>
    </div>
  </div>
  <audio id="pgAudio" preload="auto" loop></audio>

  <section class="pg-sec">
    <h2 class="pg-h">Meet Our Team</h2>
    <div class="pg-frame" id="pgPhotoWrap">
      <div class="pg-fire-ring"></div>
      <div class="pg-flames"><div class="pg-flame-top"></div><div class="pg-flame-bot"></div></div>
      <span class="pg-fire-badge">🔥 ON FIRE</span>
      <div class="pg-frame-in">
        <img src="ICON MOCHI N LUCKCHUP/ICON MOCHI/blackpink.jpeg" alt="Tim Pengembang" onerror="if(!this.dataset.t){this.dataset.t=1;this.src='ICON MOCHI N LUCKCHUP/ICON MOCHI/blackpink.jpg'}">
      </div>
    </div>
    <p class="pg-p">Kami adalah tim yang berada di balik pembuatan aplikasi ini. Berawal dari ide sederhana, kami bekerja sama untuk menghadirkan pengalaman pemesanan mochi dan luckchup yang lebih mudah, praktis, dan menyenangkan.</p>
  </section>

  <hr class="pg-hr">

  <section class="pg-sec">
    <h2 class="pg-h">Our Journey</h2>
    <p class="pg-p">Dalam proses pembuatan aplikasi ini, kami belajar banyak hal baru. Mulai dari menentukan konsep, membuat desain, sampai mengembangkan fitur-fitur yang dibutuhkan. Tentu ada beberapa kendala yang kami hadapi, tetapi melalui diskusi dan kerja sama, kami berusaha menyelesaikannya bersama.</p>
  </section>

  <hr class="pg-hr">

  <section class="pg-sec">
    <h2 class="pg-h">A Little Behind the Scenes</h2>
    <div class="pg-frame" id="pgPhotoWrap2">
      <div class="pg-fire-ring"></div>
      <div class="pg-flames"><div class="pg-flame-top"></div><div class="pg-flame-bot"></div></div>
      <div class="pg-frame-in">
        <img src="ICON MOCHI N LUCKCHUP/ICON MOCHI/banner.jpeg" alt="Behind the Scenes" onerror="this.src='ICON MOCHI N LUCKCHUP/ICON MOCHI/blackpink.jpeg'">
      </div>
    </div>
    <p class="pg-p">Setiap proses punya cerita, dan setiap tantangan menjadi bagian dari perjalanan kami. Terima kasih sudah menjadi bagian dari perjalanan kecil kami 💗</p>
  </section>

  <div class="pg-quote">Every little challenge became<br>part of our sweetest journey. 💗</div>
</div>`,
init:function(){
  var audio=document.getElementById("pgAudio");
  // Encode otomatis nama file MP3 agar karakter Korea & spasi terbaca sempurna di GitHub Pages
  audio.src=encodeURI("BLACKPINK - 불장난 (PLAYING WITH FIRE) [129 kbps].mp3");

  var playBtn=document.getElementById("pgPlayBtn");
  var fireBtn=document.getElementById("pgFireTest");
  var disc=document.getElementById("pgDisc");
  var stat=document.getElementById("pgStat");
  var frame1=document.getElementById("pgPhotoWrap");
  var frame2=document.getElementById("pgPhotoWrap2");
  var manualFire=false;

  // Detik bagian Reff lagu Playing With Fire: [mulai, selesai]
  var REFF=[[52,83],[125,156],[170,197]];

  function setFire(on){
    frame1.classList.toggle("on-fire",on);
    frame2.classList.toggle("on-fire",on);
    fireBtn.classList.toggle("active",manualFire);
  }

  function cekReff(){
    if(manualFire){setFire(true);return;}
    var t=audio.currentTime||0;
    var sedangReff=!audio.paused && REFF.some(function(r){return t>=r[0]&&t<=r[1]});
    setFire(sedangReff);
    if(!audio.paused){
      stat.textContent=sedangReff?"🔥 Reff! My love is on fire...":"Memutar lagu ("+Math.floor(t)+"d)";
    }
  }

  function updatePlayUI(){
    var jalan=!audio.paused;
    playBtn.textContent=jalan?"Pause":"Play";
    disc.classList.toggle("spin",jalan);
    if(!jalan)stat.textContent="Lagu dijeda";
    cekReff();
  }

  playBtn.onclick=function(){
    if(audio.paused){
      audio.play().then(updatePlayUI).catch(function(){stat.textContent="Gagal memutar audio"});
    }else{
      audio.pause();
      updatePlayUI();
    }
  };

  fireBtn.onclick=function(){
    manualFire=!manualFire;
    cekReff();
  };

  audio.addEventListener("timeupdate",cekReff);
  audio.addEventListener("play",updatePlayUI);
  audio.addEventListener("pause",updatePlayUI);

  // Coba putar otomatis saat halaman dibuka
  audio.play().then(updatePlayUI).catch(function(){
    stat.textContent="Ketuk Play untuk putar lagu";
  });

  // Hentikan lagu saat berpindah halaman
  var timer=setInterval(function(){
    if(!document.getElementById("pgRoot")){
      audio.pause();
      clearInterval(timer);
    }
  },500);
}};