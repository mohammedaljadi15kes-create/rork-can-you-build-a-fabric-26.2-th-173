#!/usr/bin/env python3
"""Builds the Ore Portal Bedrock add-on (.mcaddon).

Generates the behavior pack + resource pack (JSON, procedural 16x16 pixel-art
textures) into bedrock-addon/build/, then zips both packs into
web-ore-portal/public/downloads/ore-portal-<version>.mcaddon.

Run from the project root:  python3 bedrock-addon/build.py
"""
import json
import random
import shutil
import zipfile
from pathlib import Path

from PIL import Image

VERSION = [0, 1, 0]
VSTR = ".".join(map(str, VERSION))
MIN_ENGINE = [1, 21, 50]
SCRIPT_API = "1.16.0"

ROOT = Path(__file__).resolve().parent
OUT = ROOT / "build"
BP = OUT / "OrePortal_BP"
RP = OUT / "OrePortal_RP"
SITE_DL = ROOT.parent / "web-ore-portal" / "public" / "downloads"
ICON_SRC = ROOT.parent / "web-ore-portal" / "public" / "icon.png"

# Fixed UUIDs so updates replace the installed pack instead of duplicating it.
UUID = {
    "bp": "6f1d6a52-3c1e-4c8e-9f7a-1b2c3d4e5f60",
    "bp_data": "8a2e7b63-4d2f-4d9f-8e8b-2c3d4e5f6071",
    "bp_script": "9b3f8c74-5e30-4eaf-9f9c-3d4e5f607182",
    "rp": "ac408d85-6f41-4fb0-8aad-4e5f60718293",
    "rp_res": "bd519e96-7052-40c1-9bbe-5f60718293a4",
}

NS = "oreportal"

ORES = {
    # id: (display, hex color, block hardness seconds, drop item, drop max, light)
    "ruby": ("Ruby", "#E0384A", 3.0, "ruby", 2, 0),
    "sapphire": ("Sapphire", "#2F6BFF", 3.0, "sapphire", 1, 0),
    "frost": ("Frost", "#BDEBFF", 3.5, "frost_shard", 3, 0),
    "sunstone": ("Sunstone", "#FFB627", 3.5, "sunstone", 1, 7),
    "mythril": ("Mythril", "#3FD9C2", 4.5, "raw_mythril", 1, 0),
    "void_crystal": ("Void Crystal", "#9B4DFF", 5.0, "void_crystal", 1, 5),
}


def wj(path: Path, data) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(data, indent=2))


def rgb(h: str):
    h = h.lstrip("#")
    return tuple(int(h[i : i + 2], 16) for i in (0, 2, 4))


def shade(c, f):
    return tuple(max(0, min(255, int(v * f))) for v in c)


# ---------------------------------------------------------------- textures
def tex_ore(color, base="stone", seed=0):
    rnd = random.Random(seed)
    img = Image.new("RGBA", (16, 16))
    base_c = {"stone": (110, 108, 116), "deepslate": (66, 64, 74), "netherrack": (98, 38, 40), "end": (40, 36, 52)}[base]
    for x in range(16):
        for y in range(16):
            img.putpixel((x, y), shade(base_c, 0.82 + rnd.random() * 0.3) + (255,))
    c = rgb(color)
    for _ in range(5):
        cx, cy = rnd.randint(1, 13), rnd.randint(1, 13)
        for dx, dy in [(0, 0), (1, 0), (0, 1), (1, 1), (rnd.choice([-1, 2]), rnd.choice([0, 1]))]:
            x, y = cx + dx, cy + dy
            if 0 <= x < 16 and 0 <= y < 16:
                img.putpixel((x, y), shade(c, 0.75 + rnd.random() * 0.45) + (255,))
        img.putpixel((cx, cy), shade(c, 1.35) + (255,))
    return img


def tex_block(color, seed=0):
    rnd = random.Random(seed)
    c = rgb(color)
    img = Image.new("RGBA", (16, 16))
    for x in range(16):
        for y in range(16):
            f = 0.85 + rnd.random() * 0.15
            if x in (0, 15) or y in (0, 15):
                f = 0.6
            elif x == 1 or y == 1:
                f = 1.25
            img.putpixel((x, y), shade(c, f) + (255,))
    for _ in range(4):
        x, y = rnd.randint(3, 12), rnd.randint(3, 12)
        img.putpixel((x, y), shade(c, 1.4) + (255,))
    return img


