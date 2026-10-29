#!/usr/bin/env bash
# Generates the datapack JSONs (models, blockstates, loot tables, recipes, lang,
# worldgen features, dimension) for the Ore Portal Fabric mod.
# Run from the fabric-mod folder: bash tools/generate-jsons.sh
set -euo pipefail

R="src/main/resources"
A="$R/assets/oreportal"
D="$R/data/oreportal"
DM="$R/data/minecraft"

mkdir -p "$A/blockstates" "$A/models/block" "$A/models/item" "$A/textures/block" "$A/textures/item" \
         "$A/lang" "$D/worldgen/configured_feature" "$D/worldgen/placed_feature" \
         "$D/loot_tables/blocks" "$D/recipe" "$D/dimension" "$D/dimension_type" "$DM/loot_tables/blocks"

# ---- Textures: reuse the website's ore art at 16x16 (placeholder-quality) ----
if command -v ffmpeg >/dev/null && [ -d ../web-ore-portal/public/img ]; then
  for ore in ruby sapphire frost sunstone mythril void; do
    ffmpeg -loglevel error -y -i "../web-ore-portal/public/img/ore-$ore.webp" \
      -vf "scale=16:16:flags=neighbor" "$A/textures/block/${ore}_ore.png"
  done
  mv "$A/textures/block/void_ore.png" "$A/textures/block/void_crystal_ore.png"
  # storage blocks and lantern reuse their ore's texture (placeholder-quality)
  for ore in ruby sapphire frost sunstone mythril void_crystal; do
    cp "$A/textures/block/${ore}_ore.png" "$A/textures/block/${ore}_block.png"
    cp "$A/textures/block/${ore}_ore.png" "$A/textures/item/${ore}_block.png"
  done
  cp "$A/textures/block/sunstone_ore.png" "$A/textures/block/sun_lantern.png"
  cp "$A/textures/block/sunstone_ore.png" "$A/textures/item/sun_lantern.png"
  # item icons for gems/tools/armor reuse the ore art
  cp "$A/textures/block/void_crystal_ore.png" "$A/textures/block/void_block.png"
  cp "$A/textures/block/void_crystal_ore.png" "$A/textures/item/void_block.png"
  for b in "$A/textures/block/"*.png; do
    cp "$b" "$A/textures/item/$(basename "$b")"
  done
  cp "$A/textures/block/void_crystal_ore.png" "$A/textures/item/void_crystal.png"
  cp "$A/textures/block/ruby_ore.png" "$A/textures/item/ruby.png"
  cp "$A/textures/block/sapphire_ore.png" "$A/textures/item/sapphire.png"
  cp "$A/textures/block/frost_ore.png" "$A/textures/item/frost_shard.png"
  cp "$A/textures/block/sunstone_ore.png" "$A/textures/item/sunstone.png"
  cp "$A/textures/block/mythril_ore.png" "$A/textures/item/raw_mythril.png"
  cp "$A/textures/block/mythril_ore.png" "$A/textures/item/mythril_ingot.png"
  for t in ruby_sword frost_pickaxe mythril_pickaxe void_sword sapphire_lens portal_keystone mythril_helmet mythril_chestplate mythril_leggings mythril_boots; do
    cp "$A/textures/block/ruby_ore.png" "$A/textures/item/$t.png"
  done
  cp ../web-ore-portal/public/icon.png "$A/icon.png" 2>/dev/null || true
fi

# ---- Blockstates + block models (simple cubeall) ----
for b in ruby_ore sapphire_ore frost_ore sunstone_ore mythril_ore void_crystal_ore \
         ruby_block sapphire_block frost_block sunstone_block mythril_block void_block sun_lantern; do
  cat > "$A/blockstates/$b.json" <<EOF
{ "variants": { "": { "model": "oreportal:block/$b" } } }
EOF
  cat > "$A/models/block/$b.json" <<EOF
{ "parent": "minecraft:block/cube_all", "textures": { "all": "oreportal:block/$b" } }
EOF
  cat > "$A/models/item/$b.json" <<EOF
{ "parent": "oreportal:block/$b" }
EOF
done

