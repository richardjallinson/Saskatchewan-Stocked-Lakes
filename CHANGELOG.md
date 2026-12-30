# Changelog — Saskatchewan Stocked Lakes

Bundles are named `sk-v1a`, `sk-v1b`… matching Ontario's `v7a` and Manitoba's
`mtb-v1a`. `APP_VERSION` in `app.js` and `VERSION` in `sw.js` carry the same
marker and must always match.

## sk-v1k — 2026-12-30

Fixes from an outside review of sk-v1j. App Store 1.2 (Build 5).
**This build changes `ContentView.swift`.**

### Fixed
- The safety copy `osl-user.bak.json` is now read: when the main file is
  missing, will not parse, or holds nothing while the copy does, the app
  restores from the copy. Never over newer data still on the phone.
- A location failure is only reported to the page when the page asked.
- Only the page itself, or a link asking for a new window, is sent to Safari;
  an embedded frame would load in place.
- Two stale comments (sw.js header, LocalSchemeHandler).

## sk-v1j — 2026-12-30

Brings Saskatchewan up to Ontario v8k and Manitoba mtb-v1t. App Store 1.2 (Build 4).
**This build changes `ContentView.swift`, `StorageBridge.swift`** and the Info.plist.

### Added
- Today box at the top of every lake page: weather now, alerts, sun, moon and
  the day's solunar rating; four rows open on a tap (hourly and 7-day weather,
  fishing times, best days, sun and moon times).
- Environment Canada forecasts from the nearest of 97 towns in and around
  Saskatchewan. The last forecast for a lake is kept for when there is no signal.
- Solunar times, month calendar, moonrise, moonset, day length.

### Fixed
- `sw.js` had the two characters `\n` typed into its file list, so no browser
  could read it and the website never worked with no signal.
- Ontario v8k review fixes: iOS location for Track, catches and the quiet
  refresh; early edits kept; restore asks first; full storage reported; one
  window on iPad; English-only messages translated.
- Track reports only after 5 metres of movement. The safety copy of saved data
  is not replaced by a file less than half its size.
- Unused Ontario service code removed.

## sk-v1h — 2026-12-25 — Build 2

### Changed — the app icon carries the name
- The icon now reads SASKATCHEWAN / STOCKED LAKES under the province and
  trout, with the small red maple leaf between, matching Manitoba's icon.
  The sk-v1c icon was the picture alone.
- Nothing else in the app changed. Version stays 1.0; the build number is 2,
  because an icon lives in the app itself and needs a new upload.

## sk-v1g — 2026-12-24

### Added — boat launches and places to stay on the lake sheet
- **Places to stay within 25 km**: 604 named campgrounds, RV parks, hotels,
  motels, cabins, B&Bs, backcountry huts and resorts
  (`saskatchewan-nearby.json`).
- **Boat launches within 15 km**: 107 mapped launches, 9 of them canoe or
  kayak only (`saskatchewan-access.json`).
- Source for both: OpenStreetMap (ODbL), downloaded by Richard 2026-12-24.
  Built by `tools/build-sk-nearby.py`. OpenStreetMap was already credited for
  the street map.
- Each row has a Directions link, as in Manitoba.

### How complete it is
- Launches are thin. Saskatchewan publishes no launch list, so these are
  what volunteers have mapped: a launch is listed within 15 km of 199 of the
  2,095 waters with a record (112 of the 640 stocked waters).
- Places to stay reach further: something is listed within 25 km of 437 of
  the 640 stocked waters. The radius is 25 km, not Manitoba's 10.
- Because of that, each card appears only on a sheet where it has something
  to list. The launch card says plainly that a lake with none listed may
  still have one.
- A few places just across the Manitoba and Alberta lines are included.

## sk-v1f — 2026-12-23

### Changed — the town list is the whole province
- `saskatchewan-places.json` now holds 1,492 communities, up from 50 typed by
  hand: all 16 cities, 146 towns, 310 villages and 213 hamlets, plus 807
  unincorporated places and localities.
