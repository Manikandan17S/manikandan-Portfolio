# Renders the portfolio's 3D icons: matte ceramic + graphite with one accent part.
# Run inside Blender (5.x):  exec(open(r"<path>/scripts/blender-icons.py").read())
# Output: public/icons3d/<name>-<mode>.webp, one per accent (developer amber, trainer coral).
import bpy, bmesh, math, os
from mathutils import Vector

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)) if '__file__' in globals() else r"D:/Manikandan Portfolio/project/scripts", "..", "public", "icons3d")
ONLY = globals().get('ONLY')  # set ONLY = ['layers'] before exec to render a subset
SIZE = globals().get('SIZE', 320)
ACCENTS = {'developer': '#e0a04a', 'trainer': '#e07a5f'}


def lin(hexstr):
    h = hexstr.lstrip('#')
    c = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    return [x / 12.92 if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4 for x in c] + [1]


def material(name, hexstr, rough, coat=0.0):
    m = bpy.data.materials.get(name) or bpy.data.materials.new(name)
    m.use_nodes = True
    p = m.node_tree.nodes.get('Principled BSDF')
    p.inputs['Base Color'].default_value = lin(hexstr)
    p.inputs['Roughness'].default_value = rough
    p.inputs['Coat Weight'].default_value = coat
    p.inputs['Coat Roughness'].default_value = 0.25
    return m


# ---------- scene ----------
def setup():
    sc = bpy.context.scene
    for o in list(bpy.data.objects):
        bpy.data.objects.remove(o, do_unlink=True)
    sc.render.engine = 'BLENDER_EEVEE'
    sc.render.resolution_x = sc.render.resolution_y = SIZE * 2
    sc.render.resolution_percentage = 50
    sc.render.film_transparent = True
    sc.render.image_settings.file_format = 'WEBP'
    sc.render.image_settings.color_mode = 'RGBA'
    sc.render.image_settings.quality = 90
    sc.view_settings.view_transform = 'AgX'
    sc.view_settings.look = 'AgX - Medium High Contrast'
    ee = sc.eevee
    ee.taa_render_samples = 64
    if hasattr(ee, 'use_raytracing'):
        ee.use_raytracing = True
    world = sc.world or bpy.data.worlds.new('World')
    sc.world = world
    world.use_nodes = True
    bg = world.node_tree.nodes.get('Background')
    bg.inputs[0].default_value = lin('#2a2622')
    bg.inputs[1].default_value = 0.6

    def light(name, loc, energy, size, hexstr):
        d = bpy.data.lights.new(name, 'AREA')
        d.energy, d.size, d.color = energy, size, lin(hexstr)[:3]
        o = bpy.data.objects.new(name, d)
        sc.collection.objects.link(o)
        o.location = loc
        o.rotation_euler = (Vector((0, 0, 0)) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler()

    light('Key', (-3.5, -4.0, 5.5), 1100, 4, '#fff1dc')
    light('Fill', (5.0, -2.5, 1.0), 260, 5, '#dfe6f0')
    light('Rim', (1.0, 5.0, 3.5), 900, 3, '#ffffff')

    cam = bpy.data.objects.new('Cam', bpy.data.cameras.new('Cam'))
    sc.collection.objects.link(cam)
    cam.data.lens = 92
    az, el, dist = math.radians(28), math.radians(22), 9.5
    cam.location = (dist * math.sin(az) * math.cos(el), -dist * math.cos(az) * math.cos(el), dist * math.sin(el))
    cam.rotation_euler = (Vector((0, 0, 0)) - cam.location).to_track_quat('-Z', 'Y').to_euler()
    sc.camera = cam


CERAMIC = material('Ceramic', '#e9e3d7', 0.42, 0.35)
GRAPHITE = material('Graphite', '#2b2825', 0.5, 0.15)
ACCENT = material('Accent', '#e0a04a', 0.38, 0.3)
_coll = None


def _finish(o, mat, bevel=0.0, smooth=True):
    o.data.materials.append(mat)
    if bevel:
        b = o.modifiers.new('Bevel', 'BEVEL')
        b.width, b.segments, b.limit_method = bevel, 6, 'ANGLE'
    if smooth:
        for poly in o.data.polygons:
            poly.use_smooth = True
        if bevel:
            o.modifiers.new('Weighted', 'WEIGHTED_NORMAL').keep_sharp = True
    for c in o.users_collection:
        c.objects.unlink(o)
    _coll.objects.link(o)
    return o


def box(sx, sy, sz, loc=(0, 0, 0), rot=(0, 0, 0), mat=None, bevel=0.06):
    bpy.ops.mesh.primitive_cube_add(location=loc, rotation=rot)
    o = bpy.context.object
    o.scale = (sx / 2, sy / 2, sz / 2)
    bpy.ops.object.transform_apply(scale=True)
    return _finish(o, mat or CERAMIC, min(bevel, sx / 2.2, sy / 2.2, sz / 2.2))


def cyl(r, depth, loc=(0, 0, 0), rot=(0, 0, 0), mat=None, bevel=0.03, verts=64):
    bpy.ops.mesh.primitive_cylinder_add(vertices=verts, radius=r, depth=depth, location=loc, rotation=rot)
    return _finish(bpy.context.object, mat or CERAMIC, min(bevel, depth / 2.2, r / 2))


def cone(r1, r2, depth, loc=(0, 0, 0), rot=(0, 0, 0), mat=None):
    bpy.ops.mesh.primitive_cone_add(vertices=64, radius1=r1, radius2=r2, depth=depth, location=loc, rotation=rot)
    return _finish(bpy.context.object, mat or CERAMIC, 0.02)


def sph(r, loc=(0, 0, 0), scale=(1, 1, 1), mat=None):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=64, ring_count=32, radius=r, location=loc)
    o = bpy.context.object
    o.scale = scale
    return _finish(o, mat or CERAMIC)


