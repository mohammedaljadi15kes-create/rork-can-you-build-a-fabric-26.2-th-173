import type { Recipe } from "./ores";

export type GearSlot = "Weapon" | "Tool" | "Armor";

export interface GearStat {
  label: string;
  value: number;
  max: number;
  display: string;
}

export interface Gear {
  id: string; // matches ITEMS key
  name: string;
  slot: GearSlot;
  set: "Mythril" | "Void" | "Ore tools";
  color: string;
  ability: string;
  abilityText: string;
  stats: GearStat[];
  recipe: Recipe;
}

const MI = "mythril_ingot";

export const GEAR: Gear[] = [
  {
    id: "void_sword",
    name: "Voidblade",
    slot: "Weapon",
    set: "Void",
    color: "#9B4DFF",
    ability: "Void Rift",
    abilityText: "Each hit has a 25% chance to teleport the target 3 blocks backward. Critical hits on Void Crawlers stop them from blinking for 5 seconds.",
    stats: [
      { label: "Attack damage", value: 9, max: 10, display: "9" },
      { label: "Attack speed", value: 1.8, max: 2, display: "1.8" },
      { label: "Durability", value: 2400, max: 3000, display: "2,400" },
    ],
    recipe: { result: "void_sword", count: 1, grid: [null, "void_crystal", null, null, MI, null, null, "stick", null] },
  },
  {
    id: "mythril_pickaxe",
    name: "Mythril Pickaxe",
    slot: "Tool",
    set: "Mythril",
    color: "#3FD9C2",
    ability: "Void Breaker",
    abilityText: "The only pickaxe besides Netherite that can mine Void Crystal. Mines 20% faster than diamond.",
    stats: [
      { label: "Mining speed", value: 9.6, max: 10, display: "9.6" },
      { label: "Attack damage", value: 5, max: 10, display: "5" },
      { label: "Durability", value: 2100, max: 3000, display: "2,100" },
    ],
    recipe: { result: "mythril_pickaxe", count: 1, grid: [MI, MI, MI, null, "stick", null, null, "stick", null] },
  },
  {
    id: "mythril_helmet",
    name: "Mythril Helmet",
    slot: "Armor",
    set: "Mythril",
    color: "#3FD9C2",
    ability: "Deep Sight",
    abilityText: "Grants Night Vision while you are below Y 0.",
    stats: [
      { label: "Armor", value: 3, max: 8, display: "3" },
      { label: "Toughness", value: 2.5, max: 3, display: "2.5" },
      { label: "Durability", value: 420, max: 600, display: "420" },
    ],
    recipe: { result: "mythril_helmet", count: 1, grid: [MI, MI, MI, MI, null, MI, null, null, null] },
  },
  {
    id: "mythril_chestplate",
    name: "Mythril Chestplate",
    slot: "Armor",
    set: "Mythril",
    color: "#3FD9C2",
    ability: "Featherweight",
    abilityText: "Weighs half as much as iron — no slowdown, even while swimming.",
    stats: [
      { label: "Armor", value: 8, max: 8, display: "8" },
      { label: "Toughness", value: 2.5, max: 3, display: "2.5" },
      { label: "Durability", value: 610, max: 650, display: "610" },
    ],
    recipe: { result: "mythril_chestplate", count: 1, grid: [MI, null, MI, MI, MI, MI, MI, MI, MI] },
  },
  {
    id: "mythril_leggings",
    name: "Mythril Leggings",
    slot: "Armor",
    set: "Mythril",
    color: "#3FD9C2",
    ability: "Swift Stride",
    abilityText: "+10% movement speed.",
    stats: [
      { label: "Armor", value: 6, max: 8, display: "6" },
      { label: "Toughness", value: 2.5, max: 3, display: "2.5" },
      { label: "Durability", value: 570, max: 650, display: "570" },
    ],
    recipe: { result: "mythril_leggings", count: 1, grid: [MI, MI, MI, MI, null, MI, MI, null, MI] },
  },
  {
    id: "mythril_boots",
    name: "Mythril Boots",
    slot: "Armor",
    set: "Mythril",
    color: "#3FD9C2",
    ability: "Soft Landing",
    abilityText: "No fall damage from heights under 6 blocks.",
    stats: [
      { label: "Armor", value: 3, max: 8, display: "3" },
      { label: "Toughness", value: 2.5, max: 3, display: "2.5" },
      { label: "Durability", value: 490, max: 600, display: "490" },
    ],
    recipe: { result: "mythril_boots", count: 1, grid: [null, null, null, MI, null, MI, MI, null, MI] },
  },
  {
    id: "ruby_sword",
    name: "Ruby Sword",
    slot: "Weapon",
    set: "Ore tools",
    color: "#E0384A",
    ability: "Crawler Bane",
    abilityText: "+1 attack damage against Void Crawlers. Cheap and easy to make before your first trip down.",
    stats: [
      { label: "Attack damage", value: 6, max: 10, display: "6" },
      { label: "Attack speed", value: 1.6, max: 2, display: "1.6" },
      { label: "Durability", value: 600, max: 3000, display: "600" },
    ],
    recipe: { result: "ruby_sword", count: 1, grid: [null, "ruby", null, null, "ruby", null, null, "stick", null] },
  },
  {
    id: "frost_pickaxe",
    name: "Frost Pickaxe",
    slot: "Tool",
    set: "Ore tools",
    color: "#BDEBFF",
    ability: "Cold Touch",
    abilityText: "Lava next to a mined block turns to obsidian.",
    stats: [
      { label: "Mining speed", value: 8, max: 10, display: "8" },
      { label: "Attack damage", value: 4, max: 10, display: "4" },
      { label: "Durability", value: 1200, max: 3000, display: "1,200" },
    ],
    recipe: { result: "frost_pickaxe", count: 1, grid: ["frost_shard", "frost_shard", "frost_shard", null, "stick", null, null, "stick", null] },
  },
];

export const MYTHRIL_SET_BONUS = {
  name: "Mythril Resonance",
  text: "Wear all four pieces to sense ores: nearby ore veins faintly glow through stone within 8 blocks, and you take 30% less damage from Void Crawlers.",
};
