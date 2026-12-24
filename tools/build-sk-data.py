#!/usr/bin/env python3
"""Build the Saskatchewan data files from a download of the province's
Fisheries map service.

    python3 tools/build-sk-data.py ~/Downloads/sask-data            # writes
    python3 tools/build-sk-data.py ~/Downloads/sask-data --dry      # counts only
    add --built=YYYY-MM-DD to set the "data as of" date (default: file dates)

SOURCE
------
https://gis.saskatchewan.ca/arcgis/rest/services/Fisheries/MapServer
Saskatchewan Ministry of Environment. The service's own item info states
"No restrictions or use limitation exist." Credit the Ministry on screen.

  layer 0  Fisheries - Special Regulations Info   waters, points
  layer 1  Fisheries - Species Info               waters, points
  layer 2  Fisheries - No Lake Info               waters, points
  table 3  FishAtlasHabiSask                      species per water
  table 4  FishStockingHistory                    stocking events
  table 5  Special_Regulations                    text per water

Layers 0-2 are ONE inventory split three ways (no id appears in two), so the
waterbody file is their union.

GETTING THE DOWNLOAD (Terminal on a Mac; this script itself needs no network)
-----------------------------------------------------------------------------
cd ~/Downloads && mkdir -p sask-data && cd sask-data
B="https://gis.saskatchewan.ca/arcgis/rest/services/Fisheries/MapServer"
for i in 0 1 2 3 4 5; do for o in 0 2000 4000 6000 8000 10000 12000 14000; do \
 curl -s "$B/$i/query?where=1%3D1&outFields=*&outSR=4326&orderByFields=OBJECTID&resultOffset=$o&resultRecordCount=2000&f=json" \
 -o "layer$i-$o.json"; done; done

If a table ever passes 16,000 rows, add more offsets: this script stops with
an error rather than build from a truncated table.

WHAT THIS SCRIPT DECIDES (each is reported when it runs)
-------------------------------------------------------
- The stocking table carries NO coordinates. Each row takes its lake's point
  from the inventory through the NRCan code. A row whose code is not in the
  inventory is matched by name only when exactly one water has that name;
  otherwise it is dropped and listed.
- 68 waters have extra points (SUBCODE 1-5) for long rivers and big lakes.
  The SUBCODE "X" point is the water's own; the others are not exported.
- "Lake Trout (Extirpated)" is not exported as a species on record: it says
  the fish is gone.
- The Special_Regulations TEXT is not exported. It disagrees with the current
  Anglers Guide in places (e.g. "only one may exceed 50 cm" where the guide
  says 55 cm). Only the fact that a water has a special regulation is kept.
- LKAREA is not exported: the service does not say what unit it is in.
- DISTCD / REGCD / PROVCNST are bare numbers with no published key.
"""
import collections, datetime, glob, json, os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))
WEB = os.path.dirname(HERE)
BOX = (48.9, 60.1, -110.25, -101.2)          # Saskatchewan, small margin
OFFSETS = range(0, 400000, 2000)

SPECIES_FIX = {"Splake Trout": "Splake", "Kokanee Salmon": "Kokanee"}
SPECIES_BLANK = {"Unspecified"}             # history row says "species unavailable"
SIZE_FIX = {"FRY": "Fry", "Adt. & Fin.": "Adults and fingerlings"}
ATLAS_DROP = {"Lake Trout (Extirpated)"}
ATLAS_FIX = {"Trout-perch": "Trout-Perch"}


def load(folder, i):
    rows, last_full = {}, False
    for o in OFFSETS:
        p = os.path.join(folder, f"layer{i}-{o}.json")
        if not os.path.exists(p):
            if last_full:
                sys.exit(f"layer {i}: the page before offset {o} was full and "
                         f"there is no next file. Download more offsets.")
            break
        d = json.load(open(p, encoding="utf-8"))
        if "error" in d:
            sys.exit(f"layer {i} offset {o}: server error {d['error']}")
        feats = d.get("features", [])
        for f in feats:
            a = dict(f["attributes"])
            g = f.get("geometry") or {}
            if "x" in g:
                a["_lon"], a["_lat"] = g["x"], g["y"]
            rows[a["OBJECTID"]] = a
        last_full = len(feats) >= 2000
    return list(rows.values())


def clean_name(n):
    n = re.sub(r"\s+", " ", (n or "").strip())
    if n.isupper():
        n = n.title().replace("'S ", "'s ")
    return n or "Unnamed water"


