// Ore Portal — Bedrock Edition gameplay script (@minecraft/server, stable API).
import { world, system, EquipmentSlot, GameMode } from "@minecraft/server";

const NS = "oreportal:";
const FRAME = {
  ruby: NS + "ruby_block",
  sapphire: NS + "sapphire_block",
  frost: NS + "frost_block",
  sunstone: NS + "sunstone_block",
  mythril: NS + "mythril_block",
};
const FRAME_IDS = new Set(Object.values(FRAME));
const PORTAL = NS + "ore_portal";
const CRYSTAL = NS + "void_crystal";
const CRAWLER = NS + "void_crawler";

// The Hollow Depths: Bedrock add-ons cannot add new dimensions, so the
// Hollow Depths is a generated floating island far out in The End.
const HD = { x: 20000, y: 90, z: 20000 };
const HD_RADIUS = 18;

// ---------- Frame detection ----------
// Frame is 4 wide x 6 tall. Bottom: 4 Ruby. Pillars (rows 1-4): Frost, Sapphire, Frost, Sapphire.
// Top: Sunstone, Mythril, Mythril, Sunstone. Works along the X or Z axis.
function typeAt(dim, x, y, z) {
  try {
    return dim.getBlock({ x, y, z })?.typeId;
  } catch {
    return undefined;
  }
}

function checkFrame(dim, base, axis) {
  const at = (col, row) =>
    axis === "x" ? typeAt(dim, base.x + col, base.y + row, base.z) : typeAt(dim, base.x, base.y + row, base.z + col);
  for (let c = 0; c < 4; c++) if (at(c, 0) !== FRAME.ruby) return false;
  for (let r = 1; r <= 4; r++) {
    const want = r % 2 === 1 ? FRAME.frost : FRAME.sapphire;
    if (at(0, r) !== want || at(3, r) !== want) return false;
  }
  return at(0, 5) === FRAME.sunstone && at(1, 5) === FRAME.mythril && at(2, 5) === FRAME.mythril && at(3, 5) === FRAME.sunstone;
}

function findFrame(dim, clicked) {
  for (const axis of ["x", "z"]) {
    for (let dy = 0; dy <= 5; dy++) {
      for (let dc = 0; dc <= 3; dc++) {
        const base =
          axis === "x"
            ? { x: clicked.x - dc, y: clicked.y - dy, z: clicked.z }
            : { x: clicked.x, y: clicked.y - dy, z: clicked.z - dc };
        if (checkFrame(dim, base, axis)) return { base, axis };
      }
    }
  }
  return undefined;
}

function interior(frame) {
  const cells = [];
  for (let r = 1; r <= 4; r++)
    for (let c = 1; c <= 2; c++)
      cells.push(
        frame.axis === "x"
          ? { x: frame.base.x + c, y: frame.base.y + r, z: frame.base.z }
          : { x: frame.base.x, y: frame.base.y + r, z: frame.base.z + c },
      );
  return cells;
}

function fillPortal(dim, frame) {
  for (const p of interior(frame)) {
    const b = dim.getBlock(p);
    if (b && (b.isAir || b.typeId === PORTAL)) b.setType(PORTAL);
  }
}

// ---------- Ignite with a Void Crystal ----------
world.afterEvents.itemUseOn.subscribe((ev) => {
  const player = ev.source;
  const item = ev.itemStack;
  if (!item || item.typeId !== CRYSTAL || !FRAME_IDS.has(ev.block.typeId)) return;
  const dim = ev.block.dimension;
  const frame = findFrame(dim, ev.block.location);
  if (!frame) {
    player.onScreenDisplay?.setActionBar("§5The frame is incomplete. §7Ruby base, Frost/Sapphire pillars, Sunstone-Mythril cap.");
    return;
  }
  fillPortal(dim, frame);
  dim.playSound("respawn_anchor.charge", ev.block.location);
  dim.spawnParticle("minecraft:dragon_breath_trail", ev.block.location);
  if (player.getGameMode() !== GameMode.creative) {
    const eq = player.getComponent("minecraft:equippable");
    const held = eq?.getEquipment(EquipmentSlot.Mainhand);
    if (held && held.typeId === CRYSTAL) {
      if (held.amount > 1) {
        held.amount -= 1;
        eq.setEquipment(EquipmentSlot.Mainhand, held);
      } else {
        eq.setEquipment(EquipmentSlot.Mainhand, undefined);
      }
    }
  }
  player.onScreenDisplay?.setActionBar("§dThe Ore Portal hums to life...");
});

// ---------- Break the frame -> portal collapses ----------
world.afterEvents.playerBreakBlock.subscribe((ev) => {
  const id = ev.brokenBlockPermutation.type.id;
  if (!FRAME_IDS.has(id)) return;
  const dim = ev.dimension;
  const o = ev.block.location;
  for (let dx = -3; dx <= 3; dx++)
    for (let dy = -5; dy <= 5; dy++)
      for (let dz = -3; dz <= 3; dz++) {
        const b = dim.getBlock({ x: o.x + dx, y: o.y + dy, z: o.z + dz });
        if (b?.typeId === PORTAL) b.setType("minecraft:air");
      }
});

