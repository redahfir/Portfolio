# Portfolio — Reda Bouali

Alternant IT chez Resonances · L3 Informatique option IA (Cnam) · ex-BTS SIO SISR.

Site statique (HTML/CSS/JS, sans framework) hébergé sur GitHub Pages.

## Interfaces

- **Ordinateur** : `index.html` reproduit un bureau macOS (écran de démarrage et de connexion, barre de menus, Dock avec agrandissement, fenêtres déplaçables et redimensionnables, Finder, Launchpad, Spotlight `⌘K`, Centre de contrôle, notifications, Terminal, Réglages Système, Safari, Mail, Aperçu, Photos).
  - `assets/macos.css` : styles du bureau
  - `assets/icons.js` : icônes des apps (SVG dessinés pour le site)
  - `assets/macos.js` : gestionnaire de fenêtres et applications
- **Mobile** : `mobile-detect.js` choisit l'interface au chargement. Téléphone ou fenêtre de moins de 900 px (iPad en portrait compris) : interface iOS (`assets/ios.css`, `assets/ios.js`). Sinon : bureau macOS. Seuls les fichiers de l'interface choisie sont téléchargés.

Les sections (`about.html`, `experiences.html`, `skills.html`, `projects.html`, `missions.html`, `pix.html`, `imagix.html`, `loisirs.html`, `cv.html`, `contact.html`) restent des pages autonomes. Ouvertes dans une fenêtre du bureau, elles masquent leur propre barre de navigation (classe `in-mac`).

Astuces : `index.html?skip` saute le démarrage, `index.html?open=projects` ouvre directement une app.

## Autres fichiers

- `assets/fonts/` : polices Inter, Manrope et JetBrains Mono hébergées sur le site (plus d'appel à Google Fonts).
- `assets/favicon.svg`, `assets/favicon-32.png`, `assets/apple-touch-icon.png` : icônes du site (monogramme RB).
- `assets/og-image.jpg` : aperçu affiché quand le lien est partagé (LinkedIn, Messenger, Discord…).
- `assets/loisirs/` : illustrations originales (SVG) de la page Loisirs, à préférer aux visuels officiels des jeux et des séries, protégés par le droit d'auteur.
- `sitemap.xml` et `404.html` : référencement et page d'erreur.
- `docs/cv-source.html` : source du CV PDF. Pour le régénérer : l'ouvrir dans Chrome, « Imprimer → Enregistrer au format PDF » (A4, sans marges), puis remplacer `docs/CV REDA BOUALI.pdf` et la copie à la racine.
- Les captures sont en WebP. Pensez à masquer identifiants, IP et noms internes avant d'en ajouter.
