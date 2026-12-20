"""Renders one of Rex's expressions from rex-rigged.glb. See README.md."""
import os, sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import bmesh
from rexlib import *
MOOD = sys.argv[sys.argv.index("--") + 1]
OUT = sys.argv[sys.argv.index("--") + 2]
arm, mesh = setup()
me = mesh.data
mats = [m.name for m in me.materials]
EYE = {"L": Vector((0.115, -0.16, 0.79)), "R": Vector((-0.115, -0.16, 0.79))}

def verts_of(mat, side=None, extra=None):
    mi = mats.index(mat); out = set()
    for p in me.polygons:
        if p.material_index == mi: out.update(p.vertices)
    return [i for i in out if (side is None or (me.vertices[i].co.x > 0) == (side == "L")) and (extra is None or extra(me.vertices[i].co))]

def brows(angle, lift=0.0):
    """angle > 0 raises the inner ends (sad), < 0 lowers them (angry)."""
    for side, s in (("L", 1), ("R", -1)):
        ids = verts_of("MAT_Skin_DarkOrange", side, lambda c: c.y < -0.08 and 0.80 < c.z < 0.95)
        c = sum((me.vertices[i].co for i in ids), Vector()) / len(ids)
        rot = mathutils.Matrix.Rotation(math.radians(angle * s), 3, "Y")
        for i in ids:
            v = me.vertices[i]; v.co = c + rot @ (v.co - c) + Vector((0, 0, lift))

def one_brow(side, lift):
    for i in verts_of("MAT_Skin_DarkOrange", side, lambda c: c.y < -0.08 and 0.80 < c.z < 0.95):
        me.vertices[i].co.z += lift

def look(dx, dz):
    for m in ("MAT_Eye_Iris", "MAT_Eye_Highlight"):
        for i in verts_of(m):
            me.vertices[i].co.x += dx; me.vertices[i].co.z += dz; me.vertices[i].co.y -= 0.003

def recolour(src, dst):
    a, b = mats.index(src), mats.index(dst)
    for p in me.polygons:
        if p.material_index == a: p.material_index = b

def flat(name, rgb, rough=0.45, emit=0.0):
    m = bpy.data.materials.new(name); m.use_nodes = True
    bsdf = next(n for n in m.node_tree.nodes if n.type == "BSDF_PRINCIPLED")
    bsdf.inputs["Base Color"].default_value = (*rgb, 1); bsdf.inputs["Roughness"].default_value = rough
    if emit:
        bsdf.inputs["Emission Color"].default_value = (*rgb, 1); bsdf.inputs["Emission Strength"].default_value = emit
    return m

def srgb(h):
    h = h.lstrip("#"); c = [int(h[i:i+2], 16) / 255 for i in (0, 2, 4)]
    return tuple(x / 12.92 if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4 for x in c)

INK = flat("ink", srgb("#3a2414"), 0.6)
NAVY = flat("navy", srgb("#3b4a6b"), 0.5)
props = []

def to_head(o):
    props.append(o)

def follow_head():
    """Move every prop the way the posed head moved: rest -> posed, about the head bone."""
    pb = arm.pose.bones["head"]
    T = arm.matrix_world @ pb.matrix @ pb.bone.matrix_local.inverted()
    for o in props: o.matrix_world = T @ o.matrix_world

def surface(x, z, out=0.004):
    """The face's front surface at (x, z), pushed out a little."""
    ok, loc, nor, _ = mesh.ray_cast(Vector((x, -1.0, z)), Vector((0, 1, 0)))
    return (loc + nor * out) if ok else Vector((x, -0.18, z))

def curve(name, pts, mat, width=0.006, head=True):
    cd = bpy.data.curves.new(name, "CURVE"); cd.dimensions = "3D"; cd.bevel_depth = width; cd.bevel_resolution = 4
    sp = cd.splines.new("POLY"); sp.points.add(len(pts) - 1)
    for p, c in zip(sp.points, pts): p.co = (*c, 1)
    cd.use_fill_caps = True
    o = bpy.data.objects.new(name, cd); bpy.context.scene.collection.objects.link(o); o.data.materials.append(mat)
    if head: to_head(o)
    return o