def tor(R, r, loc=(0, 0, 0), rot=(0, 0, 0), mat=None, half=False):
    bpy.ops.mesh.primitive_torus_add(major_radius=R, minor_radius=r, major_segments=96, minor_segments=24, location=(0, 0, 0))
    o = bpy.context.object
    if half:  # keep the y<0 half (a U shape once rotated)
        bm = bmesh.new()
        bm.from_mesh(o.data)
        bmesh.ops.delete(bm, geom=[v for v in bm.verts if v.co.y > 0.001], context='VERTS')
        bm.to_mesh(o.data)
        bm.free()
    o.location, o.rotation_euler = loc, rot
    return _finish(o, mat or CERAMIC)


def capsule(r, length, loc, rot=(0, 0, 0), mat=None):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=48, ring_count=24, radius=r)
    o = bpy.context.object
    bm = bmesh.new()
    bm.from_mesh(o.data)
    for v in bm.verts:  # stretch the sphere's halves apart along z
        v.co.z += length / 2 if v.co.z > 0 else -length / 2
    bm.to_mesh(o.data)
    bm.free()
    o.location, o.rotation_euler = loc, rot
    return _finish(o, mat or CERAMIC)


def mesh(verts, faces, mat, thick=0.04):
    me = bpy.data.meshes.new('m')
    me.from_pydata(verts, [], faces)
    o = bpy.data.objects.new('m', me)
    bpy.context.scene.collection.objects.link(o)
    s = o.modifiers.new('S', 'SOLIDIFY')
    s.thickness, s.offset = thick, 0
    _finish(o, mat, 0.01, smooth=False)
    return o


R = math.radians

# ---------- icons ----------
def figure(x, y, s, mat_body, mat_head):
    cyl(0.42 * s, 0.7 * s, (x, y, 0.35 * s), mat=mat_body, bevel=0.2 * s)
    sph(0.27 * s, (x, y, 1.0 * s), mat=mat_head)


ICONS = {}
def icon(fn):
    ICONS[fn.__name__] = fn
    return fn


@icon
def layers():
    for i, m in enumerate([GRAPHITE, CERAMIC, ACCENT]):
        box(1.7, 1.7, 0.2, (0, 0, i * 0.34), (0, 0, R(45)), m, 0.08)


@icon
def search():
    tor(0.62, 0.13, (0, 0, 0.45), (R(90), 0, 0), CERAMIC)
    cyl(0.6, 0.06, (0, 0, 0.45), (R(90), 0, 0), GRAPHITE, 0.02)
    cyl(0.12, 0.75, (0.72, 0, -0.27), (0, R(-38), 0), GRAPHITE, 0.05)
    cyl(0.14, 0.12, (0.54, 0, -0.04), (0, R(-38), 0), ACCENT, 0.03)


@icon
def smile():
    cyl(0.95, 0.26, (0, 0, 0), (R(90), 0, 0), CERAMIC, 0.1)
    capsule(0.08, 0.16, (-0.3, -0.15, 0.25), mat=GRAPHITE)
    capsule(0.08, 0.16, (0.3, -0.15, 0.25), mat=GRAPHITE)
    tor(0.42, 0.075, (0, -0.15, -0.05), (R(90), 0, 0), ACCENT, half=True)


