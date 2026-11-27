import { useEffect, useRef } from "react";
import { SPATIAL_HOTSPOTS, type LightingPreset, type SpatialHotspot } from "@/data/atelier";
import { cn } from "@/lib/utils";
import { AtelierSceneController, type ProjectedHotspotState } from "./AtelierSceneController";

export function detectWebGLSupport(): boolean {
  if (typeof window === "undefined" || typeof document === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl2") ?? canvas.getContext("webgl");
    return Boolean(gl);
  } catch {
    return false;
  }
}

interface AtelierCanvasProps {
  scrollProgress: number;
  lightingPreset: LightingPreset;
  activeHotspotId: string | null;
  onSelectHotspot: (hotspot: SpatialHotspot) => void;
  onWebGLUnavailable?: () => void;
}

export function AtelierCanvas({
  scrollProgress,
  lightingPreset,
  activeHotspotId,
  onSelectHotspot,
  onWebGLUnavailable,
}: AtelierCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const controllerRef = useRef<AtelierSceneController | null>(null);
  const pinRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const scrollProgressRef = useRef(scrollProgress);
  scrollProgressRef.current = scrollProgress;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    if (!detectWebGLSupport()) {
      onWebGLUnavailable?.();
      return;
    }

    let controller: AtelierSceneController | null = null;
    try {
      controller = new AtelierSceneController(container, {
        onHotspotsProjected: (states: ProjectedHotspotState[]) => {
          const u = scrollProgressRef.current;
          for (const state of states) {
            const el = pinRefs.current[state.id];
            if (!el) continue;
            const spec = SPATIAL_HOTSPOTS.find((h) => h.id === state.id);
            const inScrollWindow = spec
              ? u >= spec.activeRange[0] && u <= spec.activeRange[1]
              : true;

            if (!state.visible || !inScrollWindow) {
              el.style.opacity = "0";
              el.style.pointerEvents = "none";
            } else {
              el.style.opacity = "1";
              el.style.pointerEvents = "auto";
              el.style.transform = `translate3d(${state.x.toFixed(1)}px, ${state.y.toFixed(1)}px, 0) translate(-50%, -50%)`;
            }
          }
        },
      });
      controllerRef.current = controller;
    } catch {
      onWebGLUnavailable?.();
      return;
    }

    const onResize = () => controller?.resize();
    const onPointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
      const ny = -((e.clientY / Math.max(window.innerHeight, 1)) * 2 - 1);
      controller?.setPointerNormalized(nx, ny);
    };

    window.addEventListener("resize", onResize, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointerMove);
      controller?.dispose();
      controllerRef.current = null;
    };
  }, [onWebGLUnavailable]);

  useEffect(() => {
    controllerRef.current?.setScrollProgress(scrollProgress);
  }, [scrollProgress]);

  useEffect(() => {
    controllerRef.current?.setLightingPreset(lightingPreset);
  }, [lightingPreset]);

  useEffect(() => {
    controllerRef.current?.setFocusedHotspot(activeHotspotId);
  }, [activeHotspotId]);

  return (
    <div className="fixed inset-0 z-0 overflow-hidden bg-[#080d16]">
      <div ref={containerRef} className="h-full w-full" aria-hidden="true" />

      {/* Projected 3D Spatial Hotspots */}
      <div
        aria-label="Interactive 3D sanctuary hotspots"
        className="pointer-events-none fixed inset-0 z-10 overflow-hidden"
      >
        {SPATIAL_HOTSPOTS.map((hotspot) => {
          const isSelected = activeHotspotId === hotspot.id;
          return (
            <button
              key={hotspot.id}
              ref={(node) => {
                pinRefs.current[hotspot.id] = node;
              }}
              type="button"
              aria-label={`Inspect ${hotspot.code} ${hotspot.title}`}
              aria-expanded={isSelected}
              onClick={() => onSelectHotspot(hotspot)}
              style={{ opacity: 0, pointerEvents: "none" }}
              className={cn(
                "group fixed top-0 left-0 flex min-h-11 items-center gap-2 rounded-sm border px-2.5 py-1.5 text-left backdrop-blur-md transition-opacity duration-300 focus-visible:outline-2 focus-visible:outline-[#d4a15e]",
                isSelected
                  ? "border-[#d4a15e] bg-[#0c0e12]/92 text-[#f5f2eb] shadow-[0_0_24px_rgba(212,161,94,0.35)]"
                  : "border-[#d4a15e]/45 bg-[#0c0e12]/72 text-[#e8e3d9] hover:border-[#d4a15e] hover:bg-[#0c0e12]/90",
              )}
            >
              <span className="relative flex h-2.5 w-2.5 shrink-0 items-center justify-center">
                <span
                  className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#d4a15e] opacity-65"
                  aria-hidden="true"
                />
                <span
                  className="relative inline-flex h-2 w-2 rounded-full bg-[#d4a15e]"
                  aria-hidden="true"
                />
              </span>
              <span className="metric text-[11px] font-medium text-[#d4a15e]">{hotspot.code}</span>
              <span className="hidden max-w-[11rem] truncate text-xs font-medium sm:inline">
                {hotspot.title}
              </span>
            </button>
          );
        })}
      </div>

      {/* Subtle cinema edge vignette for HUD legibility without obscuring 3D center */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[5] bg-[radial-gradient(circle_at_center,transparent_48%,rgba(6,9,15,0.58)_100%)]"
      />
    </div>
  );
}
