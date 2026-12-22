/* ════════════════════════════════════════════════════════════
   macOS — bureau du portfolio de Reda Bouali
   Gestionnaire de fenêtres, barre de menus, Dock, Finder,
   Launchpad, Spotlight, Terminal, Réglages, Safari, Mail…
   Sur mobile, mobile-detect.js charge l'interface iOS à la place.
════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  var isMobile = window.__IS_MOBILE__ === true;
  if (isMobile) {
    ['boot', 'login'].forEach(function (id) { var e = document.getElementById(id); if (e) e.remove(); });
    return;
  }
  window.__MACOS__ = true;

  var I = window.MacIcons;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var root = document.documentElement;
  var store = {
    get: function (k, d) { try { var v = localStorage.getItem(k); return v === null ? d : v; } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };
  function h(html) { var t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function norm(s) { return String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function enc(p) { return p.split('/').map(encodeURIComponent).join('/'); }

  /* ══════════════════════════════════════════════════════════
     DONNÉES : profil, fichiers, applications
  ══════════════════════════════════════════════════════════ */
  var PROFILE = {
    name: 'Reda Bouali',
    email: '', /* lu depuis contact.html, pour n'avoir l'adresse qu'à un seul endroit */
    phone: '+33 6 52 22 41 27',
    linkedin: 'https://www.linkedin.com/in/redabouali/',
    github: 'https://github.com/redahfir'
  };
  var emailReady = fetch('contact.html').then(function (r) { return r.text(); }).then(function (t) {
    var m = t.match(/href="mailto:([^"?]+)/); if (m) PROFILE.email = m[1];
    return PROFILE.email;
  }).catch(function () { return ''; });

  var DOCS = {
    cv: { type: 'pdf', name: 'CV Reda Bouali.pdf', src: 'docs/CV REDA BOUALI.pdf', tag: '#FF3B30' },
    e5: { type: 'pdf', name: 'Tableau de synthèse E5.pdf', src: 'E5 - Tableau de synthèse.pdf', tag: '#0A84FF' },
    pix: { type: 'pdf', name: 'Certification Pix.pdf', src: 'docs/certification-pix-20260306.pdf', tag: '#34C759' },
    anssi: { type: 'pdf', name: 'Attestation ANSSI SecNumacadémie.pdf', src: 'mooc-anssi.pdf', tag: '#34C759' }
  };
  var PDF_ORDER = ['cv', 'e5', 'pix', 'anssi'];

  function img(path, name) { return { type: 'image', name: name || path.split('/').pop(), src: path }; }
  var ALBUMS = {
    opnsense: { name: 'OPNsense', items: [img('schema-reseau-ap.webp', 'Schéma réseau AP.png'), img('dhcp-relais.webp', 'Relais DHCP.png'), img('opnsense-interne.png', 'Console OPNsense.png'),
      img('opnsense/interne/dmz interne.webp', 'Interne — DMZ.png'), img('opnsense/interne/emp interne.webp', 'Interne — EMP.png'), img('opnsense/interne/inf interne.webp', 'Interne — INF.png'), img('opnsense/interne/srv interne.webp', 'Interne — SRV.png'),
      img('opnsense/externe/wan externe.webp', 'Externe — WAN.png'), img('opnsense/externe/dmz externe.webp', 'Externe — DMZ.png'), img('opnsense/externe/sansfil externe.webp', 'Externe — SANSFIL.png')] },
    glpi: { name: 'GLPI', items: [img('glpi/acceuil-glpi.webp', 'Accueil GLPI.png'), img('glpi/atm.webp', 'Ordinateurs.png'), img('glpi/caisse-candy.webp', 'Caisses et bornes.png'), img('glpi/deploy-glpi.bat.png', 'deploy-glpi.bat.png'), img('glpi/plugin-glpiinventory.webp', 'Plugin GLPI Inventory.png'), img('glpi/clickup tache.webp', 'Tâche ClickUp.jpeg')] },
    zabbix: { name: 'Zabbix', items: [img('zabbix/hotes-zabbix-supervisé.webp', 'Hôtes supervisés.png'), img('zabbix/deployzabbix.bat.png', 'deployzabbix.bat.png'), img('zabbix/script-pythonmysqlpart1.webp', 'Script Python MySQL 1.png'), img('zabbix/script-pythonmysqlpart2.webp', 'Script Python MySQL 2.png'), img('zabbix/installation clickup.webp', 'Installation (ClickUp).jpeg'), img('zabbix/configuration clickup.webp', 'Configuration (ClickUp).jpeg'), img('zabbix/deploiement clickup.webp', 'Déploiement (ClickUp).jpeg')] },
    aide: { name: 'Aide utilisateurs', items: [img('aide-utilisateurs/vncviewer.webp', 'VNC Viewer.png'), img('aide-utilisateurs/tache-assigné.webp', 'Tâche assignée.png'), img("aide-utilisateurs/clickup vue d'ensemble.webp", 'ClickUp — vue d’ensemble.png'), img('aide-utilisateurs/clickup caisse candy.webp', 'ClickUp — caisse Candy.jpeg'), img('aide-utilisateurs/clcikup imprimantes atm.webp', 'ClickUp — imprimantes ATM.jpeg'), img('aide-utilisateurs/clickup carte magritte.webp', 'ClickUp — carte Magritte.jpeg'), img('aide-utilisateurs/magritte carte.webp', 'Carte Magritte.jpeg'), img('aide-utilisateurs/caisseprobleme.webp', 'Caisse en panne.jpg'), img('aide-utilisateurs/caissecandyenmarche.webp', 'Caisse réparée.jpg')] },
    imagix: { name: 'Imagix', items: [img('imagix-aerial.webp', 'Imagix — vue aérienne.jpg'), img('imagix-building.webp', 'Imagix — bâtiment.jpg'), img('imagix-logo.jpg', 'Logo Imagix.jpg')] }
  };
  var ALBUM_ORDER = ['opnsense', 'glpi', 'zabbix', 'aide', 'imagix'];

  /* Applications. page = section du portfolio chargée dans la fenêtre. */
  var APPS = {
    finder: { name: 'Finder', icon: 'finder' },
    launchpad: { name: 'Launchpad', icon: 'launchpad', noRun: true },
    safari: { name: 'Safari', icon: 'safari', w: 1080, h: 700 },
    mail: { name: 'Mail', icon: 'mail', w: 660, h: 540 },
    about: { name: 'À propos', icon: 'contacts', page: 'about.html', kw: 'profil qui suis-je parcours formation cnam licence ia bts' },
    experiences: { name: 'Expériences', icon: 'calendar', page: 'experiences.html', kw: 'alternance resonances stage imagix parcours emploi' },
    skills: { name: 'Compétences', icon: 'skills', page: 'skills.html', kw: 'postgresql docker n8n reseau linux windows python cloud' },
    projects: { name: 'Projets', icon: 'projects', page: 'projects.html', kw: 'airtable postgresql n8n docker caddy tailscale clever cloud opnsense zabbix' },
    missions: { name: 'Missions', icon: 'missions', page: 'missions.html', kw: 'e5 bts opnsense glpi zabbix aide utilisateurs dhcp pare-feu' },
    certs: { name: 'Certifications', icon: 'certs', page: 'pix.html', kw: 'pix anssi secnumacademie mooc' },
    imagix: { name: 'Imagix', icon: 'imagix', page: 'imagix.html', kw: 'cinema mons tournai huy belgique stage entreprise' },
    loisirs: { name: 'Loisirs', icon: 'loisirs', page: 'loisirs.html', kw: 'loisirs jeux video gaming cyberpunk 2077 elden ring assassins creed ghost of tsushima boxe sport cinema films series game of thrones animes manga' },
    cv: { name: 'CV', icon: 'pdf', page: 'cv.html', kw: 'curriculum vitae telecharger' },
    contact: { name: 'Contact', icon: 'contact', page: 'contact.html', kw: 'email telephone linkedin adresse' },
    preview: { name: 'Aperçu', icon: 'preview', w: 820, h: 760 },
    photos: { name: 'Photos', icon: 'photos', w: 980, h: 660, kw: 'captures images galerie' },
    terminal: { name: 'Terminal', icon: 'terminal', w: 700, h: 440, multi: true, kw: 'shell console zsh' },
    settings: { name: 'Réglages Système', icon: 'settings', w: 760, h: 560, kw: 'apparence mode sombre fond ecran dock' },
    system: { name: 'À propos de ce Mac', icon: 'finder', hidden: true }
  };
  var DOCK = ['finder', 'launchpad', 'safari', 'mail', '|', 'about', 'experiences', 'skills', 'projects', 'missions', 'certs', 'imagix', 'loisirs', 'preview', 'photos', 'terminal', 'settings', '|', 'trash'];
  var LAUNCHPAD = ['about', 'experiences', 'skills', 'projects', 'missions', 'certs', 'imagix', 'loisirs', 'cv', 'contact', 'safari', 'mail', 'preview', 'photos', 'terminal', 'settings', 'finder'];
  var PAGE_TO_APP = {};
  Object.keys(APPS).forEach(function (k) { if (APPS[k].page) PAGE_TO_APP[APPS[k].page] = k; });

  /* Système de fichiers du Finder */
  function folder(name, key) { return { type: 'folder', name: name, key: key }; }
  function pageDoc(app) { return { type: 'page', name: APPS[app].name + '.html', app: app }; }
  var FS = {
    recents: { name: 'Récents', items: function () { return [DOCS.cv, pageDoc('experiences'), pageDoc('projects'), DOCS.e5, DOCS.pix, ALBUMS.zabbix.items[0], ALBUMS.glpi.items[0]]; } },
    applications: { name: 'Applications', items: function () { return Object.keys(APPS).filter(function (k) { return !APPS[k].hidden; }).sort(function (a, b) { return APPS[a].name.localeCompare(APPS[b].name, 'fr'); }).map(function (k) { return { type: 'app', app: k, name: APPS[k].name }; }); } },
    desktop: { name: 'Bureau', items: function () { return DESK_ITEMS.map(function (d) { return d.item; }); } },
    documents: { name: 'Documents', items: function () { return [folder('Portfolio', 'portfolio'), folder('Missions BTS', 'missionsfs'), folder('Imagix', 'imagixfs'), DOCS.cv, DOCS.e5, DOCS.pix, DOCS.anssi]; } },
    downloads: { name: 'Téléchargements', items: function () { return [DOCS.cv, DOCS.anssi]; } },
    home: { name: 'reda', items: function () { return [folder('Bureau', 'desktop'), folder('Documents', 'documents'), folder('Téléchargements', 'downloads'), folder('Images', 'pictures')]; } },
    pictures: { name: 'Images', items: function () { return ALBUM_ORDER.map(function (k) { return folder(ALBUMS[k].name, 'album:' + k); }); } },
    icloud: { name: 'iCloud Drive', items: function () { return [folder('Portfolio', 'portfolio'), folder('Documents', 'documents')]; } },
    hd: { name: 'Macintosh HD', items: function () { return [folder('Applications', 'applications'), folder('Utilisateurs', 'users'), folder('Bibliothèque', 'empty'), folder('Système', 'empty')]; } },
    users: { name: 'Utilisateurs', items: function () { return [folder('reda', 'home'), folder('Partagé', 'empty')]; } },
    portfolio: { name: 'Portfolio', items: function () { return ['about', 'experiences', 'skills', 'projects', 'missions', 'certs', 'imagix', 'loisirs', 'cv', 'contact'].map(pageDoc); } },
    missionsfs: { name: 'Missions BTS', items: function () { return [folder('OPNsense', 'album:opnsense'), folder('GLPI', 'album:glpi'), folder('Zabbix', 'album:zabbix'), folder('Aide utilisateurs', 'album:aide'), DOCS.e5, pageDoc('missions')]; } },
    imagixfs: { name: 'Imagix', items: function () { return ALBUMS.imagix.items.concat([pageDoc('imagix')]); } },
    trash: { name: 'Corbeille', items: function () { return []; } },
    empty: { name: 'Dossier', items: function () { return []; } },
    airdrop: { name: 'AirDrop', items: function () { return []; } }
  };
  ALBUM_ORDER.forEach(function (k) { FS['album:' + k] = { name: ALBUMS[k].name, items: function () { return ALBUMS[k].items; } }; });
  var TAGS = [['Rouge', '#FF3B30'], ['Orange', '#FF9500'], ['Jaune', '#FFCC00'], ['Vert', '#34C759'], ['Bleu', '#0A84FF'], ['Violet', '#AF52DE'], ['Gris', '#8E8E93']];

  function itemIcon(it, big) {
    if (it.type === 'folder') return I.icon('folder');
    if (it.type === 'pdf') return I.icon('pdf');
    if (it.type === 'image') return '<img' + (big ? ' class="thumb"' : '') + ' loading="lazy" src="' + enc(it.src) + '" alt="">';
    if (it.type === 'app') return I.icon(APPS[it.app].icon);
    if (it.type === 'page') return I.icon('html');
    if (it.type === 'disk') return I.icon('hd');
    return I.icon('folder');
  }
  function itemKind(it) {
    return { folder: 'Dossier', pdf: 'Document PDF', image: 'Image', app: 'Application', page: 'Page web HTML', disk: 'Volume' }[it.type] || 'Document';
  }
  function openItem(it, finderWin) {
    if (it.type === 'folder') { if (finderWin) finderGo(finderWin, it.key); else openFinder(it.key); return; }
    if (it.type === 'disk') { openFinder(it.key); return; }
    if (it.type === 'pdf') { openPreview(it); return; }
    if (it.type === 'image') { openImage(it); return; }
    if (it.type === 'app' || it.type === 'page') { openApp(it.app); return; }
  }

  /* ══════════════════════════════════════════════════════════
     APPARENCE : thème, accent, fond d'écran, Dock
  ══════════════════════════════════════════════════════════ */
  var mq = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  function effectiveTheme() {
    var m = store.get('mac-theme', 'light');
    if (m === 'auto') return mq && mq.matches ? 'dark' : 'light';
    return m;
  }
  function applyTheme() {
    var t = effectiveTheme();
    root.setAttribute('data-theme', t);
    store.set('theme', t);
    $$('iframe.win-frame').forEach(function (f) { try { f.contentDocument.documentElement.setAttribute('data-theme', t); } catch (e) {} });
    refreshWallpaper();
    $$('.cc-dark').forEach(function (e) { e.classList.toggle('cc-on', t === 'dark'); });
  }
  function setThemeMode(m) { store.set('mac-theme', m); applyTheme(); refreshSettings(); }
  if (mq && mq.addEventListener) mq.addEventListener('change', function () { if (store.get('mac-theme') === 'auto') applyTheme(); });
  function applyAccent() { root.setAttribute('data-accent', store.get('mac-accent', 'blue')); }

  var hillsSeq = 0;
  function hillsSVG(dark) {
    var c = dark
      ? { s1: '#0A1230', s2: '#2A2C68', s3: '#6B4D8F', sun: '#F7B7A3', h: ['#2E3D73', '#243461', '#1B2A52', '#142142', '#0D1733'], mist: '#8D8FC9' }
      : { s1: '#5AA9F0', s2: '#A9D3F5', s3: '#FCE2C4', sun: '#FFF4DE', h: ['#9CC3C9', '#6FA99A', '#4F9478', '#3B7F62', '#2A6A4E'], mist: '#ffffff' };
    var id = 'wp' + (++hillsSeq);
    return '<svg viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">' +
      '<defs><linearGradient id="' + id + 's" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + c.s1 + '"/><stop offset=".55" stop-color="' + c.s2 + '"/><stop offset="1" stop-color="' + c.s3 + '"/></linearGradient>' +
      '<radialGradient id="' + id + 'u" cx=".68" cy=".52" r=".35"><stop offset="0" stop-color="' + c.sun + '" stop-opacity=".95"/><stop offset="1" stop-color="' + c.sun + '" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="' + id + 'm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + c.mist + '" stop-opacity="0"/><stop offset="1" stop-color="' + c.mist + '" stop-opacity=".35"/></linearGradient></defs>' +
      '<rect width="1600" height="1000" fill="url(#' + id + 's)"/><rect width="1600" height="1000" fill="url(#' + id + 'u)"/>' +
      '<path d="M0 560 C180 500 330 470 520 520 C700 566 860 470 1040 455 C1220 440 1400 520 1600 490 V1000 H0Z" fill="' + c.h[0] + '"/>' +
      '<rect y="430" width="1600" height="220" fill="url(#' + id + 'm)"/>' +
      '<path d="M0 640 C220 580 420 600 600 640 C800 684 980 590 1180 580 C1360 572 1480 620 1600 610 V1000 H0Z" fill="' + c.h[1] + '"/>' +
      '<path d="M0 730 C160 690 360 670 560 712 C760 754 900 700 1100 690 C1300 680 1460 730 1600 720 V1000 H0Z" fill="' + c.h[2] + '"/>' +
      '<path d="M0 820 C240 770 440 790 640 820 C860 852 1060 780 1260 790 C1420 798 1520 830 1600 826 V1000 H0Z" fill="' + c.h[3] + '"/>' +
      '<path d="M0 910 C260 870 520 880 760 910 C1000 940 1240 880 1600 900 V1000 H0Z" fill="' + c.h[4] + '"/></svg>';
  }
  var WALLPAPERS = {
    hills: { name: 'Collines', render: function (dark) { return hillsSVG(dark); } },
    aurora: { name: 'Aurore', render: function () { return '<div class="wp-aurora"></div>'; } },
    graphite: { name: 'Graphite', render: function () { return '<div class="wp-graphite"></div>'; } }
  };
  function wallpaperHTML(key, dark) { return (WALLPAPERS[key] || WALLPAPERS.hills).render(dark); }
  function refreshWallpaper() {
    var wp = $('#wallpaper'); if (!wp) return;
    var key = store.get('mac-wallpaper', 'hills'), dark = effectiveTheme() === 'dark';
    var sig = key + (dark ? 'd' : 'l');
    if (wp.dataset.sig === sig) return;
    var first = !wp.dataset.sig;
    wp.dataset.sig = sig;
    var layer = h('<div class="wp-layer">' + wallpaperHTML(key, dark) + '</div>');
    wp.appendChild(layer);
    if (first) layer.classList.add('on');
    else requestAnimationFrame(function () { requestAnimationFrame(function () { layer.classList.add('on'); }); });
    setTimeout(function () { $$('.wp-layer', wp).forEach(function (l) { if (l !== layer) l.remove(); }); }, 900);
  }
  function applyDock() {
    root.style.setProperty('--dock-size', store.get('mac-dock-size', '50') + 'px');
    var dw = $('.dock-wrap'); if (dw) dw.classList.toggle('autohide', store.get('mac-dock-autohide', '0') === '1');
    var wg = $('.widgets'); if (wg) wg.classList.toggle('hidden', store.get('mac-widgets', '1') === '0');
    document.body.classList.toggle('no-blur', store.get('mac-reduce-transp', '0') === '1');
  }

  /* ══════════════════════════════════════════════════════════
     HORLOGE
  ══════════════════════════════════════════════════════════ */
  var JOURS = ['dim.', 'lun.', 'mar.', 'mer.', 'jeu.', 'ven.', 'sam.'];
  var JOURS_L = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
  var MOIS = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];
  var MOIS_L = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function tick() {
    var d = new Date();
    var c = $('#mb-clock'); if (c) c.textContent = JOURS[d.getDay()] + ' ' + d.getDate() + ' ' + MOIS[d.getMonth()] + '  ' + pad(d.getHours()) + ':' + pad(d.getMinutes());
    var lt = $('#lg-time'); if (lt) lt.textContent = d.getHours() + ':' + pad(d.getMinutes());
    var ld = $('#lg-date'); if (ld) ld.textContent = JOURS_L[d.getDay()] + ' ' + d.getDate() + ' ' + MOIS_L[d.getMonth()];
    $$('.wg-clock').forEach(function (w) {
      var s = d.getSeconds(), m = d.getMinutes() + s / 60, hh = (d.getHours() % 12) + m / 60;
      $('.h', w).style.transform = 'rotate(' + (hh * 30) + 'deg)';
      $('.m', w).style.transform = 'rotate(' + (m * 6) + 'deg)';
      $('.s', w).style.transform = 'rotate(' + (s * 6) + 'deg)';
    });
  }

  /* ══════════════════════════════════════════════════════════
     GESTIONNAIRE DE FENÊTRES
  ══════════════════════════════════════════════════════════ */
  var wins = [];
  var zTop = 100;
  var winSeq = 0;

  function deskRect() {
    var top = parseInt(getComputedStyle(root).getPropertyValue('--mb-h')) || 25;
    var dockH = store.get('mac-dock-autohide', '0') === '1' ? 6 : (parseInt(store.get('mac-dock-size', '50')) + 22);
    return { x: 0, y: top, w: window.innerWidth, h: window.innerHeight - top - dockH };
  }

  function createWindow(o) {
    var app = o.app, A = APPS[app];
    var dr = deskRect();
    var w = Math.min(o.w || A.w || 1040, dr.w - 40), hgt = Math.min(o.h || A.h || 700, dr.h - 16);
    var n = wins.length;
    var x = o.x != null ? o.x : Math.round((dr.w - w) / 2 + (n % 6) * 26 - 40);
    var y = o.y != null ? o.y : Math.round(dr.y + Math.max(8, (dr.h - hgt) / 2 - 20) + (n % 6) * 24);
    x = clamp(x, 0, Math.max(0, dr.w - w)); y = clamp(y, dr.y, Math.max(dr.y, dr.y + dr.h - hgt));

    var layout = o.layout || 'titlebar';
    var el = h('<div class="win opening ' + (layout === 'sidebar' ? 'has-sidebar ' : '') + (o.cls || '') + '" role="dialog"></div>');
    el.setAttribute('aria-label', o.title || A.name);
    el.style.cssText = 'left:' + x + 'px;top:' + y + 'px;width:' + w + 'px;height:' + hgt + 'px;';
    if (o.minW) el.style.minWidth = o.minW + 'px';
    if (o.minH) el.style.minHeight = o.minH + 'px';
    var traffic = '<div class="traffic">' +
      '<button class="tl close" aria-label="Fermer"><svg viewBox="0 0 8 8"><path d="M1.5 1.5l5 5M6.5 1.5l-5 5"/></svg></button>' +
      '<button class="tl min' + (o.noMin ? ' disabled' : '') + '" aria-label="Placer dans le Dock"><svg viewBox="0 0 8 8"><path d="M1.2 4h5.6"/></svg></button>' +
      '<button class="tl zoom' + (o.noZoom ? ' disabled' : '') + '" aria-label="Zoom"><svg viewBox="0 0 8 8"><path d="M2 2h3.2L2 5.2z M6 6H2.8L6 2.8z" style="fill:rgba(0,0,0,.6);stroke:none"/></svg></button></div>';

    var win = { id: ++winSeq, app: app, el: el, title: o.title || A.name, closed: false, minimized: false, hiddenApp: false, zoomed: false, data: {} };

    if (layout === 'sidebar') {
      el.innerHTML = traffic + '<div class="win-drag-strip"></div><div class="win-body"><div class="sidebar"></div><div class="win-main"><div class="win-toolbar"></div><div class="win-content"></div></div></div>';
      win.sidebar = $('.sidebar', el); win.toolbar = $('.win-toolbar', el);
    } else if (layout === 'unified') {
      el.innerHTML = '<div class="win-toolbar">' + traffic + '</div><div class="win-body"><div class="win-content"></div></div>';
      win.toolbar = $('.win-toolbar', el);
    } else {
      el.innerHTML = '<div class="win-titlebar">' + traffic + '<div class="win-title"></div></div><div class="win-body"><div class="win-content"></div></div>';
      win.titleEl = $('.win-title', el);
      win.titleEl.textContent = win.title;
    }
    win.content = $('.win-content', el);
    win.content.style.cssText = 'flex:1;display:flex;min-height:0;min-width:0;position:relative';
    if (!o.noResize) ['n', 's', 'e', 'w', 'ne', 'nw', 'se', 'sw'].forEach(function (d) { el.appendChild(h('<div class="rs rs-' + d + '" data-dir="' + d + '"></div>')); });
    el.appendChild(h('<div class="win-shield"></div>'));

    win.setTitle = function (t) { win.title = t; if (win.titleEl) win.titleEl.textContent = t; if (win.tbTitle) win.tbTitle.textContent = t; el.setAttribute('aria-label', t); if (el.classList.contains('active')) buildMenubar(); };

    $('.tl.close', el).addEventListener('click', function (e) { e.stopPropagation(); closeWin(win); });
    $('.tl.min', el).addEventListener('click', function (e) { e.stopPropagation(); if (!o.noMin) minimizeWin(win); });
    $('.tl.zoom', el).addEventListener('click', function (e) { e.stopPropagation(); if (!o.noZoom) zoomWin(win); });

    el.addEventListener('pointerdown', function (e) { if (!e.target.closest('.traffic')) focusWin(win); else if (!el.classList.contains('active')) focusWin(win); }, true);

    /* Déplacement par la barre de titre / d'outils */
    [win.titleEl ? $('.win-titlebar', el) : win.toolbar, $('.win-drag-strip', el)].filter(Boolean).forEach(function (hd) {
      hd.addEventListener('pointerdown', function (e) {
        if (e.button !== 0 || e.target.closest('button, input, textarea, a, select, label, .tb-seg, .traffic')) return;
        startDrag(win, e);
      });
      hd.addEventListener('dblclick', function (e) {
        if (e.target.closest('button, input, textarea, a, select, label, .traffic')) return;
        if (!o.noZoom) zoomWin(win);
      });
    });
    $$('.rs', el).forEach(function (r) { r.addEventListener('pointerdown', function (e) { startResize(win, e, r.dataset.dir); }); });

    el.addEventListener('animationend', function (e) { if (e.target === el) el.classList.remove('opening'); });
    $('#windows').appendChild(el);
    wins.push(win);
    focusWin(win);
    updateRunning();
    return win;
  }

  function startDrag(win, e) {
    var tgt = e.currentTarget;
    var sx = e.clientX, sy = e.clientY, ox = win.el.offsetLeft, oy = win.el.offsetTop;
    var top = deskRect().y, moved = false;
    tgt.setPointerCapture(e.pointerId);
    function mv(ev) {
      if (!moved) {
        if (Math.abs(ev.clientX - sx) + Math.abs(ev.clientY - sy) < 3) return;
        moved = true; document.body.classList.add('dragging');
        if (win.zoomed) { /* sortir du zoom en déplaçant, comme macOS */
          var r = win.prev, ratio = (sx - win.el.offsetLeft) / win.el.offsetWidth;
          win.zoomed = false; win.el.classList.remove('zoomed');
          win.el.style.width = r.w + 'px'; win.el.style.height = r.h + 'px';
          ox = Math.round(sx - r.w * ratio);
        }
      }
      win.el.style.left = (ox + ev.clientX - sx) + 'px';
      win.el.style.top = clamp(oy + ev.clientY - sy, top, window.innerHeight - 40) + 'px';
    }
    function up() { document.body.classList.remove('dragging'); tgt.removeEventListener('pointermove', mv); tgt.removeEventListener('pointerup', up); tgt.removeEventListener('pointercancel', up); }
    tgt.addEventListener('pointermove', mv); tgt.addEventListener('pointerup', up); tgt.addEventListener('pointercancel', up);
  }
  function startResize(win, e, dir) {
    e.preventDefault(); e.stopPropagation();
    var el = win.el, sx = e.clientX, sy = e.clientY;
    var r = { x: el.offsetLeft, y: el.offsetTop, w: el.offsetWidth, h: el.offsetHeight };
    var cs = getComputedStyle(el), minW = parseInt(cs.minWidth) || 320, minH = parseInt(cs.minHeight) || 200, top = deskRect().y;
    var tgt = e.currentTarget; tgt.setPointerCapture(e.pointerId);
    document.body.classList.add('resizing');
    function mv(ev) {
      var dx = ev.clientX - sx, dy = ev.clientY - sy, x = r.x, y = r.y, w = r.w, hh = r.h;
      if (dir.indexOf('e') > -1) w = Math.max(minW, r.w + dx);
      if (dir.indexOf('s') > -1) hh = Math.max(minH, r.h + dy);
      if (dir.indexOf('w') > -1) { w = Math.max(minW, r.w - dx); x = r.x + r.w - w; }
      if (dir.indexOf('n') > -1) { hh = Math.max(minH, r.h - dy); y = r.y + r.h - hh; if (y < top) { hh -= top - y; y = top; } }
      el.style.left = x + 'px'; el.style.top = y + 'px'; el.style.width = w + 'px'; el.style.height = hh + 'px';
    }
    function up() { document.body.classList.remove('resizing'); tgt.removeEventListener('pointermove', mv); tgt.removeEventListener('pointerup', up); }
    tgt.addEventListener('pointermove', mv); tgt.addEventListener('pointerup', up);
  }

  function visibleWins() { return wins.filter(function (w) { return !w.closed && !w.minimized && !w.hiddenApp; }); }
  function topWin() { var v = visibleWins(); v.sort(function (a, b) { return (+b.el.style.zIndex || 0) - (+a.el.style.zIndex || 0); }); return v[0] || null; }
  var activeApp = 'finder';
  function focusWin(win) {
    if (!win || win.closed) return;
    if (win.minimized || win.hiddenApp) { restoreWin(win); return; }
    if (+win.el.style.zIndex !== zTop) win.el.style.zIndex = ++zTop;
    var changed = !win.el.classList.contains('active');
    wins.forEach(function (w) { w.el.classList.toggle('active', w === win); });
    document.body.classList.add('app-focused');
    if (changed || activeApp !== win.app) { activeApp = win.app; buildMenubar(); }
    if (changed && win.onFocus) win.onFocus();
  }
  function focusDesktop() {
    var had = wins.some(function (w) { return w.el.classList.contains('active'); });
    wins.forEach(function (w) { w.el.classList.remove('active'); });
    document.body.classList.remove('app-focused');
    if (had || activeApp !== 'finder') { activeApp = 'finder'; buildMenubar(); }
  }
  function refocusTop() { var t = topWin(); if (t) focusWin(t); else focusDesktop(); }

  function closeWin(win) {
    if (!win || win.closed) return;
    win.closed = true;
    if (win.onClose) win.onClose();
    win.el.classList.remove('active');
    win.el.classList.add('closing');
    setTimeout(function () { win.el.remove(); }, 170);
    wins = wins.filter(function (w) { return w !== win; });
    updateRunning(); refocusTop();
  }
  function dockIconRect(app) {
    var d = $('.dock-item[data-app="' + app + '"]') || $('.dock-item[data-app="finder"]');
    return d.getBoundingClientRect();
  }
  function minimizeWin(win) {
    if (!win || win.minimized) return;
    var r = win.el.getBoundingClientRect(), d = dockIconRect(win.app);
    var dx = d.left + d.width / 2 - (r.left + r.width / 2), dy = d.top + d.height / 2 - (r.top + r.height / 2);
    win.el.classList.add('minimizing');
    win.el.style.transform = 'translate(' + dx + 'px,' + dy + 'px) scale(' + (d.width / r.width).toFixed(3) + ',' + (d.height / r.height).toFixed(3) + ')';
    win.el.style.opacity = '0';
    win.minimized = true;
    win.el.classList.remove('active');
    setTimeout(function () { if (win.minimized) win.el.classList.add('hidden'); win.el.classList.remove('minimizing'); }, 430);
    refocusTop(); updateRunning();
  }
  function restoreWin(win) {
    if (win.hiddenApp) { win.hiddenApp = false; win.el.classList.remove('hidden'); }
    if (win.minimized) {
      win.minimized = false;
      win.el.classList.remove('hidden');
      win.el.classList.add('restoring');
      void win.el.offsetWidth;
      win.el.style.transform = ''; win.el.style.opacity = '';
      setTimeout(function () { win.el.classList.remove('restoring'); }, 400);
    }
    focusWin(win);
  }
  function zoomWin(win) {
    if (!win) return;
    var el = win.el;
    el.classList.add('animate-geom');
    if (!win.zoomed) {
      win.prev = { x: el.offsetLeft, y: el.offsetTop, w: el.offsetWidth, h: el.offsetHeight };
      var d = deskRect();
      el.style.left = '0px'; el.style.top = d.y + 'px'; el.style.width = d.w + 'px'; el.style.height = d.h + 'px';
      win.zoomed = true; el.classList.add('zoomed');
    } else {
      var p = win.prev;
      el.style.left = p.x + 'px'; el.style.top = p.y + 'px'; el.style.width = p.w + 'px'; el.style.height = p.h + 'px';
      win.zoomed = false; el.classList.remove('zoomed');
    }
    setTimeout(function () { el.classList.remove('animate-geom'); }, 300);
  }
  function hideApp(app) {
    wins.forEach(function (w) { if (w.app === app) { w.hiddenApp = true; w.el.classList.add('hidden'); w.el.classList.remove('active'); } });
    refocusTop();
  }
  function hideOthers(app) { Object.keys(APPS).forEach(function (a) { if (a !== app) hideApp(a); }); var t = appWins(app).pop(); if (t) focusWin(t); }
  function showAll() { wins.forEach(function (w) { if (w.hiddenApp) { w.hiddenApp = false; w.el.classList.remove('hidden'); } }); refocusTop(); }
  function quitApp(app) { appWins(app).forEach(closeWin); }
  function quitAll() { wins.slice().forEach(closeWin); }
  function appWins(app) { return wins.filter(function (w) { return w.app === app && !w.closed; }); }

  /* ══════════════════════════════════════════════════════════
     OUVERTURE DES APPLICATIONS
  ══════════════════════════════════════════════════════════ */
  function openApp(app, arg) {
    closeLaunchpad(); closeSpotlight(); closeMenus();
    if (app === 'trash') { openFinder('trash'); return; }
    var A = APPS[app]; if (!A) return;
    if (app === 'launchpad') { toggleLaunchpad(); return; }
    if (app === 'finder') {
      var fw = appWins('finder').filter(function (w) { return w.kind === 'finder'; });
      if (fw.length && !arg) { restoreWin(fw[fw.length - 1]); return; }
      return openFinder(arg || 'recents');
    }
    var existing = appWins(app);
    if (existing.length && !A.multi) {
      var w = existing[existing.length - 1];
      restoreWin(w);
      if (arg && w.navigate) w.navigate(arg);
      return w;
    }
    bounce(app);
    if (A.page) return openPage(app, arg);
    if (app === 'safari') return openSafari(arg);
    if (app === 'mail') return openMail();
    if (app === 'preview') return openPreview(arg || DOCS.cv);
    if (app === 'photos') return openPhotos();
    if (app === 'terminal') return openTerminal();
    if (app === 'settings') return openSettings(arg);
    if (app === 'system') return openAboutMac();
  }
  function bounce(app) {
    var d = $('.dock-item[data-app="' + app + '"]');
    if (!d || d.classList.contains('running')) return;
    d.classList.remove('bounce'); void d.offsetWidth; d.classList.add('bounce');
    setTimeout(function () { d.classList.remove('bounce'); }, 1300);
  }

  /* Historique + interception des liens pour les fenêtres qui chargent une page */
  function wireFrame(win, frame, onUrl) {
    win.hist = []; win.hidx = -1; win.histNav = false;
    var bar = h('<div class="win-loading"></div>');
    frame.parentNode.appendChild(bar);
    var back = $('.nav-back', win.el), fwd = $('.nav-fwd', win.el);
    function upd() { if (back) back.disabled = win.hidx <= 0; if (fwd) fwd.disabled = win.hidx >= win.hist.length - 1; }
    if (back) back.addEventListener('click', function () { if (win.hidx > 0) { win.hidx--; win.histNav = true; load(win.hist[win.hidx]); upd(); } });
    if (fwd) fwd.addEventListener('click', function () { if (win.hidx < win.hist.length - 1) { win.hidx++; win.histNav = true; load(win.hist[win.hidx]); upd(); } });
    function load(u) { bar.style.opacity = '1'; bar.style.width = '70%'; frame.src = u; }
    win.load = load;
    frame.addEventListener('load', function () {
      bar.style.width = '100%'; setTimeout(function () { bar.style.opacity = '0'; bar.style.width = '0'; }, 300);
      var doc, loc;
      try { doc = frame.contentDocument; loc = frame.contentWindow.location; } catch (e) { return; }
      if (!doc || !loc || loc.href === 'about:blank') return;
      var page = decodeURIComponent(loc.pathname.split('/').pop() || 'index.html');
      if (page === 'index.html') { if (win.hidx >= 0) { win.histNav = true; load(win.hist[win.hidx]); } return; }
      var url = page + loc.search + loc.hash;
      if (win.histNav) win.histNav = false;
      else { win.hist = win.hist.slice(0, win.hidx + 1); win.hist.push(url); win.hidx = win.hist.length - 1; }
      upd();
      doc.documentElement.setAttribute('data-theme', effectiveTheme());
      doc.addEventListener('pointerdown', function () { focusWin(win); closeMenus(); hidePanels(); closeSpotlight(); }, true);
      doc.addEventListener('keydown', globalKeys, true);
      doc.addEventListener('click', function (e) { interceptLink(e, win); }, true);
      var t = (doc.title || '').split('|')[0].trim();
      if (onUrl) onUrl(page, t, url);
    });
  }
  function interceptLink(e, win) {
    var a = e.target.closest && e.target.closest('a[href]'); if (!a) return;
    var href = a.getAttribute('href');
    if (!href || href.charAt(0) === '#' || /^(mailto|tel|javascript):/i.test(href)) return;
    var u; try { u = new URL(href, a.ownerDocument.location.href); } catch (er) { return; }
    if (u.origin !== location.origin) { e.preventDefault(); window.open(u.href, '_blank', 'noopener'); return; }
    var file = decodeURIComponent(u.pathname.split('/').pop() || 'index.html');
    if (/\.pdf$/i.test(file)) {
      e.preventDefault();
      var known = PDF_ORDER.map(function (k) { return DOCS[k]; }).filter(function (d) { return d.src.split('/').pop() === file; })[0];
      openPreview(known || { type: 'pdf', name: file, src: decodeURIComponent(u.pathname).replace(/^.*?([^/]+\/)?([^/]+)$/, function (m, dir, f) { return (dir === 'docs/' ? dir : '') + f; }) });
      return;
    }
    if (/\.(png|jpe?g|gif|webp)$/i.test(file)) return;
    if (file === 'index.html') { e.preventDefault(); return; }
    var app = PAGE_TO_APP[file];
    if (app && app !== win.app && win.kind !== 'safari') { e.preventDefault(); openApp(app, u.hash ? file + u.hash : null); }
  }

  /* Fenêtre « section du portfolio » */
  function openPage(app, arg) {
    var A = APPS[app];
    var win = createWindow({ app: app, layout: 'unified', w: A.w || 1060, h: A.h || 720 });
    win.kind = 'page';
    win.toolbar.insertAdjacentHTML('beforeend',
      '<button class="tb-btn nav-back" aria-label="Précédent" disabled>' + I.pict('back', '') + '</button>' +
      '<button class="tb-btn nav-fwd" aria-label="Suivant" disabled>' + I.pict('fwd', '') + '</button>' +
      '<div class="tb-title"></div><div class="tb-spacer"></div>' +
      '<button class="tb-btn act-reload" aria-label="Recharger">' + I.pict('reload', '') + '</button>' +
      '<button class="tb-btn act-ext" aria-label="Ouvrir dans un onglet">' + I.pict('ext', '') + '</button>');
    win.tbTitle = $('.tb-title', win.toolbar); win.tbTitle.textContent = A.name;
    var frame = h('<iframe class="win-frame"></iframe>');
    frame.title = A.name;
    win.content.appendChild(frame);
    win.frame = frame;
    wireFrame(win, frame, function (page, t) { win.setTitle(t || A.name); });
    $('.act-reload', win.toolbar).addEventListener('click', function () { try { frame.contentWindow.location.reload(); } catch (e) {} });
    $('.act-ext', win.toolbar).addEventListener('click', function () { window.open(win.hist[win.hidx] || A.page, '_blank', 'noopener'); });
    win.navigate = function (p) { win.load(p); };
    win.load(arg || A.page);
    return win;
  }

  /* ── Finder ─────────────────────────────────────────────── */
  function openFinder(key) {
    var win = createWindow({ app: 'finder', layout: 'sidebar', w: 900, h: 540, minW: 560, minH: 300 });
    win.kind = 'finder';
    win.view = store.get('finder-view', 'icons');
    win.data.hist = []; win.data.hidx = -1;
    function sbi(k, label, p) { return '<div class="sb-item" data-key="' + k + '">' + I.pict(p) + '<span>' + label + '</span></div>'; }
    win.sidebar.innerHTML =
      '<div class="sb-section">Favoris</div>' + sbi('airdrop', 'AirDrop', 'airdrop') + sbi('recents', 'Récents', 'clock') + sbi('applications', 'Applications', 'apps') + sbi('desktop', 'Bureau', 'desktop') + sbi('documents', 'Documents', 'doc') + sbi('downloads', 'Téléchargements', 'download') + sbi('home', 'reda', 'home') +
      '<div class="sb-section">iCloud</div>' + sbi('icloud', 'iCloud Drive', 'cloud') +
      '<div class="sb-section">Emplacements</div>' + sbi('hd', 'Macintosh HD', 'hd') + sbi('trash', 'Corbeille', 'trash') +
      '<div class="sb-section">Tags</div>' + TAGS.map(function (t) { return '<div class="sb-item" data-tag="' + t[1] + '"><span class="tag" style="background:' + t[1] + '"></span><span>' + t[0] + '</span></div>'; }).join('');
    win.toolbar.innerHTML =
      '<button class="tb-btn nav-back" aria-label="Précédent">' + I.pict('back', '') + '</button>' +
      '<button class="tb-btn nav-fwd" aria-label="Suivant">' + I.pict('fwd', '') + '</button>' +
      '<div class="tb-title"></div><div class="tb-spacer"></div>' +
      '<div class="tb-seg"><button class="tb-btn v-icons" aria-label="Icônes">' + I.pict('grid', '') + '</button><button class="tb-btn v-list" aria-label="Liste">' + I.pict('list', '') + '</button></div>' +
      '<button class="tb-btn" aria-label="Partager">' + I.pict('share', '') + '</button>' +
      '<label class="tb-search">' + I.pict('search', '') + '<input type="text" placeholder="Rechercher" aria-label="Rechercher"></label>';
    win.tbTitle = $('.tb-title', win.toolbar);
    win.content.style.flexDirection = 'column';
    win.content.innerHTML = '<div class="fi-area" tabindex="0"></div><div class="win-pathbar"></div><div class="win-statusbar"></div>';
    win.area = $('.fi-area', win.content);

    $$('.sb-item', win.sidebar).forEach(function (s) {
      s.addEventListener('click', function () { if (s.dataset.key) finderGo(win, s.dataset.key); else finderTag(win, s.dataset.tag, s); });
    });
    $('.nav-back', win.toolbar).addEventListener('click', function () { if (win.data.hidx > 0) { win.data.hidx--; finderRender(win, win.data.hist[win.data.hidx]); } });
    $('.nav-fwd', win.toolbar).addEventListener('click', function () { if (win.data.hidx < win.data.hist.length - 1) { win.data.hidx++; finderRender(win, win.data.hist[win.data.hidx]); } });
    $('.v-icons', win.toolbar).addEventListener('click', function () { setFinderView(win, 'icons'); });
    $('.v-list', win.toolbar).addEventListener('click', function () { setFinderView(win, 'list'); });
    var search = $('.tb-search input', win.toolbar);
    search.addEventListener('input', function () { finderRender(win, win.key === 'tag' ? 'recents' : win.key, search.value); });
    win.area.addEventListener('pointerdown', function (e) { if (!e.target.closest('[data-idx]')) $$('.sel', win.area).forEach(function (x) { x.classList.remove('sel'); }); });
    win.area.addEventListener('keydown', function (e) {
      var items = $$('[data-idx]', win.area), cur = $('[data-idx].sel', win.area), i = items.indexOf(cur);
      if (e.key === 'Enter' && cur) { e.preventDefault(); openItem(win.items[+cur.dataset.idx], win); }
      if (['ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp'].indexOf(e.key) > -1 && items.length) {
        e.preventDefault();
        var step = (e.key === 'ArrowRight' || e.key === 'ArrowDown') ? 1 : -1;
        if (win.view === 'icons' && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) step *= Math.max(1, Math.floor(win.area.clientWidth / 100));
        var ni = clamp(i < 0 ? 0 : i + step, 0, items.length - 1);
        items.forEach(function (x) { x.classList.remove('sel'); }); items[ni].classList.add('sel'); items[ni].scrollIntoView({ block: 'nearest' });
      }
    });
    win.navigate = function (k) { finderGo(win, k); };
    finderGo(win, key || 'recents');
    return win;
  }
  function setFinderView(win, v) { if (!win) return; win.view = v; store.set('finder-view', v); finderRender(win, win.key === 'tag' ? 'recents' : win.key); }
  function finderGo(win, key) {
    if (!FS[key]) key = 'empty';
    win.data.hist = win.data.hist.slice(0, win.data.hidx + 1); win.data.hist.push(key); win.data.hidx = win.data.hist.length - 1;
    var s = $('.tb-search input', win.toolbar); if (s) s.value = '';
    finderRender(win, key);
  }
  function finderTag(win, color, sbEl) {
    win.key = 'tag'; win.items = PDF_ORDER.map(function (k) { return DOCS[k]; }).filter(function (d) { return d.tag === color; });
    $$('.sb-item', win.sidebar).forEach(function (x) { x.classList.toggle('sel', x === sbEl); });
    var name = TAGS.filter(function (t) { return t[1] === color; })[0][0];
    win.tbTitle.textContent = name; win.title = name;
    finderPaint(win);
  }
  function finderRender(win, key, q) {
    win.key = key;
    var F = FS[key];
    var items = F.items();
    if (q) { var nq = norm(q); items = allFiles().filter(function (it) { return norm(it.name).indexOf(nq) > -1; }); }
    win.items = items;
    $$('.sb-item', win.sidebar).forEach(function (x) { x.classList.toggle('sel', x.dataset.key === key && !q); });
    win.tbTitle.textContent = q ? 'Recherche : « ' + q + ' »' : F.name;
    win.title = F.name; win.el.setAttribute('aria-label', F.name);
    $('.nav-back', win.toolbar).disabled = win.data.hidx <= 0;
    $('.nav-fwd', win.toolbar).disabled = win.data.hidx >= win.data.hist.length - 1;
    $('.v-icons', win.toolbar).classList.toggle('on', win.view === 'icons');
    $('.v-list', win.toolbar).classList.toggle('on', win.view === 'list');
    finderPaint(win, key === 'airdrop' && !q ? 'airdrop' : null);
    if (win.el.classList.contains('active')) buildMenubar();
  }
  function finderPaint(win, special) {
    var items = win.items, area = win.area;
    $('.win-statusbar', win.content).textContent = items.length + (items.length > 1 ? ' éléments' : ' élément') + ', 412,7 Go disponibles';
    $('.win-pathbar', win.content).innerHTML = pathFor(win.key).map(function (p, i) { return (i ? '<span class="c">›</span> ' : '') + '<span>' + esc(p) + '</span>'; }).join(' ');
    if (special === 'airdrop') { area.innerHTML = '<div class="fi-empty">' + I.pict('airdrop', '') + '<div>AirDrop vous permet de partager instantanément avec les personnes à proximité.<br><small>Pour me contacter, utilisez plutôt Mail.</small></div></div>'; return; }
    if (!items.length) { area.innerHTML = '<div class="fi-empty">' + (win.key === 'trash' ? I.icon('trash') + '<div>La corbeille est vide</div>' : '<div>Aucun élément</div>') + '</div>'; return; }
    if (win.view === 'list') {
      area.innerHTML = '<table class="fi-list"><thead><tr><th style="width:62%">Nom</th><th>Type</th></tr></thead><tbody>' +
        items.map(function (it, i) { return '<tr data-idx="' + i + '"><td><span class="nm">' + itemIcon(it, false) + esc(it.name) + '</span></td><td>' + itemKind(it) + '</td></tr>'; }).join('') + '</tbody></table>';
    } else {
      area.innerHTML = '<div class="fi-grid">' + items.map(function (it, i) { return '<div class="fi-item" data-idx="' + i + '" title="' + esc(it.name) + '"><div class="ic">' + itemIcon(it, true) + '</div><div class="lbl">' + esc(it.name) + '</div></div>'; }).join('') + '</div>';
    }
    $$('[data-idx]', area).forEach(function (el) {
      el.addEventListener('pointerdown', function () { $$('.sel', area).forEach(function (x) { x.classList.remove('sel'); }); el.classList.add('sel'); });
      el.addEventListener('dblclick', function () { openItem(items[+el.dataset.idx], win); });
      el.addEventListener('contextmenu', function (e) {
        e.preventDefault(); e.stopPropagation();
        $$('.sel', area).forEach(function (x) { x.classList.remove('sel'); }); el.classList.add('sel');
        var it = items[+el.dataset.idx];
        showMenu(e.clientX, e.clientY, [
          { label: 'Ouvrir', action: function () { openItem(it, win); } },
          { sep: 1 }, { label: 'Lire les informations', action: function () { openInfo(it); } },
          { label: 'Coup d’œil sur « ' + it.name + ' »', disabled: it.type !== 'image' && it.type !== 'pdf', action: function () { openItem(it); } }
        ]);
      });
    });
  }
  function pathFor(key) {
    var U = ['Macintosh HD', 'Utilisateurs', 'reda'];
    var map = { recents: ['Récents'], applications: ['Macintosh HD', 'Applications'], desktop: U.concat('Bureau'), documents: U.concat('Documents'), downloads: U.concat('Téléchargements'), home: U, pictures: U.concat('Images'), icloud: ['iCloud Drive'], hd: ['Macintosh HD'], users: ['Macintosh HD', 'Utilisateurs'], portfolio: ['iCloud Drive', 'Portfolio'], missionsfs: U.concat('Documents', 'Missions BTS'), imagixfs: U.concat('Documents', 'Imagix'), trash: ['Corbeille'], airdrop: ['AirDrop'] };
    if (map[key]) return map[key];
    if (key && key.indexOf('album:') === 0) return key === 'album:imagix' ? U.concat('Images', 'Imagix') : U.concat('Documents', 'Missions BTS', FS[key].name);
    return [FS[key] ? FS[key].name : 'Tags'];
  }
  function allFiles() {
    var out = [], seen = {};
    function add(it) { var k = it.type + (it.src || it.app || it.key); if (!seen[k]) { seen[k] = 1; out.push(it); } }
    PDF_ORDER.forEach(function (k) { add(DOCS[k]); });
    ALBUM_ORDER.forEach(function (k) { ALBUMS[k].items.forEach(add); });
    FS.portfolio.items().forEach(add);
    FS.applications.items().forEach(add);
    return out;
  }

  /* Lire les informations */
  function openInfo(it) {
    var win = createWindow({ app: 'finder', w: 290, h: 340, noResize: true, noZoom: true, noMin: true, title: 'Infos sur ' + it.name });
    win.kind = 'info';
    win.content.innerHTML = '<div style="flex:1;padding:18px;display:flex;flex-direction:column;align-items:center;gap:10px;background:var(--win-bg-2);font-size:12px;text-align:center">' +
      '<div style="width:72px;height:72px;display:flex;align-items:center;justify-content:center">' + itemIcon(it, false).replace('<img', '<img style="width:72px;height:72px;object-fit:cover;border-radius:4px"') + '</div><b style="font-size:13px;word-break:break-word"></b>' +
      '<dl style="display:grid;grid-template-columns:auto 1fr;gap:5px 8px;text-align:left;margin-top:6px"><dt style="color:var(--text-2)">Type :</dt><dd>' + itemKind(it) + '</dd>' +
      (it.src ? '<dt style="color:var(--text-2)">Emplacement :</dt><dd style="word-break:break-all">' + esc(it.src) + '</dd>' : '') +
      '<dt style="color:var(--text-2)">Propriétaire :</dt><dd>Reda Bouali</dd></dl></div>';
    $('b', win.content).textContent = it.name;
    var sv = $('svg', win.content); if (sv) { sv.style.width = '72px'; sv.style.height = '72px'; }
  }

  /* ── Aperçu (PDF + images) ──────────────────────────────── */
  function openPreview(doc) {
    var ex = appWins('preview').filter(function (w) { return w.kind === 'pdf'; })[0];
    if (ex) { restoreWin(ex); ex.show(doc); return ex; }
    bounce('preview');
    var win = createWindow({ app: 'preview', layout: 'sidebar', w: 920, h: 780, minW: 520 });
    win.kind = 'pdf';
    win.sidebar.classList.add('pv-thumbs');
    win.sidebar.innerHTML = PDF_ORDER.map(function (k) { return '<div class="pv-thumb" data-k="' + k + '"><div class="p">' + I.icon('pdf') + '</div>' + esc(DOCS[k].name) + '</div>'; }).join('');
    win.toolbar.innerHTML = '<div class="tb-title"></div><div class="tb-spacer"></div>' +
      '<button class="tb-btn act-ext" aria-label="Ouvrir dans un onglet">' + I.pict('ext', '') + '</button>' +
      '<a class="tb-btn act-dl" aria-label="Télécharger" download>' + I.pict('download', '') + '</a>';
    win.tbTitle = $('.tb-title', win.toolbar);
    win.content.innerHTML = '<div class="pv-doc"><iframe title="Document PDF"></iframe></div>';
    var fr = $('iframe', win.content);
    win.show = function (d) {
      win.doc = d;
      fr.src = enc(d.src) + '#view=FitH';
      win.tbTitle.innerHTML = esc(d.name) + '<span class="tb-sub">Document PDF</span>';
      win.title = d.name; win.el.setAttribute('aria-label', d.name);
      $('.act-dl', win.toolbar).setAttribute('href', enc(d.src));
      $$('.pv-thumb', win.sidebar).forEach(function (t) { t.classList.toggle('sel', DOCS[t.dataset.k].src === d.src); });
      if (win.el.classList.contains('active')) buildMenubar();
    };
    $$('.pv-thumb', win.sidebar).forEach(function (t) { t.addEventListener('click', function () { win.show(DOCS[t.dataset.k]); }); });
    $('.act-ext', win.toolbar).addEventListener('click', function () { window.open(enc(win.doc.src), '_blank', 'noopener'); });
    win.show(doc);
    return win;
  }
  function openImage(it) {
    bounce('preview');
    var win = createWindow({ app: 'preview', layout: 'unified', w: 920, h: 660, title: it.name });
    win.kind = 'image';
    win.toolbar.insertAdjacentHTML('beforeend', '<div class="tb-title"></div><div class="tb-spacer"></div><button class="tb-btn act-ext" aria-label="Ouvrir dans un onglet">' + I.pict('ext', '') + '</button>');
    win.tbTitle = $('.tb-title', win.toolbar); win.tbTitle.textContent = it.name;
    win.content.innerHTML = '<div class="pv-doc"><img src="' + enc(it.src) + '" alt=""></div>';
    $('img', win.content).alt = it.name;
    $('.act-ext', win.toolbar).addEventListener('click', function () { window.open(enc(it.src), '_blank', 'noopener'); });
    return win;
  }

  /* ── Photos ─────────────────────────────────────────────── */
  function openPhotos() {
    var win = createWindow({ app: 'photos', layout: 'sidebar', w: 1000, h: 660, minW: 600 });
    win.kind = 'photos';
    win.sidebar.innerHTML = '<div class="sb-section">Photos</div><div class="sb-item" data-a="all">' + I.pict('photo') + '<span>Photothèque</span></div>' +
      '<div class="sb-section">Albums</div>' + ALBUM_ORDER.map(function (k) { return '<div class="sb-item" data-a="' + k + '">' + I.pict('folder') + '<span>' + ALBUMS[k].name + '</span></div>'; }).join('');
    win.toolbar.innerHTML = '<div class="tb-title"></div><div class="tb-spacer"></div><label class="tb-search">' + I.pict('search', '') + '<input type="text" placeholder="Rechercher" aria-label="Rechercher"></label>';
    win.tbTitle = $('.tb-title', win.toolbar);
    win.content.style.flexDirection = 'column';
    function show(a, q) {
      var list = a === 'all' ? ALBUM_ORDER.reduce(function (acc, k) { return acc.concat(ALBUMS[k].items); }, []) : ALBUMS[a].items;
      if (q) list = list.filter(function (x) { return norm(x.name).indexOf(norm(q)) > -1; });
      var name = a === 'all' ? 'Photothèque' : ALBUMS[a].name;
      $$('.sb-item', win.sidebar).forEach(function (s) { s.classList.toggle('sel', s.dataset.a === a); });
      win.tbTitle.textContent = name; win.title = name;
      win.content.innerHTML = '<div class="ph-head"><h2>' + esc(name) + '</h2><span>' + list.length + ' éléments · captures de mes missions et stages</span></div><div class="ph-grid">' +
        list.map(function (p, i) { return '<div class="ph" data-i="' + i + '"><img loading="lazy" src="' + enc(p.src) + '" alt=""></div>'; }).join('') + '</div>';
      $$('.ph', win.content).forEach(function (el) { el.addEventListener('click', function () { view(list, +el.dataset.i); }); });
    }
    function view(list, i) {
      var p = list[i];
      var v = h('<div class="ph-view"><div style="display:flex;align-items:center;gap:6px;padding:8px 12px;border-bottom:.5px solid var(--sep)"><button class="tb-btn bk" aria-label="Retour">' + I.pict('back', '') + '</button><b style="font-size:13px"></b><div class="tb-spacer"></div><button class="tb-btn pr" aria-label="Précédente">' + I.pict('back', '') + '</button><button class="tb-btn nx" aria-label="Suivante">' + I.pict('fwd', '') + '</button></div><div class="pv-doc"><img src="' + enc(p.src) + '" alt=""></div><div class="cap">' + (i + 1) + ' sur ' + list.length + '</div></div>');
      $('b', v).textContent = p.name;
      win.content.appendChild(v);
      $('.bk', v).addEventListener('click', function () { v.remove(); });
      $('.pr', v).addEventListener('click', function () { v.remove(); view(list, (i - 1 + list.length) % list.length); });
      $('.nx', v).addEventListener('click', function () { v.remove(); view(list, (i + 1) % list.length); });
    }
    var q = $('.tb-search input', win.toolbar), cur = 'all';
    $$('.sb-item', win.sidebar).forEach(function (s) { s.addEventListener('click', function () { cur = s.dataset.a; show(cur, q.value); }); });
    q.addEventListener('input', function () { show(cur, q.value); });
    show('all');
    return win;
  }

  /* ── Safari ─────────────────────────────────────────────── */
  var FAVS = [
    { t: 'À propos', u: 'about.html', c: 'linear-gradient(135deg,#C9A97E,#9C7A52)', l: 'RB' },
    { t: 'Projets', u: 'projects.html', c: 'linear-gradient(135deg,#3B7BF6,#1B3FA8)', l: '</>' },
    { t: 'Expériences', u: 'experiences.html', c: 'linear-gradient(135deg,#FF3B30,#C9302C)', l: '💼' },
    { t: 'Missions', u: 'missions.html', c: 'linear-gradient(135deg,#00C7BE,#007AFF)', l: '📋' },
    { t: 'LinkedIn', u: PROFILE.linkedin, c: '#0A66C2', l: 'in' },
    { t: 'GitHub', u: PROFILE.github, c: '#1f2328', l: 'GH' },
    { t: 'Cnam', u: 'https://www.cnam.fr', c: '#C1002A', l: 'C' },
    { t: 'Imagix', u: 'https://www.imagix.be', c: '#111', l: 'iX' },
    { t: 'SecNumacadémie', u: 'https://secnumacademie.gouv.fr', c: '#000091', l: '🛡' }
  ];
  function openSafari(arg) {
    var win = createWindow({ app: 'safari', layout: 'unified', w: 1100, h: 720 });
    win.kind = 'safari';
    win.toolbar.insertAdjacentHTML('beforeend',
      '<button class="tb-btn" aria-label="Barre latérale">' + I.pict('sidebar', '') + '</button>' +
      '<button class="tb-btn nav-back" aria-label="Précédent" disabled>' + I.pict('back', '') + '</button>' +
      '<button class="tb-btn nav-fwd" aria-label="Suivant" disabled>' + I.pict('fwd', '') + '</button>' +
      '<div class="saf-bar"><label class="saf-url"><svg viewBox="0 0 24 24"><path d="M7 10V7a5 5 0 0 1 10 0v3h1a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1zm2 0h6V7a3 3 0 0 0-6 0z"/></svg><input type="text" spellcheck="false" placeholder="Rechercher ou saisir un nom de site web" aria-label="Adresse"></label></div>' +
      '<button class="tb-btn act-ext" aria-label="Partager">' + I.pict('share', '') + '</button>' +
      '<button class="tb-btn act-home" aria-label="Nouvel onglet">' + I.pict('plus', '') + '</button>');
    var url = $('.saf-url input', win.toolbar);
    var start = h('<div class="saf-start"><h3>Favoris</h3><div class="saf-favs">' + FAVS.map(function (f, i) { return '<a class="saf-fav" href="#" data-i="' + i + '"><span class="t" style="background:' + f.c + '">' + esc(f.l) + '</span>' + esc(f.t) + '</a>'; }).join('') + '</div>' +
      '<h3>Rapport de confidentialité</h3><div class="saf-card">Ce portfolio est un site statique : <b>aucun traceur, aucun cookie publicitaire</b>. Les réglages (thème, fond d’écran, Dock) restent dans votre navigateur.</div></div>');
    var frame = h('<iframe class="win-frame hidden" title="Safari"></iframe>');
    win.content.appendChild(start); win.content.appendChild(frame);
    win.frame = frame;
    wireFrame(win, frame, function (page, t, u) { url.value = u; win.setTitle(t || 'Safari'); });
    function go(raw) {
      var v = (raw || '').trim(); if (!v) return;
      var page = v.replace(/^\.?\//, '').toLowerCase();
      var hit = Object.keys(PAGE_TO_APP).filter(function (p) { return p === page || p === page + '.html' || norm(APPS[PAGE_TO_APP[p]].name) === norm(v); })[0];
      if (hit) { start.classList.add('hidden'); frame.classList.remove('hidden'); win.load(hit); return; }
      if (/^https?:\/\//i.test(v) || /^[\w-]+(\.[\w-]+)+(\/.*)?$/.test(v)) { window.open(/^https?:/i.test(v) ? v : 'https://' + v, '_blank', 'noopener'); notify({ app: 'safari', title: 'Safari', text: 'Site ouvert dans un nouvel onglet de votre navigateur.' }); return; }
      window.open('https://duckduckgo.com/?q=' + encodeURIComponent(v), '_blank', 'noopener');
    }
    url.addEventListener('keydown', function (e) { if (e.key === 'Enter') { go(url.value); url.blur(); } });
    url.addEventListener('focus', function () { url.select(); });
    $$('.saf-fav', start).forEach(function (a) { a.addEventListener('click', function (e) { e.preventDefault(); go(FAVS[+a.dataset.i].u); }); });
    $('.act-home', win.toolbar).addEventListener('click', function () { frame.classList.add('hidden'); start.classList.remove('hidden'); url.value = ''; win.setTitle('Safari'); });
    $('.act-ext', win.toolbar).addEventListener('click', function () { if (!frame.classList.contains('hidden') && win.hist[win.hidx]) window.open(win.hist[win.hidx], '_blank', 'noopener'); });
    win.navigate = go;
    if (arg) go(arg);
    return win;
  }

  /* ── Mail ───────────────────────────────────────────────── */
  function openMail() {
    var win = createWindow({ app: 'mail', layout: 'unified', w: 680, h: 540, title: 'Nouveau message' });
    win.toolbar.insertAdjacentHTML('beforeend', '<div class="tb-title">Nouveau message</div><div class="tb-spacer"></div><button class="tb-btn act-send" aria-label="Envoyer" style="color:var(--accent)">' + I.pict('send', '') + '</button>');
    win.content.innerHTML = '<div class="mail-form">' +
      '<div class="mail-f"><label>À :</label><span class="chip m-to">' + esc(PROFILE.name) + '</span></div>' +
      '<div class="mail-f"><label>Objet :</label><input type="text" class="m-subj" placeholder="Prise de contact"></div>' +
      '<textarea class="m-body" placeholder="Bonjour Reda,"></textarea>' +
      '<div class="mail-foot"><span>📞 ' + esc(PROFILE.phone) + '</span><a href="' + PROFILE.linkedin + '" target="_blank" rel="noopener">LinkedIn ↗</a><a href="#" class="m-contact">Fiche contact</a><span style="margin-left:auto">« Envoyer » ouvre votre messagerie</span></div></div>';
    emailReady.then(function (m) { if (m) $('.m-to', win.content).textContent = PROFILE.name + ' <' + m + '>'; });
    $('.act-send', win.toolbar).addEventListener('click', function () {
      var s = $('.m-subj', win.content).value || 'Prise de contact', b = $('.m-body', win.content).value;
      emailReady.then(function (m) {
        if (!m) { openApp('contact'); return; }
        location.href = 'mailto:' + m + '?subject=' + encodeURIComponent(s) + '&body=' + encodeURIComponent(b);
      });
    });
    $('.m-contact', win.content).addEventListener('click', function (e) { e.preventDefault(); openApp('contact'); });
    setTimeout(function () { $('.m-subj', win.content).focus(); }, 250);
    return win;
  }

  /* ── À propos de ce Mac ─────────────────────────────────── */
  function openAboutMac() {
    var win = createWindow({ app: 'system', w: 300, h: 500, noResize: true, noZoom: true, title: '' });
    win.kind = 'about';
    $('.win-titlebar', win.el).style.cssText = 'background:var(--win-bg-2);border:0';
    win.content.innerHTML = '<div class="about-mac">' +
      '<svg class="mac-img" viewBox="0 0 160 104"><defs><linearGradient id="amscr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5AA9F0"/><stop offset=".6" stop-color="#6FA99A"/><stop offset="1" stop-color="#2A6A4E"/></linearGradient></defs>' +
      '<rect x="22" y="4" width="116" height="80" rx="6" fill="#1c1c1e"/><rect x="26" y="8" width="108" height="72" rx="2" fill="url(#amscr)"/><rect x="72" y="8" width="16" height="3" rx="1.5" fill="#1c1c1e"/>' +
      '<path d="M6 86 H154 L150 94 Q148 97 144 97 H16 Q12 97 10 94 Z" fill="#c9ccd2"/><rect x="66" y="86" width="28" height="3" rx="1.5" fill="#a5a9b0"/></svg>' +
      '<h1>Reda Bouali</h1><div class="ver">Portfolio · édition 2026</div>' +
      '<dl><dt>Poste</dt><dd>Alternant IT · Resonances</dd><dt>Formation</dt><dd>L3 Informatique IA · Cnam</dd><dt>Diplôme</dt><dd>BTS SIO SISR (2026)</dd><dt>Domaines</dt><dd>Cyber · Données · Cloud</dd><dt>Région</dt><dd>Hauts-de-France</dd><dt>macOS</dt><dd>Portfolio 26.2</dd></dl>' +
      '<button class="mac-btn btn more">Plus d’infos…</button><div class="legal">™ et © 2026 Reda Bouali.<br>Tous droits réservés.</div></div>';
    $('.more', win.content).addEventListener('click', function () { openApp('about'); });
    return win;
  }

  /* ── Terminal ───────────────────────────────────────────── */
  function openTerminal() {
    var win = createWindow({ app: 'terminal', w: 720, h: 450, cls: 'term-win', title: 'reda — -zsh — 80×24' });
    win.kind = 'terminal';
    var t = h('<div class="term"></div>');
    win.content.appendChild(t);
    var d = new Date();
    var hist = [], hi = 0;
    var host = 'reda@MacBook-Air';
    function prompt() { return '<span class="pr">' + host + ' ~ % </span>'; }
    var inp = h('<div class="in">' + prompt() + '<input type="text" spellcheck="false" autocomplete="off" aria-label="Commande"></div>');
    t.appendChild(inp);
    var input = $('input', inp);
    function line(html) { var l = document.createElement('div'); l.className = 'ln'; l.innerHTML = html; t.insertBefore(l, inp); }
    line('<span class="d">Last login: ' + ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][d.getDay()] + ' ' + ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][d.getMonth()] + ' ' + d.getDate() + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes()) + ':' + pad(d.getSeconds()) + ' on ttys000</span>');
    line('Tapez <span class="y">help</span> pour voir les commandes disponibles.');
    var CMDS = {
      help: function () {
        return [['whoami', 'qui suis-je'], ['about', 'mon parcours en bref'], ['experience', 'alternance et stages'], ['skills', 'compétences techniques'], ['projects', 'projets récents'], ['contact', 'mes coordonnées'], ['neofetch', 'infos système'], ['open <app>', 'ouvrir une app (cv, projets, missions…)'], ['ls', 'lister les fichiers'], ['cat <fichier>', 'lire un fichier'], ['theme dark|light', 'changer le thème'], ['clear', 'effacer l’écran'], ['exit', 'fermer le Terminal']]
          .map(function (c) { return '  <span class="g">' + esc(c[0]).padEnd(c[0].indexOf('<') > -1 ? 24 : 18) + '</span><span class="d">' + c[1] + '</span>'; }).join('\n');
      },
      whoami: function () { return 'reda — <span class="b">Reda Bouali</span>, alternant IT chez Resonances, L3 Informatique option IA au Cnam.'; },
      about: function () { return ['<span class="b">Reda Bouali</span>', '  • Alternant IT — Resonances (depuis sept. 2026)', '  • L3 Informatique option IA — Cnam Lille', '  • BTS SIO SISR obtenu (2026) — Lycée Henri Wallon, Valenciennes', '  • Objectif : cybersécurité &amp; IA'].join('\n'); },
      experience: function () { return ['<span class="m">2026 →</span> Alternant IT · Resonances — données, cloud, automatisation', '<span class="m">2026</span>   Stage · Imagix (Mons) — Zabbix, Python/MySQL, GLPI, n8n', '<span class="m">2025</span>   Stage · Imagix (Mons) — VLAN, pare-feu, DMZ, GLPI'].join('\n'); },
      skills: function () {
        var s = [['Données', 'PostgreSQL · Airtable · MySQL · benchmark'], ['Cloud/DevOps', 'Docker · Caddy · Tailscale · Clever Cloud · n8n'], ['Systèmes', 'Linux Debian/Ubuntu · Windows Server · AD · GPO'], ['Réseau', 'OPNsense · VLAN · DHCP · VPN · DMZ'], ['Supervision', 'Zabbix · GLPI'], ['Code', 'Python · Bash · PowerShell · HTML/CSS/JS']];
        return s.map(function (x) { return '  <span class="y">' + x[0].padEnd(13) + '</span>' + x[1]; }).join('\n');
      },
      projects: function () { return ['  <span class="g">●</span> Synchronisation Airtable → PostgreSQL (n8n)', '  <span class="g">●</span> Serveur Docker sécurisé (Caddy HTTPS, Tailscale)', '  <span class="g">●</span> PostgreSQL managé sur Clever Cloud', '  <span class="g">●</span> Comparatif &amp; benchmark de bases de données', '  <span class="g">●</span> Supervision Zabbix · GLPI · OPNsense (BTS)', '', '<span class="d">→ open projets</span>'].join('\n'); },
      contact: function () { return '  ✉  ' + esc(PROFILE.email || 'voir « open contact »') + '\n  ☎  ' + PROFILE.phone + '\n  in ' + PROFILE.linkedin; },
      neofetch: function () {
        var art = ['<span class="b">  ____  ____  </span>', '<span class="b"> |  _ \\| __ ) </span>', '<span class="b"> | |_) |  _ \\ </span>', '<span class="b"> |  _ &lt;| |_) |</span>', '<span class="b"> |_| \\_\\____/ </span>', '<span class="b">              </span>', '<span class="b">              </span>', '<span class="b">              </span>'];
        var info = ['<span class="g">reda</span>@<span class="g">MacBook-Air</span>', '-----------------', '<span class="y">OS</span>: macOS Portfolio 26.2', '<span class="y">Poste</span>: Alternant IT @ Resonances', '<span class="y">Études</span>: L3 Informatique IA (Cnam)', '<span class="y">Shell</span>: zsh 5.9', '<span class="y">Stack</span>: PostgreSQL, Docker, n8n, Python', '<span class="y">Uptime</span>: ' + Math.max(1, Math.floor(performance.now() / 60000)) + ' min'];
        return art.map(function (a, i) { return a + '   ' + (info[i] || ''); }).join('\n');
      },
      ls: function () { return '<span class="b">Bureau</span>  <span class="b">Documents</span>  <span class="b">Images</span>  <span class="b">Téléchargements</span>  CV_Reda_Bouali.pdf  projets.txt  competences.txt'; },
      pwd: function () { return '/Users/reda'; },
      date: function () { return esc(new Date().toString()); },
      uname: function (a) { return a === '-a' ? 'Darwin MacBook-Air 26.2.0 Darwin Kernel Version 26.2.0 arm64' : 'Darwin'; },
      echo: function (a) { return esc(a || ''); },
      clear: function () { $$('.ln', t).forEach(function (l) { l.remove(); }); return null; },
      exit: function () { setTimeout(function () { closeWin(win); }, 200); return '\n[Opération terminée]'; },
      sudo: function () { return '<span class="r">reda n’est pas dans le fichier sudoers. Cet incident sera signalé.</span>'; },
      theme: function (a) { if (a === 'dark' || a === 'light' || a === 'auto') { setThemeMode(a); return 'Thème : ' + a; } return 'usage : theme dark|light|auto'; },
      cat: function (a) {
        a = a || '';
        if (/projets/.test(a)) return CMDS.projects();
        if (/competences/.test(a)) return CMDS.skills();
        if (/cv/i.test(a)) { openPreview(DOCS.cv); return 'Ouverture de CV_Reda_Bouali.pdf dans Aperçu…'; }
        return 'cat: ' + esc(a) + ': No such file or directory';
      },
      open: function (a) {
        var q = norm(a || '').replace(/\.(app|html|pdf|txt)$/, '').trim();
        var alias = { cv: 'cv', cv_reda_bouali: 'preview', projets: 'projects', projects: 'projects', missions: 'missions', experiences: 'experiences', experience: 'experiences', competences: 'skills', skills: 'skills', contact: 'contact', about: 'about', 'a propos': 'about', imagix: 'imagix', loisirs: 'loisirs', jeux: 'loisirs', certifications: 'certs', safari: 'safari', mail: 'mail', photos: 'photos', finder: 'finder', reglages: 'settings', settings: 'settings', terminal: 'terminal', '.': 'finder' };
        var app = alias[q] || Object.keys(APPS).filter(function (k) { return norm(APPS[k].name) === q; })[0];
        if (!app) return 'The file /Users/reda/' + esc(a || '') + ' does not exist.';
        setTimeout(function () { openApp(app); }, 50); return null;
      }
    };
    CMDS.experiences = CMDS.experience; CMDS.competences = CMDS.skills; CMDS.projets = CMDS.projects; CMDS.cls = CMDS.clear;
    input.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') {
        var v = input.value; input.value = '';
        line(prompt() + esc(v));
        if (v.trim()) { hist.push(v); hi = hist.length; }
        var parts = v.trim().split(/\s+/), c = (parts.shift() || '').toLowerCase(), arg = parts.join(' ');
        if (c) { var out = CMDS.hasOwnProperty(c) ? CMDS[c](arg) : 'zsh: command not found: ' + esc(c); if (out != null) line(out); }
        t.scrollTop = t.scrollHeight;
      } else if (e.key === 'ArrowUp') { if (hi > 0) { hi--; input.value = hist[hi]; } e.preventDefault(); }
      else if (e.key === 'ArrowDown') { if (hi < hist.length - 1) { hi++; input.value = hist[hi]; } else { hi = hist.length; input.value = ''; } e.preventDefault(); }
      else if (e.key === 'Tab') { e.preventDefault(); var m = Object.keys(CMDS).filter(function (k) { return k.indexOf(input.value) === 0; }); if (m.length === 1) input.value = m[0] + ' '; }
      else if (e.key === 'l' && e.ctrlKey) { e.preventDefault(); CMDS.clear(); }
    });
    t.addEventListener('mouseup', function () { if (!String(window.getSelection())) input.focus(); });
    win.onFocus = function () { setTimeout(function () { input.focus(); }, 0); };
    setTimeout(function () { input.focus(); }, 200);
    return win;
  }

  /* ── Réglages Système ───────────────────────────────────── */
  var settingsWin = null;
  var ACCENTS = [['blue', '#007AFF', 'Bleu'], ['purple', '#A550A7', 'Violet'], ['pink', '#F74F9E', 'Rose'], ['red', '#FF5257', 'Rouge'], ['orange', '#F7821B', 'Orange'], ['yellow', '#FFC600', 'Jaune'], ['green', '#62BA46', 'Vert'], ['graphite', '#8C8C8C', 'Graphite']];
  function sbIco(bg, path) { return '<span class="sb-ico" style="background:' + bg + '"><svg viewBox="0 0 24 24">' + path + '</svg></span>'; }
  var SET_PANES = [
    ['general', 'Général', sbIco('#8E8E93', '<circle cx="12" cy="12" r="4"/><path d="M11 2h2v4h-2zM11 18h2v4h-2zM2 11h4v2H2zM18 11h4v2h-4z"/>')],
    ['appearance', 'Apparence', sbIco('#1d1d1f', '<path d="M12 3a9 9 0 1 0 0 18z"/><path d="M12 3a9 9 0 0 1 0 18z" fill-opacity=".45"/>')],
    ['wallpaper', 'Fond d’écran', sbIco('#32ADE6', '<path d="M3 17l5-6 4 4 3-3 6 5v2H3z"/><circle cx="16" cy="7" r="2"/>')],
    ['dock', 'Bureau et Dock', sbIco('#1d1d1f', '<rect x="3" y="15" width="18" height="5" rx="1.5"/><rect x="5" y="4" width="14" height="9" rx="1"/>')],
    ['privacy', 'Confidentialité et sécurité', sbIco('#0A84FF', '<path d="M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5z"/>')]
  ];
  function openSettings(pane) {
    var win = createWindow({ app: 'settings', layout: 'sidebar', w: 780, h: 580, minW: 640, minH: 420 });
    win.kind = 'settings';
    settingsWin = win; win.onClose = function () { settingsWin = null; };
    win.sidebar.innerHTML = '<label class="tb-search" style="width:100%;margin:2px 0 6px">' + I.pict('search', '') + '<input type="text" placeholder="Rechercher" aria-label="Rechercher"></label>' +
      '<div class="sb-user"><div class="av"><img src="assets/reda.jpg" alt=""></div><div><b>Reda Bouali</b><small>Profil</small></div></div>' +
      SET_PANES.map(function (p) { return '<div class="sb-item" data-p="' + p[0] + '">' + p[2] + '<span>' + p[1] + '</span></div>'; }).join('');
    win.toolbar.innerHTML = '<button class="tb-btn nav-back" disabled>' + I.pict('back', '') + '</button><button class="tb-btn nav-fwd" disabled>' + I.pict('fwd', '') + '</button><div class="tb-title"></div>';
    win.tbTitle = $('.tb-title', win.toolbar);
    win.content.innerHTML = '<div class="set-main"></div>';
    $$('.sb-item', win.sidebar).forEach(function (s) { s.addEventListener('click', function () { win.pane = s.dataset.p; renderSettings(); }); });
    $('.sb-user', win.sidebar).addEventListener('click', function () { win.pane = 'general'; renderSettings(); });
    var sq = $('input', win.sidebar);
    sq.addEventListener('input', function () { var q = norm(sq.value); $$('.sb-item', win.sidebar).forEach(function (s) { s.classList.toggle('hidden', !!q && norm(s.textContent).indexOf(q) < 0); }); });
    win.pane = pane || 'appearance';
    win.navigate = function (p) { win.pane = p; renderSettings(); };
    renderSettings();
    return win;
  }
  function refreshSettings() { if (settingsWin && !settingsWin.closed) renderSettings(); }
  function renderSettings() {
    var win = settingsWin; if (!win) return;
    var p = win.pane, m = $('.set-main', win.content), name = SET_PANES.filter(function (x) { return x[0] === p; })[0][1];
    win.tbTitle.textContent = name; win.title = name;
    $$('.sb-item', win.sidebar).forEach(function (s) { s.classList.toggle('sel', s.dataset.p === p); s.classList.toggle('focus', s.dataset.p === p); });
    var html = '';
    if (p === 'general') {
      html = '<div class="set-hero"><div class="av"><img src="assets/reda.jpg" alt=""></div><b>Reda Bouali</b><span>Alternant IT · L3 Informatique option IA</span></div>' +
        '<div class="set-group"><div class="set-row"><div class="k">Nom</div><div>Reda Bouali</div></div><div class="set-row"><div class="k">Poste</div><div>Alternant IT — Resonances</div></div><div class="set-row"><div class="k">Formation</div><div>L3 Informatique option IA — Cnam</div></div><div class="set-row"><div class="k">Diplôme</div><div>BTS SIO SISR (obtenu en 2026)</div></div><div class="set-row"><div class="k">Langues</div><div>Français, anglais (C1), arabe</div></div></div>' +
        '<div class="set-group"><div class="set-row"><div class="k">Mise à jour de logiciels<small>Portfolio 26.2 — décembre 2026</small></div><div style="color:var(--text-2)">À jour</div></div><div class="set-row"><div class="k">À propos de ce Mac</div><button class="mac-btn act-about">Ouvrir…</button></div></div>';
    } else if (p === 'appearance') {
      var mode = store.get('mac-theme', 'light'), acc = store.get('mac-accent', 'blue');
      html = '<div class="set-group"><div class="set-row"><div class="k">Apparence</div><div class="appearance-opts">' +
        [['light', 'Clair'], ['dark', 'Sombre'], ['auto', 'Automatique']].map(function (o) { return '<button class="ap-opt' + (mode === o[0] ? ' sel' : '') + '" data-m="' + o[0] + '"><span class="pv ' + o[0] + '"></span>' + o[1] + '</button>'; }).join('') + '</div></div>' +
        '<div class="set-row"><div class="k">Couleur d’accentuation</div><div class="accents">' + ACCENTS.map(function (a) { return '<button title="' + a[2] + '" aria-label="' + a[2] + '" data-a="' + a[0] + '" class="' + (acc === a[0] ? 'sel' : '') + '" style="background:' + a[1] + '"></button>'; }).join('') + '</div></div></div>' +
        '<div class="set-group"><div class="set-row"><div class="k">Réduire la transparence<small>Plus fluide sur les machines modestes</small></div><button class="switch' + (store.get('mac-reduce-transp', '0') === '1' ? ' on' : '') + '" data-sw="mac-reduce-transp" aria-label="Réduire la transparence"></button></div></div>';
    } else if (p === 'wallpaper') {
      var cur = store.get('mac-wallpaper', 'hills'), dark = effectiveTheme() === 'dark';
      html = '<div class="set-group"><div class="wp-opts">' + Object.keys(WALLPAPERS).map(function (k) { return '<button class="wp-opt' + (cur === k ? ' sel' : '') + '" data-w="' + k + '"><span class="pv">' + wallpaperHTML(k, dark) + '</span>' + WALLPAPERS[k].name + '</button>'; }).join('') + '</div></div>' +
        '<p style="font-size:11px;color:var(--text-2)">Le fond d’écran suit l’apparence claire ou sombre.</p>';
    } else if (p === 'dock') {
      html = '<h2>Dock</h2><div class="set-group">' +
        '<div class="set-row"><div class="k">Taille</div><input type="range" class="mac-range" min="36" max="72" value="' + store.get('mac-dock-size', '50') + '" data-r="mac-dock-size" aria-label="Taille du Dock"></div>' +
        '<div class="set-row"><div class="k">Agrandissement</div><button class="switch' + (store.get('mac-dock-magnify', '1') === '1' ? ' on' : '') + '" data-sw="mac-dock-magnify" aria-label="Agrandissement"></button></div>' +
        '<div class="set-row"><div class="k">Masquer/afficher automatiquement le Dock</div><button class="switch' + (store.get('mac-dock-autohide', '0') === '1' ? ' on' : '') + '" data-sw="mac-dock-autohide" aria-label="Masquer le Dock"></button></div></div>' +
        '<h2>Bureau et widgets</h2><div class="set-group"><div class="set-row"><div class="k">Afficher les widgets sur le bureau</div><button class="switch' + (store.get('mac-widgets', '1') === '1' ? ' on' : '') + '" data-sw="mac-widgets" aria-label="Widgets"></button></div>' +
        '<div class="set-row"><div class="k">Réorganiser les icônes du bureau</div><button class="mac-btn act-cleanup">Nettoyer</button></div></div>';
    } else if (p === 'privacy') {
      html = '<div class="set-group"><div class="set-row"><div class="k">Cookies et traceurs<small>Ce site n’utilise ni publicité ni mesure d’audience</small></div><div style="color:#34C759;font-weight:600">Aucun</div></div>' +
        '<div class="set-row"><div class="k">Données stockées<small>Thème, fond d’écran et réglages du Dock, dans votre navigateur uniquement</small></div><button class="mac-btn act-reset">Réinitialiser</button></div></div>';
    }
    m.innerHTML = html;
    $$('.ap-opt', m).forEach(function (b) { b.addEventListener('click', function () { setThemeMode(b.dataset.m); }); });
    $$('.accents button', m).forEach(function (b) { b.addEventListener('click', function () { store.set('mac-accent', b.dataset.a); applyAccent(); renderSettings(); }); });
    $$('.wp-opt', m).forEach(function (b) { b.addEventListener('click', function () { store.set('mac-wallpaper', b.dataset.w); refreshWallpaper(); renderSettings(); }); });
    $$('.switch', m).forEach(function (b) {
      b.addEventListener('click', function () {
        var k = b.dataset.sw, def = (k === 'mac-dock-magnify' || k === 'mac-widgets') ? '1' : '0';
        store.set(k, store.get(k, def) === '1' ? '0' : '1'); applyDock(); renderSettings();
      });
    });
    $$('.mac-range', m).forEach(function (r) { r.addEventListener('input', function () { store.set(r.dataset.r, r.value); applyDock(); }); });
    var ab = $('.act-about', m); if (ab) ab.addEventListener('click', function () { openApp('system'); });
    var cl = $('.act-cleanup', m); if (cl) cl.addEventListener('click', cleanupDesktop);
    var rs = $('.act-reset', m); if (rs) rs.addEventListener('click', function () {
      ['mac-theme', 'mac-accent', 'mac-wallpaper', 'mac-dock-size', 'mac-dock-magnify', 'mac-dock-autohide', 'mac-widgets', 'mac-reduce-transp', 'mac-desk-pos', 'finder-view'].forEach(function (k) { try { localStorage.removeItem(k); } catch (e) {} });
      applyAccent(); applyTheme(); applyDock(); cleanupDesktop(); renderSettings();
    });
  }

  /* ══════════════════════════════════════════════════════════
     MENUS
  ══════════════════════════════════════════════════════════ */
  var openMenuEl = null, openMenuBtn = null;
  function closeMenus() {
    if (openMenuBtn) { openMenuBtn.classList.remove('open'); openMenuBtn = null; }
    openMenuEl = null;
    $$('.menu').forEach(function (m) { m.remove(); });
    var dk = $('.dock'); if (dk) dk.classList.remove('menu-open');
  }
  function renderMenu(items, x, y) {
    var m = h('<div class="menu" role="menu"></div>');
    items.forEach(function (it) {
      if (!it) return;
      if (it.sep) { m.appendChild(h('<div class="menu-sep"></div>')); return; }
      if (it.search) {
        var s = h('<input class="menu-search" type="text" placeholder="Rechercher" aria-label="Rechercher dans l’aide">');
        s.addEventListener('keydown', function (e) { if (e.key === 'Enter') { var v = s.value; closeMenus(); openSpotlight(v); } });
        m.appendChild(s); setTimeout(function () { s.focus(); }, 30); return;
      }
      var el = h('<div class="menu-item' + (it.disabled ? ' disabled' : '') + '" role="menuitem">' + (it.checked ? '<span class="mi-check">✓</span>' : '') + '<span class="mi-label"></span>' + (it.short ? '<span class="mi-short">' + it.short + '</span>' : '') + (it.sub ? '<span class="mi-sub">▶</span>' : '') + '</div>');
      $('.mi-label', el).textContent = it.label;
      if (!it.disabled) el.addEventListener('click', function (e) { e.stopPropagation(); closeMenus(); if (it.action) it.action(); });
      m.appendChild(el);
    });
    document.body.appendChild(m);
    var r = m.getBoundingClientRect();
    m.style.left = clamp(x, 4, window.innerWidth - r.width - 4) + 'px';
    m.style.top = (y + r.height > window.innerHeight - 4 ? Math.max(4, y - r.height) : y) + 'px';
    return m;
  }
  function showMenu(x, y, items) { closeMenus(); hidePanels(); openMenuEl = renderMenu(items, x, y); }

  function windowMenuItems() {
    var t = topWin();
    var list = wins.map(function (w) { return { label: (w.title || APPS[w.app].name) + (w.minimized ? ' (dans le Dock)' : ''), checked: w === t, action: function () { restoreWin(w); } }; });
    return [
      { label: 'Placer dans le Dock', short: '⌘M', disabled: !t, action: function () { minimizeWin(t); } },
      { label: 'Zoom', disabled: !t, action: function () { zoomWin(t); } },
      { label: 'Centrer', disabled: !t, action: function () { var d = deskRect(); t.el.style.left = Math.round((d.w - t.el.offsetWidth) / 2) + 'px'; t.el.style.top = Math.round(d.y + (d.h - t.el.offsetHeight) / 2) + 'px'; } },
      { sep: 1 }, { label: 'Tout ramener au premier plan', action: showAll }
    ].concat(list.length ? [{ sep: 1 }].concat(list) : []);
  }
  function goItems() {
    return ['about', 'experiences', 'skills', 'projects', 'missions', 'certs', 'imagix', 'loisirs', 'cv', 'contact'].map(function (k) { return { label: APPS[k].name, action: function () { openApp(k); } }; });
  }
  function appleMenu() {
    return [
      { label: 'À propos de ce Mac', action: function () { openApp('system'); } },
      { sep: 1 },
      { label: 'Réglages Système…', action: function () { openApp('settings'); } },
      { label: 'App Store…', disabled: true },
      { sep: 1 },
      { label: 'Éléments récents', sub: 1, action: function () { openFinder('recents'); } },
      { sep: 1 },
      { label: 'Forcer à quitter…', short: '⌥⌘⎋', action: quitAll },
      { sep: 1 },
      { label: 'Suspendre', action: sleepScreen },
      { label: 'Redémarrer…', action: function () { quitAll(); boot(); } },
      { label: 'Éteindre…', action: shutdown },
      { sep: 1 },
      { label: 'Verrouiller l’écran', short: '⌃⌘Q', action: showLogin },
      { label: 'Fermer la session de Reda Bouali…', short: '⇧⌘Q', action: function () { quitAll(); showLogin(); } }
    ];
  }
  function menusFor(app) {
    var A = APPS[app] || APPS.finder, t = topWin(), tw = t && t.app === app ? t : null;
    var appName = app === 'system' ? 'Finder' : A.name;
    var first = [
      { label: 'À propos de ' + appName, action: function () { openApp('system'); } },
      { sep: 1 },
      { label: 'Réglages…', short: '⌘,', action: function () { openApp('settings'); } },
      { sep: 1 },
      { label: 'Masquer ' + appName, short: '⌘H', action: function () { hideApp(app); } },
      { label: 'Masquer les autres', short: '⌥⌘H', action: function () { hideOthers(app); } },
      { label: 'Tout afficher', action: showAll }
    ];
    if (app !== 'finder' && app !== 'system') first = first.concat([{ sep: 1 }, { label: 'Quitter ' + appName, short: '⌘Q', action: function () { quitApp(app); } }]);
    var edit = [{ label: 'Annuler', short: '⌘Z', disabled: true }, { label: 'Rétablir', short: '⇧⌘Z', disabled: true }, { sep: 1 }, { label: 'Couper', short: '⌘X', disabled: true }, { label: 'Copier', short: '⌘C', disabled: true }, { label: 'Coller', short: '⌘V', disabled: true },
      { label: 'Tout sélectionner', short: '⌘A', disabled: !(tw && tw.kind === 'finder'), action: function () { $$('[data-idx]', tw.area).forEach(function (x) { x.classList.add('sel'); }); } }, { sep: 1 }, { label: 'Émoji et symboles', short: 'fn E', disabled: true }];
    var help = [{ search: 1 }, { label: 'Aide du portfolio', action: function () { openApp('about'); } }, { label: 'Raccourcis clavier', action: shortcutsHelp }];
    var M = [{ title: appName, bold: true, items: first }];
    if (app === 'finder' || app === 'system') {
      var fw = tw && tw.kind === 'finder' ? tw : null;
      var go = function (k) { return function () { if (fw) finderGo(fw, k); else openFinder(k); }; };
      M.push({ title: 'Fichier', items: [
        { label: 'Nouvelle fenêtre Finder', short: '⌘N', action: function () { openFinder('recents'); } },
        { label: 'Nouveau dossier', short: '⇧⌘N', action: newFolder },
        { label: 'Ouvrir', short: '⌘O', disabled: !fw, action: function () { var s = $('[data-idx].sel', fw.area); if (s) openItem(fw.items[+s.dataset.idx], fw); } },
        { label: 'Fermer la fenêtre', short: '⌘W', disabled: !t, action: function () { closeWin(t); } },
        { sep: 1 }, { label: 'Lire les informations', short: '⌘I', disabled: !fw, action: function () { var s = $('[data-idx].sel', fw.area); if (s) openInfo(fw.items[+s.dataset.idx]); } }
      ] });
      M.push({ title: 'Édition', items: edit });
      M.push({ title: 'Présentation', items: [
        { label: 'Par icônes', short: '⌘1', checked: !!fw && fw.view === 'icons', disabled: !fw, action: function () { setFinderView(fw, 'icons'); } },
        { label: 'Par liste', short: '⌘2', checked: !!fw && fw.view === 'list', disabled: !fw, action: function () { setFinderView(fw, 'list'); } },
        { sep: 1 }, { label: 'Utiliser les piles', short: '⌃⌘0', disabled: true }, { label: 'Nettoyer', action: cleanupDesktop }, { sep: 1 },
        { label: 'Passer en plein écran', short: '⌃⌘F', disabled: !t, action: function () { zoomWin(t); } }
      ] });
      M.push({ title: 'Aller', items: [
        { label: 'Précédent', short: '⌘[', disabled: !fw, action: function () { $('.nav-back', fw.toolbar).click(); } },
        { label: 'Suivant', short: '⌘]', disabled: !fw, action: function () { $('.nav-fwd', fw.toolbar).click(); } },
        { sep: 1 },
        { label: 'Récents', short: '⇧⌘F', action: go('recents') }, { label: 'Documents', short: '⇧⌘O', action: go('documents') }, { label: 'Bureau', short: '⇧⌘D', action: go('desktop') },
        { label: 'Téléchargements', short: '⌥⌘L', action: go('downloads') }, { label: 'Départ', short: '⇧⌘H', action: go('home') }, { label: 'Ordinateur', short: '⇧⌘C', action: go('hd') },
        { label: 'AirDrop', short: '⇧⌘R', action: go('airdrop') }, { label: 'Applications', short: '⇧⌘A', action: go('applications') }, { label: 'iCloud Drive', short: '⇧⌘I', action: go('icloud') }
      ] });
    } else {
      var isPage = !!tw && !!tw.frame && !!tw.hist && tw.hidx >= 0;
      M.push({ title: 'Fichier', items: [
        { label: 'Nouvelle fenêtre', short: '⌘N', action: function () { openApp(app); } },
        { label: 'Ouvrir dans un nouvel onglet', disabled: !isPage, action: function () { window.open(tw.hist[tw.hidx], '_blank', 'noopener'); } },
        { label: 'Fermer la fenêtre', short: '⌘W', disabled: !tw, action: function () { closeWin(tw); } },
        { sep: 1 }, { label: 'Imprimer…', short: '⌘P', disabled: !isPage, action: function () { try { tw.frame.contentWindow.print(); } catch (e) {} } }
      ] });
      M.push({ title: 'Édition', items: edit });
      M.push({ title: 'Présentation', items: [
        { label: 'Recharger la page', short: '⌘R', disabled: !isPage, action: function () { try { tw.frame.contentWindow.location.reload(); } catch (e) {} } },
        { sep: 1 }, { label: 'Passer en plein écran', short: '⌃⌘F', disabled: !tw, action: function () { zoomWin(tw); } }
      ] });
      if (A.page || app === 'safari') M.push({ title: app === 'safari' ? 'Historique' : 'Aller', items: goItems() });
    }
    M.push({ title: 'Fenêtre', items: windowMenuItems() });
    M.push({ title: 'Aide', items: help });
    return M;
  }
  function buildMenubar() {
    var left = $('#mb-left'); if (!left) return;
    left.innerHTML = '';
    var apple = h('<div class="mb-item mb-apple" aria-label="Menu Apple" role="button">' + I.APPLE + '</div>');
    left.appendChild(apple);
    bindMenuTitle(apple, appleMenu);
    menusFor(activeApp).forEach(function (m, i) {
      var b = h('<div class="mb-item' + (m.bold ? ' mb-appname' : '') + '" role="button"></div>');
      b.textContent = m.title;
      left.appendChild(b);
      bindMenuTitle(b, function () { return menusFor(activeApp)[i].items; });
    });
  }
  function bindMenuTitle(btn, getItems) {
    function open() {
      closeMenus(); hidePanels(); closeSpotlight();
      var r = btn.getBoundingClientRect();
      openMenuBtn = btn; btn.classList.add('open');
      openMenuEl = renderMenu(getItems(), r.left, r.bottom + 1);
    }
    btn.addEventListener('pointerdown', function (e) { e.stopPropagation(); if (openMenuBtn === btn) closeMenus(); else open(); });
    btn.addEventListener('pointerenter', function () { if (openMenuBtn && openMenuBtn !== btn) open(); });
  }

  /* ══════════════════════════════════════════════════════════
     DOCK
  ══════════════════════════════════════════════════════════ */
  function buildDock() {
    var dock = $('.dock');
    dock.innerHTML = DOCK.map(function (k) {
      if (k === '|') return '<div class="dock-sep"></div>';
      var A = k === 'trash' ? { name: 'Corbeille', icon: 'trash' } : APPS[k];
      return '<div class="dock-item" data-app="' + k + '" role="button" tabindex="0" aria-label="' + esc(A.name) + '"><div class="ic">' + I.icon(A.icon) + '</div><span class="tip">' + esc(A.name) + '</span><i class="run"></i></div>';
    }).join('');
    $$('.dock-item', dock).forEach(function (it) {
      var app = it.dataset.app;
      function activate() {
        closeMenus(); hidePanels();
        if (app === 'trash') { openFinder('trash'); return; }
        if (app === 'launchpad') { toggleLaunchpad(); return; }
        var ws = appWins(app);
        if (!ws.length) { openApp(app); return; }
        var hiddenOnes = ws.filter(function (w) { return w.hiddenApp; });
        hiddenOnes.forEach(function (w) { w.hiddenApp = false; w.el.classList.remove('hidden'); });
        var vis = ws.filter(function (w) { return !w.minimized; });
        if (vis.length) { vis.sort(function (a, b) { return +b.el.style.zIndex - +a.el.style.zIndex; }); focusWin(vis[0]); }
        else restoreWin(ws[ws.length - 1]);
      }
      it.addEventListener('click', activate);
      it.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); activate(); } });
      it.addEventListener('contextmenu', function (e) {
        e.preventDefault();
        var r = it.getBoundingClientRect(), ws = appWins(app), A = APPS[app];
        var items = [];
        if (app === 'trash') items = [{ label: 'Ouvrir', action: function () { openFinder('trash'); } }, { label: 'Vider la corbeille', disabled: true }];
        else {
          ws.forEach(function (w) { items.push({ label: w.title || A.name, action: function () { restoreWin(w); } }); });
          if (ws.length) items.push({ sep: 1 });
          items.push({ label: 'Options', sub: 1, disabled: true });
          items.push({ label: 'Afficher dans le Finder', action: function () { openFinder('applications'); } });
          items.push({ sep: 1 });
          if (app === 'finder') items.push({ label: 'Nouvelle fenêtre Finder', action: function () { openFinder('recents'); } });
          else if (ws.length) items.push({ label: 'Masquer', action: function () { hideApp(app); } }, { label: 'Quitter', action: function () { quitApp(app); } });
          else items.push({ label: 'Ouvrir', action: function () { openApp(app); } });
        }
        closeMenus(); hidePanels();
        dock.classList.add('menu-open');
        openMenuEl = renderMenu(items, r.left + r.width / 2 - 100, r.top);
        var mr = openMenuEl.getBoundingClientRect();
        openMenuEl.style.top = (r.top - mr.height - 10) + 'px';
        openMenuEl.style.left = clamp(r.left + r.width / 2 - mr.width / 2, 4, window.innerWidth - mr.width - 4) + 'px';
      });
    });
    /* Agrandissement */
    dock.addEventListener('mousemove', function (e) {
      if (store.get('mac-dock-magnify', '1') !== '1') return;
      var base = parseInt(store.get('mac-dock-size', '50')), max = Math.min(base * 1.7, 92), range = base * 2.6;
      dock.classList.add('magnify-active');
      $$('.dock-item', dock).forEach(function (it) {
        var r = it.getBoundingClientRect(), c = r.left + r.width / 2, d = Math.abs(e.clientX - c);
        var s = d > range ? base : base + (max - base) * Math.cos((d / range) * Math.PI / 2);
        it.style.setProperty('--s', s.toFixed(1) + 'px');
      });
    });
    dock.addEventListener('mouseleave', function () {
      dock.classList.remove('magnify-active');
      $$('.dock-item', dock).forEach(function (it) { it.style.removeProperty('--s'); });
      var dw = $('.dock-wrap'); if (dw.classList.contains('autohide')) setTimeout(function () { if (!dw.matches(':hover') && !$('.dock.menu-open')) dw.classList.remove('reveal'); }, 500);
    });
    document.addEventListener('mousemove', function (e) {
      var dw = $('.dock-wrap'); if (!dw.classList.contains('autohide')) return;
      if (e.clientY > window.innerHeight - 6) dw.classList.add('reveal');
    });
  }
  function updateRunning() {
    $$('.dock-item').forEach(function (it) {
      var app = it.dataset.app;
      it.classList.toggle('running', app === 'finder' || (!!APPS[app] && !APPS[app].noRun && appWins(app).length > 0));
    });
  }

  /* ══════════════════════════════════════════════════════════
     BUREAU : icônes, sélection, menu contextuel, widgets
  ══════════════════════════════════════════════════════════ */
  var DESK_ITEMS = [
    { id: 'hd', item: { type: 'disk', name: 'Macintosh HD', key: 'hd' } },
    { id: 'cv', item: DOCS.cv },
    { id: 'portfolio', item: folder('Portfolio', 'portfolio') },
    { id: 'missions', item: folder('Missions BTS', 'missionsfs') } /* le tableau E5 est rangé dans ce dossier */
  ];
  var userFolders = 0;
  function deskDefaultPos(i) { var W = window.innerWidth; var perCol = Math.max(1, Math.floor((window.innerHeight - 140) / 104)); return { x: W - 104 - Math.floor(i / perCol) * 100, y: 14 + (i % perCol) * 104 }; }
  function buildDesktopIcons() {
    var d = $('#desktop-icons'); d.innerHTML = '';
    var pos = {}; try { pos = JSON.parse(store.get('mac-desk-pos', '{}')) || {}; } catch (e) {}
    DESK_ITEMS.forEach(function (di, i) {
      var p = pos[di.id] || deskDefaultPos(i);
      var x = clamp(p.x, 0, window.innerWidth - 90), y = clamp(p.y, 0, window.innerHeight - 160);
      var el = h('<div class="dsk-icon" data-id="' + di.id + '" tabindex="0" role="button"><div class="ic">' + itemIcon(di.item, false) + '</div><div class="lbl"></div></div>');
      $('.lbl', el).textContent = di.item.name;
      el.setAttribute('aria-label', di.item.name);
      el.style.left = x + 'px'; el.style.top = y + 'px';
      d.appendChild(el);
      el.addEventListener('pointerdown', function (e) {
        if (e.button !== 0) return;
        e.stopPropagation(); closeMenus(); hidePanels(); closeSpotlight(); focusDesktop();
        if (!el.classList.contains('selected') && !e.shiftKey && !e.metaKey) $$('.dsk-icon.selected').forEach(function (x) { x.classList.remove('selected'); });
        el.classList.add('selected');
        var sx = e.clientX, sy = e.clientY, orig = $$('.dsk-icon.selected').map(function (s) { return { el: s, x: s.offsetLeft, y: s.offsetTop }; }), moved = false;
        el.setPointerCapture(e.pointerId);
        function mv(ev) {
          if (!moved && Math.abs(ev.clientX - sx) + Math.abs(ev.clientY - sy) < 4) return;
          moved = true;
          orig.forEach(function (o) { o.el.style.left = (o.x + ev.clientX - sx) + 'px'; o.el.style.top = (o.y + ev.clientY - sy) + 'px'; });
        }
        function up() {
          el.removeEventListener('pointermove', mv); el.removeEventListener('pointerup', up);
          if (moved) { var P = {}; try { P = JSON.parse(store.get('mac-desk-pos', '{}')) || {}; } catch (er) {} $$('.dsk-icon').forEach(function (s) { P[s.dataset.id] = { x: s.offsetLeft, y: s.offsetTop }; }); store.set('mac-desk-pos', JSON.stringify(P)); }
        }
        el.addEventListener('pointermove', mv); el.addEventListener('pointerup', up);
      });
      el.addEventListener('dblclick', function () { openItem(di.item); });
      el.addEventListener('keydown', function (e) { if (e.key === 'Enter') openItem(di.item); });
      el.addEventListener('contextmenu', function (e) {
        e.preventDefault(); e.stopPropagation();
        $$('.dsk-icon.selected').forEach(function (x) { x.classList.remove('selected'); }); el.classList.add('selected');
        showMenu(e.clientX, e.clientY, [{ label: 'Ouvrir', action: function () { openItem(di.item); } }, { sep: 1 }, { label: 'Lire les informations', action: function () { openInfo(di.item); } }, { label: 'Renommer', disabled: true }, { sep: 1 }, { label: 'Placer dans la corbeille', disabled: true }]);
      });
    });
  }
  function cleanupDesktop() { try { localStorage.removeItem('mac-desk-pos'); } catch (e) {} buildDesktopIcons(); }
  function newFolder() {
    userFolders++;
    var id = 'nf' + userFolders;
    DESK_ITEMS.push({ id: id, item: folder(userFolders > 1 ? 'dossier sans titre ' + userFolders : 'dossier sans titre', 'empty') });
    buildDesktopIcons();
    var el = $('.dsk-icon[data-id="' + id + '"]'); if (el) el.classList.add('selected');
  }
  function bindDesktop() {
    var desk = $('#desktop'), rub = $('#rubber');
    desk.addEventListener('pointerdown', function (e) {
      if (e.target.closest('.dsk-icon, .widget, .win')) return;
      closeMenus(); hidePanels(); closeSpotlight(); focusDesktop();
      if (e.button !== 0) return;
      $$('.dsk-icon.selected').forEach(function (x) { x.classList.remove('selected'); });
      var dr = desk.getBoundingClientRect(), sx = e.clientX, sy = e.clientY;
      desk.setPointerCapture(e.pointerId);
      function mv(ev) {
        var x = Math.min(sx, ev.clientX), y = Math.min(sy, ev.clientY), w = Math.abs(ev.clientX - sx), hh = Math.abs(ev.clientY - sy);
        rub.style.cssText = 'display:block;left:' + (x - dr.left) + 'px;top:' + (y - dr.top) + 'px;width:' + w + 'px;height:' + hh + 'px';
        $$('.dsk-icon').forEach(function (ic) { var r = ic.getBoundingClientRect(); ic.classList.toggle('selected', r.right > x && r.left < x + w && r.bottom > y && r.top < y + hh); });
      }
      function up() { rub.style.display = 'none'; desk.removeEventListener('pointermove', mv); desk.removeEventListener('pointerup', up); }
      desk.addEventListener('pointermove', mv); desk.addEventListener('pointerup', up);
    });
    desk.addEventListener('contextmenu', function (e) {
      if (e.target.closest('.dsk-icon, .win')) return;
      e.preventDefault();
      showMenu(e.clientX, e.clientY, [
        { label: 'Nouveau dossier', action: newFolder },
        { sep: 1 }, { label: 'Lire les informations', action: function () { openInfo({ type: 'folder', name: 'Bureau', key: 'desktop' }); } },
        { sep: 1 }, { label: 'Changer le fond d’écran…', action: function () { openApp('settings', 'wallpaper'); } },
        { label: 'Modifier les widgets…', action: function () { openApp('settings', 'dock'); } },
        { sep: 1 }, { label: 'Utiliser les piles', disabled: true }, { label: 'Nettoyer', action: cleanupDesktop },
        { label: 'Afficher les options de présentation', disabled: true }
      ]);
    });
    $('#wg-profile').addEventListener('click', function () { openApp('about'); });
    $('#wg-cal').addEventListener('click', function () { openApp('experiences'); });
  }
  function buildCalendarWidget(el) {
    var d = new Date(), y = d.getFullYear(), m = d.getMonth();
    var first = (new Date(y, m, 1).getDay() + 6) % 7, days = new Date(y, m + 1, 0).getDate(), prevDays = new Date(y, m, 0).getDate();
    var cells = '';
    ['L', 'M', 'M', 'J', 'V', 'S', 'D'].forEach(function (x) { cells += '<b>' + x + '</b>'; });
    for (var i = 0; i < first; i++) cells += '<span class="dim">' + (prevDays - first + 1 + i) + '</span>';
    for (var k = 1; k <= days; k++) cells += '<span' + (k === d.getDate() ? ' class="today"' : '') + '>' + k + '</span>';
    var rest = (7 - (first + days) % 7) % 7; for (var j = 1; j <= rest; j++) cells += '<span class="dim">' + j + '</span>';
    el.innerHTML = '<div class="mon">' + MOIS_L[m] + '</div><div class="grid">' + cells + '</div>';
  }

  /* ══════════════════════════════════════════════════════════
     LAUNCHPAD / SPOTLIGHT / PANNEAUX / NOTIFICATIONS
  ══════════════════════════════════════════════════════════ */
  function buildLaunchpad() {
    var lp = $('#launchpad');
    lp.innerHTML = '<label class="lp-search">' + I.pict('search', '') + '<input type="text" placeholder="Rechercher" aria-label="Rechercher une app"></label><div class="lp-grid"></div><div class="lp-dots"><i></i></div>';
    var grid = $('.lp-grid', lp), q = $('input', lp);
    function paint() {
      var nq = norm(q.value);
      grid.innerHTML = LAUNCHPAD.filter(function (k) { return !nq || norm(APPS[k].name).indexOf(nq) > -1; }).map(function (k) { return '<div class="lp-app" data-app="' + k + '" role="button"><div class="ic">' + I.icon(APPS[k].icon) + '</div><div class="lbl">' + esc(APPS[k].name) + '</div></div>'; }).join('');
      $$('.lp-app', grid).forEach(function (a) { a.addEventListener('click', function (e) { e.stopPropagation(); closeLaunchpad(); openApp(a.dataset.app); }); });
    }
    q.addEventListener('input', paint);
    q.addEventListener('keydown', function (e) { if (e.key === 'Enter') { var f = $('.lp-app', grid); if (f) f.click(); } });
    lp.addEventListener('click', function (e) { if (!e.target.closest('.lp-app, .lp-search')) closeLaunchpad(); });
    paint();
  }
  function toggleLaunchpad() {
    var lp = $('#launchpad');
    if (lp.classList.contains('show')) { closeLaunchpad(); return; }
    closeMenus(); hidePanels(); closeSpotlight();
    lp.classList.add('show'); requestAnimationFrame(function () { lp.classList.add('visible'); });
    var q = $('input', lp); q.value = ''; q.dispatchEvent(new Event('input')); setTimeout(function () { q.focus(); }, 50);
  }
  function closeLaunchpad() { var lp = $('#launchpad'); if (!lp || !lp.classList.contains('show')) return; lp.classList.remove('visible'); setTimeout(function () { lp.classList.remove('show'); }, 220); }

  var spIdx = 0, spRes = [];
  function spIndex() {
    var out = [];
    Object.keys(APPS).forEach(function (k) { var A = APPS[k]; if (A.hidden) return; out.push({ g: A.page ? 'Portfolio' : 'Applications', name: A.name, kw: A.kw || '', icon: I.icon(A.icon), sub: A.page ? 'Section' : 'Application', run: function () { openApp(k); } }); });
    PDF_ORDER.forEach(function (k) { var d = DOCS[k]; out.push({ g: 'Documents', name: d.name, kw: 'pdf document', icon: I.icon('pdf'), sub: 'PDF', run: function () { openPreview(d); } }); });
    ALBUM_ORDER.forEach(function (k) { ALBUMS[k].items.forEach(function (p) { out.push({ g: 'Images', name: p.name, kw: ALBUMS[k].name, icon: '<img src="' + enc(p.src) + '" alt="" style="border-radius:4px;object-fit:cover">', sub: ALBUMS[k].name, run: function () { openImage(p); } }); }); });
    FAVS.filter(function (f) { return /^https?:/.test(f.u); }).forEach(function (f) { out.push({ g: 'Sites web', name: f.t, kw: f.u, icon: I.icon('safari'), sub: f.u.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, ''), run: function () { window.open(f.u, '_blank', 'noopener'); } }); });
    out.push({ g: 'Actions', name: 'Mode sombre', kw: 'theme dark apparence nuit clair', icon: I.icon('settings'), sub: 'Basculer', run: function () { setThemeMode(effectiveTheme() === 'dark' ? 'light' : 'dark'); } });
    out.push({ g: 'Actions', name: 'Verrouiller l’écran', kw: 'lock', icon: I.icon('settings'), sub: 'Système', run: showLogin });
    out.push({ g: 'Actions', name: 'Écrire un e-mail à Reda', kw: 'contact mail email message', icon: I.icon('mail'), sub: 'Mail', run: function () { openApp('mail'); } });
    return out;
  }
  function openSpotlight(text) {
    closeMenus(); hidePanels(); closeLaunchpad();
    var sp = $('#spotlight'); sp.classList.add('show');
    var inp = $('input', sp); inp.value = text || ''; spSearch(); setTimeout(function () { inp.focus(); inp.select(); }, 20);
  }
  function closeSpotlight() { var sp = $('#spotlight'); if (sp) sp.classList.remove('show'); }
  function spSearch() {
    var sp = $('#spotlight'), q = norm($('input', sp).value.trim()), box = $('.sp-results', sp);
    if (!q) { box.classList.remove('has'); box.innerHTML = ''; spRes = []; return; }
    spRes = spIndex().map(function (r) { var n = norm(r.name), k = norm(r.kw); var s = n.indexOf(q) === 0 ? 3 : n.indexOf(q) > -1 ? 2 : k.indexOf(q) > -1 ? 1 : 0; return { r: r, s: s }; }).filter(function (x) { return x.s; })
      .sort(function (a, b) { return b.s - a.s; }).slice(0, 14).map(function (x) { return x.r; });
    var groups = []; spRes.forEach(function (r) { if (groups.indexOf(r.g) < 0) groups.push(r.g); });
    spRes.sort(function (a, b) { return groups.indexOf(a.g) - groups.indexOf(b.g); });
    spIdx = 0;
    if (!spRes.length) { box.classList.add('has'); box.innerHTML = '<div class="sp-group">Aucun résultat. Essayez « projets », « postgresql » ou « cv ».</div>'; return; }
    var html = '', lastG = '';
    spRes.forEach(function (r, i) { if (r.g !== lastG) { html += '<div class="sp-group">' + esc(r.g) + '</div>'; lastG = r.g; } html += '<div class="sp-row' + (i === 0 ? ' active' : '') + '" data-i="' + i + '"><span class="ic">' + r.icon + '</span><span>' + esc(r.name) + '</span><span class="sub">' + esc(r.sub) + '</span></div>'; });
    box.innerHTML = html; box.classList.add('has');
    $$('.sp-row', box).forEach(function (row) {
      row.addEventListener('mouseenter', function () { spIdx = +row.dataset.i; spHl(); });
      row.addEventListener('click', function () { var r = spRes[+row.dataset.i]; closeSpotlight(); r.run(); });
    });
  }
  function spHl() { $$('#spotlight .sp-row').forEach(function (r) { r.classList.toggle('active', +r.dataset.i === spIdx); }); var a = $('#spotlight .sp-row.active'); if (a) a.scrollIntoView({ block: 'nearest' }); }
  function bindSpotlight() {
    var sp = $('#spotlight'), inp = $('input', sp);
    inp.addEventListener('input', spSearch);
    inp.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown') { e.preventDefault(); spIdx = Math.min(spIdx + 1, spRes.length - 1); spHl(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); spIdx = Math.max(spIdx - 1, 0); spHl(); }
      else if (e.key === 'Enter') { var r = spRes[spIdx]; if (r) { closeSpotlight(); r.run(); } }
      else if (e.key === 'Escape') closeSpotlight();
    });
    document.addEventListener('pointerdown', function (e) { if (sp.classList.contains('show') && !e.target.closest('#spotlight') && !e.target.closest('#sp-btn')) closeSpotlight(); });
  }

  function hidePanels() { $$('.panel.show').forEach(function (p) { p.classList.remove('show'); }); $$('[data-panel]').forEach(function (b) { b.classList.remove('open'); }); }
  function togglePanel(id, btn) { closeMenus(); closeSpotlight(); var p = $('#' + id); var on = !p.classList.contains('show'); hidePanels(); if (on) { p.classList.add('show'); btn.classList.add('open'); } }
  function bindControlCenter() {
    var cc = $('#cc');
    $$('[data-toggle]', cc).forEach(function (t) { t.addEventListener('click', function () { t.classList.toggle('cc-on'); var s = $('.cc-s', t); if (s && t.dataset.on) s.textContent = t.classList.contains('cc-on') ? t.dataset.on : t.dataset.off; }); });
    $('.cc-dark', cc).addEventListener('click', function () { setThemeMode(effectiveTheme() === 'dark' ? 'light' : 'dark'); });
    var br = $('#cc-bright'), vol = $('#cc-vol');
    function fill(r) { $('i', r.parentNode).style.width = Math.max(12, r.value) + '%'; }
    br.addEventListener('input', function () { fill(br); $('#brightness-veil').style.opacity = ((100 - br.value) / 100 * 0.7).toFixed(2); });
    vol.addEventListener('input', function () { fill(vol); });
    fill(br); fill(vol);
    document.addEventListener('pointerdown', function (e) { if (!e.target.closest('.panel') && !e.target.closest('[data-panel]')) hidePanels(); });
    $$('[data-panel]').forEach(function (b) { b.addEventListener('pointerdown', function (e) { e.stopPropagation(); togglePanel(b.dataset.panel, b); }); });
    /* Clavier : Entrée / Espace sur les icônes de la barre de menus */
    $$('[data-panel], #sp-btn').forEach(function (b) {
      b.addEventListener('keydown', function (e) {
        if (e.key !== 'Enter' && e.key !== ' ') return;
        e.preventDefault();
        b.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }));
      });
    });
  }
  var notifLog = [];
  function notify(o) {
    var A = APPS[o.app] || APPS.finder;
    var n = h('<div class="notif" role="status"><div class="ic">' + I.icon(A.icon) + '</div><div class="nb"><div class="nh"><span></span><small>maintenant</small></div><div class="nt"></div></div></div>');
    $('.nh span', n).textContent = o.title; $('.nt', n).textContent = o.text;
    notifLog.unshift(o);
    $('#banners').appendChild(n);
    function dismiss() { if (n.classList.contains('out')) return; n.classList.add('out'); setTimeout(function () { n.remove(); }, 360); }
    n.addEventListener('click', function () { if (o.open) openApp(o.open); dismiss(); });
    setTimeout(dismiss, o.ms || 6500);
    renderNC();
  }
  function renderNC() {
    var list = $('#nc-list'); if (!list) return;
    list.innerHTML = '';
    notifLog.forEach(function (o) {
      var A = APPS[o.app] || APPS.finder;
      var n = h('<div class="notif"><div class="ic">' + I.icon(A.icon) + '</div><div class="nb"><div class="nh"><span></span><small>aujourd’hui</small></div><div class="nt"></div></div></div>');
      $('.nh span', n).textContent = o.title; $('.nt', n).textContent = o.text;
      n.addEventListener('click', function () { hidePanels(); if (o.open) openApp(o.open); });
      list.appendChild(n);
    });
  }
  function shortcutsHelp() {
    notify({ app: 'finder', title: 'Raccourcis clavier', text: '⌘K ou Ctrl+Espace : Spotlight · F4 : Launchpad · Échap : fermer · Double-clic sur une barre de titre : zoom.', ms: 9000 });
  }

  /* ══════════════════════════════════════════════════════════
     DÉMARRAGE, CONNEXION, VEILLE, EXTINCTION
  ══════════════════════════════════════════════════════════ */
  function boot() {
    var b = $('#boot');
    b.style.display = 'flex'; b.classList.remove('off');
    var bar = $('.bar i', b), p = 0;
    bar.style.width = '0';
    var iv = setInterval(function () {
      p += 7 + Math.random() * 13; bar.style.width = Math.min(100, p) + '%';
      if (p >= 100) { clearInterval(iv); setTimeout(function () { showLogin(); b.classList.add('off'); setTimeout(function () { b.style.display = 'none'; }, 520); }, 250); }
    }, 110);
  }
  function showLogin() {
    closeMenus(); hidePanels(); closeLaunchpad(); closeSpotlight();
    var lg = $('#login');
    $('.lg-bg', lg).innerHTML = '<div>' + wallpaperHTML(store.get('mac-wallpaper', 'hills'), effectiveTheme() === 'dark') + '</div>';
    lg.style.display = 'flex';
    requestAnimationFrame(function () { lg.classList.remove('off'); });
    tick();
    var inp = $('input', lg); inp.value = '';
    setTimeout(function () { inp.focus(); }, 80);
  }
  var firstLogin = true;
  function doLogin() {
    var lg = $('#login');
    lg.classList.add('off');
    setTimeout(function () { lg.style.display = 'none'; }, 560);
    try { sessionStorage.setItem('mac-session', '1'); } catch (e) {}
    if (firstLogin) {
      firstLogin = false;
      setTimeout(function () { if (!appWins('about').length) openApp('about'); }, 450);
      setTimeout(function () { notify({ app: 'finder', title: 'Bienvenue', text: 'Explorez mon portfolio comme un vrai Mac : Dock, Finder, Launchpad, Spotlight (⌘K) et même le Terminal.', ms: 8000 }); }, 1200);
      setTimeout(function () { notify({ app: 'experiences', title: 'Expériences', text: 'Nouveau : alternant IT chez Resonances et L3 Informatique option IA au Cnam.', open: 'experiences', ms: 8000 }); }, 2600);
    }
  }
  function bindLogin() {
    var lg = $('#login'), inp = $('input', lg);
    inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') doLogin(); });
    $('.lg-pass button', lg).addEventListener('click', doLogin);
    $('.lg-av', lg).addEventListener('click', doLogin);
    $('.lg-av', lg).addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); doLogin(); } });
  }
  function sleepScreen() {
    var s = $('#shutdown'); s.textContent = ''; s.classList.add('show');
    setTimeout(function () {
      function wake() { s.classList.remove('show'); document.removeEventListener('pointerdown', wake); document.removeEventListener('keydown', wake); showLogin(); }
      document.addEventListener('pointerdown', wake); document.addEventListener('keydown', wake);
    }, 400);
  }
  function shutdown() {
    quitAll();
    var s = $('#shutdown'); s.textContent = ''; s.classList.add('show');
    setTimeout(function () { s.textContent = 'Cliquez pour rallumer'; }, 1200);
    setTimeout(function () {
      function on() { s.classList.remove('show'); document.removeEventListener('pointerdown', on); boot(); }
      document.addEventListener('pointerdown', on);
    }, 600);
  }

  /* ══════════════════════════════════════════════════════════
     CLAVIER
  ══════════════════════════════════════════════════════════ */
  function globalKeys(e) {
    var mod = e.metaKey || e.ctrlKey;
    if ((mod && (e.key === 'k' || e.key === 'K')) || (e.ctrlKey && e.code === 'Space') || (e.metaKey && e.code === 'Space')) { e.preventDefault(); openSpotlight(); return; }
    if (e.key === 'F4') { e.preventDefault(); toggleLaunchpad(); return; }
    if (e.key === 'Escape') { closeMenus(); hidePanels(); closeSpotlight(); closeLaunchpad(); }
  }
  document.addEventListener('keydown', globalKeys);

  /* ══════════════════════════════════════════════════════════
     INITIALISATION
  ══════════════════════════════════════════════════════════ */
  function init() {
    applyAccent(); applyTheme(); applyDock();
    buildDock(); buildMenubar(); buildDesktopIcons(); bindDesktop();
    buildCalendarWidget($('#wg-cal'));
    buildLaunchpad(); bindSpotlight(); bindControlCenter(); bindLogin();
    $('#sp-btn').addEventListener('pointerdown', function (e) { e.stopPropagation(); if ($('#spotlight').classList.contains('show')) closeSpotlight(); else openSpotlight(); });
    document.addEventListener('pointerdown', function (e) { if (!e.target.closest('.menu') && !e.target.closest('.mb-item')) closeMenus(); });
    window.addEventListener('resize', function () { buildDesktopIcons(); wins.forEach(function (w) { if (w.zoomed) { var d = deskRect(); w.el.style.width = d.w + 'px'; w.el.style.height = d.h + 'px'; } }); });
    tick(); setInterval(tick, 1000);

    var params = new URLSearchParams(location.search);
    var skip = params.has('skip');
    var session = false; try { session = sessionStorage.getItem('mac-session') === '1'; } catch (e) {}
    if (skip || session) {
      $('#boot').style.display = 'none'; $('#login').style.display = 'none';
      if (skip) firstLogin = false;
      doLogin();
    } else {
      $('#login').style.display = 'none';
      boot();
    }
    var o = params.get('open'); if (o && APPS[o]) setTimeout(function () { openApp(o); }, 300);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();

  window.MacOS = { openApp: openApp, notify: notify };
})();
