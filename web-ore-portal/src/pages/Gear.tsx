import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Sparkles, Shield, ArrowRight } from "lucide-react";
import { GEAR_ARMORY } from "@/data/assets";
import { GEAR, MYTHRIL_SET_BONUS, type Gear as GearItem, type GearSlot } from "@/data/gear";
import { ITEMS } from "@/data/ores";
import { PixelItem } from "@/components/PixelItem";
import { CraftingGrid } from "@/components/CraftingGrid";
import { DustParticles } from "@/components/DustParticles";
import { cn } from "@/lib/utils";

const FILTERS: (GearSlot | "All")[] = ["All", "Weapon", "Tool", "Armor"];
const ARMOR_IDS = ["mythril_helmet", "mythril_chestplate", "mythril_leggings", "mythril_boots"];

function StatBar({ label, value, max, display, color }: { label: string; value: number; max: number; display: string; color: string }) {
  const pct = Math.round((value / max) * 100);
  return (
    <div className="grid grid-cols-[110px_1fr_48px] items-center gap-3 text-sm">
      <span className="text-muted-foreground">{label}</span>
      <div className="flex h-3 gap-0.5" role="meter" aria-label={label} aria-valuenow={value} aria-valuemin={0} aria-valuemax={max}>
        {Array.from({ length: 10 }, (_, i) => (
          <span
            key={i}
            className="flex-1 transition-colors duration-300"
            style={{ background: i < Math.round(pct / 10) ? color : "#2b2833", boxShadow: i < Math.round(pct / 10) ? `0 0 6px ${color}66` : undefined }}
          />
        ))}
      </div>
      <span className="text-right font-pixel">{display}</span>
    </div>
  );
}