def tex_lantern(seed=0):
    img = tex_block("#FFB627", seed)
    for x in range(4, 12):
        for y in range(4, 12):
            img.putpixel((x, y), (255, 236, 160, 255))
    return img


def tex_portal(seed=0):
    rnd = random.Random(seed)
    img = Image.new("RGBA", (16, 16))
    for x in range(16):
        for y in range(16):
            v = rnd.random()
            img.putpixel((x, y), (int(110 + 80 * v), int(40 + 40 * v), 255, 190))
    return img


# 10x10-ish sprites drawn on 16x16 from simple masks
SPRITES = {
    "gem": ["......####......", ".....#HHHH#.....", "....#HHCCCC#....", "...#HCCCCCCC#...", "...#CCCCCCCC#...",
            "....#CCCCCC#....", ".....#CCCC#.....", "......#CC#......", ".......##......."],
    "shard": [".........##.....", "........#HC#....", ".......#HCC#....", "......#HCC#.....", ".....#HCC#......",
              "....#HCC#.......", "....#CC#........", ".....##........."],
    "raw": ["................", ".....####.......", "....#HCCC##.....", "...#HCCCCCC#....", "...#CCCCDCCC#...",
            "...#CCDCCCCC#...", "....#CCCCCC#....", ".....######....."],
    "ingot": ["................", "................", "......######....", ".....#HHHHHC#...", "....#HCCCCCD#...",
              "...#HCCCCCDD#...", "...##########..."],
    "sword": ["............###.", "...........#HC#.", "..........#HC#..", ".........#HC#...", "........#HC#....",
              ".......#HC#.....", "..#...#HC#......", "...#.#HC#.......", "....#BC#........", "....BB#.........",
              "...BB..#........", "..BB............", ".##............."],
    "pickaxe": ["....######......", "...#HHCCCC#.....", "..#C#...BCC#....", "........BC#C#...", ".......B...#C#..",
                "......B.....#C#.", ".....B.......#..", "....B...........", "...B............", "..B.............",
                ".B..............", "................"],
    "lens": ["................", ".....######.....", "....#BBBBBB#....", "...#BHHCCCCB#...", "...#BHCCCCCB#...",
             "...#BCCCCCCB#...", "...#BCCCCCCB#...", "....#BBBBBB#....", ".....######....."],
    "keystone": ["................", "....########....", "...#CCCCCCCC#...", "...#CC#VV#CC#...", "...#C#VVVV#C#...",
                 "...#C#VVVV#C#...", "...#CC#VV#CC#...", "...#CCCCCCCC#...", "....########...."],
    "helmet": ["................", "....########....", "...#HHHCCCCC#...", "...#HCCCCCCC#...", "...#CC####CC#...",
               "...#CC#..#CC#...", "...###....###..."],
    "chestplate": ["................", "..###......###..", "..#HC######CC#..", "..#HCCCCCCCCC#..", "...##HCCCCC##...",
                   "....#HCCCCC#....", "....#CCCCCC#....", "....#CCCCCC#....", "....########...."],
    "leggings": ["................", "....########....", "....#HCCCCC#....", "....#HC##CC#....", "....#HC##CC#....",
                 "....#CC##CC#....", "....#CC##CC#....", "....####.###...."],
    "boots": ["................", "................", "...###....###...", "...#H#....#C#...", "...#HC#..#CC#...",
              "..#HCC#..#CCC#..", "..#####..#####.."],
}


def tex_sprite(kind, color):
    c = rgb(color)
    pal = {"#": shade(c, 0.35), "H": shade(c, 1.4), "C": c, "D": shade(c, 0.7), "B": (120, 80, 40), "V": rgb("#9B4DFF")}
    img = Image.new("RGBA", (16, 16), (0, 0, 0, 0))
    rows = SPRITES[kind]
    off = (16 - len(rows)) // 2
    for y, row in enumerate(rows):
        for x, ch in enumerate(row):
            if ch in pal:
                img.putpixel((x, y + off), pal[ch] + (255,))
    return img


