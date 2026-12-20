import sys
sys.argv = [sys.argv[0], "--", "explain", "/dev/null"]
HERE = __import__("os").path.dirname(__import__("os").path.abspath(__file__))
sys.path.insert(0, HERE)
import rexlib
_render = rexlib.render
rexlib.render = lambda path: None        # pose only, no render
exec(open(HERE + "/moods.py").read().replace("from rexlib import *", "from rexlib import *\nrender = lambda p: None"))
# Bake the pose into the mesh, drop the skeleton, export the mesh alone.
bpy.context.view_layer.objects.active = mesh
for o in bpy.data.objects: o.select_set(o == mesh)
mod = next(m for m in mesh.modifiers if m.type == "ARMATURE")
bpy.ops.object.modifier_apply(modifier=mod.name)
mesh.parent = None
mesh.vertex_groups.clear()
bpy.ops.export_scene.gltf(filepath=HERE + "/../../public/maskot/rex-3d.glb", use_selection=True, export_format="GLB", export_skins=False, export_animations=False, export_apply=True)
print("EXPORTED")
