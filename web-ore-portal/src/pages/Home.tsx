import { useRef, useState, type MouseEvent } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Box, DoorOpen } from "lucide-react";
import { CAVE_HERO, PORTAL_FRAME, HOLLOW_DEPTHS } from "@/data/assets";
import { ORES, RARITY_COLOR } from "@/data/ores";
import { OreBlock } from "@/components/OreBlock";
import { DepthChart } from "@/components/DepthChart";
import { DustParticles } from "@/components/DustParticles";

export default function Home() {
  const heroRef = useRef<HTMLElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const onMove = (e: MouseEvent) => {
    const r = heroRef.current?.getBoundingClientRect();
    if (!r) return;
    setTilt({ x: (e.clientX - r.left) / r.width - 0.5, y: (e.clientY - r.top) / r.height - 0.5 });
  };

  return (
    <>
      <section
        ref={heroRef}
        onMouseMove={onMove}
        onMouseLeave={() => setTilt({ x: 0, y: 0 })}
        className="relative isolate overflow-hidden border-b border-border"
      >
        <img
          src={CAVE_HERO}
          alt=""
          className="absolute inset-0 -z-20 h-full w-full scale-110 object-cover transition-transform duration-500 ease-out"
          style={{ transform: `scale(1.1) translate(${tilt.x * -14}px, ${tilt.y * -10}px)` }}
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-background via-background/70 to-background/10" />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-32 bg-gradient-to-t from-background to-transparent" />
        <DustParticles />

        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 pb-16 pt-14 sm:px-8 md:grid-cols-[1.2fr_1fr] md:pb-24 md:pt-24">
          <div className="flex flex-col gap-6">
            <span className="w-fit rounded-sm border border-primary/40 bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary-foreground/90">
              Fabric mod concept · Minecraft 26.2
            </span>
            <h1 className="pixel-heading text-6xl leading-[0.9] sm:text-7xl lg:text-8xl">Ore Portal</h1>
            <p className="max-w-lg text-lg text-foreground/85 sm:text-xl">Six new ores. One portal. A world beneath the world.</p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/ores"
                className="bevel group inline-flex items-center gap-2 rounded-sm bg-primary px-5 py-3 font-semibold text-primary-foreground transition hover:brightness-110 active:translate-y-px"
              >
                <Box className="h-5 w-5" aria-hidden="true" />
                Explore the ores
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
              <Link
                to="/portal"
                className="bevel group inline-flex items-center gap-2 rounded-sm border border-border bg-card/80 px-5 py-3 font-semibold transition hover:border-primary/60 active:translate-y-px"
              >
                <DoorOpen className="h-5 w-5" aria-hidden="true" />
                Build the portal
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="relative mx-auto w-56 sm:w-64 md:w-72" style={{ perspective: 900 }}>
            <div className="absolute inset-[10%] -z-10 rounded-full bg-ore-void blur-3xl animate-glow" aria-hidden="true" />
            <img
              src={PORTAL_FRAME}
              alt="An Ore Portal: a frame of ruby, sapphire, frost, sunstone and mythril blocks around a swirling violet vortex"
              className="w-full drop-shadow-[0_0_40px_rgba(155,77,255,0.55)] transition-transform duration-300 ease-out"
              style={{ transform: `rotateY(${tilt.x * 18}deg) rotateX(${tilt.y * -12}deg)` }}
            />
          </div>
        </div>
      </section>

      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 py-12 sm:px-8">
        <section aria-labelledby="ores-title">
          <div className="mb-5 flex items-end justify-between gap-4">
            <h2 id="ores-title" className="pixel-heading text-2xl">
              The six ores
            </h2>
            <Link to="/ores" className="text-sm text-muted-foreground hover:text-foreground">
              View all <ArrowRight className="inline h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {ORES.map((o) => (
              <li key={o.id}>
                <Link
                  to={`/ores/${o.id}`}
                  className="panel group flex flex-col items-center gap-2 p-4 text-center transition hover:-translate-y-1 hover:border-[var(--c)]"
                  style={{ ["--c" as string]: o.color }}
                >
                  <OreBlock ore={o} size={104} />
                  <span className="font-semibold">{o.name}</span>
                  <span className="text-sm" style={{ color: RARITY_COLOR[o.rarity] }}>
                    {o.rarity}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <DepthChart />

        <section className="relative isolate overflow-hidden rounded-sm border border-border" aria-labelledby="teaser-title">
          <img src={HOLLOW_DEPTHS} alt="" className="absolute inset-0 -z-10 h-full w-full object-cover" loading="lazy" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-background via-background/75 to-transparent" />
          <div className="flex max-w-xl flex-col gap-4 p-8 md:p-12">
            <h2 id="teaser-title" className="pixel-heading text-3xl">
              The Hollow Depths
            </h2>
            <p className="text-foreground/85">
              Light the portal with a Void Crystal and step into a vast violet cavern where rare ore clusters grow everywhere — and Void Crawlers guard them.
            </p>
            <Link to="/portal" className="bevel inline-flex w-fit items-center gap-2 rounded-sm bg-primary px-5 py-3 font-semibold transition hover:brightness-110">
              Read the portal guide <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
