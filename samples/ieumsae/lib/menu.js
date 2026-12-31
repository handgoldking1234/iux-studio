/* 모바일 햄버거 메뉴 (iux-mobile) — document 이벤트 위임 방식이라 런타임 재렌더와 무관하게 동작 */
(function(){
  if (window.__iuxMenu) return; window.__iuxMenu = 1;
  function isOpen(){ return document.documentElement.classList.contains('iux-menu-open'); }
  function setOpen(open){
    document.documentElement.classList.toggle('iux-menu-open', !!open);
    document.querySelectorAll('.iux-burger').forEach(function(b){
      b.setAttribute('aria-expanded', open ? 'true' : 'false');
      b.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
    });
    if (open) { var c = document.querySelector('.iux-drawer .iux-close'); if (c) setTimeout(function(){ c.focus(); }, 60); }
  }
  function focusBurger(){ var b = document.querySelector('.iux-burger'); if (b) b.focus(); }
  document.addEventListener('click', function(e){
    var t = e.target; if (!t || !t.closest) return;
    if (t.closest('.iux-burger')) { e.preventDefault(); setOpen(!isOpen()); return; }
    if (isOpen() && t.closest('[data-iux-close]')) {
      if (t.closest('.iux-close,.iux-scrim')) { e.preventDefault(); setOpen(false); focusBurger(); }
      else setOpen(false);
    }
  });
  document.addEventListener('keydown', function(e){
    if (e.key === 'Escape' && isOpen()) { setOpen(false); focusBurger(); }
  });
  window.addEventListener('resize', function(){ if (window.innerWidth > 1024 && isOpen()) setOpen(false); });
  /* 페이지 맨 아래에 닿으면, 화면 안에 있는데도 아직 재생되지 않은 등장(reveal) 애니메이션을 재생
     (푸터 마지막 줄이 스크롤 끝까지 내려도 보이지 않던 문제 보정) */
  function revealBottom(){
    var d = document.documentElement;
    if (window.scrollY + window.innerHeight < d.scrollHeight - 4 || !document.getAnimations) return;
    document.getAnimations().forEach(function(a){
      var t = a.effect && a.effect.target;
      if (a.playState === 'paused' && a.currentTime === 0 && t && t.getBoundingClientRect && t.getBoundingClientRect().top < window.innerHeight) a.play();
    });
  }
  window.addEventListener('scroll', revealBottom, { passive: true });
})();
/* 다른 페이지에서 #위치 로 들어왔을 때: 화면이 그려진 뒤 그 위치로 이동 */
(function(){
  var id = decodeURIComponent(location.hash.slice(1)), n = 0; if (!id) return;
  var t = setInterval(function(){
    var el = document.getElementById(id);
    if (el) { clearInterval(t); setTimeout(function(){ window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 64); }, 150); }
    else if (++n > 60) clearInterval(t);
  }, 50);
})();
