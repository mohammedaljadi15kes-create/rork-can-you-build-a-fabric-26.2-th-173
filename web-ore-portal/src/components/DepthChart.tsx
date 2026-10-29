import { useState } from "react";
import { Link } from "react-router-dom";
import { ORES } from "@/data/ores";

const TOP = 64;
const BOTTOM = -64;
const pct = (y: number) => ((TOP - Math.min(TOP, Math.max(BOTTOM, y))) / (TOP - BOTTOM)) * 100;

const overworld = ORES.filter((o) => o.dimension !== "Nether");

export function DepthChart() {
  const [active, setActive] = useState<string | null>(null);
  const activeOre = ORES.find((o) => o.id === active);

  return (
    <section className="panel grid gap-6 p-6 md:grid-cols-[260px_1fr] md:p-8" aria-labelledby="depth-title">
      <div className="flex flex-col gap-3">
        <h2 id="depth-title" className="pixel-heading text-2xl">
          Ore depth chart
        </h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Different ores spawn at different depths. Go deeper to find the rarest materials.
        </p>
        <div className="mt-2 min-h-[72px] rounded-sm border border-border bg-background/60 p-3 text-sm" aria-live="polite">
          {activeOre ? (
            <>
              <p className="font-semibold" style={{ color: activeOre.color }}>
                {activeOre.name}
              </p>
              <p className="text-muted-foreground">{activeOre.spawnText}</p>
            </>
          ) : (
            <p className="text-muted-foreground">Hover or focus a vein to see its range.</p>
          )}
        </div>
        <p className="text-xs text-muted-foreground">
          <span className="text-ore-sunstone">Sunstone</span> spawns in the Nether.{" "}
          <span className="text-ore-void">Void Crystal</span> is a rare single find above bedrock, but clusters in The Hollow Depths.
        </p>
      </div>

      <div className="flex gap-3">
        <div className="relative w-10 shrink-0 text-right text-xs text-muted-foreground" aria-hidden="true">
          {[64, 32, 0, -32, -64].map((y) => (
            <span key={y} className="absolute right-0 -translate-y-1/2" style={{ top: `${pct(y)}%` }}>
              Y {y}
            </span>
          ))}
        </div>
        <div className="relative h-72 flex-1 overflow-hidden rounded-sm border border-border">
          {/* strata */}
          <div className="absolute inset-x-0 top-0 h-[4%] bg-[#4c7a2a]" />
          <div className="absolute inset-x-0 top-[4%] h-[10%] bg-[#5b3f26]" />
          <div className="absolute inset-x-0 top-[14%] h-[36%] bg-[#3a3742]" />
          <div className="absolute inset-x-0 top-[50%] h-[44%] bg-[#24222b]" />
          <div className="absolute inset-x-0 bottom-0 h-[6%] bg-[repeating-linear-gradient(90deg,#111_0_8px,#2a2a2a_8px_16px)]" />
          <div className="absolute inset-x-0 top-1/2 border-t border-dashed border-white/15" />

          <ul className="absolute inset-0 grid px-4" style={{ gridTemplateColumns: `repeat(${overworld.length}, 1fr)` }}>
            {overworld.map((o) => (
              <li key={o.id} className="relative flex justify-center">
                <Link
                  to={`/ores/${o.id}`}
                  onMouseEnter={() => setActive(o.id)}
                  onMouseLeave={() => setActive(null)}
                  onFocus={() => setActive(o.id)}
                  onBlur={() => setActive(null)}
                  aria-label={`${o.name}: ${o.spawnText}`}
                  className="absolute w-8 rounded-sm transition-all duration-200 hover:w-10 focus-visible:w-10 sm:w-10 sm:hover:w-12"
                  style={{
                    top: `${pct(o.yTop)}%`,
                    height: `${pct(o.yBottom) - pct(o.yTop)}%`,
                    background: `repeating-linear-gradient(0deg, ${o.color}cc 0 4px, ${o.color}55 4px 8px)`,
                    boxShadow: `0 0 ${active === o.id ? 28 : 14}px ${o.color}`,
                    opacity: active && active !== o.id ? 0.4 : 1,
                  }}
                />
                <span className="absolute top-[1%] hidden text-[11px] font-medium text-white/80 sm:block">{o.name}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
