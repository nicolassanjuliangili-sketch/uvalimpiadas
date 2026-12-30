# Materiales realistas de la guerra de pintura. Parte de fotos de Poly Haven (CC0), fachadas generadas con Meshy
# y la foto aérea del Institut Cartogràfic i Geològic de Catalunya (CC BY 4.0).
# python3 tools/texturas.py CARPETA_FOTOS CARPETA_ARTE SALIDA
# Cada material son dos imágenes: _d (color) y _n (relieve en rojo y verde, aspereza en azul).
import sys,cv2,numpy as np
F,A,O=sys.argv[1:4]
rng=np.random.default_rng(7)
rd=lambda p,s=1024:cv2.resize(cv2.imread(p),(s,s) if isinstance(s,int) else s,interpolation=cv2.INTER_AREA).astype(np.float32)/255
D=lambda k,s=1024:rd(f'{F}/t/{k}_Diffuse.jpg',s)
def N(k,s=1024):
    n=rd(f'{F}/t/{k}_nor_gl.jpg',s); return n[...,::-1][...,:2]  # rg
def Ro(k,s=1024):
    try: return rd(f'{F}/t/{k}_Rough.jpg',s)[...,0]
    except Exception: return rd(f'{F}/t/{k}_arm.jpg',s)[...,1]
def luma(a): return a@np.float32([.11,.59,.3])
def tinta(a,hexa,fuerza=1,contraste=1):
    c=np.float32([int(hexa[i:i+2],16) for i in (5,3,1)])/255; l=luma(a); l=l/l.mean(); l=1+(l-1)*contraste; g=c*l[...,None]; return a*(1-fuerza)+g*fuerza
def alto(h,k): # altura -> relieve
    gx=np.roll(h,-1,1)-np.roll(h,1,1); gy=np.roll(h,1,0)-np.roll(h,-1,0); n=np.stack([-gx*k,-gy*k,np.ones_like(h)],-1); n/=np.linalg.norm(n,axis=-1,keepdims=True); return n[...,:2]*.5+.5
