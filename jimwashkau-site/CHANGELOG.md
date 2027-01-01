# Changelog

All notable website changes should be documented here. Keep the newest entry at the top.

## 2026-12-31

### Added

- Added `/new-year` (also `/nye`, `/newyear`, and `/2027`), a New Year countdown that features the next midnight around the world. The page lists 310 cities, holds each wave briefly after midnight, syncs to the site time service with a device-clock fallback, and after the last 2027 midnight stays as a world clock counting down to 1 January 2028.

## 2026-12-30

### Added

- Updated `/suno-mp3` and its download to Suno MP3 Downloader v1.2.0, adding popup track search by title, artist, or style tag.
- Added 109 city flags to FlagView, bringing the tool to 409 flags. The set covers 33 U.S. cities, 21 other North American cities, and 55 European cities, each with a current flag, a usable license, and a self-hosted SVG. The selector has All flags, Countries, States, and Cities filters, plus the region and city-group filters. Country and state flags still load from FlagCDN. CC BY and CC BY-SA city files are listed in the FlagView city flag credits note.

### Fixed

- FlagView ignores a flag image that finishes loading after the channel has already switched to another flag, and a missing flag file shows a placeholder in the channel and the selector.

## 2026-12-29

### Added

- Added zoom to SnapMark at `/markup` (also `/MarkUp`) so a loaded image can be enlarged up to 1600% of the fitted view. Zoom in and out with the on-screen controls, mouse wheel, pinch, or `+` / `-`; click the percentage or press `0` to fit again. Pan with scroll, Space-drag, middle-drag, or a two-finger drag. Markup tools keep working while zoomed.

## 2026-12-28

### Changed

- Expanded FlagView MultiView from four channels to six, including a 1+5 focus layout with one large flag and five smaller ones. The existing 2x2 Quad, 1+3 Focus, Side-by-Side, and 1x1 Full layouts remain available.
- Kept CH 01 as the large flag in FlagView 1+3 Focus and 1+5 Focus. Selecting or changing a side channel no longer moves that channel into the large pane.

## 2026-12-27

### Added

- Added all 50 U.S. state flags to FlagView so each state can be browsed, searched, and opened in the four-channel comparison view. State flags use ISO 3166-2 codes (`us-tx` and similar) and public-domain FlagCDN vector SVGs sourced from Wikimedia Commons.

## 2026-12-25

### Added

- Added `/rewind-revival` (also `/rewind`), a public landing page for Rewind Revival VHS and home-video digitizing, restoration, and share-ready edits, with starting package prices, a quote calculator, and email contact. VHS and VHS-C are the initial formats; MiniDV, Video8, Hi8, and other formats are assessed by request.

## 2026-12-24

### Added

- Added `/blog/houston-christmas-picnic-skyline`, a Christmas Day picnic guide to Houston skyline spots with published hours, holiday notes, photographs, and a map.
- Linked SnapMark, FlagView, PDF Instant Signature, Suno MP3, Spark & Play, and Rapid Morse from the homepage top menu, including a compact desktop Tools menu and a phone menu.

### Changed

- Replaced summer photographs on the Christmas Day picnic post, including the hero and link-preview image, with winter Houston scenes. Eleanor Tinsley Park and The Mount use labeled winter illustrations where no usable licensed winter photograph was found.

## 2026-12-23

### Added

- Added 18 full-length recordings to JimWashkau Radio (`155.mp3`–`172.mp3`), bringing the station to 135 tracks (~9 hours 16 minutes).
- Pinned the radio audio base to JimWashkauRadio commit `bebaf15` and synced `radioPlaylist.json`.

## 2026-12-22

### Added

- Added `/markup` (also `/MarkUp`), the SnapMark screenshot annotator for pasting, marking up, and copying or downloading images in the browser.

## 2026-12-21

### Added

- Added `/texas-car-registration-guide`, a Texas vehicle registration guide covering new-resident deadlines, insurance, emissions counties, county tax office visits, renewal, replacement stickers, and Harris County Houston office locations.

## 2026-12-18

### Added

- Added six Stryker recordings to JimWashkau Radio (`Stryker for President` ×4 and `Stryker Light` ×2), bringing the station to 117 tracks (~8 hours 4 minutes).
- Added a Station log / update section on `/radio` (`src/data/radioUpdates.ts`) that tracks songs added and other rotation changes.
- Pinned the radio audio base to JimWashkauRadio commit `41d7a8a` and synced `radioPlaylist.json`.

## 2026-12-16

### Added

- Added `/suno-mp3`, a social-ready landing page and direct download for the Suno MP3 Downloader Chrome extension, with custom social card, Create-page workflow, privacy notes, preview limitations, and install guide.
- Added `/pdf-signature`, a client-side cursive PDF signing tool with drag-and-drop upload, six signature fonts, placement, ink and size controls, and signed PDF export.

## 2026-12-15

### Added

- Added ASCAS BB-8 Voices as a third `/bb8-resources` audio pack with 16 browser-previewable MP3 clips and a downloadable zip.
- Added ASCAS’s DIY life-size phone-controlled BB-8 Instructables build guide as a downloadable PDF on `/bb8-resources`.

