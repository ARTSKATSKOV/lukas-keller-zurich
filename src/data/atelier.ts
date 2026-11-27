import type { ProgramId } from "@/data/programs";

export type LightingPreset = "auto" | "blue-hour" | "daylight" | "alpenglow" | "night";

export type EnquiryPathwayId = "residency" | "coaching" | "digital";

export interface SpatialAct {
  id: string;
  numeral: string;
  shortLabel: string;
  eyebrow: string;
  title: string;
  italicAccent: string;
  body: string;
  metrics: ReadonlyArray<{ value: string; label: string }>;
  range: readonly [number, number];
  align: "left" | "right";
}

export interface SpatialHotspot {
  id: string;
  code: string;
  title: string;
  category: "Architecture" | "Strength" | "Conditioning" | "Recovery";
  /** 3D anchor coordinate in pavilion world space */
  position: readonly [number, number, number];
  /** Camera position when inspecting this hotspot */
  focusEye: readonly [number, number, number];
  /** Camera look-at target when inspecting this hotspot */
  focusTarget: readonly [number, number, number];
  /** Scroll range [min, max] where this hotspot badge is highlighted */
  activeRange: readonly [number, number];
  summary: string;
  specifications: ReadonlyArray<{ label: string; value: string }>;
  linkedProgramId?: ProgramId;
  recommendedPathway: EnquiryPathwayId;
}

export interface EnquiryPathway {
  id: EnquiryPathwayId;
  code: string;
  title: string;
  subtitle: string;
  investment: string;
  availability: string;
  summary: string;
}

export const ATELIER_COORDINATES = "47.128° N · 9.214° E · 840m";

export const LIGHTING_PRESETS: ReadonlyArray<{ id: LightingPreset; label: string }> = [
  { id: "auto", label: "Auto" },
  { id: "blue-hour", label: "Blue Hour" },
  { id: "daylight", label: "Day" },
  { id: "alpenglow", label: "Alpenglow" },
  { id: "night", label: "Night" },
];

export const SPATIAL_ACTS: ReadonlyArray<SpatialAct> = [
  {
    id: "sanctuary",
    numeral: "I",
    shortLabel: "Sanctuary",
    eyebrow: "Lake Walensee · Eastern Swiss Alps",
    title: "Carved into dark slate.",
    italicAccent: "Built for absolute physical focus.",
    body: "High above the fjord waters of Walensee, Keller Atelier unites a private cliffside training and thermal recovery sanctuary with Lukas Keller’s engineered digital strength systems.",
    metrics: [
      { value: "340 m²", label: "Cantilevered Pavilion" },
      { value: "12", label: "Private Residencies / Qtr" },
      { value: "03", label: "Digital Training Systems" },
    ],
    range: [0.0, 0.17],
    align: "left",
  },
  {
    id: "architecture",
    numeral: "II",
    shortLabel: "Architecture",
    eyebrow: "Shou Sugi Ban & Vals Quartzite",
    title: "Silence, timber, iron,",
    italicAccent: "and warm 2700K light.",
    body: "Deeply charred Swiss larch shields the cantilevered steel frame from alpine weather while split Vals slate anchors the hall into living rock. Zero mirrors, zero commercial distractions.",
    metrics: [
      { value: "6.4 m", label: "Cliff Cantilever" },
      { value: "2700 K", label: "Linear Cove Glazing" },
      { value: "38 °C / 6 °C", label: "Thermal Contrast" },
    ],
    range: [0.17, 0.35],
    align: "right",
  },
  {
    id: "interiors",
    numeral: "III",
    shortLabel: "Iron Hall",
    eyebrow: "Bespoke Strength & Sled Architecture",
    title: "Every station engineered",
    italicAccent: "for measurable force.",
    body: "Step inside a densely outfitted performance floor: dual custom matte-black power racks on flush walnut decks, a backlit 5–50 kg knurled dumbbell wall, dual cable stacks, and an indoor prowler turf lane.",
    metrics: [
      { value: "2 × Racks", label: "Calibrated Competition Iron" },
      { value: "5–50 kg", label: "Backlit Dumbbell Wall" },
      { value: "15 m", label: "Sled & Sprint Lane" },
    ],
    range: [0.35, 0.55],
    align: "left",
  },
  {
    id: "recovery",
    numeral: "IV",
    shortLabel: "Conditioning & Spa",
    eyebrow: "Threshold Output & Thermal Recovery",
    title: "High-altitude output meets",
    italicAccent: "nervous-system restoration.",
    body: "Curved sprint treadmill, SkiErg, RowErg, and air bike face straight across the Churfirsten massif — paired directly with a panoramic charred-cedar sauna and sunken 6 °C Vals-stone cold plunge.",
    metrics: [
      { value: "4 Stations", label: "Panoramic Erg Lineup" },
      { value: "90 °C", label: "Cedar Panorama Sauna" },
      { value: "6 °C", label: "Sunken Quartzite Plunge" },
    ],
    range: [0.55, 0.73],
    align: "right",
  },
  {
    id: "location",
    numeral: "V",
    shortLabel: "Walensee",
    eyebrow: "Churfirsten Massif · 60 Min From Zürich",
    title: "Suspended above vertical limestone",
    italicAccent: "and deep alpine water.",
    body: "Positioned on a private ridge shelf overlooking Lake Walensee, residents step directly from threshold intervals onto steep vertical singletrack — or follow the exact same programming remotely.",
    metrics: [
      { value: "60 min", label: "From Zürich HB / Airport" },
      { value: "+1 400 m", label: "Direct Ridge Vertical" },
      { value: "CHF 89–149", label: "Remote Digital Systems" },
    ],
    range: [0.73, 0.87],
    align: "left",
  },
  {
    id: "enquiry",
    numeral: "VI",
    shortLabel: "Enquiry",
    eyebrow: "Private Access & Remote Systems",
    title: "Request a residency",
    italicAccent: "or begin remotely tonight.",
    body: "Apply for an upcoming seasonal training residency at Walensee, inquire regarding 1:1 performance coaching with Lukas Keller, or unlock immediate access to our self-guided digital systems.",
    metrics: [
      { value: "24 h", label: "Concierge Response" },
      { value: "Instant", label: "Digital System Delivery" },
      { value: "14-Day", label: "System Exchange Guarantee" },
    ],
    range: [0.87, 1.0],
    align: "left",
  },
];

