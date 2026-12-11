# Game Shelf

A small static games portal for GitHub Pages. It uses plain HTML, CSS, and JavaScript; there is no build step, server, external embed, or external game runtime request.

## What's included

- Home grid with search and category filters
- Browser-saved favourites and light/dark setting
- Individual pages for 2048, Snake, Memory Match, Space Invaders, and Varooom 3D
- The games are adapted from the MIT-licensed [Web Games collection](https://github.com/mashukui/web-games). Their shared language helper is stored locally as `i18n.js`; the applicable licence is in `licenses/web-games-MIT.txt`.
- Space Invaders is hosted locally from [total-function/SpaceInvaders](https://github.com/total-function/SpaceInvaders). Its MIT notice, plus notices for bundled Phaser and RequireJS libraries, are in `licenses/`.
- Varooom 3D's ROM and GBA emulator are hosted from this repository; there is no itch.io embed or external runtime request.
- Keyboard and touch controls are provided by the included games.

## Licence notes

- [Varooom 3D](https://gvaliente.itch.io/varooom-3d) code is zlib-licensed and its assets are CC BY-NC-SA 4.0. The emulator uses GBA.Ninja / VisualBoyAdvance-M under GPL-2.0-or-later; notices and source links are in `licenses/`.
- Gaia Maker is not included: its [source repository](https://github.com/garkimasera/gaia-maker) warns that some prebuilt assets are non-free and must not be redistributed. The playable web build is hosted by itch.io, so I did not add an external link instead.
- Varooom 3D's CC BY-NC-SA assets require noncommercial use. Keep the site free of ads and paid access unless you get separate permission.

The games run from files in this repository. Credit and licence notices are kept with the files. Check the licence and retain the required notices whenever adding or replacing third-party games.

## Put it on GitHub Pages

1. Upload the contents of this folder directly into your repository root, so `index.html` sits at the top level (do not upload the outer `games-portal` folder itself).
2. Commit the uploaded files to the `main` branch.
3. Open the repository's **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and the `/ (root)` folder, then save.
5. Wait for GitHub Pages to finish publishing. The site address appears in the Pages settings.

GitHub Pages can host static files for free on public repositories. A school may still block GitHub or the published site, so this setup does not guarantee access on a school network.