def tex_armor_layer(color, seed):
    rnd = random.Random(seed)
    c = rgb(color)
    img = Image.new("RGBA", (64, 32), (0, 0, 0, 0))
    for x in range(64):
        for y in range(32):
            img.putpixel((x, y), shade(c, 0.7 + rnd.random() * 0.35) + (255,))
    return img


def tex_crawler():
    rnd = random.Random(7)
    img = Image.new("RGBA", (64, 32))
    for x in range(64):
        for y in range(32):
            v = rnd.random()
            img.putpixel((x, y), (int(14 + 18 * v), int(10 + 10 * v), int(24 + 30 * v), 255))
    # glowing violet cracks
    for _ in range(40):
        img.putpixel((rnd.randrange(64), rnd.randrange(32)), (130, 60, 230, 255))
    # eyes on the head's front face (head box uv 32,4 size 8 -> front at 40..47, 12..19)
    for x, y in [(41, 13), (42, 13), (45, 13), (46, 13), (40, 15), (47, 15), (43, 14), (44, 14)]:
        img.putpixel((x, y), (215, 160, 255, 255))
    return img


# ---------------------------------------------------------------- packs
def manifests():
    wj(BP / "manifest.json", {
        "format_version": 2,
        "header": {"name": "Ore Portal BP", "description": "Six new ores, an ore-built portal and The Hollow Depths.",
                   "uuid": UUID["bp"], "version": VERSION, "min_engine_version": MIN_ENGINE},
        "modules": [
            {"type": "data", "uuid": UUID["bp_data"], "version": VERSION},
            {"type": "script", "language": "javascript", "uuid": UUID["bp_script"], "version": VERSION, "entry": "scripts/main.js"},
        ],
        "dependencies": [{"uuid": UUID["rp"], "version": VERSION}, {"module_name": "@minecraft/server", "version": SCRIPT_API}],
    })
    wj(RP / "manifest.json", {
        "format_version": 2,
        "header": {"name": "Ore Portal RP", "description": "Textures and models for Ore Portal.",
                   "uuid": UUID["rp"], "version": VERSION, "min_engine_version": MIN_ENGINE},
        "modules": [{"type": "resources", "uuid": UUID["rp_res"], "version": VERSION}],
        "dependencies": [{"uuid": UUID["bp"], "version": VERSION}],
    })
    if ICON_SRC.exists():
        icon = Image.open(ICON_SRC).convert("RGBA").resize((256, 256), Image.NEAREST)
        icon.save(BP / "pack_icon.png")
        icon.save(RP / "pack_icon.png")


terrain = {}
item_tex = {}
lang = [
    "pack.name=Ore Portal",
    "pack.description=Six new ores, an ore-built portal and The Hollow Depths.",
    f"entity.{NS}:void_crawler.name=Void Crawler",
    f"item.spawn_egg.entity.{NS}:void_crawler.name=Void Crawler Spawn Egg",
]


def save_tex(img, rel, key, table):
    p = RP / "textures" / rel
    p.parent.mkdir(parents=True, exist_ok=True)
    img.save(p.with_suffix(".png"))
    table[key] = {"textures": f"textures/{rel}"}


def block(bid, name, tex_key, seconds, color, light=0, loot=True, category="nature", extra=None, render="opaque"):
    comps = {
        "minecraft:display_name": name,
        "minecraft:destructible_by_mining": {"seconds_to_destroy": seconds},
        "minecraft:destructible_by_explosion": {"explosion_resistance": seconds * 2},
        "minecraft:material_instances": {"*": {"texture": tex_key, "render_method": render}},
        "minecraft:map_color": color,
        "tag:stone": {},
    }
    if light:
        comps["minecraft:light_emission"] = light
    if loot:
        comps["minecraft:loot"] = f"loot_tables/blocks/{bid}.json"
    if extra:
        comps.update(extra)
    wj(BP / "blocks" / f"{bid}.json", {
        "format_version": "1.21.40",
        "minecraft:block": {"description": {"identifier": f"{NS}:{bid}", "menu_category": {"category": category}}, "components": comps},
    })


