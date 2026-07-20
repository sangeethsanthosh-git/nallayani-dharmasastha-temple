"""Procedural stair construction helpers."""

from __future__ import annotations

import math
import bpy

from utils import SceneConfig, cube


def create_stair_run(
    name: str,
    start_y: float,
    z_base: float,
    direction: int,
    steps: int,
    width: float,
    step_depth: float,
    step_height: float,
    material: bpy.types.Material,
    collection: bpy.types.Collection,
    x: float = 0.0,
    bevel: float = 0.035,
) -> list[bpy.types.Object]:
    """Create individual editable stair blocks along the Y axis."""

    objects: list[bpy.types.Object] = []
    for i in range(steps):
        depth = step_depth
        height = step_height * (i + 1)
        y = start_y + direction * (i * step_depth + depth / 2.0)
        z = z_base + height / 2.0
        obj = cube(
            f"{name} step {i + 1:02d}",
            (x, y, z),
            (width, depth, height),
            material,
            collection,
            bevel,
            1,
        )
        objects.append(obj)
    return objects


def create_wide_front_stairs(config: SceneConfig, materials: dict, collections: dict) -> list[bpy.types.Object]:
    """Main ceremonial staircase from the entrance toward the central bridge."""

    front_inner_y = -config.venue_size / 2.0 + config.wall_thickness + 2.0
    objs = create_stair_run(
        "front axial ceremonial stair",
        front_inner_y,
        0.0,
        -1,
        config.main_stair_steps + 2,
        config.entrance_width * 1.45,
        config.step_depth,
        config.step_height * 0.72,
        materials["red"],
        collections["Environment"],
        bevel=0.025,
    )
    return objs


def create_platform_stairs(config: SceneConfig, materials: dict, collections: dict) -> list[bpy.types.Object]:
    """Four symmetrical stair runs climbing to the mandapa platform."""

    steps = int(config.platform_height / config.step_height) + 1
    half = config.platform_size / 2.0
    objs: list[bpy.types.Object] = []
    objs += create_stair_run(
        "south temple platform stair",
        -half - steps * config.step_depth,
        0.0,
        1,
        steps,
        config.stair_width,
        config.step_depth,
        config.step_height,
        materials["stone"],
        collections["Temple"],
    )
    objs += create_stair_run(
        "north temple platform stair",
        half + steps * config.step_depth,
        0.0,
        -1,
        steps,
        config.stair_width,
        config.step_depth,
        config.step_height,
        materials["stone"],
        collections["Temple"],
    )
    # Side stairs are created along Y then rotated to face east/west.
    for side, x, angle in (("east", half + steps * config.step_depth, -math.pi / 2), ("west", -half - steps * config.step_depth, math.pi / 2)):
        run = create_stair_run(
            f"{side} temple platform stair",
            -steps * config.step_depth / 2.0,
            0.0,
            1,
            steps,
            config.stair_width,
            config.step_depth,
            config.step_height,
            materials["stone"],
            collections["Temple"],
            x=x,
        )
        for obj in run:
            obj.rotation_euler[2] = angle
        objs += run
    return objs


def create_small_roof_stairs(name: str, config: SceneConfig, materials: dict, collections: dict, z: float) -> list[bpy.types.Object]:
    objs: list[bpy.types.Object] = []
    for i in range(4):
        size = config.mandapa_size * (0.52 - i * 0.075)
        height = 0.32
        objs.append(
            cube(
                f"{name} miniature roof plinth tier {i + 1}",
                (0, 0, z + i * height + height / 2),
                (size, size, height),
                materials["stone"],
                collections["Temple"],
                0.035,
                1,
            )
        )
    return objs

