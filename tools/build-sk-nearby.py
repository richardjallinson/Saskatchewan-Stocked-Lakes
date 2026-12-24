"""Build saskatchewan-nearby.json (places to stay) and saskatchewan-access.json
(boat launches) from OpenStreetMap, downloaded by Richard 2026-12-24 with the
Overpass API over the box (48.99,-110.01,60.01,-101.36):

  nwr[leisure=slipway]; nwr[tourism~camp_site|caravan_site|hotel|motel|
  guest_house|hostel|chalet|wilderness_hut|resort]; nwr[leisure=resort];
  out center tags;

usage: nearby.py <sask-osm.json> <nearby-out.json> <access-out.json>

The box is a rectangle and Saskatchewan is not quite one, so a few places just
over the Manitoba and Alberta lines are in it. They are kept on purpose: a
campground 6 km away is 6 km away whichever province it is in.

Left out: anything tagged access=private, and places to stay with no name
(a nameless pin cannot be looked up or booked). Boat launches are kept without
a name, because most have none and the pin is the useful part.
"""
import json,sys
SRC,NEAR,ACC=sys.argv[1:4]
d=json.load(open(SRC,encoding="utf-8")); el=d["elements"]; base=d["osm3s"]["timestamp_osm_base"][:10]
KIND={"camp_site":"Campground","caravan_site":"RV / trailer park","hotel":"Hotel","motel":"Motel",
      "guest_house":"Guest house / B&B","hostel":"Hostel","chalet":"Cabins / cottages",
      "wilderness_hut":"Backcountry hut","resort":"Resort"}
def pos(e):
    c=e.get("center",e); return round(c["lat"],5),round(c["lon"],5)
stays=[];launches=[];seen=set()
for e in el:
    t=e.get("tags",{})
    if t.get("access")=="private": continue
    la,lo=pos(e)
    if t.get("leisure")=="slipway":
        nm=(t.get("name") or "").strip()
        nomotor=t.get("motorboat")=="no" or t.get("motor_vehicle")=="no"
        typ="Canoe / kayak launch" if (nomotor or "canoe" in nm.lower()) else "Boat launch"
        if nm.lower() in("boat launch","canoe launch","boat ramp","launch","slipway"): nm=""
        a={"t":typ,"lat":la,"lon":lo}
        if nm: a["n"]=nm
        if t.get("fee")=="yes": a["fee"]=True
        elif t.get("fee")=="no": a["fee"]=False
        launches.append(a); continue
    k=t.get("tourism") or ("resort" if t.get("leisure")=="resort" else None)
    nm=(t.get("name") or "").strip()
    if k not in KIND or not nm: continue
    key=(nm.lower(),round(la,2),round(lo,2))
    if key in seen: continue
    seen.add(key); stays.append({"name":nm,"kind":KIND[k],"lat":la,"lon":lo})
stays.sort(key=lambda s:(s["name"].lower(),s["lat"])); launches.sort(key=lambda a:(a["lat"],a["lon"]))
SRCLINE="OpenStreetMap contributors, ODbL — openstreetmap.org/copyright"
json.dump({"source":SRCLINE,"osm_base":base,"note":"Camping and lodging in and just beside Saskatchewan, for the lake-sheet nearby card.","stays":stays},
          open(NEAR,"w",encoding="utf-8"),ensure_ascii=False,separators=(",",":"))
json.dump({"source":SRCLINE,"osm_base":base,"note":"Boat launches (leisure=slipway) in and just beside Saskatchewan. Community-mapped and far from complete.","count":len(launches),"access":launches},
          open(ACC,"w",encoding="utf-8"),ensure_ascii=False,separators=(",",":"))
import collections
print(len(stays),"stays",dict(collections.Counter(s["kind"] for s in stays)),"|",len(launches),"launches",dict(collections.Counter(a["t"] for a in launches)),"named",sum(1 for a in launches if "n" in a),"| OSM as of",base)
