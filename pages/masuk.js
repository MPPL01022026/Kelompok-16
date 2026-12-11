Pages.masuk={
bare:true,
html:`<div class="lg">
  <div class="lg-mascot"><img src="images/maskot.png" alt="" onerror="this.parentNode.textContent='🍡'"></div>
  <h1 class="lg-t lg-c" id="lgT"></h1>
  <div class="lg-tag">Ayo Order!</div>
  <form id="lgF" novalidate>
    <label class="lg-l" for="lgE">Email</label>
    <div class="lg-f"><svg viewBox="0 0 24 24" width="23" height="23" fill="#e48a9a" aria-hidden="true"><circle cx="12" cy="8" r="4.5"/><path d="M3.5 21c0-5 3.5-7 8.5-7s8.5 2 8.5 7z"/></svg>
      <input id="lgE" type="email" autocomplete="username" inputmode="email" placeholder="Masukkan email anda"></div>
    <label class="lg-l" for="lgP">Password</label>
    <div class="lg-f"><svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="#ff7f9c" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="8" cy="8" r="4"/><path d="M11 11l9 9M16 16l3-3M13.5 13.5l2-2"/></svg>
      <input id="lgP" type="password" autocomplete="current-password" placeholder="Masukkan password anda">
      <button type="button" id="lgEye" aria-label="Tampilkan password" aria-pressed="false"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#ff7f9c" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.8-7 10-7 10 7 10 7-3.8 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/><path id="lgSlash" d="M4 4l16 16" style="display:none"/></svg></button></div>
    <label class="lg-r"><input type="checkbox" id="lgR"> Ingat Saya</label>
    <div class="lg-err" id="lgErr" role="alert"></div>
    <button class="lg-go" id="lgGo" type="submit" disabled>Masuk <span>➜</span></button>
  </form>
  <div class="lg-or"><span>atau</span></div>
  <button type="button" class="lg-g" id="lgG"><svg viewBox="0 0 48 48" width="20" height="20" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg> Masuk dengan Google</button>
  <div class="lg-err" id="lgErr2" role="alert"></div>
  <p class="lg-hint" id="lgH">Demo: </p>
</div>`,
init:function(){
  function $(i){return document.getElementById(i)}
  $("lgT").textContent=SHOP.brand;$("lgH").style.whiteSpace="pre-line";$("lgH").textContent="Demo: "+Akun.demo+(window.sb?"":"\n⚠ Belum tersambung ke Supabase. "+(window.SB_ERR||""));
  if(Akun.googleSaja){$("lgF").style.display="none";document.querySelector(".lg-or").style.display="none";$("lgH").style.display="none";$("lgG").style.marginTop="28px"}
  function cek(){$("lgGo").disabled=!($("lgE").value.trim()&&$("lgP").value);$("lgErr").textContent=""}
  $("lgE").oninput=cek;$("lgP").oninput=cek;
  $("lgG").onclick=function(){var b=this;b.disabled=true;$("lgErr2").textContent="";Akun.masukGoogle().then(function(){toast("Masuk dengan Google (demo)");var t=Akun.balik||"#/beranda";Akun.balik=null;location.hash=t},function(){b.disabled=false;$("lgErr2").textContent="Gagal masuk dengan Google. Coba lagi."})};
  $("lgEye").onclick=function(){var t=$("lgP").type==="password";$("lgP").type=t?"text":"password";this.setAttribute("aria-pressed",t);this.setAttribute("aria-label",t?"Sembunyikan password":"Tampilkan password");$("lgSlash").style.display=t?"":"none"};
  $("lgF").onsubmit=function(e){
    e.preventDefault();var em=$("lgE").value.trim();
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)){$("lgErr").textContent="Format email belum benar.";return}
    var b=$("lgGo");b.disabled=true;b.firstChild.nodeValue="Memproses… ";
    Akun.masuk(em,$("lgP").value,$("lgR").checked).then(function(){toast("Selamat datang!");var t=Akun.balik||"#/beranda";Akun.balik=null;location.hash=t},function(){
      b.firstChild.nodeValue="Masuk ";b.disabled=false;$("lgP").value="";$("lgP").focus();$("lgErr").textContent="Email atau password salah."});
  };
}};
