# Temple 3D Project

Procedural Blender 4.x project that builds a square temple venue inspired by the supplied reference image.  It includes nested stepped terraces, an outer wall and entrance gate, a central mandapa with pillars and roof tiers, a square water tank, bridge, ceremonial stairs, railings, lamps, and hundreds of repeated seating blocks.

## Files

- `temple_generator.py` - main entry point.
- `utils.py` - collection, mesh, modifier, transform and config helpers.
- `materials.py` - procedural sandstone, water, wood, gold and accent materials.
- `geometry.py` - floor, paths, central platform, mandapa, roof and details.
- `stairs.py` - stair-run generators.
- `seating.py` - loop-generated seating blocks around the court.
- `walls.py` - boundary walls, entrance gate, corner pavilions and railings.
- `water.py` - square tank, borders, channels and bridge.
- `lights.py` - world, sun and area-light setup.
- `camera.py` - top, isometric and front cameras.

## Run In Blender

From a terminal:

```bash
blender --python Temple_3D_Project/temple_generator.py
```

Or inside Blender:

1. Open Blender 4.x.
2. Go to the Scripting workspace.
3. Open `Temple_3D_Project/temple_generator.py`.
4. Press **Run Script**.

The script clears the current scene and creates these collections:

- `Environment`
- `Temple`
- `Water`
- `Seating`
- `Walls`
- `Lighting`
- `Camera`

## Change Dimensions

Open `utils.py` and edit `SceneConfig`. Important parameters include:

- `venue_size`
- `platform_size`
- `water_outer_size`
- `water_inner_size`
- `wall_height`
- `seat_rows`
- `seat_columns`
- `seat_spacing`
- `pillar_count`
- `step_height`
- `step_depth`
- `main_stair_steps`

You can also create a custom config in Blender's Python console:

```python
import sys
sys.path.insert(0, r"C:\New folder\Temple_3D_Project")
from temple_generator import generate_scene
from utils import SceneConfig

config = SceneConfig(venue_size=150, seat_rows=10, seat_columns=32, pillar_count=20)
generate_scene(config)
```

## Render

The scene defaults to Cycles, Filmic color management, soft sun, area lights and the isometric camera.

To render from Blender:

1. Choose `Isometric View Camera`, `Top View Camera`, or `Front Perspective Camera`.
2. Press `F12`.

To render from command line:

```bash
blender --background --python Temple_3D_Project/temple_generator.py --render-frame 1
```

## Export

After running the script in Blender, use **File > Export** for FBX, OBJ or STL.

Python examples:

```python
bpy.ops.export_scene.fbx(filepath=r"C:\New folder\temple_scene.fbx")
bpy.ops.wm.obj_export(filepath=r"C:\New folder\temple_scene.obj")
bpy.ops.wm.stl_export(filepath=r"C:\New folder\temple_scene.stl")
```

## Notes

- No external addons or assets are required.
- Materials are procedural node materials.
- Most hard-surface pieces have bevel and weighted-normal modifiers.
- Seating, posts, lamps, railings and tile grooves are generated from loops.
- The aisle markers use Array modifiers as editable examples.
- All objects are named for easy editing in the Blender outliner.
