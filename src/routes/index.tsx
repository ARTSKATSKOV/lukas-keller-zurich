import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { CheckoutSheet } from "@/components/site/CheckoutSheet";
import { getProgram, logistics, programs, testimonials, type ProgramId } from "@/data/programs";
import { cn } from "@/lib/utils";
import hero from "@/assets/hero.jpg";
import coach from "@/assets/coach.jpg";
import studio from "@/assets/studio.jpg";
import alpine from "@/assets/alpine.jpg";
import kettlebell from "@/assets/kettlebell.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Lukas Keller — Structured Strength Programs, Zurich" },
      {
        name: "description",
        content:
          "Self-guided strength, conditioning and mobility programs by Zurich S&C coach Lukas Keller. 30–50 minute sessions, one-time payment.",
      },
      { property: "og:title", content: "Lukas Keller — Engineered Strength Programs" },
      {
        property: "og:description",
        content: "Structured, self-guided training systems for busy professionals. Zero guesswork.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const CTA = "Get Your Program";

const HERO_SPECS = [
  "03 Systems",
  "30–50 Min / Session",
  "Instant App + PDF",
  "Zero Subscriptions",
] as const;

const PROOF_PHOTOS = [
  { src: hero, alt: "Barbell strength training session in a Zurich gym" },
  { src: kettlebell, alt: "Cast-iron kettlebells staged for conditioning work" },
  { src: alpine, alt: "Aerobic ridge conditioning in the Swiss Alps" },
] as const;

function Index() {
  return <LandingPage />;
}

export function LandingPage() {
  const [selected, setSelected] = useState<ProgramId>("alpine-strength");
  const [open, setOpen] = useState(false);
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

  const openGeneric = () => {
    setShowSelector(true);
    setOpen(true);
  };
  const openFor = (id: ProgramId) => {
    setSelected(id);
    setShowSelector(false);
    setOpen(true);
  };
  const active = getProgram(selected);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-sm focus:bg-primary focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:text-primary-foreground focus:outline-2 focus:outline-offset-2 focus:outline-ring"
      >
        Skip to main content
      </a>

      <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:px-8">
          <div className="flex items-baseline gap-4">
            <span className="text-base font-bold tracking-tight uppercase">Lukas Keller</span>
            <span className="spec hidden text-[11px] text-muted-foreground md:inline">
              Zurich · S&amp;C
            </span>
          </div>
          <Button className="min-h-11 rounded-sm px-5" onClick={openGeneric}>
            {CTA}
          </Button>
        </div>
      </header>

      <main id="main-content">
        {/* Hero */}
        <section ref={heroRef} aria-labelledby="hero-heading" className="border-b">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-12 md:px-8 md:py-24">
            <div className="flex flex-col justify-center md:col-span-7">
              <p className="spec text-[11px] text-muted-foreground">
                Zurich, Switzerland · Structured Training Systems
              </p>
              <h1
                id="hero-heading"
                className="mt-6 text-4xl leading-[1.02] font-bold tracking-[-0.035em] md:text-6xl lg:text-7xl"
              >
                Engineered Strength Programs. Zero Guesswork.
              </h1>
              <p className="mt-6 max-w-lg text-lg text-muted-foreground">
                Self-guided progressive strength, conditioning and mobility systems for busy
                professionals who want measurable output in 30–50 minutes.
              </p>
              <div className="mt-10 flex flex-wrap items-center gap-6">
                <Button size="lg" className="h-12 rounded-sm px-7" onClick={openGeneric}>
                  {CTA}
                </Button>
                <a
                  href="#programs"
                  className="inline-flex min-h-11 items-center gap-2 py-2.5 text-sm font-medium text-foreground underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  Explore Systems <ArrowDown className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
            <div className="md:col-span-5">
              <img
                src={hero}
                alt="Athlete performing a barbell deadlift in a concrete gym"
                width={1024}
                height={1536}
                className="aspect-[4/5] w-full border object-cover"
              />
            </div>
          </div>
          <div className="mx-auto max-w-7xl px-5 pb-14 md:px-8">
            <ul
              aria-label="Program key specifications"
              className="grid grid-cols-2 border-t border-l bg-card md:grid-cols-4"
            >
              {HERO_SPECS.map((s) => (
                <li key={s} className="spec border-r border-b px-4 py-5 text-xs font-medium">
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Programs */}
        <section
          id="programs"
          ref={programsRef}
          aria-labelledby="programs-heading"
          className="scroll-mt-16 border-b py-20 md:py-28"
        >
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <SectionHead
              id="programs-heading"
              index="A"
              label="System Architecture"
              title="Three programs. One clear structure each."
            />
            <div className="mt-12 grid border-t border-l md:grid-cols-3">
              {programs.map((p) => {
                const isActive = p.id === selected;
                return (
                  <article
                    key={p.id}
                    aria-label={p.title}
                    className={cn(
                      "relative flex flex-col border-r border-b bg-card p-6 md:p-8",
                      isActive && "outline-2 -outline-offset-2 outline-primary",
                    )}
                  >
                    <div className="flex items-center justify-between">
                      <span className="spec text-sm text-muted-foreground">{p.index} /</span>
                      {isActive && (
                        <Badge className="spec rounded-sm text-[10px]">Previewing</Badge>
                      )}
                    </div>
                    <h3 className="mt-3 text-2xl font-bold tracking-tight">{p.title}</h3>
                    <p className="spec mt-2 text-xs">{p.spec}</p>
                    <dl className="mt-6 space-y-4 border-t pt-6 text-sm">
                      <div>
                        <dt className="spec text-[10px] text-muted-foreground">Focus</dt>
                        <dd className="mt-1 font-medium">{p.focus}</dd>
                      </div>
                      <div>
                        <dt className="spec text-[10px] text-muted-foreground">Outcome</dt>
                        <dd className="mt-1 text-muted-foreground">{p.outcome}</dd>
                      </div>
                      <div>
                        <dt className="spec text-[10px] text-muted-foreground">Equipment</dt>
                        <dd className="mt-1">{p.equipment}</dd>
                      </div>
                    </dl>
                    <div className="mt-auto space-y-3 pt-8">
                      <a
                        href="#week"
                        onClick={() => setSelected(p.id)}
                        aria-current={isActive ? "true" : undefined}
                        className={cn(
                          "spec flex min-h-11 items-center justify-center border px-4 py-2.5 text-center text-[11px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                          isActive ? "border-primary text-primary" : "hover:bg-muted",
                        )}
                      >
                        Preview Week
                      </a>
                      <Button
                        className="min-h-11 w-full rounded-sm"
                        aria-label={`${CTA} — ${p.title}`}
                        onClick={() => openFor(p.id)}
                      >
                        {CTA}
                      </Button>
                    </div>
                  </article>
                );
              })}
            </div>

            <div id="week" className="mt-20 scroll-mt-20">
              <SectionHead
                id="week-heading"
                index="B"
                label="Sample Week Architecture"
                title="Microcycle preview"
              />
              <Tabs
                value={selected}
                onValueChange={(v) => setSelected(v as ProgramId)}
                className="mt-8"
              >
                <TabsList className="h-auto w-full flex-wrap justify-start gap-0 rounded-none border bg-card p-0">
                  {programs.map((p) => (
                    <TabsTrigger
                      key={p.id}
                      value={p.id}
                      className="spec min-h-11 flex-1 rounded-none border-b-2 border-transparent px-4 py-3 text-[11px] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring data-[state=active]:border-b-primary data-[state=active]:bg-card data-[state=active]:text-foreground data-[state=active]:shadow-none"
                    >
                      {p.index} {p.title}
                    </TabsTrigger>
                  ))}
                </TabsList>
                {programs.map((p) => (
                  <TabsContent key={p.id} value={p.id} className="mt-0">
                    <div className="grid border-l sm:grid-cols-2 lg:grid-cols-7">
                      {p.week.map((d) => (
                        <div
                          key={d.day}
                          className={cn(
                            "flex min-h-56 flex-col border-r border-b p-4",
                            d.type === "train" ? "bg-card" : "bg-muted",
                          )}
                        >
                          <div className="flex items-center justify-between">
                            <span className="spec text-xs font-semibold">{d.day}</span>
                            {d.code && (
                              <span className="spec text-[10px] text-primary">{d.code}</span>
                            )}
                          </div>
                          <p className="mt-3 text-sm font-semibold tracking-tight">{d.title}</p>
                          {d.duration && (
                            <p className="spec mt-1 text-[10px] text-muted-foreground">
                              {d.duration}
                            </p>
                          )}
                          {d.main && (
                            <ul className="mt-3 space-y-1.5">
                              {d.main.map((m) => (
                                <li
                                  key={m}
                                  className="spec text-[10px] leading-snug tracking-normal normal-case"
                                >
                                  {m}
                                </li>
                              ))}
                            </ul>
                          )}
                          {d.accessory && (
                            <p className="mt-auto pt-3 text-xs text-muted-foreground">
                              {d.type === "train" ? "Accessory: " : ""}
                              {d.accessory}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  </TabsContent>
                ))}
              </Tabs>
            </div>
          </div>
        </section>

        {/* Coach */}
        <section aria-labelledby="coach-heading" className="border-b py-20 md:py-28">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 md:grid-cols-12 md:px-8">
            <div className="md:col-span-5">
              <img
                src={coach}
                alt="Portrait of coach Lukas Keller"
                width={1024}
                height={1536}
                loading="lazy"
                className="aspect-[4/5] w-full border object-cover"
              />
            </div>
            <div className="md:col-span-7">
              <SectionHead
                id="coach-heading"
                index="C"
                label="The Coach"
                title="Lukas Keller, 35. Strength & Conditioning, Zurich."
              />
              <div className="mt-10 space-y-8">
                {[
                  [
                    "Alpine Racing Background",
                    "Former competitive Swiss alpine ski racer. Strength and joint preparation rooted in high-force snow sports.",
                  ],
                  [
                    "10+ Years Coaching in Zurich",
                    "Over a decade programming for time-constrained executives, engineers, clinicians and amateur endurance athletes.",
                  ],
                  [
                    "Measured Progression",
                    "Every block tracks load, RPE and movement volume, eliminating random workouts and wasted gym time.",
                  ],
                ].map(([t, b]) => (
                  <div key={t} className="border-l-2 border-primary pl-5">
                    <h3 className="font-semibold tracking-tight">{t}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{b}</p>
                  </div>
                ))}
              </div>
              <div className="mt-12 grid gap-4 sm:grid-cols-2">
                <Figure
                  src={studio}
                  alt="Minimalist strength studio in Zurich"
                  caption="Fig. 01 — Strength studio, Zurich"
                />
                <Figure
                  src={alpine}
                  alt="Runner on an alpine ridge above a lake"
                  caption="Fig. 02 — Ridge conditioning, Alps"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Proof */}
        <section aria-labelledby="proof-heading" className="border-b py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <SectionHead
              id="proof-heading"
              index="D"
              label="Client Records"
              title="Reported outcomes"
            />
            <div className="mt-12 grid border-t border-l md:grid-cols-3">
              {testimonials.map((t) => (
                <figure key={t.name} className="flex flex-col border-r border-b bg-card p-6 md:p-8">
                  <blockquote className="text-lg leading-snug tracking-tight">
                    “{t.quote}”
                  </blockquote>
                  <figcaption className="spec mt-auto pt-8 text-[11px] text-muted-foreground">
                    {t.name} · {t.role}
                  </figcaption>
                </figure>
              ))}
            </div>
            <div className="mt-6 grid grid-cols-3 gap-4">
              {PROOF_PHOTOS.map((photo) => (
                <img
                  key={photo.alt}
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  className="aspect-[16/10] w-full border object-cover"
                />
              ))}
            </div>
          </div>
        </section>

        {/* Logistics */}
        <section aria-labelledby="logistics-heading" className="py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <SectionHead
              id="logistics-heading"
              index="E"
              label="Program Logistics"
              title="Practical specification"
            />
            <dl className="mt-12 grid border-t border-l bg-card sm:grid-cols-2 lg:grid-cols-3">
              {logistics.map((l, i) => (
                <div key={l.label} className="border-r border-b p-6 md:p-8">
                  <dt className="spec text-[11px] text-muted-foreground">
                    {String(i + 1).padStart(2, "0")} · {l.label}
                  </dt>
                  <dd className="mt-3 text-sm leading-relaxed">{l.body}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Final CTA */}
        <section
          ref={finalRef}
          aria-labelledby="final-cta-heading"
          className="bg-ink text-ink-foreground"
        >
          <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
            <p className="spec text-[11px] text-ink-muted">Start this week</p>
            <h2
              id="final-cta-heading"
              className="mt-4 max-w-3xl text-4xl font-bold tracking-[-0.035em] md:text-6xl"
            >
              A fixed structure. Measurable progress. One payment.
            </h2>
            <Button size="lg" className="mt-10 h-12 rounded-sm px-7" onClick={openGeneric}>
              {CTA}
            </Button>
          </div>
        </section>
      </main>

      <footer ref={footerRef} className="border-t border-ink-border bg-ink text-ink-foreground">
        <div className="spec mx-auto max-w-7xl px-5 py-6 pb-24 text-[11px] text-ink-muted md:px-8 md:pb-6">
          © Lukas Keller · Strength &amp; Conditioning · Zurich, Switzerland
        </div>
      </footer>

      <div
        data-testid="mobile-sticky-cta"
        aria-hidden={!(stickyVisible && !open)}
        className={cn(
          "fixed inset-x-0 bottom-0 z-30 border-t bg-card px-4 py-3 transition-transform duration-200 md:hidden",
          stickyVisible && !open ? "translate-y-0" : "pointer-events-none translate-y-full",
        )}
      >
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="spec text-[10px] text-muted-foreground">
              {active.index} · {active.spec}
            </p>
            <p className="truncate text-sm font-semibold">{active.title}</p>
          </div>
          <Button
            className="min-h-11 shrink-0 rounded-sm px-4"
            tabIndex={stickyVisible && !open ? 0 : -1}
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
        onProgramChange={setSelected}
        showSelector={showSelector}
      />
    </div>
  );
}

function SectionHead({
  id,
  index,
  label,
  title,
}: {
  id: string;
  index: string;
  label: string;
  title: string;
}) {
  return (
    <div>
      <p className="spec text-[11px] text-muted-foreground">
        {index} — {label}
      </p>
      <h2 id={id} className="mt-3 text-3xl font-bold tracking-[-0.03em] md:text-4xl">
        {title}
      </h2>
    </div>
  );
}

function Figure({ src, alt, caption }: { src: string; alt: string; caption: string }) {
  return (
    <figure>
      <img
        src={src}
        alt={alt}
        loading="lazy"
        width={1536}
        height={1024}
        className="aspect-[16/10] w-full border object-cover"
      />
      <figcaption className="spec mt-2 text-[10px] text-muted-foreground">{caption}</figcaption>
    </figure>
  );
}
