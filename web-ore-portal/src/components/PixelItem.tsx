import type { ReactElement } from "react";
import type { ItemKind } from "@/data/ores";

// 10x10 pixel sprites. a = base, b = shade, c = highlight, s = wood, d = wood dark, k = outline, o = obsidian
const SPRITES: Record<ItemKind, string[]> = {
  gem: [
    "..........",
    "...kkkk...",
    "..kccaak..",
    ".kcaaaabk.",
    ".kaaaabbk.",
    "..kaabbk..",
    "...kabk...",
    "....kk....",
    "..........",
    "..........",
  ],
  shard: [
    "......k...",
    ".....kck..",
    "....kcak..",
    "...kcabk..",
    "..kcabk...",
    "..kabbk...",
    ".kabbk....",
    ".kbbk.....",
    "..kk......",
    "..........",
  ],
  raw: [
    "..........",
    "...kkk....",
    "..kcaakk..",
    ".kcaaaabk.",
    ".kaabaabk.",
    ".kaaaabbk.",
    "..kabbbk..",
    "...kkkk...",
    "..........",
    "..........",
  ],
  ingot: [
    "..........",
    "..........",
    "....kkkkk.",
    "...kcccak.",
    "..kccaabk.",
    ".kaaaabbk.",
    ".kbbbbbk..",
    ".kkkkkk...",
    "..........",
    "..........",
  ],
  stick: [
    "..........",
    ".......kk.",
    "......ksk.",
    ".....ksdk.",
    "....ksdk..",
    "...ksdk...",
    "..ksdk....",
    ".kdk......",
    ".kk.......",
    "..........",
  ],
  pickaxe: [
    "..kkkkk...",
    ".kcaaabk..",
    "kakkksbak.",
    "kk...kdkak",
    ".....ksk.k",
    "....ksdk..",
    "...ksdk...",
    "..ksdk....",
    ".kdk......",
    ".kk.......",
  ],
  sword: [
    ".......kk.",
    "......kck.",
    ".....kcak.",
    "....kcak..",
    "...kcak...",
    "k.kcak....",
    "kkcak.....",
    ".ksk......",
    "kdkkk.....",
    "kk........",
  ],
  block: [
    "kkkkkkkkkk",
    "kccaaacaak",
    "kcaaabaabk",
    "kaabaaaabk",
    "kaaaaacaak",
    "kacaabaabk",
    "kaaaaaaabk",
    "kaabaacabk",
    "kabbbbbbbk",
    "kkkkkkkkkk",
  ],
  keystone: [
    "kkkkkkkkkk",
    "kooaooaook",
    "koooooooak",
    "kaookkoook",
    "koockakook",
    "kookabkoak",
    "kaookkoook",
    "koooooooak",
    "kooaooaook",
    "kkkkkkkkkk",
  ],
  helmet: [
    "..........",
    "..kkkkkk..",
    ".kccaaaak.",
    "kcaaaaaabk",
    "kaabbbbabk",
    "kak....kbk",
    "kak....kbk",
    "kkk....kkk",
    "..........",
    "..........",
  ],
  chestplate: [
    ".kkk..kkk.",
    "kcak..kabk",
    "kcaakkaabk",
    "kkcaaaabkk",
    ".kcaaaabk.",
    ".kaaaaabk.",
    ".kaabbabk.",
    ".kaaaaabk.",
    ".kbbbbbbk.",
    ".kkkkkkkk.",
  ],
  leggings: [
    "..........",
    ".kkkkkkkk.",
    ".kcaaaabk.",
    ".kaabbabk.",
    ".kaak.abk.",
    ".kak..kbk.",
    ".kak..kbk.",
    ".kak..kbk.",
    ".kkk..kkk.",
    "..........",
  ],
  boots: [
    "..........",
    "..........",
    "..........",
    ".kkk..kkk.",
    ".kck..kck.",
    ".kak..kak.",
    "kcak..kcak",
    "kabk..kabk",
    "kkkk..kkkk",
    "..........",
  ],
  eye: [
    "..........",
    "...kkkk...",
    "..kbaabk..",
    ".kbaccabk.",
    ".kackkcak.",
    ".kackkcak.",
    ".kbaccabk.",
    "..kbaabk..",
    "...kkkk...",
    "..........",
  ],
  lens: [
    "..........",
    "...kkkk...",
    "..kccaak..",
    ".kcaaaabk.",
    ".kcaccabk.",
    ".kaaccabk.",
    ".kaaaabbk.",
    "..kabbbk..",
    "...kkkk...",
    "..........",
  ],
};

function shade(hex: string, amt: number) {
  const n = parseInt(hex.slice(1), 16);
  const clamp = (v: number) => Math.max(0, Math.min(255, Math.round(v)));
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  const f = (c: number) => (amt >= 0 ? c + (255 - c) * amt : c * (1 + amt));
  return `#${((clamp(f(r)) << 16) | (clamp(f(g)) << 8) | clamp(f(b))).toString(16).padStart(6, "0")}`;
}

interface Props {
  kind: ItemKind;
  color: string;
  size?: number;
  className?: string;
}

export function PixelItem({ kind, color, size = 40, className }: Props) {
  const rows = SPRITES[kind];
  const palette: Record<string, string> = {
    a: color,
    b: shade(color, -0.4),
    c: shade(color, 0.5),
    s: "#9B6A35",
    d: "#5E3D1C",
    k: "#0B0A0F",
    o: "#1E1430",
  };
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 10 10"
      shapeRendering="crispEdges"
      className={className}
      aria-hidden="true"
      style={{ filter: `drop-shadow(0 0 6px ${color}55)` }}
    >
      {rows.flatMap((row, y) =>
        row.split("").map((ch, x) =>
          ch === "." ? null : <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill={palette[ch]} />,
        ),
      )}
    </svg>
  );
}

/** Flat 8x8 ore face texture (stone + ore speckles), deterministic per seed. */
export function OreFace({ color, seed = 1, size = 64, className }: { color: string; seed?: number; size?: number; className?: string }) {
  let s = seed * 9301 + 49297;
  const rand = () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
  const cells: ReactElement[] = [];
  const stones = ["#3a3742", "#2f2c36", "#45414f", "#34313c"];
  for (let y = 0; y < 8; y++) {
    for (let x = 0; x < 8; x++) {
      const r = rand();
      let fill = stones[Math.floor(rand() * stones.length)];
      if (r > 0.72) fill = r > 0.9 ? shade(color, 0.45) : r > 0.8 ? color : shade(color, -0.35);
      cells.push(<rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill={fill} />);
    }
  }
  return (
    <svg width={size} height={size} viewBox="0 0 8 8" shapeRendering="crispEdges" className={className} aria-hidden="true">
      {cells}
      <rect x={0} y={0} width={8} height={0.25} fill="#ffffff" opacity={0.12} />
      <rect x={0} y={7.75} width={8} height={0.25} fill="#000000" opacity={0.4} />
    </svg>
  );
}