def loot_single(bid, item, lo=1, hi=1):
    entry = {"type": "item", "name": item, "weight": 1}
    if hi > 1 or lo != 1:
        entry["functions"] = [{"function": "set_count", "count": {"min": lo, "max": hi}}]
    wj(BP / "loot_tables" / "blocks" / f"{bid}.json", {"pools": [{"rolls": 1, "entries": [entry]}]})


def item(iid, name, icon, category="items", group=None, comps=None):
    desc = {"identifier": f"{NS}:{iid}", "menu_category": {"category": category}}
    if group:
        desc["menu_category"]["group"] = group
    c = {"minecraft:icon": icon, "minecraft:display_name": {"value": name}}
    if comps:
        c.update(comps)
    wj(BP / "items" / f"{iid}.json", {"format_version": "1.21.40", "minecraft:item": {"description": desc, "components": c}})


def shaped(rid, pattern, key, result, count=1):
    wj(BP / "recipes" / f"{rid}.json", {
        "format_version": "1.20.10",
        "minecraft:recipe_shaped": {
            "description": {"identifier": f"{NS}:{rid}"},
            "tags": ["crafting_table"],
            "pattern": pattern,
            "key": {k: {"item": v} for k, v in key.items()},
            "result": {"item": result, "count": count},
        },
    })


def ores_and_blocks():
    for i, (oid, (name, color, secs, drop, mx, light)) in enumerate(ORES.items()):
        base = {"mythril": "deepslate", "void_crystal": "deepslate", "sunstone": "netherrack"}.get(oid, "stone")
        save_tex(tex_ore(color, base, seed=i * 11), f"blocks/{oid}_ore", f"{NS}_{oid}_ore", terrain)
        block(f"{oid}_ore", f"{name} Ore", f"{NS}_{oid}_ore", secs, color, light)
        loot_single(f"{oid}_ore", f"{NS}:{drop}", 1, mx)

        blk = "void_block" if oid == "void_crystal" else f"{oid}_block"
        save_tex(tex_block(color, seed=i * 17), f"blocks/{blk}", f"{NS}_{blk}", terrain)
        bname = "Block of Void" if oid == "void_crystal" else f"Block of {name}"
        light_b = {"sunstone": 15, "void_crystal": 4}.get(oid, 0)
        block(blk, bname, f"{NS}_{blk}", secs + 1, color, light_b, category="construction")
        loot_single(blk, f"{NS}:{blk}")

    save_tex(tex_lantern(3), "blocks/sun_lantern", f"{NS}_sun_lantern", terrain)
    block("sun_lantern", "Sun Lantern", f"{NS}_sun_lantern", 1.5, "#FFB627", 15, category="items")
    loot_single("sun_lantern", f"{NS}:sun_lantern")

    save_tex(tex_portal(5), "blocks/ore_portal", f"{NS}_ore_portal", terrain)
    block("ore_portal", "Ore Portal", f"{NS}_ore_portal", 0, "#9B4DFF", 11, loot=False, category="none", render="blend",
          extra={"minecraft:collision_box": False, "minecraft:selection_box": False,
                 "minecraft:destructible_by_mining": False, "minecraft:destructible_by_explosion": False})


