# Aligera los modelos generados con Meshy para que vayan bien en el móvil. Blender --background --python tools/meshy.py -- ORIGINALES CARPETA
import bpy, bmesh, sys, os, math, tempfile
from mathutils import Vector, Matrix, Quaternion
SRC, OUT = sys.argv[sys.argv.index('--') + 1:][:2]; TMP = tempfile.mkdtemp()
# nombre: medida en metros (alto; en la pistola, largo), triángulos, textura
M = {'mochila': (.47, 1100, 256), 'arbol': (5.6, 4500, 512), 'planta': (.8, 2600, 512), 'guitarra': (1.02, 2400, 512), 'tambor': (.78, 2600, 512), 'microscopio': (.4, 2000, 256), 'globo': (.42, 1800, 512), 'figura': (1.32, 4500, 1024), 'pistola': (.5, 5000, 1024)}
def abre(f):
    a = set(bpy.data.objects); bpy.ops.import_scene.gltf(filepath=os.path.join(SRC, f + '.glb')); return [o for o in bpy.data.objects if o not in a]
def tri(o): o.data.calc_loop_triangles(); return len(o.data.loop_triangles)
def ligero(o, n, tx, k):
    [x.select_set(x is o) for x in bpy.data.objects]; bpy.context.view_layer.objects.active = o
    if o.data.has_custom_normals: bpy.ops.mesh.customdata_custom_splitnormals_clear()
    b = bmesh.new(); b.from_mesh(o.data); bmesh.ops.remove_doubles(b, verts=b.verts, dist=1e-5); b.to_mesh(o.data); b.free(); t = tri(o)
    if t > n:
        m = o.modifiers.new('d', 'DECIMATE'); m.ratio = n / t; m.use_collapse_triangulate = True; o.modifiers.move(len(o.modifiers) - 1, 0); bpy.ops.object.modifier_apply(modifier='d')
    bpy.ops.object.shade_smooth_by_angle(angle=math.radians(180 if k in ('persona', 'mochila', 'arbol', 'figura') else 50))
    for mt in o.data.materials:
        for q in mt.node_tree.nodes:
            if q.type == 'TEX_IMAGE' and q.image and q.image.size[0] > tx:
                i = q.image.copy(); i.scale(tx, tx); i.filepath_raw = f'{TMP}/{k}.png'; i.file_format = 'PNG'; i.save(); q.image = bpy.data.images.load(f'{TMP}/{k}.png')
    print('MODELO', k, tri(o))
def guarda(k, objs, **e):
    for o in bpy.data.objects: o.select_set(o in objs)
    bpy.ops.export_scene.gltf(filepath=os.path.join(OUT, k + '.glb'), use_selection=True, export_format='GLB', export_yup=True, export_image_format='WEBP', export_image_quality=84, export_tangents=False, **e)
def suelto(k, med, n, tx, giro=0):
    o = [x for x in abre(k) if x.type == 'MESH'][0]; o.data.transform(o.matrix_world); o.parent = None; o.matrix_world = Matrix(); P = [v.co for v in o.data.vertices]
    lo = Vector([min(p[i] for p in P) for i in range(3)]); hi = Vector([max(p[i] for p in P) for i in range(3)]); c = (lo + hi) / 2; e = med / (hi.x - lo.x if k == 'pistola' else hi.z - lo.z)
    if k != 'pistola': c.z = lo.z
    o.data.transform(Matrix.Rotation(giro, 4, 'Z') @ Matrix.Scale(e, 4) @ Matrix.Translation(-c)); ligero(o, n, tx, k); o.name = k; return o
for k, (med, n, tx) in M.items():
    bpy.ops.wm.read_factory_settings(use_empty=True); o = suelto(k, med, n, tx, math.pi / 2 if k == 'pistola' else 0)
    if k == 'pistola': o.data.transform(Matrix.Translation((0, .12, .03)))
    guarda(k, [o], export_animations=False)
