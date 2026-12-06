/* PHD shared floating jump menu. One file for all promo pages.
   Page needs only: <script src="/jump-menu.js" defer></script>
   Optional: an element with id="tutorials" (menu item hides itself if missing). */
(function () {
  if (window.__phdJump) return;
  window.__phdJump = true;

  var APP_URL = 'https://app.profilehubdossier.com';
  var thisScript = document.currentScript;

  var css =
    '.phd-jump{position:fixed;right:14px;bottom:calc(16px + env(safe-area-inset-bottom,0px));z-index:90;' +
    'font-family:var(--font-label,"IBM Plex Mono","Courier New",monospace);' +
    'opacity:0;visibility:hidden;transform:translateY(12px);pointer-events:none;' +
    'transition:opacity .2s ease,transform .2s ease,visibility .2s}' +
    '.phd-jump.is-shown{opacity:1;visibility:visible;transform:none;pointer-events:auto}' +
    '.phd-jump-btn{width:52px;height:52px;border-radius:50%;border:0;cursor:pointer;padding:0;' +
    'background:var(--burgundy,#7A2836);color:#fff;box-shadow:0 4px 14px rgba(36,31,43,.35);' +
    'display:flex;align-items:center;justify-content:center;-webkit-tap-highlight-color:transparent}' +
    '.phd-jump-btn svg{width:22px;height:22px;transition:transform .2s ease}' +
    '.phd-jump.is-open .phd-jump-btn svg{transform:rotate(180deg)}' +
    '.phd-jump-menu{position:absolute;right:0;bottom:62px;min-width:200px;margin:0;padding:6px;list-style:none;' +
    'background:var(--card,#FBF9F4);border:1px solid var(--line,#D8D0C2);border-radius:12px;' +
    'box-shadow:0 8px 24px rgba(36,31,43,.25);display:none}' +
    '.phd-jump.is-open .phd-jump-menu{display:block}' +
    '.phd-jump-menu a,.phd-jump-menu button{display:flex;align-items:center;width:100%;min-height:48px;padding:0 14px;' +
    'border:0;background:transparent;border-radius:8px;cursor:pointer;text-align:left;text-decoration:none;' +
    'font:600 .8rem/1 var(--font-label,"IBM Plex Mono","Courier New",monospace);letter-spacing:.04em;' +
    'text-transform:uppercase;color:var(--ink,#241F2B);-webkit-tap-highlight-color:transparent}' +
    '.phd-jump-menu a:active,.phd-jump-menu button:active{background:var(--paper-deep,#E3DDD1)}' +
    '.phd-jump-menu a:hover,.phd-jump-menu button:hover{background:var(--paper-deep,#E3DDD1)}' +
    '.phd-jump-menu .phd-app{color:var(--burgundy,#7A2836)}' +
    '@media (prefers-reduced-motion:reduce){.phd-jump,.phd-jump-btn svg{transition:none}}';

  var style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  var root = document.createElement('div');
  root.className = 'phd-jump';
  root.innerHTML =
    '<ul class="phd-jump-menu" id="phd-jump-menu" role="menu">' +
    '<li role="none" data-item="top"><button type="button" role="menuitem" data-go="top">Top</button></li>' +
    '<li role="none" data-item="tutorials"><button type="button" role="menuitem" data-go="tutorials">Tutorial videos</button></li>' +
    '<li role="none"><a role="menuitem" class="phd-app" href="' + APP_URL + '" target="_blank" rel="noopener">Open app</a></li>' +
    '</ul>' +
    '<button type="button" class="phd-jump-btn" aria-label="Quick menu" aria-haspopup="true" aria-expanded="false" aria-controls="phd-jump-menu">' +
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 15l6-6 6 6"/></svg>' +
    '</button>';
  document.body.appendChild(root);

  var btn = root.querySelector('.phd-jump-btn');
  var tutItem = root.querySelector('[data-item="tutorials"]');
  if (!document.getElementById('tutorials')) tutItem.style.display = 'none';
  if (thisScript && thisScript.hasAttribute('data-no-top')) {
    root.querySelector('[data-item="top"]').style.display = 'none';
  }

  function reduced() {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }
  function setOpen(open) {
    root.classList.toggle('is-open', open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  btn.addEventListener('click', function (e) {
    e.stopPropagation();
    setOpen(!root.classList.contains('is-open'));
  });

  root.addEventListener('click', function (e) {
    var t = e.target.closest('[data-go]');
    var link = e.target.closest('a');
    if (t) {
      var go = t.getAttribute('data-go');
      var behavior = reduced() ? 'auto' : 'smooth';
      if (go === 'top') {
        window.scrollTo({ top: 0, behavior: behavior });
      } else {
        var el = document.getElementById(go);
        if (el) el.scrollIntoView({ behavior: behavior, block: 'start' });
      }
      setOpen(false);
    } else if (link) {
      setOpen(false);
    }
  });

  document.addEventListener('click', function (e) {
    if (!root.contains(e.target)) setOpen(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && root.classList.contains('is-open')) {
      setOpen(false);
      btn.focus();
    }
  });

  var ticking = false;
  function update() {
    ticking = false;
    var show = (window.pageYOffset || document.documentElement.scrollTop) > window.innerHeight;
    root.classList.toggle('is-shown', show);
    if (!show) setOpen(false);
  }
  window.addEventListener('scroll', function () {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(update);
    }
  }, { passive: true });
  window.addEventListener('resize', update);
  update();
})();
