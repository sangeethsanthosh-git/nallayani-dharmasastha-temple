"""Shared Blender helpers for the procedural temple scene.

The project intentionally uses simple editable mesh primitives with modifiers
instead of hidden generated assets.  These helpers keep the object creation code
compact while preserving meaningful object names and collection organization.
"""

from __future__ import annotations

import math
from dataclasses import dataclass
from typing import Iterable, Optional, Sequence

import bpy
from mathutils import Vector


COLLECTION_NAMES = (
    "Environment",
    "Temple",
    "Water",
    "Seating",
    "Walls",
    "Lighting",
    "Camera",
)


@dataclass
class SceneConfig:
    """Configurable dimensions for the whole venue.

    Blender units are treated as meters.  The defaults are chosen to resemble
    the reference: a 135 x 135 square venue with a water court, nested square
    platforms, an axial front bridge and hundreds of low seating blocks.
    """

    venue_size: float = 135.0
    floor_thickness: float = 0.35
    wall_height: float = 4.5
    wall_thickness: float = 2.0
    entrance_width: float = 13.5

    platform_size: float = 35.0
    platform_height: float = 2.4
    platform_layers: int = 5
    layer_step_inset: float = 3.0
    layer_step_height: float = 0.38

    water_outer_size: float = 54.0
    water_inner_size: float = 36.0
    water_depth: float = 0.35
    water_z: float = 0.42
    water_width: float = 9.0

    bridge_width: float = 10.0
    bridge_length: float = 52.0
    bridge_height: float = 0.85
    walkway_width: float = 8.0

    stair_width: float = 11.0
    step_height: float = 0.32
    step_depth: float = 1.1
    main_stair_steps: int = 9

    mandapa_size: float = 19.0
    mandapa_height: float = 5.6
    roof_height: float = 2.8
    roof_tiers: int = 4
    pillar_count: int = 16
    pillar_radius: float = 0.42
    pillar_height: float = 4.4

    seat_rows: int = 8
    seat_columns: int = 28
    seat_spacing: float = 3.35
    seat_width: float = 2.1
    seat_depth: float = 1.05
    seat_height: float = 0.55
    seating_band_min: float = 40.0
    seating_band_max: float = 59.0

    railing_post_spacing: float = 4.0
    railing_height: float = 1.1
    railing_post_size: float = 0.35
    bevel_amount: float = 0.06

    tile_size: float = 4.5


def clear_scene() -> None:
    """Remove all scene objects, meshes, materials and collections."""

    bpy.ops.object.select_all(action="SELECT")
    bpy.ops.object.delete()
    for block in (bpy.data.meshes, bpy.data.curves, bpy.data.lights, bpy.data.cameras):
        for item in list(block):
            block.remove(item)
    for collection in list(bpy.data.collections):
        bpy.data.collections.remove(collection)


def create_collections() -> dict[str, bpy.types.Collection]:
    collections: dict[str, bpy.types.Collection] = {}
    for name in COLLECTION_NAMES:
        collection = bpy.data.collections.new(name)
        bpy.context.scene.collection.children.link(collection)
        collections[name] = collection
    return collections


def link_to_collection(obj: bpy.types.Object, collection: bpy.types.Collection) -> bpy.types.Object:
    """Link object to target collection and unlink it from the master scene."""

    if obj.name not in collection.objects:
        collection.objects.link(obj)
    for source in list(obj.users_collection):
        if source != collection:
            source.objects.unlink(obj)
    return obj


def apply_transform(obj: bpy.types.Object) -> None:
    bpy.context.view_layer.objects.active = obj
    obj.select_set(True)
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    obj.select_set(False)


def add_bevel(obj: bpy.types.Object, amount: float = 0.04, segments: int = 2) -> bpy.types.Object:
    if amount <= 0:
        return obj
    modifier = obj.modifiers.new("small softened stone edges", "BEVEL")
    modifier.width = amount
    modifier.segments = segments
    modifier.affect = "EDGES"
    modifier.profile = 0.45
    return obj