// ---------- Hollow Depths island ----------
function hash(x, z) {
  let h = (x * 374761393 + z * 668265263) | 0;
  h = (h ^ (h >>> 13)) * 1274126177;
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
}

function* buildIsland(dim) {
  const R = HD_RADIUS;
  for (let dx = -R; dx <= R; dx++) {
    for (let dz = -R; dz <= R; dz++) {
      const d = Math.sqrt(dx * dx + dz * dz);
      if (d > R) continue;
      const depth = 1 + Math.floor((R - d) * 0.7 + hash(dx, dz) * 2);
      for (let k = 0; k < depth; k++) {
        const y = HD.y - k;
        const r = hash(dx * 7 + k, dz * 13 - k);
        let type = k === 0 ? "minecraft:deepslate_tiles" : "minecraft:deepslate";
        if (k > 0 && r < 0.05) type = NS + "void_crystal_ore";
        else if (k > 0 && r < 0.075) type = NS + "mythril_ore";
        else if (k === 0 && r < 0.02) type = "minecraft:amethyst_block";
        dim.getBlock({ x: HD.x + dx, y, z: HD.z + dz })?.setType(type);
      }
      // Void crystal spires
      if (d < R - 3 && hash(dx * 31, dz * 17) < 0.025) {
        const h = 2 + Math.floor(hash(dz, dx) * 4);
        for (let k = 1; k <= h; k++) dim.getBlock({ x: HD.x + dx, y: HD.y + k, z: HD.z + dz })?.setType(NS + "void_block");
      }
      // Sun lanterns keep crawlers from the center
      if (d < 4 && (dx === 3 || dx === -3) && dz === 0) dim.getBlock({ x: HD.x + dx, y: HD.y + 1, z: HD.z })?.setType(NS + "sun_lantern");
    }
    yield;
  }
  // Return portal at the island's north edge, facing the center.
  const base = { x: HD.x - 1, y: HD.y + 1, z: HD.z - 8 };
  const put = (c, r, t) => dim.getBlock({ x: base.x + c, y: base.y + r, z: base.z })?.setType(t);
  for (let c = 0; c < 4; c++) put(c, 0, FRAME.ruby);
  for (let r = 1; r <= 4; r++) {
    const t = r % 2 === 1 ? FRAME.frost : FRAME.sapphire;
    put(0, r, t);
    put(3, r, t);
  }
  put(0, 5, FRAME.sunstone);
  put(1, 5, FRAME.mythril);
  put(2, 5, FRAME.mythril);
  put(3, 5, FRAME.sunstone);
  fillPortal(dim, { base, axis: "x" });
  world.setDynamicProperty("oreportal:hd_built", true);
  for (let i = 0; i < 3; i++) {
    dim.spawnEntity(CRAWLER, { x: HD.x + 10 - i * 8, y: HD.y + 2, z: HD.z + 10 });
  }
}

function ensureIsland(dim, attempt = 0) {
  if (world.getDynamicProperty("oreportal:hd_built")) return;
  const probe = (() => {
    try {
      return dim.getBlock(HD);
    } catch {
      return undefined;
    }
  })();
  if (!probe) {
    if (attempt < 60) system.runTimeout(() => ensureIsland(dim, attempt + 1), 5);
    return;
  }
  system.runJob(buildIsland(dim));
}

// ---------- Travel ----------
const cooldown = new Map();

function travel(player) {
  const now = system.currentTick;
  if ((cooldown.get(player.id) ?? -999) > now) return;
  cooldown.set(player.id, now + 100);

  const dimId = player.dimension.id;
  if (dimId === "minecraft:overworld") {
    const l = player.location;
    player.setDynamicProperty("oreportal:return", JSON.stringify({ x: l.x, y: l.y, z: l.z }));
    const end = world.getDimension("the_end");
    player.addEffect("slow_falling", 300, { showParticles: false });
    player.addEffect("darkness", 60, { showParticles: false });
    player.teleport({ x: HD.x + 0.5, y: HD.y + 3, z: HD.z + 0.5 }, { dimension: end });
    player.onScreenDisplay?.setTitle("§5The Hollow Depths", { subtitle: "§7Mind the Void Crawlers", fadeInDuration: 10, stayDuration: 50, fadeOutDuration: 20 });
    system.runTimeout(() => ensureIsland(end), 10);
  } else if (dimId === "minecraft:the_end" && Math.abs(player.location.x - HD.x) < 200) {
    const raw = player.getDynamicProperty("oreportal:return");
    const back = typeof raw === "string" ? JSON.parse(raw) : world.getDefaultSpawnLocation();
    // Step out in front of the overworld portal so the player doesn't bounce straight back.
    player.teleport({ x: back.x + 2, y: back.y, z: back.z + 2 }, { dimension: world.getDimension("overworld") });
  }
}