def items():
    mats = [("ruby", "Ruby", "gem", "#E0384A"), ("sapphire", "Sapphire", "gem", "#2F6BFF"),
            ("frost_shard", "Frost Shard", "shard", "#BDEBFF"), ("sunstone", "Sunstone", "gem", "#FFB627"),
            ("raw_mythril", "Raw Mythril", "raw", "#3FD9C2"), ("mythril_ingot", "Mythril Ingot", "ingot", "#3FD9C2"),
            ("void_crystal", "Void Crystal", "shard", "#9B4DFF"), ("void_silk", "Void Silk", "shard", "#6A2BD1"),
            ("crawler_eye", "Crawler Eye", "gem", "#B37BFF")]
    for iid, name, kind, color in mats:
        save_tex(tex_sprite(kind, color), f"items/{iid}", f"{NS}_{iid}", item_tex)
        item(iid, name, f"{NS}_{iid}")

    save_tex(tex_sprite("lens", "#2F6BFF"), "items/sapphire_lens", f"{NS}_sapphire_lens", item_tex)
    item("sapphire_lens", "Sapphire Lens", f"{NS}_sapphire_lens", "equipment", comps={"minecraft:max_stack_size": 1})
    save_tex(tex_sprite("keystone", "#3FD9C2"), "items/portal_keystone", f"{NS}_portal_keystone", item_tex)
    item("portal_keystone", "Portal Keystone", f"{NS}_portal_keystone", "items", comps={"minecraft:max_stack_size": 16})

    pick_speed = {"tags": "query.any_tag('stone', 'metal', 'minecraft:is_pickaxe_item_destructible')"}
    tools = [
        ("ruby_sword", "Ruby Sword", "sword", "#E0384A", 7, 550, None, 0),
        ("void_sword", "Voidblade", "sword", "#9B4DFF", 9, 2400, None, 0),
        ("frost_pickaxe", "Frost Pickaxe", "pickaxe", "#BDEBFF", 4, 900, "minecraft:diamond_tier", 8),
        ("mythril_pickaxe", "Mythril Pickaxe", "pickaxe", "#3FD9C2", 5, 1800, "minecraft:netherite_tier", 10),
    ]
    for iid, name, kind, color, dmg, dur, tier, speed in tools:
        save_tex(tex_sprite(kind, color), f"items/{iid}", f"{NS}_{iid}", item_tex)
        comps = {
            "minecraft:max_stack_size": 1,
            "minecraft:hand_equipped": True,
            "minecraft:damage": {"value": dmg},
            "minecraft:durability": {"max_durability": dur},
            "minecraft:enchantable": {"slot": "sword" if kind == "sword" else "pickaxe", "value": 14},
        }
        if kind == "pickaxe":
            comps["minecraft:digger"] = {"use_efficiency": True, "destroy_speeds": [{"block": pick_speed, "speed": speed}]}
            comps["minecraft:tags"] = {"tags": ["minecraft:is_pickaxe", tier]}
        else:
            comps["minecraft:tags"] = {"tags": ["minecraft:is_sword"]}
        item(iid, name, f"{NS}_{iid}", "equipment", "itemGroup.name.sword" if kind == "sword" else "itemGroup.name.pickaxe", comps)

    armor = [("helmet", "Helmet", "slot.armor.head", 3, "helmet"), ("chestplate", "Chestplate", "slot.armor.chest", 8, "chestplate"),
             ("leggings", "Leggings", "slot.armor.legs", 6, "leggings"), ("boots", "Boots", "slot.armor.feet", 3, "boots")]
    save_tex(tex_armor_layer("#3FD9C2", 1), "models/armor/mythril_1", "_armor1", {})
    save_tex(tex_armor_layer("#2FB8A4", 2), "models/armor/mythril_2", "_armor2", {})
    for piece, pname, slot, prot, kind in armor:
        iid = f"mythril_{piece}"
        save_tex(tex_sprite(kind, "#3FD9C2"), f"items/{iid}", f"{NS}_{iid}", item_tex)
        item(iid, f"Mythril {pname}", f"{NS}_{iid}", "equipment", f"itemGroup.name.{piece}", {
            "minecraft:max_stack_size": 1,
            "minecraft:wearable": {"slot": slot, "protection": prot},
            "minecraft:durability": {"max_durability": 600},
            "minecraft:enchantable": {"slot": f"armor_{ {'helmet': 'head', 'chestplate': 'torso', 'leggings': 'legs', 'boots': 'feet'}[piece] }", "value": 16},
            "minecraft:repairable": {"repair_items": [{"items": [f"{NS}:mythril_ingot"], "repair_amount": 150}]},
        })
        geo = {"helmet": "geometry.humanoid.armor.helmet", "chestplate": "geometry.humanoid.armor.chestplate",
               "leggings": "geometry.humanoid.armor.leggings", "boots": "geometry.humanoid.armor.boots"}[piece]
        layer = "mythril_2" if piece == "leggings" else "mythril_1"
        hide = {"helmet": "helmet_layer_visible", "chestplate": "chest_layer_visible",
                "leggings": "leg_layer_visible", "boots": "boot_layer_visible"}[piece]
        wj(RP / "attachables" / f"{iid}.json", {
            "format_version": "1.10.0",
            "minecraft:attachable": {"description": {
                "identifier": f"{NS}:{iid}",
                "materials": {"default": "armor", "enchanted": "armor_enchanted"},
                "textures": {"default": f"textures/models/armor/{layer}", "enchanted": "textures/misc/enchanted_item_glint"},
                "geometry": {"default": geo},
                "scripts": {"parent_setup": f"variable.{hide} = 0.0;"},
                "render_controllers": ["controller.render.armor"],
            }},
        })


