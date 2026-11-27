# Keller Atelier · Walensee — Interactive 3D Architectural Sanctuary

Cinematic scroll-driven **Three.js** web experience for **Keller Atelier · Walensee** (`47.128° N, 9.214° E`) — a cantilevered _Shou Sugi Ban_ charred-larch and dark Vals-slate private performance sanctuary perched high above Lake Walensee and the Churfirsten massif in Eastern Switzerland, founded by head S&C coach **Lukas Keller**.

## Core Experience Highlights

- **"Treat the Camera as the Website" (`CatmullRomCurve3` Scroll Choreography):** Six spatial story acts smoothly drive both camera eye and target splines from a wide **Alpine Blue Hour** exterior across the heated infinity basin right through the open glass threshold into the Iron Hall, Conditioning & Thermal Spa Wing, and Cliffside Fire Terrace.
- **Richly Outfitted Three.js Architecture & Environment:**
  - Procedural PBR materials (_Shou Sugi Ban_ charred vertical planks, wet/dry split Vals quartzite, oiled Swiss walnut decks, blackened structural steel, knurled chrome, calibrated iron & bronze hubs).
  - Dense athletic & thermal interior: dual 4-post Olympic power racks, backlit two-tier `5–50 kg` dumbbell wall, dual-stack cable columns, `15 m` sprint/prowler sled turf lane, gymnastic rings, curved treadmill + RowErg + SkiErg + AirBike lineup, `90 °C` cedar panorama sauna, and sunken `6 °C` Vals cold plunge.
  - Custom GLSL reflective water shader (wind ripples, Fresnel reflection, and `2700K` warm interior reflection glow), custom GLSL sky dome with nocturnal starfield, swaying Swiss mountain pines, rising vitality-pool steam, and flickering stone firepit.
- **Dynamic Day-to-Night Lighting Engine:** Scroll-linked atmospheric transition (`Blue Hour` → `Daylight` → `Alpenglow` → `Deep Night`) with manual HUD override pills.
- **6 Screen-Projected 3D Spatial Hotspots:** Clicking any station smoothly eases the camera into a dedicated inspection framing and opens its smoked-obsidian technical card and linked 7-day training blueprint.
- **Unified Private Enquiry & Remote Digital Access (`Act VI`):** Working application & instant digital manual access (`Walensee Private Residency`, `1:1 Performance Advisory`, and `Self-Guided Digital Systems` — `CHF 89–149`).
- **Responsive & Accessible Fallback:** Automatic fallback (`AtelierFallbackView`) for WebGL-disabled or `prefers-reduced-motion` devices, plus a live `3D Live / 3D Off` toggle in the header.

## Tech Stack

| Layer        | Technology                                                                                          |
| ------------ | --------------------------------------------------------------------------------------------------- |
| Framework    | [TanStack Start](https://tanstack.com/start) + [TanStack Router](https://tanstack.com/router) (SSR) |
| 3D Engine    | [Three.js](https://threejs.org/) (WebGL2, ACES Filmic, PCF Soft Shadows, Custom GLSL Shaders)       |
| UI & Styling | React 19 + TypeScript 5.8 + Tailwind CSS v4 + Radix UI / shadcn                                     |
| Testing      | Vitest 4 + React Testing Library + `jsdom`                                                          |

## Directory Structure

```text
├── public/                        # Branded SVG/PNG icons, 1200x630 OG preview, sitemap, manifest
├── src/
│   ├── assets/                    # Blue-hour Walensee architectural fallback & editorial plates
│   ├── components/
│   │   ├── site/                  # Smoked obsidian HUD, Hotspot card, Blueprint drawer, Enquiry CTA
│   │   ├── three/                 # Three.js world builder, PBR materials, GLSL shaders, camera rig
│   │   └── ui/                    # Radix / shadcn primitives
│   ├── data/                      # Spatial acts, 3D hotspot coordinates, training programs, SEO meta
│   ├── routes/                    # TanStack Start SSR routes (__root.tsx, index.tsx)
│   └── test/                      # Vitest setup and unit/integration test suites
├── DESIGN_IMPLEMENTATION_PLAN.md  # Full creative & technical 3D specification
└── GITHUB_ISSUES_GUIDE.md         # GitHub Issues & Milestones tracking standard
```

## Local Setup & Scripts

```bash
npm install
npm run dev      # Start local SSR + Three.js dev server (http://localhost:8080/)
npm test         # Run Vitest unit & component test suites
npm run lint     # Run ESLint
npm run build    # Build production client + Nitro SSR bundles
```
