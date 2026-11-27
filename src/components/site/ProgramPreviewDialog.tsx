import { useState } from "react";
import { Check, Download, Smartphone } from "lucide-react";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  formatProgramLogsheetText,
  getProgram,
  programs,
  type Program,
  type ProgramId,
} from "@/data/programs";
import { cn } from "@/lib/utils";

export function triggerLogsheetDownload(program: Program) {
  const content = formatProgramLogsheetText(program);
  if (typeof window !== "undefined" && typeof URL.createObjectURL === "function") {
    try {
      const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = `lukas-keller-${program.id}-week1-logsheet.txt`;
      document.body.appendChild(anchor);
      anchor.click();
      document.body.removeChild(anchor);
      URL.revokeObjectURL(url);
    } catch {
      // Safe fallback in restricted test/SSR environments
    }
  }
  toast.success(`${program.title} Week 1 logsheet downloaded.`);
}

interface ProgramPreviewDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  programId: ProgramId;
  onProgramChange: (id: ProgramId) => void;
  onProceedToCheckout?: (id: ProgramId) => void;
}

export function ProgramPreviewDialog({
  open,
  onOpenChange,
  programId,
  onProgramChange,
  onProceedToCheckout,
}: ProgramPreviewDialogProps) {
  const program = getProgram(programId);
  const firstTrainingDay = program.week.find((d) => d.type === "train") ?? program.week[0]!;
  const [completedSets, setCompletedSets] = useState<Record<string, boolean>>({
    "0-1": true,
    "0-2": true,
  });

  const toggleSet = (key: string) => {
    setCompletedSets((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] max-w-2xl overflow-y-auto rounded-sm border bg-card p-0 sm:max-w-2xl">
        <div className="border-b bg-secondary/60 px-6 py-5 pr-14">
          <DialogHeader className="text-left">
            <p className="eyebrow text-primary">Deliverable Preview · Week 1 Sample</p>
            <DialogTitle className="mt-1 text-xl font-semibold tracking-tight">
              Inside {program.title}
            </DialogTitle>
            <DialogDescription className="text-sm text-muted-foreground">
              Switch systems or test how sessions look on your phone and as a printable A4 logsheet.
            </DialogDescription>
          </DialogHeader>

          <div
            role="group"
            aria-label="Preview program selection"
            className="mt-4 flex flex-wrap gap-1.5"
          >
            {programs.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onProgramChange(item.id)}
                className={cn(
                  "min-h-9 rounded-sm border px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-ring",
                  item.id === programId
                    ? "border-foreground bg-foreground text-background"
                    : "border-border bg-card text-muted-foreground hover:text-foreground",
                )}
              >
                <span className="metric mr-1.5 opacity-75">{item.index}</span>
                {item.title}
              </button>
            ))}
          </div>
        </div>

        <div className="p-6">
          <Tabs defaultValue="app">
            <TabsList className="grid h-auto w-full grid-cols-2 rounded-sm border bg-secondary p-1">
              <TabsTrigger
                value="app"
                className="min-h-10 rounded-sm text-xs font-medium data-[state=active]:bg-card data-[state=active]:shadow-xs"
              >
                <Smartphone className="mr-2 h-3.5 w-3.5" aria-hidden="true" />
                Mobile / Web Gym View
              </TabsTrigger>
              <TabsTrigger
                value="pdf"
                className="min-h-10 rounded-sm text-xs font-medium data-[state=active]:bg-card data-[state=active]:shadow-xs"
              >
                <Download className="mr-2 h-3.5 w-3.5" aria-hidden="true" />
                Printable A4 Logsheet
              </TabsTrigger>
            </TabsList>

            <TabsContent value="app" className="mt-5 space-y-4">
              <div className="rounded-sm border bg-background p-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b pb-3">
                  <div>
                    <span className="metric text-xs font-medium text-primary">
                      {firstTrainingDay.code} · {firstTrainingDay.dayFull}
                    </span>
                    <h4 className="mt-0.5 text-base font-semibold">{firstTrainingDay.title}</h4>
                  </div>
                  <span className="metric rounded-sm bg-secondary px-2.5 py-1 text-xs font-medium">
                    {firstTrainingDay.duration}
                  </span>
                </div>

                {firstTrainingDay.warmup && (
                  <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                    <strong className="font-medium text-foreground">Prep:</strong>{" "}
                    {firstTrainingDay.warmup}
                  </p>
                )}

                <div className="mt-4 space-y-3">
                  {(firstTrainingDay.exercises ?? []).map((exercise, exIdx) => (
                    <div key={exercise.name} className="rounded-sm border bg-card p-3.5">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <p className="text-sm font-semibold">{exercise.name}</p>
                        <span className="metric text-xs font-medium text-primary">
                          {exercise.prescription}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-muted-foreground">{exercise.intent}</p>
                      <div className="mt-3 flex flex-wrap items-center gap-2">
                        {[1, 2, 3].map((setNum) => {
                          const key = `${exIdx}-${setNum}`;
                          const done = Boolean(completedSets[key]);
                          return (
                            <button
                              key={key}
                              type="button"
                              aria-pressed={done}
                              onClick={() => toggleSet(key)}
                              className={cn(
                                "metric inline-flex min-h-9 items-center gap-1.5 rounded-sm border px-2.5 py-1 text-xs transition-colors focus-visible:outline-2 focus-visible:outline-ring",
                                done
                                  ? "border-primary/40 bg-primary/10 font-medium text-foreground"
                                  : "border-border bg-background text-muted-foreground hover:text-foreground",
                              )}
                            >
                              <Check
                                className={cn(
                                  "h-3 w-3",
                                  done ? "text-primary opacity-100" : "opacity-25",
                                )}
                                aria-hidden="true"
                              />
                              Set {setNum}
                            </button>
                          );
                        })}
                        <span className="text-[11px] text-muted-foreground">
                          Tap sets to test interactive check-off
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </TabsContent>

            <TabsContent value="pdf" className="mt-5">
              <div className="rounded-sm border bg-background p-4">
                <div className="flex items-center justify-between border-b pb-3">
                  <div>
                    <p className="eyebrow text-muted-foreground">A4 Print Format · Weeks 1–4</p>
                    <p className="mt-0.5 text-sm font-semibold">
                      {program.index} · {program.title} Logsheet
                    </p>
                  </div>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="min-h-10 rounded-sm"
                    onClick={() => triggerLogsheetDownload(program)}
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    Download Sample (.txt)
                  </Button>
                </div>

                <div className="mt-3 overflow-x-auto">
                  <table className="w-full border-collapse text-left text-xs">
                    <thead>
                      <tr className="border-b text-muted-foreground">
                        <th className="py-2 pr-3 font-medium">Session / Lift</th>
                        <th className="metric py-2 pr-3 font-medium">Target</th>
                        <th className="metric py-2 pr-2 font-medium">Wk 1 (kg)</th>
                        <th className="metric py-2 pr-2 font-medium">Wk 2 (kg)</th>
                        <th className="metric py-2 font-medium">RPE</th>
                      </tr>
                    </thead>
                    <tbody>
                      {program.week
                        .filter((d) => d.type === "train")
                        .map((day) => (
                          <tr key={day.day} className="border-b last:border-b-0">
                            <td className="py-2.5 pr-3">
                              <span className="metric mr-1.5 text-[11px] text-primary">
                                {day.code}
                              </span>
                              <span className="font-medium">{day.title}</span>
                            </td>
                            <td className="metric py-2.5 pr-3 text-muted-foreground">
                              {day.exercises?.[0]?.prescription ?? day.duration}
                            </td>
                            <td className="metric py-2.5 pr-2 text-muted-foreground">____</td>
                            <td className="metric py-2.5 pr-2 text-muted-foreground">____</td>
                            <td className="metric py-2.5 text-muted-foreground">____</td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </TabsContent>
          </Tabs>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t pt-4">
            <p className="text-xs text-muted-foreground">
              Full {program.weeks}-week system ·{" "}
              <span className="metric font-medium text-foreground">CHF {program.price}</span>{" "}
              one-time
            </p>
            <div className="flex items-center gap-2">
              <Button
                type="button"
                variant="ghost"
                className="min-h-11 rounded-sm"
                onClick={() => onOpenChange(false)}
              >
                Close
              </Button>
              {onProceedToCheckout && (
                <Button
                  type="button"
                  className="min-h-11 rounded-sm px-5"
                  onClick={() => {
                    onOpenChange(false);
                    onProceedToCheckout(program.id);
                  }}
                >
                  Select {program.title}
                </Button>
              )}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
