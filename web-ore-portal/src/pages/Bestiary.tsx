import { useState } from "react";
import { Link } from "react-router-dom";
import { Heart, Swords, Footprints, MapPin, Moon, Zap, Eye, ShieldAlert, ArrowRight } from "lucide-react";
import { HOLLOW_DEPTHS, VOID_CRAWLER } from "@/data/assets";
import { ITEMS } from "@/data/ores";
import { PixelItem } from "@/components/PixelItem";
import { DustParticles } from "@/components/DustParticles";
import { cn } from "@/lib/utils";

const MAX_HP = 30;

const STATS = [
  { icon: Heart, label: "Health", value: "30 (15 hearts)" },
  { icon: Swords, label: "Attack", value: "6 · applies Darkness 3s" },
  { icon: Footprints, label: "Speed", value: "Fast · blinks every 6s" },
  { icon: MapPin, label: "Spawns", value: "The Hollow Depths, light level 0" },
  { icon: Moon, label: "Behavior", value: "Hostile, hunts in pairs" },
];

const DROPS = [
  { id: "void_silk", chance: "0-2 · 85%" },
  { id: "crawler_eye", chance: "1 · 25%" },
  { id: "void_crystal", chance: "1 · 4% (Looting +2%)" },
];

const TACTICS = [
  { icon: Zap, title: "Watch for the blink", text: "Its eyes flash brighter a second before it teleports behind you. Turn around." },
  { icon: Eye, title: "Light breaks it", text: "Sunstone blocks and Sun Lanterns stop Void Crawlers from spawning within 12 blocks." },
  { icon: ShieldAlert, title: "Bring the right gear", text: "Ruby Swords deal +1 damage. A full Mythril set reduces their damage by 30%." },
];

const WEAPONS = [
  { id: "ruby_sword", name: "Ruby Sword", dmg: 7 },
  { id: "mythril_pickaxe", name: "Mythril Pickaxe", dmg: 5 },
  { id: "void_sword", name: "Voidblade", dmg: 9 },
];

