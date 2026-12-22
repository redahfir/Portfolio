/* ════════════════════════════════════════════════════════════
   iOS — interface mobile du portfolio de Reda Bouali
   Chargé par mobile-detect.js sur téléphone (ou fenêtre < 900 px).
   Écran verrouillé, écran d'accueil (pages, widgets, Dock),
   Spotlight, Centre de contrôle, menu d'appui long, et apps :
   pages du portfolio, Photos, Fichiers, Safari, Mail, Réglages.
════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  var I = window.MacIcons;
  var doc = document, root = doc.documentElement;
  var $ = function (s, r) { return (r || doc).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || doc).querySelectorAll(s)); };
  var store = {
    get: function (k, d) { try { var v = localStorage.getItem(k); return v === null ? d : v; } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };
  function h(html) { var t = doc.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function norm(s) { return String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); }
  function enc(p) { return p.split('/').map(encodeURIComponent).join('/'); }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  var isIPhone = /iPhone|iPod/.test(navigator.userAgent);
  var standalone = window.navigator.standalone === true || (window.matchMedia && matchMedia('(display-mode: standalone)').matches);

  /* Les pages chargées en iframe masquent leur barre de navigation (classe in-mac). */
  window.__MACOS__ = true;

  /* ── Données ──────────────────────────────────────────────── */
  var LINKS = {
    github: 'https://github.com/redahfir',
    linkedin: 'https://www.linkedin.com/in/redabouali/'
  };
  /* E-mail et téléphone : lus dans contact.html (seul endroit où ils sont écrits). */
  var PROFILE = { email: '', tel: '' };
  fetch('contact.html').then(function (r) { return r.text(); }).then(function (t) {
    var m = t.match(/href="mailto:([^"?]+)/); if (m) PROFILE.email = m[1];
    var p = t.match(/href="tel:([^"]+)"/); if (p) PROFILE.tel = p[1];
    refreshMail();
  }).catch(function () {});

  var DOCS = [
    { id: 'cv', name: 'CV Reda Bouali', src: 'docs/CV REDA BOUALI.pdf', info: 'Décembre 2026 · 1 page', tag: '#FF3B30' },
    { id: 'e5', name: 'Tableau de synthèse E5', src: 'E5 - Tableau de synthèse.pdf', info: 'BTS SIO SISR', tag: '#007AFF' },
    { id: 'pix', name: 'Certification Pix', src: 'docs/certification-pix-20260306.pdf', info: 'Mars 2026', tag: '#34C759' },
    { id: 'anssi', name: 'Attestation ANSSI SecNumacadémie', src: 'mooc-anssi.pdf', info: 'Mars 2025', tag: '#34C759' }
  ];
  function img(path, name) { return { src: path, name: name }; }
  var ALBUMS = [
    { id: 'opnsense', name: 'OPNsense', items: [img('schema-reseau-ap.webp', 'Schéma réseau AP'), img('dhcp-relais.webp', 'Relais DHCP'), img('opnsense-interne.png', 'Console OPNsense'),
      img('opnsense/interne/dmz interne.webp', 'Interne — DMZ'), img('opnsense/interne/emp interne.webp', 'Interne — EMP'), img('opnsense/interne/inf interne.webp', 'Interne — INF'), img('opnsense/interne/srv interne.webp', 'Interne — SRV'),
      img('opnsense/externe/wan externe.webp', 'Externe — WAN'), img('opnsense/externe/dmz externe.webp', 'Externe — DMZ'), img('opnsense/externe/sansfil externe.webp', 'Externe — SANSFIL')] },
    { id: 'glpi', name: 'GLPI', items: [img('glpi/acceuil-glpi.webp', 'Accueil GLPI'), img('glpi/atm.webp', 'Ordinateurs'), img('glpi/caisse-candy.webp', 'Caisses et bornes'), img('glpi/deploy-glpi.bat.png', 'deploy-glpi.bat'), img('glpi/plugin-glpiinventory.webp', 'Plugin GLPI Inventory'), img('glpi/clickup tache.webp', 'Tâche ClickUp')] },
    { id: 'zabbix', name: 'Zabbix', items: [img('zabbix/hotes-zabbix-supervisé.webp', 'Hôtes supervisés'), img('zabbix/deployzabbix.bat.png', 'deployzabbix.bat'), img('zabbix/script-pythonmysqlpart1.webp', 'Script Python MySQL 1'), img('zabbix/script-pythonmysqlpart2.webp', 'Script Python MySQL 2'), img('zabbix/installation clickup.webp', 'Installation (ClickUp)'), img('zabbix/configuration clickup.webp', 'Configuration (ClickUp)'), img('zabbix/deploiement clickup.webp', 'Déploiement (ClickUp)')] },
    { id: 'aide', name: 'Aide utilisateurs', items: [img('aide-utilisateurs/vncviewer.webp', 'VNC Viewer'), img('aide-utilisateurs/tache-assigné.webp', 'Tâche assignée'), img("aide-utilisateurs/clickup vue d'ensemble.webp", 'ClickUp — vue d’ensemble'), img('aide-utilisateurs/clickup caisse candy.webp', 'ClickUp — caisse Candy'), img('aide-utilisateurs/clcikup imprimantes atm.webp', 'ClickUp — imprimantes ATM'), img('aide-utilisateurs/clickup carte magritte.webp', 'ClickUp — carte Magritte'), img('aide-utilisateurs/magritte carte.webp', 'Carte Magritte'), img('aide-utilisateurs/caisseprobleme.webp', 'Caisse en panne'), img('aide-utilisateurs/caissecandyenmarche.webp', 'Caisse réparée')] },
    { id: 'imagix', name: 'Imagix', items: [img('imagix-aerial.webp', 'Imagix — vue aérienne'), img('imagix-building.webp', 'Imagix — bâtiment'), img('imagix-logo.jpg', 'Logo Imagix')] }
  ];

  var APPS = {
    about: { name: 'À propos', icon: 'contacts', page: 'about.html', kw: 'profil qui suis-je parcours formation cnam licence ia bts reda bouali' },
    experiences: { name: 'Expériences', icon: 'calendar', page: 'experiences.html', kw: 'alternance resonances stage imagix parcours emploi' },
    skills: { name: 'Compétences', icon: 'skills', page: 'skills.html', kw: 'postgresql docker n8n reseau linux windows python cloud' },
    projects: { name: 'Projets', icon: 'projects', page: 'projects.html', kw: 'airtable postgresql n8n docker caddy tailscale clever cloud opnsense zabbix' },
    missions: { name: 'Missions', icon: 'missions', page: 'missions.html', kw: 'e5 bts opnsense glpi zabbix aide utilisateurs dhcp pare-feu' },
    certs: { name: 'Certifications', icon: 'certs', page: 'pix.html', kw: 'pix anssi secnumacademie mooc' },
    imagix: { name: 'Imagix', icon: 'imagix', page: 'imagix.html', kw: 'cinema mons tournai huy belgique stage entreprise' },
    loisirs: { name: 'Loisirs', icon: 'loisirs', page: 'loisirs.html', kw: 'loisirs jeux video gaming cyberpunk 2077 elden ring assassins creed ghost of tsushima boxe sport cinema films series game of thrones animes manga' },
    cv: { name: 'CV', icon: 'cvdoc', page: 'cv.html', kw: 'curriculum vitae telecharger pdf' },
    contact: { name: 'Contact', icon: 'contact', page: 'contact.html', kw: 'email telephone linkedin adresse appeler' },
    photos: { name: 'Photos', icon: 'photos', kw: 'images captures albums opnsense glpi zabbix' },
    files: { name: 'Fichiers', icon: 'files', kw: 'documents pdf cv e5 attestation' },
    safari: { name: 'Safari', icon: 'safari', kw: 'web navigateur github linkedin' },
    mail: { name: 'Mail', icon: 'mail', kw: 'ecrire message email contacter' },
    settings: { name: 'Réglages', icon: 'settings', kw: 'apparence sombre clair fond ecran informations' }
  };
  var PAGES = [
    ['experiences', 'skills', 'projects', 'missions', 'certs', 'imagix', 'cv', 'files'],
    ['loisirs', 'contact', 'settings']
  ];
  var DOCK = ['about', 'safari', 'mail', 'photos'];
  var TOPICS = [
    { t: 'Alternance chez Resonances', s: 'Expériences', app: 'experiences' },
    { t: 'L3 Informatique option IA — Cnam', s: 'À propos', app: 'about' },
    { t: 'BTS SIO SISR — diplôme obtenu', s: 'À propos', app: 'about' },
    { t: 'Airtable → PostgreSQL avec n8n', s: 'Projets', app: 'projects' },
    { t: 'Serveur Docker sécurisé (Caddy, Tailscale)', s: 'Projets', app: 'projects' },
    { t: 'Supervision Zabbix et GLPI', s: 'Missions', app: 'missions' },
    { t: 'Pare-feu OPNsense', s: 'Missions', app: 'missions' },
    { t: 'Stages chez Imagix (Belgique)', s: 'Imagix', app: 'imagix' },
    { t: 'Jeux vidéo, boxe, séries et animés', s: 'Loisirs', app: 'loisirs' }
  ];

  /* ── Icônes ───────────────────────────────────────────────── */
  var EXTRA = {
    files: '<svg viewBox="0 0 100 100"><rect width="100" height="100" fill="#fff"/><path d="M14 30q0-6 6-6h20l6 6h34q6 0 6 6v36q0 6-6 6H20q-6 0-6-6z" fill="#1E8EF5"/><path d="M14 40q0-5 5-5h62q5 0 5 5v32q0 6-6 6H20q-6 0-6-6z" fill="#4FB0FF"/></svg>',
    cvdoc: '<svg viewBox="0 0 100 100"><defs><linearGradient id="cvg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FF8A3D"/><stop offset="1" stop-color="#F0530F"/></linearGradient></defs><rect width="100" height="100" fill="url(#cvg)"/><path d="M28 16h32l14 14v52q0 3-3 3H28q-3 0-3-3V19q0-3 3-3z" fill="#fff"/><path d="M60 16v14h14" fill="#FFE1CF"/><circle cx="42" cy="38" r="7" fill="#F0530F"/><path d="M31 56q0-9 11-9t11 9z" fill="#F0530F"/><rect x="31" y="62" width="34" height="4" rx="2" fill="#FFC3A0"/><rect x="31" y="70" width="26" height="4" rx="2" fill="#FFC3A0"/></svg>'
  };
  function icon(name) {
    if (name === 'imagix') return '<img src="imagix-icon-clean.png" alt="" style="background:#111">';
    if (EXTRA[name]) return EXTRA[name];
    return I.icon(name).replace('viewBox="0 0 100 100"', 'viewBox="8 8 84 84" preserveAspectRatio="xMidYMid slice"');
  }
  var G = {
    chevL: '<svg viewBox="0 0 12 20"><path d="M10 2 2 10l8 8"/></svg>',
    chevR: '<svg class="chev" viewBox="0 0 8 14"><path d="M1.5 1.5 7 7l-5.5 5.5"/></svg>',
    check: '<svg class="check" viewBox="0 0 16 16"><path d="M2 8.5 6 12.5 14 3.5"/></svg>',
    share: '<svg viewBox="0 0 24 24"><path d="M12 3v12M8 7l4-4 4 4M6 11H5v10h14V11h-1"/></svg>',
    search: '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>',
    plane: '<svg viewBox="0 0 24 24"><path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z"/></svg>',
    cell: '<svg viewBox="0 0 24 24"><path d="M5 20v-3M10 20v-7M15 20v-11M20 20V5" stroke-width="2.8"/></svg>',
    wifi: '<svg viewBox="0 0 24 24"><path d="M2.5 9a14 14 0 0 1 19 0M6 12.5a9 9 0 0 1 12 0M9.3 16a4.3 4.3 0 0 1 5.4 0"/><circle cx="12" cy="19.3" r=".9"/></svg>',
    bt: '<svg viewBox="0 0 24 24"><path d="M7 7l10 10-5 4V3l5 4L7 17"/></svg>',
    rot: '<svg viewBox="0 0 24 24"><rect x="9" y="10.5" width="6" height="5" rx="1"/><path d="M10.5 10.5V9a1.5 1.5 0 0 1 3 0v1.5"/><path d="M20 12a8 8 0 1 1-2.6-5.9M20 3.5v4h-4"/></svg>',
    dark: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><path class="f" d="M12 4a8 8 0 0 1 0 16z"/></svg>',
    sun: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
    vol: '<svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/></svg>',
    torch: '<svg viewBox="0 0 24 24"><path d="M8 2h8v4l-2 4v11a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1V10L8 6z"/><path d="M12 13v2M8 6h8"/></svg>',
    timer: '<svg viewBox="0 0 24 24"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2M10 2h4"/></svg>',
    calc: '<svg viewBox="0 0 24 24"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01"/></svg>',
    cam: '<svg viewBox="0 0 24 24"><path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13.5" r="3.5"/></svg>',
    moon: '<svg viewBox="0 0 24 24"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/></svg>',
    lock: '<svg width="16" height="21" viewBox="0 0 16 21" fill="none" stroke="#fff" stroke-width="2"><rect x="1.5" y="9" width="13" height="10.5" rx="2.5" fill="#fff"/><path d="M4 9V6a4 4 0 0 1 8 0v3"/></svg>',
    unlock: '<svg width="16" height="21" viewBox="0 0 16 21" fill="none" stroke="#fff" stroke-width="2"><rect x="1.5" y="9" width="13" height="10.5" rx="2.5" fill="#fff"/><path d="M4 9V6a4 4 0 0 1 7.6-1.8"/></svg>',
    gear: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/></svg>',
    flower: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="2.5"/><path d="M12 3v5M12 16v5M3 12h5M16 12h5M5.6 5.6l3.5 3.5M14.9 14.9l3.5 3.5M5.6 18.4l3.5-3.5M14.9 9.1l3.5-3.5"/></svg>',
    info: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.01"/></svg>',
    person: '<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8"/></svg>',
    ext: '<svg viewBox="0 0 24 24"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>',
    edit: '<svg viewBox="0 0 24 24"><path d="M4 20h4L19 9l-4-4L4 16z"/></svg>',
    open: '<svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="4"/><path d="M10 14l4-4M11 10h3v3"/></svg>',
    compass: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/></svg>',
    back: '<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>',
    fwd: '<svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg>',
    book: '<svg viewBox="0 0 24 24"><path d="M12 6c-2-1.5-5-2-8-1.5V19c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5V4.5c-3-.5-6 0-8 1.5zM12 6v14.5"/></svg>',
    tabs: '<svg viewBox="0 0 24 24"><rect x="7" y="3" width="14" height="14" rx="2"/><path d="M17 17v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h2"/></svg>',
    trash: '<svg viewBox="0 0 24 24"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/></svg>',
    heart: '<svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>',
    send: '<svg viewBox="0 0 24 24"><path d="M12 19V5M6 11l6-6 6 6"/></svg>',
    phone: '<svg viewBox="0 0 24 24"><path d="M6 3c1 0 2 3 2.5 4.5.4 1.3-1.3 2.2-1.3 3 .4 2.3 3.8 5.8 6.1 6.2.9 0 1.8-1.7 3.1-1.3 1.5.5 4.6 1.5 4.6 2.6 0 1.9-2.3 4-4.2 4C10.2 22 2 13.8 2 7.2 2 5.3 4.1 3 6 3z"/></svg>',
    play: '<svg viewBox="0 0 24 24"><path d="M7 5l12 7-12 7z"/></svg>',
    prev: '<svg viewBox="0 0 24 24"><path d="M5 6h2v12H5zM8 12l11-6.5v13z"/></svg>',
    next: '<svg viewBox="0 0 24 24"><path d="M17 6h2v12h-2zM16 12L5 5.5v13z"/></svg>'
  };

  /* ── Fonds d'écran ────────────────────────────────────────── */
  var wpSeq = 0;
  function blobs(base1, base2, list) {
    var id = 'iw' + (++wpSeq), defs = '', body = '';
    list.forEach(function (b, k) {
      defs += '<radialGradient id="' + id + k + '" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="' + b[3] + '" stop-opacity="' + (b[4] || .95) + '"/><stop offset="1" stop-color="' + b[3] + '" stop-opacity="0"/></radialGradient>';
      body += '<ellipse cx="' + b[0] + '" cy="' + b[1] + '" rx="' + b[2] + '" ry="' + (b[5] || b[2]) + '" fill="url(#' + id + k + ')"/>';
    });
    return '<svg viewBox="0 0 400 860" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="' + id + 'b" x1="0" y1="0" x2=".3" y2="1"><stop offset="0" stop-color="' + base1 + '"/><stop offset="1" stop-color="' + base2 + '"/></linearGradient>' + defs + '</defs><rect width="400" height="860" fill="url(#' + id + 'b)"/>' + body + '</svg>';
  }
  var WALLPAPERS = {
    ocean: { name: 'Océan', render: function () { return blobs('#0A1B4F', '#1B2C8F', [[60, 120, 300, '#3A8DFF', .9, 260], [360, 330, 260, '#7B4DFF', .85], [80, 640, 320, '#00C2FF', .7, 260], [340, 820, 260, '#4B2BC9', .9], [220, 470, 160, '#9FD8FF', .35]]); } },
    aube: { name: 'Aube', render: function () { return blobs('#FF8A5B', '#C2356B', [[80, 90, 280, '#FFD36E', .95], [380, 300, 260, '#FF5E8A', .85], [60, 560, 300, '#FF9F45', .8], [330, 800, 300, '#7A3CF0', .75], [200, 430, 170, '#FFE7C2', .45]]); } },
    graphite: { name: 'Graphite', render: function () { return blobs('#1A1C22', '#2F333C', [[50, 150, 280, '#4A5568', .7], [370, 420, 260, '#2C3E66', .8], [120, 760, 300, '#5B6170', .55], [300, 80, 180, '#6E7C99', .35]]); } }
  };
  function wallHTML() { var k = store.get('ios-wallpaper', 'ocean'); return (WALLPAPERS[k] || WALLPAPERS.ocean).render(); }
  function refreshWall() { $$('.ios-wall').forEach(function (w) { w.innerHTML = wallHTML(); }); }

  /* ── Thème ────────────────────────────────────────────────── */
  var mq = window.matchMedia ? matchMedia('(prefers-color-scheme: dark)') : null;
  function themeMode() { return store.get('ios-theme', store.get('theme', 'light') === 'dark' ? 'dark' : 'auto'); }
  function effTheme() { var m = themeMode(); return m === 'auto' ? (mq && mq.matches ? 'dark' : 'light') : m; }
  function applyTheme() {
    var t = effTheme();
    root.setAttribute('data-theme', t); store.set('theme', t);
    $$('#ios iframe').forEach(function (f) { try { f.contentDocument.documentElement.setAttribute('data-theme', t); } catch (e) {} });
    $$('.cc-dark').forEach(function (e) { e.classList.toggle('on', t === 'dark'); });
    var mc = $('meta[name="theme-color"]'); if (mc) mc.setAttribute('content', '#000000');
  }
  function setTheme(m) { store.set('ios-theme', m); applyTheme(); }
  if (mq && mq.addEventListener) mq.addEventListener('change', function () { if (themeMode() === 'auto') applyTheme(); });

  /* ── Structure ────────────────────────────────────────────── */
  var R, home, lock, island, toastTimer;

  function appIcon(id, extra) {
    var a = APPS[id];
    return '<div class="ios-app" data-app="' + id + '" role="button" tabindex="0" aria-label="' + esc(a.name) + '"><div class="ios-app-ic">' + icon(a.icon) + '</div><div class="ios-app-lbl">' + esc(a.name) + '</div>' + (extra || '') + '</div>';
  }
  function widgetProfile() {
    return '<div class="ios-widget" data-app="about"><div class="ios-widget-box wg-profile"><img src="assets/reda.jpg" alt=""><div><b>Reda Bouali</b><small>Alternant · Resonances</small><small>L3 IA · Cnam Lille</small><span class="tag">✓ BTS SIO SISR</span></div></div><div class="ios-app-lbl">À propos</div></div>';
  }
  function widgetCal() {
    return '<div class="ios-widget" data-app="experiences"><div class="ios-widget-box wg-cal"><span class="d1" id="wg-wd"></span><span class="d2" id="wg-day"></span>' +
      '<div class="wg-ev"><b>Alternance</b><span>Resonances</span></div><div class="wg-ev blue"><b>L3 IA</b><span>Cnam Lille</span></div></div><div class="ios-app-lbl">Calendrier</div></div>';
  }
  function widgetPath() {
    return '<div class="ios-widget w4" data-app="about"><div class="ios-widget-box wg-path"><h4><span>Parcours</span><span>2023 → 2027</span></h4><ol>' +
      '<li><i style="background:#AF52DE">💼</i><div><b>Alternant IT — Resonances</b><span>Données, cloud &amp; automatisation · sept. 2026</span></div></li>' +
      '<li><i style="background:#007AFF">🎓</i><div><b>L3 Informatique option IA</b><span>Cnam Lille · 2026 – 2027</span></div></li>' +
      '<li><i style="background:#34C759">✓</i><div><b>BTS SIO SISR — obtenu</b><span>Lycée Henri Wallon, Valenciennes</span></div></li>' +
      '</ol></div><div class="ios-app-lbl">Parcours</div></div>';
  }

  function build() {
    R = h('<div id="ios" class="locked"></div>');
    if (standalone) R.classList.add('ios-standalone');
    R.innerHTML =
      '<div class="ios-wall"></div>' +
      '<div class="ios-home">' +
        '<div class="ios-pages">' +
          '<div class="ios-page"><div class="ios-grid">' + widgetProfile() + widgetCal() + PAGES[0].map(function (id) { return appIcon(id); }).join('') + '</div></div>' +
          '<div class="ios-page"><div class="ios-grid">' + widgetPath() + PAGES[1].map(function (id) { return appIcon(id); }).join('') + '</div></div>' +
        '</div>' +
        '<button class="ios-jdone">OK</button>' +
        '<div class="ios-pill-wrap"><button class="ios-search-pill" aria-label="Rechercher">' + G.search + 'Recherche</button><div class="ios-dots">' + PAGES.map(function (p, k) { return '<i' + (k ? '' : ' class="on"') + '></i>'; }).join('') + '</div></div>' +
        '<div class="ios-dock">' + DOCK.map(function (id) { return appIcon(id, id === 'mail' ? '<span class="ios-badge">1</span>' : ''); }).join('') + '</div>' +
      '</div>' +
      '<div class="ios-spot"><div class="spot-field"><label class="spot-in">' + G.search + '<input type="search" placeholder="Rechercher" enterkeyhint="go" autocomplete="off" autocapitalize="off" spellcheck="false"></label><button class="spot-cancel">Annuler</button></div><div class="spot-res"></div></div>' +
      buildCC() +
      '<div class="ios-ctx"><div class="ios-ctx-bg"></div></div>' +
      buildLock() +
      '<div class="ios-sb"><span class="ios-sb-time"></span><div class="ios-sb-right" role="button" aria-label="Centre de contrôle">' +
        '<svg width="18" height="12" viewBox="0 0 18 12"><rect x="0" y="8" width="3.2" height="4" rx="1"/><rect x="4.8" y="5.5" width="3.2" height="6.5" rx="1"/><rect x="9.6" y="3" width="3.2" height="9" rx="1"/><rect x="14.4" y="0" width="3.2" height="12" rx="1"/></svg>' +
        '<svg width="16" height="12" viewBox="0 0 16 12"><path d="M8 2.6c2.2 0 4.2.9 5.7 2.3l1.2-1.2A9.8 9.8 0 0 0 8 .9 9.8 9.8 0 0 0 1.1 3.7l1.2 1.2C3.8 3.5 5.8 2.6 8 2.6zm0 3.4c1.3 0 2.5.5 3.4 1.3l1.2-1.2A6.6 6.6 0 0 0 8 4.3a6.6 6.6 0 0 0-4.6 1.8l1.2 1.2C5.5 6.5 6.7 6 8 6zm0 3.3c-.5 0-1 .2-1.3.5L8 11.1l1.3-1.3c-.3-.3-.8-.5-1.3-.5z"/></svg>' +
        '<span class="ios-batt"><span class="ios-batt-body"></span><span class="ios-batt-cap"></span><span class="ios-batt-lvl"></span></span></div></div>' +
      '<div class="ios-island' + (isIPhone || standalone ? ' no-island' : '') + '"><span class="isl-l"></span><span class="isl-r"></span></div>' +
      '<div class="ios-toast"></div>' +
      '<div class="ios-veil"></div>';
    doc.body.appendChild(R);
    doc.body.classList.add('ios-on');
    home = $('.ios-home', R); lock = $('.ios-lock', R); island = $('.ios-island', R);
    refreshWall();
    applyTheme();
    battery();
    tick(); setInterval(tick, 1000);
    bindHome(); bindLock(); bindSpot(); bindCC(); bindCtx();
  }

  /* ── Horloge / batterie ───────────────────────────────────── */
  var DAYS = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
  var MONTHS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
  function tick() {
    var d = new Date(), t = d.getHours() + ':' + String(d.getMinutes()).padStart(2, '0');
    var tt = $('.ios-sb-time', R); if (tt) tt.textContent = R.classList.contains('locked') ? '' : t;
    var lt = $('.ios-lock-time', R); if (lt) lt.textContent = t;
    var ld = $('.ios-lock-date', R); if (ld) ld.textContent = DAYS[d.getDay()].replace(/^./, function (c) { return c.toUpperCase(); }) + ' ' + d.getDate() + ' ' + MONTHS[d.getMonth()];
    var wd = $('#wg-wd'); if (wd) wd.textContent = DAYS[d.getDay()];
    var wn = $('#wg-day'); if (wn) wn.textContent = d.getDate();
  }
  function battery() {
    var lvl = $('.ios-batt-lvl', R);
    if (navigator.getBattery) navigator.getBattery().then(function (b) {
      function u() { lvl.style.width = Math.max(2, 20.5 * b.level) + 'px'; $('.ios-batt', R).classList.toggle('low', b.level < .2 && !b.charging); }
      u(); b.addEventListener('levelchange', u); b.addEventListener('chargingchange', u);
    }).catch(function () {});
  }

  /* ── Toast (dans la Dynamic Island quand elle est affichée) ── */
  function toast(text, glyph) {
    clearTimeout(toastTimer);
    if (!island.classList.contains('no-island')) {
      $('.isl-l', island).textContent = text;
      $('.isl-r', island).innerHTML = glyph || '';
      island.style.width = Math.min(R.clientWidth - 40, 70 + text.length * 7.2) + 'px';
      island.style.marginLeft = -parseFloat(island.style.width) / 2 + 'px';
      island.classList.add('wide');
      toastTimer = setTimeout(function () { island.classList.remove('wide'); island.style.width = ''; island.style.marginLeft = ''; }, 2200);
    } else {
      var t = $('.ios-toast', R); t.textContent = text; t.classList.add('show');
      toastTimer = setTimeout(function () { t.classList.remove('show'); }, 2200);
    }
  }
  function haptic() { try { if (navigator.vibrate) navigator.vibrate(8); } catch (e) {} }
  function shareLink(url, title) {
    var full = new URL(url || '', location.href).href;
    if (navigator.share) { navigator.share({ title: title || 'Reda Bouali — Portfolio', url: full }).catch(function () {}); return; }
    if (navigator.clipboard) navigator.clipboard.writeText(full).then(function () { toast('Lien copié', '🔗'); }, function () { toast('Impossible de copier'); });
  }

  /* ── Écran verrouillé ─────────────────────────────────────── */
  function buildLock() {
    return '<div class="ios-lock"><div class="ios-wall"></div><div class="ios-torch"></div>' +
      '<div class="ios-lock-icon">' + G.lock + '</div>' +
      '<div class="ios-lock-date"></div><div class="ios-lock-time"></div>' +
      '<div class="ios-lock-widgets"><div class="lw round"><b>BTS</b>obtenu</div><div class="lw round"><b>L3</b>IA</div>' +
      '<div class="lw rect"><small>Alternance</small><b>Resonances</b><small>depuis sept. 2026</small></div></div>' +
      '<div class="ios-lock-notifs">' +
        '<div class="ios-notif" data-app="cv"><div class="ni">' + icon('cvdoc') + '</div><div class="nt"><div class="nh"><b>CV</b><span>maintenant</span></div><p>BTS SIO SISR obtenu 🎓 Le CV est à jour : Resonances, L3 IA au Cnam.</p></div></div>' +
        '<div class="ios-notif" data-app="projects"><div class="ni">' + icon('projects') + '</div><div class="nt"><div class="nh"><b>Projets</b><span>il y a 2 min</span></div><p>Nouveau : copie Airtable → PostgreSQL automatisée avec n8n.</p></div></div>' +
      '</div>' +
      '<div class="ios-lock-hint">Balayez vers le haut pour ouvrir</div>' +
      '<div class="ios-lock-bottom"><button class="ios-qbtn" data-q="torch" aria-label="Lampe torche">' + G.torch + '</button><button class="ios-qbtn" data-q="cam" aria-label="Appareil photo">' + G.cam + '</button></div>' +
      '<div class="ios-hi"></div></div>';
  }
  var pendingApp = null;
  function unlock() {
    if (!R.classList.contains('locked')) return;
    lock.classList.remove('dragging'); lock.style.transform = ''; lock.style.opacity = '';
    $('.ios-lock-icon', lock).innerHTML = G.unlock;
    lock.classList.add('gone');
    R.classList.remove('locked');
    tick();
    try { sessionStorage.setItem('ios-unlocked', '1'); } catch (e) {}
    if (pendingApp) { var a = pendingApp; pendingApp = null; setTimeout(function () { openApp(a); }, 380); }
  }
  function relock() {
    closeApp(true); closeSpot(); closeCC();
    $('.ios-lock-icon', lock).innerHTML = G.lock;
    R.classList.add('locked'); lock.classList.remove('gone');
    try { sessionStorage.removeItem('ios-unlocked'); } catch (e) {}
    tick();
  }
  function bindLock() {
    var sy = null, dy = 0, moved = false;
    lock.addEventListener('pointerdown', function (e) {
      if (e.target.closest('.ios-qbtn')) return;
      sy = e.clientY; dy = 0; moved = false; lock.classList.add('dragging');
    });
    lock.addEventListener('pointermove', function (e) {
      if (sy === null) return;
      dy = Math.min(0, e.clientY - sy); if (Math.abs(dy) > 6) moved = true;
      lock.style.transform = 'translateY(' + dy + 'px)';
      lock.style.opacity = 1 - Math.min(.5, -dy / R.clientHeight);
    });
    function end(e) {
      if (sy === null) return;
      sy = null; lock.classList.remove('dragging');
      var n = e.target.closest && e.target.closest('.ios-notif');
      if (!moved) { if (n) pendingApp = n.dataset.app; unlock(); return; }
      if (-dy > R.clientHeight * .18) unlock();
      else { lock.style.transform = ''; lock.style.opacity = ''; }
    }
    lock.addEventListener('pointerup', end);
    lock.addEventListener('pointercancel', function () { sy = null; lock.classList.remove('dragging'); lock.style.transform = ''; lock.style.opacity = ''; });
    $$('.ios-qbtn', lock).forEach(function (b) {
      b.addEventListener('click', function (e) {
        e.stopPropagation(); haptic();
        if (b.dataset.q === 'torch') { var on = b.classList.toggle('on'); $('.ios-torch', lock).classList.toggle('on', on); $$('.cc-torch', R).forEach(function (t) { t.classList.toggle('on', on); }); }
        else { b.classList.add('on'); setTimeout(function () { b.classList.remove('on'); }, 300); toast('Appareil photo indisponible', '📷'); }
      });
    });
  }

  /* ── Écran d'accueil ──────────────────────────────────────── */
  var longPressed = false;
  function bindHome() {
    var pages = $('.ios-pages', home), wrap = $('.ios-pill-wrap', home), st;
    pages.addEventListener('scroll', function () {
      wrap.classList.add('scrolling');
      var k = Math.round(pages.scrollLeft / pages.clientWidth);
      $$('.ios-dots i', home).forEach(function (d, j) { d.classList.toggle('on', j === k); });
      clearTimeout(st); st = setTimeout(function () { wrap.classList.remove('scrolling'); }, 900);
    }, { passive: true });
    pages.addEventListener('wheel', function (e) {
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX) && Math.abs(e.deltaY) > 20) {
        e.preventDefault();
        if (!pages._wl) { pages._wl = true; pages.scrollBy({ left: (e.deltaY > 0 ? 1 : -1) * pages.clientWidth }); setTimeout(function () { pages._wl = false; }, 450); }
      }
    }, { passive: false });

    home.addEventListener('click', function (e) {
      if (longPressed) { longPressed = false; return; }
      if (e.target.closest('.ios-jdone')) { home.classList.remove('jiggle'); return; }
      if (home.classList.contains('jiggle')) { if (!e.target.closest('.ios-app, .ios-widget')) home.classList.remove('jiggle'); return; }
      if (e.target.closest('.ios-search-pill')) { openSpot(); return; }
      var a = e.target.closest('[data-app]');
      if (a) openApp(a.dataset.app, a.querySelector('.ios-app-ic, .ios-widget-box'));
    });
    home.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && e.target.dataset && e.target.dataset.app) openApp(e.target.dataset.app, e.target.querySelector('.ios-app-ic'));
    });

    /* Glisser vers le bas : Spotlight ; depuis le coin haut droit : Centre de contrôle. */
    var g = null;
    home.addEventListener('pointerdown', function (e) { g = { x: e.clientX, y: e.clientY, t: Date.now() }; });
    home.addEventListener('pointerup', function (e) {
      if (!g || home.classList.contains('jiggle')) { g = null; return; }
      var dx = e.clientX - g.x, dy = e.clientY - g.y;
      if (dy > 60 && Math.abs(dx) < 50) { if (g.y < 70 && g.x > R.clientWidth * .6) openCC(); else openSpot(); }
      g = null;
    });
    $('.ios-sb-right', R).addEventListener('click', function () { if (!R.classList.contains('locked')) openCC(); });
  }

  /* ── Menu d'appui long ────────────────────────────────────── */
  var ctx;
  function bindCtx() {
    ctx = $('.ios-ctx', R);
    var t = null, sx, sy;
    home.addEventListener('pointerdown', function (e) {
      var a = e.target.closest('.ios-app, .ios-widget'); if (!a || home.classList.contains('jiggle')) return;
      sx = e.clientX; sy = e.clientY; a.classList.add('pressed');
      t = setTimeout(function () { t = null; a.classList.remove('pressed'); longPressed = true; haptic(); showCtx(a); }, 480);
    });
    function cancel() { if (t) { clearTimeout(t); t = null; } $$('.pressed', home).forEach(function (x) { x.classList.remove('pressed'); }); }
    home.addEventListener('pointermove', function (e) { if (t && (Math.abs(e.clientX - sx) > 8 || Math.abs(e.clientY - sy) > 8)) cancel(); });
    home.addEventListener('pointerup', function () { if (t) cancel(); });
    home.addEventListener('pointercancel', cancel);
    home.addEventListener('contextmenu', function (e) { var a = e.target.closest('.ios-app, .ios-widget'); e.preventDefault(); if (a && !ctx.classList.contains('open')) { longPressed = false; showCtx(a); } });
    $('.ios-ctx-bg', ctx).addEventListener('click', hideCtx);
  }
  function showCtx(a) {
    var id = a.dataset.app, app = APPS[id], box = a.querySelector('.ios-app-ic, .ios-widget-box'), r = box.getBoundingClientRect(), W = R.clientWidth, H = R.clientHeight;
    $$('.ios-ctx-ic, .ios-ctx-menu', ctx).forEach(function (x) { x.remove(); });
    var ic = h('<div class="ios-ctx-ic">' + box.innerHTML + '</div>');
    ic.style.cssText = 'left:' + r.left + 'px;top:' + r.top + 'px;width:' + r.width + 'px;height:' + r.height + 'px;border-radius:' + getComputedStyle(box).borderRadius;
    var items = [['open', 'Ouvrir', G.open]];
    if (app.page) items.push(['safari', 'Ouvrir dans Safari', G.compass]);
    items.push(['share', 'Partager…', G.share]);
    items.push(['edit', 'Modifier l’écran d’accueil', G.edit, 'sep']);
    var m = h('<div class="ios-ctx-menu">' + items.map(function (it) { return '<button data-a="' + it[0] + '"' + (it[3] ? ' class="' + it[3] + '"' : '') + '><span>' + it[1] + '</span>' + it[2] + '</button>'; }).join('') + '</div>');
    ctx.appendChild(ic); ctx.appendChild(m); ctx.classList.add('open');
    var mh = m.offsetHeight, left = clamp(r.left, 12, W - 262), top = r.bottom + 12;
    if (top + mh > H - 20) { top = r.top - mh - 12; m.style.transformOrigin = 'bottom left'; }
    if (r.left > W / 2) { left = clamp(r.right - 250, 12, W - 262); m.style.transformOrigin = m.style.transformOrigin.replace('left', 'right'); }
    m.style.left = left + 'px'; m.style.top = top + 'px';
    m.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return; hideCtx();
      if (b.dataset.a === 'open') openApp(id, box);
      else if (b.dataset.a === 'safari') openApp('safari', null, { url: app.page });
      else if (b.dataset.a === 'share') shareLink(app.page || '', app.name + ' — Reda Bouali');
      else if (b.dataset.a === 'edit') home.classList.add('jiggle');
    });
  }
  function hideCtx() { ctx.classList.remove('open'); }

  /* ── Spotlight ────────────────────────────────────────────── */
  var spot;
  function bindSpot() {
    spot = $('.ios-spot', R);
    var inp = $('input', spot);
    $('.spot-cancel', spot).addEventListener('click', closeSpot);
    inp.addEventListener('input', function () { renderSpot(inp.value); });
    inp.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { var f = $('.spot-res [data-go]', spot); if (f) f.click(); }
      if (e.key === 'Escape') closeSpot();
    });
    spot.addEventListener('click', function (e) {
      var g = e.target.closest('[data-go]');
      if (g) { var p = g.dataset.go.split(':'); closeSpot(); setTimeout(function () { if (p[0] === 'doc') openApp('files', null, { doc: p[1] }); else if (p[0] === 'album') openApp('photos', null, { album: p[1] }); else openApp(p[1], $('.ios-home [data-app="' + p[1] + '"] .ios-app-ic')); }, 120); return; }
      if (e.target === spot || e.target.classList.contains('spot-res')) closeSpot();
    });
  }
  function openSpot() {
    if (R.classList.contains('locked')) return;
    var inp = $('input', spot); inp.value = ''; renderSpot('');
    spot.classList.add('open'); R.classList.add('spot-open');
    setTimeout(function () { inp.focus(); }, 60);
  }
  function closeSpot() { if (!spot) return; spot.classList.remove('open'); R.classList.remove('spot-open'); $('input', spot).blur(); }
  function spotItem(go, ic, title, sub, top) {
    return '<button class="spot-item' + (top ? ' top' : '') + '" data-go="' + go + '"><span class="si">' + ic + '</span><span><b>' + esc(title) + '</b><span>' + esc(sub) + '</span></span></button>';
  }
  function renderSpot(q) {
    var res = $('.spot-res', spot), html = '';
    var nq = norm(q.trim());
    if (!nq) {
      html = '<div class="spot-h">Suggestions d’apps</div><div class="spot-apps">' + ['about', 'projects', 'cv', 'contact'].map(function (id) { return '<div class="ios-app" data-go="app:' + id + '" role="button"><div class="ios-app-ic">' + icon(APPS[id].icon) + '</div><div class="ios-app-lbl">' + esc(APPS[id].name) + '</div></div>'; }).join('') + '</div>' +
        '<div class="spot-h">Suggestions</div><div class="spot-list">' + TOPICS.slice(0, 5).map(function (t) { return spotItem('app:' + t.app, icon(APPS[t.app].icon), t.t, t.s); }).join('') + '</div>';
      res.innerHTML = html; return;
    }
    var words = nq.split(/\s+/);
    function hit(s) { var n = norm(s); return words.every(function (w) { return n.indexOf(w) > -1; }); }
    var apps = Object.keys(APPS).filter(function (id) { return hit(APPS[id].name + ' ' + APPS[id].kw); });
    var topics = TOPICS.filter(function (t) { return hit(t.t + ' ' + t.s); });
    var docs = DOCS.filter(function (d) { return hit(d.name + ' pdf document ' + d.info); });
    var albums = ALBUMS.filter(function (a) { return hit(a.name + ' photos album'); });
    var first = true;
    if (apps.length) { html += '<div class="spot-h">Apps</div><div class="spot-list">' + apps.map(function (id) { var s = spotItem('app:' + id, icon(APPS[id].icon), APPS[id].name, 'Application', first); first = false; return s; }).join('') + '</div>'; }
    if (topics.length) { html += '<div class="spot-h">Portfolio</div><div class="spot-list">' + topics.map(function (t) { var s = spotItem('app:' + t.app, icon(APPS[t.app].icon), t.t, t.s, first); first = false; return s; }).join('') + '</div>'; }
    if (docs.length) { html += '<div class="spot-h">Fichiers</div><div class="spot-list">' + docs.map(function (d) { var s = spotItem('doc:' + d.id, I.icon('pdf'), d.name + '.pdf', d.info, first); first = false; return s; }).join('') + '</div>'; }
    if (albums.length) { html += '<div class="spot-h">Photos</div><div class="spot-list">' + albums.map(function (a) { var s = spotItem('album:' + a.id, '<img src="' + enc(a.items[0].src) + '" alt="" style="object-fit:cover">', a.name, a.items.length + ' photos', first); first = false; return s; }).join('') + '</div>'; }
    res.innerHTML = html || '<div class="spot-empty">Aucun résultat pour « ' + esc(q) + ' »</div>';
  }

  /* ── Centre de contrôle ───────────────────────────────────── */
  function buildCC() {
    return '<div class="ios-cc"><div class="ios-cc-bg"></div><div class="ios-cc-grid">' +
      '<div class="cc-t w2 h2 big"><div class="cc-conn"><button class="cc-c orange" data-cc="plane" aria-label="Mode Avion">' + G.plane + '</button><button class="cc-c green on" data-cc="cell" aria-label="Données cellulaires">' + G.cell + '</button><button class="cc-c blue on" data-cc="wifi" aria-label="Wi-Fi">' + G.wifi + '</button><button class="cc-c blue on" data-cc="bt" aria-label="Bluetooth">' + G.bt + '</button></div></div>' +
      '<div class="cc-t w2 h2 big cc-music"><div><b>Pas de lecture</b><span>Musique</span></div><div class="ctrls">' + G.prev + G.play + G.next + '</div></div>' +
      '<button class="cc-t cc-r" data-cc="rot" aria-label="Verrouillage de l’orientation">' + G.rot + '</button>' +
      '<button class="cc-t cc-r cc-dark" data-cc="dark" aria-label="Mode sombre">' + G.dark + '</button>' +
      '<div class="cc-t h2 cc-sl" data-sl="bright"><div class="lvl" style="height:80%"></div>' + G.sun + '</div>' +
      '<div class="cc-t h2 cc-sl" data-sl="vol"><div class="lvl" style="height:55%"></div>' + G.vol + '</div>' +
      '<button class="cc-t w2 cc-focus" data-cc="focus"><i>' + G.moon + '</i>Concentration</button>' +
      '<button class="cc-t cc-r cc-torch" data-cc="torch" aria-label="Lampe torche">' + G.torch + '</button>' +
      '<button class="cc-t cc-r" data-cc="timer" aria-label="Minuteur">' + G.timer + '</button>' +
      '<button class="cc-t cc-r" data-cc="calc" aria-label="Calculette">' + G.calc + '</button>' +
      '<button class="cc-t cc-r" data-cc="cam" aria-label="Appareil photo">' + G.cam + '</button>' +
      '</div></div>';
  }
  var cc;
  function bindCC() {
    cc = $('.ios-cc', R);
    $('.ios-cc-bg', cc).addEventListener('click', closeCC);
    $('.ios-cc-grid', cc).addEventListener('click', function (e) {
      if (e.target === e.currentTarget) { closeCC(); return; }
      var b = e.target.closest('[data-cc]'); if (!b) return; haptic();
      var k = b.dataset.cc;
      if (k === 'dark') { setTheme(effTheme() === 'dark' ? 'light' : 'dark'); return; }
      if (k === 'plane') { var on = b.classList.toggle('on'); $$('[data-cc="cell"],[data-cc="wifi"],[data-cc="bt"]', cc).forEach(function (x) { x.classList.toggle('on', !on); }); toast(on ? 'Mode Avion activé' : 'Mode Avion désactivé', '✈️'); return; }
      if (k === 'torch') { var t = b.classList.toggle('on'); $('.ios-torch', lock).classList.toggle('on', t); $('.ios-qbtn[data-q="torch"]', lock).classList.toggle('on', t); return; }
      if (k === 'focus') { var f = b.classList.toggle('on'); toast(f ? 'Concentration activée' : 'Concentration désactivée', '🌙'); return; }
      if (k === 'timer' || k === 'calc' || k === 'cam') { toast('Non disponible ici'); return; }
      b.classList.toggle('on');
    });
    $$('.cc-sl', cc).forEach(function (s) {
      var lvl = $('.lvl', s), drag = false;
      function set(e) {
        var r = s.getBoundingClientRect(), v = clamp(1 - (e.clientY - r.top) / r.height, 0, 1);
        lvl.style.height = (v * 100) + '%';
        if (s.dataset.sl === 'bright') $('.ios-veil', R).style.opacity = (1 - v) * .6;
      }
      s.addEventListener('pointerdown', function (e) { drag = true; s.setPointerCapture(e.pointerId); set(e); });
      s.addEventListener('pointermove', function (e) { if (drag) set(e); });
      s.addEventListener('pointerup', function () { drag = false; });
    });
    var sy = null;
    cc.addEventListener('pointerdown', function (e) { if (!e.target.closest('.cc-sl')) sy = e.clientY; });
    cc.addEventListener('pointerup', function (e) { if (sy !== null && sy - e.clientY > 60) closeCC(); sy = null; });
  }
  function openCC() { if (R.classList.contains('locked')) return; applyTheme(); cc.classList.add('open'); R.classList.add('cc-open'); syncSB(); }
  function closeCC() { if (!cc) return; cc.classList.remove('open'); R.classList.remove('cc-open'); syncSB(); }
  function syncSB() { R.classList.toggle('sb-dark', !!cur && !R.classList.contains('cc-open') && !cur.darkTop); }

  /* ════════════════════════════════════════════════════════════
     Applications
  ════════════════════════════════════════════════════════════ */
  var cur = null;

  function openApp(id, fromEl, opts) {
    if (!APPS[id]) return;
    if (R.classList.contains('locked')) { pendingApp = id; unlock(); return; }
    closeSpot(); closeCC(); hideCtx();
    if (id === 'mail') { var bd = $('.ios-dock .ios-badge', R); if (bd) bd.remove(); }
    if (cur) closeApp(true);
    var app = APPS[id];
    var v = h('<div class="ios-view" data-app="' + id + '"><div class="splash"><div>' + icon(app.icon) + '</div></div></div>');
    cur = { id: id, el: v, from: fromEl || null };
    if (app.page) buildPageApp(v, app, opts);
    else ({ photos: buildPhotos, files: buildFiles, safari: buildSafari, mail: buildMail, settings: buildSettings })[id](v, opts || {});
    v.appendChild(h('<div class="ios-hi"></div>'));
    v.appendChild(h('<div class="ios-hi-zone" aria-label="Revenir à l’écran d’accueil" role="button"></div>'));
    bindHomeIndicator(v);
    $('.ios-veil', R).before(v);
    R.classList.add('app-open'); syncSB();

    var W = R.clientWidth, H = R.clientHeight, r = rectFor(fromEl, id);
    var sx = r.width / W, sy = r.height / H;
    var anim = v.animate([
      { transform: 'translate(' + r.left + 'px,' + r.top + 'px) scale(' + sx + ',' + sy + ')', borderRadius: (14 / sx) + 'px / ' + (14 / sy) + 'px' },
      { transform: 'translate(0,0) scale(1,1)', borderRadius: '44px / 44px', offset: .85 },
      { transform: 'translate(0,0) scale(1,1)', borderRadius: '0px / 0px' }
    ], { duration: 460, easing: 'cubic-bezier(.2,.9,.25,1)' });
    var sp = $('.splash', v);
    sp.animate([{ opacity: 1 }, { opacity: 1, offset: .5 }, { opacity: 0 }], { duration: 650, fill: 'forwards' });
    setTimeout(function () { sp.remove(); }, 660);
    return anim;
  }
  function rectFor(el, id) {
    if (!el || !el.isConnected) el = $('.ios-home [data-app="' + id + '"] .ios-app-ic', R);
    var W = R.clientWidth, H = R.clientHeight;
    if (el) {
      var r = el.getBoundingClientRect();
      if (r.width && r.right > 0 && r.left < W) return r;
    }
    return { left: W / 2 - 31, top: H / 2 - 31, width: 62, height: 62 };
  }
  function closeApp(instant) {
    if (!cur) return;
    var c = cur; cur = null;
    R.classList.remove('app-open'); syncSB();
    if (instant) { c.el.remove(); return; }
    var W = R.clientWidth, H = R.clientHeight, r = rectFor(c.from, c.id), sx = r.width / W, sy = r.height / H;
    var curT = getComputedStyle(c.el).transform;
    c.el.style.pointerEvents = 'none';
    var a = c.el.animate([
      { transform: curT === 'none' ? 'translate(0,0) scale(1,1)' : curT, borderRadius: '44px / 44px' },
      { transform: 'translate(' + r.left + 'px,' + r.top + 'px) scale(' + sx + ',' + sy + ')', borderRadius: (14 / sx) + 'px / ' + (14 / sy) + 'px', opacity: .2 }
    ], { duration: 380, easing: 'cubic-bezier(.3,.8,.3,1)', fill: 'forwards' });
    var ic = h('<div class="splash"><div>' + icon(APPS[c.id].icon) + '</div></div>');
    c.el.appendChild(ic);
    ic.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 220, fill: 'forwards' });
    a.onfinish = function () { c.el.remove(); };
  }
  function bindHomeIndicator(v) {
    var z = $('.ios-hi-zone', v), sy = null, dy = 0;
    z.addEventListener('pointerdown', function (e) { sy = e.clientY; dy = 0; z.setPointerCapture(e.pointerId); });
    z.addEventListener('pointermove', function (e) {
      if (sy === null) return;
      dy = Math.min(0, e.clientY - sy);
      var p = Math.min(1, -dy / (R.clientHeight * .6));
      v.style.transform = 'translateY(' + dy * .5 + 'px) scale(' + (1 - p * .4) + ')';
      v.style.transformOrigin = '50% 100%'; v.style.borderRadius = 40 * Math.min(1, p * 4) + 'px';
    });
    function end() {
      if (sy === null) return; sy = null;
      if (dy < -50 || Math.abs(dy) < 4) { v.style.transformOrigin = '0 0'; closeApp(); }
      else { v.style.transition = 'transform .3s, border-radius .3s'; v.style.transform = ''; v.style.borderRadius = ''; setTimeout(function () { v.style.transition = ''; }, 320); }
    }
    z.addEventListener('pointerup', end); z.addEventListener('pointercancel', end);
  }

  /* Barre de navigation iOS */
  function navBar(o) {
    return '<div class="ios-nav' + (o.large ? ' large flat' : '') + '"><div class="ios-nav-row">' +
      '<button class="ios-nav-btn chev back">' + G.chevL + '<span>' + esc(o.back || 'Accueil') + '</span></button>' +
      '<div class="ios-nav-title">' + esc(o.title) + '</div>' +
      '<div class="ios-nav-right">' + (o.right || '') + '</div></div>' + (o.progress ? '<div class="ios-progress"></div>' : '') + '</div>';
  }

  /* ── Pages du portfolio (iframe) ──────────────────────────── */
  function cleanTitle(t) { return String(t || '').split('|')[0].trim(); }
  function buildPageApp(v, app, opts) {
    v.classList.add('white');
    v.insertAdjacentHTML('beforeend', navBar({ title: app.name, right: '<button class="ios-nav-btn share" aria-label="Partager">' + G.share + '</button>', progress: true }));
    var f = h('<iframe class="ios-frame" title="' + esc(app.name) + '"></iframe>');
    v.appendChild(f);
    var depth = 0, prog = $('.ios-progress', v), back = $('.back', v);
    prog.style.width = '30%';
    f.addEventListener('load', function () {
      depth++;
      prog.style.width = '100%'; setTimeout(function () { prog.style.opacity = 0; }, 300);
      $('span', back).textContent = depth > 1 ? 'Retour' : 'Accueil';
      try {
        var d = f.contentDocument;
        d.documentElement.classList.add('in-mac', 'in-ios');
        d.documentElement.setAttribute('data-theme', effTheme());
        $('.ios-nav-title', v).textContent = cleanTitle(d.title) || app.name;
        if (!d.getElementById('ios-in')) {
          var s = d.createElement('style'); s.id = 'ios-in';
          s.textContent = 'html.in-ios body{padding-bottom:calc(34px + env(safe-area-inset-bottom))!important;-webkit-tap-highlight-color:transparent}html.in-ios ::-webkit-scrollbar{display:none}';
          d.head.appendChild(s);
        }
        d.addEventListener('click', function (e) {
          var a = e.target.closest && e.target.closest('a[href]'); if (!a) return;
          var href = a.getAttribute('href');
          if (/^(index\.html)?(#.*)?$/.test(href) && !/^#/.test(href)) { e.preventDefault(); closeApp(); return; }
          if (/^https?:/.test(href) && a.host !== location.host) { e.preventDefault(); window.open(a.href, '_blank', 'noopener'); return; }
          if (a.host === location.host && !/^#/.test(href)) { prog.style.opacity = 1; prog.style.width = '40%'; }
        });
      } catch (e) {}
    });
    back.addEventListener('click', function () {
      if (depth > 1) { depth -= 2; try { f.contentWindow.history.back(); return; } catch (e) {} }
      closeApp();
    });
    $('.share', v).addEventListener('click', function () {
      var u = app.page; try { u = f.contentWindow.location.href; } catch (e) {}
      shareLink(u, cleanTitle($('.ios-nav-title', v).textContent) + ' — Reda Bouali');
    });
    f.src = (opts && opts.page) || app.page;
  }

  /* ── Pile d'écrans (apps natives) ─────────────────────────── */
  function makeStack(v) {
    var st = h('<div class="ios-stack"></div>'); v.appendChild(st);
    var screens = [];
    function screen(o) {
      var el = h('<div class="ios-screen' + (o.white ? ' white' : '') + '">' + navBar({ title: o.title, large: o.large, back: screens.length ? screens[screens.length - 1].title : 'Accueil', right: o.right }) + '<div class="ios-view-body"><div class="pad">' + (o.large ? '<h1 class="ios-large-title">' + esc(o.title) + '</h1>' : '') + '</div></div></div>');
      var body = $('.ios-view-body', el), nav = $('.ios-nav', el);
      body.addEventListener('scroll', function () { nav.classList.toggle('scrolled', body.scrollTop > (o.large ? 34 : 2)); }, { passive: true });
      $('.back', el).addEventListener('click', function () { if (screens.length > 1) pop(); else closeApp(); });
      return { el: el, body: $('.pad', el), nav: nav, title: o.title };
    }
    function push(s, instant) {
      var prev = screens[screens.length - 1];
      screens.push(s); st.appendChild(s.el);
      if (prev && !instant) {
        s.el.classList.add('right'); void s.el.offsetWidth; s.el.classList.remove('right'); s.el.classList.add('entering');
        prev.el.classList.add('under');
        setTimeout(function () { s.el.classList.remove('entering'); }, 450);
      } else if (prev) prev.el.classList.add('under');
      edgeSwipe(s);
    }
    function pop() {
      var s = screens.pop(), prev = screens[screens.length - 1];
      s.el.classList.add('right'); prev.el.classList.remove('under');
      setTimeout(function () { s.el.remove(); }, 430);
    }
    function edgeSwipe(s) {
      var sx = null;
      s.el.addEventListener('pointerdown', function (e) { if (screens.length > 1 && e.clientX < 24) sx = e.clientX; });
      s.el.addEventListener('pointerup', function (e) { if (sx !== null && e.clientX - sx > 70 && screens[screens.length - 1] === s) pop(); sx = null; });
    }
    return { screen: screen, push: push, pop: pop };
  }
  function row(o) {
    var tag = o.href ? 'a' : (o.btn ? 'button' : 'div');
    return '<' + tag + ' class="ios-row' + (o.ic ? ' has-ic' : '') + (o.cls ? ' ' + o.cls : '') + '"' + (o.href ? ' href="' + esc(o.href) + '" target="_blank" rel="noopener"' : '') + (o.data ? ' data-r="' + o.data + '"' : '') + '>' +
      (o.ic ? '<span class="ri' + (o.icFull ? ' full' : '') + '" style="background:' + (o.bg || '#8E8E93') + '">' + o.ic + '</span>' : '') +
      '<span class="rt">' + esc(o.t) + (o.sub ? '<small>' + esc(o.sub) + '</small>' : '') + '</span>' +
      (o.v ? '<span class="rv">' + esc(o.v) + '</span>' : '') + (o.right || '') + (o.chev ? G.chevR : '') + '</' + tag + '>';
  }
  function group(rows, head, foot) { return (head ? '<div class="ios-group-h">' + esc(head) + '</div>' : '') + '<div class="ios-group">' + rows.join('') + '</div>' + (foot ? '<div class="ios-group-f">' + esc(foot) + '</div>' : ''); }

  /* ── Réglages ─────────────────────────────────────────────── */
  function buildSettings(v) {
    var S = makeStack(v), s = S.screen({ title: 'Réglages', large: true });
    var txt = function (t, c) { return '<span style="font-weight:700;font-size:' + (c || 13) + 'px">' + t + '</span>'; };
    s.body.insertAdjacentHTML('beforeend',
      '<label class="ios-search">' + G.search + '<input type="search" placeholder="Rechercher"></label>' +
      '<div class="ios-group"><button class="ios-row" data-r="me" style="padding:0"><span class="ios-profile-row" style="flex:1"><img src="assets/reda.jpg" alt=""><span><b>Reda Bouali</b><span>Alternant IT, L3 IA · Cnam</span></span></span>' + G.chevR + '<span style="width:16px"></span></button></div>' +
      group([
        row({ t: 'Mode Avion', ic: G.plane, bg: '#FF9500', right: '<span class="ios-switch" data-sw="plane"></span>' }),
        row({ t: 'Wi-Fi', ic: G.wifi, bg: '#007AFF', v: 'Maison', chev: true }),
        row({ t: 'Bluetooth', ic: G.bt, bg: '#007AFF', v: 'Oui', chev: true }),
        row({ t: 'Données cellulaires', ic: G.cell, bg: '#34C759', chev: true })
      ]) +
      group([
        row({ t: 'Général', ic: G.gear, bg: '#8E8E93', chev: true, btn: true, data: 'general' }),
        row({ t: 'Luminosité et affichage', ic: G.sun, bg: '#007AFF', chev: true, btn: true, data: 'display' }),
        row({ t: 'Fond d’écran', ic: G.flower, bg: '#32ADE6', chev: true, btn: true, data: 'wall' }),
        row({ t: 'Centre de contrôle', ic: '<svg viewBox="0 0 24 24"><path d="M4 8h10M18 8h2M4 16h2M10 16h10"/><circle cx="16" cy="8" r="2"/><circle cx="8" cy="16" r="2"/></svg>', bg: '#8E8E93', chev: true, btn: true, data: 'cc' })
      ]) +
      group([
        row({ t: 'LinkedIn', ic: txt('in', 15), bg: '#0A66C2', href: LINKS.linkedin, right: G.chevR }),
        row({ t: 'GitHub', ic: txt('GH', 12), bg: '#24292F', href: LINKS.github, right: G.chevR })
      ], 'Comptes') +
      group([row({ t: 'Verrouiller l’iPhone', ic: G.lock.replace('fill="#fff"', 'fill="none"'), bg: '#FF3B30', btn: true, data: 'lock' })]));
    s.el.querySelector('.ios-search input').addEventListener('input', function (e) {
      var q = norm(e.target.value);
      $$('.ios-group .ios-row', s.body).forEach(function (r) { r.style.display = !q || norm(r.textContent).indexOf(q) > -1 ? '' : 'none'; });
    });
    S.push(s, true);
    s.body.addEventListener('click', function (e) {
      var sw = e.target.closest('.ios-switch');
      if (sw) { var on = sw.classList.toggle('on'); toast(on ? 'Mode Avion activé' : 'Mode Avion désactivé', '✈️'); return; }
      var r = e.target.closest('[data-r]'); if (!r) return;
      var k = r.dataset.r;
      if (k === 'lock') { closeApp(true); relock(); return; }
      if (k === 'cc') { closeApp(); setTimeout(openCC, 400); return; }
      S.push(({ me: settingsMe, general: settingsGeneral, display: settingsDisplay, wall: settingsWall })[k](S));
    });
  }
  function settingsMe(S) {
    var s = S.screen({ title: 'Reda Bouali' });
    s.body.innerHTML = '<div style="text-align:center;padding:18px 16px 26px"><img src="assets/reda.jpg" alt="" style="width:96px;height:96px;border-radius:50%;object-fit:cover"><div style="font-size:24px;font-weight:600;margin-top:10px;letter-spacing:-.02em">Reda Bouali</div><div style="color:var(--label2);font-size:15px;margin-top:2px">Alternant IT · Données, cloud &amp; automatisation</div></div>' +
      group([row({ t: 'Poste', v: 'Alternant IT — Resonances' }), row({ t: 'Formation', v: 'L3 Informatique option IA' }), row({ t: 'École', v: 'Cnam, Lille' }), row({ t: 'Diplôme', v: 'BTS SIO SISR (2026)' }), row({ t: 'Région', v: 'Hauts-de-France' })], 'Profil') +
      group([row({ t: 'Voir le profil complet', cls: 'link', btn: true, data: 'about' }), row({ t: 'Télécharger le CV', cls: 'link', btn: true, data: 'cvpdf' }), row({ t: 'Me contacter', cls: 'link', btn: true, data: 'contact' })]);
    s.body.addEventListener('click', function (e) {
      var r = e.target.closest('[data-r]'); if (!r) return;
      if (r.dataset.r === 'cvpdf') openApp('files', null, { doc: 'cv' }); else openApp(r.dataset.r);
    });
    return s;
  }
  function settingsGeneral(S) {
    var s = S.screen({ title: 'Général' });
    s.body.innerHTML = '<div style="height:20px"></div>' + group([row({ t: 'Informations', btn: true, chev: true, data: 'info' }), row({ t: 'Mise à jour logicielle', btn: true, chev: true, data: 'upd' })]) +
      group([row({ t: 'Langue et région', v: 'Français', chev: true }), row({ t: 'Date et heure', chev: true })]);
    s.body.addEventListener('click', function (e) {
      var r = e.target.closest('[data-r]'); if (!r) return;
      if (r.dataset.r === 'info') S.push(settingsInfo(S));
      else { var u = S.screen({ title: 'Mise à jour logicielle' }); u.body.innerHTML = '<div style="text-align:center;padding:60px 30px;color:var(--label2)"><div style="font-size:44px">✓</div><div style="font-size:17px;color:var(--label);font-weight:600;margin:8px 0 4px">Portfolio à jour</div>Version de décembre 2026 : alternance Resonances, L3 IA au Cnam, BTS SIO SISR obtenu et nouveau CV.</div>'; S.push(u); }
    });
    return s;
  }
  function settingsInfo(S) {
    var s = S.screen({ title: 'Informations' });
    var n = ALBUMS.reduce(function (a, b) { return a + b.items.length; }, 0);
    s.body.innerHTML = '<div style="height:20px"></div>' + group([row({ t: 'Nom', v: 'iPhone de Reda' }), row({ t: 'Version du portfolio', v: 'Décembre 2026' }), row({ t: 'Modèle', v: 'Portfolio iOS' })]) +
      group([row({ t: 'Poste', v: 'Alternant IT — Resonances' }), row({ t: 'Formation', v: 'L3 IA — Cnam' }), row({ t: 'Diplôme', v: 'BTS SIO SISR (2026)' })]) +
      group([row({ t: 'Applications', v: String(Object.keys(APPS).length) }), row({ t: 'Photos', v: String(n) }), row({ t: 'Documents', v: String(DOCS.length) })]);
    return s;
  }
  function settingsDisplay(S) {
    var s = S.screen({ title: 'Luminosité et affichage' });
    function render() {
      var m = themeMode(), t = effTheme(), w = wallHTML();
      s.body.innerHTML = '<div style="height:20px"></div><div class="ios-group-h">Apparence</div><div class="ios-group"><div class="ios-seg">' +
        [['light', 'Clair', ''], ['dark', 'Sombre', '<span class="pvdark"></span>']].map(function (o) { return '<button data-t="' + o[0] + '" class="' + (t === o[0] && m !== 'auto' || (m === 'auto' && t === o[0]) ? 'sel' : '') + '"><span class="pv">' + w + o[2] + '</span>' + o[1] + '<span class="rad"></span></button>'; }).join('') +
        '</div>' + row({ t: 'Automatique', right: '<span class="ios-switch' + (m === 'auto' ? ' on' : '') + '" data-sw="auto"></span>' }) + '</div>' +
        '<div class="ios-group-f" style="margin-top:7px">En automatique, le portfolio suit le réglage clair/sombre du téléphone.</div>' +
        group([row({ t: 'Luminosité', right: '<input type="range" min="20" max="100" value="' + Math.round(100 - parseFloat($('.ios-veil', R).style.opacity || 0) / .6 * 100) + '" style="flex:2;accent-color:var(--blue)">' })]);
      $$('.ios-seg button', s.body).forEach(function (b) { b.addEventListener('click', function () { setTheme(b.dataset.t); render(); }); });
      $('[data-sw="auto"]', s.body).addEventListener('click', function () { setTheme(themeMode() === 'auto' ? effTheme() : 'auto'); render(); });
      $('input[type=range]', s.body).addEventListener('input', function (e) { $('.ios-veil', R).style.opacity = (1 - e.target.value / 100) * .6; });
    }
    render();
    return s;
  }
  function settingsWall(S) {
    var s = S.screen({ title: 'Fond d’écran' });
    function render() {
      var cur = store.get('ios-wallpaper', 'ocean');
      s.body.innerHTML = '<div style="height:20px"></div><div class="ios-group"><div class="ios-seg">' + Object.keys(WALLPAPERS).map(function (k) { return '<button data-w="' + k + '" class="' + (k === cur ? 'sel' : '') + '"><span class="pv">' + WALLPAPERS[k].render() + '</span>' + WALLPAPERS[k].name + '<span class="rad"></span></button>'; }).join('') + '</div></div>';
      $$('[data-w]', s.body).forEach(function (b) { b.addEventListener('click', function () { store.set('ios-wallpaper', b.dataset.w); refreshWall(); render(); }); });
    }
    render();
    return s;
  }

  /* ── Photos ───────────────────────────────────────────────── */
  function buildPhotos(v, opts) {
    var S = makeStack(v), s = S.screen({ title: 'Albums', large: true });
    s.body.insertAdjacentHTML('beforeend', '<div class="ph-albums">' + ALBUMS.map(function (a) { return '<button class="ph-album" data-al="' + a.id + '"><div class="cv"><img src="' + enc(a.items[0].src) + '" alt="" loading="lazy"></div><b>' + esc(a.name) + '</b><span>' + a.items.length + '</span></button>'; }).join('') + '</div>');
    S.push(s, true);
    function album(id, instant) {
      var a = ALBUMS.filter(function (x) { return x.id === id; })[0]; if (!a) return;
      var p = S.screen({ title: a.name, white: true });
      p.body.innerHTML = '<div class="ph-grid">' + a.items.map(function (it, k) { return '<button data-k="' + k + '"><img src="' + enc(it.src) + '" alt="' + esc(it.name) + '" loading="lazy"></button>'; }).join('') + '</div><div class="ph-count">' + a.items.length + ' photos</div>';
      p.body.addEventListener('click', function (e) { var b = e.target.closest('[data-k]'); if (b) viewer(v, a, +b.dataset.k); });
      S.push(p, instant);
    }
    s.body.addEventListener('click', function (e) { var b = e.target.closest('[data-al]'); if (b) album(b.dataset.al); });
    if (opts.album) album(opts.album, true);
  }
  function viewer(v, a, k) {
    var light = effTheme() === 'light';
    var vw = h('<div class="ph-viewer' + (light ? ' light' : '') + '"><div class="ph-vtop"><button class="ios-nav-btn chev">' + G.chevL + '</button><div class="ttl"></div><span style="width:44px"></span></div><div class="ph-track">' +
      a.items.map(function (it) { return '<div class="ph-slide"><img src="' + enc(it.src) + '" alt="' + esc(it.name) + '"></div>'; }).join('') +
      '</div><div class="ph-vbot"><button aria-label="Partager">' + G.share + '</button><button aria-label="Favori">' + G.heart + '</button><button aria-label="Infos">' + G.info + '</button><button aria-label="Supprimer">' + G.trash + '</button></div></div>');
    v.appendChild(vw);
    var tr = $('.ph-track', vw), ttl = $('.ttl', vw);
    function upd() { var i = Math.round(tr.scrollLeft / tr.clientWidth); ttl.innerHTML = esc(a.items[i].name) + '<small>' + (i + 1) + ' sur ' + a.items.length + ' · ' + esc(a.name) + '</small>'; return i; }
    requestAnimationFrame(function () { tr.scrollLeft = k * tr.clientWidth; upd(); });
    tr.addEventListener('scroll', upd, { passive: true });
    tr.addEventListener('click', function () { vw.classList.toggle('chrome-off'); });
    $('.ios-nav-btn', vw).addEventListener('click', function () { vw.remove(); });
    var bb = $$('.ph-vbot button', vw);
    bb[0].addEventListener('click', function () { shareLink(a.items[upd()].src, a.items[upd()].name); });
    bb[1].addEventListener('click', function () { bb[1].style.color = bb[1].style.color ? '' : '#FF3B30'; });
    bb[2].addEventListener('click', function () { toast(a.name + ' · ' + (upd() + 1) + '/' + a.items.length); });
    bb[3].addEventListener('click', function () { toast('Lecture seule', '🔒'); });
  }

  /* ── Fichiers ─────────────────────────────────────────────── */
  function buildFiles(v, opts) {
    var S = makeStack(v), s = S.screen({ title: 'Récents', large: true });
    s.body.insertAdjacentHTML('beforeend', '<label class="ios-search">' + G.search + '<input type="search" placeholder="Rechercher"></label><div class="fi-grid">' +
      DOCS.map(function (d) { return '<button class="fi-item" data-d="' + d.id + '"><span class="th">' + I.icon('pdf') + '</span><b>' + esc(d.name) + '</b><span><i class="fi-tag" style="background:' + d.tag + '"></i>' + esc(d.info) + '</span></button>'; }).join('') + '</div>');
    $('input', s.body).addEventListener('input', function (e) { var q = norm(e.target.value); $$('.fi-item', s.body).forEach(function (b) { b.style.display = norm(b.textContent).indexOf(q) > -1 ? '' : 'none'; }); });
    S.push(s, true);
    function openDoc(id, instant) {
      var d = DOCS.filter(function (x) { return x.id === id; })[0]; if (!d) return;
      var p = S.screen({ title: d.name, right: '<button class="ios-nav-btn share" aria-label="Partager">' + G.share + '</button>' });
      p.body.parentNode.innerHTML = '<div class="pdf-wrap" style="height:100%"><iframe src="' + enc(d.src) + '#view=FitH" title="' + esc(d.name) + '"></iframe><a class="pdf-open" href="' + enc(d.src) + '" target="_blank" rel="noopener">Ouvrir le PDF</a></div>';
      $('.share', p.el).addEventListener('click', function () { shareLink(enc(d.src), d.name); });
      S.push(p, instant);
    }
    s.body.addEventListener('click', function (e) { var b = e.target.closest('[data-d]'); if (b) openDoc(b.dataset.d); });
    if (opts.doc) openDoc(opts.doc, true);
  }

  /* ── Safari ───────────────────────────────────────────────── */
  var FAVS = [
    { t: 'À propos', u: 'about.html', c: 'linear-gradient(135deg,#8E8E93,#5A5A5F)', l: 'R' },
    { t: 'Projets', u: 'projects.html', c: 'linear-gradient(135deg,#3B7BF6,#1B3FA8)', l: '⌘' },
    { t: 'Expériences', u: 'experiences.html', c: 'linear-gradient(135deg,#B66DFF,#6A2BD9)', l: '💼' },
    { t: 'CV', u: 'cv.html', c: 'linear-gradient(135deg,#FF8A3D,#F0530F)', l: 'CV' },
    { t: 'GitHub', u: LINKS.github, c: '#24292F', l: 'GH', ext: true },
    { t: 'LinkedIn', u: LINKS.linkedin, c: '#0A66C2', l: 'in', ext: true },
    { t: 'Contact', u: 'contact.html', c: 'linear-gradient(135deg,#5EEB78,#1DB43A)', l: '✆' }
  ];
  function buildSafari(v, opts) {
    v.classList.add('white');
    v.insertAdjacentHTML('beforeend', '<div class="sf-top"></div><div class="ios-view-body sf-body"><div class="sf-start"><h3>Favoris</h3><div class="sf-favs">' +
      FAVS.map(function (f) { return '<a class="sf-fav" href="' + esc(f.u) + '"' + (f.ext ? ' target="_blank" rel="noopener"' : '') + ' data-u="' + esc(f.u) + '"><span class="fv" style="background:' + f.c + ';font-size:' + (f.l.length > 1 ? 22 : 28) + 'px">' + f.l + '</span>' + esc(f.t) + '</a>'; }).join('') +
      '</div><h3>Rapport de confidentialité</h3><div class="sf-card">Ce portfolio est un site statique : <b>aucun traceur</b>, aucun cookie publicitaire. Les réglages (thème, fond d’écran) restent sur votre appareil.</div></div></div>' +
      '<iframe class="ios-frame sf-frame" title="Safari" style="display:none"></iframe>' +
      '<div class="sf-bar"><label class="sf-url">' + G.search + '<input type="text" placeholder="Rechercher ou saisir un nom de site" enterkeyhint="go" autocapitalize="off" autocomplete="off" spellcheck="false"></label>' +
      '<div class="sf-tools"><button data-t="back" disabled aria-label="Précédent">' + G.back + '</button><button data-t="fwd" disabled aria-label="Suivant">' + G.fwd + '</button><button data-t="share" aria-label="Partager">' + G.share + '</button><button data-t="book" aria-label="Favoris">' + G.book + '</button><button data-t="tabs" aria-label="Onglets">' + G.tabs + '</button></div></div>');
    var f = $('.sf-frame', v), start = $('.sf-body', v), url = $('.sf-url input', v), hist = [], pos = -1;
    function show(u, push) {
      if (!u) { f.style.display = 'none'; start.style.display = ''; url.value = ''; upd(); return; }
      if (/^https?:/.test(u) && new URL(u).host !== location.host) { window.open(u, '_blank', 'noopener'); toast('Ouvert dans un nouvel onglet', '↗'); return; }
      start.style.display = 'none'; f.style.display = ''; f.src = u;
      if (push !== false) { hist = hist.slice(0, pos + 1); hist.push(u); pos = hist.length - 1; }
      url.value = u.replace(/^https?:\/\//, '').replace(/\/$/, ''); upd();
    }
    function upd() { $('[data-t="back"]', v).disabled = pos < 0; $('[data-t="fwd"]', v).disabled = pos >= hist.length - 1; }
    f.addEventListener('load', function () {
      try {
        if (f.style.display === 'none') return;
        var d = f.contentDocument; if (!d || !d.documentElement) return;
        d.documentElement.classList.add('in-mac', 'in-ios'); d.documentElement.setAttribute('data-theme', effTheme());
        url.value = (d.title ? cleanTitle(d.title) : f.contentWindow.location.pathname.split('/').pop());
      } catch (e) {}
    });
    v.addEventListener('click', function (e) {
      var a = e.target.closest('.sf-fav'); if (a) { e.preventDefault(); show(a.dataset.u); return; }
      var t = e.target.closest('[data-t]'); if (!t) return;
      var k = t.dataset.t;
      if (k === 'back') { if (pos > 0) { pos--; show(hist[pos], false); } else { pos = -1; show(''); } }
      else if (k === 'fwd') { if (pos < hist.length - 1) { pos++; show(hist[pos], false); } }
      else if (k === 'share') { var u = ''; try { u = f.style.display === 'none' ? location.href : f.contentWindow.location.href; } catch (x) { u = hist[pos] || location.href; } shareLink(u); }
      else if (k === 'book' || k === 'tabs') show('');
    });
    url.addEventListener('focus', function () { url.select(); });
    url.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter') return;
      var q = url.value.trim(); url.blur(); if (!q) return;
      var nq = norm(q), m = Object.keys(APPS).filter(function (id) { return APPS[id].page && norm(APPS[id].name + ' ' + APPS[id].kw + ' ' + APPS[id].page).indexOf(nq) > -1; })[0];
      if (/^https?:\/\//.test(q)) show(q);
      else if (/^[\w-]+\.html$/.test(q)) show(q);
      else if (m) show(APPS[m].page);
      else if (/\.[a-z]{2,}/.test(q) && q.indexOf(' ') < 0) show('https://' + q);
      else { window.open('https://duckduckgo.com/?q=' + encodeURIComponent(q), '_blank', 'noopener'); toast('Recherche ouverte dans un onglet', '↗'); }
    });
    if (opts.url) show(opts.url);
  }

  /* ── Mail ─────────────────────────────────────────────────── */
  function buildMail(v) {
    v.classList.add('white');
    v.insertAdjacentHTML('beforeend', '<div class="ml-sheet"><div class="ml-head"><button class="ml-cancel">Annuler</button><span></span><button class="ml-send" aria-label="Envoyer" aria-disabled="true">' + G.send + '</button></div>' +
      '<div style="padding:0 16px 6px"><h2 style="margin:0;font-size:28px;font-weight:700;letter-spacing:-.02em" class="ml-title">Nouveau message</h2></div>' +
      '<div class="ml-f">À :<span class="ml-chip">Reda Bouali</span></div>' +
      '<div class="ml-f">Cc/Cci, De :<input type="email" placeholder="votre adresse (facultatif)" autocomplete="email"></div>' +
      '<div class="ml-f">Objet :<input class="ml-subj" type="text" placeholder="" value="Contact depuis votre portfolio"></div>' +
      '<textarea class="ml-body" placeholder="Bonjour Reda,"></textarea>' +
      '<div class="ml-sig">Envoyé de mon iPhone</div>' +
      '<div class="ml-alt"><a class="ml-tel" href="#">' + G.phone.replace('<svg', '<svg width="17" height="17" fill="none" stroke="currentColor" stroke-width="2"') + 'Appeler</a><a href="' + LINKS.linkedin + '" target="_blank" rel="noopener">LinkedIn</a></div></div>');
    var body = $('.ml-body', v), subj = $('.ml-subj', v), send = $('.ml-send', v);
    function check() { send.setAttribute('aria-disabled', body.value.trim() ? 'false' : 'true'); }
    body.addEventListener('input', check); subj.addEventListener('input', function () { $('.ml-title', v).textContent = subj.value || 'Nouveau message'; });
    $('.ml-cancel', v).addEventListener('click', function () { closeApp(); });
    send.addEventListener('click', function () {
      if (!body.value.trim()) { body.focus(); return; }
      if (!PROFILE.email) { openApp('contact'); return; }
      location.href = 'mailto:' + PROFILE.email + '?subject=' + encodeURIComponent(subj.value) + '&body=' + encodeURIComponent(body.value + '\n\nEnvoyé de mon iPhone');
      toast('Message prêt dans Mail', '✉️');
    });
    $('.ml-tel', v).addEventListener('click', function (e) { if (!PROFILE.tel) { e.preventDefault(); openApp('contact'); } });
    refreshMail();
    setTimeout(function () { body.focus(); }, 500);
  }
  function refreshMail() {
    var c = $('#ios .ml-chip'); if (c && PROFILE.email) c.title = PROFILE.email;
    var t = $('#ios .ml-tel'); if (t && PROFILE.tel) t.href = 'tel:' + PROFILE.tel;
  }

  /* ── Démarrage ────────────────────────────────────────────── */
  function init() {
    if (!I) return;
    build();
    var q = new URLSearchParams(location.search);
    var unlocked = false; try { unlocked = sessionStorage.getItem('ios-unlocked') === '1'; } catch (e) {}
    if (q.has('skip') || unlocked) { lock.style.transition = 'none'; unlock(); requestAnimationFrame(function () { lock.style.transition = ''; }); }
    var o = q.get('open'); if (o && APPS[o]) { if (R.classList.contains('locked')) pendingApp = o; else setTimeout(function () { openApp(o); }, 100); }
    doc.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { if (ctx && ctx.classList.contains('open')) hideCtx(); else if (cc.classList.contains('open')) closeCC(); else if (spot.classList.contains('open')) closeSpot(); else if (cur) closeApp(); }
    });
  }
  window.initIOS = init;
})();
