# Modela en Blender los muebles y las manos. Blender --background --python tools/modelos.py -- CARPETA
import bpy, sys, math, random, os
from mathutils import Vector, Matrix, noise
from mathutils.bvhtree import BVHTree
OUT = sys.argv[sys.argv.index('--') + 1]; random.seed(4)
def lin(h): return tuple((int(h[i:i+2], 16) / 255) ** 2.2 for i in (1, 3, 5))
P = []
def fin(o, c, t=0, bev=0, seg=2, smooth=True, var=0):
    bpy.context.view_layer.objects.active = o
    if bev:
        m = o.modifiers.new('b', 'BEVEL'); m.width = bev; m.segments = seg; m.limit_method = 'ANGLE'; m.harden_normals = True
    dg = bpy.context.evaluated_depsgraph_get(); me = bpy.data.meshes.new_from_object(o.evaluated_get(dg)); me.transform(o.matrix_world); bpy.data.objects.remove(o)
    n = bpy.data.objects.new('p', me); bpy.context.collection.objects.link(n)
    for p in me.polygons: p.use_smooth = smooth
    n['c'] = lin(c); n['t'] = t; n['v'] = var; P.append(n); return n
def box(s, l, c, bev=.01, t=0, rot=(0, 0, 0), seg=2):
    bpy.ops.mesh.primitive_cube_add(size=1); o = bpy.context.object; o.scale = s; bpy.ops.object.transform_apply(scale=True); o.location = l; o.rotation_euler = rot; bpy.context.view_layer.update(); return fin(o, c, t, bev, seg)
def ball(r, l, c, t=0, s=(1, 1, 1), seg=16, rings=10, rot=(0, 0, 0)):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=seg, ring_count=rings, radius=r, location=l, rotation=rot); o = bpy.context.object; o.scale = s; bpy.context.view_layer.update(); return fin(o, c, t)
def cyl(r, h, l, c, t=0, rot=(0, 0, 0), n=16, r2=None, bev=.005, seg=1):
    bpy.ops.mesh.primitive_cone_add(vertices=n, radius1=r, radius2=r if r2 is None else r2, depth=h, location=l, rotation=rot); o = bpy.context.object; bpy.context.view_layer.update(); return fin(o, c, t, bev, seg)
def tube(pts, r, c, t=0, res=1, bend=0, cap=True, radii=None):
    if bend: # redondea las esquinas
        q = [Vector(pts[0])]
        for a, b, d in zip(pts, pts[1:], pts[2:]):
            a, b, d = Vector(a), Vector(b), Vector(d); u = b + (a - b).normalized() * min(bend, (a - b).length / 2); v = b + (d - b).normalized() * min(bend, (d - b).length / 2); q += [u, u.lerp(b, .55).lerp(v.lerp(b, .55), .5), v]
        pts = q + [Vector(pts[-1])]
    cu = bpy.data.curves.new('t', 'CURVE'); cu.dimensions = '3D'; cu.bevel_depth = r; cu.bevel_resolution = res; cu.use_fill_caps = cap; s = cu.splines.new('POLY'); s.points.add(len(pts) - 1)
    for i, p in enumerate(pts): s.points[i].co = (*p, 1); s.points[i].radius = radii[i] if radii else 1
    o = bpy.data.objects.new('t', cu); bpy.context.collection.objects.link(o); bpy.context.view_layer.update(); return fin(o, c, t)
def blob(r, l, c, amp=.25, sub=2, s=(1, 1, 1), var=.25, t=0, fr=1.6):
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=sub, radius=r); o = bpy.context.object
    for v in o.data.vertices: v.co *= 1 + amp * noise.noise(v.co * fr / r + Vector(l) * 3)
    o.scale = s; o.location = l; bpy.context.view_layer.update(); return fin(o, c, t, var=var)