export default function Bestiary() {
  const [hp, setHp] = useState(MAX_HP);
  const [hitKey, setHitKey] = useState(0);
  const [log, setLog] = useState<string>("Pick a weapon and strike.");
  const dead = hp <= 0;

  const strike = (w: (typeof WEAPONS)[number]) => {
    if (dead) return;
    const crit = Math.random() < 0.2;
    const dmg = crit ? Math.round(w.dmg * 1.5) : w.dmg;
    const next = Math.max(0, hp - dmg);
    setHp(next);
    setHitKey((k) => k + 1);
    if (next === 0) {
      const crystal = w.id === "void_sword" || Math.random() < 0.04;
      setLog(`Defeated! Dropped Void Silk${crystal ? " and a Void Crystal" : ""}.`);
    } else if (w.id === "void_sword" && Math.random() < 0.25) {
      setLog(`${crit ? "Critical! " : ""}${dmg} damage — Void Rift knocks it 3 blocks back.`);
    } else {
      setLog(`${crit ? "Critical! " : ""}${w.name} hits for ${dmg}.`);
    }
  };

  const reset = () => {
    setHp(MAX_HP);
    setLog("A new Void Crawler emerges from the dark.");
  };

  const hearts = Math.ceil(hp / 2);

  return (
    <>
      <section className="relative isolate overflow-hidden border-b border-border">
        <img src={HOLLOW_DEPTHS} alt="" className="absolute inset-0 -z-20 h-full w-full object-cover opacity-70" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-background via-background/80 to-background/30" />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-32 bg-gradient-to-t from-background to-transparent" />
        <DustParticles count={20} />
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-12 sm:px-8 md:grid-cols-[1fr_1.2fr] md:py-16">
          <div className="flex flex-col gap-5">
            <p className="text-xs uppercase tracking-widest text-muted-foreground">Bestiary · Hostile mob</p>
            <h1 className="pixel-heading text-5xl sm:text-6xl">Void Crawler</h1>
            <p className="max-w-md text-foreground/85">
              Spider-like shadows that skitter through The Hollow Depths. They blink behind their prey and guard the richest Void Crystal clusters.
            </p>
            <dl className="flex flex-col gap-2">
              {STATS.map(({ icon: Icon, label, value }) => (
                <div key={label} className="panel grid grid-cols-[20px_90px_1fr] items-center gap-3 px-4 py-2.5 text-sm">
                  <Icon className="h-4 w-4 text-ore-void" aria-hidden="true" />
                  <dt className="text-muted-foreground">{label}</dt>
                  <dd className="font-medium">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="relative flex justify-center">
            <div className="absolute inset-[15%] -z-10 rounded-full bg-ore-void/50 blur-3xl animate-glow" aria-hidden="true" />
            <img
              src={VOID_CRAWLER}
              alt="A Void Crawler: a blocky black spider-like creature with glowing violet eyes and cracks"
              className="w-full max-w-xl animate-float drop-shadow-[0_0_30px_rgba(155,77,255,0.45)]"
            />
          </div>
        </div>
      </section>

      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 py-12 sm:px-8">
        <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
          <section className="panel flex flex-col gap-5 p-6" aria-labelledby="sim-title">
            <div className="flex items-baseline justify-between gap-4">
              <h2 id="sim-title" className="pixel-heading text-2xl">
                Combat test
              </h2>
              <span className="font-pixel text-sm text-muted-foreground">
                {hp}/{MAX_HP} HP
              </span>
            </div>
            <div className="flex items-center gap-5">
              <div
                key={hitKey}
                className={cn(
                  "relative h-28 w-40 shrink-0 transition-opacity duration-500",
                  hitKey > 0 && !dead && "animate-in zoom-in-95 duration-150",
                  dead && "opacity-20 grayscale",
                )}
              >
                <img src={VOID_CRAWLER} alt="" className="h-full w-full object-contain" />
                {hitKey > 0 && !dead ? <span className="absolute inset-0 animate-out fade-out duration-300 bg-ore-ruby/40 mix-blend-color" aria-hidden="true" /> : null}
              </div>
              <div className="flex flex-col gap-2">
                <div className="flex flex-wrap gap-0.5" aria-label={`${hearts} of 15 hearts`}>
                  {Array.from({ length: 15 }, (_, i) => (
                    <svg key={i} viewBox="0 0 9 8" width={16} height={14} shapeRendering="crispEdges" aria-hidden="true">
                      <path d="M1 0h2v1h1v1h1V1h1V0h2v1h1v3H8v1H7v1H6v1H5v1H4V7H3V6H2V5H1V4H0V1h1z" fill={i < hearts ? "#9B4DFF" : "#2b2833"} />
                      {i < hearts ? <rect x="1" y="1" width="2" height="1" fill="#D9B8FF" /> : null}
                    </svg>
                  ))}
                </div>
                <p className="text-sm text-foreground/85" aria-live="polite">
                  {log}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {WEAPONS.map((w) => {
                const item = ITEMS[w.id];
                return (
                  <button
                    key={w.id}
                    type="button"
                    disabled={dead}
                    onClick={() => strike(w)}
                    className="bevel inline-flex items-center gap-2 rounded-sm border border-border bg-secondary px-3 py-2 text-sm font-medium transition hover:border-[var(--c)] active:translate-y-px disabled:opacity-40"
                    style={{ ["--c" as string]: item.color }}
                  >
                    <PixelItem kind={item.kind} color={item.color} size={22} />
                    {w.name}
                    <span className="text-xs text-muted-foreground">{w.dmg}</span>
                  </button>
                );
              })}
              {dead || hp < MAX_HP ? (
                <button type="button" onClick={reset} className="rounded-sm bg-primary px-3 py-2 text-sm font-semibold text-white hover:brightness-110">
                  {dead ? "Spawn another" : "Reset"}
                </button>
              ) : null}
            </div>
          </section>

          <section className="panel flex flex-col gap-4 p-6" aria-labelledby="drops-title">
            <h2 id="drops-title" className="pixel-heading text-2xl">
              Drops
            </h2>
            <ul className="flex flex-col gap-2">
              {DROPS.map((d) => {
                const item = ITEMS[d.id];
                return (
                  <li key={d.id} className="flex items-center gap-3 rounded-sm border border-border bg-background/50 p-3">
                    <span className="slot flex h-12 w-12 items-center justify-center">
                      <PixelItem kind={item.kind} color={item.color} size={32} />
                    </span>
                    <div className="flex-1">
                      <p className="font-semibold">{item.name}</p>
                      <p className="text-xs text-muted-foreground">{d.chance}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
            <p className="text-xs text-muted-foreground">Crawler Eyes can be brewed into Potions of Blink (short-range teleport).</p>
          </section>
        </div>

        <section aria-labelledby="tactics-title">
          <h2 id="tactics-title" className="pixel-heading mb-5 text-2xl">
            How to survive
          </h2>
          <div className="grid gap-4 md:grid-cols-3">
            {TACTICS.map(({ icon: Icon, title, text }) => (
              <div key={title} className="panel flex gap-3 p-5">
                <Icon className="mt-0.5 h-6 w-6 shrink-0 text-ore-void" aria-hidden="true" />
                <div>
                  <p className="font-semibold">{title}</p>
                  <p className="text-sm text-muted-foreground">{text}</p>
                </div>
              </div>
            ))}
          </div>
          <Link to="/gear" className="group mt-6 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
            Gear up for the fight <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </section>
      </div>
    </>
  );
}
