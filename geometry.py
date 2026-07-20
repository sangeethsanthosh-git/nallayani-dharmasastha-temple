"""Main environment and temple geometry."""

from __future__ import annotations

import math
import bpy

from utils import SceneConfig, cube, cylinder, cone, torus, ring_from_boxes, create_text_label
from stairs import create_platform_stairs, create_small_roof_stairs


def create_floor_and_paths(config: SceneConfig, materials: dict, collections: dict) -> list[bpy.types.Object]:
    objs: list[bpy.types.Object] = []
    objs.append(
        cube(
            "large square venue stone flooring",
            (0, 0, -config.floor_thickness / 2.0),
            (config.venue_size, config.venue_size, config.floor_thickness),
            materials["floor"],
            collections["Environment"],
            0.03,
            1,
        )
    )

    # Large square step bands that create the nested plan visible in the reference.
    band_sizes = [122, 106, 92, 76, 64]
    z = 0.08
    for i, outer in enumerate(band_sizes):
        inner = outer - 4.0
        objs += ring_from_boxes(
            f"nested square processional step layer {i + 1}",
            outer,
            inner,
            0.22 + i * 0.04,
            z + i * 0.10,
            materials["stone" if i % 2 == 0 else "stone_dark"],
            collections["Environment"],
            0.035,
        )

    # Warm ceremonial path on the main axis.
    objs.append(cube("red ceremonial approach carpet", (0, -44.0, 0.08), (config.bridge_width + 4.0, 38.0, 0.08), materials["red"], collections["Environment"], 0.015))
    objs.append(cube("front square landing before bridge", (0, -24.0, 0.12), (18.0, 12.0, 0.18), materials["stone"], collections["Environment"], 0.04))

    # Tile grooves: thin slightly darker strips, procedural and editable.
    half = config.venue_size / 2.0 - config.wall_thickness - 1.0
    tile = config.tile_size
    count = int((half * 2) / tile)
    for i in range(-count // 2, count // 2 + 1):
        pos = i * tile
        if abs(pos) < config.water_outer_size / 2 + 1:
            continue
        objs.append(cube(f"north south tile groove {i:+03d}", (pos, 0, 0.035), (0.035, config.venue_size - 8, 0.03), materials["shadow"], collections["Environment"], 0.0))
        objs.append(cube(f"east west tile groove {i:+03d}", (0, pos, 0.035), (config.venue_size - 8, 0.035, 0.03), materials["shadow"], collections["Environment"], 0.0))
    return objs


def create_platform_layers(config: SceneConfig, materials: dict, collections: dict) -> list[bpy.types.Object]:
    objs: list[bpy.types.Object] = []
    for layer in range(config.platform_layers):
        size = config.platform_size - layer * config.layer_step_inset * 2
        height = config.layer_step_height
        z = layer * height + height / 2.0
        mat = materials["stone"] if layer % 2 == 0 else materials["stone_dark"]
        objs.append(cube(f"central stepped platform layer {layer + 1}", (0, 0, z), (size, size, height), mat, collections["Temple"], 0.06, 2))
    # Main raised deck.
    top_z = config.platform_layers * config.layer_step_height + config.platform_height / 2.0
    objs.append(cube("main elevated square temple deck", (0, 0, top_z), (config.platform_size - 7.0, config.platform_size - 7.0, config.platform_height), materials["stone"], collections["Temple"], 0.06, 2))
    objs += create_platform_stairs(config, materials, collections)
    return objs


def create_pillar(
    name: str,
    x: float,
    y: float,
    base_z: float,
    config: SceneConfig,
    materials: dict,
    collection: bpy.types.Collection,
) -> list[bpy.types.Object]:
    objs: list[bpy.types.Object] = []
    objs.append(cube(f"{name} square foot", (x, y, base_z + 0.16), (1.05, 1.05, 0.32), materials["stone_dark"], collection, 0.04))
    objs.append(cylinder(f"{name} lower round plinth", (x, y, base_z + 0.48), 0.55, 0.28, materials["gold"], collection, 32, 0.02))
    objs.append(cylinder(f"{name} carved column shaft", (x, y, base_z + 0.62 + config.pillar_height / 2.0), config.pillar_radius, config.pillar_height, materials["wood"], collection, 36, 0.015))
    objs.append(cylinder(f"{name} upper capital", (x, y, base_z + config.pillar_height + 0.85), 0.62, 0.46, materials["gold"], collection, 36, 0.02))
    return objs


def create_mandapa(config: SceneConfig, materials: dict, collections: dict) -> list[bpy.types.Object]:
    objs: list[bpy.types.Object] = []
    collection = collections["Temple"]
    base_z = config.platform_layers * config.layer_step_height + config.platform_height
    mandapa = config.mandapa_size

    objs.append(cube("mandapa inner stone floor slab", (0, 0, base_z + 0.18), (mandapa, mandapa, 0.36), materials["stone"], collection, 0.05, 2))
    objs.append(cube("mandapa dark recessed sanctum block", (0, 0, base_z + 0.72), (8.0, 8.0, 1.05), materials["shadow"], collection, 0.045, 1))
    objs.append(cube("central shrine pedestal", (0, 0, base_z + 1.55), (5.5, 5.5, 0.75), materials["gold"], collection, 0.05, 2))

    # Pillars on a square perimeter, including denser front colonnade.
    half = mandapa / 2.0 - 1.7
    pillar_positions: list[tuple[float, float]] = []
    divisions = max(3, config.pillar_count // 4)
    for i in range(divisions):
        t = -half + i * (2 * half / (divisions - 1))
        pillar_positions.extend([(t, -half), (t, half), (-half, t), (half, t)])
    seen = set()
    for idx, (x, y) in enumerate(pillar_positions):
        key = (round(x, 3), round(y, 3))
        if key in seen:
            continue
        seen.add(key)
        objs += create_pillar(f"mandapa perimeter pillar {idx + 1:02d}", x, y, base_z + 0.18, config, materials, collection)

    # Beams between pillars.
    beam_z = base_z + config.pillar_height + 1.25
    objs.append(cube("mandapa south carved beam", (0, -half, beam_z), (mandapa, 0.65, 0.65), materials["wood"], collection, 0.035))
    objs.append(cube("mandapa north carved beam", (0, half, beam_z), (mandapa, 0.65, 0.65), materials["wood"], collection, 0.035))
    objs.append(cube("mandapa east carved beam", (half, 0, beam_z), (0.65, mandapa, 0.65), materials["wood"], collection, 0.035))
    objs.append(cube("mandapa west carved beam", (-half, 0, beam_z), (0.65, mandapa, 0.65), materials["wood"], collection, 0.035))

    # Layered roof and ornamental top.
    roof_base = beam_z + 0.45
    for tier in range(config.roof_tiers):
        size = mandapa + 4.0 - tier * 2.8
        height = 0.72
        z = roof_base + tier * height + height / 2.0
        objs.append(cube(f"stacked temple roof tier {tier + 1}", (0, 0, z), (size, size, height), materials["stone_dark" if tier % 2 else "stone"], collection, 0.07, 2))
        objs.append(cube(f"gold roof trim tier {tier + 1}", (0, 0, z + height / 2 + 0.08), (size + 0.4, size + 0.4, 0.12), materials["gold"], collection, 0.03, 1))

    crown_z = roof_base + config.roof_tiers * 0.72
    objs += create_small_roof_stairs("central mandapa crown", config, materials, collections, crown_z)
    objs.append(cylinder("round golden amalaka crown", (0, 0, crown_z + 1.72), 1.25, 0.55, materials["gold"], collection, 64, 0.02))
    objs.append(torus("ribbed ring below temple finial", (0, 0, crown_z + 2.02), 1.0, 0.08, materials["gold"], collection))
    objs.append(cone("tall central golden temple finial", (0, 0, crown_z + 2.8), 0.58, 0.05, 1.55, materials["gold"], collection, 48))

    for sx in (-1, 1):
        for sy in (-1, 1):
            x = sx * (mandapa / 2.0 + 1.8)
            y = sy * (mandapa / 2.0 + 1.8)
            objs.append(cone(f"small corner roof finial {sx:+d} {sy:+d}", (x, y, roof_base + 1.25), 0.35, 0.04, 1.0, materials["gold"], collection, 32))
    return objs


def create_decorative_details(config: SceneConfig, materials: dict, collections: dict) -> list[bpy.types.Object]:
    objs: list[bpy.types.Object] = []
    # Repeated gold lamps at water edges and temple corners.
    lamp_size = config.water_outer_size + 5.2
    half = lamp_size / 2.0
    count = 13
    for i in range(count):
        t = -half + i * (lamp_size / (count - 1))
        for x, y in ((t, half), (t, -half), (half, t), (-half, t)):
            if abs(x) < config.bridge_width / 2.0 + 1 and y < 0:
                continue
            objs.append(cylinder(f"small gold oil lamp base {i:02d} {x:.1f} {y:.1f}", (x, y, 1.15), 0.23, 0.18, materials["gold"], collections["Temple"], 20, 0.01))
            objs.append(cone(f"small gold oil lamp flame {i:02d} {x:.1f} {y:.1f}", (x, y, 1.45), 0.16, 0.02, 0.42, materials["gold"], collections["Temple"], 20))

    create_text_label("engraved north axis label", "N", (0, config.venue_size / 2 - 8, 0.11), 2.4, materials["stone_dark"], collections["Environment"])
    return objs


def build_architecture(config: SceneConfig, materials: dict, collections: dict) -> list[bpy.types.Object]:
    objs: list[bpy.types.Object] = []
    objs += create_floor_and_paths(config, materials, collections)
    objs += create_platform_layers(config, materials, collections)
    objs += create_mandapa(config, materials, collections)
    objs += create_decorative_details(config, materials, collections)
    return objs

