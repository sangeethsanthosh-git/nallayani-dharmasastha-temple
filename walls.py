"""Boundary walls, gates, perimeter railings and decorative posts."""

from __future__ import annotations

import math
import bpy

from utils import SceneConfig, cube, cylinder, cone, perimeter_positions


def create_boundary_walls(config: SceneConfig, materials: dict, collections: dict) -> list[bpy.types.Object]:
    objs: list[bpy.types.Object] = []
    s = config.venue_size
    half = s / 2.0
    t = config.wall_thickness
    z = config.wall_height / 2.0
    gap = config.entrance_width

    objs.append(cube("north outer boundary wall", (0, half - t / 2, z), (s, t, config.wall_height), materials["stone_dark"], collections["Walls"], 0.08))
    objs.append(cube("east outer boundary wall", (half - t / 2, 0, z), (t, s, config.wall_height), materials["stone_dark"], collections["Walls"], 0.08))
    objs.append(cube("west outer boundary wall", (-half + t / 2, 0, z), (t, s, config.wall_height), materials["stone_dark"], collections["Walls"], 0.08))

    south_len = (s - gap) / 2.0
    objs.append(cube("south boundary wall west wing", (-(gap / 2 + south_len / 2), -half + t / 2, z), (south_len, t, config.wall_height), materials["stone_dark"], collections["Walls"], 0.08))
    objs.append(cube("south boundary wall east wing", ((gap / 2 + south_len / 2), -half + t / 2, z), (south_len, t, config.wall_height), materials["stone_dark"], collections["Walls"], 0.08))

    # Entrance towers and lintel.
    tower_h = config.wall_height + 2.4
    for x in (-gap / 2 - 1.4, gap / 2 + 1.4):
        objs.append(cube(f"front entrance gate tower {'west' if x < 0 else 'east'}", (x, -half + 1.6, tower_h / 2), (2.8, 4.2, tower_h), materials["stone_dark"], collections["Walls"], 0.08))
        objs.append(cube(f"front gate tower cap {'west' if x < 0 else 'east'}", (x, -half + 1.6, tower_h + 0.45), (3.8, 5.2, 0.9), materials["stone"], collections["Walls"], 0.06))
        objs.append(cone(f"front gate golden finial {'west' if x < 0 else 'east'}", (x, -half + 1.6, tower_h + 1.25), 0.45, 0.08, 0.95, materials["gold"], collections["Walls"], 32, 0.0))
    objs.append(cube("front entrance overhead lintel", (0, -half + 1.6, config.wall_height + 1.45), (gap + 4.5, 1.6, 1.0), materials["stone_dark"], collections["Walls"], 0.05))

    # Corner pavilions similar to the reference plan.
    for sx in (-1, 1):
        for sy in (-1, 1):
            x = sx * (half - 5.0)
            y = sy * (half - 5.0)
            objs.append(cube(f"corner pavilion base {sx:+d} {sy:+d}", (x, y, 1.0), (5.6, 5.6, 2.0), materials["stone_dark"], collections["Walls"], 0.06))
            objs.append(cube(f"corner pavilion roof {sx:+d} {sy:+d}", (x, y, 2.45), (6.8, 6.8, 0.9), materials["stone"], collections["Walls"], 0.06))
            objs.append(cone(f"corner pavilion finial {sx:+d} {sy:+d}", (x, y, 3.35), 0.55, 0.1, 1.0, materials["gold"], collections["Walls"], 32))
    return objs


def create_railings(config: SceneConfig, materials: dict, collections: dict) -> list[bpy.types.Object]:
    objs: list[bpy.types.Object] = []
    for size, prefix, mat_name, z_base in (
        (config.water_outer_size + 4.0, "water court brass post railing", "gold", 0.9),
        (config.platform_size + 6.0, "temple platform low stone railing", "stone_dark", config.platform_height + 0.1),
        (config.venue_size - 10.0, "upper perimeter wooden railing", "wood", config.wall_height + 0.15),
    ):
        for index, (x, y, rot) in enumerate(perimeter_positions(size, config.railing_post_spacing, 0.0)):
            # Leave front bridge axis open.
            if abs(x) < config.bridge_width / 2.0 + 1.5 and y < 0 and size < config.venue_size - 8.0:
                continue
            post = cube(
                f"{prefix} post {index:03d}",
                (x, y, z_base + config.railing_height / 2.0),
                (config.railing_post_size, config.railing_post_size, config.railing_height),
                materials[mat_name],
                collections["Walls" if "perimeter" in prefix else "Temple"],
                0.025,
                1,
            )
            objs.append(post)
            if index % 2 == 0:
                objs.append(cone(f"{prefix} small finial {index:03d}", (x, y, z_base + config.railing_height + 0.28), 0.18, 0.04, 0.35, materials["gold"], collections["Walls" if "perimeter" in prefix else "Temple"], 20))

        # Continuous rails in four segments.
        half = size / 2.0
        for side, loc, dims in (
            ("north", (0, half, z_base + config.railing_height * 0.72), (size, 0.18, 0.18)),
            ("south", (0, -half, z_base + config.railing_height * 0.72), (size, 0.18, 0.18)),
            ("east", (half, 0, z_base + config.railing_height * 0.72), (0.18, size, 0.18)),
            ("west", (-half, 0, z_base + config.railing_height * 0.72), (0.18, size, 0.18)),
        ):
            if side == "south" and size < config.venue_size - 8.0:
                left_len = (size - config.bridge_width - 3.0) / 2.0
                objs.append(cube(f"{prefix} south rail left", (-(config.bridge_width / 2 + 1.5 + left_len / 2), -half, loc[2]), (left_len, dims[1], dims[2]), materials[mat_name], collections["Temple"], 0.02))
                objs.append(cube(f"{prefix} south rail right", ((config.bridge_width / 2 + 1.5 + left_len / 2), -half, loc[2]), (left_len, dims[1], dims[2]), materials[mat_name], collections["Temple"], 0.02))
            else:
                objs.append(cube(f"{prefix} {side} continuous hand rail", loc, dims, materials[mat_name], collections["Walls" if "perimeter" in prefix else "Temple"], 0.02))
    return objs

