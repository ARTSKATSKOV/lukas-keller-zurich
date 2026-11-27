import { useEffect, useState } from "react";
import { Check, Download, Smartphone } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { CURRENCY, deliverables, getProgram, programs, type ProgramId } from "@/data/programs";
import { cn } from "@/lib/utils";

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  programId: ProgramId;
  onProgramChange: (id: ProgramId) => void;
  showSelector: boolean;
}

export function CheckoutSheet({
  open,
  onOpenChange,
  programId,
  onProgramChange,
  showSelector,
}: Props) {
  const [confirmed, setConfirmed] = useState(false);
  const p = getProgram(programId);

  useEffect(() => {
    if (!open) setConfirmed(false);
  }, [open]);

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className="w-full overflow-y-auto rounded-none border-l bg-card p-0 sm:max-w-md"
      >
        {!confirmed ? (
          <div className="flex min-h-full flex-col">
            {showSelector && (
              <div
                role="radiogroup"
                aria-label="Select program"
                className="mt-14 grid grid-cols-3 border-y"
              >
                {programs.map((x) => (
                  <button
                    key={x.id}
                    type="button"
                    role="radio"
                    aria-checked={x.id === programId}
                    onClick={() => onProgramChange(x.id)}
                    className={cn(
                      "spec min-h-11 border-r border-b-2 px-2 py-3 text-left text-[10px] last:border-r-0 focus-visible:outline-2 focus-visible:outline-ring",
                      x.id === programId
                        ? "border-b-primary text-foreground"
                        : "border-b-transparent text-muted-foreground hover:text-foreground",
                    )}
                  >
                    <span className="block">{x.index}</span>
                    <span className="block truncate">{x.title}</span>
                  </button>
                ))}
              </div>
            )}
            <SheetHeader className={cn("p-6 pb-4 text-left", !showSelector && "pt-12")}>
              <p className="spec text-xs text-muted-foreground">Program {p.index}</p>
              <SheetTitle className="text-2xl font-bold tracking-tight">{p.title}</SheetTitle>
              <SheetDescription className="spec text-xs text-foreground">{p.spec}</SheetDescription>
            </SheetHeader>
            <Separator />
            <div className="space-y-6 p-6">
              <div>
                <p className="spec mb-3 text-[11px] text-muted-foreground">Included</p>
                <ul className="space-y-2 text-sm">
                  {deliverables.map((d) => (
                    <li key={d} className="flex gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="spec mb-2 text-[11px] text-muted-foreground">Equipment</p>
                <p className="text-sm">{p.equipment}</p>
              </div>
              <Separator />
              <div className="flex items-baseline justify-between">
                <p className="spec text-[11px] text-muted-foreground">One-time investment</p>
                <p className="spec text-2xl font-semibold text-foreground">
                  {CURRENCY} {p.price}
                </p>
              </div>
              <Button
                size="lg"
                className="min-h-11 w-full rounded-sm"
                onClick={() => setConfirmed(true)}
              >
                Proceed to Checkout
              </Button>
              <p className="text-center text-xs text-muted-foreground">
                Lifetime access · No subscription
              </p>
            </div>
          </div>
        ) : (
          <div className="flex min-h-full flex-col p-6 pt-12">
            <SheetHeader className="p-0 text-left">
              <p className="spec text-xs text-primary">
                Order {p.index}-{p.weeks}W
              </p>
              <SheetTitle className="text-2xl font-bold tracking-tight">
                Order Confirmed — Instant Access Ready
              </SheetTitle>
              <SheetDescription>{p.title} is now available in your account.</SheetDescription>
            </SheetHeader>
            <div className="mt-8 space-y-3">
              <Button size="lg" className="min-h-11 w-full justify-start rounded-sm">
                <Smartphone aria-hidden="true" /> Open Training App
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="min-h-11 w-full justify-start rounded-sm"
              >
                <Download aria-hidden="true" /> Download PDF Logbook
              </Button>
            </div>
            <Button
              variant="ghost"
              className="mt-auto min-h-11 rounded-sm"
              onClick={() => onOpenChange(false)}
            >
              Close
            </Button>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
