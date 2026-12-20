# Rex in 3D

`rex-rigged.glb` is the source: the rigged Blender model (armature with a jaw,
head, arms and tail). Everything in `public/maskot/` is rendered from it with
Blender 5.2, from the repo root:

```bash
B=/Applications/Blender.app/Contents/MacOS/Blender
# One expression (happy, sad, thinking, explain, dizzy, tired, angry),
# or a head close-up (head-neutral, head-happy, head-grimace, head-thinking):
$B -b --factory-startup --python scripts/rex-3d/moods.py -- happy /tmp/rex-happy.png
cwebp -q 88 -alpha_q 100 -m 6 /tmp/rex-happy.png -o public/maskot/rex-happy.webp
# Heads: add -resize 160 160. The tab icon is head-neutral at 256px: app/icon.png.

# The landing hero's live model (explain pose baked in, no skeleton):
$B -b --factory-startup --python scripts/rex-3d/export.py
```

- `rexlib.py`: scene, lights, camera framing, and `pose_world()`, which turns
  bones about the character's own axes (X = his left, -Y = front, Z = up).
- `moods.py`: each expression is a bone pose, face edits on the mesh (brows,
  eye direction, closed or swirl eyes) and small extras (tears, sparkles, Zzz),
  which follow the head. Hands are placed with IK (`reach()`).
- A changed picture needs a new file name: `next/image` caches by URL, so a
  file replaced under the same name can keep showing the old one.
