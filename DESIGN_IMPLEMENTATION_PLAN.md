# Keller Atelier · Walensee — Cinematic 3D Architectural Experience Plan

> **Status:** **LOCKED & APPROVED FOR PHASE 1 (Master Reference Photography)**
> **Brand Positioning:** **Keller Atelier · Walensee (Eastern Swiss Alps, `47.128° N, 9.214° E`)** — An ultra-private cantilevered _Shou Sugi Ban_ cliffside performance sanctuary perched high above the dark fjord-like waters of **Lake Walensee** facing the jagged **Churfirsten** peaks. Access to seasonal retreats, 1:1 coaching residencies, and the 3 digital training systems is requested through a single unified **Private Enquiry / Apply for Access** experience.
> **Directorial Rule:** _"Treat the camera as the website."_ Zero gimmicks: no spinning props, no toy-like roof cutaways or exploded views, no OrbitControls free-roam clutter, and no auto-play buttons. 100% pure scroll-driven cinema, layered depth, atmospheric realism, and tactile architectural presence.

---

## 1. Locked Creative Pillars

1. **The Structure (_Keller Atelier_):**
   - Cantilevered **charred larch timber (_Shou Sugi Ban_)** and **dark Vals slate/quartzite** pavilion anchored into a dramatic rocky alpine cliffside outcrop.
   - Floor-to-ceiling blackened steel mullions framing **warm `2700K` golden interior light**, flanked by a dark mirror-like infinity alpine tarn/water basin, boulders, mist, and wind-swayed conifers.
   - The building remains **100% architecturally intact** throughout the entire journey to preserve absolute realism and emotional weight.
2. **Camera & Scroll Philosophy (`#169` + `#192`):**
   - Strictly user-scroll-driven `CatmullRomCurve3` camera + look-at splines with frame-rate-independent critical damping and subtle pointer parallax (`±0.3m`).
   - **Multi-layered foreground/background depth (`#169`):** Foreground dark slate rock formations, pine boughs, and drifting mist pass close to the lens at distinct parallax speeds while distant granite peaks recede into atmospheric haze.
3. **Opening Mood & Full Lighting Arc (`#192` + `#193`):**
   - **0% Scroll Arrival = Dramatic Alpine _Blue Hour_:** Deep indigo-slate twilight mist, wet dark cliff stone, matte black charred timber, and glowing `2700K` golden interior light reflecting across dark water — establishing luxury and emotion in the very first frame before a single spec is read.
   - **Scroll Progression:** `Blue Hour Arrival` → `Crisp Alpine Daylight` (interior precision) → `Warm Crimson-Gold Alpenglow` (terrace & study) → `Deep Starlit Night` (final water reflection & enquiry), paired with a discreet manual atmosphere switch (`Auto · Blue Hour · Day · Alpenglow · Night`).
4. **Restrained Spatial HUD:**
   - Minimalist edge-anchored HUD panels keep **75–85%** of the viewport completely unobstructed.
   - Smoked dark-slate translucent surfaces with hairline warm bronze/stone borders and crisp typography so UI never glares against the Blue Hour / Night 3D cinema.

---

## 2. Six-Act Spatial & Narrative Journey

