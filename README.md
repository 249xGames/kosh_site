# kosh_site

The official public site for **Kush — Dawn of Civilization** (كوش — فجر الحضارة), published from this repository by GitHub Pages. It is one page of plain HTML, CSS and a little JavaScript with no build step — `index.html`, `assets/css/site.css`, `assets/js/site.js` — bilingual with Arabic first and an English toggle, and the art and fonts under `assets/` are the game's own. This repository also hosts the game's art. The release tagged `art` holds `manifest.json` and the three plate packs (`art-high`, `art-standard`, `art-data`), and the game downloads its plates from that release: `scripts/art/ArtSource.gd` in [249xGames/kosh_game](https://github.com/249xGames/kosh_game) sets its base URL to `https://github.com/249xGames/kosh_site/releases/download/art`. The site itself does not fetch from it; `assets/img/` holds its own web-sized copies. **Do not delete or retag the `art` release, and do not rename its assets** — a shipped game is reading them.

## Editing

Change the files on `main`. Pages serves the branch directly, so a commit is the deploy. `assets/img/` holds web-sized copies of the game art (the originals live in the game repository), and `assets/fonts/` holds subsets of the game's Noto Naskh and Noto Kufi Arabic faces.
