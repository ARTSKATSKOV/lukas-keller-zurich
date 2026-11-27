import { useState } from "react";
import { BookOpen, Eye, Menu, SunMoon } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  ATELIER_COORDINATES,
  LIGHTING_PRESETS,
  SPATIAL_ACTS,
  type LightingPreset,
} from "@/data/atelier";
import { cn } from "@/lib/utils";

interface AtelierHudHeaderProps {
  activeActId: string;
  lightingPreset: LightingPreset;
  onLightingChange: (preset: LightingPreset) => void;
  fallbackMode: boolean;
  onToggleFallbackMode: () => void;
  onOpenSystems: () => void;
  onJumpToEnquiry: () => void;
}

export function AtelierHudHeader({
  activeActId,
  lightingPreset,
  onLightingChange,
  fallbackMode,
  onToggleFallbackMode,
  onOpenSystems,
  onJumpToEnquiry,
}: AtelierHudHeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-primary/20 bg-[#080b11]/75 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-[90rem] items-center justify-between gap-3 px-4 md:px-8">
        <a
          href="#act-sanctuary"
          className="group inline-flex min-h-11 items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
        >
          <span
            className="h-2.5 w-2.5 shrink-0 bg-primary shadow-[0_0_12px_rgba(212,161,94,0.65)] transition-transform duration-200 group-hover:scale-110"
            aria-hidden="true"
          />
          <span className="flex flex-col leading-none">
            <span className="text-sm font-semibold tracking-[0.06em] text-foreground uppercase">
              Keller Atelier
            </span>
            <span className="metric mt-1 hidden text-[10px] text-muted-foreground sm:inline">
              Walensee · {ATELIER_COORDINATES}
            </span>
          </span>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-1 xl:flex">
          {SPATIAL_ACTS.map((act) => {
            const isCurrent = act.id === activeActId;
            return (
              <a
                key={act.id}
                href={`#act-${act.id}`}
                aria-current={isCurrent ? "location" : undefined}
                className={cn(
                  "inline-flex min-h-11 items-center gap-1.5 border-b-2 px-3 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-ring",
                  isCurrent
                    ? "border-primary text-foreground"
                    : "border-transparent text-muted-foreground hover:text-foreground",
                )}
              >
                <span className="metric text-[10px] text-primary/85">{act.numeral}</span>
                <span>{act.shortLabel}</span>
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          {/* Atmosphere / Day-Night Switcher */}
          <div
            role="group"
            aria-label="Atmosphere lighting mode"
            className="hidden items-center rounded-sm border border-primary/25 bg-[#0c1018]/85 p-0.5 md:flex"
          >
            {LIGHTING_PRESETS.map((preset) => {
              const active = lightingPreset === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onLightingChange(preset.id)}
                  className={cn(
                    "min-h-8 rounded-xs px-2.5 text-[11px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-ring",
                    active
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>

          <Button
            type="button"
            variant="ghost"
            onClick={onOpenSystems}
            className="hidden min-h-10 rounded-sm border border-border/60 bg-[#0c1018]/70 px-3 text-xs font-medium text-foreground hover:border-primary/50 hover:bg-secondary lg:inline-flex"
          >
            <BookOpen className="h-3.5 w-3.5 text-primary" aria-hidden="true" />3 Systems
          </Button>

          <Button
            type="button"
            variant="ghost"
            onClick={onToggleFallbackMode}
            aria-pressed={fallbackMode}
            title="Switch between real-time 3D WebGL and lightweight editorial mode"
            className="hidden min-h-10 rounded-sm border border-border/60 bg-[#0c1018]/70 px-2.5 text-xs text-muted-foreground hover:text-foreground sm:inline-flex"
          >
            <Eye className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
            <span>{fallbackMode ? "3D Off" : "3D Live"}</span>
          </Button>

          <Button
            type="button"
            onClick={onJumpToEnquiry}
            className="min-h-10 rounded-sm px-4 text-xs font-semibold tracking-wide"
          >
            Apply for Access
          </Button>

          <Button
            type="button"
            variant="outline"
            size="icon"
            aria-label="Open navigation menu"
            onClick={() => setMobileOpen(true)}
            className="h-10 w-10 rounded-sm border-primary/30 bg-[#0c1018]/80 xl:hidden"
          >
            <Menu className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>
      </div>

      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent
          side="right"
          className="w-full max-w-xs rounded-none border-l border-primary/25 bg-[#0b0e14] p-6 text-foreground"
        >
          <SheetHeader className="pt-6 text-left">
            <p className="eyebrow text-primary">Walensee · Eastern Swiss Alps</p>
            <SheetTitle className="text-xl font-semibold tracking-tight">Keller Atelier</SheetTitle>
            <SheetDescription className="text-xs text-muted-foreground">
              Navigate chapters or adjust sanctuary lighting.
            </SheetDescription>
          </SheetHeader>

          <nav
            aria-label="Mobile chapters"
            className="mt-6 flex flex-col border-t border-border/60"
          >
            {SPATIAL_ACTS.map((act) => (
              <a
                key={act.id}
                href={`#act-${act.id}`}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-11 items-center justify-between border-b border-border/60 text-sm font-medium text-foreground hover:text-primary"
              >
                <span>
                  <span className="metric mr-2 text-xs text-primary">{act.numeral}</span>
                  {act.shortLabel}
                </span>
              </a>
            ))}
          </nav>

          <div className="mt-6">
            <p className="eyebrow flex items-center gap-1.5 text-muted-foreground">
              <SunMoon className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
              Sanctuary Atmosphere
            </p>
            <div className="mt-2.5 grid grid-cols-3 gap-1.5">
              {LIGHTING_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  aria-pressed={lightingPreset === preset.id}
                  onClick={() => onLightingChange(preset.id)}
                  className={cn(
                    "min-h-10 rounded-sm border px-2 text-xs font-medium",
                    lightingPreset === preset.id
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-secondary/40 text-muted-foreground",
                  )}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 space-y-2.5 border-t border-border/60 pt-6">
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setMobileOpen(false);
                onOpenSystems();
              }}
              className="min-h-11 w-full rounded-sm"
            >
              Inspect 3 Digital Systems
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                onToggleFallbackMode();
                setMobileOpen(false);
              }}
              className="min-h-11 w-full rounded-sm"
            >
              {fallbackMode ? "Enable 3D WebGL Scene" : "Switch to Still Editorial Mode"}
            </Button>
            <Button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onJumpToEnquiry();
              }}
              className="min-h-11 w-full rounded-sm font-semibold"
            >
              Apply for Access
            </Button>
          </div>
        </SheetContent>
      </Sheet>
    </header>
  );
}
