"""Seating rows around the temple court."""

from __future__ import annotations

import math
import bpy

from utils import SceneConfig, cube, add_array_modifier


def _seat_block(name: str, x: float, y: float, rot: float, config: SceneConfig, materials: dict, collection: bpy.types.Collection) -> list[bpy.types.Object]:
    objs: list[bpy.types.Object] = []
    base = cube(
        f"{name} plinth",
        (x, y, config.seat_height / 2.0),
        (config.seat_width, config.seat_depth, config.seat_height),
        materials["stone_light"],
        collection,
        0.04,
        1,
    )
    back = cube(
        f"{name} back rest",
        (x, y + config.seat_depth * 0.34, config.seat_height + 0.32),
        (config.seat_width, 0.18, 0.62),
        materials["stone_light"],
        collection,
        0.035,
        1,
    )
    side_a = cube(
        f"{name} west arm",
        (x - config.seat_width * 0.44, y, config.seat_height + 0.16),
        (0.18, config.seat_depth * 0.82, 0.34),
        materials["stone_light"],
        collection,
        0.03,
        1,
    )
    side_b = cube(
        f"{name} east arm",
        (x + config.seat_width * 0.44, y, config.seat_height + 0.16),
        (0.18, config.seat_depth * 0.82, 0.34),
        materials["stone_light"],
        collection,
        0.03,
        1,
    )
    for obj in (base, back, side_a, side_b):
        obj.rotation_euler[2] = rot
        objs.append(obj)
    return objs


def create_seating(config: SceneConfig, materials: dict, collections: dict) -> list[bpy.types.Object]:
    """Place hundreds of low seats in symmetrical rows.

    The seating follows the four sides of a square court.  A central south gap
    is reserved for the bridge and entrance, matching the reference layout.
    """

    objs: list[bpy.types.Object] = []
    collection = collections["Seating"]
    half_min = config.seating_band_min
    spacing = config.seat_spacing
    index = 0

    for row in range(config.seat_rows):
        offset = half_min + row * 2.0
        columns = config.seat_columns - max(0, row - 3)
        span = (columns - 1) * spacing
        for i in range(columns):
            x = -span / 2.0 + i * spacing
            if abs(x) < config.bridge_width / 2.0 + 2.0:
                continue
            for y, rot, side in ((-offset, 0.0, "south"), (offset, math.pi, "north")):
                objs += _seat_block(f"{side} seating row {row + 1:02d} seat {i + 1:02d}", x, y, rot, config, materials, collection)
                index += 1

        side_columns = config.seat_columns - 5
        side_span = (side_columns - 1) * spacing
        for i in range(side_columns):
            y = -side_span / 2.0 + i * spacing
            for x, rot, side in ((-offset, -math.pi / 2.0, "west"), (offset, math.pi / 2.0, "east")):
                objs += _seat_block(f"{side} seating row {row + 1:02d} seat {i + 1:02d}", x, y, rot, config, materials, collection)
                index += 1

    # Demonstrate editable Array modifiers on small ornamental blocks along aisles.
    for x in (-config.venue_size / 2 + 12, config.venue_size / 2 - 12):
        marker = cube(
            f"arrayed aisle marker starter {'west' if x < 0 else 'east'}",
            (x, -config.venue_size / 2 + 15, 0.42),
            (1.2, 0.55, 0.42),
            materials["gold"],
            collection,
            0.03,
            1,
        )
        add_array_modifier(marker, 18, relative_offset=(0, 0, 0), constant_offset=(0, 5.6, 0))
        objs.append(marker)

    return objs