def eye_arc(side, bow, half=0.034, dz=0.0):
    """Closed eye: the eye becomes lid-coloured and a dark arc is drawn over it. bow > 0 = ^, < 0 = u."""
    c = EYE[side]
    pts = [surface(c.x + t * half, c.z + dz + bow * (1 - t * t)) for t in [i / 8 - 1 for i in range(17)]]
    curve(f"lid.{side}", pts, INK, 0.0065)

def close_eyes():
    for m in ("MAT_Eye_Iris", "MAT_Eye_Highlight", "MAT_Eye_Sclera"): recolour(m, "MAT_Skin_Orange")

def spiral_eye(side):
    c = EYE[side]; pts = []
    for i in range(60):
        a = i / 60 * 2.6 * 2 * math.pi; r = 0.004 + 0.032 * i / 60
        pts.append(surface(c.x + r * math.cos(a), c.z + 0.005 + r * math.sin(a) * 1.2, 0.003))
    curve(f"swirl.{side}", pts, NAVY, 0.0045)

def blob(name, loc, scale, mat, head=True):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=24, ring_count=16, location=loc)
    o = bpy.context.object; o.name = name; o.scale = scale; o.data.materials.append(mat)
    bpy.ops.object.shade_smooth()
    if head: to_head(o)
    return o

def drop(name, loc, size, mat, tilt=0.0):
    """A water drop: round bottom, pointed top."""
    bm = bmesh.new()
    for i in range(24):
        t = i / 23 * math.pi
        for j in range(24):
            a = j / 24 * 2 * math.pi
            r = math.sin(t) * (1 - 0.75 * max(0.0, math.cos(t))) * size
            bm.verts.new((r * math.cos(a), r * math.sin(a), -math.cos(t) * size * 1.5))
    bm.verts.ensure_lookup_table()
    for i in range(23):
        for j in range(24):
            k = (j + 1) % 24
            bm.faces.new((bm.verts[i*24+j], bm.verts[i*24+k], bm.verts[(i+1)*24+k], bm.verts[(i+1)*24+j]))
    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-5)
    md = bpy.data.meshes.new(name); bm.to_mesh(md); bm.free()
    for p in md.polygons: p.use_smooth = True
    o = bpy.data.objects.new(name, md); bpy.context.scene.collection.objects.link(o); md.materials.append(mat)
    o.location = loc; o.rotation_euler = (0, tilt, 0); to_head(o); return o

def sparkle(name, loc, size, mat):
    bm = bmesh.new(); pts = []
    for i in range(8):
        a = i / 8 * 2 * math.pi + math.pi / 2; r = size if i % 2 == 0 else size * 0.28
        pts.append(bm.verts.new((r * math.cos(a), 0, r * math.sin(a))))
    f = bm.faces.new(pts)
    ext = bmesh.ops.extrude_face_region(bm, geom=[f]); 
    for v in [e for e in ext["geom"] if isinstance(e, bmesh.types.BMVert)]: v.co.y += size * 0.25
    md = bpy.data.meshes.new(name); bm.to_mesh(md); bm.free()
    o = bpy.data.objects.new(name, md); bpy.context.scene.collection.objects.link(o); md.materials.append(mat)
    o.location = loc; o.rotation_euler = (0, 0, math.radians(-22)); to_head(o); return o

def text(name, s, loc, size, mat, rot=0):
    cd = bpy.data.curves.new(name, "FONT"); cd.body = s; cd.size = size; cd.extrude = size * 0.12; cd.bevel_depth = size * 0.02
    cd.align_x = "CENTER"
    o = bpy.data.objects.new(name, cd); bpy.context.scene.collection.objects.link(o); o.data.materials.append(mat)
    o.location = loc; o.rotation_euler = (math.radians(90), math.radians(rot), math.radians(-22)); to_head(o); return o

