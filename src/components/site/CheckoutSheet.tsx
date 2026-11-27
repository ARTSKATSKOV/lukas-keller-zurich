import { useEffect, useState, type FormEvent } from "react";
import { Check, Download, ShieldCheck, Smartphone } from "lucide-react";
import { toast } from "sonner";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { triggerLogsheetDownload } from "@/components/site/ProgramPreviewDialog";
import { CURRENCY, deliverables, getProgram, programs, type ProgramId } from "@/data/programs";
import { cn } from "@/lib/utils";

type PaymentMethod = "twint" | "card" | "apple-pay";

const PAYMENT_METHODS: ReadonlyArray<{ id: PaymentMethod; label: string; detail: string }> = [
  { id: "twint", label: "TWINT", detail: "Swiss instant mobile pay" },
  { id: "card", label: "Card", detail: "Visa, Mastercard, Amex" },
  { id: "apple-pay", label: "Apple Pay", detail: "Express 1-tap" },
];

interface CheckoutSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  programId: ProgramId;
  onProgramChange: (id: ProgramId) => void;
  showSelector: boolean;
  onOpenTrainingApp?: (id: ProgramId) => void;
}

export function CheckoutSheet({
  open,
  onOpenChange,
  programId,
  onProgramChange,
  showSelector,
  onOpenTrainingApp,
}: CheckoutSheetProps) {
  const [confirmed, setConfirmed] = useState(false);
  const [selectorExpanded, setSelectorExpanded] = useState(showSelector);
  const [buyerName, setBuyerName] = useState("");
  const [buyerEmail, setBuyerEmail] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("twint");
  const [formError, setFormError] = useState<string | null>(null);

  const p = getProgram(programId);

  useEffect(() => {
    setSelectorExpanded(showSelector);
  }, [showSelector, open]);

  useEffect(() => {
    if (!open) {
      setConfirmed(false);
      setFormError(null);
    }
  }, [open]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedEmail = buyerEmail.trim();
    if (trimmedEmail.length > 0 && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setFormError("Please enter a valid email address for delivery.");
      return;
    }
    setFormError(null);
    setConfirmed(true);
    toast.success(`Order confirmed — ${p.title} unlocked.`);
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className="w-full overflow-y-auto rounded-none border-l bg-card p-0 sm:max-w-lg"
      >
        {!confirmed ? (
          <form onSubmit={handleSubmit} noValidate className="flex min-h-full flex-col">
            {selectorExpanded && (
              <div
                role="radiogroup"
                aria-label="Select program"
                className="mt-14 grid grid-cols-3 border-y bg-secondary/50"
              >
                {programs.map((x) => {
                  const active = x.id === programId;
                  return (
                    <button
                      key={x.id}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => onProgramChange(x.id)}
                      className={cn(
                        "min-h-14 border-r border-b-2 px-3 py-2.5 text-left transition-colors last:border-r-0 focus-visible:outline-2 focus-visible:outline-ring",
                        active
                          ? "border-b-primary bg-card text-foreground"
                          : "border-b-transparent text-muted-foreground hover:text-foreground",
                      )}
                    >
                      <span className="metric block text-[11px] font-medium text-primary">
                        {x.index} · CHF {x.price}
                      </span>
                      <span className="mt-0.5 block truncate text-xs font-semibold">{x.title}</span>
                    </button>
                  );
                })}
              </div>
            )}

            <SheetHeader className={cn("p-6 pb-5 text-left", !selectorExpanded && "pt-14")}>
              <div className="flex items-center justify-between gap-2">
                <p className="eyebrow text-primary">System {p.index}</p>
                {!selectorExpanded && (
                  <button
                    type="button"
                    onClick={() => setSelectorExpanded(true)}
                    className="text-xs font-medium text-muted-foreground underline underline-offset-4 hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"
                  >
                    Switch program
                  </button>
                )}
              </div>
              <SheetTitle className="mt-1 text-2xl font-semibold tracking-tight">
                {p.title}
              </SheetTitle>
              <SheetDescription className="metric text-xs text-muted-foreground">
                {p.spec} · {p.equipmentShort}
              </SheetDescription>
            </SheetHeader>

            <Separator />

            <div className="flex-1 space-y-6 p-6">
              <div>
                <p className="eyebrow mb-3 text-muted-foreground">Included With Instant Access</p>
                <ul className="space-y-2 text-sm">
                  {deliverables.map((d) => (
                    <li key={d} className="flex gap-2.5 leading-snug">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Separator />

              <div className="space-y-4">
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label htmlFor="checkout-name" className="text-xs font-medium">
                      Full name <span className="text-muted-foreground">(optional)</span>
                    </Label>
                    <Input
                      id="checkout-name"
                      name="name"
                      autoComplete="name"
                      placeholder="Martin Weber"
                      value={buyerName}
                      onChange={(e) => setBuyerName(e.target.value)}
                      className="h-11 rounded-sm bg-background"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="checkout-email" className="text-xs font-medium">
                      Delivery email <span className="text-muted-foreground">(for receipt)</span>
                    </Label>
                    <Input
                      id="checkout-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="martin@domain.ch"
                      value={buyerEmail}
                      onChange={(e) => {
                        setBuyerEmail(e.target.value);
                        if (formError) setFormError(null);
                      }}
                      aria-invalid={formError ? "true" : undefined}
                      className="h-11 rounded-sm bg-background"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <span className="block text-xs font-medium">Payment method</span>
                  <div
                    role="radiogroup"
                    aria-label="Payment method"
                    className="grid grid-cols-3 gap-2"
                  >
                    {PAYMENT_METHODS.map((m) => {
                      const isSelected = paymentMethod === m.id;
                      return (
                        <button
                          key={m.id}
                          type="button"
                          role="radio"
                          aria-checked={isSelected}
                          onClick={() => setPaymentMethod(m.id)}
                          className={cn(
                            "min-h-12 rounded-sm border px-3 py-2 text-left transition-colors focus-visible:outline-2 focus-visible:outline-ring",
                            isSelected
                              ? "border-foreground bg-secondary/70 text-foreground"
                              : "border-border bg-background text-muted-foreground hover:text-foreground",
                          )}
                        >
                          <span className="block text-xs font-semibold">{m.label}</span>
                          <span className="block truncate text-[10px] text-muted-foreground">
                            {m.detail}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {formError && (
                  <p role="alert" className="text-xs font-medium text-destructive">
                    {formError}
                  </p>
                )}
              </div>

              <div className="rounded-sm border bg-secondary/50 p-4">
                <div className="flex items-baseline justify-between">
                  <span className="text-sm font-medium">One-time total</span>
                  <span className="metric text-2xl font-semibold text-foreground">
                    {CURRENCY} {p.price}
                  </span>
                </div>
                <p className="mt-1.5 flex items-center gap-1.5 text-xs text-muted-foreground">
                  <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
                  No recurring charges · Includes 14-day free system exchange
                </p>
              </div>

              <Button type="submit" size="lg" className="min-h-12 w-full rounded-sm text-sm">
                Proceed to Checkout
              </Button>
            </div>
          </form>
        ) : (
          <div className="flex min-h-full flex-col p-6 pt-14">
            <SheetHeader className="p-0 text-left">
              <p className="eyebrow text-primary">
                Order {p.index}-{p.weeks}W · Paid via{" "}
                {PAYMENT_METHODS.find((m) => m.id === paymentMethod)?.label}
              </p>
              <SheetTitle className="mt-1 text-2xl font-semibold tracking-tight">
                Order Confirmed — Instant Access Ready
              </SheetTitle>
              <SheetDescription className="text-sm text-muted-foreground">
                {p.title} is unlocked
                {buyerEmail.trim() ? ` and sent to ${buyerEmail.trim()}` : " in your browser"}.
              </SheetDescription>
            </SheetHeader>

            <div className="mt-6 rounded-sm border bg-secondary/40 p-4 text-xs leading-relaxed text-muted-foreground">
              <p className="font-medium text-foreground">
                Welcome{buyerName.trim() ? `, ${buyerName.trim()}` : ""}. Start with Session{" "}
                {p.week.find((d) => d.type === "train")?.code ?? "A"}:
              </p>
              <p className="mt-1">
                Bookmark your interactive training view or print Weeks 1–4 on A4 paper before
                heading to the gym.
              </p>
            </div>

            <div className="mt-6 space-y-3">
              <Button
                type="button"
                size="lg"
                className="min-h-12 w-full justify-start rounded-sm"
                onClick={() => {
                  onOpenChange(false);
                  onOpenTrainingApp?.(p.id);
                }}
              >
                <Smartphone className="h-4 w-4" aria-hidden="true" />
                Open Training App
              </Button>
              <Button
                type="button"
                size="lg"
                variant="outline"
                className="min-h-12 w-full justify-start rounded-sm"
                onClick={() => triggerLogsheetDownload(p)}
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download PDF Logbook
              </Button>
            </div>

            <Button
              type="button"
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
