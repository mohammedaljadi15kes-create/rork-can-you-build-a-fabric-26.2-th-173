import { ORE_IMAGES } from "./assets";

export type Rarity = "Common" | "Uncommon" | "Rare" | "Epic" | "Legendary";
export type Dimension = "Overworld" | "Nether" | "Hollow Depths";
export type Tool = "Iron Pickaxe" | "Diamond Pickaxe" | "Netherite Pickaxe";

export type OreId = "ruby" | "sapphire" | "frost" | "sunstone" | "mythril" | "void";

export type ItemKind =
  | "gem"
  | "raw"
  | "ingot"
  | "stick"
  | "pickaxe"
  | "sword"
  | "block"
  | "keystone"
  | "shard"
  | "lens"
  | "helmet"
  | "chestplate"
  | "leggings"
  | "boots"
  | "eye";

export interface Item {
  id: string;
  name: string;
  kind: ItemKind;
  color: string;
  lore?: string;
}

export interface Recipe {
  result: string;
  count: number;
  /** 9 cells, row-major, item ids or null */
  grid: (string | null)[];
}

export interface Ore {
  id: OreId;
  name: string;
  blockName: string;
  rarity: Rarity;
  color: string;
  dimension: Dimension;
  /** depth in Y-levels (top, bottom) */
  yTop: number;
  yBottom: number;
  spawnText: string;
  biome: string;
  veinSize: string;
  tool: Tool;
  drop: string;
  dropItem: string;
  tagline: string;
  description: string;
  portalRole: string;
  recipes: Recipe[];
  related: OreId[];
  image: string;
}

export const RARITY_COLOR: Record<Rarity, string> = {
  Common: "#B9B3C6",
  Uncommon: "#5B8CFF",
  Rare: "#FFB627",
  Epic: "#3FD9C2",
  Legendary: "#B37BFF",
};

export const RARITIES: Rarity[] = ["Common", "Uncommon", "Rare", "Epic", "Legendary"];
export const DIMENSIONS: Dimension[] = ["Overworld", "Nether", "Hollow Depths"];
export const TOOLS: Tool[] = ["Iron Pickaxe", "Diamond Pickaxe", "Netherite Pickaxe"];

export const ITEMS: Record<string, Item> = {
  stick: { id: "stick", name: "Stick", kind: "stick", color: "#8A5A2B" },
  obsidian: { id: "obsidian", name: "Obsidian", kind: "block", color: "#2A1A44", lore: "Vanilla" },
  ender_pearl: { id: "ender_pearl", name: "Ender Pearl", kind: "lens", color: "#1F8F7A", lore: "Vanilla" },
  glass: { id: "glass", name: "Glass", kind: "block", color: "#9FD6E8", lore: "Vanilla" },

  ruby: { id: "ruby", name: "Ruby", kind: "gem", color: "#E0384A", lore: "Dropped by Ruby Ore" },
  ruby_block: { id: "ruby_block", name: "Block of Ruby", kind: "block", color: "#E0384A", lore: "Portal frame block (base)" },
  ruby_sword: { id: "ruby_sword", name: "Ruby Sword", kind: "sword", color: "#E0384A", lore: "+1 attack damage vs. Void Crawlers" },

  sapphire: { id: "sapphire", name: "Sapphire", kind: "gem", color: "#2F6BFF", lore: "Dropped by Sapphire Ore" },
  sapphire_block: { id: "sapphire_block", name: "Block of Sapphire", kind: "block", color: "#2F6BFF", lore: "Portal frame block (pillar)" },
  sapphire_lens: { id: "sapphire_lens", name: "Sapphire Lens", kind: "lens", color: "#2F6BFF", lore: "Hold to see ore veins through 3 blocks" },

  frost_shard: { id: "frost_shard", name: "Frost Shard", kind: "shard", color: "#BDEBFF", lore: "Dropped by Frost Ore" },
  frost_block: { id: "frost_block", name: "Block of Frost", kind: "block", color: "#BDEBFF", lore: "Portal frame block (pillar)" },
  frost_pickaxe: { id: "frost_pickaxe", name: "Frost Pickaxe", kind: "pickaxe", color: "#BDEBFF", lore: "Mined lava becomes obsidian" },

  sunstone: { id: "sunstone", name: "Sunstone", kind: "gem", color: "#FFB627", lore: "Dropped by Sunstone Ore" },
  sunstone_block: { id: "sunstone_block", name: "Block of Sunstone", kind: "block", color: "#FFB627", lore: "Portal frame block (cap) · emits light 15" },
  sunstone_lens: { id: "sunstone_lens", name: "Sun Lantern", kind: "lens", color: "#FFB627", lore: "Never-out light source" },

  raw_mythril: { id: "raw_mythril", name: "Raw Mythril", kind: "raw", color: "#3FD9C2", lore: "Dropped by Mythril Ore" },
  mythril_ingot: { id: "mythril_ingot", name: "Mythril Ingot", kind: "ingot", color: "#3FD9C2", lore: "Lighter than iron, harder than diamond" },
  mythril_block: { id: "mythril_block", name: "Block of Mythril", kind: "block", color: "#3FD9C2", lore: "Portal frame block (cap)" },
  mythril_pickaxe: { id: "mythril_pickaxe", name: "Mythril Pickaxe", kind: "pickaxe", color: "#3FD9C2", lore: "Mines Void Crystal" },
  portal_keystone: { id: "portal_keystone", name: "Portal Keystone", kind: "keystone", color: "#3FD9C2", lore: "Stabilises the Hollow Depths portal" },

  void_crystal: { id: "void_crystal", name: "Void Crystal", kind: "shard", color: "#9B4DFF", lore: "Right-click a complete frame to ignite" },
  void_block: { id: "void_block", name: "Block of Void", kind: "block", color: "#9B4DFF", lore: "Pulls nearby items toward it" },
  void_sword: { id: "void_sword", name: "Voidblade", kind: "sword", color: "#9B4DFF", lore: "Hits teleport targets 3 blocks back" },

  mythril_helmet: { id: "mythril_helmet", name: "Mythril Helmet", kind: "helmet", color: "#3FD9C2", lore: "Night vision below Y 0" },
  mythril_chestplate: { id: "mythril_chestplate", name: "Mythril Chestplate", kind: "chestplate", color: "#3FD9C2", lore: "Weighs half as much as iron" },
  mythril_leggings: { id: "mythril_leggings", name: "Mythril Leggings", kind: "leggings", color: "#3FD9C2", lore: "+10% movement speed" },
  mythril_boots: { id: "mythril_boots", name: "Mythril Boots", kind: "boots", color: "#3FD9C2", lore: "No fall damage under 6 blocks" },
  crawler_eye: { id: "crawler_eye", name: "Crawler Eye", kind: "eye", color: "#9B4DFF", lore: "Dropped by Void Crawlers" },
  void_silk: { id: "void_silk", name: "Void Silk", kind: "shard", color: "#6A2BD1", lore: "Dropped by Void Crawlers" },
};