# ---- Item models (flat items) ----
for i in ruby sapphire frost_shard sunstone raw_mythril mythril_ingot void_crystal \
         ruby_sword frost_pickaxe mythril_pickaxe void_sword sapphire_lens portal_keystone \
         mythril_helmet mythril_chestplate mythril_leggings mythril_boots; do
  cat > "$A/models/item/$i.json" <<EOF
{ "parent": "minecraft:item/generated", "textures": { "layer0": "oreportal:item/$i" } }
EOF
done

# ---- Lang ----
cat > "$A/lang/en_us.json" <<'EOF'
{
  "block.oreportal.ruby_ore": "Ruby Ore",
  "block.oreportal.sapphire_ore": "Sapphire Ore",
  "block.oreportal.frost_ore": "Frost Ore",
  "block.oreportal.sunstone_ore": "Sunstone Ore",
  "block.oreportal.mythril_ore": "Mythril Ore",
  "block.oreportal.void_crystal_ore": "Void Crystal Ore",
  "block.oreportal.ruby_block": "Block of Ruby",
  "block.oreportal.sapphire_block": "Block of Sapphire",
  "block.oreportal.frost_block": "Block of Frost",
  "block.oreportal.sunstone_block": "Block of Sunstone",
  "block.oreportal.mythril_block": "Block of Mythril",
  "block.oreportal.void_block": "Block of Void",
  "block.oreportal.sun_lantern": "Sun Lantern",
  "block.oreportal.ore_portal": "Ore Portal",
  "item.oreportal.ruby": "Ruby",
  "item.oreportal.sapphire": "Sapphire",
  "item.oreportal.frost_shard": "Frost Shard",
  "item.oreportal.sunstone": "Sunstone",
  "item.oreportal.raw_mythril": "Raw Mythril",
  "item.oreportal.mythril_ingot": "Mythril Ingot",
  "item.oreportal.void_crystal": "Void Crystal",
  "item.oreportal.sapphire_lens": "Sapphire Lens",
  "item.oreportal.portal_keystone": "Portal Keystone",
  "item.oreportal.ruby_sword": "Ruby Sword",
  "item.oreportal.frost_pickaxe": "Frost Pickaxe",
  "item.oreportal.mythril_pickaxe": "Mythril Pickaxe",
  "item.oreportal.void_sword": "Voidblade",
  "item.oreportal.mythril_helmet": "Mythril Helmet",
  "item.oreportal.mythril_chestplate": "Mythril Chestplate",
  "item.oreportal.mythril_leggings": "Mythril Leggings",
  "item.oreportal.mythril_boots": "Mythril Boots"
}
EOF

# ---- Worldgen: configured features ----
configured() { # name size target_tag block
  cat > "$D/worldgen/configured_feature/$1.json" <<EOF
{
  "type": "minecraft:ore",
  "config": {
    "size": $2,
    "discard_chance_on_air_exposure": 0.0,
    "targets": [
      { "target": { "predicate_type": "minecraft:tag_match", "tag": "$3" },
        "state": { "Name": "oreportal:$4" } }
    ]
  }
}
EOF
}
configured ruby_ore        6 "minecraft:stone_ore_replaceables"     ruby_ore
configured sapphire_ore    5 "minecraft:stone_ore_replaceables"     sapphire_ore
configured frost_ore       4 "minecraft:stone_ore_replaceables"     frost_ore
configured mythril_ore     3 "minecraft:deepslate_ore_replaceables" mythril_ore
configured sunstone_ore    3 "minecraft:netherrack"                 sunstone_ore
configured void_crystal_ore 2 "minecraft:deepslate_ore_replaceables" void_crystal_ore