| Act                             | Scroll (`u`)  | Camera Position & Motion                                                                                                          | Lighting State                                                              | Synchronized Story & Interaction                                                                                                                                     |
| :------------------------------ | :------------ | :-------------------------------------------------------------------------------------------------------------------------------- | :-------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **I · Arrival**                 | `0.00 – 0.16` | Wide cinematic exterior across dark reflective water & foreground cliff pines toward the cantilevered _Shou Sugi Ban_ pavilion    | **Blue Hour** (`2700K` golden interior glow)                                | _Keller Atelier_ arrival mark, one-line manifesto, scroll depth cue, discreet atmosphere switch                                                                      |
| **II · Architecture**           | `0.16 – 0.34` | Glides past foreground slate boulders over the infinity water edge up to the cantilevered charred-timber facade & glass threshold | **Early Morning Break** (mist lifting, soft oblique sunbeams)               | Architectural thesis: charred larch, Vals slate, zero mirrors, acoustic silence engineered for deep physical focus                                                   |
| **III · Interiors & Apparatus** | `0.34 – 0.54` | Enters through tall steel-framed glass doors into the timber & stone Strength Hall, sweeping across the three apparatus zones     | **Crisp Alpine Daylight** (diagonal clerestory light shafts + dust motes)   | **Interactive 3D Hotspots** on the Barbell Platform, Cantilevered Endurance Bay, and Kettlebell/Spine Deck; clicking eases camera into close-up inspection           |
| **IV · Systems & Residency**    | `0.54 – 0.72` | Moves into the Coach's Study (charred oak desk, physical linen logbooks, mechanical stopwatch, warm tungsten lamp)                | **Late-Afternoon Alpenglow** (warm amber/copper mountain light)             | Dual access model: **Private Atelier Residency** (by application) & **3 Digital Training Systems (`CHF 89–149`)** with interactive 7-day blueprint & logsheet drawer |
| **V · Location**                | `0.72 – 0.86` | Pulls out onto the cantilevered cliff terrace overlooking dark fjord-like Lake Walensee and the sheer Churfirsten peaks           | **Dusk Transition** (cooling lake mist, horizon ember glow)                 | Walensee cliffside coordinates (`47.128° N, 9.214° E` · `60 min` from Zürich), private ridge access, and verified member outcomes                                    |
| **VI · Private Enquiry**        | `0.86 – 1.00` | Settles on a tranquil night vantage across black mirror-still water reflecting the golden-lit pavilion under a twilight sky       | **Deep Alpine Night** (warm uplights on charred timber + water reflections) | Unified **Private Enquiry / Apply for Access** form (selectable pathway: _Walensee Retreat / Residency_, _Private 1:1 Coaching_, or _Digital Training System_)       |

---

## 3. Interactive 3D Hotspots (`6` Spatial Anchors)

Clicking any hotspot smoothly offsets/dollies the camera toward that architectural or training feature and opens a compact smoked-slate specification drawer:

1. **`[01] Charred Larch Cantilever (Shou Sugi Ban)`** — Weatherproof Japanese-Swiss charred timber envelope & structural steel cantilever specs.
2. **`[02] Vals Quartzite Infinity Basin`** — Cold-plunge & reflective alpine water edge integrated into natural cliff bedrock.
3. **`[03] Zone I · Main Barbell Platform`** — _01 Alpine Strength (`CHF 149` · 10 Wks)_ — calibrated iron, oiled oak platform, progressive force protocol.
4. **`[04] Zone II · Panorama Endurance Bay`** — _02 Peak Engine (`CHF 129` · 8 Wks)_ — threshold ergometer & high-ridge aerobic conditioning protocol.
5. **`[05] Zone III · Kettlebell & Spine Deck`** — _03 Precision Core (`CHF 89` · 6 Wks)_ — joint durability, CARs, and minimal-equipment strength.
6. **`[06] Lukas Keller's Study & Logbook Desk`** — Coach biography, interactive App/A4 Logsheet preview, and private 1:1 residency philosophy.

---

## 4. Technical Architecture (Three.js + TanStack Start SSR)

### 4.1 Scene & Material Engineering (`src/components/three/`)

- **`AtelierCanvas.tsx`:** Client-only WebGL wrapper with WebGL2/performance capability detection, adaptive DPR (`[1, 1.75]`), resize handling, and full GPU geometry/texture/material disposal on unmount.
- **`AtelierWorld.ts`:** Modular imperative Three.js scene graph:
  - **Procedural PBR Materials:** Deeply textured _Shou Sugi Ban_ charred wood planks (anisotropic dark carbon grain + subtle satin sheen), split dark Vals slate rock & floor tiles, warm oiled oak platform, blackened structural steel, and low-reflectance architectural glass.
  - **Cliffside & Distant Mountains:** Displaced layered granite cliff mesh + multi-plane distant alpine ridge silhouettes for `#169` foreground/midground/background parallax depth.
  - **Custom GLSL Alpine Water Shader:** Subtle wind-driven micro-ripples, Fresnel sky & golden interior light reflection, and shoreline darkening.
  - **Living Atmospheric Details:** Vertex-animated wind sway on instanced dark alpine pines, drifting low-lying mist planes above the water/cliff, and subtle warm dust motes inside interior sun/lamp beams.