def anger(loc, size, mat):
    for k in range(4):
        a = k * math.pi / 2 + math.pi / 4
        cx, cz = loc.x + math.cos(a) * size * 0.55, loc.z + math.sin(a) * size * 0.55
        pts = [Vector((cx + math.cos(a + math.pi / 2 + t) * size * 0.5, loc.y, cz + math.sin(a + math.pi / 2 + t) * size * 0.5)) for t in [(-1 + i / 5) * 0.9 for i in range(11)]]
        curve(f"anger{k}", pts, mat, size * 0.13)

def reach(side, target, pole, pole_angle=-90):
    """Put the wrist at `target` (rest-space point) with the elbow pointing toward `pole`."""
    def empty(n, loc):
        e = bpy.data.objects.new(n, None); bpy.context.scene.collection.objects.link(e); e.location = loc; return e
    c = arm.pose.bones[f"forearm.{side}"].constraints.new("IK")
    c.target = empty(f"ik.{side}", target); c.pole_target = empty(f"pole.{side}", pole)
    c.pole_angle = math.radians(pole_angle); c.chain_count = 2

# ---- moods ----
GOLD = flat("gold", srgb("#ffc94d"), 0.3, 0.6)
BLUE = flat("tear", srgb("#6ec1f5"), 0.08, 0.2)
RED = flat("red", srgb("#e5484d"), 0.4, 0.3)
WHITE = flat("puff", srgb("#f4f1ea"), 0.7)
az, el, focus_head = -22, 8, False

if MOOD == "happy":
    close_eyes(); eye_arc("L", 0.016); eye_arc("R", 0.016)
    brows(6, 0.006)
    sparkle("sp1", Vector((-0.33, -0.2, 0.98)), 0.055, GOLD); sparkle("sp2", Vector((0.34, -0.2, 1.02)), 0.045, GOLD); sparkle("sp3", Vector((-0.27, -0.2, 0.78)), 0.03, GOLD)
    steps = [("upper_arm.L", "Y", 40), ("upper_arm.L", "Z", -45), ("forearm.L", "Y", -95), ("upper_arm.R", "Y", -40), ("upper_arm.R", "Z", 45), ("forearm.R", "Y", 95),
             ("head", "Y", 7), ("jaw", "X", 6), ("tail_02", "Z", 15)]
elif MOOD == "sad":
    brows(22, 0.004); look(0, -0.006)
    for side, s in (("L", 1), ("R", -1)):
        drop(f"tear.{side}", Vector((EYE[side].x + s * 0.045, -0.2, 0.735)), 0.014, BLUE)
        drop(f"tear2.{side}", Vector((EYE[side].x + s * 0.075, -0.2, 0.67)), 0.011, BLUE)
    steps = [("upper_arm.L", "Y", 72), ("forearm.L", "Z", -55), ("upper_arm.R", "Y", -72), ("forearm.R", "Z", 55),
             ("neck", "X", 10), ("head", "X", 10), ("jaw", "X", -21), ("spine", "X", 6), ("tail_01", "X", 12)]
elif MOOD == "thinking":
    one_brow("L", 0.012); look(0.012, 0.016)
    reach("R", Vector((-0.07, -0.27, 0.57)), Vector((-0.45, -0.2, 0.15)))
    steps = [("hand.R", "Y", 60), ("upper_arm.L", "Y", 68), ("forearm.L", "Z", -55), ("head", "Y", -9), ("head", "X", -6), ("jaw", "X", -21)]
elif MOOD == "explain":
    one_brow("R", 0.01)
    reach("R", Vector((-0.47, -0.24, 0.82)), Vector((-0.6, -0.1, 0.25)))
    reach("L", Vector((0.19, 0.0, 0.33)), Vector((0.55, 0.15, 0.5)))
    steps = [("hand.R", "Y", 40),
             ("head", "Y", 6), ("jaw", "X", -4)]
