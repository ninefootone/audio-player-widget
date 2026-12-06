# Changelog

## [1.1.2] — 2026-12-06

### Security
- Plyr 3.7.8 is now bundled in `assets/vendor/plyr/` instead of loaded from `cdn.plyr.io`, so a compromised CDN can no longer run script on client sites. The icon sprite is also served locally: Plyr otherwise fetches `plyr.svg` from `cdn.plyr.io` and injects it into the page. Uses the minified polyfilled build (120 KB instead of 315 KB; same code).

## [1.1.1] — 2026-07-13

### Changed
- Trimmed playback speed options to 0.5×, 1×, 1.5×, 2× (removed 3× and 5×, which were too fast for spoken-word content).

## [1.1.0] — 2026-07-13

### Added
- Optional playback **Speed Control** (Elementor toggle in the Audio Source section). When enabled, the player shows a settings menu with 0.75×–2× options.
- **Default Speed** control to set the starting playback rate (shown when Speed Control is enabled).

## [1.0.1] — 2026-06-10

### Fixed
- Correct widget class file deployed to includes/

## [1.0.0] — 2026-06-10

### Initial release
- Elementor widget rendering a Plyr audio player
- Two source modes: Direct URL and ACF attachment field
- Style controls: player background, button background, button icon colour, hover states, progress bar, volume bar, border radius
- Multiple players per page supported
- GitHub Actions automated release workflow
