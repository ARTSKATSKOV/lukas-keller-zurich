import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useEffect, useState } from "react";
import { ArrowDown, ArrowRight, Compass, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AtelierFallbackView } from "@/components/site/AtelierFallbackView";
import { AtelierHudHeader } from "@/components/site/AtelierHudHeader";
import { HotspotDetailCard } from "@/components/site/HotspotDetailCard";
import { PrivateEnquiryPanel } from "@/components/site/PrivateEnquiryPanel";
import { SystemsBlueprintSheet } from "@/components/site/SystemsBlueprintSheet";
import { AtelierCanvas, detectWebGLSupport } from "@/components/three/AtelierCanvas";
import {
  ATELIER_COORDINATES,
  SPATIAL_ACTS,
  SPATIAL_HOTSPOTS,
  type EnquiryPathwayId,
  type LightingPreset,
  type SpatialHotspot,
} from "@/data/atelier";
import { absoluteUrl, buildHomeMeta, buildStructuredData } from "@/data/metadata";
import { testimonials, type ProgramId } from "@/data/programs";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: buildHomeMeta(),
    links: [{ rel: "canonical", href: absoluteUrl("/") }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(buildStructuredData()),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return <LandingPage />;
}

export function LandingPage() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [lightingPreset, setLightingPreset] = useState<LightingPreset>("auto");
  const [fallbackMode, setFallbackMode] = useState(false);
  const [activeHotspot, setActiveHotspot] = useState<SpatialHotspot | null>(null);
  const [systemsOpen, setSystemsOpen] = useState(false);
  const [selectedProgramId, setSelectedProgramId] = useState<ProgramId>("alpine-strength");
  const [enquiryPathway, setEnquiryPathway] = useState<EnquiryPathwayId>("residency");

  // Detect prefers-reduced-motion or missing WebGL on mount
  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    if (prefersReduced || !detectWebGLSupport()) {
      setFallbackMode(true);
    }
  }, []);

  // Synchronize page scroll position -> normalized [0, 1] camera progress
  useEffect(() => {
    const updateScroll = () => {
      const doc = document.documentElement;
      const maxScroll = Math.max(doc.scrollHeight - window.innerHeight, 1);
      const u = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);
      setScrollProgress(u);
    };

    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
    };
  }, []);

  const handleWebGLUnavailable = useCallback(() => {
    setFallbackMode(true);
  }, []);

  const jumpToEnquiry = useCallback(
    (pathway?: EnquiryPathwayId | undefined, programId?: ProgramId | undefined) => {
      if (pathway) setEnquiryPathway(pathway);
      if (programId) setSelectedProgramId(programId);
      setActiveHotspot(null);
      const el = document.getElementById("act-enquiry");
      if (el && typeof el.scrollIntoView === "function") {
        el.scrollIntoView({ behavior: "smooth" });
      }
    },
    [],
  );

  const activeAct =
    SPATIAL_ACTS.find((a) => scrollProgress >= a.range[0] && scrollProgress <= a.range[1]) ??
    SPATIAL_ACTS[SPATIAL_ACTS.length - 1]!;

  return (
    <div className="relative min-h-screen bg-background text-foreground selection:bg-primary selection:text-primary-foreground">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-sm focus:bg-primary focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-primary-foreground"
      >
        Skip to main content
      </a>

      {/* Full-Viewport Interactive Three.js World (or Curated Fallback) */}
      {!fallbackMode ? (
        <AtelierCanvas
          scrollProgress={scrollProgress}
          lightingPreset={lightingPreset}
          activeHotspotId={activeHotspot?.id ?? null}
          onSelectHotspot={(h) => setActiveHotspot((prev) => (prev?.id === h.id ? null : h))}
          onWebGLUnavailable={handleWebGLUnavailable}
        />
      ) : (
        <AtelierFallbackView
          activeHotspotId={activeHotspot?.id ?? null}
          onSelectHotspot={(h) => setActiveHotspot((prev) => (prev?.id === h.id ? null : h))}
        />
      )}

      <AtelierHudHeader
        activeActId={activeAct.id}
        lightingPreset={lightingPreset}
        onLightingChange={setLightingPreset}
        fallbackMode={fallbackMode}
        onToggleFallbackMode={() => setFallbackMode((v) => !v)}
        onOpenSystems={() => setSystemsOpen(true)}
        onJumpToEnquiry={() => jumpToEnquiry()}
      />

      {/* Right-Edge Vertical Scroll Depth Telemetry */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-1/2 right-4 z-20 hidden -translate-y-1/2 flex-col items-center gap-2 md:flex"
      >
        <span className="metric text-[10px] text-primary">
          {String(Math.round(scrollProgress * 100)).padStart(2, "0")}%
        </span>
        <div className="h-28 w-px bg-border/60">
          <div
            className="w-px bg-primary transition-all duration-150"
            style={{ height: `${Math.round(scrollProgress * 100)}%` }}
          />
        </div>
        <span className="eyebrow text-[9px] text-muted-foreground">{activeAct.numeral}</span>
      </div>

      {/* Synchronized Spatial Story Sections (75–85% Viewport Preserved for 3D Cinema) */}
      <main id="main-content" className="relative z-10 pt-16">
        {SPATIAL_ACTS.slice(0, 5).map((act, index) => {
          const isFirst = index === 0;
          return (
            <section
              key={act.id}
              id={`act-${act.id}`}
              aria-labelledby={`heading-${act.id}`}
              className="pointer-events-none flex min-h-[105vh] items-end py-12 md:py-20"
            >
              <div
                className={cn(
                  "mx-auto flex w-full max-w-[90rem] px-4 md:px-8",
                  act.align === "right" ? "justify-end" : "justify-start",
                )}
              >
                <div className="obsidian-panel pointer-events-auto w-full max-w-md rounded-sm p-6 md:p-7">
                  <div className="flex items-center justify-between gap-2">
                    <p className="eyebrow text-primary">
                      Act {act.numeral} · {act.eyebrow}
                    </p>
                    <span className="metric text-[11px] text-muted-foreground">
                      0{index + 1}/06
                    </span>
                  </div>

                  {isFirst ? (
                    <h1
                      id={`heading-${act.id}`}
                      className="mt-3 text-3xl leading-[1.06] font-semibold tracking-[-0.03em] sm:text-4xl"
                    >
                      {act.title}{" "}
                      <span className="editorial-italic font-normal text-primary">
                        {act.italicAccent}
                      </span>
                    </h1>
                  ) : (
                    <h2
                      id={`heading-${act.id}`}
                      className="mt-3 text-2xl leading-[1.08] font-semibold tracking-[-0.03em] sm:text-3xl"
                    >
                      {act.title}{" "}
                      <span className="editorial-italic font-normal text-primary">
                        {act.italicAccent}
                      </span>
                    </h2>
                  )}

                  <p className="mt-3 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                    {act.body}
                  </p>

                  <dl className="mt-5 grid grid-cols-3 gap-2 border-t border-primary/20 pt-4">
                    {act.metrics.map((m) => (
                      <div key={m.label}>
                        <dt className="text-[10px] leading-tight text-muted-foreground">
                          {m.label}
                        </dt>
                        <dd className="metric mt-0.5 text-xs font-semibold text-foreground sm:text-sm">
                          {m.value}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  {isFirst && (
                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border/60 pt-4">
                      <span className="inline-flex items-center gap-2 text-xs text-muted-foreground">
                        <ArrowDown
                          className="h-3.5 w-3.5 animate-bounce text-primary"
                          aria-hidden="true"
                        />
                        Scroll to enter the sanctuary
                      </span>
                      <button
                        type="button"
                        onClick={() => setActiveHotspot(SPATIAL_HOTSPOTS[5]!)}
                        className="inline-flex min-h-9 items-center gap-1.5 text-xs font-medium text-primary hover:underline focus-visible:outline-2 focus-visible:outline-ring"
                      >
                        <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                        Inspect Cantilever
                      </button>
                    </div>
                  )}

                  {(act.id === "interiors" || act.id === "recovery") && (
                    <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-border/60 pt-4">
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        onClick={() => setSystemsOpen(true)}
                        className="min-h-10 flex-1 rounded-sm border-primary/35 bg-secondary/40 text-xs"
                      >
                        <Sparkles className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                        Inspect 3 Digital Systems
                      </Button>
                      <Button
                        type="button"
                        size="sm"
                        onClick={() =>
                          setActiveHotspot(
                            act.id === "interiors" ? SPATIAL_HOTSPOTS[0]! : SPATIAL_HOTSPOTS[4]!,
                          )
                        }
                        className="min-h-10 rounded-sm text-xs font-semibold"
                      >
                        Focus Station
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Button>
                    </div>
                  )}

                  {act.id === "location" && (
                    <div className="mt-5 border-t border-border/60 pt-4">
                      <p className="text-[11px] italic text-muted-foreground">
                        “{testimonials[0]?.quote}” —{" "}
                        <span className="not-italic text-foreground">{testimonials[0]?.name}</span>
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </section>
          );
        })}

        {/* Act VI — Nightfall Reflection & Unified Private Enquiry */}
        <section
          id="act-enquiry"
          aria-labelledby="heading-enquiry"
          className="relative py-20 md:py-28"
        >
          <div className="mx-auto max-w-[90rem] px-4 md:px-8">
            <div className="grid items-start gap-8 lg:grid-cols-12">
              <div className="obsidian-panel rounded-sm p-6 md:p-8 lg:col-span-5">
                <p className="eyebrow text-primary">Act VI · Lukas Keller · Head Coach</p>
                <h2
                  id="heading-enquiry"
                  className="mt-3 text-3xl leading-[1.08] font-semibold tracking-[-0.03em]"
                >
                  Request a residency{" "}
                  <span className="editorial-italic font-normal text-primary">
                    or train remotely tonight.
                  </span>
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  Former Swiss alpine ski racer and 10+ year Zürich performance director Lukas
                  Keller leads every Walensee residency personally — while his three structured
                  digital manuals give remote professionals the exact same progression system.
                </p>

                <div className="mt-6 space-y-3 border-t border-border/60 pt-5">
                  <p className="eyebrow text-muted-foreground">Interactive Sanctuary Stations</p>
                  <div className="grid grid-cols-2 gap-2">
                    {SPATIAL_HOTSPOTS.map((h) => (
                      <button
                        key={h.id}
                        type="button"
                        onClick={() => setActiveHotspot(h)}
                        className="flex min-h-10 items-center gap-2 rounded-sm border border-border/70 bg-secondary/40 px-2.5 py-1.5 text-left text-xs text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"
                      >
                        <span className="metric text-[11px] font-semibold text-primary">
                          {h.code}
                        </span>
                        <span className="truncate">{h.category}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <PrivateEnquiryPanel
                  pathway={enquiryPathway}
                  onPathwayChange={setEnquiryPathway}
                  selectedProgramId={selectedProgramId}
                  onProgramChange={setSelectedProgramId}
                  onOpenBlueprint={(id) => {
                    setSelectedProgramId(id);
                    setSystemsOpen(true);
                  }}
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="relative z-10 border-t border-primary/20 bg-[#07090e]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-[90rem] flex-col justify-between gap-4 px-4 py-8 text-xs text-muted-foreground sm:flex-row sm:items-center md:px-8">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="h-2 w-2 bg-primary" aria-hidden="true" />
            <span className="font-semibold tracking-wide text-foreground uppercase">
              Keller Atelier
            </span>
            <span>·</span>
            <span>Lake Walensee &amp; Zürich, Switzerland</span>
            <span className="metric hidden text-[11px] text-primary/85 md:inline">
              ({ATELIER_COORDINATES})
            </span>
          </div>
          <div className="flex flex-wrap gap-5">
            <button
              type="button"
              onClick={() => setSystemsOpen(true)}
              className="hover:text-foreground"
            >
              Digital Systems (CHF 89–149)
            </button>
            <a href="#act-sanctuary" className="hover:text-foreground">
              Return to Blue Hour
            </a>
          </div>
        </div>
      </footer>

      <HotspotDetailCard
        hotspot={activeHotspot}
        onClose={() => setActiveHotspot(null)}
        onInspectProgram={(id) => {
          setSelectedProgramId(id);
          setSystemsOpen(true);
        }}
        onApplyPathway={(pathway, programId) => jumpToEnquiry(pathway, programId)}
      />

      <SystemsBlueprintSheet
        open={systemsOpen}
        onOpenChange={setSystemsOpen}
        programId={selectedProgramId}
        onProgramChange={setSelectedProgramId}
        onRequestSystem={(id) => jumpToEnquiry("digital", id)}
      />
    </div>
  );
}