elif MOOD == "dizzy":
    for m in ("MAT_Eye_Iris", "MAT_Eye_Highlight"): recolour(m, "MAT_Eye_Sclera")
    bpy.data.materials["MAT_Eye_Sclera"].node_tree.nodes["Principled BSDF"].inputs["Base Color"].default_value = (0.95, 0.95, 0.95, 1)
    spiral_eye("L"); spiral_eye("R"); brows(18, 0.0)
    pts = [Vector((0.24 + (0.015 + 0.06 * i / 80) * math.cos(i / 80 * 8 * math.pi), -0.1, 1.02 + 0.13 * i / 80 + (0.008 + 0.018 * i / 80) * math.sin(i / 80 * 8 * math.pi))) for i in range(81)]
    curve("tornado", pts, NAVY, 0.008)
    drop("sweat1", Vector((-0.27, -0.12, 0.92)), 0.013, BLUE, math.radians(25)); drop("sweat2", Vector((0.29, -0.12, 0.88)), 0.011, BLUE, math.radians(-25))
    reach("L", Vector((0.2, -0.1, 0.86)), Vector((0.55, -0.1, 0.55)))
    reach("R", Vector((-0.2, -0.1, 0.86)), Vector((-0.55, -0.1, 0.55)))
    steps = [
             ("head", "Y", 12), ("jaw", "X", 4)]
elif MOOD == "tired":
    close_eyes(); eye_arc("L", -0.012, dz=-0.008); eye_arc("R", -0.012, dz=-0.008); brows(14, -0.004)
    text("z1", "Z", Vector((0.2, -0.05, 1.04)), 0.09, NAVY, -8); text("z2", "Z", Vector((0.29, -0.05, 1.12)), 0.065, NAVY, 8); text("z3", "Z", Vector((0.35, -0.05, 1.19)), 0.045, NAVY)
    blob("puff1", Vector((-0.16, -0.29, 0.6)), (0.035, 0.03, 0.03), WHITE); blob("puff2", Vector((-0.2, -0.3, 0.62)), (0.028, 0.025, 0.025), WHITE)
    steps = [("root", "X", 78), ("neck", "X", -45), ("head", "X", -28), ("upper_arm.L", "Z", -55), ("upper_arm.R", "Z", 55), ("forearm.L", "Z", -30), ("forearm.R", "Z", 30),
             ("thigh.L", "X", -60), ("thigh.R", "X", -60), ("jaw", "X", 6), ("tail_01", "X", -30)]
    el = 22
elif MOOD == "angry":
    brows(-26, -0.01)
    anger(Vector((0.25, -0.12, 0.98)), 0.07, RED)
    steps = [("upper_arm.L", "Y", 55), ("upper_arm.L", "Z", -35), ("forearm.L", "Y", -75), ("forearm.L", "Z", -25),
             ("upper_arm.R", "Y", -55), ("upper_arm.R", "Z", 35), ("forearm.R", "Y", 75), ("forearm.R", "Z", 25),
             ("spine", "X", 6), ("head", "X", 6), ("jaw", "X", 12)]
elif MOOD.startswith("head-"):
    # Head close-ups for the small Rex (logo, nav, avatar, tab icon): arms down, no extras.
    face = MOOD[5:]
    steps = [("upper_arm.L", "Y", 72), ("upper_arm.R", "Y", -72)]
    if face == "neutral": steps += [("jaw", "X", -10)]
    if face == "happy": close_eyes(); eye_arc("L", 0.016); eye_arc("R", 0.016); brows(6, 0.006); steps += [("jaw", "X", 4)]
    if face == "grimace": brows(16, 0.004); look(-0.01, 0); steps += [("jaw", "X", -21)]
    if face == "thinking": one_brow("L", 0.012); look(0.012, 0.016); steps += [("jaw", "X", -21)]
    az, el, focus_head = -18, 4, True
else:
    steps = []

me.update()
pose_world(arm, steps)
follow_head()
bpy.context.view_layer.update()
if focus_head:
    frame([mesh], azimuth=az, elevation=el, margin=1.2, zmin=0.545)
else:
    frame([mesh] + props, azimuth=az, elevation=el)
render(OUT)
