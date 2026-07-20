"""Procedural materials for the temple project."""

from __future__ import annotations

import bpy


def _principled(mat: bpy.types.Material) -> bpy.types.Node:
    mat.use_nodes = True
    nodes = mat.node_tree.nodes
    node = nodes.get("Principled BSDF")
    if node is None:
        node = nodes.new("ShaderNodeBsdfPrincipled")
    return node


def make_principled(
    name: str,
    base_color: tuple[float, float, float, float],
    roughness: float = 0.65,
    metallic: float = 0.0,
    alpha: float = 1.0,
) -> bpy.types.Material:
    mat = bpy.data.materials.new(name)
    bsdf = _principled(mat)
    bsdf.inputs["Base Color"].default_value = base_color
    bsdf.inputs["Roughness"].default_value = roughness
    bsdf.inputs["Metallic"].default_value = metallic
    bsdf.inputs["Alpha"].default_value = alpha
    if alpha < 1.0:
        mat.blend_method = "BLEND"
        if hasattr(mat, "use_screen_refraction"):
            mat.use_screen_refraction = True
        mat.show_transparent_back = True
    return mat


def create_stone_material(name: str, base=(0.72, 0.66, 0.55, 1.0)) -> bpy.types.Material:
    """Light sandstone with procedural noise feeding color and bump."""

    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    nodes = mat.node_tree.nodes
    links = mat.node_tree.links
    bsdf = nodes.get("Principled BSDF")
    bsdf.inputs["Base Color"].default_value = base
    bsdf.inputs["Roughness"].default_value = 0.78

    noise = nodes.new("ShaderNodeTexNoise")
    noise.name = "subtle sandstone grain"
    noise.inputs["Scale"].default_value = 38
    noise.inputs["Detail"].default_value = 12
    noise.inputs["Roughness"].default_value = 0.54

    color_ramp = nodes.new("ShaderNodeValToRGB")
    color_ramp.color_ramp.elements[0].position = 0.25
    color_ramp.color_ramp.elements[0].color = (base[0] * 0.74, base[1] * 0.74, base[2] * 0.74, 1)
    color_ramp.color_ramp.elements[1].position = 1.0
    color_ramp.color_ramp.elements[1].color = (min(base[0] * 1.18, 1), min(base[1] * 1.16, 1), min(base[2] * 1.12, 1), 1)

    bump = nodes.new("ShaderNodeBump")
    bump.inputs["Strength"].default_value = 0.055
    bump.inputs["Distance"].default_value = 0.12

    links.new(noise.outputs["Fac"], color_ramp.inputs["Fac"])
    links.new(color_ramp.outputs["Color"], bsdf.inputs["Base Color"])
    links.new(noise.outputs["Fac"], bump.inputs["Height"])
    links.new(bump.outputs["Normal"], bsdf.inputs["Normal"])
    return mat


def create_water_material() -> bpy.types.Material:
    mat = bpy.data.materials.new("transparent turquoise water")
    mat.use_nodes = True
    nodes = mat.node_tree.nodes
    links = mat.node_tree.links
    bsdf = nodes.get("Principled BSDF")
    bsdf.inputs["Base Color"].default_value = (0.05, 0.46, 0.56, 0.55)
    bsdf.inputs["Alpha"].default_value = 0.54
    bsdf.inputs["Roughness"].default_value = 0.18
    bsdf.inputs["Metallic"].default_value = 0.0
    if "Transmission Weight" in bsdf.inputs:
        bsdf.inputs["Transmission Weight"].default_value = 0.35

    noise = nodes.new("ShaderNodeTexNoise")
    noise.inputs["Scale"].default_value = 18
    noise.inputs["Detail"].default_value = 8
    noise.inputs["Roughness"].default_value = 0.42
    bump = nodes.new("ShaderNodeBump")
    bump.inputs["Strength"].default_value = 0.035
    bump.inputs["Distance"].default_value = 0.08
    links.new(noise.outputs["Fac"], bump.inputs["Height"])
    links.new(bump.outputs["Normal"], bsdf.inputs["Normal"])

    mat.blend_method = "BLEND"
    if hasattr(mat, "use_screen_refraction"):
        mat.use_screen_refraction = True
    mat.show_transparent_back = False
    return mat


def create_all_materials() -> dict[str, bpy.types.Material]:
    return {
        "stone": create_stone_material("light procedural sandstone", (0.72, 0.66, 0.55, 1)),
        "stone_dark": create_stone_material("weathered grey retaining stone", (0.43, 0.43, 0.39, 1)),
        "stone_light": create_stone_material("pale carved seat stone", (0.82, 0.78, 0.67, 1)),
        "floor": create_stone_material("large tiled warm stone floor", (0.76, 0.62, 0.45, 1)),
        "red": create_stone_material("red ceremonial carpet stone", (0.62, 0.18, 0.12, 1)),
        "wood": make_principled("warm carved wood", (0.48, 0.24, 0.08, 1), roughness=0.58),
        "gold": make_principled("brushed gold accents", (1.0, 0.66, 0.16, 1), roughness=0.28, metallic=1.0),
        "water": create_water_material(),
        "shadow": make_principled("deep shadow insets", (0.08, 0.075, 0.065, 1), roughness=0.9),
    }
