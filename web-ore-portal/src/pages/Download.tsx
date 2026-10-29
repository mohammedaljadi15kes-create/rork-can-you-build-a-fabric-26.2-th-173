import { useEffect, useState, type FormEvent } from "react";
import { Download as DownloadIcon, Bell, CheckCircle2, Package, Cpu, Puzzle, ExternalLink, CalendarClock, Timer, Sparkles, Smartphone, Info } from "lucide-react";
import { toast } from "sonner";
import { PORTAL_FRAME } from "@/data/assets";
import { Input } from "@/components/ui/input";

// Paste the mod's CurseForge project page URL here. Until then the button opens a CurseForge search for the mod.
const CURSEFORGE_URL = "";
const IS_LIVE = CURSEFORGE_URL.length > 0;
const DOWNLOAD_URL = IS_LIVE ? CURSEFORGE_URL : "https://www.curseforge.com/minecraft/search?search=ore+portal";

const RELEASE_STAGES = [
  { label: "Concept", done: true },
  { label: "In development", done: true },
  { label: "Alpha testing", done: false },
  { label: "CurseForge release", done: false },
];

const REQUIREMENTS = [
  { icon: Cpu, label: "Minecraft", value: "Java Edition 26.2" },
  { icon: Puzzle, label: "Fabric Loader", value: "0.17 or newer" },
  { icon: Package, label: "Fabric API", value: "Latest for 26.2" },
];

const CHANGELOG = [
  {
    version: "0.3.0-alpha",
    date: "Planned · launch on CurseForge",
    items: ["The Hollow Depths dimension with floating islands", "Void Crawler mob and Voidblade", "Portal Keystone to stabilise portals"],
  },
  {
    version: "0.2.0-alpha",
    date: "In design",
    items: ["Ore Portal frame detection and ignition", "Sunstone ore in Nether basalt deltas", "Sapphire Lens ore-vision"],
  },
  {
    version: "0.1.0-alpha",
    date: "Concept",
    items: ["Ruby, Sapphire, Frost and Mythril ore generation", "Ore blocks, gems and Mythril tools", "First textures and recipes"],
  },
];

const INSTALL = [
  "Install Fabric Loader for Minecraft 26.2.",
  "Drop Fabric API and the Ore Portal .jar into your mods folder.",
  "Launch the Fabric profile and start mining below Y 10.",
];

const COUNTDOWN_SECONDS = 10;

const BEDROCK_FILE = "/downloads/ore-portal-0.1.0.mcaddon";

const BEDROCK_INCLUDES = [
  "All six ores with world generation (Sunstone in the Nether)",
  "Working ore portal: build the 4x6 frame, light it with a Void Crystal",
  "The Hollow Depths floating island with a return portal",
  "Void Crawler mob, Mythril armor, Voidblade, Ruby Sword, Frost and Mythril pickaxes",
];

const BEDROCK_STEPS = [
  "Download the .mcaddon file on the device that runs Minecraft.",
  "Open it. Minecraft imports both packs on its own.",
  "Create a world, then turn on Ore Portal under Behavior Packs. The textures turn on with it.",
];

