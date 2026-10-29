import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Check, Lock, Plus, RotateCcw, Sparkles, Flame, Skull, Gem, Loader } from "lucide-react";
import { toast } from "sonner";
import { CAVE_HERO, HOLLOW_DEPTHS } from "@/data/assets";
import { ORES, type OreId } from "@/data/ores";
import { OreBlock } from "@/components/OreBlock";
import { OreFace } from "@/components/PixelItem";
import { DustParticles } from "@/components/DustParticles";
import { cn } from "@/lib/utils";

const COLS = 4;
const ROWS = 6;
const oreById = (id: OreId) => ORES.find((o) => o.id === id)!;

/** Frame layout: row-major, null = portal interior */
const LAYOUT: (OreId | null)[][] = [
  ["sunstone", "mythril", "mythril", "sunstone"],
  ["frost", null, null, "frost"],
  ["sapphire", null, null, "sapphire"],
  ["frost", null, null, "frost"],
  ["sapphire", null, null, "sapphire"],
  ["ruby", "ruby", "ruby", "ruby"],
];

const key = (r: number, c: number) => `${r}-${c}`;
const cellsWhere = (pred: (r: number, c: number) => boolean) => {
  const out: string[] = [];
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) if (LAYOUT[r][c] && pred(r, c)) out.push(key(r, c));
  return out;
};

const STEPS: { title: string; ores: OreId[]; cells: string[] }[] = [
  { title: "Place 4 Ruby blocks as the base", ores: ["ruby"], cells: cellsWhere((r) => r === 5) },
  { title: "Stack Sapphire and Frost blocks for the pillars", ores: ["sapphire", "frost"], cells: cellsWhere((r) => r >= 1 && r <= 4) },
  { title: "Cap with Sunstone and Mythril", ores: ["sunstone", "mythril"], cells: cellsWhere((r) => r === 0) },
  { title: "Light with a Void Crystal", ores: ["void"], cells: [] },
];

const MATERIALS: { id: OreId; count: number; label: string }[] = [
  { id: "ruby", count: 4, label: "Block of Ruby" },
  { id: "sapphire", count: 4, label: "Block of Sapphire" },
  { id: "frost", count: 4, label: "Block of Frost" },
  { id: "sunstone", count: 2, label: "Block of Sunstone" },
  { id: "mythril", count: 2, label: "Block of Mythril" },
  { id: "void", count: 1, label: "Void Crystal (ignite)" },
];

function Swirl({ lit }: { lit: boolean }) {
  return (
    <div className={cn("relative h-full w-full overflow-hidden transition-all duration-700", lit ? "bg-[#3a0d7a]" : "bg-black/50")}>
      {lit ? (
        <>
          <div
            className="absolute -inset-1/2 [animation:portal-swirl_6s_linear_infinite]"
            style={{
              background:
                "conic-gradient(from 0deg, #9B4DFF, #5a17c9, #d58cff, #6a1fe0, #b26bff, #4b0fb0, #9B4DFF)",
            }}
          />
          <div
            className="absolute -inset-1/2 opacity-70 mix-blend-screen [animation:portal-swirl_10s_linear_infinite_reverse]"
            style={{ background: "repeating-conic-gradient(from 0deg, transparent 0 12deg, #e4c4ff55 12deg 18deg)" }}
          />
          <div className="absolute inset-0 bg-[radial-gradient(circle,#f3e6ff_0%,transparent_35%)] opacity-60" />
          {/* pixel grid overlay */}
          <div className="absolute inset-0 bg-[linear-gradient(#00000033_1px,transparent_1px),linear-gradient(90deg,#00000033_1px,transparent_1px)] bg-[size:8px_8px]" />
        </>
      ) : (
        <div className="absolute inset-2 border border-dashed border-white/10" />
      )}
    </div>
  );
}

