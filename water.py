"""Water court, channels and borders."""

from __future__ import annotations

import bpy

from utils import SceneConfig, cube, ring_from_boxes


def create_water_court(config: SceneConfig, materials: dict, collections: dict) -> list[bpy.types.Object]:
    objs: list[bpy.types.Object] = []
    water_z = config.water_z
    # Four water surfaces form a square tank around the temple platform.
    objs += ring_from_boxes(
        "square water tank surface",
        config.water_outer_size,
        config.water_inner_size,
        config.water_depth,
        water_z,
        materials["water"],
        collections["Water"],
        0.015,
    )

    border_height = 0.65
    objs += ring_from_boxes(
        "outer water tank raised border",
        config.water_outer_size + 2.0,
        config.water_outer_size,
        border_height,
        border_height / 2.0,
        materials["stone_dark"],
        collections["Water"],
        0.05,
    )
    objs += ring_from_boxes(
        "inner water tank retaining border",
        config.water_inner_size,
        config.water_inner_size - 2.0,
        border_height,
        border_height / 2.0,
        materials["stone_dark"],
        collections["Water"],
        0.05,
    )

    # Thin blue channels close to the seating bands echo the CAD image.
    channel_outer = config.venue_size - 20.0
    channel_inner = channel_outer - 2.2
    objs += ring_from_boxes(
        "outer narrow ritual water channel",
        channel_outer,
        channel_inner,
        0.12,
        0.42,
        materials["water"],
        collections["Water"],
        0.005,
    )
    return objs


def create_bridge(config: SceneConfig, materials: dict, collections: dict) -> list[bpy.types.Object]:
    objs: list[bpy.types.Object] = []
    bridge_y = -(config.water_outer_size / 2.0 + config.bridge_length / 2.0 - 2.0)
    objs.append(
        cube(
            "axial stone bridge over water",
            (0, bridge_y, config.bridge_height / 2.0),
            (config.bridge_width, config.bridge_length, config.bridge_height),
            materials["stone"],
            collections["Environment"],
            0.05,
            2,
        )
    )
    objs.append(
        cube(
            "warm entry carpet inset on bridge",
            (0, bridge_y, config.bridge_height + 0.035),
            (config.bridge_width - 1.6, config.bridge_length - 2.0, 0.06),
            materials["red"],
            collections["Environment"],
            0.015,
            1,
        )
    )
    for x in (-config.bridge_width / 2.0 - 0.45, config.bridge_width / 2.0 + 0.45):
        objs.append(
            cube(
                f"bridge low side curb {'west' if x < 0 else 'east'}",
                (x, bridge_y, config.bridge_height + 0.32),
                (0.42, config.bridge_length, 0.62),
                materials["stone_dark"],
                collections["Environment"],
                0.035,
                1,
            )
        )
    return objs