system.runInterval(() => {
  for (const player of world.getAllPlayers()) {
    const l = player.location;
    let inPortal = false;
    try {
      inPortal = player.dimension.getBlock({ x: Math.floor(l.x), y: Math.floor(l.y), z: Math.floor(l.z) })?.typeId === PORTAL;
    } catch {
      inPortal = false;
    }
    if (inPortal) travel(player);

    // Mythril helmet: night vision below Y 0. Full set handled in damage handler.
    const eq = player.getComponent("minecraft:equippable");
    if (eq?.getEquipment(EquipmentSlot.Head)?.typeId === NS + "mythril_helmet" && l.y < 0) {
      player.addEffect("night_vision", 260, { showParticles: false });
    }
    if (eq?.getEquipment(EquipmentSlot.Legs)?.typeId === NS + "mythril_leggings") {
      player.addEffect("speed", 40, { amplifier: 0, showParticles: false });
    }
  }
}, 20);

// ---------- Combat ----------
function fullMythril(player) {
  const eq = player.getComponent("minecraft:equippable");
  if (!eq) return false;
  return (
    eq.getEquipment(EquipmentSlot.Head)?.typeId === NS + "mythril_helmet" &&
    eq.getEquipment(EquipmentSlot.Chest)?.typeId === NS + "mythril_chestplate" &&
    eq.getEquipment(EquipmentSlot.Legs)?.typeId === NS + "mythril_leggings" &&
    eq.getEquipment(EquipmentSlot.Feet)?.typeId === NS + "mythril_boots"
  );
}

world.afterEvents.entityHitEntity.subscribe((ev) => {
  const attacker = ev.damagingEntity;
  const target = ev.hitEntity;
  if (!attacker || !target?.isValid) return;

  // Void Crawler bite inflicts Darkness. A full Mythril set heals back 30% of the hit.
  if (attacker.typeId === CRAWLER && target.typeId === "minecraft:player") {
    target.addEffect("darkness", 60, { showParticles: false });
    if (fullMythril(target)) {
      const hp = target.getComponent("minecraft:health");
      if (hp) system.run(() => hp.setCurrentValue(Math.min(hp.effectiveMax, hp.currentValue + 2)));
    }
    return;
  }

  if (attacker.typeId !== "minecraft:player") return;
  const held = attacker.getComponent("minecraft:equippable")?.getEquipment(EquipmentSlot.Mainhand)?.typeId;

  // Ruby Sword: +1 damage vs Void Crawlers.
  if (held === NS + "ruby_sword" && target.typeId === CRAWLER) {
    system.run(() => target.isValid && target.applyDamage(1));
  }

  // Voidblade: teleport the target 3 blocks back.
  if (held === NS + "void_sword") {
    const a = attacker.location;
    const t = target.location;
    const dx = t.x - a.x;
    const dz = t.z - a.z;
    const len = Math.max(0.001, Math.sqrt(dx * dx + dz * dz));
    system.run(() => {
      if (!target.isValid) return;
      target.teleport({ x: t.x + (dx / len) * 3, y: t.y, z: t.z + (dz / len) * 3 });
      target.dimension.spawnParticle("minecraft:portal_reverse_particle", target.location);
    });
  }
});

// ---------- Tool durability for custom tools ----------
const TOOLS = new Set([NS + "ruby_sword", NS + "frost_pickaxe", NS + "mythril_pickaxe", NS + "void_sword"]);
world.afterEvents.playerBreakBlock.subscribe((ev) => {
  const player = ev.player;
  if (player.getGameMode() === GameMode.creative) return;
  const eq = player.getComponent("minecraft:equippable");
  const item = eq?.getEquipment(EquipmentSlot.Mainhand);
  if (!item || !TOOLS.has(item.typeId)) return;
  const dur = item.getComponent("minecraft:durability");
  if (!dur) return;
  if (dur.damage + 1 >= dur.maxDurability) {
    eq.setEquipment(EquipmentSlot.Mainhand, undefined);
    player.dimension.playSound("random.break", player.location);
  } else {
    dur.damage += 1;
    eq.setEquipment(EquipmentSlot.Mainhand, item);
  }
});

// ---------- Frost Pickaxe: lava next to mined blocks freezes into obsidian ----------
world.afterEvents.playerBreakBlock.subscribe((ev) => {
  const held = ev.player.getComponent("minecraft:equippable")?.getEquipment(EquipmentSlot.Mainhand)?.typeId;
  if (held !== NS + "frost_pickaxe") return;
  const o = ev.block.location;
  for (const [dx, dy, dz] of [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]]) {
    const b = ev.dimension.getBlock({ x: o.x + dx, y: o.y + dy, z: o.z + dz });
    if (b && (b.typeId === "minecraft:lava" || b.typeId === "minecraft:flowing_lava")) b.setType("minecraft:obsidian");
  }
});

world.afterEvents.playerSpawn.subscribe((ev) => {
  if (ev.initialSpawn) {
    ev.player.sendMessage("§5[Ore Portal]§r Build the ore frame and light it with a §dVoid Crystal§r to reach The Hollow Depths.");
  }
});
