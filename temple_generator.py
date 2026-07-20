"""Entry point for the complete procedural Blender temple project.

Run this file inside Blender 4.x:

    blender --python temple_generator.py

It generates a square temple venue inspired by the supplied architectural
reference: nested square terraces, water court, axial bridge, central mandapa,
perimeter walls, entrance gate, lamps, railings, and hundreds of seating blocks.
"""

from __future__ import annotations

import os
import sys

import bpy

PROJECT_DIR = os.path.dirname(os.path.abspath(__file__))
if PROJECT_DIR not in sys.path:
    sys.path.insert(0, PROJECT_DIR)

from utils import SceneConfig, clear_scene, create_collections
from materials import create_all_materials
from geometry import build_architecture
from water import create_water_court, create_bridge
from seating import create_seating
from walls import create_boundary_walls, create_railings
from stairs import create_wide_front_stairs
from lights import create_lighting, configure_render
from camera import create_cameras


def generate_scene(config: SceneConfig | None = None) -> dict:
    """Generate the full procedural temple and return scene resources."""

    config = config or SceneConfig()
    clear_scene()
    collections = create_collections()
    materials = create_all_materials()

    objects = []
    objects += build_architecture(config, materials, collections)
    objects += create_water_court(config, materials, collections)
    objects += create_bridge(config, materials, collections)
    objects += create_wide_front_stairs(config, materials, collections)
    objects += create_seating(config, materials, collections)
    objects += create_boundary_walls(config, materials, collections)
    objects += create_railings(config, materials, collections)
    objects += create_lighting(config, collections)
    objects += create_cameras(config, collections)
    configure_render()

    # Store a concise build note on the scene for future editing.
    bpy.context.scene["Temple_3D_Project"] = (
        "Procedural square temple venue generated from configurable SceneConfig. "
        "All mesh objects remain editable; repeated architectural elements are loop-generated."
    )
    return {"config": config, "collections": collections, "materials": materials, "objects": objects}


if __name__ == "__main__":
    generate_scene()