def pack(name, ao=.35, ground=True, power=1.0, dec=1):
    """Une las piezas, calcula la oclusión en los vértices y deja color y máscara de tinte"""
    global P; V = []; F = []
    for o in P:
        b = len(V); V += [v.co.copy() for v in o.data.vertices]; F += [[b + i for i in p.vertices] for p in o.data.polygons]
    if ground: b = len(V); V += [Vector((-9, -9, -.002)), Vector((9, -9, -.002)), Vector((9, 9, -.002)), Vector((-9, 9, -.002))]; F.append([b, b + 1, b + 2, b + 3])
    T = BVHTree.FromPolygons(V, F); dirs = []
    for i in range(56): z = 1 - (i + .5) / 56; a = i * 2.39996; r = math.sqrt(1 - z * z); dirs.append(Vector((r * math.cos(a), r * math.sin(a), z)))
    for o in P:
        me = o.data; co = me.color_attributes.new('Col', 'FLOAT_COLOR', 'CORNER'); uv = me.uv_layers.new(name='UVMap') if not me.uv_layers else me.uv_layers[0]; c = o['c']; acc = {}
        for v in me.vertices:
            n = v.normal; q = Vector((0, 0, 1)).rotation_difference(n); h = 0
            for d in dirs:
                w = q @ d; hit = T.ray_cast(v.co + n * .004, w, ao)
                if hit[0] is not None: h += (1 - hit[3] / ao) ** .5
            k = (1 - h / len(dirs)) ** power; acc[v.index] = .22 + .78 * k
            if o['v']: acc[v.index] *= 1 + o['v'] * (noise.noise(v.co * 4) + .35 * n.z)
        for l in me.loops: k = acc[l.vertex_index]; co.data[l.index].color = (c[0] * k, c[1] * k, c[2] * k, 1); uv.data[l.index].uv = (o['t'], 0)
        while len(me.uv_layers) > 1: me.uv_layers.remove(me.uv_layers[-1])
        uv.name = 'UVMap'; me.materials.clear()
    for o in bpy.data.objects: o.select_set(o in P)
    bpy.context.view_layer.objects.active = P[0]; bpy.ops.object.join(); o = bpy.context.object; o.name = name; o.data.name = name; m = bpy.data.materials.get('m') or bpy.data.materials.new('m'); o.data.materials.append(m)
    for i in range(len(o.data.polygons)): o.data.polygons[i].material_index = 0
    if dec < 1: m = o.modifiers.new('d', 'DECIMATE'); m.ratio = dec; bpy.ops.object.modifier_apply(modifier='d')
    P = []; o.data.calc_loop_triangles(); print('MODELO', name, len(o.data.loop_triangles)); return o
def save(f, objs):
    for o in bpy.data.objects: o.select_set(o in objs)
    bpy.ops.export_scene.gltf(filepath=os.path.join(OUT, f + '.glb'), use_selection=True, export_format='GLB', export_yup=True, export_animations=False, export_vertex_color='ACTIVE', export_all_vertex_colors=False, export_materials='PLACEHOLDER')
    for o in objs: bpy.data.objects.remove(o)
def solo(f, **k): save(f, [pack(f, **k)])
bpy.ops.wm.read_factory_settings(use_empty=True)
G = '#8b949b'; N = '#22262b'; X = '#f4f2ec'; W = '#d9a765'
# Silla de cole: respaldo hacia +Y
for s in (-1, 1):
    tube([(s*.19, -.2, 0), (s*.165, -.16, .43), (s*.165, .13, .43), (s*.175, .19, .62), (s*.175, .215, .8)], .011, G, bend=.05); tube([(s*.19, .22, 0), (s*.165, .1, .42)], .011, G)
