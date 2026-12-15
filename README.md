# Portfolio — Reda Bouali

Alternant IT chez Resonances · L3 Informatique option IA (Cnam) · ex-BTS SIO SISR.

Site statique (HTML/CSS/JS, sans framework) hébergé sur GitHub Pages.

## Interfaces

- **Ordinateur** : `index.html` reproduit un bureau macOS (écran de démarrage et de connexion, barre de menus, Dock avec agrandissement, fenêtres déplaçables et redimensionnables, Finder, Launchpad, Spotlight `⌘K`, Centre de contrôle, notifications, Terminal, Réglages Système, Safari, Mail, Aperçu, Photos).
  - `assets/macos.css` : styles du bureau
  - `assets/icons.js` : icônes des apps (SVG dessinés pour le site)
  - `assets/macos.js` : gestionnaire de fenêtres et applications
- **Mobile** : `mobile-detect.js` charge l'interface iOS (`assets/ios.css`, `assets/ios.js`).

Les sections (`about.html`, `experiences.html`, `skills.html`, `projects.html`, `missions.html`, `pix.html`, `imagix.html`, `cv.html`, `contact.html`) restent des pages autonomes. Ouvertes dans une fenêtre du bureau, elles masquent leur propre barre de navigation (classe `in-mac`).

Astuces : `index.html?skip` saute le démarrage, `index.html?open=projects` ouvre directement une app.
