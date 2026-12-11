Pages.login={
bare:true,
html:`<div class="lg">
  <div class="lg-mascot"><img src="../images/maskot.png" alt="" onerror="this.parentNode.textContent='🍡'"></div>
  <h1 class="lg-t" id="lgT"></h1>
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
    <button class="lg-go" id="lgGo" type="submit" disabled>Masuk Dashboard <span>➜</span></button>
  </form>
  <p class="lg-hint" id="lgH" hidden></p>
</div>`,
init:function(){
  function $(i){return document.getElementById(i)}
  $("lgT").textContent=SHOP.brand;
  if(Api.DEMO){$("lgH").hidden=false;$("lgH").style.whiteSpace="pre-line";$("lgH").textContent="Demo: "+Api.demoLogin+"\n⚠ Belum tersambung ke Supabase. "+(window.SB_ERR||"")}
  function cek(){$("lgGo").disabled=!($("lgE").value.trim()&&$("lgP").value);$("lgErr").textContent=""}
  $("lgE").oninput=cek;$("lgP").oninput=cek;
  $("lgEye").onclick=function(){var t=$("lgP").type==="password";$("lgP").type=t?"text":"password";this.setAttribute("aria-pressed",t);this.setAttribute("aria-label",t?"Sembunyikan password":"Tampilkan password");$("lgSlash").style.display=t?"":"none"};
  $("lgF").onsubmit=function(e){
    e.preventDefault();
    var em=$("lgE").value.trim();
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)){$("lgErr").textContent="Format email belum benar.";return}
    var b=$("lgGo");b.disabled=true;b.firstChild.nodeValue="Memproses… ";
    Api.masuk(em,$("lgP").value,$("lgR").checked).then(function(){location.hash="#/beranda"},function(){
      b.firstChild.nodeValue="Masuk Dashboard ";b.disabled=false;$("lgErr").textContent="Email atau password salah, atau akun ini bukan admin.";$("lgP").value="";$("lgP").focus();cek();$("lgErr").textContent="Email atau password salah, atau akun ini bukan admin."});
  };
}};
