import { Link, useParams } from "react-router-dom";
import { ArrowLeft, MapPin, Boxes, Pickaxe, PackageOpen, Trees, DoorOpen } from "lucide-react";
import { CAVE_HERO } from "@/data/assets";
import { ITEMS, ORES, RARITY_COLOR, getOre } from "@/data/ores";
import { OreBlock } from "@/components/OreBlock";
import { CraftingGrid } from "@/components/CraftingGrid";
import { PixelItem } from "@/components/PixelItem";
import NotFound from "./NotFound";

export default function OreDetail() {
  const { id } = useParams();
  const ore = getOre(id);
  if (!ore) return <NotFound />;

  const drop = ITEMS[ore.dropItem];
  const rows = [
    { icon: MapPin, label: "Spawns", value: ore.spawnText },
    { icon: Trees, label: "Biome", value: ore.biome },
    { icon: Boxes, label: "Vein size", value: ore.veinSize },
    { icon: Pickaxe, label: "Mine with", value: ore.tool },
    { icon: PackageOpen, label: "Drops", value: ore.drop, item: drop },
    { icon: DoorOpen, label: "Portal role", value: ore.portalRole },
  ];
  const related = ore.related.map((r) => ORES.find((o) => o.id === r)!).filter(Boolean);

  return (
    <>
      <section className="relative isolate overflow-hidden border-b border-border">
        <img src={CAVE_HERO} alt="" className="absolute inset-0 -z-20 h-full w-full object-cover opacity-50" />
        <div className="absolute inset-0 -z-10" style={{ background: `radial-gradient(600px 400px at 25% 50%, ${ore.color}33, transparent 70%), linear-gradient(90deg, hsl(252 16% 6% / 0.6), hsl(252 16% 6% / 0.85))` }} />
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-8">
          <Link to="/ores" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to Ores
          </Link>
          <div className="mt-6 grid items-center gap-10 md:grid-cols-[1fr_1.2fr]">
            <div className="group flex justify-center">
              <OreBlock ore={ore} size={300} float />
            </div>
            <div className="flex flex-col gap-4">
              <div>
                <h1 className="pixel-heading text-5xl sm:text-6xl">{ore.blockName}</h1>
                <p className="mt-1 text-xl font-semibold" style={{ color: RARITY_COLOR[ore.rarity] }}>
                  {ore.rarity}
                </p>
              </div>
              <p className="max-w-xl text-foreground/85">{ore.description}</p>
              <dl className="flex flex-col gap-2">
                {rows.map(({ icon: Icon, label, value, item }) => (
                  <div key={label} className="panel grid grid-cols-[24px_110px_1fr] items-center gap-3 px-4 py-2.5 text-sm sm:grid-cols-[24px_140px_1fr]">
                    <Icon className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                    <dt className="text-muted-foreground">{label}:</dt>
                    <dd className="flex items-center gap-2 font-medium">
                      {item ? <PixelItem kind={item.kind} color={item.color} size={22} /> : null}
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 py-12 sm:px-8">
        <section aria-labelledby="recipes-title">
          <h2 id="recipes-title" className="pixel-heading text-2xl">
            Crafting recipes
          </h2>
          <p className="mb-5 mt-1 text-sm text-muted-foreground">Turn {ore.name} into powerful items. Hover any slot to inspect it.</p>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {ore.recipes.map((r) => (
              <CraftingGrid key={r.result} recipe={r} />
            ))}
          </div>
        </section>

        <section className="panel grid gap-6 p-6 md:grid-cols-[1fr_2fr] md:items-center" aria-labelledby="related-title">
          <div>
            <h2 id="related-title" className="pixel-heading text-2xl">
              Related ores
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Used in the portal frame alongside {related.map((r) => r.name).join(" and ")}.
            </p>
          </div>
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {related.map((r) => (
              <li key={r.id}>
                <Link to={`/ores/${r.id}`} className="group flex items-center gap-3 rounded-sm p-2 transition hover:bg-secondary">
                  <OreBlock ore={r} size={64} />
                  <span>
                    <span className="block font-semibold">{r.name}</span>
                    <span className="text-sm" style={{ color: RARITY_COLOR[r.rarity] }}>
                      {r.rarity}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
