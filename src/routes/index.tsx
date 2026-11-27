import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, Clock, Dumbbell, FileSpreadsheet, Layers } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CheckoutSheet } from "@/components/site/CheckoutSheet";
import { ProgramPreviewDialog } from "@/components/site/ProgramPreviewDialog";
import { SiteHeader } from "@/components/site/SiteHeader";
import { absoluteUrl, buildHomeMeta, buildStructuredData } from "@/data/metadata";
import {
  CURRENCY,
  faqs,
  getProgram,
  logistics,
  programCategories,
  programs,
  testimonials,
  type ProgramCategory,
  type ProgramId,
} from "@/data/programs";
import { cn } from "@/lib/utils";
import hero from "@/assets/hero.jpg";
import coach from "@/assets/coach.jpg";
import studio from "@/assets/studio.jpg";
import alpine from "@/assets/alpine.jpg";
import kettlebell from "@/assets/kettlebell.jpg";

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

const CTA = "Get Your Program";

const HERO_SPECS = [
  { metric: "03", label: "Progressive Systems", detail: "Strength, hybrid & mobility" },
  { metric: "30–50m", label: "Fixed Session Cap", detail: "Warm-up & accessories included" },
  { metric: "App + A4", label: "Dual Delivery", detail: "Mobile view & printable logsheets" },
  { metric: "CHF 89–149", label: "One-Time Purchase", detail: "Zero recurring subscriptions" },
] as const;

function Index() {
  return <LandingPage />;
}

