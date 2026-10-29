import { ArrowRight } from "lucide-react";
import { ITEMS, type Recipe } from "@/data/ores";
import { PixelItem } from "./PixelItem";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

function Slot({ itemId, big, count }: { itemId: string | null; big?: boolean; count?: number }) {
  const item = itemId ? ITEMS[itemId] : null;
  const box = cn("slot relative flex items-center justify-center", big ? "h-20 w-20" : "h-12 w-12 sm:h-14 sm:w-14");
  if (!item) return <div className={box} aria-hidden="true" />;
  return (
    <Tooltip delayDuration={80}>
      <TooltipTrigger asChild>
        <button type="button" className={cn(box, "cursor-help transition hover:brightness-125 focus-visible:z-10")} aria-label={item.name}>
          <PixelItem kind={item.kind} color={item.color} size={big ? 52 : 34} />
          {count && count > 1 ? (
            <span className="absolute bottom-0.5 right-1 font-pixel text-base text-white [text-shadow:2px_2px_0_#000]">{count}</span>
          ) : null}
        </button>
      </TooltipTrigger>
      <TooltipContent className="rounded-sm border-2 border-[#2a0a5e] bg-[#12051f]/95 px-3 py-2">
        <p className="font-pixel text-sm" style={{ color: item.color === "#0B0A0F" ? "#fff" : item.color }}>
          {item.name}
        </p>
        {item.lore ? <p className="text-xs text-muted-foreground">{item.lore}</p> : null}
      </TooltipContent>
    </Tooltip>
  );
}

export function CraftingGrid({ recipe }: { recipe: Recipe }) {
  const result = ITEMS[recipe.result];
  return (
    <article className="panel flex flex-col gap-4 p-5">
      <h3 className="text-lg font-semibold">{result.name}</h3>
      <div className="flex items-center gap-3 sm:gap-5">
        <div className="grid grid-cols-3 gap-1 rounded-sm bg-[#1b1922] p-1" role="group" aria-label={`Recipe for ${result.name}`}>
          {recipe.grid.map((id, i) => (
            <Slot key={i} itemId={id} />
          ))}
        </div>
        <ArrowRight className="h-6 w-6 shrink-0 text-muted-foreground" aria-hidden="true" />
        <Slot itemId={recipe.result} big count={recipe.count} />
      </div>
      {result.lore ? <p className="text-sm text-muted-foreground">{result.lore}</p> : null}
    </article>
  );
}