tube([(-.165, -.14, .425), (.165, -.14, .425)], .009, G); box((.38, .36, .018), (0, -.02, .452), X, .008, 1); box((.38, .018, .19), (0, .195, .73), X, .008, 1, (-.12, 0, 0)); solo('silla', ao=.3)
# Pupitre doble, alumnos hacia -Y
box((1.2, .55, .026), (0, 0, .707), X, .009, 1); box((1.205, .554, .01), (0, 0, .69), W, .003); box((1.04, .36, .012), (0, .02, .57), '#6f777d', .004)
for s in (-1, 1): tube([(s*.54, -.24, 0), (s*.53, -.1, .3), (s*.53, .2, .68)], .017, G, bend=.08); tube([(s*.54, .25, 0), (s*.53, .05, .34)], .017, G); tube([(s*.53, -.22, .67), (s*.53, .24, .67)], .014, G); tube([(s*.53, .02, .56), (s*.53, .02, .68)], .008, G)
tube([(-.53, .12, .5), (.53, .12, .5)], .013, G)
for x, c, a in ((-.32, '#c8503f', .1), (-.3, '#3d6fae', -.05), (.3, '#4b9a63', .06)): box((.21, .28, .03), (x, 0, .592 + (.03 if a < 0 else 0)), c, .004, rot=(0, 0, a))
solo('pupitre', ao=.35)
# Taburete
cyl(.165, .03, (0, 0, .455), X, 1, n=20, bev=.008, seg=2); cyl(.15, .02, (0, 0, .432), W, n=20)
for i in range(4): a = i * math.pi / 2 + .785; tube([(math.cos(a)*.19, math.sin(a)*.19, 0), (math.cos(a)*.115, math.sin(a)*.115, .43)], .012, G)
tube([(math.cos(i*math.pi/6)*.165, math.sin(i*math.pi/6)*.165, .15) for i in range(13)], .008, G); solo('taburete', ao=.3)
# Ordenador, teclado hacia -Y
box((.5, .035, .31), (0, .06, .3), N, .01); box((.46, .006, .27), (0, .041, .305), '#101820', .002); box((.4, .004, .21), (0, .038, .305), '#35506b', .001); box((.05, .04, .16), (0, .085, .1), N, .008); box((.24, .17, .014), (0, .07, .008), N, .005)
box((.43, .15, .018), (0, -.19, .012), '#2c3137', .006); [box((.39, .022, .008), (0, -.24 + i*.029, .024), '#4a5057', .002) for i in range(4)]; ball(.034, (.29, -.19, .012), '#2c3137', s=(.85, 1.4, .6), seg=10, rings=6); box((.17, .38, .4), (.4, .08, .2), '#1b1e22', .01); box((.12, .006, .05), (.4, -.112, .34), '#5b646c', .002); solo('pc', ao=.25)
# Piano de pared, teclas hacia -Y
B = '#1d1512'; box((1.56, .34, 1.12), (0, .12, .58), B, .015); box((1.6, .4, .035), (0, .11, 1.15), B, .012); box((1.5, .27, .07), (0, -.16, .66), B, .012); box((1.5, .02, .3), (0, -.055, .93), '#2b1f1a', .01)
for i in range(36): box((.0375, .15, .022), (-.7 + i*.04, -.2, .705), '#f3efe2', .003)
for i in range(35):
    if i % 7 not in (2, 6): box((.02, .09, .022), (-.68 + i*.04, -.165, .725), '#121212', .003)
for s in (-1, 1): box((.05, .3, .09), (s*.755, -.16, .725), B, .012); box((.07, .07, .62), (s*.72, -.24, .31), B, .012)
box((.5, .015, .24), (0, -.075, .98), '#efe6cf', .004, rot=(.12, 0, 0)); [tube([(x, -.05, .1), (x, -.14, .07)], .012, '#c9a34a') for x in (-.08, 0, .08)]; solo('piano', ao=.4, dec=.5)
# Proyector con brazo a la pared (+Y)
box((.3, .24, .1), (0, 0, 0), '#eceae4', .025, seg=3); cyl(.035, .03, (.07, -.125, 0), '#1c2730', rot=(math.pi/2, 0, 0)); box((.07, .66, .05), (0, .36, .12), '#d5d3cc', .01); box((.05, .05, .08), (0, .03, .08), '#b9b8b2', .008); box((.26, .03, .2), (0, .69, .12), '#d5d3cc', .01); [box((.004, .14, .05), (s*.151, 0, 0), '#9d9b95', .001) for s in (-1, 1)]; solo('proyector', ao=.2, ground=False)
# Manos en primera persona: sujetan la pistola de tools/meshy.py, con el cañón hacia +Y
def mano(h, codo, dedos):
    N = '#262b31'; h = Vector(h); ball(.036, h, N, s=(.95, 1.1, 1.15), seg=14, rings=10); [tube([h + Vector((s*.03, .012 + .004*i, .024 - i*.017)) for s in (-1, -.4, .5, 1.02)], .0105, N, res=2) for i in range(4)]; c = Vector(codo); tube([h.lerp(c, .06), h.lerp(c, .16)], .031, N, res=3); tube([h.lerp(c, .13), h.lerp(c, .5), c], .042, X, 1, res=4, radii=[.85, 1, 1.15]); tube([h.lerp(c, .125), h.lerp(c, .145)], .044, '#e9e9e6', res=4)
mano((.004, -.075, -.085), (.15, -.56, -.36), 1); mano((-.004, .2, -.075), (-.22, -.36, -.48), 1); solo('manos', ao=.09, ground=False)
