/* ════════════════════════════════════════════════════════════
   mobile-detect.js — sur téléphone (ou fenêtre < 768 px),
   charge l'interface iOS (assets/ios.css + assets/ios.js)
   à la place du bureau macOS.
════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  var isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent) || window.innerWidth < 768;
  if (!isMobile) return;

  document.documentElement.classList.add('is-ios');
  var css = document.createElement('link');
  css.rel = 'stylesheet';
  css.href = 'assets/ios.css';
  document.head.appendChild(css);

  function boot() {
    var s = document.createElement('script');
    s.src = 'assets/ios.js';
    s.onload = function () { if (window.initIOS) window.initIOS(); };
    document.body.appendChild(s);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
