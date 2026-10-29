import { cn } from "@/lib/utils";
import type { Ore } from "@/data/ores";

interface Props {
  ore: Ore;
  size?: number;
  className?: string;
  float?: boolean;
}

/** Isometric ore block image with colored glow and a hover shimmer. Parent should have `group`. */
export function OreBlock({ ore, size = 120, className, float }: Props) {
  return (
    <div className={cn("relative inline-block", float && "animate-float", className)} style={{ width: size, height: size }}>
      <div
        className="absolute inset-[12%] rounded-full blur-2xl opacity-60 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: ore.color }}
        aria-hidden="true"
      />
      <div className="relative h-full w-full">
        <img
          src={ore.image}
          alt={`${ore.blockName} block`}
          className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3"
          loading="lazy"
          draggable={false}
        />
        <span
          className="pointer-events-none absolute inset-0 opacity-0 mix-blend-overlay transition-opacity duration-300 group-hover:opacity-100"
          style={{ WebkitMaskImage: `url(${ore.image})`, maskImage: `url(${ore.image})`, WebkitMaskSize: "contain", maskSize: "contain", WebkitMaskRepeat: "no-repeat", maskRepeat: "no-repeat", WebkitMaskPosition: "center", maskPosition: "center", overflow: "hidden" }}
          aria-hidden="true"
        >
          <span className="absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white to-transparent group-hover:[animation:shimmer_1s_ease-out_infinite]" />
        </span>
      </div>
    </div>
  );
}