export const SPATIAL_HOTSPOTS: ReadonlyArray<SpatialHotspot> = [
  {
    id: "barbell-racks",
    code: "01",
    title: "Dual Olympic Power Racks & Walnut Decks",
    category: "Strength",
    position: [-5.1, 1.75, -0.6],
    focusEye: [-0.8, 2.05, 3.6],
    focusTarget: [-5.3, 1.45, -1.1],
    activeRange: [0.18, 0.65],
    summary:
      "Two heavy-gauge matte-black steel racks anchored flush into oiled Swiss walnut and shock-absorbent acoustic platforms, outfitted with calibrated plates and stitched saddle-leather benches.",
    specifications: [
      { label: "Apparatus", value: "2 × Custom 75mm Matte-Black Racks + Calibrated Plates" },
      { label: "Platform", value: "40mm Solid Swiss Walnut + Acoustic Elastomer Subfloor" },
      { label: "Digital Counterpart", value: "01 · Alpine Strength (10 Weeks · 4×/Wk · CHF 149)" },
    ],
    linkedProgramId: "alpine-strength",
    recommendedPathway: "digital",
  },
  {
    id: "dumbbell-wall",
    code: "02",
    title: "Backlit 5–50 kg Dumbbell & Dual Cable Wall",
    category: "Strength",
    position: [-7.4, 1.65, 1.2],
    focusEye: [-2.4, 1.95, 2.8],
    focusTarget: [-7.6, 1.45, 0.8],
    activeRange: [0.28, 0.62],
    summary:
      "Precision knurled stainless-and-urethane dumbbells racked in two continuous illuminated tiers alongside recessed dual-stack functional cable columns built into charred larch joinery.",
    specifications: [
      { label: "Load Range", value: "5 kg – 50 kg Pairs in 2.5 kg Increments" },
      { label: "Cable Ratios", value: "Dual 120 kg Stacks · 2:1 High-Speed Pulley Geometry" },
      { label: "Lighting", value: "Recessed 2700K Warm Grazing Strip (CRI 97)" },
    ],
    linkedProgramId: "alpine-strength",
    recommendedPathway: "coaching",
  },
  {
    id: "sled-mobility",
    code: "03",
    title: "Prowler Turf Lane & Kettlebell Spine Bay",
    category: "Recovery",
    position: [-0.4, 0.95, 0.5],
    focusEye: [1.8, 2.1, 5.0],
    focusTarget: [-0.5, 0.85, -0.4],
    activeRange: [0.3, 0.7],
    summary:
      "High-density matte-black sprint turf with loaded prowler sled, overhead gymnastic rings, and custom walnut alcoves housing cast-iron competition kettlebells for joint durability work.",
    specifications: [
      { label: "Track", value: "15m High-Friction Acoustic Turf + Prowler Sled" },
      { label: "Kettlebells", value: "8 kg – 40 kg Raw-Handle Cast Iron Standards" },
      { label: "Digital Counterpart", value: "03 · Precision Core & Mobility (6 Wks · CHF 89)" },
    ],
    linkedProgramId: "precision-core",
    recommendedPathway: "digital",
  },
  {
    id: "conditioning-bay",
    code: "04",
    title: "Panoramic Churfirsten Conditioning Lineup",
    category: "Conditioning",
    position: [4.6, 1.4, 2.3],
    focusEye: [0.8, 2.0, 5.8],
    focusTarget: [4.8, 1.25, 2.0],
    activeRange: [0.35, 0.78],
    summary:
      "Curved non-motorized sprint treadmill, SkiErg, RowErg, and heavy fan bike positioned directly against floor-to-ceiling low-iron glass overlooking Lake Walensee.",
    specifications: [
      { label: "Ergometers", value: "Curved Sprint Mill · RowErg · SkiErg · Assault AirBike" },
      { label: "Testing Protocol", value: "Lactate Threshold, Zone 2 Drift & VO2 Repeatability" },
      { label: "Digital Counterpart", value: "02 · Peak Engine (8 Weeks · 4×/Wk · CHF 129)" },
    ],
    linkedProgramId: "peak-engine",
    recommendedPathway: "digital",
  },
  {
    id: "thermal-sanctuary",
    code: "05",
    title: "Cedar Panorama Sauna & 6 °C Vals Cold Plunge",
    category: "Recovery",
    position: [5.8, 1.55, -2.6],
    focusEye: [1.8, 2.0, 1.4],
    focusTarget: [6.0, 1.25, -2.8],
    activeRange: [0.45, 0.82],
    summary:
      "Frameless-glass dark thermo-cedar sauna at 90 °C paired steps away from a monolithic sunken Vals-quartzite cold plunge maintained at 6 °C for autonomic nervous-system recovery.",
    specifications: [
      { label: "Sauna", value: "90 °C Charred Cedar & Thermo-Aspen · 2400K Under-Bench Glow" },
      { label: "Cold Plunge", value: "6 °C Alpine Spring-Fed Vals Quartzite Basin" },
      { label: "Access", value: "Included in Seasonal Walensee Residencies" },
    ],
    recommendedPathway: "residency",
  },
  {
    id: "infinity-cantilever",
    code: "06",
    title: "Cantilevered Vitality Pool & Cliff Fire Terrace",
    category: "Architecture",
    position: [-3.8, 0.55, 6.8],
    focusEye: [3.2, 2.3, 12.2],
    focusTarget: [-3.8, 0.65, 6.2],
    activeRange: [0.0, 0.92],
    summary:
      "Projecting 6.4 meters out over vertical Walensee bedrock, the heated dark-slate vitality basin and sunken stone firepit mirror the pavilion’s warm architectural light from dawn to night.",
    specifications: [
      { label: "Structure", value: "Post-Tensioned Steel & Shou Sugi Ban Charred Larch" },
      { label: "Basin", value: "38 °C Heated Infinity Edge · Split Vals Quartzite" },
      { label: "Elevation", value: "840m Above Sea Level · Sheer Walensee Cliff Shelf" },
    ],
    recommendedPathway: "residency",
  },
];

