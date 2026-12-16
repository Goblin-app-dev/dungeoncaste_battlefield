# The Weeping Warrens & Midgaard Art Package

All 70 primary assets (`2` maps, `12` mob/boss portraits, `56` rooms) and `15` high-res room alternates have been converted to **strictly greyscale JPEGs** using the exact `FINISH_V1` tone-curve, vignette, and deterministic grain pipeline from `art/finish.mjs` (`quality: 88`).

## Directory Layout
- `public/images/maps/midgaard.jpg` (`1536×1024` — updated Midgaard map with relocated Arena/Dump and 20% smaller Market Square ATM)
- `public/images/maps/weeping-warrens.jpg` (`1536×1024` — 5-tier subterranean cutaway map of The Weeping Warrens)
- `public/images/mobs/<id>.jpg` (`640×640` — all 11 Faceless/mutated mobs + `waxen_echo.jpg`)
- `public/images/rooms/war_01.jpg` – `war_56.jpg` (`1024×416` — all 56 dungeon rooms)
- `alternates/` (`1024×416` — alternate 21:9 renders for `war_40`–`war_54`)
- `warrens_art_manifest.json` — machine-readable ID, filename, sub-region, level band, and gamma metadata for all assets

## Deployment Notes
1. Copy `public/images/` directly into your repository's `public/images/` folder.
2. Bump `VERSION` in `public/sw.js` by `+1` so cached clients pick up the updated `midgaard.jpg` and new Warrens assets.
