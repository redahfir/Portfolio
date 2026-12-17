/* ════════════════════════════════════════════════════════════
   mobile-detect.js — choisit l'interface au chargement :
   - téléphone (petit écran tactile) ou fenêtre < 900 px (iPad en portrait compris) :
     interface iOS (assets/ios.css + assets/ios.js) ;
   - sinon (ordinateur, iPad en paysage) : bureau macOS
     (assets/macos.css + assets/macos.js).
   Seuls les fichiers de l'interface choisie sont téléchargés.
   Script synchrone placé dans le <head> : document.write est
   volontaire, pour que la feuille de style bloque le rendu
   (pas de flash sans style).
════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  function detect() {
    var coarse = window.matchMedia && matchMedia('(pointer: coarse)').matches;
    var shortSide = Math.min(screen.width, screen.height);
    return window.innerWidth < 900 || (coarse && shortSide < 768);
  }

  var isMobile = detect();
  window.__IS_MOBILE__ = isMobile;

  if (isMobile) {
    document.documentElement.classList.add('is-ios');
    document.write('<link rel="stylesheet" href="assets/ios.css">');
  } else {
    document.write('<link rel="stylesheet" href="assets/macos.css">');
  }

  /* Appelé en bas de index.html, après icons.js */
  window.__loadUI = function () {
    if (isMobile) {
      document.write('<script src="assets/ios.js"><\/script>');
      document.write('<script>if (window.initIOS) window.initIOS();<\/script>');
    } else {
      document.write('<script src="assets/macos.js"><\/script>');
    }
  };

  /* Fenêtre redimensionnée au-delà du seuil (ordinateur) : on recharge
     pour basculer d'interface. */
  var t;
  window.addEventListener('resize', function () {
    clearTimeout(t);
    t = setTimeout(function () { if (detect() !== isMobile) location.reload(); }, 400);
  });
})();