# ---- Worldgen: placed features ----
placed() { # name count minY maxY
  cat > "$D/worldgen/placed_feature/$1.json" <<EOF
{
  "feature": "oreportal:$1",
  "placement": [
    { "type": "minecraft:count", "count": $2 },
    { "type": "minecraft:in_square" },
    { "type": "minecraft:height_range",
      "distribution": { "type": "minecraft:trapezoid",
        "min_inclusive": { "absolute": $3 },
        "max_inclusive": { "absolute": $4 } } },
    { "type": "minecraft:biome" }
  ]
}
EOF
}
placed ruby_ore         6  -20   10
placed sapphire_ore     4  -40    0
placed frost_ore        3  -10   40
placed mythril_ore      2  -60  -40
placed sunstone_ore     2   20  100
placed void_crystal_ore 1  -64  -60

# ---- Loot tables: ores drop their gem/shard, silk touch gives the block ----
drop() { # oreBlock itemName maxCount
  cat > "$D/loot_tables/blocks/$1.json" <<EOF
{
  "type": "minecraft:block",
  "pools": [ { "rolls": 1, "entries": [ { "type": "minecraft:alternatives", "children": [
    { "type": "minecraft:item",
      "conditions": [ { "condition": "minecraft:match_tool", "predicate": { "predicates": { "minecraft:enchantments": [ { "enchantment": "minecraft:silk_touch", "levels": { "min": 1 } } ] } } } ],
      "name": "oreportal:$1" },
    { "type": "minecraft:item",
      "functions": [
        { "function": "minecraft:apply_bonus", "enchantment": "minecraft:fortune", "formula": "minecraft:ore_drops" },
        { "function": "minecraft:set_count", "count": { "type": "minecraft:uniform", "min": 1.0, "max": $3.0 } },
        { "function": "minecraft:explosion_decay" }
      ],
      "name": "oreportal:$2" }
  ] } ] } ] }
EOF
}
drop ruby_ore ruby 2
drop sapphire_ore sapphire 1
drop frost_ore frost_shard 3
drop sunstone_ore sunstone 1
drop mythril_ore raw_mythril 1
drop void_crystal_ore void_crystal 1

# Simple self-drops for storage blocks
for b in ruby_block sapphire_block frost_block sunstone_block mythril_block void_block sun_lantern; do
  cat > "$D/loot_tables/blocks/$b.json" <<EOF
{ "type": "minecraft:block", "pools": [ { "rolls": 1, "entries": [ { "type": "minecraft:item", "name": "oreportal:$b" } ], "conditions": [ { "condition": "minecraft:survives_explosion" } ] } ] }
EOF
done

# ---- Recipes ----
recipe_9block() { # block gem  (9x storage block)
  cat > "$D/recipe/$1.json" <<EOF
{ "type": "minecraft:crafting_shaped",
  "pattern": ["XXX","XXX","XXX"], "key": { "X": { "item": "oreportal:$2" } },
  "result": { "id": "oreportal:$1", "count": 1 } }
EOF
}
recipe_9block ruby_block ruby
recipe_9block sapphire_block sapphire
recipe_9block frost_block frost_shard
recipe_9block sunstone_block sunstone
recipe_9block mythril_block mythril_ingot
recipe_9block void_block void_crystal

cat > "$D/recipe/mythril_ingot.json" <<'EOF'
{ "type": "minecraft:smelting",
  "ingredient": { "item": "oreportal:raw_mythril" },
  "result": { "id": "oreportal:mythril_ingot" },
  "experience": 1.0, "cookingtime": 200 }
EOF