def add_weighted_normals(obj: bpy.types.Object) -> bpy.types.Object:
    modifier = obj.modifiers.new("weighted architectural normals", "WEIGHTED_NORMAL")
    modifier.keep_sharp = True
    obj.data.polygons.foreach_set("use_smooth", [True] * len(obj.data.polygons))
    return obj


def decorate_object(
    obj: bpy.types.Object,
    bevel: float = 0.04,
    bevel_segments: int = 2,
    weighted_normals: bool = True,
) -> bpy.types.Object:
    apply_transform(obj)
    add_bevel(obj, bevel, bevel_segments)
    if weighted_normals:
        add_weighted_normals(obj)
    return obj


def assign_material(obj: bpy.types.Object, material: Optional[bpy.types.Material]) -> bpy.types.Object:
    if material and material.name not in [slot.material.name for slot in obj.material_slots if slot.material]:
        obj.data.materials.append(material)
    return obj


def cube(
    name: str,
    location: Sequence[float],
    scale: Sequence[float],
    material: Optional[bpy.types.Material],
    collection: bpy.types.Collection,
    bevel: float = 0.04,
    bevel_segments: int = 2,
) -> bpy.types.Object:
    """Create an editable box from a Blender cube.

    ``scale`` is passed as full dimensions, not half extents.
    """

    bpy.ops.mesh.primitive_cube_add(size=1.0, location=location)
    obj = bpy.context.object
    obj.name = name
    obj.dimensions = scale
    assign_material(obj, material)
    link_to_collection(obj, collection)
    decorate_object(obj, bevel, bevel_segments)
    return obj


def cylinder(
    name: str,
    location: Sequence[float],
    radius: float,
    depth: float,
    material: Optional[bpy.types.Material],
    collection: bpy.types.Collection,
    vertices: int = 32,
    bevel: float = 0.02,
) -> bpy.types.Object:
    bpy.ops.mesh.primitive_cylinder_add(vertices=vertices, radius=radius, depth=depth, location=location)
    obj = bpy.context.object
    obj.name = name
    assign_material(obj, material)
    link_to_collection(obj, collection)
    decorate_object(obj, bevel, 2)
    return obj


def cone(
    name: str,
    location: Sequence[float],
    radius1: float,
    radius2: float,
    depth: float,
    material: Optional[bpy.types.Material],
    collection: bpy.types.Collection,
    vertices: int = 48,
    bevel: float = 0.0,
) -> bpy.types.Object:
    bpy.ops.mesh.primitive_cone_add(
        vertices=vertices,
        radius1=radius1,
        radius2=radius2,
        depth=depth,
        location=location,
    )
    obj = bpy.context.object
    obj.name = name
    assign_material(obj, material)
    link_to_collection(obj, collection)
    decorate_object(obj, bevel, 1)
    return obj


def torus(
    name: str,
    location: Sequence[float],
    major_radius: float,
    minor_radius: float,
    material: Optional[bpy.types.Material],
    collection: bpy.types.Collection,
) -> bpy.types.Object:
    bpy.ops.mesh.primitive_torus_add(
        major_radius=major_radius,
        minor_radius=minor_radius,
        major_segments=64,
        minor_segments=12,
        location=location,
    )
    obj = bpy.context.object
    obj.name = name
    assign_material(obj, material)
    link_to_collection(obj, collection)
    add_weighted_normals(obj)
    return obj


def ring_from_boxes(
    name_prefix: str,
    outer_size: float,
    inner_size: float,
    height: float,
    z: float,
    material: bpy.types.Material,
    collection: bpy.types.Collection,
    bevel: float = 0.04,
) -> list[bpy.types.Object]:
    """Create a square ring using four boxes."""

    width = (outer_size - inner_size) / 2.0
    center = (outer_size + inner_size) / 4.0
    pieces = [
        cube(f"{name_prefix} north", (0, center, z), (outer_size, width, height), material, collection, bevel),
        cube(f"{name_prefix} south", (0, -center, z), (outer_size, width, height), material, collection, bevel),
        cube(f"{name_prefix} east", (center, 0, z), (width, inner_size, height), material, collection, bevel),
        cube(f"{name_prefix} west", (-center, 0, z), (width, inner_size, height), material, collection, bevel),
    ]
    return pieces