def mezcla(n1,n2,k=1): return np.clip(n1+(n2-.5)*k,0,1)
def blur(a,s): return cv2.GaussianBlur(np.tile(a,(3,3) if a.ndim==2 else (3,3,1)),(0,0),s)[a.shape[0]:2*a.shape[0],a.shape[1]:2*a.shape[1]]
def ruido(s,e): return (lambda b:(b-b.min())/(b.max()-b.min()))(blur(rng.random((s,s)).astype(np.float32),e))
def sale(k,d,n,r,q=82):
    s=n.shape[:2]; r=np.broadcast_to(np.float32(r),s); m=np.stack([r,n[...,1],n[...,0]],-1)
    d=np.float32(d); m=np.float32(m)
    if k in ('aula','acera','asfalto','hormigon','liso','madera','maderaOsc','puerta','panel','paves','ladrillo','piedra'): m=cv2.resize(m,(s[1]//2,s[0]//2),interpolation=cv2.INTER_AREA)
    if k in ('liso','puerta','panel','asfalto','acera'): d=cv2.resize(d,(s[1]//2,s[0]//2),interpolation=cv2.INTER_AREA)
    cv2.imwrite(f'{O}/{k}_d.webp',np.uint8(np.clip(d,0,1)*255),[cv2.IMWRITE_WEBP_QUALITY,q]); cv2.imwrite(f'{O}/{k}_n.webp',np.uint8(np.clip(m,0,1)*255),[cv2.IMWRITE_WEBP_QUALITY,86])
def suc(k,s=1024): # suciedad fotográfica normalizada
    l=luma(D(k,s)); return np.clip(l/blur(l,s/5),.6,1.4)
S=1024
# --- Azulejo esmaltado de 4 cm, con alguna pieza distinta, junta sucia y borde redondeado
def azulejo(b,nom):
    n=16; p=S//n; y,x=np.mgrid[0:S,0:S]; i,j=x//p,y//p; u=(x%p+.5)/p-.5; v=(y%p+.5)/p-.5
    d=np.maximum(np.abs(u),np.abs(v)); q=np.minimum(.5-np.abs(u),.5-np.abs(v)); cara=np.clip((q-.035)/.03,0,1); alt=np.clip((q-.03)/.1,0,1)**.5
    pieza=rng.random((n,n)).astype(np.float32); t1=pieza[j,i]; t2=rng.random((n,n))[j,i]; c=np.float32([int(b[k:k+2],16) for k in (5,3,1)])/255
    base=c*(.86+.26*t1)[...,None]; base[...,0]*=1+(t2-.5)*.16; esm=ruido(S,5); base*=(.93+.14*esm)[...,None]
    osc=(t2>.965); base[osc]*=.72
    junta=np.float32([.42,.47,.47])*(.55+.5*ruido(S,18))[...,None]; g=suc('white_plaster_02'); col=base*cara[...,None]+junta*(1-cara[...,None]); col*=(.82+.18*g)[...,None]
    inc=(rng.random((n,n))-.5)[j,i]*.05; inc2=(rng.random((n,n))-.5)[j,i]*.05; nn=alto(blur(alt,1.2),7); nn[...,0]+=inc*cara; nn[...,1]+=inc2*cara
    sale(nom,col,nn,.86-.72*cara+.1*esm+.12*(g<.9))
azulejo('#5f9468','mosaico'); azulejo('#5b9690','mosaicoAzul')
# --- Terrazo: foto real, teñida al granate del colegio
# (la foto da el dibujo de las piedras; el pulido y las juntas se hacen aquí)
def piedras(S,n,rmin,rmax,cols,fondo):
    im=np.tile(np.float32(fondo),(S,S,1)); 
    for i in range(n):
        x,y=rng.integers(0,S,2); r=rmin+(rmax-rmin)*rng.random()**3; a=rng.random(6)*.5+np.arange(6)*1.047; q=r*(.6+.5*rng.random(6)); c=cols[rng.integers(len(cols))]; c=[float(v)*(.88+.24*rng.random()) for v in c]
        for ox in (-S,0,S):
            for oy in (-S,0,S):
                if -20<x+ox<S+20 and -20<y+oy<S+20: cv2.fillPoly(im,[np.int32(np.stack([x+ox+np.cos(a)*q,y+oy+np.sin(a)*q],1)*8)],c,cv2.LINE_AA,3)
    return im
T=2048; h=lambda s:tuple(int(s[i:i+2],16)/255 for i in (5,3,1)); d=piedras(T,26000,2.2,17,[h('#8a5a4e'),h('#70423a'),h('#a57f70'),h('#5e3831'),h('#93695c'),h('#c2a596'),h('#7c4c42')],h('#6d463c')); d=cv2.resize(d,(S,S),interpolation=cv2.INTER_AREA); y,x=np.mgrid[0:S,0:S]; ju=np.minimum(np.minimum(x%205,205-x%205),np.minimum(y%205,205-y%205)); lin=np.clip(ju/1.6,0,1); d*=(.6+.4*lin)[...,None]; g=suc('concrete_floor_worn_001'); d*=(.84+.16*g)[...,None]
sale('terrazo',d,alto(blur(lin,.8),.9),np.clip(.13+.5*(1-lin)+.5*np.clip(1.02-g,0,1)+.05*ruido(S,20),.06,1))
# --- Pared de aula: enlucido arriba y friso de roble abajo (3,2 m de alto)
W,H=1024,2048; pl=cv2.resize(D('plastered_wall_04',2048),(2048,2048)); pl=np.tile(pl,(1,1,1))[:, :1024]; pl=tinta(pl,'#e9e4d8',.95,.8); nn=np.concatenate([N('plastered_wall_04',2048)],1)[:, :1024]
ro=Ro('plastered_wall_04',2048)[:, :1024]; oak=cv2.rotate(D('oak_wood_planks',2048),cv2.ROTATE_90_CLOCKWISE)[:, :1024]*1.08; on=cv2.rotate(N('oak_wood_planks',2048),cv2.ROTATE_90_CLOCKWISE)[:, :1024]; col=pl.copy(); no=nn.copy(); r=ro*.4+.5
y0=int(H*(1-1.1/3.2)); col[y0:]=oak[y0:]; no[y0:]=on[y0:]; r[y0:]=.42
h=np.zeros((H,W),np.float32); h[y0:]=.5; h[y0-26:y0+10]=1.4; h[H-60:]=1.6
for x in range(0,W,256): h[y0+10:H-60,x:x+5]=0; col[y0+10:H-60,x:x+5]*=.45
col[y0-26:y0+10]=oak[200:236]*.9; dk=cv2.resize(D('wood_table_001',1024),(W,1024)); col[H-60:]=dk[:60]*1.1; r[H-60:]=.35
no=mezcla(no,alto(cv2.GaussianBlur(h,(0,0),2.2),1.6)); som=np.ones((H,W),np.float32); som[y0+10:y0+60]=np.linspace(.72,1,50)[:,None]; som[H-90:H-60]=np.linspace(1,.75,30)[:,None]; g=cv2.resize(suc('white_plaster_02'),(W,H)); col*=(som*(.88+.12*g))[...,None]
sale('aula',col,no,r)
# --- Pista: resina verde con grano, juntas y desgaste
k='rubberized_track'; d=tinta(D(k),'#7fa98a',1,1.3)*(.8+.2*suc('concrete_floor_worn_001'))[...,None]*(.9+.1*suc('asphalt_04'))[...,None]; sale('pista',d,mezcla(N(k),N('clean_asphalt'),.8),np.clip(Ro(k)*.8+.1,0,1))
# --- Hormigón, piedra, acera, techo, madera, ladrillo, metal pintado y pared lisa
sale('hormigon',tinta(D('concrete_wall_008'),'#b4b0a6',.8,1.1),N('concrete_wall_008'),Ro('concrete_wall_008'))
sale('acera',tinta(D('concrete_pavers_02'),'#a9a59c',.6),N('concrete_pavers_02'),Ro('concrete_pavers_02'))
sale('asfalto',D('asphalt_04'),N('asphalt_04'),Ro('asphalt_04'))
sale('piedra',tinta(D('granite_tile_03'),'#8f5f54',.8,1.3),N('granite_tile_03'),Ro('granite_tile_03')*.7)
sale('ladrillo',tinta(D('brick_wall_006'),'#a5613f',.55,1.1),N('brick_wall_006'),Ro('brick_wall_006'))
l=suc('plastered_wall'); sale('liso',np.repeat((.93*(.72+.28*l))[...,None],3,2),mezcla(N('plastered_wall'),N('ceiling_interior'),.35),np.clip(Ro('plastered_wall')*.5+.4,0,1))
l=luma(D('ceiling_interior'));
y,x=np.mgrid[0:S,0:S]; ju=np.minimum(np.minimum(x%512,512-x%512),np.minimum(y%512,512-y%512)); hh=np.clip(ju/7,0,1); mot=(ruido(S,1.4)>.62).astype(np.float32)*.5; d=np.repeat(((.9+.05*suc('white_plaster_02'))*(1-.16*blur(mot,.7))*(.62+.38*hh))[...,None],3,2); sale('techo',d*np.float32([.95,.985,1]),alto(blur(hh-mot*.35,1),2.4),.95)
sale('madera',D('oak_wood_planks')*1.05,N('oak_wood_planks'),Ro('oak_wood_planks')*.8)
sale('maderaOsc',D('wood_table_001')*1.25,N('wood_table_001'),Ro('wood_table_001')*.7)
g=D('green_metal_rust'); sale('puerta',np.repeat(np.clip(luma(g)/np.median(luma(g))*.8,0,1.25)[...,None],3,2)*.8,mezcla(N('green_metal_rust'),N('plastered_wall'),.3),Ro('green_metal_rust')*.75)
m=cv2.rotate(D('painted_metal_shutter'),cv2.ROTATE_90_CLOCKWISE); n=cv2.rotate(N('painted_metal_shutter'),cv2.ROTATE_90_CLOCKWISE); n=np.stack([n[...,1],1-n[...,0]],-1); sale('panel',tinta(m,'#cfd3cf',.9,.8)*(.8+.2*suc('concrete_floor_worn_001'))[...,None],n,.45)
# --- Pavés: bloque de vidrio de 20 cm con ondas
n=4; p=S//n; y,x=np.mgrid[0:S,0:S]; u=(x%p+.5)/p-.5; v=(y%p+.5)/p-.5; q=np.minimum(.5-abs(u),.5-abs(v)); vid=np.clip((q-.045)/.02,0,1); on=ruido(S,16); on2=ruido(S,7); hv=np.clip((q-.04)/.16,0,1)**.6+vid*(on*.55+on2*.2); r2=np.sqrt(u*u+v*v)
c=np.float32([.70,.76,.72])[None,None]*(.80+.16*on+.34*np.clip(.5-r2,0,1))[...,None]; ce=np.float32([.60,.64,.66])*(.62+.2*suc('concrete_wall_008'))[...,None]; sale('paves',c*vid[...,None]+ce*(1-vid[...,None]),alto(blur(hv,1.6),9),.85-.75*vid)
# --- Fachadas, suelo real y árboles
for k in ('ladrillo','crema','illa','escuela'):
    a=cv2.resize(cv2.imread(f'{A}/fac_{k}.png'),(1024,1024),interpolation=cv2.INTER_AREA)
    if k=='escuela': a=cv2.resize(cv2.imread(f'{A}/fac_{k}.png')[60:,18:1004],(1024,1024),interpolation=cv2.INTER_AREA)
    cv2.imwrite(f'{O}/fac_{k}.webp',a,[cv2.IMWRITE_WEBP_QUALITY,80])
g=cv2.imread(f'{A}/suelo4k.png'); cv2.imwrite(f'{O}/barrio.webp',cv2.resize(g,(2560,2560),interpolation=cv2.INTER_AREA),[cv2.IMWRITE_WEBP_QUALITY,76])
a=cv2.imread(f'{A}/arbol1.png',cv2.IMREAD_UNCHANGED)[180:1012,150:982].astype(np.float32); al=a[...,3:]/255; rgb=a[...,:3]/255; m=blur((al[...,0]>.3).astype(np.float32),6); rl=blur(rgb*al,6)/np.maximum(blur(np.repeat(al,3,2),6),1e-3); rgb=np.where(al>.02,rgb,rl); verde=np.clip((rgb[...,1]-rgb[...,2])*9,0,1)[...,None]; rgb=rgb**.8*np.where(verde>.4,np.float32([.62,1.16,.98]),np.float32([1,1,1.0]))
cv2.imwrite(f'{O}/arbol.webp',np.uint8(np.clip(np.concatenate([rgb,al],2),0,1)*255),[cv2.IMWRITE_WEBP_QUALITY,84])
# --- Cielo: mitad de arriba de la foto; el sol se dibuja aparte
import os
c=cv2.imread(f'{F}/h/kloofendal_48d_partly_cloudy_puresky.hdr',cv2.IMREAD_UNCHANGED); c=c[:1096]; c=np.minimum(c,6); c=cv2.resize(c,(4096,1096)); c=(c/(1+c*.35)); 
cv2.imwrite(f'{O}/cielo.webp',np.uint8(np.clip((c/1.95)**(1/2.2)*255+rng.random(c.shape)-.5,0,255)),[cv2.IMWRITE_WEBP_QUALITY,93])
