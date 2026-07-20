"""Camera creation and targeting."""

from __future__ import annotations

import math
import bpy

from utils import SceneConfig, link_to_collection, look_at


def _camera(name: str, loc: tuple[float, float, float], lens: float, collections: dict) -> bpy.types.Object:
    bpy.ops.object.camera_add(location=loc)
    cam = bpy.context.object
    cam.name = name
    cam.data.name = f"{name} Data"
    cam.data.lens = lens
    cam.data.dof.use_dof = True
    cam.data.dof.focus_distance = 80
    cam.data.dof.aperture_fstop = 7.5
    look_at(cam, (0, 0, 4))
    link_to_collection(cam, collections["Camera"])
    return cam


def create_cameras(config: SceneConfig, collections: dict) -> list[bpy.types.Object]:
    cams = [
        _camera("Top View Camera", (0, 0, 145), 42, collections),
        _camera("Isometric View Camera", (86, -96, 72), 44, collections),
        _camera("Front Perspective Camera", (0, -118, 33), 35, collections),
    ]
    cams[0].rotation_euler = (0, 0, 0)
    cams[0].data.type = "ORTHO"
    cams[0].data.ortho_scale = config.venue_size * 1.08
    cams[1].data.type = "ORTHO"
    cams[1].data.ortho_scale = config.venue_size * 0.92
    bpy.context.scene.camera = cams[1]
    return cams