def recipes():
    S = "minecraft:stick"
    for oid, gem in [("ruby", "ruby"), ("sapphire", "sapphire"), ("frost", "frost_shard"), ("sunstone", "sunstone"),
                     ("mythril", "mythril_ingot"), ("void", "void_crystal")]:
        blk = f"{NS}:{oid}_block"
        shaped(f"{oid}_block", ["XXX", "XXX", "XXX"], {"X": f"{NS}:{gem}"}, blk)
        wj(BP / "recipes" / f"{oid}_block_uncraft.json", {"format_version": "1.20.10", "minecraft:recipe_shapeless": {
            "description": {"identifier": f"{NS}:{oid}_block_uncraft"}, "tags": ["crafting_table"],
            "ingredients": [{"item": blk}], "result": {"item": f"{NS}:{gem}", "count": 9}}})
    wj(BP / "recipes" / "mythril_ingot.json", {"format_version": "1.20.10", "minecraft:recipe_furnace": {
        "description": {"identifier": f"{NS}:mythril_ingot"}, "tags": ["furnace", "blast_furnace"],
        "input": f"{NS}:raw_mythril", "output": f"{NS}:mythril_ingot"}})
    shaped("ruby_sword", ["X", "X", "S"], {"X": f"{NS}:ruby", "S": S}, f"{NS}:ruby_sword")
    shaped("void_sword", ["X", "M", "S"], {"X": f"{NS}:void_crystal", "M": f"{NS}:mythril_ingot", "S": S}, f"{NS}:void_sword")
    shaped("frost_pickaxe", ["XXX", " S ", " S "], {"X": f"{NS}:frost_shard", "S": S}, f"{NS}:frost_pickaxe")
    shaped("mythril_pickaxe", ["XXX", " S ", " S "], {"X": f"{NS}:mythril_ingot", "S": S}, f"{NS}:mythril_pickaxe")
    shaped("sapphire_lens", [" X ", "XGX", " X "], {"X": f"{NS}:sapphire", "G": "minecraft:glass"}, f"{NS}:sapphire_lens")
    shaped("sun_lantern", ["GXG", "XTX", "GXG"], {"X": f"{NS}:sunstone", "G": "minecraft:glass", "T": "minecraft:torch"}, f"{NS}:sun_lantern")
    shaped("portal_keystone", ["MMM", "MOE", "MMM"], {"M": f"{NS}:mythril_ingot", "O": "minecraft:obsidian", "E": "minecraft:ender_pearl"}, f"{NS}:portal_keystone")
    X = {"X": f"{NS}:mythril_ingot"}
    shaped("mythril_helmet", ["XXX", "X X"], X, f"{NS}:mythril_helmet")
    shaped("mythril_chestplate", ["X X", "XXX", "XXX"], X, f"{NS}:mythril_chestplate")
    shaped("mythril_leggings", ["XXX", "X X", "X X"], X, f"{NS}:mythril_leggings")
    shaped("mythril_boots", ["X X", "X X"], X, f"{NS}:mythril_boots")


