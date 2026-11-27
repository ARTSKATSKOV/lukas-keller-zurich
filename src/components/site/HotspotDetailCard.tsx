import { ArrowRight, BookOpen, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { EnquiryPathwayId, SpatialHotspot } from "@/data/atelier";
import type { ProgramId } from "@/data/programs";

interface HotspotDetailCardProps {
  hotspot: SpatialHotspot | null;
  onClose: () => void;
  onInspectProgram: (programId: ProgramId) => void;
  onApplyPathway: (pathway: EnquiryPathwayId, programId?: ProgramId | undefined) => void;
}

export function HotspotDetailCard({
  hotspot,
  onClose,
  onInspectProgram,
  onApplyPathway,
}: HotspotDetailCardProps) {
  if (!hotspot) return null;

  return (
    <aside
      aria-label={`Station ${hotspot.code}: ${hotspot.title}`}
      className="obsidian-panel fixed right-4 bottom-4 left-4 z-30 rounded-sm p-5 sm:left-auto sm:max-w-md md:right-8 md:bottom-8 md:p-6"
    >
      <div className="flex items-start justify-between gap-3 border-b border-primary/20 pb-3.5">
        <div>
          <p className="eyebrow text-primary">
            Station {hotspot.code} · {hotspot.category}
          </p>
          <h3 className="mt-1 text-lg font-semibold tracking-tight text-foreground">
            {hotspot.title}
          </h3>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Return to scroll camera"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-border/70 bg-secondary/50 text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <p className="mt-3.5 text-xs leading-relaxed text-muted-foreground sm:text-sm">
        {hotspot.summary}
      </p>

      <dl className="mt-4 space-y-2 border-t border-border/60 pt-3.5 text-xs">
        {hotspot.specifications.map((spec) => (
          <div key={spec.label} className="flex items-baseline justify-between gap-3">
            <dt className="shrink-0 text-muted-foreground">{spec.label}</dt>
            <dd className="metric text-right font-medium text-foreground">{spec.value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-5 flex flex-wrap items-center gap-2">
        {hotspot.linkedProgramId && (
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              if (hotspot.linkedProgramId) {
                onInspectProgram(hotspot.linkedProgramId);
              }
            }}
            className="min-h-10 flex-1 rounded-sm border-primary/35 bg-secondary/50 text-xs font-medium"
          >
            <BookOpen className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
            7-Day Blueprint
          </Button>
        )}
        <Button
          type="button"
          onClick={() => onApplyPathway(hotspot.recommendedPathway, hotspot.linkedProgramId)}
          className="min-h-10 flex-1 rounded-sm text-xs font-semibold"
        >
          Request Access
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Button>
      </div>
    </aside>
  );
}
