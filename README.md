# Saskatchewan Stocked Lakes — prototype

A Saskatchewan edition of Ontario and Manitoba Stocked Lakes, built from
Manitoba's `mtb-v1r`. This is a web prototype for testing on a phone. It has
no Xcode project and has not been run on a device.

Version **sk-v1g**. See `CHANGELOG.md` for what is and is not in it.

## Data

| File | Records | Source |
|---|---|---|
| `saskatchewan-stocking.json` | 13,566 stocking events, 1900–2026, 640 waters | FishStockingHistory |
| `saskatchewan-waterbodies.json` | 7,289 lakes, rivers and creeks; 1,839 with species on record; 488 flagged for a special regulation | Fisheries layers 0–2, FishAtlasHabiSask, Special_Regulations |
| `saskatchewan-places.json` | 50 communities | typed by hand for the prototype |

All provincial data is from the Saskatchewan Ministry of Environment's public
Fisheries map service, `gis.saskatchewan.ca/arcgis/rest/services/Fisheries`.
The service's item info reads "No restrictions or use limitation exist."
Confirm the licence with the Ministry before any store release.

Rebuild with `tools/build-sk-data.py` (the Terminal download it needs is in
the header of that file).

## Network

The app contacts only Environment and Climate Change Canada (weather alerts),
Natural Resources Canada Toporama (topographic tiles) and OpenStreetMap
(standard tiles). Lake and stocking data is bundled, not fetched.

## Licence

App code © 2026 Richard Allinson and Trevor Allinson.