- Source: the Canadian Geographical Names Data Base (Natural Resources
  Canada, Open Government Licence - Canada), downloaded by Richard. Built by
  `tools/build-sk-places.py`. GeoNames is not used; its name is gone from the
  rights note, and the sources line now credits Natural Resources Canada.
- Left out: rescinded names, railway points and sidings, city neighbourhoods
  and industrial parks.
- The names database has no populations. `pop` is a size class used only for
  ranking: real rounded figures for the original 50, a class value by kind of
  place for the rest. It is never shown.
- 44 localities share their exact name with a water (Pike Lake, Jan Lake).
  Typing that name still finds the water, not a search around the locality.
  Incorporated places (Meadow Lake, Candle Lake, Big River) still work as
  towns.
- A water's "About 12 km N of …" line names a city, town, village or hamlet
  when one is within 120 km, and a locality only where nothing else is.
- This replaces the first placeholder on the sk-v1a list.

## sk-v1e — 2026-12-23 — first iPhone build

### Added — an Xcode project
- `Saskatchewan Stocked Lakes.xcodeproj`, generated the way Ontario's 1.3.2
  project was. Version 1.0, Build 1.
- Bundle ID `com.richardallinson.Saskatchewan-Stocked-Lakes`.
- URL scheme `skstockedlakes` (Ontario `stockedlakes`, Manitoba
  `mbstockedlakes`). It is part of where the app keeps saved lakes and trips:
  never change it after a public release.
- Name under the icon: "Sask Lakes".
- Swift files are Manitoba's mtb-v1r four, with the scheme, colours and
  wording changed. The web files sit in a plain `www` folder, as in Ontario's
  generated project.

### Fixed
- Privacy link: inside the app it now opens the public copy in Safari. On the
  website it is unchanged.

## sk-v1d — 2026-12-23

### Changed — the trout is in the header too
- The small province mark at the top right of the header is now cut from
  Richard's picture, so it shows the trout like the opening screen does.
  It is also three times sharper than the placeholder was.

## sk-v1c — 2026-12-23

### Changed — Richard's opening picture
- The opening picture is now Richard's artwork: the province outline with the
  lake and a leaping trout, "Saskatchewan Stocked Lakes" beneath. The word
  "Prototype" is gone from it.
- App icons are cut from the same picture (the province and trout, no words).
- The screen behind the picture is now the picture's own navy, so no edge
  shows around it.

## sk-v1b — 2026-12-23

First change after Richard tried sk-v1a on his phone.

### Changed — waters with nothing on record are left out of lists by default
- 5,194 of the 7,289 waters have only a name and a point: never
  stocked, no species in the fish atlas, no special regulation. A search near
  Saskatoon was mostly cards reading "Not stocked, No species recorded".
- A list (and the map pins drawn from it) now holds only waters with stocking,
  species or a special regulation on record: 2,095 province-wide.
- A line above the results says how many were left out, with a **Show**
  button; with them shown it says how many are included, with **Hide**. The
  choice is remembered (`sksl-show-empty`).
- Not hidden, ever: anything matched by a typed search, and anything saved in
  My Lakes.
- The search prompt still says 7,289: all of them can be found by name.

### Not changed
- "Salmon" (one stocking record, Eagle Creek Pond) is how the province's
  record reads; it names no species. Left as is.
- Tabs showing behind the clock is Safari drawing the page under the status
  bar. The status-bar strip from mtb-v1r is in `styles.css` and applies in
  the app build.

## sk-v1a — 2026-12-23 — web prototype

Built from Manitoba Stocked Lakes `mtb-v1r` (web folder only). Not on a
device, no Xcode project, placeholder artwork.

### Data — from the province's Fisheries map service
- 7,289 waters (5,803 lakes; the rest rivers, creeks, reservoirs and ponds),
  each with the province's own point. 266 are named "Unnamed Lake".