def worldgen():
    stone = ["minecraft:stone", "minecraft:granite", "minecraft:diorite", "minecraft:andesite", "minecraft:tuff"]
    deep = ["minecraft:deepslate", "minecraft:tuff"]
    nether = ["minecraft:netherrack", "minecraft:basalt", "minecraft:blackstone"]
    gens = [
        # ore, size, replace, biome tag, iterations, y min, y max
        ("ruby", 6, stone + deep, "overworld", 6, -20, 10),
        ("sapphire", 5, stone + deep, "overworld", 4, -40, 0),
        ("frost", 4, stone + ["minecraft:snow", "minecraft:packed_ice"], "frozen", 5, -10, 40),
        ("mythril", 3, deep, "overworld", 2, -60, -40),
        ("void_crystal", 2, deep, "overworld", 1, -63, -60),
        ("sunstone", 3, nether, "nether", 4, 20, 100),
    ]
    for oid, size, replace, tag, it, lo, hi in gens:
        wj(BP / "features" / f"{oid}_ore_feature.json", {"format_version": "1.13.0", "minecraft:ore_feature": {
            "description": {"identifier": f"{NS}:{oid}_ore_feature"}, "count": size,
            "replace_rules": [{"places_block": f"{NS}:{oid}_ore", "may_replace": replace}]}})
        wj(BP / "feature_rules" / f"{oid}_ore_rule.json", {"format_version": "1.13.0", "minecraft:feature_rules": {
            "description": {"identifier": f"{NS}:{oid}_ore_rule", "places_feature": f"{NS}:{oid}_ore_feature"},
            "conditions": {"placement_pass": "underground_pass",
                           "minecraft:biome_filter": [{"test": "has_biome_tag", "value": tag}]},
            "distribution": {"iterations": it, "coordinate_eval_order": "zyx",
                             "x": {"distribution": "uniform", "extent": [0, 16]},
                             "y": {"distribution": "uniform", "extent": [lo, hi]},
                             "z": {"distribution": "uniform", "extent": [0, 16]}}}})


def crawler():
    wj(BP / "entities" / "void_crawler.json", {"format_version": "1.21.0", "minecraft:entity": {
        "description": {"identifier": f"{NS}:void_crawler", "is_spawnable": True, "is_summonable": True, "is_experimental": False},
        "components": {
            "minecraft:type_family": {"family": ["void_crawler", "arthropod", "monster", "mob"]},
            "minecraft:health": {"value": 30, "max": 30},
            "minecraft:attack": {"damage": 6},
            "minecraft:collision_box": {"width": 1.4, "height": 0.9},
            "minecraft:movement": {"value": 0.32},
            "minecraft:navigation.climb": {"can_path_over_water": False},
            "minecraft:movement.basic": {},
            "minecraft:jump.static": {},
            "minecraft:can_climb": {},
            "minecraft:physics": {},
            "minecraft:pushable": {"is_pushable": True, "is_pushable_by_piston": True},
            "minecraft:experience_reward": {"on_death": "query.last_hit_by_player ? 8 : 0"},
            "minecraft:loot": {"table": "loot_tables/entities/void_crawler.json"},
            "minecraft:despawn": {"despawn_from_distance": {}},
            "minecraft:fire_immune": {},
            "minecraft:teleport": {"random_teleports": False, "target_distance": 12, "target_teleport_chance": 0.08,
                                   "light_teleport_chance": 0.0, "dark_teleport_chance": 0.0},
            "minecraft:behavior.float": {"priority": 0},
            "minecraft:behavior.leap_at_target": {"priority": 2, "yd": 0.4, "must_be_on_ground": False},
            "minecraft:behavior.melee_attack": {"priority": 3, "track_target": True, "speed_multiplier": 1.2},
            "minecraft:behavior.random_stroll": {"priority": 6, "speed_multiplier": 0.8},
            "minecraft:behavior.look_at_player": {"priority": 7, "look_distance": 8},
            "minecraft:behavior.random_look_around": {"priority": 8},
            "minecraft:behavior.hurt_by_target": {"priority": 1},
            "minecraft:behavior.nearest_attackable_target": {"priority": 2, "must_see": False, "reselect_targets": True,
                "entity_types": [{"filters": {"test": "is_family", "subject": "other", "value": "player"}, "max_dist": 24}]},
        }}})
    wj(BP / "loot_tables" / "entities" / "void_crawler.json", {"pools": [
        {"rolls": 1, "entries": [{"type": "item", "name": f"{NS}:void_silk", "weight": 1,
                                  "functions": [{"function": "set_count", "count": {"min": 0, "max": 2}},
                                                {"function": "looting_enchant", "count": {"min": 0, "max": 1}}]}]},
        {"rolls": 1, "conditions": [{"condition": "killed_by_player"}, {"condition": "random_chance_with_looting", "chance": 0.25, "looting_multiplier": 0.05}],
         "entries": [{"type": "item", "name": f"{NS}:crawler_eye", "weight": 1}]},
        {"rolls": 1, "conditions": [{"condition": "killed_by_player"}, {"condition": "random_chance_with_looting", "chance": 0.04, "looting_multiplier": 0.02}],
         "entries": [{"type": "item", "name": f"{NS}:void_crystal", "weight": 1}]},
    ]})
    wj(BP / "spawn_rules" / "void_crawler.json", {"format_version": "1.8.0", "minecraft:spawn_rules": {
        "description": {"identifier": f"{NS}:void_crawler", "population_control": "monster"},
        "conditions": [{
            "minecraft:spawns_on_surface": {}, "minecraft:spawns_underground": {},
            "minecraft:brightness_filter": {"min": 0, "max": 0, "adjust_for_weather": False},
            "minecraft:height_filter": {"min": -64, "max": -20},
            "minecraft:weight": {"default": 4},
            "minecraft:herd": {"min_size": 1, "max_size": 2},
            "minecraft:biome_filter": {"test": "has_biome_tag", "value": "overworld"},
        }]}})

    tex = RP / "textures" / "entity" / "void_crawler.png"
    tex.parent.mkdir(parents=True, exist_ok=True)
    tex_crawler().save(tex)
    wj(RP / "entity" / "void_crawler.entity.json", {"format_version": "1.10.0", "minecraft:client_entity": {"description": {
        "identifier": f"{NS}:void_crawler",
        "materials": {"default": "spider", "invisible": "spider_invisible"},
        "textures": {"default": "textures/entity/void_crawler"},
        "geometry": {"default": "geometry.spider.v1.8"},
        "scripts": {"scale": "1.15", "animate": ["look_at_target_default", "default_leg_pose", "walk"]},
        "animations": {"look_at_target_default": "animation.common.look_at_target",
                       "default_leg_pose": "animation.spider.default_leg_pose", "walk": "animation.spider.walk"},
        "render_controllers": ["controller.render.spider"],
        "spawn_egg": {"base_color": "#0E0D12", "overlay_color": "#9B4DFF"},
    }}})