export function LandingPage() {
  const [selected, setSelected] = useState<ProgramId>("alpine-strength");
  const [categoryFilter, setCategoryFilter] = useState<ProgramCategory>("all");
  const [selectedDayIndex, setSelectedDayIndex] = useState<number>(0);
  const [open, setOpen] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [showSelector, setShowSelector] = useState(true);
  const [stickyVisible, setStickyVisible] = useState(false);

  const heroRef = useRef<HTMLElement>(null);
  const programsRef = useRef<HTMLElement>(null);
  const finalRef = useRef<HTMLElement>(null);
  const footerRef = useRef<HTMLElement>(null);
  const vis = useRef({ hero: true, programs: false, final: false, footer: false });

  useEffect(() => {
    const entriesToObserve: Array<[Element | null, keyof typeof vis.current]> = [
      [heroRef.current, "hero"],
      [programsRef.current, "programs"],
      [finalRef.current, "final"],
      [footerRef.current, "footer"],
    ];
    const map = new Map<Element, keyof typeof vis.current>();
    for (const [el, key] of entriesToObserve) {
      if (el) map.set(el, key);
    }
    if (map.size === 0 || typeof IntersectionObserver === "undefined") return;

    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        const k = map.get(e.target);
        if (k) vis.current[k] = e.isIntersecting;
      });
      const v = vis.current;
      setStickyVisible(!v.hero && !v.programs && !v.final && !v.footer);
    });
    map.forEach((_, el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const selectProgram = (id: ProgramId) => {
    setSelected(id);
    setSelectedDayIndex(0);
  };

  const openGeneric = () => {
    setShowSelector(true);
    setOpen(true);
  };

  const openFor = (id: ProgramId) => {
    setSelected(id);
    setShowSelector(false);
    setOpen(true);
  };

  const handleCategoryChange = (cat: ProgramCategory) => {
    setCategoryFilter(cat);
    if (cat !== "all") {
      const match = programs.find((p) => p.category === cat);
      if (match) {
        setSelected(match.id);
        setSelectedDayIndex(0);
      }
    }
  };

  const active = getProgram(selected);

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-primary-foreground">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-sm focus:bg-primary focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:text-primary-foreground focus:outline-2 focus:outline-offset-2 focus:outline-ring"
      >
        Skip to main content
      </a>

      <SiteHeader
        onOpenCheckout={openGeneric}
        onOpenPreview={() => setPreviewOpen(true)}
        ctaLabel={CTA}
      />

      <main id="main-content">
        {/* Hero */}
        <section ref={heroRef} aria-labelledby="hero-heading" className="border-b">
          <div className="mx-auto max-w-7xl px-5 pt-12 pb-16 md:px-8 md:pt-20 md:pb-24">
            <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2.5 rounded-sm border bg-card px-3 py-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
                  <span className="eyebrow text-[11px] text-muted-foreground">
                    Zürich-Enge · Structured Training Systems
                  </span>
                </div>

                <h1
                  id="hero-heading"
                  className="mt-7 text-4xl leading-[1.04] font-semibold tracking-[-0.035em] text-balance sm:text-5xl md:text-6xl lg:text-[4.15rem]"
                >
                  Engineered Strength Programs.{" "}
                  <span className="editorial-italic font-normal text-foreground/90">
                    Zero Guesswork.
                  </span>
                </h1>

                <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
                  Self-guided strength, aerobic threshold, and joint-durability systems by Swiss
                  S&amp;C coach Lukas Keller. Designed for demanding schedules: walk into the gym,
                  follow the exact session sheet, and finish in 30 to 50 minutes.
                </p>

                <div className="mt-9 flex flex-wrap items-center gap-3.5">
                  <Button
                    type="button"
                    size="lg"
                    className="min-h-12 rounded-sm px-7 text-sm font-medium"
                    onClick={openGeneric}
                  >
                    {CTA}
                    <ArrowRight className="ml-1 h-4 w-4" aria-hidden="true" />
                  </Button>
                  <Button
                    type="button"
                    size="lg"
                    variant="outline"
                    className="min-h-12 rounded-sm bg-card px-5 text-sm font-medium"
                    onClick={() => setPreviewOpen(true)}
                  >
                    <FileSpreadsheet className="h-4 w-4 text-primary" aria-hidden="true" />
                    Preview App &amp; Logsheet
                  </Button>
                  <a
                    href="#programs"
                    className="inline-flex min-h-11 items-center px-2 text-sm font-medium text-muted-foreground underline-offset-4 hover:text-foreground hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                  >
                    Compare 3 systems
                  </a>
                </div>

                <p className="mt-5 text-xs text-muted-foreground">
                  Instant web &amp; printable PDF delivery · One-time payment in CHF · 14-day free
                  program exchange
                </p>
              </div>

              <div className="lg:col-span-5">
                <figure className="relative">
                  <div className="overflow-hidden rounded-sm border bg-secondary">
                    <img
                      src={hero}
                      alt="Athlete chalking hands before a barbell deadlift on an oak platform in a sunlit Zurich concrete studio"
                      width={960}
                      height={1280}
                      fetchPriority="high"
                      className="aspect-[3/4] w-full object-cover"
                    />
                  </div>
                  <figcaption className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
                    <span>Private Strength Platform · Zürich, CH</span>
                    <span className="metric">47.366° N, 8.531° E</span>
                  </figcaption>
                </figure>
              </div>
            </div>

            <ul
              aria-label="Program key specifications"
              className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-sm border bg-border md:mt-20 md:grid-cols-4"
            >
              {HERO_SPECS.map((item) => (
                <li key={item.label} className="bg-card p-5 md:p-6">
                  <p className="metric text-xl font-semibold tracking-tight text-foreground md:text-2xl">
                    {item.metric}
                  </p>
                  <p className="mt-1.5 text-sm font-medium text-foreground">{item.label}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">{item.detail}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Section 01 — Programs */}
        <section
          id="programs"
          ref={programsRef}
          aria-labelledby="programs-heading"
          className="scroll-mt-20 border-b py-20 md:py-28"
        >
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <SectionHead
                id="programs-heading"
                index="01"
                label="Training Systems"
                title="Three complete systems. Transparent scope and pricing."
                subtitle="Filter by primary goal or compare all three side by side. Every program is a complete 6–10 week progression — pay once, keep forever."
              />

              <div
                role="group"
                aria-label="Filter programs by goal"
                className="flex flex-wrap gap-1.5"
              >
                {programCategories.map((cat) => {
                  const activeCat = categoryFilter === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      aria-pressed={activeCat}
                      onClick={() => handleCategoryChange(cat.id)}
                      className={cn(
                        "min-h-10 rounded-sm border px-3.5 py-2 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-ring",
                        activeCat
                          ? "border-foreground bg-foreground text-background"
                          : "border-border bg-card text-muted-foreground hover:text-foreground",
                      )}
                    >
                      {cat.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-12 grid gap-6 lg:grid-cols-3">
              {programs.map((p) => {
                const isActive = p.id === selected;
                const isDimmed = categoryFilter !== "all" && p.category !== categoryFilter;

                return (
                  <article
                    key={p.id}
                    aria-label={p.title}
                    className={cn(
                      "relative flex flex-col rounded-sm border bg-card p-6 transition-all duration-200 md:p-8",
                      isActive
                        ? "border-foreground ring-1 ring-foreground"
                        : "border-border hover:border-foreground/40",
                      isDimmed && "opacity-55 hover:opacity-100",
                    )}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="metric text-xs font-medium text-muted-foreground">
                          {p.index}
                        </span>
                        <span className="text-border" aria-hidden="true">
                          /
                        </span>
                        <span className="text-xs font-medium text-primary">{p.badge}</span>
                      </div>
                      {isActive && (
                        <Badge
                          variant="secondary"
                          className="rounded-sm border px-2 py-0.5 text-[11px] font-medium"
                        >
                          Previewing
                        </Badge>
                      )}
                    </div>

                    <div className="mt-4 flex items-baseline justify-between gap-4 border-b pb-5">
                      <div>
                        <h3 className="text-2xl font-semibold tracking-tight">{p.title}</h3>
                        <p className="mt-1.5 text-sm leading-snug text-muted-foreground">
                          {p.tagline}
                        </p>
                      </div>
                      <div className="shrink-0 text-right">
                        <p className="metric text-xl font-semibold text-foreground">
                          {CURRENCY} {p.price}
                        </p>
                        <p className="text-[11px] text-muted-foreground">one-time</p>
                      </div>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-2">
                      <span className="metric inline-flex items-center gap-1.5 rounded-sm bg-secondary px-2.5 py-1 text-xs font-medium">
                        <Layers className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
                        {p.weeks} weeks
                      </span>
                      <span className="metric inline-flex items-center gap-1.5 rounded-sm bg-secondary px-2.5 py-1 text-xs font-medium">
                        <Dumbbell
                          className="h-3.5 w-3.5 text-muted-foreground"
                          aria-hidden="true"
                        />
                        {p.sessionsPerWeek}× / week
                      </span>
                      <span className="metric inline-flex items-center gap-1.5 rounded-sm bg-secondary px-2.5 py-1 text-xs font-medium">
                        <Clock className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
                        {p.sessionMinutes}
                      </span>
                    </div>

                    <dl className="mt-6 space-y-4 text-sm">
                      <div>
                        <dt className="text-xs font-medium text-muted-foreground">
                          Best suited for
                        </dt>
                        <dd className="mt-1 leading-relaxed text-foreground">{p.idealFor}</dd>
                      </div>
                      <div>
                        <dt className="text-xs font-medium text-muted-foreground">
                          Expected outcome
                        </dt>
                        <dd className="mt-1 leading-relaxed text-muted-foreground">{p.outcome}</dd>
                      </div>
                      <div>
                        <dt className="text-xs font-medium text-muted-foreground">
                          Required equipment
                        </dt>
                        <dd className="mt-1 font-medium text-foreground">{p.equipment}</dd>
                      </div>
                    </dl>

                    <div className="mt-auto space-y-2.5 pt-8">
                      <a
                        href="#week"
                        onClick={() => selectProgram(p.id)}
                        aria-current={isActive ? "true" : undefined}
                        className={cn(
                          "flex min-h-11 items-center justify-center rounded-sm border px-4 py-2.5 text-center text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                          isActive
                            ? "border-foreground bg-secondary text-foreground"
                            : "border-border bg-background text-foreground hover:bg-secondary/70",
                        )}
                      >
                        Preview Week
                      </a>
                      <Button
                        type="button"
                        className="min-h-11 w-full rounded-sm text-sm font-medium"
                        aria-label={`${CTA} — ${p.title}`}
                        onClick={() => openFor(p.id)}
                      >
                        {CTA} · {CURRENCY} {p.price}
                      </Button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Section 02 — Interactive Sample Week & Session Inspector */}
        <section
          id="week"
          aria-labelledby="week-heading"
          className="scroll-mt-20 border-b bg-secondary/45 py-20 md:py-28"
        >
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <SectionHead
                id="week-heading"
                index="02"
                label="Weekly Blueprint"
                title="Inspect a real training week before you buy."
                subtitle="Select any system below, then click any day of the week to inspect the warm-up, primary lifts, target RPE, and recovery rhythm."
              />
              <Button
                type="button"
                variant="outline"
                onClick={() => setPreviewOpen(true)}
                className="min-h-11 shrink-0 self-start rounded-sm bg-card md:self-auto"
              >
                <FileSpreadsheet className="h-4 w-4 text-primary" aria-hidden="true" />
                Open Interactive Logbook
              </Button>
            </div>

            <Tabs
              value={selected}
              onValueChange={(v) => selectProgram(v as ProgramId)}
              className="mt-10"
            >
              <TabsList className="grid h-auto w-full grid-cols-1 gap-1.5 rounded-sm border bg-card p-1.5 sm:grid-cols-3">
                {programs.map((p) => (
                  <TabsTrigger
                    key={p.id}
                    value={p.id}
                    className="min-h-12 justify-between rounded-sm px-4 py-2.5 text-left text-sm font-medium focus-visible:outline-2 focus-visible:outline-ring data-[state=active]:bg-foreground data-[state=active]:text-background data-[state=active]:shadow-none"
                  >
                    <span className="truncate">
                      <span className="metric mr-2 opacity-70">{p.index}</span>
                      {p.title}
                    </span>
                    <span className="metric ml-2 hidden text-xs opacity-75 xl:inline">
                      {p.sessionsPerWeek}×/wk
                    </span>
                  </TabsTrigger>
                ))}
              </TabsList>

              {programs.map((p) => {
                const safeIdx =
                  selectedDayIndex >= 0 && selectedDayIndex < p.week.length ? selectedDayIndex : 0;
                const currentDay = p.week[safeIdx] ?? p.week[0]!;

                return (
                  <TabsContent key={p.id} value={p.id} className="mt-8 space-y-8">
                    <div className="grid gap-6 lg:grid-cols-12">
                      {/* Left: Legible 7-Day Schedule Selector */}
                      <div
                        role="listbox"
                        aria-label={`${p.title} weekly schedule`}
                        className=" divide-y overflow-hidden rounded-sm border bg-card lg:col-span-5"
                      >
                        {p.week.map((d, idx) => {
                          const isSelectedDay = idx === safeIdx;
                          return (
                            <button
                              key={d.day}
                              type="button"
                              role="option"
                              aria-selected={isSelectedDay}
                              onClick={() => setSelectedDayIndex(idx)}
                              className={cn(
                                "flex min-h-14 w-full items-center justify-between gap-3 px-4 py-3.5 text-left transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring",
                                isSelectedDay ? "bg-secondary/90" : "bg-card hover:bg-secondary/40",
                              )}
                            >
                              <div className="flex min-w-0 items-center gap-3.5">
                                <span
                                  className={cn(
                                    "metric w-10 shrink-0 text-xs font-semibold",
                                    isSelectedDay ? "text-primary" : "text-muted-foreground",
                                  )}
                                >
                                  {d.day}
                                </span>
                                <div className="min-w-0">
                                  <p className="truncate text-sm font-semibold text-foreground">
                                    {d.title}
                                  </p>
                                  <p className="truncate text-xs text-muted-foreground">
                                    {d.main ? d.main.join(" · ") : d.accessory}
                                  </p>
                                </div>
                              </div>

                              <div className="flex shrink-0 items-center gap-2">
                                {d.type === "train" ? (
                                  <span className="metric rounded-sm border border-primary/30 bg-primary/10 px-2 py-0.5 text-[11px] font-medium text-primary">
                                    {d.duration}
                                  </span>
                                ) : (
                                  <span className="rounded-sm bg-secondary px-2 py-0.5 text-[11px] text-muted-foreground">
                                    Recovery
                                  </span>
                                )}
                              </div>
                            </button>
                          );
                        })}
                      </div>

                      {/* Right: Detailed Day Session Blueprint */}
                      <div className="flex flex-col justify-between rounded-sm border bg-card p-6 md:p-8 lg:col-span-7">
                        <div>
                          <div className="flex flex-wrap items-center justify-between gap-3 border-b pb-5">
                            <div>
                              <p className="eyebrow text-primary">
                                {currentDay.dayFull}
                                {currentDay.code ? ` · Session ${currentDay.code}` : " · Recovery"}
                              </p>
                              <h3 className="mt-1 text-2xl font-semibold tracking-tight">
                                {currentDay.title}
                              </h3>
                            </div>
                            {currentDay.duration && (
                              <span className="metric rounded-sm border bg-secondary px-3 py-1.5 text-xs font-medium">
                                {currentDay.duration}
                              </span>
                            )}
                          </div>

                          {currentDay.warmup && (
                            <div className="mt-5 rounded-sm bg-secondary/60 px-4 py-3">
                              <p className="text-xs font-semibold text-foreground">
                                Movement Prep &amp; Ramp
                              </p>
                              <p className="mt-0.5 text-sm text-muted-foreground">
                                {currentDay.warmup}
                              </p>
                            </div>
                          )}

                          {currentDay.exercises && currentDay.exercises.length > 0 ? (
                            <div className="mt-5 space-y-3">
                              <p className="text-xs font-semibold text-muted-foreground">
                                Primary Work
                              </p>
                              {currentDay.exercises.map((ex, i) => (
                                <div key={ex.name} className="rounded-sm border bg-background p-4">
                                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                                    <p className="text-sm font-semibold text-foreground">
                                      <span className="metric mr-2 text-xs text-muted-foreground">
                                        {String.fromCharCode(65 + i)}1
                                      </span>
                                      {ex.name}
                                    </p>
                                    <span className="metric rounded-sm bg-secondary px-2.5 py-0.5 text-xs font-semibold text-foreground">
                                      {ex.prescription}
                                    </span>
                                  </div>
                                  <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                                    {ex.intent}
                                  </p>
                                </div>
                              ))}
                            </div>
                          ) : (
                            <div className="mt-5 rounded-sm border bg-background p-5">
                              <p className="text-xs font-semibold text-muted-foreground">
                                Recovery Protocol
                              </p>
                              <p className="mt-1.5 text-sm leading-relaxed text-foreground">
                                {currentDay.accessory}
                              </p>
                            </div>
                          )}

                          {currentDay.type === "train" && currentDay.accessory && (
                            <div className="mt-4 rounded-sm border border-dashed p-4">
                              <p className="text-xs font-semibold text-foreground">
                                Accessory &amp; Resilience Finisher
                              </p>
                              <p className="mt-1 text-sm text-muted-foreground">
                                {currentDay.accessory}
                              </p>
                            </div>
                          )}
                        </div>

                        {currentDay.coachNote && (
                          <div className="mt-6 border-t pt-4">
                            <p className="text-xs leading-relaxed text-muted-foreground">
                              <strong className="font-semibold text-foreground">
                                Coach’s Note:
                              </strong>{" "}
                              {currentDay.coachNote}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Multi-week block progression bar */}
                    <div className="grid gap-px overflow-hidden rounded-sm border bg-border md:grid-cols-3">
                      {p.blocks.map((block) => (
                        <div key={block.phase} className="bg-card p-5">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-semibold text-foreground">
                              {block.phase}
                            </span>
                            <span className="metric text-xs text-primary">{block.weeks}</span>
                          </div>
                          <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                            {block.objective}
                          </p>
                        </div>
                      ))}
                    </div>
                  </TabsContent>
                );
              })}
            </Tabs>
          </div>
        </section>

        {/* Section 03 — Methodology & The Coach */}
        <section
          id="coach"
          aria-labelledby="coach-heading"
          className="scroll-mt-20 border-b py-20 md:py-28"
        >
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-5">
                <figure>
                  <div className="overflow-hidden rounded-sm border bg-secondary">
                    <img
                      src={coach}
                      alt="Environmental portrait of strength and conditioning coach Lukas Keller holding a linen training notebook in his Zurich studio"
                      width={960}
                      height={1280}
                      loading="lazy"
                      className="aspect-[3/4] w-full object-cover"
                    />
                  </div>
                  <figcaption className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
                    <span>Lukas Keller · BSc Sports Science, Swiss Olympic S&amp;C</span>
                    <span>Zürich</span>
                  </figcaption>
                </figure>
              </div>

              <div className="lg:col-span-7">
                <SectionHead
                  id="coach-heading"
                  index="03"
                  label="Method & Coach"
                  title="Lukas Keller, 35. Engineered in Zürich for real-world longevity."
                  subtitle="A decade of private coaching distilled into self-sufficient training manuals."
                />

                <div className="mt-10 grid gap-6 sm:grid-cols-3">
                  {[
                    {
                      title: "Alpine Racing Roots",
                      body: "Former Swiss regional alpine ski racer. Joint integrity, eccentric deceleration, and high-force lower-body prep sit at the core of every cycle.",
                    },
                    {
                      title: "10+ Years in Zürich",
                      body: "Trusted in Zürich-Enge by surgeons, partners, founders, and endurance athletes whose calendars leave zero room for junk volume.",
                    },
                    {
                      title: "Measured Progression",
                      body: "Every session tracks working load and RPE so progress compounds predictably across months without nervous-system burnout.",
                    },
                  ].map((item) => (
                    <div key={item.title} className="border-t-2 border-foreground pt-4">
                      <h3 className="text-base font-semibold tracking-tight">{item.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {item.body}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Cohesive 3-image documentary essay — zero duplicate images */}
                <div className="mt-12 grid gap-5 sm:grid-cols-2">
                  <Figure
                    src={studio}
                    alt="Minimalist private strength studio in Zurich with board-formed concrete walls and oak lifting platform"
                    caption="Fig. 01 — Private strength studio, Zürich-Enge"
                  />
                  <Figure
                    src={alpine}
                    alt="Trail runner ascending a Swiss alpine ridge above a mountain lake in morning mist"
                    caption="Fig. 02 — Aerobic threshold testing, Graubünden Alps"
                  />
                </div>
                <div className="mt-5">
                  <Figure
                    src={kettlebell}
                    alt="Matte black cast-iron kettlebells beside an open Swiss-grid training logbook and steel stopwatch"
                    caption="Fig. 03 — Analog logbook & minimal kettlebell standard"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 04 — Client Records */}
        <section
          id="results"
          aria-labelledby="proof-heading"
          className="scroll-mt-20 border-b bg-secondary/35 py-20 md:py-28"
        >
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <SectionHead
              id="proof-heading"
              index="04"
              label="Client Outcomes"
              title="Logged results from busy professionals."
              subtitle="Documented training cycles completed alongside full-time executive and clinical schedules."
            />

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {testimonials.map((t) => (
                <figure
                  key={t.name}
                  className="flex flex-col justify-between rounded-sm border bg-card p-6 md:p-8"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b pb-4">
                      <span className="text-xs font-medium text-muted-foreground">
                        {t.programTitle}
                      </span>
                      <span className="metric rounded-sm bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">
                        {t.metric}
                      </span>
                    </div>
                    <blockquote className="mt-6 text-base leading-relaxed text-foreground">
                      “{t.quote}”
                    </blockquote>
                  </div>
                  <figcaption className="mt-8 border-t pt-4 text-xs">
                    <span className="font-semibold text-foreground">{t.name}</span>
                    <span className="mx-1.5 text-muted-foreground">·</span>
                    <span className="text-muted-foreground">{t.role}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* Section 05 — Practical Specification & Buyer FAQ */}
        <section id="faq" aria-labelledby="faq-heading" className="scroll-mt-20 py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-5">
                <SectionHead
                  id="faq-heading"
                  index="05"
                  label="Specification & FAQ"
                  title="Practical details, answered plainly."
                  subtitle="Everything you need to know about equipment, missed workouts, RPE, and delivery."
                />

                <dl className="mt-10 space-y-5 border-t pt-6">
                  {logistics.slice(0, 4).map((item) => (
                    <div key={item.label} className="flex gap-3">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                      <div>
                        <dt className="text-sm font-semibold text-foreground">{item.label}</dt>
                        <dd className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                          {item.body}
                        </dd>
                      </div>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="lg:col-span-7">
                <Accordion
                  type="single"
                  collapsible
                  defaultValue="faq-0"
                  className="divide-y rounded-sm border bg-card px-6"
                >
                  {faqs.map((faq, idx) => (
                    <AccordionItem
                      key={faq.question}
                      value={`faq-${idx}`}
                      className="border-b last:border-b-0"
                    >
                      <AccordionTrigger className="min-h-14 py-5 text-base font-medium hover:no-underline">
                        {faq.question}
                      </AccordionTrigger>
                      <AccordionContent className="pb-5 text-sm leading-relaxed text-muted-foreground">
                        {faq.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            </div>
          </div>
        </section>

        {/* Final Basalt Architectural CTA */}
        <section
          ref={finalRef}
          aria-labelledby="final-cta-heading"
          className="bg-ink text-ink-foreground"
        >
          <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
            <div className="grid items-end gap-10 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <p className="eyebrow text-ink-muted">Start Your Next Cycle</p>
                <h2
                  id="final-cta-heading"
                  className="mt-4 max-w-3xl text-3xl leading-[1.08] font-semibold tracking-[-0.03em] sm:text-4xl md:text-5xl"
                >
                  A fixed weekly structure.{" "}
                  <span className="editorial-italic font-normal text-ink-foreground/90">
                    Measurable progress.
                  </span>{" "}
                  One transparent payment.
                </h2>
                <p className="mt-4 max-w-xl text-sm leading-relaxed text-ink-muted md:text-base">
                  Instant access to the mobile gym view, printable A4 logbooks, and movement
                  standards. Backed by a 14-day complimentary program swap.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 lg:col-span-4 lg:justify-end">
                <Button
                  type="button"
                  size="lg"
                  className="min-h-12 rounded-sm px-7 text-sm font-medium"
                  onClick={openGeneric}
                >
                  {CTA}
                  <ArrowRight className="ml-1 h-4 w-4" aria-hidden="true" />
                </Button>
                <Button
                  type="button"
                  size="lg"
                  variant="outline"
                  className="min-h-12 rounded-sm border-ink-border bg-transparent px-5 text-sm text-ink-foreground hover:bg-ink-border/60 hover:text-ink-foreground"
                  onClick={() => setPreviewOpen(true)}
                >
                  Sample Logbook
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer ref={footerRef} className="border-t border-ink-border bg-ink text-ink-foreground">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-5 py-10 pb-24 text-xs text-ink-muted sm:flex-row sm:items-center md:px-8 md:pb-10">
          <div className="flex items-center gap-2.5">
            <span className="h-2 w-2 bg-primary" aria-hidden="true" />
            <span className="font-medium text-ink-foreground">Lukas Keller</span>
            <span>·</span>
            <span>Strength &amp; Conditioning · Zürich, Switzerland</span>
          </div>
          <div className="flex flex-wrap gap-6">
            <a href="#programs" className="hover:text-ink-foreground">
              Programs
            </a>
            <a href="#week" className="hover:text-ink-foreground">
              Weekly Blueprint
            </a>
            <a href="#coach" className="hover:text-ink-foreground">
              Coach
            </a>
            <a href="#faq" className="hover:text-ink-foreground">
              FAQ
            </a>
          </div>
        </div>
      </footer>

      {/* Smart Mobile Sticky Bottom Bar */}
      <div
        data-testid="mobile-sticky-cta"
        aria-hidden={!(stickyVisible && !open && !previewOpen)}
        className={cn(
          "fixed inset-x-0 bottom-0 z-30 border-t bg-card/95 px-4 py-3 backdrop-blur-md transition-transform duration-200 md:hidden",
          stickyVisible && !open && !previewOpen
            ? "translate-y-0"
            : "pointer-events-none translate-y-full",
        )}
      >
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="metric text-[11px] font-medium text-primary">
              {active.index} · {CURRENCY} {active.price}
            </p>
            <p className="truncate text-sm font-semibold">{active.title}</p>
          </div>
          <Button
            type="button"
            className="min-h-11 shrink-0 rounded-sm px-4 text-xs font-medium"
            tabIndex={stickyVisible && !open && !previewOpen ? 0 : -1}
            onClick={openGeneric}
          >
            {CTA}
          </Button>
        </div>
      </div>

      <CheckoutSheet
        open={open}
        onOpenChange={setOpen}
        programId={selected}
        onProgramChange={selectProgram}
        showSelector={showSelector}
        onOpenTrainingApp={(id) => {
          selectProgram(id);
          setPreviewOpen(true);
        }}
      />

      <ProgramPreviewDialog
        open={previewOpen}
        onOpenChange={setPreviewOpen}
        programId={selected}
        onProgramChange={selectProgram}
        onProceedToCheckout={(id) => openFor(id)}
      />
    </div>
  );
}

function SectionHead({
  id,
  index,
  label,
  title,
  subtitle,
}: {
  id: string;
  index: string;
  label: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="max-w-2xl">
      <div className="flex items-center gap-2.5">
        <span className="metric text-xs font-semibold text-primary">{index}</span>
        <span className="h-px w-5 bg-border" aria-hidden="true" />
        <span className="eyebrow text-muted-foreground">{label}</span>
      </div>
      <h2
        id={id}
        className="mt-3 text-3xl leading-[1.12] font-semibold tracking-[-0.03em] text-balance md:text-4xl"
      >
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">
          {subtitle}
        </p>
      )}
    </div>
  );
}

function Figure({ src, alt, caption }: { src: string; alt: string; caption: string }) {
  return (
    <figure>
      <div className="overflow-hidden rounded-sm border bg-secondary">
        <img
          src={src}
          alt={alt}
          loading="lazy"
          width={1408}
          height={792}
          className="aspect-[16/10] w-full object-cover"
        />
      </div>
      <figcaption className="mt-2.5 text-xs text-muted-foreground">{caption}</figcaption>
    </figure>
  );
}
