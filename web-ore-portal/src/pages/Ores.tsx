import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Globe, Pickaxe, Layers, ArrowDownToLine, Mountain, SearchX } from "lucide-react";
import { CAVE_HERO } from "@/data/assets";
import { ORES, RARITIES, DIMENSIONS, TOOLS, RARITY_COLOR, type Rarity, type Dimension, type Tool } from "@/data/ores";
import { OreBlock } from "@/components/OreBlock";
import { Checkbox } from "@/components/ui/checkbox";
import { cn } from "@/lib/utils";

type Depth = "any" | "shallow" | "deep";
const DEPTHS: { id: Depth; label: string }[] = [
  { id: "any", label: "Any depth" },
  { id: "shallow", label: "Above Y 0" },
  { id: "deep", label: "Below Y 0" },
];

function toggle<T>(list: T[], v: T) {
  return list.includes(v) ? list.filter((x) => x !== v) : [...list, v];
}

export default function Ores() {
  const [rarity, setRarity] = useState<Rarity | "All">("All");
  const [dims, setDims] = useState<Dimension[]>([]);
  const [tools, setTools] = useState<Tool[]>([]);
  const [depth, setDepth] = useState<Depth>("any");

  const list = useMemo(
    () =>
      ORES.filter((o) => (rarity === "All" ? true : o.rarity === rarity))
        .filter((o) => (dims.length ? dims.includes(o.dimension) : true))
        .filter((o) => (tools.length ? tools.includes(o.tool) : true))
        .filter((o) => {
          if (depth === "any") return true;
          if (o.dimension === "Nether") return false;
          return depth === "shallow" ? o.yTop > 0 : o.yBottom < 0;
        }),
    [rarity, dims, tools, depth],
  );

  const reset = () => {
    setRarity("All");
    setDims([]);
    setTools([]);
    setDepth("any");
  };

  return (
    <>
      <section className="relative isolate overflow-hidden border-b border-border">
        <img src={CAVE_HERO} alt="" className="absolute inset-0 -z-20 h-full w-full object-cover object-right" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-background via-background/80 to-background/20" />
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 py-12 sm:px-8">
          <h1 className="pixel-heading text-5xl sm:text-6xl">The Ores</h1>
          <p className="max-w-xl text-muted-foreground">Discover six unique ores scattered across the Overworld, the Nether and The Hollow Depths.</p>
          <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Filter by rarity">
            {(["All", ...RARITIES] as const).map((r) => {
              const on = rarity === r;
              return (
                <button
                  key={r}
                  type="button"
                  role="radio"
                  aria-checked={on}
                  onClick={() => setRarity(r)}
                  className={cn(
                    "bevel rounded-sm border px-4 py-2 text-sm font-medium transition active:translate-y-px",
                    on ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card/80 hover:border-primary/50",
                  )}
                >
                  {r}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-10 sm:px-8 lg:grid-cols-[260px_1fr]">
        <aside className="panel h-fit space-y-6 p-5" aria-label="Filters">
          <fieldset className="space-y-3">
            <legend className="mb-3 flex items-center gap-2 font-semibold">
              <Globe className="h-4 w-4" aria-hidden="true" /> Dimension
            </legend>
            {DIMENSIONS.map((d) => (
              <label key={d} className="flex cursor-pointer items-center gap-3 text-sm">
                <Checkbox checked={dims.includes(d)} onCheckedChange={() => setDims((v) => toggle(v, d))} />
                {d}
              </label>
            ))}
          </fieldset>
          <div className="h-px bg-border" />
          <fieldset className="space-y-3">
            <legend className="mb-3 flex items-center gap-2 font-semibold">
              <Pickaxe className="h-4 w-4" aria-hidden="true" /> Required tool
            </legend>
            {TOOLS.map((t) => (
              <label key={t} className="flex cursor-pointer items-center gap-3 text-sm">
                <Checkbox checked={tools.includes(t)} onCheckedChange={() => setTools((v) => toggle(v, t))} />
                {t}
              </label>
            ))}
          </fieldset>
          <div className="h-px bg-border" />
          <fieldset>
            <legend className="mb-3 flex items-center gap-2 font-semibold">
              <Layers className="h-4 w-4" aria-hidden="true" /> Depth
            </legend>
            <div className="flex flex-wrap gap-2">
              {DEPTHS.map((d) => (
                <button
                  key={d.id}
                  type="button"
                  aria-pressed={depth === d.id}
                  onClick={() => setDepth(d.id)}
                  className={cn(
                    "rounded-sm border px-2.5 py-1 text-xs transition",
                    depth === d.id ? "border-primary bg-primary/20" : "border-border hover:border-primary/50",
                  )}
                >
                  {d.label}
                </button>
              ))}
            </div>
          </fieldset>
          <button type="button" onClick={reset} className="text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline">
            Reset filters
          </button>
        </aside>

        <section aria-live="polite">
          <p className="mb-3 text-sm text-muted-foreground">
            {list.length} of {ORES.length} ores
          </p>
          {list.length === 0 ? (
            <div className="panel flex flex-col items-center gap-3 p-12 text-center">
              <SearchX className="h-8 w-8 text-muted-foreground" aria-hidden="true" />
              <p className="font-semibold">No ores match those filters</p>
              <button type="button" onClick={reset} className="rounded-sm bg-primary px-4 py-2 text-sm font-semibold">
                Show all ores
              </button>
            </div>
          ) : (
            <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {list.map((o) => (
                <li key={o.id}>
                  <Link
                    to={`/ores/${o.id}`}
                    className="panel group relative flex h-full flex-col gap-4 p-6 transition hover:-translate-y-1 hover:border-[var(--c)] hover:shadow-[0_0_30px_-8px_var(--c)]"
                    style={{ ["--c" as string]: o.color }}
                  >
                    <span
                      className="absolute right-4 top-4 rounded-sm border px-2 py-0.5 text-xs font-medium"
                      style={{ color: RARITY_COLOR[o.rarity], borderColor: `${RARITY_COLOR[o.rarity]}88` }}
                    >
                      {o.rarity}
                    </span>
                    <OreBlock ore={o} size={128} className="mx-auto" />
                    <div className="space-y-2">
                      <h2 className="text-xl font-bold">{o.name}</h2>
                      <p className="flex items-center gap-2 text-sm text-muted-foreground">
                        {o.dimension === "Nether" ? <Mountain className="h-4 w-4" aria-hidden="true" /> : <ArrowDownToLine className="h-4 w-4" aria-hidden="true" />}
                        {o.dimension === "Nether" ? "Nether basalt deltas" : `Y ${o.yTop} to ${o.yBottom}`}
                      </p>
                      <p className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Pickaxe className="h-4 w-4" aria-hidden="true" />
                        {o.tool}
                      </p>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </>
  );
}