def resource_tables():
    wj(RP / "textures" / "terrain_texture.json", {"resource_pack_name": "oreportal", "texture_name": "atlas.terrain",
                                                   "padding": 8, "num_mip_levels": 4, "texture_data": terrain})
    wj(RP / "textures" / "item_texture.json", {"resource_pack_name": "oreportal", "texture_name": "atlas.items", "texture_data": item_tex})
    sounds = {f"{NS}:{b.stem}": {"sound": "stone"} for b in (BP / "blocks").glob("*.json")}
    sounds[f"{NS}:ore_portal"] = {"sound": "glass"}
    wj(RP / "blocks.json", {"format_version": [1, 1, 0], **sounds})
    (RP / "texts").mkdir(parents=True, exist_ok=True)
    (RP / "texts" / "en_US.lang").write_text("\n".join(lang) + "\n")
    wj(RP / "texts" / "languages.json", ["en_US"])
    (BP / "texts").mkdir(parents=True, exist_ok=True)
    (BP / "texts" / "en_US.lang").write_text("pack.name=Ore Portal\npack.description=Six new ores, an ore-built portal and The Hollow Depths.\n")
    wj(BP / "texts" / "languages.json", ["en_US"])


def package():
    (BP / "scripts").mkdir(parents=True, exist_ok=True)
    shutil.copy(ROOT / "scripts" / "main.js", BP / "scripts" / "main.js")
    SITE_DL.mkdir(parents=True, exist_ok=True)
    target = SITE_DL / f"ore-portal-{VSTR}.mcaddon"
    with zipfile.ZipFile(target, "w", zipfile.ZIP_DEFLATED) as z:
        for pack in (BP, RP):
            for f in sorted(pack.rglob("*")):
                if f.is_file():
                    z.write(f, f.relative_to(OUT))
    return target


def main():
    if OUT.exists():
        shutil.rmtree(OUT)
    manifests()
    ores_and_blocks()
    items()
    recipes()
    worldgen()
    crawler()
    resource_tables()
    target = package()
    print(f"Built {target} ({target.stat().st_size // 1024} KB)")


if __name__ == "__main__":
    main()
