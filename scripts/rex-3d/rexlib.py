import bpy, math, mathutils, os
from mathutils import Vector, Euler

def setup():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=os.path.join(os.path.dirname(os.path.abspath(__file__)), "rex-rigged.glb"))
    for o in list(bpy.data.objects):
        if o.name.startswith("Icosphere"): bpy.data.objects.remove(o)
    sc = bpy.context.scene
    engines = [i.identifier for i in bpy.types.RenderSettings.bl_rna.properties["engine"].enum_items]
    sc.render.engine = next(e for e in ("BLENDER_EEVEE_NEXT", "BLENDER_EEVEE") if e in engines)
    sc.render.resolution_x = sc.render.resolution_y = 600
    sc.render.film_transparent = True
    sc.view_settings.view_transform = "Standard"
    sc.view_settings.look = "None"
    w = bpy.data.worlds.new("w"); sc.world = w; w.use_nodes = True
    bg = next(n for n in w.node_tree.nodes if n.type == "BACKGROUND"); bg.inputs[0].default_value = (1, 0.97, 0.93, 1); bg.inputs[1].default_value = 0.55
    def light(name, kind, energy, loc, size=1.0, color=(1, 1, 1)):
        d = bpy.data.lights.new(name, kind); d.energy = energy; d.color = color
        if kind == "AREA": d.size = size
        o = bpy.data.objects.new(name, d); sc.collection.objects.link(o); o.location = loc
        o.rotation_euler = (Vector((0, 0, 0.45)) - Vector(loc)).to_track_quat("-Z", "Y").to_euler()
    light("key", "AREA", 60, (-1.2, -1.6, 1.8), 1.5, (1, 0.96, 0.9))
    light("fill", "AREA", 25, (1.6, -1.2, 0.9), 2.0, (0.9, 0.95, 1))
    light("rim", "AREA", 40, (0.4, 1.6, 1.6), 1.0)
    arm = next(o for o in bpy.data.objects if o.type == "ARMATURE")
    mesh = next(o for o in bpy.data.objects if o.name == "SM_DinoBuddy")
    return arm, mesh

def pose(arm, rots):
    """rots: bone -> (x, y, z) degrees, local XYZ Euler."""
    for b in arm.pose.bones: b.rotation_mode = "XYZ"; b.rotation_euler = (0, 0, 0); b.location = (0, 0, 0)
    for name, r in rots.items():
        arm.pose.bones[name].rotation_euler = tuple(math.radians(v) for v in r)
    bpy.context.view_layer.update()

def frame(objs, azimuth=-22, elevation=8, lens=70, margin=1.12, focus=None, zmin=None):
    sc = bpy.context.scene
    dg = bpy.context.evaluated_depsgraph_get()
    pts = []
    for o in objs:
        ev = o.evaluated_get(dg)
        if o.type == "MESH":
            me = ev.to_mesh(); pts += [ev.matrix_world @ v.co for v in me.vertices]; ev.to_mesh_clear()
        else:
            pts += [ev.matrix_world @ Vector(c) for c in ev.bound_box]
    if zmin is not None: pts = [p for p in pts if p.z > zmin]
    lo = Vector([min(p[i] for p in pts) for i in range(3)]); hi = Vector([max(p[i] for p in pts) for i in range(3)])
    centre = focus or (lo + hi) / 2
    cam = sc.camera
    if cam is None:
        cd = bpy.data.cameras.new("cam"); cam = bpy.data.objects.new("cam", cd); sc.collection.objects.link(cam); sc.camera = cam
    cam.data.lens = lens
    az, el = math.radians(azimuth), math.radians(elevation)
    direction = Vector((math.sin(az) * math.cos(el), -math.cos(az) * math.cos(el), math.sin(el)))
    cam.location = centre + direction * 10
    cam.rotation_euler = (-direction).to_track_quat("-Z", "Y").to_euler()
    bpy.context.view_layer.update()
    # Fit: project every point, then move along the view axis until they fit the square.
    import bpy_extras
    for _ in range(3):
        cos = [bpy_extras.object_utils.world_to_camera_view(sc, cam, p) for p in pts]
        xs = [c.x for c in cos]; ys = [c.y for c in cos]
        span = max(max(xs) - min(xs), max(ys) - min(ys)) * margin
        dist = (cam.location - centre).length * span
        mid_x = (max(xs) + min(xs)) / 2 - 0.5; mid_y = (max(ys) + min(ys)) / 2 - 0.5
        right = cam.matrix_world.to_3x3() @ Vector((1, 0, 0)); up = cam.matrix_world.to_3x3() @ Vector((0, 1, 0))
        w = 2 * dist * math.tan(cam.data.angle / 2)
        centre = centre + right * mid_x * w * (1 / span if span else 1) * span + up * mid_y * w
        cam.location = centre + direction * dist
        bpy.context.view_layer.update()

def render(path):
    bpy.context.scene.render.filepath = path
    bpy.ops.render.render(write_still=True)

AXES = {"X": Vector((1, 0, 0)), "Y": Vector((0, 1, 0)), "Z": Vector((0, 0, 1))}

def pose_world(arm, steps):
    """steps: (bone, axis, degrees) about the character's rest axes: X = his left, -Y = front, Z = up.
    Applied in order; each turn is about the rest-space axis, carried along by the parent's pose."""
    for b in arm.pose.bones:
        b.rotation_mode = "QUATERNION"; b.rotation_quaternion = (1, 0, 0, 0); b.location = (0, 0, 0)
    for name, axis, deg in steps:
        pb = arm.pose.bones[name]
        rest = pb.bone.matrix_local.to_3x3()
        q = mathutils.Quaternion(AXES[axis], math.radians(deg))
        local = (rest.inverted() @ q.to_matrix() @ rest).to_quaternion()
        pb.rotation_quaternion = local @ pb.rotation_quaternion
    bpy.context.view_layer.update()