- 13,566 of 13,575 stocking events, 1900 to 2026, on 640 waters; 240 waters
  stocked since 2015. The stocking table has no coordinates, so each event is
  pinned at its water's inventory point.
  - 37 rows whose code is not in the inventory were matched by name, only
    where exactly one water has that name (Avonlea Reservoir 35, Fishing
    Lake 1, Rebalkin Lake 1).
  - 9 rows could not be placed and are left out: Nistowiak Falls 2, Big Arm
    Dam 3, Niska Channel, Belchers Lake, Harwood Pond, Borrow Pit-#8.
- Species on record for 1,839 waters, from the province's fish atlas. 292
  atlas rows name bays and channels that are not in the inventory and are left
  out. "Lake Trout (Extirpated)" is not shown as a species on record.
- Stocking rows with no number on record show "—", not 0.

### Regulations — a flag, never a number
- The province's Special_Regulations table has text for 488 waters. It is NOT
  shown. It disagrees with the 2026-27 Anglers Guide in places: the table has
  "only one may exceed 50 cm" where the guide prints 55 cm. A stale limit is
  worse than none.
- What ships is the flag: a water the province lists gets "Saskatchewan's
  fisheries data lists a special regulation for this water" on its Rules card,
  with links to the province's special-regulations page, its season dates and
  limits page, and its angling page (where the current guide is downloaded).
- To show the wording itself, all 488 entries would have to be checked against
  the current guide, and again every April.

### Left out, on purpose
- **Boat launches and access points.** The Fisheries service has no such
  layer. The access card is off the lake sheet rather than empty.
- **Camping and lodging.** No file built yet (Manitoba's came from
  OpenStreetMap through a script run on the Mac).
- **Depth.** Nothing published in this service. The depth card says so.
- **Fish consumption advice.** No per-lake data and no provincial page was
  confirmed, so the card links to the province's angling page and claims
  nothing.
- **Lake area.** The service does not say what unit LKAREA is in.
- **Management zone on each lake.** PROVCNST looks like south / central /
  north (1 / 2 / 3) but the service publishes no key, so it is not shown.

### Changed from Manitoba
- Saved-data names start `sksl-` instead of `osl-`, and the service-worker
  caches likewise. Ontario's, Manitoba's and Saskatchewan's test sites can sit
  under one web address (github.io); with a shared prefix they would read and
  overwrite each other's trips, saved lakes and caches there. The App Store
  apps are unaffected: each has its own storage. Manitoba's and Ontario's web
  copies still share `osl-`.
- Species wheel lists only fish in Saskatchewan's records (no muskellunge,
  crappie or sunfish). "Baitfish" and "Crayfish" stocking entries stay in a
  lake's history and off the wheel.
- The lake sheet leads with the province's own location note where it has one
  ("N. of Suggi Lake"), then the nearest community.
- Privacy wording says location is "never sent to us", as in Ontario v7q.
- French: province name and the rewritten strings are translated. New French
  stage names (Catchables, Eyed Eggs…) and three species names were added.

### Placeholders to replace before any release
- Splash, header mark and icons: the province outline over the app's own lake
  photo, marked "Prototype".
- `saskatchewan-places.json`: 50 communities typed by hand, two-decimal
  coordinates. Replace with a GeoNames build.
- `PRIVACY_URL` is the relative `privacy.html` and `SHARE_BASE` is wherever
  the copy is hosted. Both need the app's real public address.
- Bundle ID, URL scheme (must be new, e.g. `skstockedlakes`), display name,
  Swift files and App Store listing: not started.
- Licence: confirm with the Ministry of Environment that an app may ship this
  data, and what credit line they want.

### Checked before delivery
Headless Chrome, with map and weather replies simulated (26 checks, all
passed): 7,289 waters load, each with a pin inside the province and its own
key; 640 stocked waters and 13,566 stocking rows; every species on the wheel
finds at least one water; a 191-record lake sheet lists every record, shows
the special-regulation notice and the province's location note, and links
only to saskatchewan.ca, Environment Canada and Maps; French mode shows the
translated notice; saved-data names all start `sksl-`; no script errors, no
missing files, and only the map and weather servers were contacted.
Not checked: anything on a phone, real map tiles, real weather alerts, the
service worker, GPS.
