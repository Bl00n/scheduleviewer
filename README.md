# Game Shelf

A small static games portal for GitHub Pages. It uses plain HTML, CSS, and JavaScript; there is no build step, server, external embed, or external game runtime request.

## What's included

- Home grid with search and category filters
- Browser-saved favourites and light/dark setting
- Individual pages for 2048, Snake, Memory Match, and Space Invaders
- The games are adapted from the MIT-licensed [Web Games collection](https://github.com/mashukui/web-games). Their shared language helper is stored locally as `i18n.js`; the applicable licence is in `licenses/web-games-MIT.txt`.
- Space Invaders is hosted locally from [total-function/SpaceInvaders](https://github.com/total-function/SpaceInvaders). Its MIT notice, plus notices for bundled Phaser and RequireJS libraries, are in `licenses/`.
- Gaia Maker and Varooom 3D are link-only entries that open their itch.io pages; their game files are not copied into this site.
- Keyboard and touch controls are provided by the included games.

## Licence notes for the link-only games

- [Gaia Maker](https://garkimasera.itch.io/gaia-maker) lists GPL-3.0 code and CC BY 4.0 assets (font files excepted). Its playable browser build remains on itch.io.
- [Varooom 3D](https://gvaliente.itch.io/varooom-3d) lists zlib-licensed code and CC BY-NC-SA 4.0 assets. The portal links to the original game instead of bundling its ROM or an emulator.

The locally hosted games do not load from external game sites. Gaia Maker and Varooom 3D open on itch.io. Credit and licence notices are kept with the files. Check the licence and retain the required notices whenever adding or replacing third-party games.

## Put it on GitHub Pages

1. Upload the contents of this folder directly into your repository root, so `index.html` sits at the top level (do not upload the outer `games-portal` folder itself).
2. Commit the uploaded files to the `main` branch.
3. Open the repository's **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and the `/ (root)` folder, then save.
5. Wait for GitHub Pages to finish publishing. The site address appears in the Pages settings.

GitHub Pages can host static files for free on public repositories. A school may still block GitHub or the published site, so this setup does not guarantee access on a school network.
