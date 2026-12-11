Pages.racik={
html:`<div class="app rkp">
  <style>
    .rk-box-notice{display:flex;align-items:flex-start;gap:8px;background:#fff5f8;border:1.5px dashed #f472b6;color:#be185d;font-size:12px;line-height:1.45;padding:9px 12px;border-radius:14px;margin:8px 0 12px}
    .rk-box-notice b{color:#9d174d}
    .rk-box-types{display:grid;grid-template-columns:repeat(2,1fr);gap:8px;margin-bottom:12px}
    .rk-btype{background:#fff;border:1.5px solid #fbcfe8;border-radius:14px;padding:9px 10px;text-align:left;cursor:pointer;transition:all .15s ease;display:flex;align-items:center;gap:8px}
    .rk-btype.on{background:#fff0f5;border-color:#ff477e;box-shadow:0 3px 10px rgba(255,71,126,.16)}
    .rk-btype-ic{font-size:20px;line-height:1;flex-shrink:0}
    .rk-btype-info{display:flex;flex-direction:column;gap:1px;min-width:0}
    .rk-btype-nm{font-size:12.5px;font-weight:800;color:#831843}
    .rk-btype-sub{font-size:10.5px;font-weight:600;color:#db2777}

    .rk-prev{position:relative}
    .rk-snd{position:absolute;top:10px;right:10px;width:32px;height:32px;border-radius:999px;border:1.5px solid #f9a8c4;background:#fff;color:#d6336c;font-size:15px;display:flex;align-items:center;justify-content:center;cursor:pointer;box-shadow:0 2px 6px rgba(214,51,108,.12);z-index:2}
    .rk-snd:active{transform:scale(.92)}
    .rk-view-sw{position:absolute;top:10px;left:10px;border-radius:999px;border:1.5px solid #f9a8c4;background:#fff;color:#d6336c;font-size:11px;font-weight:800;padding:5px 10px;cursor:pointer;box-shadow:0 2px 6px rgba(214,51,108,.12);z-index:2}
    .rk-view-sw:active{transform:scale(.94)}
    .rk-stage-badge{display:inline-flex;align-items:center;gap:6px;background:#fff0f5;border:1.5px solid #f9a8c4;color:#d6336c;font-size:11.5px;font-weight:700;padding:4px 12px;border-radius:999px;margin-bottom:4px;margin-top:26px}
    .rk-act-row{display:flex;gap:7px;justify-content:center;flex-wrap:wrap;margin-top:8px}
    .rk-btn-prev{background:linear-gradient(135deg,#ff6b9d,#ff477e);color:#fff;border:none;border-radius:999px;padding:8px 16px;font-size:12.5px;font-weight:700;cursor:pointer;box-shadow:0 4px 12px rgba(255,71,126,.3);transition:transform .15s ease,opacity .2s ease;display:inline-flex;align-items:center;gap:5px}
    .rk-btn-prev:active{transform:scale(.95)}
    .rk-btn-prev.pulse{animation:rkBtnPulse 1.4s infinite}
    .rk-btn-bling{background:linear-gradient(135deg,#fbbf24,#f59e0b);color:#fff;border:none;border-radius:999px;padding:8px 14px;font-size:12.5px;font-weight:700;cursor:pointer;box-shadow:0 4px 12px rgba(245,158,11,.32);display:inline-flex;align-items:center;gap:5px}
    .rk-btn-bling:active{transform:scale(.95)}
    .rk-btn-open{background:#fff;color:#d6336c;border:1.5px solid #f9a8c4;border-radius:999px;padding:7px 13px;font-size:12px;font-weight:700;cursor:pointer}
    .rk-btn-open:active{transform:scale(.95)}

    .rk-var-bar{display:flex;align-items:center;justify-content:space-between;gap:8px;background:#fff0f5;border:1.5px solid #fbcfe8;border-radius:14px;padding:8px 12px;margin-top:10px}
    .rk-var-lbl{font-size:12px;font-weight:700;color:#9d174d;text-align:left}
    .rk-var-lbl small{display:block;font-size:10.5px;font-weight:600;color:#db2777}
    .rk-var-ctrl{display:flex;align-items:center;gap:8px}
    .rk-var-ctrl button{width:28px;height:28px;border-radius:999px;border:1.5px solid #f472b6;background:#fff;color:#d6336c;font-weight:800;font-size:15px;cursor:pointer;display:flex;align-items:center;justify-content:center}
    .rk-var-ctrl b{min-width:18px;text-align:center;font-size:14px;color:#831843}
    .rk-btn-put{width:100%;margin-top:8px;background:linear-gradient(135deg,#ec4899,#db2777);color:#fff;border:none;border-radius:12px;padding:10px 14px;font-size:13px;font-weight:800;cursor:pointer;box-shadow:0 4px 12px rgba(219,39,119,.25);display:flex;align-items:center;justify-content:center;gap:6px}
    .rk-btn-put:active{transform:scale(.98)}
    .rk-btn-put:disabled{opacity:.48;cursor:not-allowed;box-shadow:none}

    .rk-list-box{background:#fff;border:1.5px solid #fbcfe8;border-radius:14px;padding:10px 12px;margin:10px 0 12px}
    .rk-list-hd{display:flex;justify-content:space-between;align-items:center;font-size:12px;font-weight:800;color:#831843;margin-bottom:6px}
    .rk-list-empty{font-size:11.5px;color:#9ca3af;text-align:center;padding:6px 0}
    .rk-item{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:7px 0;border-top:1px dashed #fce7f3;font-size:12px}
    .rk-item:first-of-type{border-top:none}
    .rk-item-dot{width:14px;height:14px;border-radius:999px;flex-shrink:0;border:1.5px solid rgba(0,0,0,.15)}
    .rk-item-txt{flex:1;color:#4b5563;line-height:1.3}
    .rk-item-txt b{color:#831843}
    .rk-item-act{display:flex;align-items:center;gap:4px}
    .rk-item-act button{width:22px;height:22px;border-radius:6px;border:1px solid #f9a8c4;background:#fff5f8;color:#d6336c;font-weight:800;font-size:12px;cursor:pointer;display:flex;align-items:center;justify-content:center}

    .rk-g-row{display:flex;align-items:center;justify-content:space-between}
    .rk-step-pill{font-size:11px;font-weight:700;color:#d6336c;background:#fff0f5;border:1px solid #fbcfe8;padding:2px 9px;border-radius:999px}
    .rk-step-pill.next{background:#ff477e;color:#fff;border-color:#ff477e;animation:rkBtnPulse 1.4s infinite}
    .rk-grid.rk-dim{opacity:.62}

    @keyframes rkBtnPulse{
      0%,100%{transform:scale(1)}
      50%{transform:scale(1.04)}
    }
    @keyframes rkDropSkin{
      0%{opacity:0;transform:translateY(-105px) scale(.82,1.15)}
      58%{opacity:1;transform:translateY(6px) scale(1.07,.9)}
      78%{transform:translateY(-4px) scale(.97,1.03)}
      100%{opacity:1;transform:translateY(0) scale(1,1)}
    }
    @keyframes rkScoopMove{
      0%{opacity:0;transform:translate(115px,-75px) rotate(22deg)}
      35%{opacity:1;transform:translate(16px,-12px) rotate(-14deg)}
      62%{opacity:1;transform:translate(12px,-6px) rotate(-26deg)}
      100%{opacity:0;transform:translate(125px,-85px) rotate(18deg)}
    }
    @keyframes rkCreamPlop{
      0%,25%{opacity:0;transform:translateY(-28px) scale(.55)}
      60%{opacity:1;transform:translateY(5px) scale(1.12,.86)}
      82%{transform:translateY(-3px) scale(.96,1.04)}
      100%{opacity:1;transform:translateY(0) scale(1,1)}
    }
    @keyframes rkDropFruit{
      0%{opacity:0;transform:translateY(-115px) rotate(-22deg) scale(.8)}
      60%{opacity:1;transform:translateY(7px) rotate(6deg) scale(1.08,.9)}
      80%{transform:translateY(-5px) rotate(-3deg) scale(.97,1.03)}
      100%{opacity:1;transform:translateY(0) rotate(0deg) scale(1,1)}
    }
    @keyframes rkWrapLeft{
      0%{transform:translate(0,48px) rotate(-38deg) scale(.85,.55);opacity:.3}
      65%{transform:translate(0,-6px) rotate(4deg) scale(1.03,1.04);opacity:1}
      100%{transform:translate(0,0) rotate(0deg) scale(1,1);opacity:1}
    }
    @keyframes rkWrapRight{
      0%{transform:translate(0,48px) rotate(38deg) scale(.85,.55);opacity:.3}
      65%{transform:translate(0,-6px) rotate(-4deg) scale(1.03,1.04);opacity:1}
      100%{transform:translate(0,0) rotate(0deg) scale(1,1);opacity:1}
    }
    @keyframes rkWrapDome{
      0%{transform:translateY(55px) scale(1.14,.42);opacity:.35}
      62%{transform:translateY(-7px) scale(.95,1.07);opacity:1}
      82%{transform:translateY(3px) scale(1.03,.97)}
      100%{transform:translateY(0) scale(1,1);opacity:1}
    }
    @keyframes rkSparklePop{
      0%{opacity:0;transform:scale(.3)}
      45%{opacity:1;transform:scale(1.15)}
      100%{opacity:0;transform:scale(1.4) translateY(-10px)}
    }
    @keyframes rkDropToping{
      0%{opacity:0;transform:translateY(-95px) rotate(-18deg) scale(.75)}
      56%{opacity:1;transform:translateY(8px) rotate(7deg) scale(1.14,.85)}
      76%{transform:translateY(-6px) rotate(-4deg) scale(.95,1.05)}
      90%{transform:translateY(2px) rotate(2deg) scale(1.02,.98)}
      100%{opacity:1;transform:translateY(0) rotate(0deg) scale(1,1)}
    }
    @keyframes rkMochiSquish{
      0%{transform:scale(1,1)}
      54%{transform:scale(1,1)}
      64%{transform:scale(1.04,.94) translateY(4px)}
      82%{transform:scale(.98,1.02) translateY(-2px)}
      100%{transform:scale(1,1) translateY(0)}
    }
    @keyframes rkBoxPop{
      0%{opacity:0;transform:scale(.35) translateY(12px)}
      65%{opacity:1;transform:scale(1.08) translateY(-3px)}
      100%{opacity:1;transform:scale(1) translateY(0)}
    }
    @keyframes rkShimmerSweep{
      0%{opacity:0;transform:translateX(-140px) skewX(-22deg)}
      20%{opacity:1}
      80%{opacity:1}
      100%{opacity:0;transform:translateX(320px) skewX(-22deg)}
    }
    @keyframes rkAuraBurst{
      0%{opacity:0;transform:scale(.55)}
      35%{opacity:.95;transform:scale(1.08)}
      70%{opacity:.75;transform:scale(1.14)}
      100%{opacity:0;transform:scale(1.22)}
    }
    @keyframes rkBlingStar{
      0%{opacity:0;transform:scale(0) rotate(-35deg)}
      30%{opacity:1;transform:scale(1.35) rotate(12deg)}
      52%{opacity:.55;transform:scale(.65) rotate(-8deg)}
      74%{opacity:1;transform:scale(1.2) rotate(18deg)}
      100%{opacity:0;transform:scale(.2) rotate(40deg) translateY(-8px)}
    }
    @keyframes rkTadaBanner{
      0%{opacity:0;transform:translateY(14px) scale(.65)}
      22%{opacity:1;transform:translateY(-3px) scale(1.06)}
      35%{transform:translateY(0) scale(1)}
      80%{opacity:1;transform:translateY(0) scale(1)}
      100%{opacity:0;transform:translateY(-10px) scale(.92)}
    }

    .anim-skin{transform-origin:200px 205px;animation:rkDropSkin .55s cubic-bezier(.22,1,.36,1) both}
    .anim-scoop{transform-origin:220px 140px;animation:rkScoopMove .85s ease-in-out both;pointer-events:none}
    .anim-cream{transform-origin:200px 190px;animation:rkCreamPlop .65s cubic-bezier(.22,1,.36,1) both}
    .anim-fruit{transform-origin:200px 150px;animation:rkDropFruit .58s cubic-bezier(.22,1,.36,1) both}
    .anim-wrap-dome{transform-origin:200px 215px;animation:rkWrapDome .68s cubic-bezier(.22,1,.36,1) both}
    .anim-wrap-l{transform-origin:125px 215px;animation:rkWrapLeft .62s cubic-bezier(.22,1,.36,1) both}
    .anim-wrap-r{transform-origin:275px 215px;animation:rkWrapRight .62s cubic-bezier(.22,1,.36,1) both}
    .anim-sparkle{transform-origin:200px 120px;animation:rkSparklePop .75s ease-out both;pointer-events:none}
    .anim-toping{transform-origin:200px 66px;animation:rkDropToping .55s cubic-bezier(.22,1,.36,1) both}
    .anim-squish{transform-origin:200px 215px;animation:rkMochiSquish .55s ease-out both}
    .anim-box-item{transform-box:fill-box;transform-origin:center;animation:rkBoxPop .45s cubic-bezier(.22,1,.36,1) both}
    .anim-shimmer{animation:rkShimmerSweep .95s cubic-bezier(.25,.8,.25,1) both;pointer-events:none}
    .anim-aura{transform-origin:200px 155px;animation:rkAuraBurst 1.25s ease-out both;pointer-events:none}
    .anim-bling-star{transform-box:fill-box;transform-origin:center;animation:rkBlingStar 1.15s ease-in-out both;pointer-events:none}
    .anim-tada{transform-box:fill-box;transform-origin:center;animation:rkTadaBanner 1.45s cubic-bezier(.22,1,.36,1) both;pointer-events:none}
  </style>

  <div class="eyebrow">Custom Mochi Builder</div>
  <h1 class="rk-t">Kustomisasi Mochi</h1>
  <div class="po">🕒 Pre-Order (PO) wajib minimal H-2 · DP 50%</div>
  <div class="rk-box-notice">
    <span>📦</span>
    <div><b>Khusus Pemesanan per Box (Minimal Box Isi 6):</b><br>Racik varian mochi pilihanmu satu per satu (bisa beberapa pcs per varian) hingga slot box penuh, lalu lihat susunan mochi di dalam box!</div>
  </div>

  <h2 class="rk-g">Pilih Paket Box</h2>
  <div class="rk-box-types" id="rkBoxTypes"></div>

  <div class="rk-stick"><div class="rk-prev">
    <button type="button" class="rk-view-sw" id="rkViewSw">📦 Lihat Isi Box</button>
    <button type="button" class="rk-snd" id="rkSnd" aria-label="Suara efek">🔊</button>
    <div style="text-align:center"><span class="rk-stage-badge" id="rkStage">1. Pilih Kulit Mochi</span></div>
    <svg id="rkSvg" viewBox="40 16 320 284" role="img" aria-label="Pratinjau mochi custom"></svg>
    <div class="rk-cap" id="rkCap"></div>
    <div class="rk-act-row" id="rkAct"></div>
    <div class="rk-sl" id="rkSlBox" style="display:none"><span>Tutup</span><input type="range" id="rkS" min="0" max="100" value="0" aria-label="Tutup sampai belah"><span>Belah</span></div>

    <div id="rkAddVariantBox">
      <div class="rk-var-bar">
        <div class="rk-var-lbl">
          Jumlah mochi varian ini
          <small id="rkVarHint">Maksimal sesuai sisa slot box</small>
        </div>
        <div class="rk-var-ctrl">
          <button type="button" id="rkVMin" aria-label="Kurangi varian">-</button>
          <b id="rkVQ">1</b>
          <button type="button" id="rkVPl" aria-label="Tambah varian">+</button>
        </div>
      </div>
      <button type="button" class="rk-btn-put" id="rkPutBox">➕ Masukkan ke Box (1 pcs)</button>
    </div>
  </div></div>

  <div class="rk-list-box">
    <div class="rk-list-hd">
      <span id="rkListTitle">Isi Box Sementara (0/6)</span>
      <button type="button" class="rk-btn-open" id="rkClearBox" style="padding:3px 9px;font-size:11px;display:none">Kosongkan</button>
    </div>
    <div id="rkListBody"></div>
  </div>

  <div id="rkBuilderControls">
    <div class="rk-g-row"><h2 class="rk-g">1. Kulit</h2><span class="rk-step-pill" id="rkHintKulit">Aktif</span></div>
    <div class="rk-grid" id="rkKulit"></div>

    <div class="rk-g-row"><h2 class="rk-g">2. Cream</h2><span class="rk-step-pill" id="rkHintCream">Berikutnya</span></div>
    <div class="rk-grid c5" id="rkCream"></div>

    <div class="rk-g-row"><h2 class="rk-g">3. Buah</h2><span class="rk-step-pill" id="rkHintBuah">Setelah cream</span></div>
    <div class="rk-grid" id="rkBuah"></div>

    <div class="rk-g-row"><h2 class="rk-g">4. Toping</h2><span class="rk-step-pill" id="rkHintToping">Setelah bungkus</span></div>
    <div class="rk-grid rk-dim" id="rkToping"></div>
  </div>

  <div class="rk-qty"><b>Jumlah Box</b><div class="rk-st"><button id="rkMin" aria-label="Kurangi">-</button><b id="rkQ">1</b><button id="rkPl" aria-label="Tambah">+</button></div></div>
  <div class="rk-price"><span id="rkHarga"></span><b id="rkTot"></b></div>
  <button class="rk-add" id="rkAdd">Tambah Box ke Keranjang</button>
  <a class="rk-go" href="#/pesan">Lanjut pesan ➜</a>
</div>`,
init:function(){
  function $(i){return document.getElementById(i)}
  var KULIT=[["Oranye","#f6b05c"],["Matcha","#9bc97e"],["Coklat","#9e6244"],["Strawberry","#ffa3be"]];
  var CREAM=[["Putih","#fffdf7"],["Coklat","#593728"],["Keju","#ffd966"],["Oreo","#f1f0ec"],["Milo","#cfa87e"]];
  var BUAH=[["Tanpa buah",""],["Mangga","#fbbf24"],["Strawberry","#ef4444"],["Anggur","#8b46c1"]];
  var TOPING=[["Tanpa toping",""],["Milo Cube","#6b442a"],["Mangga","#fbbf24"],["Strawberry","#ef4444"],["Anggur Ijo","#84cc16"],["Oreo","#262626"],["Keju","#facc15"]];
  var BOX_TYPES=[
    {id:"box6",name:"Box Isi 6",cap:6,extra:0,ic:"📦",sub:"6 pcs mochi"},
    {id:"box12",name:"Box Isi 12",cap:12,extra:0,ic:"🍱",sub:"12 pcs mochi"},
    {id:"gift6",name:"Gift Box 6",cap:6,extra:7000,ic:"🎁",sub:"6 pcs · +Rp 7.000"},
    {id:"gift12",name:"Gift Box 12",cap:12,extra:7000,ic:"🎀",sub:"12 pcs · +Rp 7.000"}
  ];

  // boxItems menyimpan daftar varian: [{k, c, b, t, qty}, ...]
  var st={
    boxIdx:0,
    boxItems:[],
    k:0,c:2,b:1,t:0,
    mq:1,
    q:1,
    v:0,
    step:1,
    wrapped:false,
    viewMode:"single",
    anim:"skin",
    muted:false
  };
  var blingTimer=null;

  function curBox(){return BOX_TYPES[st.boxIdx]}
  function totalInBox(){
    return st.boxItems.reduce(function(sum,it){return sum+it.qty},0);
  }
  function remSlots(){
    return Math.max(0,curBox().cap-totalInBox());
  }

  // Synthesizer efek suara lucu (Web Audio API tanpa file eksternal)
  var actx=null;
  function sfx(type){
    if(st.muted)return;
    try{
      var AC=window.AudioContext||window.webkitAudioContext;
      if(!AC)return;
      if(!actx)actx=new AC();
      if(actx.state==="suspended")actx.resume();
      var now=actx.currentTime;

      function tone(freq1,freq2,dur,wave,vol,delay){
        var t0=now+(delay||0);
        var osc=actx.createOscillator();
        var gain=actx.createGain();
        osc.type=wave||"sine";
        osc.frequency.setValueAtTime(freq1,t0);
        if(freq2 && freq2!==freq1)osc.frequency.exponentialRampToValueAtTime(freq2,t0+dur);
        gain.gain.setValueAtTime(0.001,t0);
        gain.gain.linearRampToValueAtTime(vol||0.14,t0+0.018);
        gain.gain.exponentialRampToValueAtTime(0.001,t0+dur);
        osc.connect(gain);
        gain.connect(actx.destination);
        osc.start(t0);
        osc.stop(t0+dur+0.03);
      }

      if(type==="skin"){
        tone(220,430,0.14,"sine",0.16,0);
        tone(430,300,0.12,"sine",0.12,0.12);
        tone(300,380,0.10,"sine",0.08,0.22);
      }else if(type==="cream"){
        tone(290,560,0.16,"triangle",0.15,0.05);
        tone(520,680,0.11,"sine",0.12,0.18);
      }else if(type==="fruit"){
        tone(460,260,0.11,"sine",0.15,0);
        tone(260,540,0.15,"sine",0.14,0.10);
      }else if(type==="wrap"){
        tone(240,620,0.24,"sine",0.12,0);
        tone(1046.5,1046.5,0.20,"sine",0.11,0.22);
      }else if(type==="toping"){
        tone(540,820,0.13,"sine",0.14,0);
        tone(820,660,0.11,"sine",0.10,0.11);
      }else if(type==="put"){
        tone(523.25,783.99,0.14,"sine",0.14,0);
        tone(783.99,1046.5,0.18,"sine",0.12,0.11);
      }else if(type==="bling"){
        tone(1567.98,1567.98,0.95,"sine",0.11,0);
        tone(2093.00,2093.00,1.05,"sine",0.10,0.04);
        tone(2637.02,2637.02,1.10,"sine",0.08,0.08);
        tone(2349.32,2637.02,0.24,"sine",0.13,0.22);
        tone(3135.96,3520.00,0.34,"sine",0.13,0.40);
      }else{
        tone(580,740,0.07,"sine",0.09,0);
      }
    }catch(e){}
  }

  function triggerBling(){
    clearTimeout(blingTimer);
    st.anim="bling";
    sfx("bling");
    gambar();
  }

  function mix(hex,t){
    var n=parseInt(hex.slice(1),16),r=n>>16,g=n>>8&255,b=n&255;
    function f(x){return Math.max(0,Math.min(255,Math.round(t<0?x*(1+t):x+(255-x)*t)))}
    return "#"+((1<<24)+(f(r)<<16)+(f(g)<<8)+f(b)).toString(16).slice(1);
  }

  var CRUMB=[[165,182,20],[236,180,-30],[222,196,60],[178,196,-10],[238,164,80],[164,164,35]];
  var CRUMB_OPEN=[[168,184,20],[232,182,-30],[216,196,60],[182,196,-10],[226,168,80],[174,168,35]];
  var DOME="M82 195 C82 118 135 72 200 72 C265 72 318 118 318 195 C318 215 270 228 200 228 C130 228 82 215 82 195 Z";
  var FACE="M97 195 C97 128 143 88 200 88 C257 88 303 128 303 195 C303 207 262 215 200 215 C138 215 97 207 97 195 Z";

  function buah(n,open){
    var y=open?142:160,sc=open?0.76:1;
    if(n==="Mangga")return '<g transform="translate(203 '+y+') scale('+sc+') rotate(14)"><rect x="-36" y="-36" width="72" height="72" rx="18" fill="url(#gGold)" stroke="#f0a30a" stroke-width="4"/><rect x="-26" y="-26" width="52" height="52" rx="12" fill="none" stroke="#fde68a" stroke-width="3" opacity=".8"/><ellipse cx="-12" cy="-18" rx="14" ry="6" fill="#fff" opacity=".45" transform="rotate(-20)"/></g>';
    if(n==="Strawberry")return '<g transform="translate(200 '+y+') scale('+sc+')"><path d="M0 -36 C24 -48 52 -34 52 -6 C52 26 24 46 0 60 C-24 46 -52 26 -52 -6 C-52 -34 -24 -48 0 -36Z" fill="#e5363f" stroke="#c42229" stroke-width="3"/><ellipse cx="0" cy="8" rx="15" ry="28" fill="#ffd9df"/>'+[[-30,-10],[30,-10],[-36,14],[36,14],[-22,34],[22,34],[0,-24],[-10,48],[10,48]].map(function(p){return '<ellipse cx="'+p[0]+'" cy="'+p[1]+'" rx="3" ry="4.5" fill="#fff" opacity=".9"/>'}).join("")+'</g>';
    if(n==="Anggur")return '<g transform="translate(200 '+y+') scale('+sc+')"><circle r="32" fill="url(#gGrape)" stroke="#6b2fa0" stroke-width="3"/><ellipse cx="-11" cy="-13" rx="9" ry="5" fill="#fff" opacity=".5" transform="rotate(-30 -11 -13)"/></g>';
    return "";
  }

  function toping(n){
    if(n==="Milo Cube")return '<g transform="translate(200 66)">'+
      '<g transform="translate(-14 3) rotate(-14)"><rect x="-13" y="-13" width="26" height="26" rx="5" fill="#6b442a" stroke="#4a2c18" stroke-width="2.5"/><path d="M-8 -8 H8 M-8 -2 H6" stroke="#9c6b49" stroke-width="2" stroke-linecap="round" opacity=".7"/></g>'+
      '<g transform="translate(13 1) rotate(12)"><rect x="-14" y="-14" width="28" height="28" rx="5" fill="#7c5033" stroke="#4a2c18" stroke-width="2.5"/><rect x="-9" y="-9" width="18" height="18" rx="3" fill="none" stroke="#a67553" stroke-width="1.5" opacity=".75"/><circle cx="-4" cy="-4" r="1.5" fill="#d6b094" opacity=".8"/></g>'+
      '<circle cx="-26" cy="14" r="2.2" fill="#5c3820"/><circle cx="28" cy="13" r="2.5" fill="#5c3820"/><circle cx="2" cy="16" r="2" fill="#4a2c18"/>'+
    '</g>';
    if(n==="Mangga")return '<g transform="translate(200 67)">'+
      '<g transform="translate(-13 2) rotate(-16)"><rect x="-14" y="-12" width="28" height="24" rx="6" fill="url(#gGold)" stroke="#d97706" stroke-width="2.5"/><ellipse cx="-4" cy="-5" rx="6" ry="2.5" fill="#fff" opacity=".5"/></g>'+
      '<g transform="translate(12 1) rotate(15)"><rect x="-15" y="-13" width="30" height="26" rx="6" fill="url(#gGold)" stroke="#d97706" stroke-width="2.5"/><path d="M-7 -4 L7 4 M-7 4 L7 -4" stroke="#fef08a" stroke-width="1.8" opacity=".7"/><ellipse cx="-5" cy="-6" rx="6" ry="2.5" fill="#fff" opacity=".55"/></g>'+
    '</g>';
    if(n==="Strawberry")return '<g transform="translate(200 64)">'+
      '<path d="M0 -14 C12 -18 22 -10 20 3 C18 14 9 21 0 25 C-9 21 -18 14 -20 3 C-22 -10 -12 -18 0 -14 Z" fill="#ef4444" stroke="#b91c1c" stroke-width="2.5"/>'+
      '<path d="M-13 -12 C-7 -20 -2 -15 0 -22 C2 -15 7 -20 13 -12 C6 -10 3 -13 0 -9 C-3 -13 -6 -10 -13 -12 Z" fill="#22c55e" stroke="#15803d" stroke-width="2" stroke-linejoin="round"/>'+
      [[-8,-2],[8,-2],[-10,7],[10,7],[0,4],[-5,14],[5,14]].map(function(p){return '<ellipse cx="'+p[0]+'" cy="'+p[1]+'" rx="1.4" ry="2.2" fill="#fef08a"/>'}).join("")+
    '</g>';
    if(n==="Anggur Ijo")return '<g transform="translate(200 66)">'+
      '<g transform="translate(-12 2)"><circle r="14" fill="url(#gGreenGrape)" stroke="#4d7c0f" stroke-width="2.5"/><ellipse cx="-4" cy="-5" rx="4.5" ry="2.5" fill="#fff" opacity=".6" transform="rotate(-30 -4 -5)"/></g>'+
      '<g transform="translate(12 1)"><circle r="15" fill="url(#gGreenGrape)" stroke="#4d7c0f" stroke-width="2.5"/><ellipse cx="-5" cy="-5" rx="5" ry="2.6" fill="#fff" opacity=".65" transform="rotate(-30 -5 -5)"/></g>'+
    '</g>';
    if(n==="Oreo")return '<g transform="translate(200 63)">'+
      '<g transform="rotate(-12)">'+
        '<ellipse cx="0" cy="6" rx="22" ry="12" fill="#1f1f1f" stroke="#0f0f0f" stroke-width="2"/>'+
        '<ellipse cx="0" cy="2" rx="21" ry="11" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>'+
        '<ellipse cx="0" cy="-2" rx="22" ry="12" fill="#2b2b2b" stroke="#121212" stroke-width="2"/>'+
        '<ellipse cx="0" cy="-2" rx="15" ry="7.5" fill="none" stroke="#474747" stroke-width="1.5" stroke-dasharray="3 3"/>'+
        '<text x="0" y="0.5" text-anchor="middle" font-size="6.5" font-weight="800" fill="#525252" font-family="sans-serif">OREO</text>'+
      '</g>'+
      '<rect x="-28" y="12" width="6" height="4" rx="1.5" fill="#262626" transform="rotate(20 -28 12)"/>'+
      '<rect x="24" y="11" width="7" height="4.5" rx="1.5" fill="#262626" transform="rotate(-25 24 11)"/>'+
    '</g>';
    if(n==="Keju")return '<g transform="translate(200 68)">'+
      [[-24,8,-18,22],[-14,2,-32,24],[-4,-2,12,26],[10,0,28,24],[20,7,42,20],[-18,12,8,24],[2,10,-10,25],[14,13,18,22],[-6,5,35,20]].map(function(s){
        return '<rect x="'+(s[0]-s[3]/2)+'" y="'+(s[1]-2.5)+'" width="'+s[3]+'" height="5" rx="2.5" fill="#fde047" stroke="#eab308" stroke-width="1.5" transform="rotate('+s[2]+' '+s[0]+' '+s[1]+')"/>';
      }).join("")+
    '</g>';
    return "";
  }

  function creamDeco(n,open){
    var pts=open?CRUMB_OPEN:CRUMB;
    if(n==="Oreo")return pts.map(function(s){return '<rect x="'+(s[0]-6)+'" y="'+(s[1]-3.5)+'" width="12" height="7" rx="2" fill="#262626" transform="rotate('+s[2]+' '+s[0]+' '+s[1]+')"/>'}).join("");
    if(n==="Milo")return pts.map(function(s){return '<circle cx="'+s[0]+'" cy="'+s[1]+'" r="3" fill="#a9825a"/>'}).join("");
    return "";
  }

  function scoopTool(){
    return '<g class="anim-scoop">'+
      '<path d="M214 134 L288 86 C294 82 300 88 294 94 L222 144 Z" fill="#f472b6" stroke="#db2777" stroke-width="2.5" stroke-linejoin="round"/>'+
      '<path d="M168 146 C168 122 222 122 222 146 Z" fill="#e2e8f0" stroke="#94a3b8" stroke-width="3"/>'+
      '<ellipse cx="195" cy="146" rx="29" ry="5" fill="#cbd5e1" stroke="#94a3b8" stroke-width="2"/>'+
      '<path d="M180 134 C186 128 202 128 208 134" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity=".8"/>'+
    '</g>';
  }

  function sparkles(){
    var pts=[[115,112],[285,112],[145,76],[255,76],[200,52]];
    return '<g class="anim-sparkle">'+pts.map(function(p){
      return '<path d="M'+p[0]+' '+(p[1]-9)+' L'+(p[0]+2.5)+' '+(p[1]-2.5)+' L'+(p[0]+9)+' '+p[1]+' L'+(p[0]+2.5)+' '+(p[1]+2.5)+' L'+p[0]+' '+(p[1]+9)+' L'+(p[0]-2.5)+' '+(p[1]+2.5)+' L'+(p[0]-9)+' '+p[1]+' L'+(p[0]-2.5)+' '+(p[1]-2.5)+' Z" fill="#fff" stroke="#f472b6" stroke-width="1.5"/>';
    }).join("")+'</g>';
  }

  function blingFinale(label){
    var stars=[
      [96,126,15,0.00,true],
      [304,122,16,0.10,false],
      [126,74,18,0.18,false],
      [274,72,17,0.26,true],
      [162,42,13,0.34,true],
      [238,42,14,0.42,false],
      [84,174,12,0.22,false],
      [316,170,13,0.30,true]
    ];
    var starSvg=stars.map(function(s){
      var x=s[0],y=s[1],r=s[2],ir=r*0.28,d=s[3],gold=s[4];
      var fill=gold?"#fde047":"#ffffff";
      var stroke=gold?"#f59e0b":"#f472b6";
      var path='M'+x+' '+(y-r)+' L'+(x+ir)+' '+(y-ir)+' L'+(x+r)+' '+y+' L'+(x+ir)+' '+(y+ir)+' L'+x+' '+(y+r)+' L'+(x-ir)+' '+(y+ir)+' L'+(x-r)+' '+y+' L'+(x-ir)+' '+(y-ir)+' Z';
      return '<path class="anim-bling-star" style="animation-delay:'+d+'s" d="'+path+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="1.6" stroke-linejoin="round"/>';
    }).join("");

    var banner='<g class="anim-tada">'+
      '<rect x="110" y="18" width="180" height="24" rx="12" fill="#fff" stroke="#f472b6" stroke-width="2"/>'+
      '<text x="200" y="34" text-anchor="middle" font-size="11" font-weight="800" fill="#d6336c" font-family="sans-serif">'+(label||"✨ Ta-da! Mochi Jadi! ✨")+'</text>'+
    '</g>';

    return starSvg+banner;
  }

  // Visualisasi Box Terbuka (Box Isi 6, Box Isi 12, Gift Box 6, dan Gift Box 12)
  function renderBoxSvg(isBling){
    var bx=curBox();
    var is12=(bx.cap===12);
    var isGift=(bx.extra>0);
    var cols=is12?4:3;
    var rows=is12?3:2;

    var flat=[];
    st.boxItems.forEach(function(it){
      for(var n=0;n<it.qty;n++){
        if(flat.length<bx.cap)flat.push(it);
      }
    });

    var defs='<defs>'+
      KULIT.map(function(k,idx){
        return '<radialGradient id="gBoxSkin'+idx+'" cx=".35" cy=".28" r=".95"><stop offset="0" stop-color="'+mix(k[1],.34)+'"/><stop offset=".62" stop-color="'+k[1]+'"/><stop offset="1" stop-color="'+mix(k[1],-.16)+'"/></radialGradient>';
      }).join("")+
      '<linearGradient id="gGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fde047"/><stop offset="1" stop-color="#f59e0b"/></linearGradient>'+
      '<radialGradient id="gGrape" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="#b57be0"/><stop offset="1" stop-color="#7a35b3"/></radialGradient>'+
      '<radialGradient id="gGreenGrape" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="#d9f99d"/><stop offset=".55" stop-color="#84cc16"/><stop offset="1" stop-color="#4d7c0f"/></radialGradient>'+
      '<radialGradient id="gAura" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fde047" stop-opacity=".65"/><stop offset=".55" stop-color="#f9a8d4" stop-opacity=".35"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>'+
    '</defs>';

    var aura=isBling?'<ellipse class="anim-aura" cx="200" cy="162" rx="165" ry="125" fill="url(#gAura)"/>':"";
    var shadow='<ellipse cx="200" cy="278" rx="154" ry="14" fill="#000" opacity=".12"/>';

    var ox=is12?48:54, oy=is12?52:58, ow=is12?304:292, oh=is12?218:204;
    var ix=ox+12, iy=oy+12, iw=ow-24, ih=oh-26;

    var outerFill=isGift?"#fbcfe8":"#e6cca5";
    var outerStroke=isGift?"#db2777":"#a47e4c";
    var innerFill=isGift?"#fff5f8":"#f7ebd7";
    var innerStroke=isGift?"#f472b6":"#c8a675";

    var boxBase=
      '<rect x="'+ox+'" y="'+(oy+10)+'" width="'+ow+'" height="'+oh+'" rx="18" fill="'+mix(outerFill,-.14)+'" stroke="'+outerStroke+'" stroke-width="4"/>'+
      '<rect x="'+ox+'" y="'+oy+'" width="'+ow+'" height="'+(oh-6)+'" rx="18" fill="'+outerFill+'" stroke="'+outerStroke+'" stroke-width="4"/>'+
      '<rect x="'+ix+'" y="'+iy+'" width="'+iw+'" height="'+ih+'" rx="12" fill="'+innerFill+'" stroke="'+innerStroke+'" stroke-width="2.5"/>';

    var dividers="";
    var cw=iw/cols, ch=ih/rows;
    for(var c=1;c<cols;c++){
      var lx=(ix+c*cw).toFixed(1);
      dividers+='<line x1="'+lx+'" y1="'+(iy+4)+'" x2="'+lx+'" y2="'+(iy+ih-4)+'" stroke="'+innerStroke+'" stroke-width="1.8" stroke-dasharray="4 3" opacity=".75"/>';
    }
    for(var r=1;r<rows;r++){
      var ly=(iy+r*ch).toFixed(1);
      dividers+='<line x1="'+(ix+4)+'" y1="'+ly+'" x2="'+(ix+iw-4)+'" y2="'+ly+'" stroke="'+innerStroke+'" stroke-width="1.8" stroke-dasharray="4 3" opacity=".75"/>';
    }

    var mochiR=is12?23:31;
    var topScale=is12?0.42:0.56;
    var itemsSvg="";

    for(var idx=0;idx<bx.cap;idx++){
      var col=idx%cols;
      var row=Math.floor(idx/cols);
      var cx=ix+cw*(col+0.5);
      var cy=iy+ch*(row+0.5)+2;
      var slotItem=flat[idx];

      if(slotItem){
        var sk=KULIT[slotItem.k];
        var cr=CREAM[slotItem.c];
        var tp=TOPING[slotItem.t];
        var edge=mix(sk[1],-.26);
        var delay=(idx*0.05).toFixed(2);
        var topHtml=tp[0]!=="Tanpa toping"
          ?'<g transform="translate('+cx.toFixed(1)+' '+(cy-mochiR*0.62).toFixed(1)+') scale('+topScale+') translate(-200 -66)">'+toping(tp[0])+'</g>'
          :'<circle cx="'+(cx+mochiR*0.42).toFixed(1)+'" cy="'+(cy+mochiR*0.38).toFixed(1)+'" r="'+(is12?4.5:6)+'" fill="'+cr[1]+'" stroke="'+mix(cr[1],-.2)+'" stroke-width="1.2"/>';

        itemsSvg+='<g class="anim-box-item" style="animation-delay:'+delay+'s">'+
          '<ellipse cx="'+cx.toFixed(1)+'" cy="'+(cy+4).toFixed(1)+'" rx="'+(mochiR+3)+'" ry="'+(mochiR*0.84)+'" fill="#fff" stroke="#e2e8f0" stroke-width="1.5"/>'+
          '<ellipse cx="'+cx.toFixed(1)+'" cy="'+cy.toFixed(1)+'" rx="'+mochiR+'" ry="'+(mochiR*0.86)+'" fill="url(#gBoxSkin'+slotItem.k+')" stroke="'+edge+'" stroke-width="2.5"/>'+
          '<ellipse cx="'+(cx-mochiR*0.34).toFixed(1)+'" cy="'+(cy-mochiR*0.32).toFixed(1)+'" rx="'+(mochiR*0.34)+'" ry="'+(mochiR*0.16)+'" fill="#fff" opacity=".38" transform="rotate(-25 '+(cx-mochiR*0.34).toFixed(1)+' '+(cy-mochiR*0.32).toFixed(1)+')"/>'+
          topHtml+
        '</g>';
      }else{
        itemsSvg+='<g>'+
          '<circle cx="'+cx.toFixed(1)+'" cy="'+cy.toFixed(1)+'" r="'+(mochiR*0.72).toFixed(1)+'" fill="none" stroke="'+innerStroke+'" stroke-width="1.6" stroke-dasharray="3 3" opacity=".7"/>'+
          '<text x="'+cx.toFixed(1)+'" y="'+(cy+3.5).toFixed(1)+'" text-anchor="middle" font-size="'+(is12?9:11)+'" font-weight="700" fill="'+outerStroke+'" opacity=".65" font-family="sans-serif">#'+(idx+1)+'</text>'+
        '</g>';
      }
    }

    var giftDecor="";
    if(isGift){
      giftDecor=
        '<path d="'+ox+' '+(oy+38)+' L'+(ox+42)+' '+oy+' L'+(ox+62)+' '+oy+' L'+ox+' '+(oy+56)+' Z" fill="#f43f5e"/>'+
        '<g transform="translate('+(ox+26)+' '+(oy+4)+') rotate(-18)">'+
          '<path d="M0 0 C-18 -16 -30 4 -10 10 Z" fill="#fb7185" stroke="#be123c" stroke-width="2"/>'+
          '<path d="M0 0 C18 -16 30 4 10 10 Z" fill="#fb7185" stroke="#be123c" stroke-width="2"/>'+
          '<path d="M-3 4 L-12 22 L-4 19 L0 24 Z" fill="#e11d48"/>'+
          '<path d="M3 4 L12 22 L4 19 L0 24 Z" fill="#e11d48"/>'+
          '<circle r="5.5" fill="#fde047" stroke="#d97706" stroke-width="1.8"/>'+
        '</g>'+
        '<g transform="translate('+(ox+ow-48)+' '+(oy-4)+') rotate(8)">'+
          '<rect x="-34" y="-12" width="68" height="24" rx="6" fill="#fffbeb" stroke="#f59e0b" stroke-width="2"/>'+
          '<text x="0" y="3.5" text-anchor="middle" font-size="8.5" font-weight="800" fill="#b45309" font-family="sans-serif">Special Gift 🎀</text>'+
        '</g>';
    }

    var footerTag='<g transform="translate(200 '+(oy+oh-1)+')">'+
      '<rect x="-70" y="-10" width="140" height="20" rx="10" fill="'+outerStroke+'"/>'+
      '<text x="0" y="3.5" text-anchor="middle" font-size="10" font-weight="800" fill="#fff" font-family="sans-serif">'+bx.name+' · '+flat.length+'/'+bx.cap+' pcs</text>'+
    '</g>';

    var blingEl=isBling?blingFinale("✨ "+bx.name+" Siap! ✨"):"";
    $("rkSvg").innerHTML=defs+aura+shadow+boxBase+dividers+itemsSvg+giftDecor+footerTag+blingEl;
  }

  function tray(p){
    if(p==="Mika")return '<path d="M52 214 H348 L330 290 H70 Z" fill="rgba(240,238,252,.62)" stroke="#a9c8e4" stroke-width="6" stroke-linejoin="round"/><path d="M92 232 L86 272" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".85"/><path d="M114 232 L108 270" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".85"/>';
    return '<path d="M52 214 H348 L330 290 H70 Z" fill="#d9bb8c" stroke="#a47e4c" stroke-width="6" stroke-linejoin="round"/><path d="M62 246 H338 M66 268 H334" stroke="#c19f6d" stroke-width="3" opacity=".7"/><path d="M52 214 H348" stroke="#b78f5a" stroke-width="9" stroke-linecap="round"/>';
  }

  function updateHints(){
    var hk=$("rkHintKulit"),hc=$("rkHintCream"),hb=$("rkHintBuah"),ht=$("rkHintToping");
    hk.textContent=st.step===1?"Langkah 1 · Pilih kulit":"✓ Dipilih";
    hk.className=st.step===1?"rk-step-pill next":"rk-step-pill";

    hc.textContent=st.step===1?"Langkah 2 · Klik cream":(st.step>=2?"✓ Dipilih":"");
    hc.className=st.step===1?"rk-step-pill next":"rk-step-pill";

    hb.textContent=st.step===2?"Langkah 3 · Klik buah":(st.step>=3?"✓ Dipilih":"Menunggu cream");
    hb.className=st.step===2?"rk-step-pill next":"rk-step-pill";

    ht.textContent=st.wrapped?"Langkah 4 · Pilih toping akhir":(st.step>=3?"Bungkus dulu ya":"Menunggu bungkus");
    ht.className=st.wrapped?"rk-step-pill next":"rk-step-pill";
    $("rkToping").className=st.wrapped?"rk-grid":"rk-grid rk-dim";
  }

  function gambar(){
    var sk=KULIT[st.k],cr=CREAM[st.c],bh=BUAH[st.b],tp=TOPING[st.t],v=st.v;
    var bx=curBox(),tot=totalInBox(),rem=remSlots();
    var isBling=(st.anim==="bling");

    $("rkViewSw").textContent=st.viewMode==="box"?"🍡 Racik Satuan":"📦 Lihat Isi Box ("+tot+"/"+bx.cap+")";

    if(st.viewMode==="box"){
      renderBoxSvg(isBling);
      st.anim="";
      $("rkStage").textContent="📦 Visualisasi "+bx.name+" ("+tot+"/"+bx.cap+" mochi)";
      $("rkCap").textContent=rem===0
        ?"Semua "+bx.cap+" slot "+bx.name+" sudah terisi penuh! Siap masuk keranjang."
        :"Terisi "+tot+" dari "+bx.cap+" mochi · Masih kurang "+rem+" mochi lagi.";
      $("rkAct").innerHTML=rem===0
        ?'<button type="button" class="rk-btn-bling" id="rkBlingBtn">🌟 Cring Bling!</button><button type="button" class="rk-btn-open" id="rkEditMoreBtn">✏️ Edit / Ganti Isi</button>'
        :'<button type="button" class="rk-btn-prev pulse" id="rkBackBuildBtn">🍡 Lanjut Racik Mochi #'+(tot+1)+'</button>';
      $("rkSlBox").style.display="none";
      $("rkAddVariantBox").style.display="none";

      if($("rkBlingBtn")){
        $("rkBlingBtn").onclick=function(){triggerBling()};
      }
      if($("rkEditMoreBtn")){
        $("rkEditMoreBtn").onclick=function(){
          st.viewMode="single";st.step=1;st.wrapped=false;st.v=0;st.anim="skin";
          sfx("skin");tampil();
        };
      }
      if($("rkBackBuildBtn")){
        $("rkBackBuildBtn").onclick=function(){
          st.viewMode="single";st.step=1;st.wrapped=false;st.v=0;st.anim="skin";
          sfx("skin");tampil();
        };
      }
      updateHints();
      return;
    }

    var defs='<defs>'+
      '<radialGradient id="gSkin" cx=".35" cy=".28" r=".95"><stop offset="0" stop-color="'+mix(sk[1],.32)+'"/><stop offset=".6" stop-color="'+sk[1]+'"/><stop offset="1" stop-color="'+mix(sk[1],-.12)+'"/></radialGradient>'+
      '<linearGradient id="gGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fde047"/><stop offset="1" stop-color="#f59e0b"/></linearGradient>'+
      '<radialGradient id="gGrape" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="#b57be0"/><stop offset="1" stop-color="#7a35b3"/></radialGradient>'+
      '<radialGradient id="gGreenGrape" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="#d9f99d"/><stop offset=".55" stop-color="#84cc16"/><stop offset="1" stop-color="#4d7c0f"/></radialGradient>'+
      '<linearGradient id="gShimmer" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".85"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>'+
      '<radialGradient id="gAura" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fde047" stop-opacity=".65"/><stop offset=".55" stop-color="#f9a8d4" stop-opacity=".35"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>'+
      '<clipPath id="clipDome"><path d="'+DOME+'"/></clipPath>'+
    '</defs>';
    var edge=mix(sk[1],-.28),shadow='<ellipse cx="200" cy="262" rx="150" ry="16" fill="#000" opacity=".1"/>';
    var content="";

    if(!st.wrapped){
      var skinCls=st.anim==="skin"?' class="anim-skin"':"";
      var creamCls=st.anim==="cream"?' class="anim-cream"':"";
      var fruitCls=st.anim==="fruit"?' class="anim-fruit"':"";

      var openBack='<path d="M84 198 C84 162 135 148 200 148 C265 148 316 162 316 198 C316 220 265 230 200 230 C135 230 84 220 84 198 Z" fill="url(#gSkin)" stroke="'+edge+'" stroke-width="4.5"/><ellipse cx="200" cy="194" rx="102" ry="30" fill="'+mix(sk[1],-.1)+'" opacity=".5"/>';
      var openCream=st.step>=2
        ?'<g'+creamCls+'><path d="M134 192 C134 150 164 134 200 134 C236 134 266 150 266 192 C266 208 238 214 200 214 C162 214 134 208 134 192 Z" fill="'+cr[1]+'" stroke="'+mix(cr[1],-.14)+'" stroke-width="3"/><ellipse cx="182" cy="154" rx="18" ry="7" fill="#fff" opacity=".35" transform="rotate(-18 182 154)"/>'+creamDeco(cr[0],true)+'</g>'
        :"";
      var openFruit=(st.step>=3 && bh[0]!=="Tanpa buah")?'<g'+fruitCls+'>'+buah(bh[0],true)+'</g>':"";
      var openFront='<path d="M86 198 C108 215 150 222 200 222 C250 222 292 215 314 198 C314 218 266 230 200 230 C134 230 86 218 86 198 Z" fill="url(#gSkin)" stroke="'+edge+'" stroke-width="4"/>';
      var scoop=st.anim==="cream"?scoopTool():"";

      content='<g'+skinCls+'>'+openBack+openCream+openFruit+openFront+'</g>'+scoop;
    }else{
      var op=v<.85?1:Math.max(0,1-(v-.85)/.15),tx=-v*300,rot=-v*7;
      var domeCls=st.anim==="wrap"?' class="anim-wrap-dome"':(st.anim==="toping"?' class="anim-squish"':"");
      var topCls=st.anim==="toping"?' class="anim-toping"':"";

      var aura=isBling?'<ellipse class="anim-aura" cx="200" cy="155" rx="155" ry="118" fill="url(#gAura)"/>':"";
      var back='<path d="'+DOME+'" fill="url(#gSkin)" stroke="'+edge+'" stroke-width="5"/>';
      var face='<path d="'+FACE+'" fill="'+cr[1]+'" stroke="'+mix(cr[1],-.12)+'" stroke-width="3"/>'+creamDeco(cr[0],false)+buah(bh[0],false);
      var front='<g opacity="'+op+'" transform="translate('+tx.toFixed(1)+' 0) rotate('+rot.toFixed(1)+' 200 200)"><path d="'+DOME+'" fill="url(#gSkin)" stroke="'+edge+'" stroke-width="5"/><ellipse cx="148" cy="118" rx="34" ry="15" fill="#fff" opacity=".32" transform="rotate(-28 148 118)"/></g>';
      var shimmer=isBling?'<g clip-path="url(#clipDome)"><rect class="anim-shimmer" x="40" y="60" width="90" height="190" fill="url(#gShimmer)"/></g>':"";
      var wrapFlaps=st.anim==="wrap"?'<path class="anim-wrap-l" d="M82 195 C82 135 135 80 200 72 C165 118 155 170 165 224 C115 222 82 212 82 195 Z" fill="url(#gSkin)" stroke="'+edge+'" stroke-width="4"/><path class="anim-wrap-r" d="M318 195 C318 135 265 80 200 72 C235 118 245 170 235 224 C285 222 318 212 318 195 Z" fill="url(#gSkin)" stroke="'+edge+'" stroke-width="4"/>'+sparkles():"";
      var topEl=tp[0]!=="Tanpa toping"?'<g'+topCls+'>'+toping(tp[0])+'</g>':"";
      var blingEl=isBling?blingFinale("✨ Ta-da! Mochi Jadi! ✨"):"";

      content=aura+'<g'+domeCls+'>'+back+face+front+shimmer+wrapFlaps+topEl+'</g>'+blingEl;
    }

    $("rkSvg").innerHTML=defs+shadow+content+tray(bx.extra>0?"Box kraft":"Mika");
    st.anim="";

    var nama=function(s){return s.toLowerCase()};
    var teksBuah=bh[0]==="Tanpa buah"?"tanpa buah":"buah "+nama(bh[0]);
    var teksToping=tp[0]==="Tanpa toping"?"tanpa toping":"toping "+nama(tp[0]);
    var slotLabel=rem>0?"Mochi ke-"+(tot+1)+" dari "+bx.cap:"Box Penuh ("+bx.cap+"/"+bx.cap+")";

    if(!st.wrapped){
      if(st.step===1){
        $("rkStage").textContent="🥣 "+slotLabel+" · Tahap 1/4: Kulit";
        $("rkCap").textContent="Kulit "+nama(sk[0])+" terpasang · Lanjut pilih Cream";
        $("rkAct").innerHTML='<button type="button" class="rk-btn-open" id="rkNextCream">Lanjut: Tambah Cream ➜</button>';
        $("rkNextCream").onclick=function(){st.step=2;st.anim="cream";sfx("cream");tampil()};
      }else if(st.step===2){
        $("rkStage").textContent="🍦 "+slotLabel+" · Tahap 2/4: Cream";
        $("rkCap").textContent="Kulit "+nama(sk[0])+" + cream "+nama(cr[0])+" · Lanjut pilih Buah";
        $("rkAct").innerHTML='<button type="button" class="rk-btn-open" id="rkNextFruit">Lanjut: Tambah Buah ➜</button>';
        $("rkNextFruit").onclick=function(){st.step=3;st.anim="fruit";sfx("fruit");tampil()};
      }else{
        $("rkStage").textContent="🍓 "+slotLabel+" · Tahap 3/4: Siap Dibungkus";
        $("rkCap").textContent="Isian: kulit "+nama(sk[0])+", cream "+nama(cr[0])+", "+teksBuah;
        $("rkAct").innerHTML='<button type="button" class="rk-btn-prev pulse" id="rkWrapBtn">✨ Preview Bungkus Mochi</button>';
      }
    }else{
      $("rkStage").textContent="🍡 "+slotLabel+" · Tahap 4/4: Toping Akhir";
      $("rkCap").textContent="Varian ini: kulit "+nama(sk[0])+", cream "+nama(cr[0])+", "+teksBuah+", "+teksToping;
      $("rkAct").innerHTML='<button type="button" class="rk-btn-bling" id="rkBlingBtn">🌟 Cring Bling!</button><button type="button" class="rk-btn-prev" id="rkWrapBtn">✨ Bungkus Ulang</button><button type="button" class="rk-btn-open" id="rkResetBtn">🔄 Ulangi</button>';
    }

    $("rkSlBox").style.display=st.wrapped?"flex":"none";

    $("rkAddVariantBox").style.display="block";
    if(rem>0){
      st.mq=Math.max(1,Math.min(rem,st.mq));
      $("rkVQ").textContent=st.mq;
      $("rkVarHint").textContent="Sisa "+rem+" slot kosong di "+bx.name;
      $("rkPutBox").disabled=false;
      $("rkPutBox").textContent="➕ Masukkan ke "+bx.name+" ("+st.mq+" pcs)";
    }else{
      $("rkVQ").textContent=0;
      $("rkVarHint").textContent="Slot "+bx.name+" sudah penuh ("+bx.cap+"/"+bx.cap+")";
      $("rkPutBox").disabled=true;
      $("rkPutBox").textContent="✅ Slot "+bx.name+" Sudah Penuh";
    }

    updateHints();

    if($("rkBlingBtn")){
      $("rkBlingBtn").onclick=function(){
        st.v=0;$("rkS").value=0;$("rkS").style.setProperty("--v","0%");
        triggerBling();
      };
    }
    if($("rkWrapBtn")){
      $("rkWrapBtn").onclick=function(){
        clearTimeout(blingTimer);
        st.wrapped=true;st.step=4;st.v=0;st.anim="wrap";
        $("rkS").value=0;$("rkS").style.setProperty("--v","0%");
        sfx("wrap");
        tampil();
        if(st.t>0){
          blingTimer=setTimeout(function(){
            if(!st.wrapped)return;
            st.anim="toping";sfx("toping");gambar();
            blingTimer=setTimeout(function(){if(st.wrapped)triggerBling()},420);
          },520);
        }else{
          blingTimer=setTimeout(function(){if(st.wrapped)triggerBling()},620);
        }
      };
    }
    if($("rkResetBtn")){
      $("rkResetBtn").onclick=function(){
        clearTimeout(blingTimer);
        st.step=1;st.wrapped=false;st.v=0;st.t=0;st.anim="skin";
        sfx("skin");
        tampil();
      };
    }
  }

  function renderBoxList(){
    var bx=curBox(),tot=totalInBox();

    $("rkBoxTypes").innerHTML=BOX_TYPES.map(function(b,i){
      return '<button type="button" class="rk-btype'+(st.boxIdx===i?" on":"")+'" data-i="'+i+'">'+
        '<span class="rk-btype-ic">'+b.ic+'</span>'+
        '<div class="rk-btype-info">'+
          '<span class="rk-btype-nm">'+b.name+'</span>'+
          '<span class="rk-btype-sub">'+b.sub+'</span>'+
        '</div>'+
      '</button>';
    }).join("");

    $("rkListTitle").textContent="Isi "+bx.name+" ("+tot+"/"+bx.cap+" pcs)";
    $("rkClearBox").style.display=st.boxItems.length?"inline-block":"none";

    if(!st.boxItems.length){
      $("rkListBody").innerHTML='<div class="rk-list-empty">Belum ada mochi di dalam box. Racik mochi lalu klik "Masukkan ke Box".</div>';
    }else{
      $("rkListBody").innerHTML=st.boxItems.map(function(it,idx){
        var sk=KULIT[it.k],cr=CREAM[it.c],bh=BUAH[it.b],tp=TOPING[it.t];
        var dBh=bh[0]==="Tanpa buah"?"tanpa buah":"buah "+bh[0].toLowerCase();
        var dTp=tp[0]==="Tanpa toping"?"tanpa toping":"toping "+tp[0].toLowerCase();
        return '<div class="rk-item">'+
          '<span class="rk-item-dot" style="background:'+sk[1]+'"></span>'+
          '<div class="rk-item-txt"><b>'+it.qty+'x Kulit '+sk[0]+'</b> · cream '+cr[0].toLowerCase()+', '+dBh+', '+dTp+'</div>'+
          '<div class="rk-item-act">'+
            '<button type="button" data-act="dec" data-idx="'+idx+'" aria-label="Kurangi">-</button>'+
            '<button type="button" data-act="inc" data-idx="'+idx+'" aria-label="Tambah">+</button>'+
            '<button type="button" data-act="del" data-idx="'+idx+'" aria-label="Hapus">×</button>'+
          '</div>'+
        '</div>';
      }).join("");
    }
  }

  function opsi(el,list,key,swatch,type){
    el.innerHTML=list.map(function(o,i){
      var nm=Array.isArray(o)?o[0]:o;
      var dim=(type==="cream"&&st.step<2)||(type==="fruit"&&st.step<3);
      var on=(!dim && st[key]===i);
      return '<button type="button" class="rk-opt'+(on?" on":"")+'" data-i="'+i+'" aria-pressed="'+on+'">'+(swatch?'<i class="rk-sw'+(!o[1]?" none":"")+'" style="background:'+(o[1]||"")+'"></i>':'')+'<span>'+nm+'</span></button>';
    }).join("");
    el.onclick=function(e){
      var b=e.target.closest(".rk-opt");if(!b)return;
      clearTimeout(blingTimer);
      if(st.viewMode==="box")st.viewMode="single";
      st[key]=+b.getAttribute("data-i");
      if(type==="skin"){
        if(st.wrapped){st.wrapped=false;st.step=1}
        st.anim="skin";sfx("skin");
      }else if(type==="cream"){
        if(st.wrapped){st.wrapped=false}
        st.step=Math.max(st.step,2);
        st.anim="cream";sfx("cream");
      }else if(type==="fruit"){
        if(st.wrapped){st.wrapped=false}
        st.step=Math.max(st.step,3);
        st.anim="fruit";sfx("fruit");
      }else if(type==="toping"){
        if(!st.wrapped){
          st.wrapped=true;st.step=4;st.v=0;st.anim="wrap";
          $("rkS").value=0;$("rkS").style.setProperty("--v","0%");
          sfx("wrap");
          tampil();
          blingTimer=setTimeout(function(){
            if(!st.wrapped)return;
            if(st.t>0){
              st.anim="toping";sfx("toping");gambar();
              blingTimer=setTimeout(function(){if(st.wrapped)triggerBling()},420);
            }else{
              triggerBling();
            }
          },520);
          return;
        }
        st.v=0;$("rkS").value=0;$("rkS").style.setProperty("--v","0%");
        if(st.t>0){
          st.anim="toping";sfx("toping");
          tampil();
          blingTimer=setTimeout(function(){if(st.wrapped)triggerBling()},420);
          return;
        }else{
          tampil();
          triggerBling();
          return;
        }
      }
      tampil();
    };
  }

  function hargaPerBox(){
    var bx=curBox();
    return (SHOP.hargaCustom*bx.cap)+bx.extra;
  }

  function tampil(){
    renderBoxList();
    opsi($("rkKulit"),KULIT,"k",true,"skin");
    opsi($("rkCream"),CREAM,"c",true,"cream");
    opsi($("rkBuah"),BUAH,"b",true,"fruit");
    opsi($("rkToping"),TOPING,"t",true,"toping");

    var bx=curBox(),tot=totalInBox();
    $("rkQ").textContent=st.q;
    $("rkHarga").textContent=Cart.rp(hargaPerBox())+" / "+bx.name.toLowerCase()+(bx.extra?" (+7rb)":"");
    $("rkTot").textContent=Cart.rp(hargaPerBox()*st.q);
    $("rkAdd").textContent=tot===bx.cap
      ?"Tambah "+bx.name+" ke Keranjang"
      :"Lengkapi Isi Box ("+tot+"/"+bx.cap+")";
    gambar();
  }

  $("rkBoxTypes").onclick=function(e){
    var b=e.target.closest(".rk-btype");if(!b)return;
    clearTimeout(blingTimer);
    st.boxIdx=+b.getAttribute("data-i");
    var cap=curBox().cap;
    var acc=0,trimmed=[];
    st.boxItems.forEach(function(it){
      if(acc>=cap)return;
      var take=Math.min(it.qty,cap-acc);
      if(take>0){trimmed.push({k:it.k,c:it.c,b:it.b,t:it.t,qty:take});acc+=take}
    });
    st.boxItems=trimmed;
    st.mq=Math.max(1,Math.min(remSlots()||1,st.mq));
    if(totalInBox()===cap){
      st.viewMode="box";st.anim="bling";sfx("bling");
    }else{
      st.viewMode="single";sfx("click");
    }
    tampil();
  };

  $("rkViewSw").onclick=function(){
    clearTimeout(blingTimer);
    st.viewMode=st.viewMode==="box"?"single":"box";
    if(st.viewMode==="box" && remSlots()===0){
      st.anim="bling";sfx("bling");
    }else{
      sfx("click");
    }
    tampil();
  };

  $("rkVMin").onclick=function(){
    if(remSlots()<=0)return;
    st.mq=Math.max(1,st.mq-1);sfx("click");tampil();
  };
  $("rkVPl").onclick=function(){
    var rem=remSlots();
    if(rem<=0)return;
    st.mq=Math.min(rem,st.mq+1);sfx("click");tampil();
  };

  $("rkPutBox").onclick=function(){
    var rem=remSlots();
    if(rem<=0){toast("Slot box sudah penuh");return}
    clearTimeout(blingTimer);
    var addQty=Math.min(rem,Math.max(1,st.mq));

    var existing=st.boxItems.find(function(it){
      return it.k===st.k && it.c===st.c && it.b===st.b && it.t===st.t;
    });
    if(existing){
      existing.qty+=addQty;
    }else{
      st.boxItems.push({k:st.k,c:st.c,b:st.b,t:st.t,qty:addQty});
    }

    var newRem=remSlots();
    if(newRem===0){
      st.viewMode="box";
      st.anim="bling";
      sfx("bling");
      toast(curBox().name+" penuh! Lihat susunan mochi di box");
    }else{
      st.viewMode="single";
      st.step=1;
      st.wrapped=false;
      st.v=0;
      st.t=0;
      st.mq=1;
      st.anim="skin";
      sfx("put");
      toast("Masuk box! Lanjut racik sisa "+newRem+" mochi lagi");
    }
    tampil();
  };

  $("rkListBody").onclick=function(e){
    var b=e.target.closest("button");if(!b)return;
    var act=b.getAttribute("data-act");
    var idx=+b.getAttribute("data-idx");
    var it=st.boxItems[idx];if(!it)return;
    clearTimeout(blingTimer);

    if(act==="inc"){
      if(remSlots()<=0){toast("Slot box sudah penuh");return}
      it.qty+=1;
      if(remSlots()===0){st.viewMode="box";st.anim="bling";sfx("bling")}
      else sfx("put");
    }else if(act==="dec"){
      it.qty-=1;
      if(it.qty<=0)st.boxItems.splice(idx,1);
      if(remSlots()>0 && st.viewMode==="box")st.viewMode="single";
      sfx("click");
    }else if(act==="del"){
      st.boxItems.splice(idx,1);
      if(remSlots()>0 && st.viewMode==="box")st.viewMode="single";
      sfx("click");
    }
    tampil();
  };

  $("rkClearBox").onclick=function(){
    clearTimeout(blingTimer);
    st.boxItems=[];
    st.viewMode="single";
    st.step=1;st.wrapped=false;st.v=0;st.t=0;st.mq=1;st.anim="skin";
    sfx("click");
    tampil();
  };

  $("rkSnd").onclick=function(){
    st.muted=!st.muted;
    this.textContent=st.muted?"🔇":"🔊";
    if(!st.muted)sfx("bling");
  };
  $("rkS").oninput=function(){st.v=this.value/100;this.style.setProperty("--v",this.value+"%");gambar()};
  $("rkS").style.setProperty("--v","0%");
  $("rkMin").onclick=function(){st.q=Math.max(1,st.q-1);sfx("click");tampil()};
  $("rkPl").onclick=function(){st.q=Math.min(99,st.q+1);sfx("click");tampil()};

  $("rkAdd").onclick=function(){
    var bx=curBox(),tot=totalInBox(),rem=remSlots();
    if(rem>0){
      toast("Isi "+bx.name+" belum penuh ("+tot+"/"+bx.cap+"). Tambah "+rem+" mochi lagi!");
      return;
    }
    var ringkasan=st.boxItems.map(function(it){
      var sk=KULIT[it.k][0].toLowerCase();
      var cr=CREAM[it.c][0].toLowerCase();
      var bh=BUAH[it.b][0]==="Tanpa buah"?"tanpa buah":"buah "+BUAH[it.b][0].toLowerCase();
      var tp=TOPING[it.t][0]==="Tanpa toping"?"tanpa toping":"toping "+TOPING[it.t][0].toLowerCase();
      return it.qty+"x kulit "+sk+" (cream "+cr+", "+bh+", "+tp+")";
    }).join("; ");

    var sig=st.boxItems.map(function(it){
      return it.qty+"x"+KULIT[it.k][0]+"-"+CREAM[it.c][0]+"-"+BUAH[it.b][0]+"-"+TOPING[it.t][0];
    }).join(",");

    var detGift=bx.extra?" · Kemasan Gift Box (+Rp 7.000)":"";
    var id="r:"+bx.id+":"+sig;
    sfx("bling");
    Cart.tambah(id,"Mochi Custom ("+bx.name+")",hargaPerBox(),st.q,{racik:true,detail:bx.name+detGift+" · "+ringkasan});
    toast(bx.name+" ditambahkan ke keranjang!");
  };

  Cart.view=null;
  tampil();
}};