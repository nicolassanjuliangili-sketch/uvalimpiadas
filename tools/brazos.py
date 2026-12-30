# Brazos y marcadora en primera persona: parte del modelo de Meshy, endereza el cañón, coloca los antebrazos y pone un visor limpio
# python3 tools/brazos.py ORIGINAL.glb SALIDA.glb   (necesita el paquete bpy)  y después tools/ligero.mjs
import sys,bpy,numpy as np,mathutils,math,bmesh
V=mathutils.Vector;Q=mathutils.Quaternion
bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.gltf(filepath=sys.argv[1])
o=[o for o in bpy.data.objects if o.type=='MESH'][0]; bpy.context.view_layer.objects.active=o; o.select_set(True); bpy.ops.object.transform_apply(location=True,rotation=True,scale=True)
# alinea el cañón con el eje X
o.data.transform(mathutils.Matrix.Rotation(math.radians(8.1),4,'Z')); me=o.data
bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.mesh.remove_doubles(threshold=.00005); bpy.ops.object.mode_set(mode='OBJECT')
t=len(me.polygons); m=o.modifiers.new('d','DECIMATE'); m.ratio=46000/t; m.use_collapse_triangulate=True; bpy.ops.object.modifier_apply(modifier='d')
R=mathutils.Matrix.Rotation(math.radians(8.1),3,'Z')
P=lambda *a: R@V(a)
wl,wr=P(.56,-.14,-.13),P(-.46,-.15,.01)
dl=(P(.55,.12,-.42)-P(.56,-.14,-.13)).normalized(); dr=(P(-.88,.0,-.32)-P(-.46,-.15,.01)).normalized()
tl=V((-.78,.34,-.53)).normalized(); tr=V((-.84,-.34,-.42)).normalized()
bm=bmesh.new(); bm.from_mesh(me); inv=R.inverted(); borra=[]
# color por la textura no hace falta: las zonas se separan por posición
for v in bm.verts:
    p=inv@v.co
    izq = p.x>.24 and ((p.y>-.115 and p.z<.03) or (p.z<-.16 and p.x>.36))
    der = p.x<-.33 and p.z<.13
    if izq:
        s=(v.co-wl).dot(dl); w=min(1,max(0,(s+.03)/.17)); w=w*w*(3-2*w)
        # brazo por encima del codo
        if p.x<.40 and p.y>-.06: borra.append(v); continue
        if s>.31: borra.append(v); continue
        q=Q().slerp(dl.rotation_difference(tl),w); v.co=wl+q@(v.co-wl)+(tl*(s*.35) if s>0 else V((0,0,0)))
    elif der:
        s=(v.co-wr).dot(dr); w=min(1,max(0,(s+.05)/.2)); w=w*w*(3-2*w)
        if p.x<-.70 : borra.append(v); continue
        q=Q().slerp(dr.rotation_difference(tr),w); v.co=wr+q@(v.co-wr)+(tr*(s*.5) if s>0 else V((0,0,0)))
bmesh.ops.delete(bm,geom=borra,context='VERTS'); bm.to_mesh(me); bm.free()
bpy.ops.object.shade_smooth()
import numpy as np
v=np.array([p.co[:] for p in me.vertices]); q=v[v[:,2]>.34]; print('mira',q.min(0),q.max(0)); ym=(q[:,1].min()+q[:,1].max())/2; hw=(q[:,1].max()-q[:,1].min())/2; zt=q[:,2].max()
bm=bmesh.new(); bm.from_mesh(me); W=[p for p in bm.verts if -.02<p.co.x<.32 and p.co.z>.338]; bmesh.ops.delete(bm,geom=W,context='VERTS')
bm.verts.ensure_lookup_table(); vis=set(); fuera=[]
for v0 in bm.verts:
    if v0 in vis: continue
    pila=[v0]; vis.add(v0); C=[]
    while pila:
        a=pila.pop(); C.append(a)
        for e in a.link_edges:
            b=e.other_vert(a)
            if b not in vis: vis.add(b); pila.append(b)
    if len(C)<400: fuera+=C
bmesh.ops.delete(bm,geom=[v for v in bm.verts if v.co.y>.06 and v.co.z>-.02 and v.co.x>.1],context='VERTS')
def remata(w,d,s0,largo,cond):
    # corte limpio de la manga y prolongación recta hasta salir de la pantalla
    F=[f for f in bm.faces if cond(f.calc_center_median()) and (f.calc_center_median()-w).dot(d)>s0-.12]
    G=list({v for f in F for v in f.verts})+list({e for f in F for e in f.edges})+F
    r=bmesh.ops.bisect_plane(bm,geom=G,dist=1e-5,plane_co=w+d*s0,plane_no=d,clear_outer=True)
    E=[e for e in r['geom_cut'] if isinstance(e,bmesh.types.BMEdge) and e.is_boundary]; print('corte',len(E))
    x=bmesh.ops.extrude_edge_only(bm,edges=E); bmesh.ops.translate(bm,vec=d*largo,verts=[v for v in x['geom'] if isinstance(v,bmesh.types.BMVert)])
    uv=bm.loops.layers.uv.active
    for f in [f for f in x['geom'] if isinstance(f,bmesh.types.BMFace)]:
        # misma tela: cada vértice nuevo toma el punto de la foto de su vecino, un poco más adentro
        f.smooth=True
        for l in f.loops:
            if (l.vert.co-w).dot(d)>s0+.01:
                q=min((m for m in f.loops if (m.vert.co-w).dot(d)<=s0+.01),key=lambda m:(m.vert.co+d*largo-l.vert.co).length); ot=[m for m in q.vert.link_loops if m.face not in x['geom']]; l[uv].uv=(ot[0][uv].uv if ot else q[uv].uv)
            else:
                ot=[m for m in l.vert.link_loops if m.face is not f and (m.face.calc_center_median()-w).dot(d)<s0]
                if ot: l[uv].uv=ot[0][uv].uv
