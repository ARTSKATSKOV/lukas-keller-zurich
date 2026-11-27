import { useState } from "react";
import { FileSpreadsheet, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

const NAV_ITEMS = [
  { label: "Programs", href: "#programs" },
  { label: "Weekly Blueprint", href: "#week" },
  { label: "Method & Coach", href: "#coach" },
  { label: "Client Outcomes", href: "#results" },
  { label: "FAQ", href: "#faq" },
] as const;

interface SiteHeaderProps {
  onOpenCheckout: () => void;
  onOpenPreview: () => void;
  ctaLabel: string;
}

export function SiteHeader({ onOpenCheckout, onOpenPreview, ctaLabel }: SiteHeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 md:h-[4.5rem] md:px-8">
        <a
          href="#main-content"
          className="group inline-flex min-h-11 items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
        >
          <span
            className="h-2.5 w-2.5 shrink-0 bg-primary transition-transform duration-200 group-hover:scale-110"
            aria-hidden="true"
          />
          <span className="flex flex-col leading-none sm:flex-row sm:items-baseline sm:gap-3">
            <span className="text-[15px] font-semibold tracking-[-0.02em] text-foreground">
              Lukas Keller
            </span>
            <span className="eyebrow mt-0.5 text-[10px] text-muted-foreground sm:mt-0">
              Zürich · S&amp;C
            </span>
          </span>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-7 lg:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="inline-flex min-h-11 items-center text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <Button
            type="button"
            variant="ghost"
            onClick={onOpenPreview}
            className="hidden min-h-11 rounded-sm px-3.5 text-sm font-medium text-muted-foreground hover:bg-secondary hover:text-foreground sm:inline-flex"
          >
            <FileSpreadsheet className="h-4 w-4 text-primary" aria-hidden="true" />
            Sample Logbook
          </Button>
          <Button
            type="button"
            onClick={onOpenCheckout}
            className="min-h-11 rounded-sm px-4 text-sm font-medium md:px-5"
          >
            {ctaLabel}
          </Button>
          <Button
            type="button"
            variant="outline"
            size="icon"
            aria-label="Open navigation menu"
            onClick={() => setMobileMenuOpen(true)}
            className="h-11 w-11 rounded-sm lg:hidden"
          >
            <Menu className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>
      </div>

      <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
        <SheetContent side="right" className="w-full max-w-xs rounded-none border-l bg-card p-6">
          <SheetHeader className="pt-6 text-left">
            <p className="eyebrow text-muted-foreground">Zürich · Strength &amp; Conditioning</p>
            <SheetTitle className="text-xl font-semibold tracking-tight">Lukas Keller</SheetTitle>
            <SheetDescription className="text-xs text-muted-foreground">
              Self-guided progressive training systems.
            </SheetDescription>
          </SheetHeader>
          <nav aria-label="Mobile navigation" className="mt-8 flex flex-col border-t">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-12 items-center justify-between border-b text-base font-medium text-foreground transition-colors hover:text-primary"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-8 space-y-2.5">
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenPreview();
              }}
              className="min-h-11 w-full justify-center rounded-sm"
            >
              <FileSpreadsheet className="h-4 w-4 text-primary" aria-hidden="true" />
              Preview App &amp; Logsheet
            </Button>
            <Button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenCheckout();
              }}
              className="min-h-11 w-full justify-center rounded-sm"
            >
              {ctaLabel}
            </Button>
          </div>
        </SheetContent>
      </Sheet>
    </header>
  );
}
