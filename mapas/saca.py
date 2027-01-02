# Estoy Libre - Copyright (c) 2027 Weskerty - LaWiskaPY - MIT
import os,sys
from array import array
import osmium
C={'motorway':0,'motorway_link':1,'trunk':2,'trunk_link':3,'primary':4,'primary_link':5,'secondary':6,'secondary_link':7,'tertiary':8,'tertiary_link':9,'unclassified':10,'residential':11,'living_street':12,'service':13}
SF={'paving_stones':60,'bricks':60,**dict.fromkeys(('sett','grass','gravel','unpaved','ground','dirt','pebblestone'),40),'cobblestone':30,'unhewn_cobblestone':30,'clay':30,'earth':20,'sand':20,'rocky':20,'mud':10}
NO={'no','private','agricultural','forestry'}
NS={'parking_aisle','driveway','emergency_access','drive-through','parking'}
BL=250000
LU='amenity shop tourism leisure office healthcare historic craft place railway aeroway public_transport building landuse natural man_made sport club'.split()
pbf,dst=sys.argv[1:3]
os.makedirs(dst,exist_ok=True)
B={};Q={};S={'':0};CI=[];t=n=l=0
def vuelca():
    for k,a in Q.items():
        with open(f'{dst}/{k[0]}_{k[1]}.p','a') as f:f.writelines(a)
    Q.clear()
    for k,a in B.items():
        with open(f'{dst}/{k[0]}_{k[1]}.v','ab') as f:a.tofile(f)
    B.clear()
for w in osmium.FileProcessor(pbf).with_locations().with_filter(osmium.filter.KeyFilter('name','highway')):
    g=w.tags;s=' '.join(g.get('name','').split())[:60]
    if 'highway' not in g:
        if not any(k in g for k in LU):continue
        L=[w.location] if w.is_node() else [x.location for x in w.nodes if x.location.valid()] if w.is_way() else []
        if not s or not L:continue
        x,y=(round(sum(v)/len(L)*1e5) for v in ([p.lat for p in L],[p.lon for p in L]));r=f'{x}\t{y}\t{s}\n'
        Q.setdefault((x//BL,y//BL),[]).append(r);l+=1;t+=5
        if w.is_node() and g.get('place') in('city','town'):CI.append(r)
        continue
    if not w.is_way():continue
    c=C.get(g.get('highway'))
    if c is None or g.get('area')=='yes' or (g.get('motor_vehicle') or g.get('vehicle') or g.get('access')) in NO or c==13 and g.get('service') in NS:continue
    d=g.get('oneway')
    u=1 if d in('yes','1','true') or (g.get('junction')=='roundabout' or c==0) and d!='no' else 2 if d in('-1','reverse') else 0
    m=g.get('maxspeed','');m=int(m) if m.isdigit() else 0
    L=[(x.ref,round(x.location.lat*1e5),round(x.location.lon*1e5)) for x in w.nodes if x.location.valid()]
    if len(L)<2:continue
    a=array('q',(c,u,min(m,255),SF.get(g.get('surface'),0),S.setdefault(s,len(S)),len(L)))
    for p in L:a.extend(p)
    for k in {(x//BL,y//BL) for _,x,y in L}:B.setdefault(k,array('q')).extend(a)
    t+=len(a);n+=1
    if t>4e7:vuelca();t=0
vuelca()
open(dst+'/nombres.txt','w').write('\n'.join(S))
open(dst+'/ciudades.txt','w').writelines(CI)
print(n,'calles',len(S),'nombres',l,'lugares',len(CI),'ciudades')
