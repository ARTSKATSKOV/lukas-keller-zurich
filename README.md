# Lukas Keller — Structured Strength Programs (Zurich)

Direct-to-athlete landing and program checkout application for Zurich strength & conditioning coach **Lukas Keller**. Designed around Swiss editorial precision, structured microcycle previews, and frictionless one-time program purchasing.

## Core Features

- **Three Self-Guided Training Systems:**
  - **01 · Alpine Strength** — 10 weeks · 4×/wk · 50 min (CHF 149)
  - **02 · Peak Engine** — 8 weeks · 4×/wk · 45 min (CHF 129)
  - **03 · Precision Core & Mobility** — 6 weeks · 3×/wk · 30 min (CHF 89)
- **Synchronized Microcycle Architecture:** Interactive 7-day training/recovery schedule tabs kept in sync with program cards and the checkout sheet.
- **Contextual Slide-Over Checkout (`CheckoutSheet`):** Supports both generic browsing (with inline program radio switcher) and direct single-program selection, with simulated order confirmation and deliverable actions.
- **Smart Mobile Sticky CTA:** `IntersectionObserver`-driven bottom bar on mobile viewports that automatically hides while the Hero, Programs, or Final CTA sections (or the checkout drawer) are in view.
- **SSR-Ready Routing & Head Management:** Built on TanStack Start and TanStack Router with full server-rendered `<head>` metadata.

## Tech Stack

| Layer                | Technology                                                                                          |
| -------------------- | --------------------------------------------------------------------------------------------------- |
| Framework            | [TanStack Start](https://tanstack.com/start) + [TanStack Router](https://tanstack.com/router) (SSR) |
| UI Library           | React 19 + TypeScript 5.8                                                                           |
| Styling              | Tailwind CSS v4 (`@tailwindcss/vite`) + Swiss OKLCH design tokens                                   |
| Components           | Radix UI primitives + shadcn/ui + Lucide Icons                                                      |
| Testing              | Vitest 4 + React Testing Library + `jsdom`                                                          |
| Formatting & Linting | ESLint 9 + Prettier 3                                                                               |

## Directory Structure

```text
├── public/                 # Static assets, icons, robots.txt, sitemap, webmanifest
├── src/
│   ├── assets/             # Editorial photography (hero, coach, studio, alpine, kettlebell)
│   ├── components/
│   │   ├── site/           # Domain components (CheckoutSheet)
│   │   └── ui/             # Reusable Radix / shadcn UI primitives
│   ├── data/               # Structured program specifications, microcycles, testimonials
│   ├── hooks/              # Viewport and UI hooks
│   ├── lib/                # Utilities and SSR error-boundary helpers
│   ├── routes/             # File-based TanStack Start routes (__root.tsx, index.tsx)
│   ├── test/               # Vitest setup and unit/integration test suites
│   ├── router.tsx          # Per-request router + QueryClient factory
│   ├── server.ts           # SSR fetch entry with error normalization
│   ├── start.ts            # TanStack Start request & CSRF middleware
│   └── styles.css          # Tailwind v4 theme tokens, typography, and reduced-motion rules
├── .env.example            # Environment variable template (VITE_SITE_URL)
├── package.json            # Scripts and dependencies
├── tsconfig.json           # Strict TypeScript configuration
├── vite.config.ts          # TanStack Start + Vite build configuration
└── vitest.config.ts        # Vitest + jsdom test configuration
```

## Local Setup

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Configure environment variables (optional for local dev):**

   ```bash
   cp .env.example .env
   ```

3. **Start the development server:**

   ```bash
   npm run dev
   ```

## Available Scripts

| Command              | Description                                          |
| -------------------- | ---------------------------------------------------- |
| `npm run dev`        | Start the local Vite + TanStack Start SSR dev server |
| `npm run build`      | Build production client and SSR bundles              |
| `npm run preview`    | Preview the production build locally                 |
| `npm run lint`       | Run ESLint across all TypeScript and React files     |
| `npm run format`     | Format files with Prettier                           |
| `npm test`           | Run the Vitest test suite once                       |
| `npm run test:watch` | Run Vitest in interactive watch mode                 |
