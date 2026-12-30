# Barrio real de la guerra de pintura: edificios, alturas, foto aérea y árboles de Les Corts, del ICGC (CC BY 4.0)
# python3 tools/barrio.py  -> /tmp/barrio.json, /tmp/suelo4k.png (lo usa texturas.py) y src/client/calles.js
# Necesita: mapbox-vector-tile pyproj shapely opencv-python-headless numpy
# --- 1. Edificios del mapa vectorial
import mapbox_vector_tile as m,math,json
from pyproj import Transformer
T=Transformer.from_crs(3857,25831,always_xy=True)
import urllib.request,gzip,subprocess
O=20037508.342789244; z=15; S=2*O/2**z
cx,cy=427655,4582225
B={}
for tx in (16577,16578,16579):
  for ty in (12237,12238,12239):
    f=f'/tmp/v{tx}_{ty}.pbf'
    subprocess.run(['curl','-s','--compressed','-o',f,f'https://geoserveis.icgc.cat/servei/catalunya/mapa-base2/vt/15/{tx}/{ty}.pbf'])
    b=open(f,'rb').read(); b=gzip.decompress(b) if b[:2]==b'\x1f\x8b' else b
    try:d=m.decode(b,default_options={'y_coord_down':True})
    except Exception as e: print(tx,ty,e); continue
    for ft in d.get('building',{}).get('features',[]):
      g=ft['geometry']; P=g['coordinates'] if g['type']=='Polygon' else [r for p in g['coordinates'] for r in p] if g['type']=='MultiPolygon' else []
      if g['type']=='Polygon': P=[g['coordinates'][0]]
      elif g['type']=='MultiPolygon': P=[p[0] for p in g['coordinates']]
      for r in P:
        q=[T.transform(-O+(tx+a/4096)*S,O-(ty+b/4096)*S) for a,b in r]
        x=sum(p[0] for p in q)/len(q);y=sum(p[1] for p in q)/len(q)
        if math.hypot(x-cx,y-cy)<420: B[(ft['properties'].get('icgc_id'),round(x),round(y))]=dict(h=ft['properties'].get('render_height'),h0=ft['properties'].get('render_min_height',0),t=ft['properties'].get('building'),p=[[round(a,2),round(b,2)] for a,b in q])
L=list(B.values()); print(len(L)); json.dump(L,open('/tmp/edif.json','w'))
from collections import Counter; print(Counter(b['h'] for b in L))

# --- 2. De coordenadas reales a las del plano del colegio
import json,math
from shapely.geometry import Polygon,box
from shapely.ops import unary_union
E0,N0=427705.9,4582242.3; ux,uy=.8170,.5767; n=math.hypot(ux,uy);ux/=n;uy/=n
def plan(e,nn):
    a,b=e-E0,nn-N0; return 47.8+a*ux+b*uy, -a*uy+b*ux
def utm(x,y):
    a=x-47.8; return E0+a*ux-y*uy, N0+a*uy+y*ux

# --- 3. Foto aérea, contornos limpios y árboles
import json,math,subprocess,numpy as np,cv2
from shapely.geometry import Polygon,box,Point
from shapely.ops import unary_union
X0,X1,Y0,Y1=-150,210,-170,190
c=[utm(x,y) for x in (X0,X1) for y in (Y0,Y1)]; e0=min(p[0] for p in c)-2;e1=max(p[0] for p in c)+2;n0=min(p[1] for p in c)-2;n1=max(p[1] for p in c)+2
# mosaico 0.15 m
R=.15; W=int((e1-e0)/R);H=int((n1-n0)/R); big=np.zeros((H,W,3),np.uint8); T=1500
for i in range(0,W,T):
  for j in range(0,H,T):
    w=min(T,W-i);h=min(T,H-j); bb=f'{e0+i*R},{n1-(j+h)*R},{e0+(i+w)*R},{n1-j*R}'
    f=f'/tmp/m_{i}_{j}.jpg'; subprocess.run(['curl','-s','-m','90','-o',f,f'https://geoserveis.icgc.cat/servei/catalunya/orto-territorial/wms?SERVICE=WMS&VERSION=1.1.1&REQUEST=GetMap&LAYERS=ortofoto_color_vigent&SRS=EPSG:25831&BBOX={bb}&WIDTH={w}&HEIGHT={h}&FORMAT=image/jpeg&STYLES='])
    big[j:j+h,i:i+w]=cv2.imread(f)