remata(wl,tl,.27,.55,lambda p:p.y>-.12 and p.z<.05)
remata(wr,tr,.25,.55,lambda p:p.x<-.35 and p.z<.13 and (p-wr).length<1)
print('restos',len(fuera)); bmesh.ops.delete(bm,geom=fuera,context='VERTS'); bm.to_mesh(me); bm.free()
v=np.array([p.co[:] for p in me.vertices]); g=v[(v[:,0]>.8)&(v[:,2]>.1)]; print('boca',g[:,0].max(),np.median(g,0)); print('n',len(v),len(me.polygons))
# Visor holográfico limpio: base, marco redondeado, mandos y tornillos
mv=bpy.data.materials.new('mVisor'); mv.use_nodes=True; b=mv.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value=(.022,.024,.027,1); b.inputs['Metallic'].default_value=.55; b.inputs['Roughness'].default_value=.42
P0=[]
def bloque(x,y,z,X,Y,Z,r=.006):
    bpy.ops.mesh.primitive_cube_add(size=1); q=bpy.context.object; q.scale=(X-x,Y-y,Z-z); q.location=((x+X)/2,(y+Y)/2,(z+Z)/2); bpy.ops.object.transform_apply(location=True,rotation=True,scale=True)
    if r: m=q.modifiers.new('b','BEVEL'); m.width=r; m.segments=2; bpy.ops.object.modifier_apply(modifier='b')
    P0.append(q); return q
def cil(x,y,z,r,l,eje,n=20):
    bpy.ops.mesh.primitive_cylinder_add(radius=r,depth=l,vertices=n,location=(x,y,z),rotation=(math.pi/2,0,0) if eje=='y' else (0,math.pi/2,0) if eje=='x' else (0,0,0)); q=bpy.context.object; m=q.modifiers.new('b','BEVEL'); m.width=r*.14; m.segments=2; bpy.ops.object.modifier_apply(modifier='b'); P0.append(q); return q
def anillo(w,h,r,n=7):
    L=[]
    for cx,cz,a in ((w-r,h-r,0),(-w+r,h-r,90),(-w+r,-h+r,180),(w-r,-h+r,270)):
        for i in range(n): t=math.radians(a+90*i/(n-1)); L.append((cx+r*math.cos(t),cz+r*math.sin(t)))
    return L
def marco(x0,x1,w,h,r,g,zc,rb=.004):
    A=anillo(w,h,r); B=anillo(w-g,h-g,max(.004,r-g*.8)); n=len(A); pts=[(x0+rb,)+p for p in A]+[(x1-rb,)+p for p in A]
    pr=[(x0+rb,A,1),(x0,anillo(w-rb,h-rb,r),1),(x0,anillo(w-g+rb,h-g+rb,max(.004,r-g*.8)),1),(x0+rb,B,1),(x1-rb,B,1),(x1,anillo(w-g+rb,h-g+rb,max(.004,r-g*.8)),1),(x1,anillo(w-rb,h-rb,r),1),(x1-rb,A,1)]
    vs=[(x,ym+a,zc+c) for x,L,_ in pr for a,c in L]; F=[]
    for i in range(8):
        j=(i+1)%8
        for k in range(n): F.append((i*n+k,i*n+(k+1)%n,j*n+(k+1)%n,j*n+k))
    m=bpy.data.meshes.new('m'); m.from_pydata(vs,[],F); q=bpy.data.objects.new('m',m); bpy.context.scene.collection.objects.link(q); P0.append(q)
    b2=bmesh.new(); b2.from_mesh(m); bmesh.ops.recalc_face_normals(b2,faces=b2.faces); b2.to_mesh(m); b2.free()
bloque(-.03,ym-.052,.318,.30,ym+.052,.352)
bloque(-.01,ym-.066,.345,.28,ym+.066,.372,.008)
marco(.03,.205,.073,.069,.023,.0105,.440)
marco(.018,.045,.0775,.0735,.026,.0105,.440)
bloque(.215,ym-.05,.37,.285,ym+.05,.395,.008)
cil(.13,ym-.074,.358,.020,.034,'y'); cil(.13,ym+.074,.358,.017,.026,'y'); cil(.235,ym-.062,.36,.012,.03,'y')
for x in (.0,.25): cil(x,ym-.06,.335,.012,.022,'y',12); cil(x,ym+.06,.335,.012,.022,'y',12)
for x in (.07,.175):
    for y in (-.042,.042): cil(x,ym+y,.5095,.006,.006,'z',10)
bpy.ops.object.select_all(action='DESELECT')
for q in P0: q.select_set(True); q.data.materials.clear(); q.data.materials.append(mv)
bpy.context.view_layer.objects.active=P0[0]; bpy.ops.object.join(); q=bpy.context.object; q.name='visor'; bpy.ops.object.shade_auto_smooth(angle=math.radians(40)) if hasattr(bpy.ops.object,'shade_auto_smooth') else None
for m in list(q.modifiers): bpy.ops.object.modifier_apply(modifier=m.name)
print('n visor',len(q.data.polygons),'ym',ym)
for im in bpy.data.images:
    if im.size[0]: s=2048 if im.colorspace_settings.name=='sRGB' else 1024; im.scale(s,s)
bpy.ops.export_scene.gltf(filepath=sys.argv[2],export_format='GLB',export_image_format='WEBP',export_image_quality=88)
