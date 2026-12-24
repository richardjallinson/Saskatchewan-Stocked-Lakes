# Changelog — Saskatchewan Stocked Lakes

Bundles are named `sk-v1a`, `sk-v1b`… matching Ontario's `v7a` and Manitoba's
`mtb-v1a`. `APP_VERSION` in `app.js` and `VERSION` in `sw.js` carry the same
marker and must always match.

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