S=4096; k=(X1-X0)/S
# u = x, v = y hacia arriba (fila 0 = Y1)
def px(x,y): e,n=utm(x,y); return [(e-e0)/R,(n1-n)/R]
A=cv2.getAffineTransform(np.float32([[0,0],[S,0],[0,S]]),np.float32([px(X0,Y1),px(X1,Y1),px(X0,Y0)]))
g=cv2.warpAffine(big,A,(S,S),flags=cv2.INTER_CUBIC|cv2.WARP_INVERSE_MAP); cv2.imwrite('/tmp/suelo4k.png',g)
L=json.load(open('/tmp/edif.json')); nos=box(-3.4,-2.5,60,82); D=[]; seen=set()
for b in L:
    if b['h'] is None: continue
    P=Polygon([plan(*p) for p in b['p']]).buffer(0).simplify(.7); h=b['h']
    if P.distance(nos)<1: P=P.difference(nos)
    P=P.intersection(box(-260,-300,330,330))
    for q in (P.geoms if hasattr(P,'geoms') else [P]):
        if q.area<25 or q.is_empty: continue
        k2=(round(q.centroid.x),round(q.centroid.y)); 
        if k2 in seen: continue
        seen.add(k2); D.append([h,[[round(x,1),round(y,1)] for x,y in list(q.exterior.coords)[:-1]]])
print(len(D),sum(len(d[1]) for d in D)); 
U=unary_union([Polygon(d[1]).buffer(0) for d in D]+[box(0,0,49,82)])
# arboles
f=cv2.GaussianBlur(g,(0,0),3).astype(np.float32); B,G,Rr=f[...,0],f[...,1],f[...,2]; m=((2*G-Rr-B)>14)&(G<125)&(G>30); m=m.astype(np.float32); d=cv2.GaussianBlur(m,(0,0),2.0/((X1-X0)/S)/1.0)
tr=[]; q=d.copy(); r=int(5.2/((X1-X0)/S))
while len(tr)<330:
    v=q.max(); 
    if v<.62: break
    j,i=np.unravel_index(q.argmax(),q.shape); x=X0+i*(X1-X0)/S;y=Y1-j*(Y1-Y0)/S; cv2.circle(q,(i,j),r,0,-1)
    if U.buffer(1.2).contains(Point(x,y)): continue
    tr.append([round(x,1),round(y,1)])
print('arboles',len(tr),sum(1 for t in tr if Point(t).distance(box(0,0,49,82))<60))
json.dump(dict(caja=[X0,X1,Y0,Y1],edificios=D,arboles=tr),open('/tmp/barrio.json','w'),separators=(',',':'))
v=cv2.resize(g,(1400,1400),interpolation=cv2.INTER_AREA); s=1400/(X1-X0)
for h,p in D: cv2.polylines(v,[np.int32([[(x-X0)*s,(Y1-y)*s] for x,y in p])],True,(0,0,255),2)
for x,y in tr: cv2.circle(v,(int((x-X0)*s),int((Y1-y)*s)),6,(0,255,255),2)
cv2.rectangle(v,(int((0-X0)*s),int((Y1-76)*s)),(int((48-X0)*s),int((Y1-0)*s)),(255,0,0),2); cv2.imwrite('/tmp/v.jpg',v)

B=json.load(open('/tmp/barrio.json')); open('src/client/calles.js','w').write('// Generado con tools/barrio.py\nexport const CALLES = '+json.dumps(B,separators=(',',':'))+';\n')