export default function Gear() {
  const [filter, setFilter] = useState<GearSlot | "All">("All");
  const [selectedId, setSelectedId] = useState<string>("void_sword");
  const [equipped, setEquipped] = useState<Set<string>>(new Set(["mythril_helmet", "mythril_chestplate"]));

  const list = useMemo(() => GEAR.filter((g) => filter === "All" || g.slot === filter), [filter]);
  const selected: GearItem = GEAR.find((g) => g.id === selectedId) ?? GEAR[0];
  const fullSet = ARMOR_IDS.every((id) => equipped.has(id));

  const toggleEquip = (id: string) =>
    setEquipped((s) => {
      const n = new Set(s);
      if (n.has(id)) n.delete(id);
      else n.add(id);
      return n;
    });

  return (
    <>
      <section className="relative isolate overflow-hidden border-b border-border">
        <img src={GEAR_ARMORY} alt="" className="absolute inset-0 -z-20 h-full w-full object-cover object-right" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-background via-background/80 to-background/10" />
        <DustParticles count={16} />
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 py-14 sm:px-8 md:py-20">
          <h1 className="pixel-heading text-5xl sm:text-6xl">Gear</h1>
          <p className="max-w-lg text-foreground/85">
            Forge Mythril armor, swing the Voidblade, and craft ore tools built for the trip into The Hollow Depths.
          </p>
          <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Filter gear">
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                role="radio"
                aria-checked={filter === f}
                onClick={() => setFilter(f)}
                className={cn(
                  "bevel rounded-sm border px-4 py-2 text-sm font-medium transition active:translate-y-px",
                  filter === f ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card/80 hover:border-primary/50",
                )}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 py-12 sm:px-8">
        <div className="grid gap-6 lg:grid-cols-[1fr_1.15fr]">
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 content-start" aria-label="Gear list">
            {list.map((g) => {
              const item = ITEMS[g.id];
              const on = g.id === selected.id;
              return (
                <li key={g.id}>
                  <button
                    type="button"
                    onClick={() => setSelectedId(g.id)}
                    aria-pressed={on}
                    className={cn(
                      "panel group flex w-full flex-col items-center gap-2 p-4 text-center transition hover:-translate-y-0.5",
                      on && "border-[var(--c)] shadow-[0_0_24px_-6px_var(--c)]",
                    )}
                    style={{ ["--c" as string]: g.color }}
                  >
                    <span className="slot flex h-16 w-16 items-center justify-center">
                      <PixelItem kind={item.kind} color={item.color} size={44} className="transition-transform group-hover:scale-110" />
                    </span>
                    <span className="text-sm font-semibold leading-tight">{g.name}</span>
                    <span className="text-xs text-muted-foreground">{g.slot}</span>
                  </button>
                </li>
              );
            })}
          </ul>

          <article className="panel flex flex-col gap-5 p-6" aria-live="polite" style={{ boxShadow: `0 0 60px -30px ${selected.color}` }}>
            <div className="flex items-center gap-5">
              <span className="slot flex h-24 w-24 shrink-0 items-center justify-center animate-float">
                <PixelItem kind={ITEMS[selected.id].kind} color={selected.color} size={68} />
              </span>
              <div>
                <p className="text-xs uppercase tracking-wider text-muted-foreground">
                  {selected.set} · {selected.slot}
                </p>
                <h2 className="pixel-heading text-3xl sm:text-4xl" style={{ color: selected.color }}>
                  {selected.name}
                </h2>
              </div>
            </div>
            <div className="rounded-sm border border-border bg-background/50 p-4">
              <p className="flex items-center gap-2 font-semibold">
                <Sparkles className="h-4 w-4" style={{ color: selected.color }} aria-hidden="true" />
                {selected.ability}
              </p>
              <p className="mt-1 text-sm text-foreground/80">{selected.abilityText}</p>
            </div>
            <div className="flex flex-col gap-2.5">
              {selected.stats.map((s) => (
                <StatBar key={s.label} {...s} color={selected.color} />
              ))}
            </div>
            <CraftingGrid recipe={selected.recipe} />
          </article>
        </div>

        <section className="panel grid gap-8 p-6 md:grid-cols-[1fr_1.2fr] md:items-center md:p-8" aria-labelledby="set-title">
          <div className="flex flex-col gap-3">
            <h2 id="set-title" className="pixel-heading text-2xl">
              Mythril set bonus
            </h2>
            <p className="text-sm text-muted-foreground">Tap each armor slot to equip it. Wear all four pieces to unlock the bonus.</p>
            <div
              className={cn(
                "mt-2 rounded-sm border p-4 transition-all duration-500",
                fullSet ? "border-ore-mythril bg-ore-mythril/10 shadow-[0_0_30px_-8px_#3FD9C2]" : "border-border bg-background/50 opacity-70",
              )}
            >
              <p className={cn("flex items-center gap-2 font-semibold", fullSet && "text-ore-mythril")}>
                <Shield className="h-4 w-4" aria-hidden="true" />
                {MYTHRIL_SET_BONUS.name} {fullSet ? "· Active" : `· ${ARMOR_IDS.filter((i) => equipped.has(i)).length}/4`}
              </p>
              <p className="mt-1 text-sm text-foreground/80">{MYTHRIL_SET_BONUS.text}</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {ARMOR_IDS.map((id) => {
              const item = ITEMS[id];
              const on = equipped.has(id);
              return (
                <button
                  key={id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => toggleEquip(id)}
                  className="flex flex-col items-center gap-2 rounded-sm p-2 text-center transition hover:bg-secondary"
                >
                  <span
                    className={cn("slot flex h-20 w-20 items-center justify-center transition", !on && "opacity-40 grayscale")}
                    style={on ? { boxShadow: "inset 2px 2px 0 #14121a, inset -2px -2px 0 #4a4555, 0 0 18px #3FD9C266" } : undefined}
                  >
                    <PixelItem kind={item.kind} color={item.color} size={52} />
                  </span>
                  <span className="text-xs font-medium">{item.name.replace("Mythril ", "")}</span>
                  <span className={cn("text-[11px]", on ? "text-ore-mythril" : "text-muted-foreground")}>{on ? "Equipped" : "Empty"}</span>
                </button>
              );
            })}
          </div>
        </section>

        <div className="flex flex-wrap gap-3">
          <Link to="/ores/mythril" className="group inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
            Where to find Mythril <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
          <Link to="/bestiary" className="group inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
            Know your enemy: the Void Crawler <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </>
  );
}
