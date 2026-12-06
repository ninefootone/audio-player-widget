# Plyr (vendored)

- Version: **3.7.8** (must match `APW_PLYR_VERSION` in `audio-player-widget.php`)
- Source: npm `plyr@3.7.8`, tarball integrity
  `sha512-yG/EHDobwbB/uP+4Bm6eUpJ93f8xxHjjk2dYcD1Oqpe1EcuQl5tzzw9Oq+uVAzd2lkM11qZfydSiyIpiB8pgdA==`
- Files copied unmodified from `dist/`: `plyr.polyfilled.min.js`, `plyr.css`, `plyr.svg`
- Licence: MIT, see `LICENSE.md` (Copyright (c) 2017 Sam Potts)

## SHA-256

```
b0fc604958d3c5d9b393c4a4e48f77e232ab9928ee1a585a0e87e97984b5b024  plyr.polyfilled.min.js
2ee720801746a99015c74144707638048778223b2520c8228b627f7262fb122b  plyr.css
4846018760f6e11a8a1dea7639a5c75c712f198d978eccf117840820bb8c37d7  plyr.svg
```

## Upgrading

1. `npm pack plyr@X.Y.Z` and check the tarball against `npm view plyr@X.Y.Z dist.integrity`.
2. Copy the three `dist/` files and `LICENSE.md` here, update the hashes above and `APW_PLYR_VERSION`.
3. Check the player on a real page: icons, scrubbing, speed menu.

`init.js` points Plyr's `iconUrl` at the local `plyr.svg`. Without that, Plyr
still fetches its icon sprite from `cdn.plyr.io` and injects it into the page.