- **`CameraRig.ts`:** Dual `CatmullRomCurve3` splines (eye + target), FOV breathing (`42°` wide architectural establishing → `35°` intimate interior portrait), damped pointer parallax, and smooth hotspot focus offset blending.
- **`AtmosphereController.ts`:** Continuous keyframe interpolation across `Blue Hour` → `Daylight` → `Alpenglow` → `Night` (sky shader uniforms, fog color/density, sun directional light, hemisphere fill, and `2700K` interior architectural lights + emissive fixtures).

### 4.2 Responsive & Fallback Experience

- **Mobile & Tablet:** Smooth native touch scrolling drives the exact same 6-act camera spline with adjusted portrait `FOV` so the cantilevered pavilion stays framed properly on vertical screens; tap hotspots to inspect.
- **Fallback Mode (`src/components/site/AtelierFallbackView.tsx`):** Automatic graceful fallback for WebGL-disabled, low-power, or `prefers-reduced-motion` visitors (plus a manual `3D / Editorial Still` toggle) powered by the bespoke Nano Banana Blue Hour & interior plates, preserving 100% of the story, specs, checkout, and enquiry form.

---

## 5. Nano Banana Visual Asset Suite (To Be Generated in Phase 1)

1. **`master-sanctuary.jpg` (`16:9` Master Reference Frame):** Wide Blue-Hour architectural shot of _Keller Atelier_ — cantilevered _Shou Sugi Ban_ charred timber and dark slate pavilion on a misty alpine cliffside with glowing `2700K` golden glass interior reflected in a still infinity tarn. _(Used as the exact 1:1 blueprint for our Three.js scene, the `1200×630` OG image base, and the hero fallback)._
2. **`interior-platform.jpg` (`4:5` / `16:10`):** Inside the _Shou Sugi Ban_ & dark slate hall looking past the oiled oak barbell platform toward misty alpine peaks in dramatic side light.
3. **`terrace-endurance.jpg` (`16:10`):** Cantilevered cliffside terrace & glass endurance bay during warm copper Alpenglow.
4. **`study-logbook.jpg` (`16:10`):** Warm `2700K` tungsten lamp illuminating charred oak desk, linen-bound _Keller Atelier_ logbook, mechanical stopwatch, and dark cast-iron kettlebells.
5. **`coach-atelier.jpg` (`3:4`):** Moody architectural portrait of Lukas Keller inside the dark timber & slate sanctuary.

---

## 6. Final Alignment Checklist (100% Locked)

- [x] **Brand & Location:** _Keller Atelier · Walensee_ — Cliffside _Shou Sugi Ban_ sanctuary directly above dark fjord-like Lake Walensee & Churfirsten peaks
- [x] **Architecture:** _Shou Sugi Ban_ charred larch + dark split slate cliffside + infinity tarn + warm `2700K` golden interior light (100% intact realism)
- [x] **Camera & Scroll:** Pure user-scroll-driven layered journey (`#169` + `#192`), 6 spatial 3D hotspots, subtle cursor parallax, zero free-orbit / auto-play clutter
- [x] **Lighting Arc:** Starts in dramatic _Blue Hour_ (`0%`) → _Daylight_ → _Alpenglow_ → _Deep Night_ (`100%`) + manual mood switch
- [x] **HUD Chrome:** Translucent smoked dark slate / obsidian (`rgba(12, 13, 15, 0.72)`) with `1px` warm bronze/gold hairline borders and crisp light typography
- [x] **Final CTA:** Single unified **Private Enquiry / Apply for Access** form (`#192` style — pathway selector for _Walensee Retreat_, _1:1 Coaching_, or _Digital System_)
- [x] **Execution Gate:** **Phase 1 Active** — Generate Master Reference + 4 Atelier plates via Nano Banana and present to user for sign-off before coding Three.js
