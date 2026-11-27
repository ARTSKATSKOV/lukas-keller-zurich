import walenseeExterior from "@/assets/walensee-exterior.jpg";
import { SPATIAL_HOTSPOTS, type SpatialHotspot } from "@/data/atelier";

interface AtelierFallbackViewProps {
  activeHotspotId: string | null;
  onSelectHotspot: (hotspot: SpatialHotspot) => void;
}

export function AtelierFallbackView({
  activeHotspotId,
  onSelectHotspot,
}: AtelierFallbackViewProps) {
  return (
    <div
      data-testid="atelier-fallback-backdrop"
      className="fixed inset-0 z-0 overflow-hidden bg-[#070b12]"
    >
      <img
        src={walenseeExterior}
        alt="Keller Atelier Shou Sugi Ban cliffside performance sanctuary above Lake Walensee at Blue Hour"
        className="h-full w-full object-cover opacity-55"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#070b12]/70 via-[#070b12]/45 to-[#070b12]/90"
      />

      {/* Accessible station selector bar when 3D WebGL is paused/unavailable */}
      <div className="fixed right-4 bottom-4 z-10 hidden max-w-sm rounded-sm border border-primary/25 bg-[#0a0d14]/85 p-3 backdrop-blur-md lg:block">
        <p className="eyebrow text-[10px] text-primary">
          Editorial Still Mode · Select Sanctuary Zone
        </p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {SPATIAL_HOTSPOTS.map((h) => (
            <button
              key={h.id}
              type="button"
              aria-pressed={activeHotspotId === h.id}
              onClick={() => onSelectHotspot(h)}
              className="metric min-h-8 rounded-xs border border-border/80 bg-secondary/50 px-2 py-1 text-[11px] text-foreground hover:border-primary"
            >
              {h.code} · {h.category}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