export const ENQUIRY_PATHWAYS: ReadonlyArray<EnquiryPathway> = [
  {
    id: "residency",
    code: "PATHWAY 01",
    title: "Walensee Private Residency",
    subtitle: "4- or 7-day onsite immersion above Lake Walensee",
    investment: "From CHF 4,800",
    availability: "12 private allocations per quarter",
    summary:
      "Full private access to Keller Atelier, daily 1:1 strength and threshold diagnostics with Lukas Keller, thermal contrast recovery, and a bespoke 16-week post-retreat blueprint.",
  },
  {
    id: "coaching",
    code: "PATHWAY 02",
    title: "1:1 Performance Advisory",
    subtitle: "Hybrid Zürich / Walensee & global remote coaching",
    investment: "CHF 950 / month",
    availability: "Waitlist · 2 openings next month",
    summary:
      "Individualized weekly programming, biometric & RPE load management around executive travel, quarterly onsite testing at Walensee, and direct coach communication.",
  },
  {
    id: "digital",
    code: "PATHWAY 03",
    title: "Self-Guided Digital System",
    subtitle: "Immediate access to Lukas Keller’s 3 structured manuals",
    investment: "CHF 89 – 149 one-time",
    availability: "Instant delivery · Lifetime access",
    summary:
      "Train anywhere in 30–50 minutes with the exact progressive block structures engineered at Keller Atelier: Alpine Strength (CHF 149), Peak Engine (CHF 129), or Precision Core (CHF 89).",
  },
];