const nine = (id: string) => Array(9).fill(id) as string[];

export const ORES: Ore[] = [
  {
    id: "ruby",
    name: "Ruby",
    blockName: "Ruby Ore",
    rarity: "Common",
    color: "#E0384A",
    dimension: "Overworld",
    yTop: 10,
    yBottom: -20,
    spawnText: "Y 10 to -20",
    biome: "Mountains and stony peaks",
    veinSize: "4-8",
    tool: "Iron Pickaxe",
    drop: "1-2 Ruby",
    dropItem: "ruby",
    tagline: "The first spark of every portal.",
    description:
      "Bright crimson veins hide in the stone just below sea level. Ruby is the easiest of the new ores to find and forms the base of every Ore Portal.",
    portalRole: "Base row: 4 Ruby blocks",
    recipes: [
      { result: "ruby_block", count: 1, grid: nine("ruby") },
      { result: "ruby_sword", count: 1, grid: [null, "ruby", null, null, "ruby", null, null, "stick", null] },
    ],
    related: ["sapphire", "frost"],
    image: ORE_IMAGES.ruby,
  },
  {
    id: "sapphire",
    name: "Sapphire",
    blockName: "Sapphire Ore",
    rarity: "Uncommon",
    color: "#2F6BFF",
    dimension: "Overworld",
    yTop: 0,
    yBottom: -40,
    spawnText: "Y 0 to -40",
    biome: "Lush caves and dripstone caves",
    veinSize: "3-6",
    tool: "Iron Pickaxe",
    drop: "1 Sapphire",
    dropItem: "sapphire",
    tagline: "Deep blue, cold to the touch.",
    description:
      "Sapphire clusters sparkle in damp caves. Crafted into lenses, they reveal hidden ore veins, and stacked as blocks they form the portal's pillars.",
    portalRole: "Pillars: 4 Sapphire blocks",
    recipes: [
      { result: "sapphire_block", count: 1, grid: nine("sapphire") },
      { result: "sapphire_lens", count: 1, grid: [null, "sapphire", null, "sapphire", "glass", "sapphire", null, "sapphire", null] },
    ],
    related: ["ruby", "frost"],
    image: ORE_IMAGES.sapphire,
  },
  {
    id: "frost",
    name: "Frost Ore",
    blockName: "Frost Ore",
    rarity: "Uncommon",
    color: "#BDEBFF",
    dimension: "Overworld",
    yTop: 40,
    yBottom: -10,
    spawnText: "Y 40 to -10, snowy biomes",
    biome: "Frozen peaks, ice spikes and snowy slopes",
    veinSize: "3-5",
    tool: "Diamond Pickaxe",
    drop: "2-3 Frost Shards",
    dropItem: "frost_shard",
    tagline: "Ice that never melts.",
    description:
      "Found only where snow falls. Frost shards keep the portal cool enough to hold its shape and craft tools that freeze lava on contact.",
    portalRole: "Pillars: 4 Frost blocks",
    recipes: [
      { result: "frost_block", count: 1, grid: nine("frost_shard") },
      { result: "frost_pickaxe", count: 1, grid: ["frost_shard", "frost_shard", "frost_shard", null, "stick", null, null, "stick", null] },
    ],
    related: ["sapphire", "ruby"],
    image: ORE_IMAGES.frost,
  },
  {
    id: "sunstone",
    name: "Sunstone",
    blockName: "Sunstone Ore",
    rarity: "Rare",
    color: "#FFB627",
    dimension: "Nether",
    yTop: 100,
    yBottom: 20,
    spawnText: "Nether basalt deltas, Y 20 to 100",
    biome: "Basalt deltas",
    veinSize: "2-4",
    tool: "Diamond Pickaxe",
    drop: "1 Sunstone",
    dropItem: "sunstone",
    tagline: "A piece of daylight trapped in basalt.",
    description:
      "Sunstone glows inside the basalt pillars of the Nether. Its light never fades, which makes it the perfect cap for the portal frame.",
    portalRole: "Top corners: 2 Sunstone blocks",
    recipes: [
      { result: "sunstone_block", count: 1, grid: nine("sunstone") },
      { result: "sunstone_lens", count: 1, grid: [null, "stick", null, "glass", "sunstone", "glass", null, "glass", null] },
    ],
    related: ["mythril", "void"],
    image: ORE_IMAGES.sunstone,
  },
  {
    id: "mythril",
    name: "Mythril",
    blockName: "Mythril Ore",
    rarity: "Epic",
    color: "#3FD9C2",
    dimension: "Overworld",
    yTop: -40,
    yBottom: -60,
    spawnText: "Y -40 to -60, deep dark caves",
    biome: "Deep dark and deepslate caves",
    veinSize: "2-4",
    tool: "Diamond Pickaxe",
    drop: "Raw Mythril",
    dropItem: "raw_mythril",
    tagline: "Lighter than iron. Harder than diamond.",
    description:
      "Mythril glimmers in the deepest parts of the Overworld, near the Warden's territory. It's the only metal strong enough to mine Void Crystal.",
    portalRole: "Top center: 2 Mythril blocks",
    recipes: [
      { result: "mythril_ingot", count: 2, grid: ["raw_mythril", "raw_mythril", "raw_mythril", null, "raw_mythril", null, null, null, null] },
      { result: "mythril_pickaxe", count: 1, grid: ["mythril_ingot", "mythril_ingot", "mythril_ingot", null, "stick", null, null, "stick", null] },
      {
        result: "portal_keystone",
        count: 1,
        grid: ["mythril_ingot", "mythril_ingot", "mythril_ingot", "mythril_ingot", "obsidian", "mythril_ingot", "mythril_ingot", "ender_pearl", "mythril_ingot"],
      },
    ],
    related: ["sapphire", "sunstone", "void"],
    image: ORE_IMAGES.mythril,
  },
  {
    id: "void",
    name: "Void Crystal",
    blockName: "Void Crystal Ore",
    rarity: "Legendary",
    color: "#9B4DFF",
    dimension: "Hollow Depths",
    yTop: -60,
    yBottom: -64,
    spawnText: "Y -60 to -64 (bedrock) · clusters in The Hollow Depths",
    biome: "Bedrock layer and The Hollow Depths",
    veinSize: "1-2",
    tool: "Netherite Pickaxe",
    drop: "1 Void Crystal",
    dropItem: "void_crystal",
    tagline: "The spark that opens the way down.",
    description:
      "A single rare crystal can be found right above bedrock — enough to light your first portal. Beyond it, The Hollow Depths are full of them.",
    portalRole: "Ignition: 1 Void Crystal",
    recipes: [
      { result: "void_block", count: 1, grid: nine("void_crystal") },
      { result: "void_sword", count: 1, grid: [null, "void_crystal", null, null, "mythril_ingot", null, null, "stick", null] },
    ],
    related: ["mythril", "sunstone"],
    image: ORE_IMAGES.void,
  },
];

export const getOre = (id: string | undefined) => ORES.find((o) => o.id === id);