export default function Download() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(COUNTDOWN_SECONDS);

  useEffect(() => {
    if (IS_LIVE || secondsLeft <= 0) return;
    const t = setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [secondsLeft]);

  const launched = IS_LIVE || secondsLeft <= 0;

  useEffect(() => {
    if (!IS_LIVE && secondsLeft === 0) {
      toast.success("Ore Portal is live!", { description: "The portal is open. Download it on CurseForge." });
    }
  }, [secondsLeft]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      toast.error("Enter a valid email address");
      return;
    }
    setDone(true);
    toast.success("You're on the list", { description: launched ? "We'll let you know when updates drop." : "We'll email you the day Ore Portal launches on CurseForge." });
  };

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 py-12 sm:px-8">
      <section className="panel relative grid items-center gap-8 overflow-hidden p-8 md:grid-cols-[1.4fr_1fr] md:p-12">
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-ore-void/30 blur-3xl" aria-hidden="true" />
        {launched ? (
          <div className="pointer-events-none absolute inset-0 animate-out fade-out bg-ore-void/25 duration-1000 fill-mode-forwards" aria-hidden="true" />
        ) : null}
        <div className="relative flex flex-col gap-5">
          {launched ? (
            <span className="inline-flex w-fit items-center gap-1.5 rounded-sm border border-ore-mythril/50 bg-ore-mythril/10 px-2 py-0.5 text-xs font-medium text-ore-mythril shadow-[0_0_14px_-4px_#3FD9C2] animate-in zoom-in-90 fade-in duration-500">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" /> Available now
            </span>
          ) : (
            <span className="inline-flex w-fit items-center gap-1.5 rounded-sm border border-ore-sunstone/50 px-2 py-0.5 text-xs font-medium text-ore-sunstone">
              <CalendarClock className="h-3.5 w-3.5" aria-hidden="true" /> Planned release
            </span>
          )}
          <h1 className="pixel-heading text-5xl sm:text-6xl">Download</h1>
          <p className="max-w-lg text-foreground/85">
            {launched
              ? "Ore Portal is out for Fabric on Minecraft 26.2. Grab it on CurseForge, and join the list to hear about new updates."
              : "Ore Portal is planned for public release on CurseForge for Fabric on Minecraft 26.2. Join the list and we'll email you the day it goes live."}
          </p>
          <div className="flex flex-wrap gap-3">
            {launched ? (
              <a
                href={DOWNLOAD_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="bevel group inline-flex items-center gap-2 rounded-sm bg-[#F16436] px-5 py-3 font-semibold text-white shadow-[0_0_30px_-8px_#F16436] transition hover:brightness-110 active:translate-y-px animate-in zoom-in-95 fade-in duration-500"
              >
                <DownloadIcon className="h-5 w-5 transition-transform group-hover:translate-y-0.5" aria-hidden="true" />
                Download on CurseForge
                <ExternalLink className="h-4 w-4 opacity-80" aria-hidden="true" />
              </a>
            ) : (
              <button type="button" disabled className="inline-flex cursor-not-allowed items-center gap-2 rounded-sm border border-[#F16436]/40 bg-[#F16436]/10 px-5 py-3 font-semibold text-[#F16436]/80">
                <DownloadIcon className="h-5 w-5" aria-hidden="true" /> Coming to CurseForge
              </button>
            )}
          </div>
          {!launched ? (
            <ol className="flex max-w-md items-center gap-1" aria-label="Release progress">
              {RELEASE_STAGES.map((s, i) => {
                const current = s.done === false && (i === 0 || RELEASE_STAGES[i - 1].done);
                return (
                  <li key={s.label} className="flex flex-1 flex-col gap-1.5">
                    <span
                      className={`h-2 ${s.done ? "bg-ore-mythril shadow-[0_0_8px_#3FD9C2aa]" : current ? "animate-glow bg-ore-sunstone" : "bg-border"}`}
                      aria-hidden="true"
                    />
                    <span className={`text-[11px] leading-tight ${s.done ? "text-foreground/80" : current ? "text-ore-sunstone" : "text-muted-foreground"}`}>
                      {s.label}
                      <span className="sr-only">{s.done ? " (done)" : current ? " (current)" : " (upcoming)"}</span>
                    </span>
                  </li>
                );
              })}
            </ol>
          ) : null}
          {!launched ? (
            <div className="flex max-w-md flex-col gap-2">
              <p className="flex items-center gap-3" aria-live="off">
                <Timer className="h-4 w-4 text-ore-void" aria-hidden="true" />
                <span key={secondsLeft} className="font-pixel text-3xl text-ore-void drop-shadow-[0_0_12px_rgba(155,77,255,0.6)] animate-in zoom-in-125 fade-in duration-300">
                  {secondsLeft}
                </span>
                <span className="text-xs text-muted-foreground">until the portal opens…</span>
              </p>
              <div className="h-2 w-full overflow-hidden rounded-sm bg-border" aria-hidden="true">
                <div
                  className="h-full bg-ore-void shadow-[0_0_10px_#9B4DFF] transition-[width] duration-1000 ease-linear"
                  style={{ width: `${(secondsLeft / COUNTDOWN_SECONDS) * 100}%` }}
                />
              </div>
              <span className="sr-only" aria-live="polite">
                {`${secondsLeft} seconds until launch`}
              </span>
            </div>
          ) : null}
          {done ? (
            <p className="flex items-center gap-2 text-sm text-ore-mythril">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" /> Subscribed as {email}
            </p>
          ) : (
            <form onSubmit={submit} className="flex max-w-md flex-col gap-2 sm:flex-row">
              <label htmlFor="email" className="sr-only">
                Email address
              </label>
              <Input id="email" type="email" placeholder="steve@example.com" value={email} onChange={(e) => setEmail(e.target.value)} className="h-12 rounded-sm bg-background/70" />
              <button type="submit" className="bevel inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-sm bg-primary px-5 font-semibold text-white transition hover:brightness-110 active:translate-y-px">
                <Bell className="h-4 w-4" aria-hidden="true" /> Notify me
              </button>
            </form>
          )}
        </div>
        <img src={PORTAL_FRAME} alt="" className="relative mx-auto w-40 animate-float drop-shadow-[0_0_40px_rgba(155,77,255,0.5)] md:w-52" />
      </section>

      <section className="panel relative grid gap-8 overflow-hidden p-6 md:grid-cols-[1.2fr_1fr] md:p-8" aria-labelledby="bedrock-title">
        <div className="absolute -left-16 -bottom-20 h-60 w-60 rounded-full bg-ore-mythril/15 blur-3xl" aria-hidden="true" />
        <div className="relative flex flex-col gap-4">
          <span className="inline-flex w-fit items-center gap-1.5 rounded-sm border border-ore-mythril/50 bg-ore-mythril/10 px-2 py-0.5 text-xs font-medium text-ore-mythril">
            <Smartphone className="h-3.5 w-3.5" aria-hidden="true" /> Bedrock Edition · v0.1.0
          </span>
          <h2 id="bedrock-title" className="pixel-heading text-3xl sm:text-4xl">
            Play it now on Bedrock
          </h2>
          <p className="max-w-lg text-foreground/85">
            A Bedrock add-on for phones, Windows and consoles that support add-ons. Requires Minecraft Bedrock 1.21.50 or newer. No experimental toggles needed.
          </p>
          <ul className="flex flex-col gap-1.5 text-sm text-foreground/80">
            {BEDROCK_INCLUDES.map((it) => (
              <li key={it} className="flex gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-ore-mythril" aria-hidden="true" />
                {it}
              </li>
            ))}
          </ul>
          <a
            href={BEDROCK_FILE}
            download
            className="bevel group inline-flex w-fit items-center gap-2 rounded-sm bg-ore-mythril px-5 py-3 font-semibold text-background shadow-[0_0_30px_-8px_#3FD9C2] transition hover:brightness-110 active:translate-y-px"
          >
            <DownloadIcon className="h-5 w-5 transition-transform group-hover:translate-y-0.5" aria-hidden="true" />
            Download for Bedrock (.mcaddon)
          </a>
        </div>
        <div className="relative flex flex-col gap-4">
          <h3 className="font-semibold">How to install</h3>
          <ol className="flex flex-col gap-2">
            {BEDROCK_STEPS.map((s, i) => (
              <li key={s} className="flex gap-3 text-sm">
                <span className="slot flex h-6 w-6 shrink-0 items-center justify-center font-pixel text-xs">{i + 1}</span>
                <span className="text-foreground/85">{s}</span>
              </li>
            ))}
          </ol>
          <p className="flex gap-2 rounded-sm border border-border bg-background/50 p-3 text-xs text-muted-foreground">
            <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            Bedrock add-ons can't add new dimensions, so here The Hollow Depths is a floating island far out in The End. The portal takes you there and back.
          </p>
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="panel p-6" aria-labelledby="req-title">
          <h2 id="req-title" className="pixel-heading text-2xl">
            Requirements
          </h2>
          <dl className="mt-4 flex flex-col gap-2">
            {REQUIREMENTS.map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-center gap-3 rounded-sm border border-border bg-background/50 px-4 py-3 text-sm">
                <Icon className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                <dt className="w-32 text-muted-foreground">{label}</dt>
                <dd className="font-medium">{value}</dd>
              </div>
            ))}
          </dl>
          <h3 className="mt-6 font-semibold">How to install</h3>
          <ol className="mt-3 flex flex-col gap-2">
            {INSTALL.map((s, i) => (
              <li key={s} className="flex gap-3 text-sm">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-primary/60 font-pixel text-xs">{i + 1}</span>
                <span className="text-foreground/85">{s}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className="panel p-6" aria-labelledby="log-title">
          <h2 id="log-title" className="pixel-heading text-2xl">
            Changelog
          </h2>
          <ol className="relative mt-4 flex flex-col gap-6 border-l border-border pl-6">
            {CHANGELOG.map((c, i) => (
              <li key={c.version} className="relative">
                <span className={`absolute -left-[31px] top-1 h-3 w-3 ${i === 0 ? "bg-primary" : "bg-border"}`} aria-hidden="true" />
                <p className="flex items-baseline gap-3">
                  <span className="font-pixel text-lg">v{c.version}</span>
                  <span className="text-xs text-muted-foreground">{c.date}</span>
                </p>
                <ul className="mt-2 list-disc space-y-1 pl-4 text-sm text-foreground/80 marker:text-primary">
                  {c.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </div>
  );
}
