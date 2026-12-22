/* ════════════════════════════════════════════════════════════
   Icônes façon macOS (SVG dessinés à la main pour ce portfolio)
   icon(nom) renvoie un <svg> avec des identifiants uniques,
   pour que les dégradés s'affichent même si plusieurs copies
   existent (Dock, Launchpad, Finder…).
════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  var n = 0;
  var SQ = 'x="8" y="8" width="84" height="84" rx="19"';
  var DAY = new Date().getDate();
  var MON = ['JANV.', 'FÉVR.', 'MARS', 'AVR.', 'MAI', 'JUIN', 'JUIL.', 'AOÛT', 'SEPT.', 'OCT.', 'NOV.', 'DÉC.'][new Date().getMonth()];
  var WD = ['dimanche','lundi','mardi','mercredi','jeudi','vendredi','samedi'][new Date().getDay()];

  function g(id, a, b, x2, y2) {
    return '<linearGradient id="' + id + '" x1="0" y1="0" x2="' + (x2 || 0) + '" y2="' + (y2 == null ? 1 : y2) + '"><stop offset="0" stop-color="' + a + '"/><stop offset="1" stop-color="' + b + '"/></linearGradient>';
  }
  function shine(id) {
    return '<rect ' + SQ + ' fill="url(#' + id + 'sh)"/>' ;
  }
  function shineDef(id) {
    return '<linearGradient id="' + id + 'sh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/></linearGradient>';
  }

  var D = {
    finder: function (i) {
      return '<defs>' + g(i + 'a', '#2BB5F8', '#1170E0') + g(i + 'b', '#F5F8FB', '#D9E2EC') + '<clipPath id="' + i + 'c"><rect ' + SQ + '/></clipPath></defs>' +
        '<g clip-path="url(#' + i + 'c)"><rect x="8" y="8" width="84" height="84" fill="url(#' + i + 'b)"/>' +
        '<path d="M8 8h48c-6 12-10 26-10 40h7c-1 6-1 12 0 18-3 1-5 9-5 26H8z" fill="url(#' + i + 'a)"/></g>' +
        '<path d="M56 8c-6 12-10 26-10 40h7c-1 6-1 12 0 18" fill="none" stroke="#0c2d52" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<rect x="30" y="30" width="4" height="12" rx="2" fill="#0c2d52"/><rect x="66" y="30" width="4" height="12" rx="2" fill="#0c2d52"/>' +
        '<path d="M26 66c14 9 34 9 48 0" fill="none" stroke="#0c2d52" stroke-width="2.6" stroke-linecap="round"/>';
    },
    launchpad: function (i) {
      var c = ['#FF5F57', '#FEBC2E', '#28C840', '#36A3F7', '#A55EEA', '#FF7AB6', '#F7821B', '#5AC8FA', '#62BA46'], s = '';
      for (var r = 0; r < 3; r++) for (var k = 0; k < 3; k++) s += '<rect x="' + (25 + k * 19) + '" y="' + (25 + r * 19) + '" width="13" height="13" rx="3.5" fill="' + c[r * 3 + k] + '"/>';
      return '<defs>' + g(i + 'a', '#F2F3F5', '#C9CCD2') + '</defs><rect ' + SQ + ' fill="url(#' + i + 'a)"/>' + s;
    },
    safari: function (i) {
      var t = '';
      for (var a = 0; a < 360; a += 15) {
        var r = a * Math.PI / 180, l = a % 45 === 0 ? 30 : 33;
        t += '<line x1="' + (50 + Math.cos(r) * l) + '" y1="' + (50 + Math.sin(r) * l) + '" x2="' + (50 + Math.cos(r) * 35) + '" y2="' + (50 + Math.sin(r) * 35) + '" stroke="#fff" stroke-opacity=".8" stroke-width="1.2"/>';
      }
      return '<defs>' + g(i + 'a', '#FFFFFF', '#E1E4E8') + '<radialGradient id="' + i + 'b" cx=".5" cy=".3" r=".75"><stop offset="0" stop-color="#1DBDF9"/><stop offset="1" stop-color="#1765E0"/></radialGradient></defs>' +
        '<rect ' + SQ + ' fill="url(#' + i + 'a)"/><circle cx="50" cy="50" r="37" fill="url(#' + i + 'b)"/>' + t +
        '<path d="M50 50 L72 28 L56 56 Z" fill="#FF3B30"/><path d="M50 50 L28 72 L44 44 Z" fill="#fff"/>';
    },
    mail: function (i) {
      return '<defs>' + g(i + 'a', '#3FB8FF', '#1267E8') + shineDef(i) + '</defs><rect ' + SQ + ' fill="url(#' + i + 'a)"/>' + shine(i) +
        '<rect x="22" y="32" width="56" height="38" rx="4" fill="#fff"/><path d="M23 34 L50 55 L77 34" fill="none" stroke="#B7CCE8" stroke-width="2.4" stroke-linejoin="round"/>';
    },
    contacts: function (i) {
      return '<defs>' + g(i + 'a', '#C9A97E', '#9C7A52') + g(i + 'b', '#FBFAF7', '#E9E4DA') + '</defs><rect ' + SQ + ' fill="url(#' + i + 'a)"/>' +
        '<rect x="22" y="14" width="62" height="72" rx="6" fill="url(#' + i + 'b)"/><rect x="16" y="24" width="8" height="10" rx="2" fill="#7B5B37"/><rect x="16" y="45" width="8" height="10" rx="2" fill="#7B5B37"/><rect x="16" y="66" width="8" height="10" rx="2" fill="#7B5B37"/>' +
        '<circle cx="53" cy="42" r="11" fill="#9A9AA0"/><path d="M33 74c2-12 10-18 20-18s18 6 20 18z" fill="#9A9AA0"/>';
    },
    calendar: function (i) {
      return '<defs>' + g(i + 'a', '#FFFFFF', '#ECECEC') + '</defs><rect ' + SQ + ' fill="url(#' + i + 'a)"/>' +
        '<text x="50" y="32" text-anchor="middle" font-family="-apple-system,Inter,Helvetica,Arial" font-size="13" font-weight="600" fill="#FF3B30">' + MON + '</text>' +
        '<text x="50" y="76" text-anchor="middle" font-family="-apple-system,Inter,Helvetica,Arial" font-size="44" font-weight="300" fill="#1d1d1f">' + DAY + '</text>';
    },
    skills: function (i) {
      return '<defs>' + g(i + 'a', '#B66DFF', '#6A2BD9') + shineDef(i) + '</defs><rect ' + SQ + ' fill="url(#' + i + 'a)"/>' + shine(i) +
        '<circle cx="50" cy="54" r="25" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="7" stroke-dasharray="118 200" transform="rotate(150 50 54)"/>' +
        '<circle cx="50" cy="54" r="25" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-dasharray="80 200" transform="rotate(150 50 54)"/>' +
        '<path d="M52 36 L42 56 H50 L47 72 L59 50 H51 Z" fill="#fff"/>';
    },
    projects: function (i) {
      return '<defs>' + g(i + 'a', '#3B7BF6', '#1B3FA8') + shineDef(i) + '</defs><rect ' + SQ + ' fill="url(#' + i + 'a)"/>' + shine(i) +
        '<rect x="20" y="26" width="60" height="44" rx="5" fill="#0E1A3A"/><rect x="20" y="26" width="60" height="9" rx="5" fill="#26365F"/>' +
        '<circle cx="26" cy="30.5" r="1.8" fill="#FF5F57"/><circle cx="32" cy="30.5" r="1.8" fill="#FEBC2E"/><circle cx="38" cy="30.5" r="1.8" fill="#28C840"/>' +
        '<path d="M38 46 L30 53 L38 60 M62 46 L70 53 L62 60 M54 43 L46 63" fill="none" stroke="#7FD0FF" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<rect x="30" y="74" width="40" height="5" rx="2.5" fill="#fff" fill-opacity=".85"/>';
    },
    missions: function (i) {
      return '<defs>' + g(i + 'a', '#FFFFFF', '#EDEDED') + '</defs><rect ' + SQ + ' fill="url(#' + i + 'a)"/>' +
        '<circle cx="28" cy="32" r="5.5" fill="#0A84FF"/><circle cx="28" cy="50" r="5.5" fill="#FF3B30"/><circle cx="28" cy="68" r="5.5" fill="#FF9500"/>' +
        '<circle cx="28" cy="32" r="2.4" fill="#fff"/>' +
        '<rect x="40" y="30" width="36" height="4" rx="2" fill="#C7C7CC"/><rect x="40" y="48" width="30" height="4" rx="2" fill="#C7C7CC"/><rect x="40" y="66" width="34" height="4" rx="2" fill="#C7C7CC"/>';
    },
    certs: function (i) {
      return '<defs>' + g(i + 'a', '#2C2C2E', '#0B0B0C') + g(i + 'b', '#FFE27A', '#E3A008') + '</defs><rect ' + SQ + ' fill="url(#' + i + 'a)"/>' +
        '<path d="M38 18 L46 42 L54 42 L62 18 Z" fill="#0A84FF"/><path d="M44 18 L50 36 L56 18 Z" fill="#FF3B30"/>' +
        '<circle cx="50" cy="60" r="20" fill="url(#' + i + 'b)"/><circle cx="50" cy="60" r="14" fill="none" stroke="#B57A00" stroke-width="1.6"/>' +
        '<path d="M50 50 L53 57 L60 57 L54.5 61.5 L56.5 69 L50 64.5 L43.5 69 L45.5 61.5 L40 57 L47 57 Z" fill="#B57A00"/>';
    },
    preview: function (i) {
      return '<defs>' + g(i + 'a', '#E9EEF5', '#B9C3D1') + g(i + 'b', '#7CC7FF', '#2E7CF6') + '</defs><rect ' + SQ + ' fill="url(#' + i + 'a)"/>' +
        '<rect x="24" y="16" width="46" height="60" rx="3" fill="#fff" stroke="#c9ced8"/><rect x="30" y="24" width="34" height="22" rx="2" fill="url(#' + i + 'b)"/>' +
        '<path d="M30 46 L40 36 L48 44 L54 39 L64 46 Z" fill="#34C759"/><rect x="30" y="52" width="30" height="3" rx="1.5" fill="#c9ced8"/><rect x="30" y="58" width="24" height="3" rx="1.5" fill="#c9ced8"/>' +
        '<circle cx="62" cy="64" r="11" fill="#fff" fill-opacity=".6" stroke="#5E6672" stroke-width="3.5"/><path d="M70 72 L80 82" stroke="#5E6672" stroke-width="6" stroke-linecap="round"/>';
    },
    photos: function (i) {
      var cols = ['#FDB833', '#F78C2B', '#EE4B5F', '#C24D9B', '#7D5BC6', '#3E8EE8', '#3EB89C', '#8DC63F'], s = '';
      for (var k = 0; k < 8; k++) s += '<ellipse cx="50" cy="33" rx="9.5" ry="17" fill="' + cols[k] + '" fill-opacity=".88" transform="rotate(' + (k * 45) + ' 50 50)" style="mix-blend-mode:multiply"/>';
      return '<defs>' + g(i + 'a', '#FFFFFF', '#F0F0F0') + '</defs><rect ' + SQ + ' fill="url(#' + i + 'a)"/>' + s;
    },
    terminal: function (i) {
      return '<defs>' + g(i + 'a', '#D9DADC', '#9FA2A8') + '</defs><rect ' + SQ + ' fill="url(#' + i + 'a)"/><rect x="14" y="16" width="72" height="66" rx="9" fill="#1E1E1E"/>' +
        '<path d="M24 34 L34 42 L24 50" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><rect x="38" y="47" width="16" height="4" rx="2" fill="#fff"/>';
    },
    settings: function (i) {
      var t = '';
      for (var a = 0; a < 360; a += 30) t += '<rect x="46" y="17" width="8" height="12" rx="2" fill="#5E6168" transform="rotate(' + a + ' 50 50)"/>';
      return '<defs>' + g(i + 'a', '#C6C8CD', '#7D8087') + g(i + 'b', '#9EA1A8', '#5C5F66') + '</defs><rect ' + SQ + ' fill="url(#' + i + 'a)"/>' +
        '<circle cx="50" cy="50" r="31" fill="#3A3C41"/>' + t + '<circle cx="50" cy="50" r="22" fill="url(#' + i + 'b)"/><circle cx="50" cy="50" r="9" fill="#3A3C41"/><circle cx="50" cy="50" r="5" fill="#C6C8CD"/>';
    },
    contact: function (i) {
      return '<defs>' + g(i + 'a', '#5EEB78', '#1DB43A') + shineDef(i) + '</defs><rect ' + SQ + ' fill="url(#' + i + 'a)"/>' + shine(i) +
        '<path d="M37 26c2 0 4 6 5 9 1 3-3 5-3 7 1 5 8 13 13 14 2 0 4-4 7-3 3 1 9 3 9 5 0 4-5 9-9 9-14 0-30-16-30-30 0-4 5-9 8-11z" fill="#fff"/>';
    },
    imagix: function () { return null; },
    loisirs: function (i) {
      return '<defs>' + g(i + 'a', '#FF6FA5', '#D81E6B') + shineDef(i) + '</defs><rect ' + SQ + ' fill="url(#' + i + 'a)"/>' + shine(i) +
        '<path d="M35 34 H65 C76 34 80 46 82 58 C84 70 74 75 67 67 L62 61 H38 L33 67 C26 75 16 70 18 58 C20 46 24 34 35 34 Z" fill="#fff"/>' +
        '<path d="M37 41 V53 M31 47 H43" stroke="#D81E6B" stroke-width="4.4" stroke-linecap="round"/>' +
        '<circle cx="60" cy="50.5" r="3.2" fill="#D81E6B"/><circle cx="67" cy="43.5" r="3.2" fill="#D81E6B"/>';
    },
    trash: function (i) {
      return '<defs>' + g(i + 'a', '#F4F6F8', '#C9CED6') + '</defs>' +
        '<path d="M22 26 H78 L72 88 Q71 92 67 92 H33 Q29 92 28 88 Z" fill="url(#' + i + 'a)" fill-opacity=".92" stroke="#A9AFB8" stroke-width="1"/>' +
        '<ellipse cx="50" cy="26" rx="28" ry="5" fill="#E7EAEE" stroke="#A9AFB8" stroke-width="1"/>' +
        '<path d="M36 34 L39 86 M50 34 V87 M64 34 L61 86" stroke="#A9AFB8" stroke-width="1.6"/>';
    },
    trashFull: function (i) { return D.trash(i) + '<path d="M32 26 Q40 10 52 18 Q62 8 70 24" fill="#fff" stroke="#bbb"/>'; },
    folder: function (i) {
      return '<defs>' + g(i + 'a', '#7DD0FB', '#3EA7EE') + g(i + 'b', '#A3DDFC', '#66BEF4') + '</defs>' +
        '<path d="M10 24 Q10 18 16 18 H38 Q42 18 44 21 L47 25 H84 Q90 25 90 31 V78 Q90 84 84 84 H16 Q10 84 10 78 Z" fill="url(#' + i + 'a)"/>' +
        '<path d="M10 36 Q10 31 15 31 H85 Q90 31 90 36 V78 Q90 84 84 84 H16 Q10 84 10 78 Z" fill="url(#' + i + 'b)"/>' +
        '<path d="M10 36 Q10 31 15 31 H85 Q90 31 90 36" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="1"/>';
    },
    pdf: function (i) {
      return '<path d="M24 8 H62 L80 26 V90 Q80 92 78 92 H24 Q22 92 22 90 V10 Q22 8 24 8 Z" fill="#fff" stroke="#c8c8cc" stroke-width="1"/><path d="M62 8 V26 H80" fill="#ececef" stroke="#c8c8cc" stroke-width="1"/>' +
        '<rect x="30" y="34" width="38" height="3" rx="1.5" fill="#d4d4d8"/><rect x="30" y="41" width="32" height="3" rx="1.5" fill="#d4d4d8"/><rect x="30" y="48" width="36" height="3" rx="1.5" fill="#d4d4d8"/><rect x="30" y="55" width="26" height="3" rx="1.5" fill="#d4d4d8"/>' +
        '<rect x="30" y="68" width="40" height="15" rx="3" fill="#E5322D"/><text x="50" y="79.5" text-anchor="middle" font-family="-apple-system,Inter,Helvetica,Arial" font-size="11" font-weight="800" fill="#fff">PDF</text>';
    },
    html: function (i) {
      return '<path d="M24 8 H62 L80 26 V90 Q80 92 78 92 H24 Q22 92 22 90 V10 Q22 8 24 8 Z" fill="#fff" stroke="#c8c8cc" stroke-width="1"/><path d="M62 8 V26 H80" fill="#ececef" stroke="#c8c8cc" stroke-width="1"/>' +
        '<circle cx="51" cy="52" r="17" fill="#1E90FF"/><path d="M34 52 H68 M51 35 C43 44 43 60 51 69 C59 60 59 44 51 35" fill="none" stroke="#fff" stroke-width="2"/>' +
        '<text x="51" y="86" text-anchor="middle" font-family="-apple-system,Inter,Helvetica,Arial" font-size="9" font-weight="700" fill="#8e8e93">HTML</text>';
    },
    hd: function (i) {
      return '<defs>' + g(i + 'a', '#F1F2F4', '#B9BDC4') + '</defs><rect x="10" y="28" width="80" height="46" rx="8" fill="url(#' + i + 'a)" stroke="#9EA3AB"/>' +
        '<rect x="10" y="60" width="80" height="14" rx="0" fill="#000" fill-opacity=".06"/><circle cx="78" cy="66" r="2.5" fill="#34C759"/>' +
        '<rect x="18" y="64" width="40" height="3" rx="1.5" fill="#9EA3AB"/>';
    },
    cloud: function (i) {
      return '<path d="M30 70 Q16 70 16 57 Q16 45 29 44 Q31 28 48 28 Q61 28 66 40 Q84 39 84 55 Q84 70 68 70 Z" fill="#5AB0FF"/>';
    }
  };

  function icon(name) {
    if (name === 'imagix') return '<img src="imagix-icon-clean.png" alt="" style="border-radius:22%;padding:8%;box-sizing:border-box">';
    var f = D[name] || D.folder;
    var id = 'mi' + (++n);
    return '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' + f(id) + '</svg>';
  }

  /* Pictogrammes des barres latérales / barre de menus (style SF Symbols, trait) */
  var P = {
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    apps: '<path d="M5 3h5v5H5zM14 3h5v5h-5zM5 14h5v5H5zM14 14h5v5h-5z"/>',
    desktop: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
    doc: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/>',
    download: '<circle cx="12" cy="12" r="9"/><path d="M12 7v9M8 12l4 4 4-4"/>',
    airdrop: '<circle cx="12" cy="12" r="2"/><path d="M8 16a6 6 0 1 1 8 0M5 19a10 10 0 1 1 14 0"/>',
    home: '<path d="M4 11l8-7 8 7v9H4z"/><path d="M10 20v-6h4v6"/>',
    cloud: '<path d="M7 18a4 4 0 0 1-.5-8A6 6 0 0 1 18 9a4.5 4.5 0 0 1-.5 9z"/>',
    hd: '<rect x="3" y="7" width="18" height="10" rx="2"/><circle cx="17" cy="12" r="1"/>',
    trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
    photo: '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-8 8"/>',
    folder: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
    star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
    person: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8"/>',
    back: '<path d="M15 5l-7 7 7 7"/>',
    fwd: '<path d="M9 5l7 7-7 7"/>',
    grid: '<path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z"/>',
    list: '<path d="M8 6h13M8 12h13M8 18h13M3.5 6h.01M3.5 12h.01M3.5 18h.01"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
    share: '<path d="M12 3v12M8 7l4-4 4 4M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/>',
    reload: '<path d="M20 12a8 8 0 1 1-2.3-5.7M20 4v5h-5"/>',
    sidebar: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16"/>',
    send: '<path d="M22 2L11 13M22 2l-7 20-4-9-9-4z"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    ext: '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
    zoomin: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4M8 11h6M11 8v6"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.01"/>'
  };
  function pict(name, cls) {
    return '<svg class="' + (cls || 'sbi') + '" viewBox="0 0 24 24">' + (P[name] || '') + '</svg>';
  }

  var APPLE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701"/></svg>';

  window.MacIcons = { icon: icon, pict: pict, APPLE: APPLE, WD: WD };
})();