export default function PortalGuide() {
  const [placed, setPlaced] = useState<Set<string>>(new Set());
  const [lit, setLit] = useState(false);

  const current = useMemo(() => {
    const i = STEPS.findIndex((s) => s.cells.some((c) => !placed.has(c)));
    if (i !== -1) return i;
    return lit ? 4 : 3;
  }, [placed, lit]);

  const place = (cells: string[]) => setPlaced((p) => new Set([...p, ...cells]));

  const ignite = () => {
    setLit(true);
    toast("Portal ignited", { description: "The way to The Hollow Depths is open." });
  };

  const reset = () => {
    setPlaced(new Set());
    setLit(false);
  };

  const advance = () => {
    if (current < 3) place(STEPS[current].cells);
    else if (current === 3) ignite();
  };

  const placedCount = placed.size;
  const totalFrame = STEPS.reduce((n, s) => n + s.cells.length, 0);

  return (
    <>
      <section className="relative isolate overflow-hidden border-b border-border">
        <img src={CAVE_HERO} alt="" className="absolute inset-0 -z-20 h-full w-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-background via-background/85 to-background/40" />
        <DustParticles count={18} />
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-8 lg:grid-cols-[1.1fr_1fr]">
          <div className="flex flex-col gap-5">
            <h1 className="pixel-heading text-5xl sm:text-6xl">Portal Guide</h1>
            <p className="text-muted-foreground">Follow these steps to build a portal to The Hollow Depths. Tap a glowing slot to place a block, or place a whole step at once.</p>

            <ol className="flex flex-col gap-3">
              {STEPS.map((s, i) => {
                const done = i < current;
                const active = i === current;
                const locked = i > current;
                return (
                  <li key={s.title} className="flex items-stretch gap-3">
                    <span
                      className={cn(
                        "mt-3 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 font-pixel text-lg",
                        active ? "border-primary bg-primary text-white" : done ? "border-primary/60 text-foreground" : "border-border text-muted-foreground",
                      )}
                      aria-hidden="true"
                    >
                      {i + 1}
                    </span>
                    <div
                      className={cn(
                        "panel flex flex-1 items-center gap-3 px-4 py-3 transition",
                        active && "border-primary bg-primary/10 shadow-[0_0_24px_-6px_hsl(266_100%_65%/0.6)]",
                        locked && "opacity-55",
                      )}
                    >
                      <div className="flex shrink-0 -space-x-2">
                        {s.ores.map((id) => (
                          <OreBlock key={id} ore={oreById(id)} size={40} />
                        ))}
                      </div>
                      <span className={cn("flex-1 text-sm sm:text-base", locked && "text-muted-foreground")}>
                        <span className="sr-only">Step {i + 1}: </span>
                        {s.title}
                      </span>
                      {done ? (
                        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/25" aria-label="Done">
                          <Check className="h-4 w-4" />
                        </span>
                      ) : active ? (
                        <button
                          type="button"
                          onClick={advance}
                          className="bevel shrink-0 rounded-sm bg-primary px-3 py-1.5 text-xs font-semibold text-white transition hover:brightness-110 active:translate-y-px"
                        >
                          {i === 3 ? "Ignite" : "Place all"}
                        </button>
                      ) : (
                        <Lock className="h-4 w-4 text-muted-foreground" aria-label="Locked" />
                      )}
                    </div>
                  </li>
                );
              })}
            </ol>

            <div className="flex flex-wrap items-center gap-4">
              <p className="text-sm text-muted-foreground" aria-live="polite">
                {current < 4 ? `Step ${current + 1} of 4 · ${placedCount}/${totalFrame} blocks placed` : "Portal complete — step through!"}
              </p>
              <button type="button" onClick={reset} className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
                <RotateCcw className="h-4 w-4" aria-hidden="true" /> Reset
              </button>
            </div>
          </div>

          <div className="flex flex-col items-center justify-center gap-4">
            <div className="relative">
              <div
                className={cn("absolute inset-0 -z-10 rounded-full blur-3xl transition-opacity duration-700", lit ? "bg-ore-void opacity-70 animate-glow" : "opacity-0")}
                aria-hidden="true"
              />
              <div
                className="grid gap-0.5"
                style={{ gridTemplateColumns: `repeat(${COLS}, minmax(0, 1fr))`, gridTemplateRows: `repeat(${ROWS}, minmax(0, 1fr))` }}
                role="grid"
                aria-label="Portal frame builder"
              >
                {LAYOUT.flatMap((row, r) =>
                  row.map((oreId, c) => {
                    if (!oreId) {
                      if (r === 1 && c === 1) {
                        return (
                          <div key={key(r, c)} style={{ gridColumn: "2 / 4", gridRow: "2 / 6" }}>
                            <Swirl lit={lit} />
                          </div>
                        );
                      }
                      return null;
                    }
                    const k = key(r, c);
                    const ore = oreById(oreId);
                    const isPlaced = placed.has(k);
                    const placeable = current < 3 && STEPS[current].cells.includes(k);
                    const pos = { gridRow: r + 1, gridColumn: c + 1 };
                    return isPlaced ? (
                      <div key={k} className="relative h-14 w-14 sm:h-[4.5rem] sm:w-[4.5rem] animate-in zoom-in-50 duration-200" role="gridcell" aria-label={`${ore.name} block`} style={pos}>
                        <OreFace color={ore.color} seed={r * 7 + c * 3 + 1} size={72} className="h-full w-full" />
                        <div className="pointer-events-none absolute inset-0" style={{ boxShadow: `inset 0 0 12px ${ore.color}66, 0 0 14px ${ore.color}55` }} />
                      </div>
                    ) : (
                      <button
                        key={k}
                        type="button"
                        role="gridcell"
                        disabled={!placeable}
                        onClick={() => place([k])}
                        aria-label={placeable ? `Place ${ore.name} block` : `Empty slot for ${ore.name}`}
                        className={cn(
                          "flex h-14 w-14 items-center justify-center rounded-[2px] border-2 border-dashed transition sm:h-[4.5rem] sm:w-[4.5rem]",
                          placeable ? "cursor-pointer hover:bg-white/5 animate-glow" : "border-white/10",
                        )}
                        style={placeable ? { ...pos, borderColor: ore.color, color: ore.color } : pos}
                      >
                        {placeable ? <Plus className="h-6 w-6" aria-hidden="true" /> : null}
                      </button>
                    );
                  }),
                )}
              </div>
            </div>
            {current === 3 ? (
              <button
                type="button"
                onClick={ignite}
                className="bevel inline-flex items-center gap-2 rounded-sm bg-primary px-5 py-3 font-semibold text-white transition hover:brightness-110 active:translate-y-px"
              >
                <Sparkles className="h-5 w-5" aria-hidden="true" /> Ignite with Void Crystal
              </button>
            ) : current === 4 ? (
              <p className="flex items-center gap-2 font-pixel text-lg text-ore-void">
                <Loader className="h-5 w-5 [animation:portal-swirl_2s_linear_infinite]" aria-hidden="true" /> Portal active
              </p>
            ) : null}
          </div>
        </div>
      </section>

      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 py-12 sm:px-8">
        <section className="panel p-6" aria-labelledby="materials-title">
          <h2 id="materials-title" className="pixel-heading text-2xl">
            Materials needed
          </h2>
          <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {MATERIALS.map((m) => {
              const ore = oreById(m.id);
              return (
                <li key={m.id}>
                  <Link to={`/ores/${m.id}`} className="group flex flex-col items-center gap-1 rounded-sm p-3 text-center transition hover:bg-secondary">
                    <OreBlock ore={ore} size={64} />
                    <span className="font-pixel text-xl" style={{ color: ore.color }}>
                      ×{m.count}
                    </span>
                    <span className="text-xs text-muted-foreground">{m.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>

        <section className="relative isolate overflow-hidden rounded-sm border border-border" aria-labelledby="depths-title">
          <img src={HOLLOW_DEPTHS} alt="The Hollow Depths: a vast violet cavern with floating islands and a distant spire" className="absolute inset-0 -z-10 h-full w-full object-cover" loading="lazy" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-background/95 via-background/60 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-gradient-to-t from-background to-transparent" />
          <div className="flex flex-col gap-4 p-8 md:p-12">
            <h2 id="depths-title" className="pixel-heading text-4xl sm:text-5xl">
              The Hollow Depths
            </h2>
            <p className="max-w-md text-foreground/85">A vast, otherworldly dimension filled with rare materials and unknown dangers.</p>
            <div className="mt-24 grid gap-4 sm:grid-cols-3">
              {[
                { icon: Gem, title: "Rare ore clusters everywhere", text: "Every ore from the Overworld and Nether grows here in dense clusters." },
                { icon: Skull, title: "Danger: Void Crawlers", text: "Spider-like shadows that teleport behind you. Ruby weapons deal bonus damage." },
                { icon: Flame, title: "Loot: Void Crystal", text: "The only place Void Crystal spawns in clusters. Bring a Netherite pickaxe." },
              ].map(({ icon: Icon, title, text }) => (
                <div key={title} className="flex gap-3 rounded-sm border border-white/10 bg-background/70 p-4 backdrop-blur-sm">
                  <Icon className="mt-0.5 h-6 w-6 shrink-0 text-ore-void" aria-hidden="true" />
                  <div>
                    <p className="font-semibold">{title}</p>
                    <p className="text-sm text-muted-foreground">{text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