# --- Personaje: mira hacia -Y. Sin cabeza (ahí va la cara de cada uno) y con los brazos fijos sujetando la pistola
bpy.ops.wm.read_factory_settings(use_empty=True); S = bpy.context.scene; S.render.fps = 24
N = abre('rigged_character'); R = [o for o in N if o.type == 'ARMATURE'][0]; C = [o for o in N if o.type == 'MESH' and o.vertex_groups][0]; [bpy.data.objects.remove(o) for o in N if o.type == 'MESH' and o is not C]
if R.animation_data: R.animation_data_clear()
for b in R.pose.bones: b.matrix_basis = Matrix(); b.rotation_mode = 'QUATERNION'
bpy.context.view_layer.update(); W = R.matrix_world.copy(); I = W.inverted()
bm = bmesh.new(); bm.from_mesh(C.data); T = C.matrix_world.copy(); bmesh.ops.delete(bm, geom=[v for v in bm.verts if (T @ v.co).z > 1.475], context='VERTS'); bm.to_mesh(C.data); bm.free(); ligero(C, 4600, 1024, 'persona'); C.name = 'mono'
def pon(b, d): # gira el hueso para que el siguiente quede en la dirección d (mundo)
    p = R.pose.bones[b]; h = R.pose.bones[HIJO[b]]; bpy.context.view_layer.update(); a = (W @ h.matrix.translation) - (W @ p.matrix.translation); q = a.rotation_difference(d); m = W @ p.matrix; t = m.translation.copy(); p.matrix = I @ (Matrix.Translation(t) @ q.to_matrix().to_4x4() @ Matrix.Translation(-t) @ m); bpy.context.view_layer.update()
HIJO = {}
for l in ('Left', 'Right'): HIJO |= {l + 'Arm': l + 'ForeArm', l + 'ForeArm': l + 'Hand'}
def brazo(l, dest, polo):
    w = lambda b: W @ R.pose.bones[l + b].matrix.translation; bpy.context.view_layer.update(); s, e, h = w('Arm'), w('ForeArm'), w('Hand'); a, b = (e - s).length, (h - e).length; D = Vector(dest) - s; d = min(D.length, (a + b) * .995); D.normalize(); x = (a * a - b * b + d * d) / (2 * d); y = math.sqrt(max(0, a * a - x * x)); p = Vector(polo); p = (p - D * p.dot(D)).normalized(); codo = s + D * x + p * y; pon(l + 'Arm', codo - s); pon(l + 'ForeArm', s + D * d - codo)
brazo('Right', (-.1, -.17, 1.13), (-.7, .3, -.8)); brazo('Left', (.035, -.33, 1.155), (.6, .1, -.9))
BR = [b for b in R.pose.bones if b.name.startswith(('Left', 'Right')) and any(x in b.name for x in ('Shoulder', 'Arm', 'Hand'))]; FIJO = {b.name: b.matrix_basis.copy() for b in BR}
G = suelto('pistola', .52, 1300, 512, -math.pi / 2); G.name = 'arma'; G.data.transform(Matrix.Translation((-.065, -.44, 1.265)))
# se ata al pecho
G.parent = R; G.matrix_parent_inverse = I; g = G.vertex_groups.new(name='Spine'); g.add(range(len(G.data.vertices)), 1, 'REPLACE'); G.modifiers.new('a', 'ARMATURE').object = R
def clip(nombre, f, n):
    L = {}
    if f:
        Q = abre(f); A = [o for o in Q if o.type == 'ARMATURE'][0]; a0, a1 = A.animation_data.action.frame_range
        for i in range(n):
            t = a0 + (a1 - a0) * i / n; S.frame_set(int(t), subframe=t % 1); L[i] = {b.name: b.matrix_basis.copy() for b in A.pose.bones}
        S.frame_set(int(a1)); fin = A.pose.bones['Hips'].matrix_basis.translation.copy(); ini = L[0]['Hips'].translation.copy(); print('PASO', nombre, round((a1 - a0) / 24, 3), 'deriva', [round(x, 3) for x in fin - ini]); L[n] = L[0]; [bpy.data.objects.remove(o) for o in Q]
    else: L = {0: {}, 1: {}}
    act = bpy.data.actions.new(nombre); R.animation_data_create(); R.animation_data.action = act; dur = (a1 - a0) if f else 24
    for i, m in L.items():
        for b in R.pose.bones:
            q = FIJO[b.name] if b.name in FIJO else m.get(b.name, Matrix()); r = q.to_quaternion()
            if b.name in ('Spine', 'Spine01', 'Spine02'): r = Quaternion().slerp(r, .5)
            if i and b.rotation_quaternion.dot(r) < 0: r.negate()
            b.rotation_quaternion = r; b.keyframe_insert('rotation_quaternion', frame=i * dur / (len(L) - 1))
            if b.name == 'Hips': b.location = q.translation; b.keyframe_insert('location', frame=i * dur / (len(L) - 1))
    return act
K = [clip('andar', 'walking_glb', 16), clip('correr', 'running_glb', 12), clip('quieto', None, 1)]
for a in list(bpy.data.actions):
    if a not in K: bpy.data.actions.remove(a)
guarda('persona', [R, C, G], export_animations=True, export_animation_mode='ACTIONS', export_optimize_animation_size=True, export_skins=True, export_def_bones=False)