## 2026-12-13

### Added

- Added `/flagview`, a full-screen four-channel flag comparison tool with 250 territories, synchronized zoom, and vexillology specs.
- Added `/bb8-resources`, a BB-8 and BB-9E resource vault with 107 searchable audio previews and a downloadable 48 kHz WAV pack.
- Added Jen’s BB-9E SFX v001 as a second audio pack: 33 unique BB-9E sounds in 16-bit and 32-bit float WAV formats, with 33 more browser previews.
- Added `/spark-play`, a single-user dating field guide with eight decks of conversation prompts, games, and follow-ups.
- Added full-screen card reading, prompt search, saved prompts, and a `/dating` redirect to `/spark-play`.

### Changed

- Made known routes resolve case-insensitively and canonicalize the address bar, so `/BB8` and `/BB8-Resources` reach the right pages.
- Rebuilt Spark & Play from a two-player arcade into a one-person reference book with no scoreboard, names, or pass-and-play.

### Fixed

- Fixed the Apps page Featured Deployment card, which showed BB-8 nursery copy next to the JimWas Recorder screenshot and call to action.
- Fixed horizontal page overflow on mobile for `/jw-ios-mcp` and `/mars-relay`.
- Pointed every software catalog App Store button at the correct listing, including SoLoud, JW Batch Watermarker, Digital Oracle, Photo Compressor, JW Video & Audio to Text, VNDUSD, Plowd, and Yak Back.

## 2026-12-10

### Added

- Added `/timesaver`, a short link to the TimeSaver WoW Forever Gold page.

### Changed

- Removed the contacts `noindex` tag and listed every page, including `/contacts` and `/bills`, in the sitemap.

## 2026-12-09

### Added

- Added `/writing`, a page of questions Jim has been asked and the writing samples he wrote while at Swets.
- Added FAQ structured data, a public sitemap, and links from the navigation, footer, blog, and What's New.
- Added `/contacts`, an emergency address book with search and tap-to-call.

## 2026-10-16

### Changed

- Added personal radio skipping and Back to Live, without changing playback for other listeners.
- Removed 37 requested tracks from the radio rotation, leaving 51 songs. Original audio files remain untouched.
- Added 30 Neon Drift recordings, bringing the revised station to 81 tracks and about 5 hours 33 minutes of music.
- Added 30 Neon Rain recordings, bringing the station to 111 tracks and about 7 hours 42 minutes of music.

## 2026-10-09

### Added

- Added `/radio` with a synchronized looping station, expanded to 88 original recordings.
- Added radio links, upcoming tracks, playback recovery, and volume controls.
- Added a homepage radio spotlight below TravelVid Recorder.
- Added a server clock endpoint and separate public GitHub audio repository.
- Added a dedicated radio sharing graphic and static Twitter/Open Graph metadata for `/radio`.

## 2026-08-29

### Added

- Added the WoWPolitics landing page at `/wow-politics` and `/WoWPolitics`.
- Added player setup instructions for downloading a WotLK 3.3.5a client and setting the realmlist to `wowpolitics.jimwashkau.com`.
- Added WoWPolitics screenshots under `public/wow-politics`.
- Added a public What's New entry for the WoWPolitics realm.

## 2026-08-20

### Added

- Upgraded the TravelVid Recorder landing page with current App Store positioning, version 3.4 details, stats, and product messaging.
- Added a high priority TravelVid Recorder homepage spotlight near the top of the homepage.
- Added `/TravelVidRecorder` and `/travelvid-recorder` route aliases for the TravelVid page.
- Added a Swift PDF Editor landing page and homepage promo.
- Added a public What's New entry for TravelVid Recorder.
- Added this developer focused `README.md`, `DOCUMENTATION.md`, and `CHANGELOG.md` set.

### Changed

- Updated the Apps page TravelVid card to point to the local `/travelvid` landing page instead of sending visitors straight to the App Store.
- Cleaned homepage prose to avoid em dash style punctuation in visible copy.
- Kept mission IDs like `OP-ORION` and `CM-CRAFTRAIN` unchanged because they are identifiers.

## 2026-08-01

### Added

- Added the Lingo Echo landing page at `/LingoEcho`.
- Added a homepage promo for Lingo Echo beneath the JimWas Recorder feature.
- Added Lingo Echo to the iOS apps portfolio.

## 2026-07-30

### Added

- Added the JW iOS MCP research page at `/jw-ios-mcp`.
- Added the What's New public tracker at `/whats-new`.
- Added a homepage What's New preview section above Mission Logs.

## 2026-07-29

### Added

- Added the iPhone jailbreak get started map at `/iphone-jailbreak-wizard`.
- Added the JimWas Recorder product page at `/jimwas-recorder`.
- Added a JimWas Recorder homepage hero.

## 2026-05-13

### Added

- Added the Space Drinks explainer page at `/space-drinks`.

## 2026-05-07

### Added

- Moved the Love Signal widget to its own `/love-signal` page.
- Added live `app-ads.txt` verification notes to the public update feed.

### Fixed

- Updated the local voice to log recorder so pressing Return stops recording reliably.