def perimeter_positions(square_size: float, spacing: float, inset: float = 0.0) -> list[tuple[float, float, float]]:
    """Return positions around a square perimeter as x, y, rotation-z tuples."""

    half = square_size / 2.0 - inset
    usable = square_size - inset * 2.0
    count = max(2, int(usable / spacing))
    positions: list[tuple[float, float, float]] = []
    for i in range(count + 1):
        t = -half + i * (usable / count)
        positions.append((t, half, 0.0))
        positions.append((t, -half, math.pi))
        positions.append((half, t, -math.pi / 2.0))
        positions.append((-half, t, math.pi / 2.0))
    return positions


def look_at(obj: bpy.types.Object, target: Sequence[float]) -> None:
    direction = Vector(target) - obj.location
    obj.rotation_euler = direction.to_track_quat("-Z", "Y").to_euler()


def create_text_label(
    name: str,
    text: str,
    location: Sequence[float],
    size: float,
    material: bpy.types.Material,
    collection: bpy.types.Collection,
    rotation: Sequence[float] = (math.radians(90), 0.0, 0.0),
) -> bpy.types.Object:
    bpy.ops.object.text_add(location=location, rotation=rotation)
    obj = bpy.context.object
    obj.name = name
    obj.data.body = text
    obj.data.align_x = "CENTER"
    obj.data.align_y = "CENTER"
    obj.data.size = size
    obj.data.extrude = 0.02
    assign_material(obj, material)
    link_to_collection(obj, collection)
    return obj


def add_array_modifier(
    obj: bpy.types.Object,
    count: int,
    relative_offset: Sequence[float] = (1.0, 0.0, 0.0),
    constant_offset: Sequence[float] = (0.0, 0.0, 0.0),
) -> bpy.types.Modifier:
    modifier = obj.modifiers.new("procedural repeated modules", "ARRAY")
    modifier.count = count
    modifier.use_relative_offset = any(abs(v) > 0 for v in relative_offset)
    modifier.relative_offset_displace = relative_offset
    modifier.use_constant_offset = any(abs(v) > 0 for v in constant_offset)
    modifier.constant_offset_displace = constant_offset
    return modifier


def add_boolean_difference(
    target: bpy.types.Object,
    cutter: bpy.types.Object,
    name: str = "procedural opening",
    apply: bool = False,
) -> bpy.types.Modifier:
    modifier = target.modifiers.new(name, "BOOLEAN")
    modifier.operation = "DIFFERENCE"
    modifier.object = cutter
    if apply:
        bpy.context.view_layer.objects.active = target
        target.select_set(True)
        bpy.ops.object.modifier_apply(modifier=modifier.name)
        target.select_set(False)
    return modifier


def hide_helper(obj: bpy.types.Object) -> None:
    obj.hide_viewport = True
    obj.hide_render = True


def set_origin_to_geometry(obj: bpy.types.Object) -> None:
    bpy.context.view_layer.objects.active = obj
    obj.select_set(True)
    bpy.ops.object.origin_set(type="ORIGIN_GEOMETRY", center="BOUNDS")
    obj.select_set(False)


def make_mesh_from_verts(
    name: str,
    verts: Iterable[Sequence[float]],
    faces: Iterable[Sequence[int]],
    material: Optional[bpy.types.Material],
    collection: bpy.types.Collection,
    bevel: float = 0.02,
) -> bpy.types.Object:
    mesh = bpy.data.meshes.new(f"{name} Mesh")
    mesh.from_pydata([tuple(v) for v in verts], [], [tuple(f) for f in faces])
    mesh.update()
    obj = bpy.data.objects.new(name, mesh)
    assign_material(obj, material)
    collection.objects.link(obj)
    add_bevel(obj, bevel, 1)
    add_weighted_normals(obj)
    return obj

