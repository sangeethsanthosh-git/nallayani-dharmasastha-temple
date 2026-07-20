"""Lighting setup for renderable temple scenes."""

from __future__ import annotations

import math
import bpy

from utils import SceneConfig, link_to_collection


def create_lighting(config: SceneConfig, collections: dict) -> list[bpy.types.Object]:
    objs: list[bpy.types.Object] = []
    world = bpy.context.scene.world or bpy.data.worlds.new("World")
    bpy.context.scene.world = world
    world.use_nodes = True
    bg = world.node_tree.nodes.get("Background")
    bg.inputs["Color"].default_value = (0.78, 0.80, 0.86, 1)
    bg.inputs["Strength"].default_value = 0.55

    bpy.ops.object.light_add(type="SUN", location=(0, 0, 70))
    sun = bpy.context.object
    sun.name = "soft afternoon architectural sun"
    sun.rotation_euler = (math.radians(42), 0, math.radians(-35))
    sun.data.energy = 2.8
    sun.data.angle = math.radians(3.0)
    link_to_collection(sun, collections["Lighting"])
    objs.append(sun)

    for name, loc, power, size in (
        ("large warm front area light", (0, -55, 25), 450, 25),
        ("cool soft back rim area light", (35, 38, 22), 180, 18),
        ("temple roof golden fill light", (0, 0, 13), 120, 10),
    ):
        bpy.ops.object.light_add(type="AREA", location=loc)
        obj = bpy.context.object
        obj.name = name
        obj.data.energy = power
        obj.data.size = size
        link_to_collection(obj, collections["Lighting"])
        objs.append(obj)
    return objs


def configure_render() -> None:
    scene = bpy.context.scene
    scene.render.engine = "CYCLES"
    scene.cycles.samples = 96
    scene.cycles.use_denoising = True
    scene.view_settings.view_transform = "Filmic"
    scene.view_settings.look = "Medium High Contrast"
    scene.view_settings.exposure = 0.0
    scene.view_settings.gamma = 1.0
    scene.render.resolution_x = 1800
    scene.render.resolution_y = 1400
    scene.eevee.taa_render_samples = 64

