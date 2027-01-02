# Estoy Libre - Copyright (c) 2027 Weskerty - LaWiskaPY - MIT
import os,sys
from array import array
import osmium
C={'motorway':0,'motorway_link':1,'trunk':2,'trunk_link':3,'primary':4,'primary_link':5,'secondary':6,'secondary_link':7,'tertiary':8,'tertiary_link':9,'unclassified':10,'residential':11,'living_street':12,'service':13}
SF={'paving_stones':60,'bricks':60,**dict.fromkeys(('sett','grass','gravel','unpaved','ground','dirt','pebblestone'),40),'cobblestone':30,'unhewn_cobblestone':30,'clay':30,'earth':20,'sand':20,'rocky':20,'mud':10}
NO={'no','private','agricultural','forestry'}
NS={'parking_aisle','driveway','emergency_access','drive-through','parking'}
BL=250000
pbf,dst=sys.argv[1:3]
os.makedirs(dst,exist_ok=True)
B={};t=n=0
def vuelca():
    for k,a in B.items():
        with open(f'{dst}/{k[0]}_{k[1]}.v','ab') as f:a.tofile(f)
    B.clear()
for w in osmium.FileProcessor(pbf).with_locations().with_filter(osmium.filter.KeyFilter('highway')):
    if not w.is_way():continue
    g=w.tags;c=C.get(g.get('highway'))
    if c is None or g.get('area')=='yes' or (g.get('motor_vehicle') or g.get('vehicle') or g.get('access')) in NO or c==13 and g.get('service') in NS:continue
    d=g.get('oneway')
    u=1 if d in('yes','1','true') or (g.get('junction')=='roundabout' or c==0) and d!='no' else 2 if d in('-1','reverse') else 0
    m=g.get('maxspeed','');m=int(m) if m.isdigit() else 0
    L=[(x.ref,round(x.location.lat*1e5),round(x.location.lon*1e5)) for x in w.nodes if x.location.valid()]
    if len(L)<2:continue
    a=array('q',(c,u,min(m,255),SF.get(g.get('surface'),0),len(L)))
    for p in L:a.extend(p)
    for k in {(x//BL,y//BL) for _,x,y in L}:B.setdefault(k,array('q')).extend(a)
    t+=len(a);n+=1
    if t>4e7:vuelca();t=0
vuelca()
print(n,'calles',len(os.listdir(dst)),'bloques')
