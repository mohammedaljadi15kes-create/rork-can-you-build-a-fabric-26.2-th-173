import { NavLink, Outlet, Link, useLocation } from "react-router-dom";
import { Home, Box, BookOpen, Download, Swords, Skull } from "lucide-react";
import { useEffect } from "react";
import { cn } from "@/lib/utils";

const NAV = [
  { to: "/", label: "Home", icon: Home, end: true },
  { to: "/ores", label: "Ores", icon: Box, end: false },
  { to: "/gear", label: "Gear", icon: Swords, end: false },
  { to: "/portal", label: "Portal Guide", icon: BookOpen, end: false },
  { to: "/bestiary", label: "Bestiary", icon: Skull, end: false },
  { to: "/download", label: "Download", icon: Download, end: false },
];

export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 10 10" shapeRendering="crispEdges" className={className} aria-hidden="true">
      <rect x="0" y="0" width="10" height="10" fill="#9B4DFF" />
      <rect x="2" y="2" width="6" height="6" fill="#0E0D12" />
      <rect x="3" y="3" width="4" height="4" fill="#6A2BD1" />
      <rect x="4" y="4" width="2" height="2" fill="#C9A2FF" />
      <rect x="0" y="0" width="10" height="1" fill="#C9A2FF" opacity="0.5" />
    </svg>
  );
}

export function SiteLayout() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-primary focus:px-3 focus:py-2">
        Skip to content
      </a>
      <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-6 px-4 sm:px-8">
          <Link to="/" className="flex shrink-0 items-center gap-3" aria-label="Ore Portal home">
            <Logo className="h-8 w-8" />
            <span className="hidden font-pixel text-xl font-semibold tracking-wider sm:inline">ORE PORTAL</span>
          </Link>
          <nav aria-label="Main" className="-mx-2 flex flex-1 items-center gap-1 overflow-x-auto px-2 [scrollbar-width:none]">
            {NAV.map(({ to, label, icon: Icon, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={({ isActive }) =>
                  cn(
                    "flex shrink-0 items-center gap-2 rounded-sm border px-3 py-1.5 text-sm font-medium transition-colors",
                    isActive
                      ? "border-primary bg-primary/15 text-foreground shadow-[0_0_16px_hsl(266_100%_65%/0.25)]"
                      : "border-transparent text-foreground/80 hover:bg-secondary hover:text-foreground",
                  )
                }
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                {label}
              </NavLink>
            ))}
          </nav>
          <span className="hidden shrink-0 text-xs text-muted-foreground lg:inline">Fabric · Minecraft 26.2</span>
        </div>
      </header>

      <main id="main" className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <div className="flex items-center gap-3">
            <Logo className="h-6 w-6" />
            <span>Ore Portal · a Fabric mod concept for Minecraft 26.2</span>
          </div>
          <p className="text-xs">Not an official Minecraft product. Not approved by or associated with Mojang or Microsoft.</p>
        </div>
      </footer>
    </div>
  );
}
