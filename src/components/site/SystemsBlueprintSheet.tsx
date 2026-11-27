import { useState } from "react";
import { ArrowRight, Download } from "lucide-react";
import { toast } from "sonner";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  CURRENCY,
  formatProgramLogsheetText,
  programs,
  type Program,
  type ProgramId,
} from "@/data/programs";
import { cn } from "@/lib/utils";

export function downloadAtelierLogsheet(program: Program) {
  const content = formatProgramLogsheetText(program);
  if (typeof window !== "undefined" && typeof URL.createObjectURL === "function") {
    try {
      const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `keller-atelier-${program.id}-week1-logsheet.txt`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch {
      // Safe no-op in headless test environments
    }
  }
  toast.success(`${program.title} Week 1 logsheet downloaded.`);
}

interface SystemsBlueprintSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  programId: ProgramId;
  onProgramChange: (id: ProgramId) => void;
  onRequestSystem: (id: ProgramId) => void;
}

export function SystemsBlueprintSheet({
  open,
  onOpenChange,
  programId,
  onProgramChange,
  onRequestSystem,
}: SystemsBlueprintSheetProps) {
  const [selectedDayIdx, setSelectedDayIdx] = useState(0);

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className="w-full overflow-y-auto rounded-none border-l border-primary/25 bg-[#0a0d14] p-0 text-foreground sm:max-w-2xl"
      >
        <div className="border-b border-primary/20 bg-[#0e131d] p-6 pt-14">
          <SheetHeader className="text-left">
            <p className="eyebrow text-primary">Keller Atelier · Digital Manuals</p>
            <SheetTitle className="mt-1 text-2xl font-semibold tracking-tight">
              Three Engineered Training Systems
            </SheetTitle>
            <SheetDescription className="text-sm text-muted-foreground">
              The exact progressive strength, hybrid threshold, and joint-durability architectures
              practiced at Walensee — formatted for independent 30–50 minute execution anywhere.
            </SheetDescription>
          </SheetHeader>
        </div>

        <div className="p-6">
          <Tabs
            value={programId}
            onValueChange={(v) => {
              onProgramChange(v as ProgramId);
              setSelectedDayIdx(0);
            }}
          >
            <TabsList className="grid h-auto w-full grid-cols-1 gap-1.5 rounded-sm border border-border bg-[#0e131d] p-1.5 sm:grid-cols-3">
              {programs.map((p) => (
                <TabsTrigger
                  key={p.id}
                  value={p.id}
                  className="min-h-12 flex-col items-start rounded-sm px-3 py-2 text-left data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                >
                  <span className="metric text-[10px] opacity-80">
                    {p.index} · {CURRENCY} {p.price}
                  </span>
                  <span className="truncate text-xs font-semibold">{p.title}</span>
                </TabsTrigger>
              ))}
            </TabsList>

            {programs.map((p) => {
              const safeDayIdx =
                selectedDayIdx >= 0 && selectedDayIdx < p.week.length ? selectedDayIdx : 0;
              const currentDay = p.week[safeDayIdx] ?? p.week[0]!;

              return (
                <TabsContent key={p.id} value={p.id} className="mt-6 space-y-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-4 rounded-sm border border-primary/20 bg-[#0e131d]/80 p-4">
                    <div>
                      <p className="eyebrow text-primary">{p.spec}</p>
                      <h4 className="mt-1 text-lg font-semibold">{p.title}</h4>
                      <p className="mt-1 text-xs text-muted-foreground">{p.idealFor}</p>
                    </div>
                    <div className="text-right">
                      <p className="metric text-2xl font-semibold text-primary">
                        {CURRENCY} {p.price}
                      </p>
                      <p className="text-[11px] text-muted-foreground">
                        one-time · lifetime access
                      </p>
                    </div>
                  </div>

                  {/* 7-Day Selector */}
                  <div>
                    <p className="eyebrow mb-2.5 text-muted-foreground">
                      Sample Week Microcycle (Select Day)
                    </p>
                    <div
                      role="listbox"
                      aria-label={`${p.title} weekly schedule`}
                      className="grid grid-cols-7 gap-1"
                    >
                      {p.week.map((day, idx) => {
                        const active = idx === safeDayIdx;
                        return (
                          <button
                            key={day.day}
                            type="button"
                            role="option"
                            aria-selected={active}
                            onClick={() => setSelectedDayIdx(idx)}
                            className={cn(
                              "flex min-h-14 flex-col items-center justify-center rounded-sm border px-1 py-2 text-center transition-colors focus-visible:outline-2 focus-visible:outline-ring",
                              active
                                ? "border-primary bg-primary/15 text-foreground"
                                : "border-border/70 bg-[#0e131d]/50 text-muted-foreground hover:text-foreground",
                            )}
                          >
                            <span className="metric text-[10px] font-semibold">{day.day}</span>
                            <span className="mt-1 text-[10px] text-primary">
                              {day.type === "train" ? day.code : "REST"}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Selected Day Blueprint */}
                  <div className="rounded-sm border border-border bg-[#0e131d]/70 p-4">
                    <div className="flex items-center justify-between border-b border-border/60 pb-3">
                      <div>
                        <p className="eyebrow text-primary">
                          {currentDay.dayFull}
                          {currentDay.code ? ` · ${currentDay.code}` : " · Recovery"}
                        </p>
                        <p className="mt-0.5 text-base font-semibold">{currentDay.title}</p>
                      </div>
                      {currentDay.duration && (
                        <span className="metric rounded-sm border border-border px-2.5 py-1 text-xs">
                          {currentDay.duration}
                        </span>
                      )}
                    </div>

                    {currentDay.warmup && (
                      <p className="mt-3 text-xs text-muted-foreground">
                        <strong className="text-foreground">Prep:</strong> {currentDay.warmup}
                      </p>
                    )}

                    {currentDay.exercises && currentDay.exercises.length > 0 ? (
                      <div className="mt-3 space-y-2.5">
                        {currentDay.exercises.map((ex) => (
                          <div
                            key={ex.name}
                            className="rounded-sm border border-border/60 bg-background/70 p-3"
                          >
                            <div className="flex flex-wrap items-baseline justify-between gap-2">
                              <span className="text-xs font-semibold">{ex.name}</span>
                              <span className="metric text-xs text-primary">{ex.prescription}</span>
                            </div>
                            <p className="mt-1 text-[11px] text-muted-foreground">{ex.intent}</p>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="mt-3 text-xs text-muted-foreground">{currentDay.accessory}</p>
                    )}

                    {currentDay.coachNote && (
                      <p className="mt-3 border-t border-border/60 pt-2.5 text-xs text-muted-foreground">
                        <strong className="text-foreground">Lukas Keller:</strong>{" "}
                        {currentDay.coachNote}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border/60 pt-4">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => downloadAtelierLogsheet(p)}
                      className="min-h-11 rounded-sm"
                    >
                      <Download className="h-4 w-4 text-primary" aria-hidden="true" />
                      Download Sample Logsheet
                    </Button>
                    <Button
                      type="button"
                      onClick={() => {
                        onOpenChange(false);
                        onRequestSystem(p.id);
                      }}
                      className="min-h-11 rounded-sm px-5 font-semibold"
                    >
                      Request {p.title} · {CURRENCY} {p.price}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Button>
                  </div>
                </TabsContent>
              );
            })}
          </Tabs>
        </div>
      </SheetContent>
    </Sheet>
  );
}