sword() { # name material
  cat > "$D/recipe/$1.json" <<EOF
{ "type": "minecraft:crafting_shaped",
  "pattern": ["X","X","S"], "key": { "X": { "item": "oreportal:$2" }, "S": { "item": "minecraft:stick" } },
  "result": { "id": "oreportal:$1", "count": 1 } }
EOF
}
pickaxe() { # name material
  cat > "$D/recipe/$1.json" <<EOF
{ "type": "minecraft:crafting_shaped",
  "pattern": ["XXX"," S "," S "], "key": { "X": { "item": "oreportal:$2" }, "S": { "item": "minecraft:stick" } },
  "result": { "id": "oreportal:$1", "count": 1 } }
EOF
}
sword ruby_sword ruby
pickaxe frost_pickaxe frost_shard
pickaxe mythril_pickaxe mythril_ingot
cat > "$D/recipe/void_sword.json" <<'EOF'
{ "type": "minecraft:crafting_shaped",
  "pattern": ["X","M","S"],
  "key": { "X": { "item": "oreportal:void_crystal" }, "M": { "item": "oreportal:mythril_ingot" }, "S": { "item": "minecraft:stick" } },
  "result": { "id": "oreportal:void_sword", "count": 1 } }
EOF

cat > "$D/recipe/sapphire_lens.json" <<'EOF'
{ "type": "minecraft:crafting_shaped",
  "pattern": [" S ", "SGS", " S "],
  "key": { "S": { "item": "oreportal:sapphire" }, "G": { "item": "minecraft:glass" } },
  "result": { "id": "oreportal:sapphire_lens", "count": 1 } }
EOF
cat > "$D/recipe/sun_lantern.json" <<'EOF'
{ "type": "minecraft:crafting_shaped",
  "pattern": ["GSG","SPS","GSG"],
  "key": { "S": { "item": "oreportal:sunstone" }, "G": { "item": "minecraft:glass" }, "P": { "item": "minecraft:torch" } },
  "result": { "id": "oreportal:sun_lantern", "count": 1 } }
EOF
cat > "$D/recipe/portal_keystone.json" <<'EOF'
{ "type": "minecraft:crafting_shaped",
  "pattern": ["MMM","MOE","MMM"],
  "key": { "M": { "item": "oreportal:mythril_ingot" }, "O": { "item": "minecraft:obsidian" }, "E": { "item": "minecraft:ender_pearl" } },
  "result": { "id": "oreportal:portal_keystone", "count": 1 } }
EOF

armor() { # piece materialName pattern
  cat > "$D/recipe/mythril_$1.json" <<EOF
{ "type": "minecraft:crafting_shaped",
  "pattern": $3, "key": { "X": { "item": "oreportal:mythril_ingot" } },
  "result": { "id": "oreportal:mythril_$1", "count": 1 } }
EOF
}
armor helmet mythril '["XXX","X X"]'
armor chestplate mythril '["X X","XXX","XXX"]'
armor leggings mythril '["XXX","X X","X X"]'
armor boots mythril '["X X","X X"]'

# ---- Dimension type + dimension ----
cat > "$D/dimension_type/hollow_depths.json" <<'EOF'
{
  "ultrawarm": false,
  "natural": false,
  "coordinate_scale": 1.0,
  "has_skylight": true,
  "has_ceiling": false,
  "ambient_light": 0.1,
  "fixed_time": 18000,
  "piglin_safe": false,
  "bed_works": true,
  "respawn_anchor_works": false,
  "has_raids": false,
  "logical_height": 384,
  "min_y": -64,
  "height": 384,
  "infiniburn": "#minecraft:infiniburn_overworld",
  "effects": "minecraft:the_nether",
  "monster_spawn_light_level": { "type": "minecraft:uniform", "min_inclusive": 0, "max_inclusive": 7 },
  "monster_spawn_block_light_limit": 0
}
EOF
cat > "$D/dimension/hollow_depths.json" <<'EOF'
{
  "type": "oreportal:hollow_depths",
  "generator": {
    "type": "minecraft:noise",
    "settings": "minecraft:overworld",
    "biome_source": {
      "type": "minecraft:multi_noise",
      "biomes": [
        { "biome": "minecraft:the_void", "parameters": { "temperature": 0, "humidity": 0, "continentalness": 0, "erosion": 0, "depth": 0, "weirdness": 0, "offset": 0 } }
      ]
    }
  }
}
EOF

echo "Generated all JSONs."