@icon
def eye():
    sph(1.0, (0, 0, 0), (1.25, 0.45, 0.72), CERAMIC)
    cyl(0.44, 0.08, (0, -0.42, 0), (R(90), 0, 0), ACCENT, 0.03)
    cyl(0.2, 0.06, (0, -0.47, 0), (R(90), 0, 0), GRAPHITE, 0.02)


@icon
def hand():
    box(1.0, 0.36, 0.95, (0, 0, -0.1), mat=CERAMIC, bevel=0.17)
    for i, (h, z) in enumerate([(0.62, 0.0), (0.74, 0.04), (0.7, 0.02), (0.56, -0.03)]):
        x = -0.36 + i * 0.24
        capsule(0.11, h, (x, 0, 0.42 + h / 2 + z), mat=ACCENT if i == 1 else CERAMIC)
    capsule(0.12, 0.45, (0.65, 0, 0.0), (0, R(40), 0), mat=CERAMIC)


@icon
def scan():
    L, t = 0.5, 0.14
    for sx in (-1, 1):
        for sz in (-1, 1):
            box(L, t, t, (sx * 0.85 - sx * (L / 2 - t / 2), 0, sz * 0.85), mat=GRAPHITE, bevel=0.05)
            box(t, t, L, (sx * 0.85, 0, sz * 0.85 - sz * (L / 2 - t / 2)), mat=GRAPHITE, bevel=0.05)
    sph(0.45, (0, 0, 0), mat=CERAMIC)
    box(1.5, 0.08, 0.06, (0, -0.12, 0.08), mat=ACCENT, bevel=0.02)


@icon
def wallet():
    box(1.8, 0.55, 1.25, (0, 0, 0), mat=CERAMIC, bevel=0.14)
    box(0.7, 0.3, 0.45, (0.62, -0.2, 0.0), mat=GRAPHITE, bevel=0.1)
    cyl(0.4, 0.09, (-0.35, 0.05, 0.62), (R(90), 0, R(10)), ACCENT, 0.03)


@icon
def send():
    v = [(1.1, 0, 0), (-0.9, 0.95, 0.22), (-0.6, 0, 0), (-0.9, -0.95, 0.22), (-0.8, 0, -0.42)]
    mesh(v, [(0, 1, 2)], CERAMIC)
    mesh(v, [(0, 2, 3)], ACCENT)
    mesh(v, [(0, 2, 4)], CERAMIC)
    for o in _coll.objects:
        o.rotation_euler = (R(42), R(-4), R(24))


@icon
def users():
    figure(0.42, 0.45, 0.95, GRAPHITE, GRAPHITE)
    figure(-0.3, -0.1, 1.15, CERAMIC, ACCENT)


@icon
def book():
    for s in (-1, 1):
        box(0.95, 1.3, 0.06, (s * 0.5, 0, 0.12), (0, R(-s * 14), 0), GRAPHITE, 0.02)
        box(0.88, 1.2, 0.14, (s * 0.47, 0, 0.22), (0, R(-s * 14), 0), CERAMIC, 0.04)
    box(0.08, 0.5, 0.03, (0.02, -0.75, 0.2), (R(-20), 0, 0), ACCENT, 0.01)


@icon
def bulb():
    sph(0.7, (0, 0, 0.45), mat=ACCENT)
    cone(0.42, 0.3, 0.35, (0, 0, -0.25), mat=CERAMIC)
    for i in range(3):
        cyl(0.31, 0.1, (0, 0, -0.48 - i * 0.12), mat=GRAPHITE, bevel=0.04)
    sph(0.12, (0, 0, -0.85), mat=GRAPHITE)


@icon
def rocket():
    parts = [
        cyl(0.36, 1.2, (0, 0, 0), mat=CERAMIC, bevel=0.05),
        cone(0.36, 0.0, 0.6, (0, 0, 0.9), mat=CERAMIC),
        cyl(0.17, 0.08, (0, -0.34, 0.2), (R(90), 0, 0), GRAPHITE, 0.03),
        cyl(0.11, 0.1, (0, -0.37, 0.2), (R(90), 0, 0), ACCENT, 0.03),
        cone(0.28, 0.16, 0.25, (0, 0, -0.72), mat=GRAPHITE),
    ]
    for a in (0, 120, 240):
        x, y = math.cos(R(a)) * 0.42, math.sin(R(a)) * 0.42
        parts.append(box(0.36, 0.07, 0.5, (x, y, -0.42), (0, 0, R(a)), GRAPHITE, 0.03))
    for o in _coll.objects:
        o.location.rotate(__import__('mathutils').Euler((0, R(-32), 0)))
        o.rotation_euler.rotate(__import__('mathutils').Euler((0, R(-32), 0)))