def main():
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    dry = "--dry" in sys.argv
    if not args:
        sys.exit(__doc__)
    folder = args[0]
    L = {i: load(folder, i) for i in range(6)}
    for i in range(6):
        print(f"layer {i}: {len(L[i])} rows")
    if min(len(L[i]) for i in range(6)) == 0:
        sys.exit("A layer is empty. Not writing.")

    # ---- waterbodies -------------------------------------------------------
    inv = {}
    for r in L[0] + L[1] + L[2]:
        if r.get("SUBCODE") != "X":
            continue
        inv[r["LOCATIONID"].strip()] = r
    species = collections.defaultdict(set)
    orphan_atlas = 0
    for r in L[3]:
        s = (r["S_PRIMARY_COMMON_NAME"] or "").strip()
        s = ATLAS_FIX.get(s, s)
        if not s or s in ATLAS_DROP:
            continue
        code = (r["NRCANCODE"] or "").strip()
        if code in inv:
            species[code].add(s)
        else:
            orphan_atlas += 1
    special = {(r["LAKECODE"] or "").strip() for r in L[5]}
    special |= {k for k, r in inv.items() if (r.get("SPECIALREGCOUNT") or 0) > 0}

    waters, outside = [], []
    for code, r in sorted(inv.items()):
        lat, lon = r.get("_lat"), r.get("_lon")
        if lat is None or not (BOX[0] <= lat <= BOX[1] and BOX[2] <= lon <= BOX[3]):
            outside.append(r["NAME"])
            continue
        w = {"n": clean_name(r["NAME"]), "lid": code,
             "lat": round(lat, 5), "lon": round(lon, 5)}
        if species.get(code):
            w["sp"] = sorted(species[code])
        narr = re.sub(r"\s+", " ", (r.get("LOCNARR") or "").strip())
        if narr:
            w["narr"] = narr
        if code in special:
            w["sr"] = 1
        waters.append(w)
    by_lid = {w["lid"]: w for w in waters}
    print(f"waters: {len(waters)}  with species: {sum('sp' in w for w in waters)}"
          f"  special regulation: {sum('sr' in w for w in waters)}"
          f"  outside the province box, dropped: {outside}")
    print(f"species rows whose water is not in the inventory: {orphan_atlas}")

    # ---- stocking ----------------------------------------------------------
    name_index = collections.defaultdict(list)
    for w in waters:
        name_index[w["n"].lower()].append(w)
    rows, dropped, renamed = [], collections.Counter(), collections.Counter()
    epoch = datetime.datetime(1970, 1, 1)
    for r in L[4]:
        code = (r["NRCAN"] or "").strip()
        w = by_lid.get(code)
        nm = clean_name(r["WATERBODY"])
        if not w:
            cands = name_index.get(nm.lower(), [])
            if len(cands) == 1:
                w = cands[0]
                renamed[(nm, code, w["lid"])] += 1
            else:
                dropped[(nm, code)] += 1
                continue
        when = epoch + datetime.timedelta(milliseconds=r["STOCKING_DATE"])
        sp = (r["SPECIES"] or "").strip()
        sp = SPECIES_FIX.get(sp, sp)
        st = (r["SIZE_"] or "").strip()
        st = SIZE_FIX.get(st, st)
        row = {"n": w["n"], "id": w["lid"], "y": when.year,
               "dt": when.date().isoformat(), "la": w["lat"], "lo": w["lon"]}
        if sp and sp not in SPECIES_BLANK:
            row["s"] = sp
        if st:
            row["st"] = st
        q = r["NUMBER_"]
        if q is not None and q > 0:
            row["q"] = int(round(q))
        rows.append(row)
    rows.sort(key=lambda x: (-x["y"], x["n"], x["dt"]))
    years = [x["y"] for x in rows]
    print(f"stocking rows kept: {len(rows)} of {len(L[4])}, {min(years)}-{max(years)},"
          f" {len({x['id'] for x in rows})} waters")
    for k, n in renamed.items():
        print(f"  matched by name: {k[0]} ({k[1]} -> {k[2]}), {n} rows")
    for k, n in dropped.items():
        print(f"  dropped, no water to pin it to: {k[0]} ({k[1]}), {n} rows")
    print("stocked species:", sorted({x.get("s") for x in rows if x.get("s")}))
    if max(years) > datetime.date.today().year or min(years) < 1890:
        sys.exit("A stocking year is out of range. Not writing.")
    if len(rows) < 10000 or len(waters) < 5000:
        sys.exit("Far fewer rows than the province publishes. Not writing.")

    built = next((a.split("=", 1)[1] for a in sys.argv if a.startswith("--built=")), None) or \
        datetime.date.fromtimestamp(
            max(os.path.getmtime(p) for p in glob.glob(os.path.join(folder, "layer*.json")))).isoformat()
    credit = "Saskatchewan Ministry of Environment, Fisheries map service (gis.saskatchewan.ca)"
    stocking = {
        "source": "Fish stocking history — " + credit,
        "note": "Snapshot bundled so the app opens without a network. The source "
                "table has no coordinates; each row is pinned at its water's "
                "inventory point. Rebuild with tools/build-sk-data.py.",
        "built": built,
        "fields": {"n": "Official_Waterbody_Name", "id": "Waterbody_Location_Identifier",
                   "s": "Species", "st": "Developmental_Stage", "y": "Stocking_Year",
                   "q": "Number_of_Fish_Stocked", "la": "Latitude", "lo": "Longitude",
                   "dt": "Stocking_Date"},
        "rows": rows}
    waterbodies = {
        "source": "Water inventory and fish species on record — " + credit,
        "built": built, "count": len(waters),
        "note": "sr=1 means the province's data lists a special regulation for "
                "this water. The regulation text is deliberately not shipped.",
        "waterbodies": waters}
    for name, payload in (("saskatchewan-stocking.json", stocking),
                          ("saskatchewan-waterbodies.json", waterbodies)):
        blob = json.dumps(payload, ensure_ascii=False, separators=(",", ":"))
        print(f"{name}: {len(blob.encode('utf-8'))/1048576:.2f} MB")
        if not dry:
            open(os.path.join(WEB, name), "w", encoding="utf-8").write(blob)
    print("(--dry: nothing written)" if dry else "Written.")


if __name__ == "__main__":
    main()
