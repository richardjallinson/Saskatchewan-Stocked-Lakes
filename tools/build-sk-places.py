"""Build saskatchewan-places.json from the Canadian Geographical Names Data
Base (Natural Resources Canada), downloaded by Richard 2026-12-23 with:

  https://geogratis.gc.ca/services/geoname/en/geonames.csv?province=47&concise=<CITY|TOWN|VILG|HAM|UNP>&num=1000&skip=<n>

usage: places.py <folder of CSVs> <waterbodies.json> <out.json>

What goes in
  every official city, town, village and hamlet;
  unincorporated places and localities (generic 100, 108) the names board
  rates 420000 or higher; anything rated 2,000,000+ whatever its kind (that
  is how the Saskatchewan side of Flin Flon gets in).
What stays out
  rescinded names; railway points and sidings; city neighbourhoods and
  industrial parks.

"pop" is NOT a census figure. The names database carries no population. The
app only uses it to rank (which place to name a water after, which of two
same-named places a search means), so it is a size class: real rounded
populations for the 50 places typed by hand for the prototype, and a class
value by kind of place for the rest.

"w":1 marks a locality that shares its exact name with a water in the
inventory. Typing that name must keep finding the water, so the search does
not treat it as a town. It is still used to describe where a water is.
Incorporated places (Meadow Lake, Candle Lake, Big River) are not marked:
there the community is what people mean, and it sits on its water anyway.
"""
import csv,glob,json,sys,math,io,os
SRC,WB,OUT=sys.argv[1:4]
rows=[]
for f in sorted(glob.glob(os.path.join(SRC,"*.csv"))): rows+=list(csv.DictReader(open(f,encoding="utf-8-sig")))
assert len(rows)>2000,len(rows)
def km(a,b,c,d):
    R=6371; p=math.radians; x=math.sin(p(c-a)/2)**2+math.cos(p(a))*math.cos(p(c))*math.sin(p(d-b)/2)**2
    return 2*R*math.asin(math.sqrt(x))
KIND={"CITY":4,"TOWN":3,"VILG":2,"HAM":1,"UNP":0}
BASE={"CITY":12000,"TOWN":1200,"VILG":300,"HAM":100}
cand=[]
for r in rows:
    if r["category"]!="O" or r["province.code"]!="47": continue
    c=r["concise.code"]; rel=int(r["relevance"]); g=r["generic.code"]
    try: la,lo=float(r["latitude"]),float(r["longitude"])
    except ValueError: continue
    if not(48.9<la<60.1 and -110.1<lo<-101.3): continue
    if c=="UNP":
        if not(rel>=2000000 or (g in("100","108") and rel>=420000)): continue
        pop=800 if rel>=7500000 else 150 if rel>=2000000 else 20
    else:
        pop=BASE[c]*(3 if rel>=7500000 and c!="CITY" else 1)
    cand.append({"name":r["name"].strip(),"lat":round(la,4),"lon":round(lo,4),"pop":pop,"_k":KIND[c],"_rel":rel})
# one entry per place: same name within 5 km keeps the higher kind
cand.sort(key=lambda p:(-p["_k"],-p["_rel"],p["name"]))
places=[]; byname={}
for p in cand:
    if any(km(p["lat"],p["lon"],q["lat"],q["lon"])<5 for q in byname.get(p["name"],[])): continue
    byname.setdefault(p["name"],[]).append(p); places.append(p)
# real populations for the hand-typed fifty
hand=0; missing=[]
for line in io.open(os.path.join(os.path.dirname(os.path.abspath(__file__)),"places_hand.csv"),encoding="utf-8"):
    if not line.strip(): continue
    n,la,lo,pop=line.strip().rsplit(",",3); la,lo,pop=float(la),float(lo),int(pop)
    m=[q for q in byname.get(n,[]) if km(la,lo,q["lat"],q["lon"])<15]
    if m: m[0]["pop"]=pop; hand+=1
    else: missing.append(n); places.append({"name":n,"lat":la,"lon":lo,"pop":pop,"_k":3,"_rel":0})
waters={w["n"] for w in json.load(open(WB,encoding="utf-8"))["waterbodies"]}
marked=0
for p in places:
    if p["_k"]==0 and p["name"] in waters: p["w"]=1; marked+=1
places.sort(key=lambda p:(-p["pop"],p["name"],p["lat"]))
kinds={k:sum(1 for p in places if p["_k"]==v) for k,v in KIND.items()}
for p in places: del p["_k"],p["_rel"]
json.dump({"source":"Canadian Geographical Names Data Base, Natural Resources Canada. Contains information licensed under the Open Government Licence - Canada.",
 "note":"Saskatchewan communities, used to say roughly where a water is and to power town search. 'pop' is a size class used for ranking, not a census count; 'w' marks a locality that shares its name with a water.",
 "places":places},open(OUT,"w",encoding="utf-8"),ensure_ascii=False,separators=(",",":"))
print(len(places),"places",kinds,"| real populations:",hand,"| hand-typed but not in the names database:",missing,"| share a water's name:",marked)