@icon
def briefcase():
    box(1.8, 0.7, 1.2, (0, 0, 0), mat=CERAMIC, bevel=0.14)
    tor(0.3, 0.07, (0, 0, 0.62), (R(90), R(180), 0), GRAPHITE, half=True)
    box(1.82, 0.72, 0.12, (0, 0, 0.12), mat=GRAPHITE, bevel=0.04)
    box(0.26, 0.1, 0.2, (0, -0.37, 0.12), mat=ACCENT, bevel=0.03)


@icon
def cap():
    cyl(0.55, 0.45, (0, 0, -0.2), mat=CERAMIC, bevel=0.06)
    box(1.7, 1.7, 0.1, (0, 0, 0.1), (R(4), 0, R(45)), GRAPHITE, 0.03)
    sph(0.09, (0, 0, 0.2), mat=ACCENT)
    cyl(0.03, 0.75, (0.55, -0.55, -0.15), mat=ACCENT, bevel=0.01)
    box(0.1, 0.1, 0.18, (0.55, -0.55, -0.55), mat=ACCENT, bevel=0.03)


@icon
def clipboard():
    box(1.35, 0.14, 1.75, (0, 0, 0), mat=CERAMIC, bevel=0.1)
    box(0.6, 0.18, 0.22, (0, -0.02, 0.86), mat=GRAPHITE, bevel=0.06)
    for i in range(3):
        z = 0.35 - i * 0.38
        sph(0.08, (-0.38, -0.1, z), mat=ACCENT if i == 0 else GRAPHITE)
        box(0.62 - i * 0.12, 0.04, 0.08, (0.06 - i * 0.06, -0.08, z), mat=GRAPHITE, bevel=0.02)


@icon
def group():
    figure(-0.75, 0.35, 0.85, GRAPHITE, GRAPHITE)
    figure(0.75, 0.35, 0.85, GRAPHITE, GRAPHITE)
    figure(0, -0.25, 1.05, CERAMIC, ACCENT)


@icon
def chip():
    box(1.4, 1.4, 0.24, (0, 0, 0), mat=GRAPHITE, bevel=0.06)
    box(0.8, 0.8, 0.1, (0, 0, 0.16), mat=CERAMIC, bevel=0.04)
    cyl(0.14, 0.06, (0, 0, 0.23), mat=ACCENT, bevel=0.02)
    for i in range(4):
        o = -0.48 + i * 0.32
        for x, y, w, d in ((o, -0.82, 0.14, 0.3), (o, 0.82, 0.14, 0.3), (-0.82, o, 0.3, 0.14), (0.82, o, 0.3, 0.14)):
            box(w, d, 0.07, (x, y, -0.06), mat=CERAMIC, bevel=0.02)


@icon
def mic():
    capsule(0.42, 0.45, (0, 0, 0.55), mat=CERAMIC)
    cyl(0.44, 0.12, (0, 0, 0.42), mat=ACCENT, bevel=0.04)
    cyl(0.16, 0.8, (0, 0, -0.35), mat=GRAPHITE, bevel=0.05)
    cyl(0.55, 0.12, (0, 0, -0.8), mat=GRAPHITE, bevel=0.05)


def normalize(target=3.1):
    objs = list(_coll.objects)
    bpy.context.view_layer.update()
    pts = [o.matrix_world @ Vector(c) for o in objs for c in o.bound_box]
    lo = Vector([min(p[i] for p in pts) for i in range(3)])
    hi = Vector([max(p[i] for p in pts) for i in range(3)])
    s = target / max(hi - lo)
    mid = (lo + hi) / 2
    root = bpy.data.objects.new('root', None)
    _coll.objects.link(root)
    for o in objs:
        o.parent = root
    root.location = -mid * s
    root.scale = (s, s, s)


def render_all():
    global _coll
    os.makedirs(OUT, exist_ok=True)
    sc = bpy.context.scene
    for name, fn in ICONS.items():
        if ONLY and name not in ONLY:
            continue
        old = bpy.data.collections.get('icon')
        if old:
            for o in list(old.objects):
                bpy.data.objects.remove(o, do_unlink=True)
            bpy.data.collections.remove(old)
        _coll = bpy.data.collections.new('icon')
        sc.collection.children.link(_coll)
        fn()
        normalize()
        for mode, hexstr in ACCENTS.items():
            ACCENT.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value = lin(hexstr)
            sc.render.filepath = os.path.join(OUT, f'{name}-{mode}.webp')
            bpy.ops.render.render(write_still=True)


setup()
render_all()
print('rendered', [n for n in ICONS if not ONLY or n in ONLY], 'to', os.path.abspath(OUT))
