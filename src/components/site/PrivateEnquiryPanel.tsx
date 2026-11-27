import { useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2, Download, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { downloadAtelierLogsheet } from "@/components/site/SystemsBlueprintSheet";
import { ENQUIRY_PATHWAYS, type EnquiryPathwayId } from "@/data/atelier";
import { CURRENCY, getProgram, programs, type ProgramId } from "@/data/programs";
import { cn } from "@/lib/utils";

interface PrivateEnquiryPanelProps {
  pathway: EnquiryPathwayId;
  onPathwayChange: (pathway: EnquiryPathwayId) => void;
  selectedProgramId: ProgramId;
  onProgramChange: (id: ProgramId) => void;
  onOpenBlueprint: (id: ProgramId) => void;
}

export function PrivateEnquiryPanel({
  pathway,
  onPathwayChange,
  selectedProgramId,
  onProgramChange,
  onOpenBlueprint,
}: PrivateEnquiryPanelProps) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [location, setLocation] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const activePathway = ENQUIRY_PATHWAYS.find((p) => p.id === pathway) ?? ENQUIRY_PATHWAYS[0]!;
  const activeProgram = getProgram(selectedProgramId);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (fullName.trim().length < 2) {
      setError("Please enter your full name.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    setError(null);
    const refCode = `KA-${pathway.slice(0, 3).toUpperCase()}-2026`;
    setSubmittedRef(refCode);
    toast.success(`Private enquiry ${refCode} registered for ${fullName.trim()}.`);
  };

  if (submittedRef) {
    return (
      <div className="obsidian-panel rounded-sm p-6 md:p-8">
        <div className="flex items-center gap-2.5 text-primary">
          <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
          <span className="eyebrow">Dossier Registered · {submittedRef}</span>
        </div>
        <h3 className="mt-3 text-2xl font-semibold tracking-tight text-foreground">
          {pathway === "digital"
            ? `${activeProgram.title} — Access Ready`
            : "Private Enquiry Received"}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          Thank you, <strong className="text-foreground">{fullName.trim()}</strong>. Confirmation
          and onboarding details for{" "}
          <strong className="text-foreground">{activePathway.title}</strong> have been dispatched to{" "}
          <span className="metric text-foreground">{email.trim()}</span>.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          {pathway === "digital" && (
            <>
              <Button
                type="button"
                onClick={() => onOpenBlueprint(activeProgram.id)}
                className="min-h-11 rounded-sm px-5 font-semibold"
              >
                Open 7-Day System Blueprint
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => downloadAtelierLogsheet(activeProgram)}
                className="min-h-11 rounded-sm"
              >
                <Download className="h-4 w-4 text-primary" aria-hidden="true" />
                Download Week 1 Logsheet
              </Button>
            </>
          )}
          <Button
            type="button"
            variant="ghost"
            onClick={() => setSubmittedRef(null)}
            className="min-h-11 rounded-sm text-xs text-muted-foreground hover:text-foreground"
          >
            Submit another enquiry
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="obsidian-panel rounded-sm p-6 md:p-8">
      <div className="border-b border-primary/20 pb-5">
        <p className="eyebrow text-primary">Act VI · Private Enquiry &amp; Direct Access</p>
        <h3 className="mt-1.5 text-2xl font-semibold tracking-tight text-foreground md:text-3xl">
          Apply for Access
        </h3>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Select your preferred pathway — onsite Walensee residency, ongoing 1:1 advisory with Lukas
          Keller, or immediate digital training system access.
        </p>
      </div>

      {/* Pathway Radio Selector */}
      <div
        role="radiogroup"
        aria-label="Select access pathway"
        className="mt-5 grid gap-2.5 md:grid-cols-3"
      >
        {ENQUIRY_PATHWAYS.map((item) => {
          const selected = item.id === pathway;
          return (
            <button
              key={item.id}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => onPathwayChange(item.id)}
              className={cn(
                "flex min-h-24 flex-col justify-between rounded-sm border p-3.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-ring",
                selected
                  ? "border-primary bg-primary/12 text-foreground"
                  : "border-border/70 bg-[#0d1119]/75 text-muted-foreground hover:border-primary/40 hover:text-foreground",
              )}
            >
              <div>
                <span className="eyebrow block text-[10px] text-primary">{item.code}</span>
                <span className="mt-1 block text-sm font-semibold text-foreground">
                  {item.title}
                </span>
                <span className="mt-0.5 block text-[11px] leading-snug text-muted-foreground">
                  {item.subtitle}
                </span>
              </div>
              <span className="metric mt-3 block text-xs font-semibold text-primary">
                {item.investment}
              </span>
            </button>
          );
        })}
      </div>

      <p className="mt-3 text-xs leading-relaxed text-muted-foreground">{activePathway.summary}</p>

      {/* Digital System Sub-Selector when Pathway 03 is chosen */}
      {pathway === "digital" && (
        <div className="mt-5 rounded-sm border border-border/80 bg-[#0c1018]/80 p-3.5">
          <span className="eyebrow block text-muted-foreground">Select Digital Manual</span>
          <div
            role="radiogroup"
            aria-label="Select digital system"
            className="mt-2.5 grid gap-2 sm:grid-cols-3"
          >
            {programs.map((prog) => {
              const active = prog.id === selectedProgramId;
              return (
                <button
                  key={prog.id}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => onProgramChange(prog.id)}
                  className={cn(
                    "min-h-12 rounded-sm border px-3 py-2 text-left transition-colors focus-visible:outline-2 focus-visible:outline-ring",
                    active
                      ? "border-primary bg-primary/15 text-foreground"
                      : "border-border/60 bg-background/60 text-muted-foreground hover:text-foreground",
                  )}
                >
                  <span className="metric block text-[11px] text-primary">
                    {prog.index} · {CURRENCY} {prog.price}
                  </span>
                  <span className="block truncate text-xs font-semibold">{prog.title}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="enquiry-name" className="text-xs font-medium">
            Full name *
          </Label>
          <Input
            id="enquiry-name"
            name="fullName"
            autoComplete="name"
            placeholder="Dr. Henrik Lindqvist"
            value={fullName}
            onChange={(e) => {
              setFullName(e.target.value);
              if (error) setError(null);
            }}
            className="h-11 rounded-sm border-border/80 bg-[#0b0f17]/90"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="enquiry-email" className="text-xs font-medium">
            Email address *
          </Label>
          <Input
            id="enquiry-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="henrik@zurich-partners.ch"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (error) setError(null);
            }}
            className="h-11 rounded-sm border-border/80 bg-[#0b0f17]/90"
          />
        </div>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="enquiry-location" className="text-xs font-medium">
            Base city / timezone <span className="text-muted-foreground">(optional)</span>
          </Label>
          <Input
            id="enquiry-location"
            name="location"
            placeholder="Zürich / London / Singapore"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="h-11 rounded-sm border-border/80 bg-[#0b0f17]/90"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="enquiry-notes" className="text-xs font-medium">
            Primary objective or preferred dates{" "}
            <span className="text-muted-foreground">(optional)</span>
          </Label>
          <Textarea
            id="enquiry-notes"
            name="notes"
            rows={1}
            placeholder="Autumn 4-day Walensee block / strength & ski-mountaineering prep"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="min-h-11 resize-none rounded-sm border-border/80 bg-[#0b0f17]/90 py-2.5"
          />
        </div>
      </div>

      {error && (
        <p role="alert" className="mt-3 text-xs font-medium text-destructive">
          {error}
        </p>
      )}

      <div className="mt-6 flex flex-col justify-between gap-4 border-t border-border/60 pt-5 sm:flex-row sm:items-center">
        <p className="flex items-center gap-2 text-xs text-muted-foreground">
          <ShieldCheck className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
          <span>{activePathway.availability} · Strictly confidential review</span>
        </p>
        <Button type="submit" size="lg" className="min-h-12 rounded-sm px-7 text-sm font-semibold">
          {pathway === "digital"
            ? `Unlock ${activeProgram.title} · ${CURRENCY} ${activeProgram.price}`
            : "Submit Private Enquiry"}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Button>
      </div>
    </form>
  );
}
