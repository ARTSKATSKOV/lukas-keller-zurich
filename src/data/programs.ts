export type ProgramId = "alpine-strength" | "peak-engine" | "precision-core";

export interface DayPlan {
  day: string;
  type: "train" | "rest";
  code?: string;
  title: string;
  duration?: string;
  main?: string[];
  accessory?: string;
}

export interface Program {
  id: ProgramId;
  index: string;
  title: string;
  spec: string;
  weeks: number;
  focus: string;
  outcome: string;
  equipment: string;
  equipmentShort: string;
  price: number;
  week: DayPlan[];
}

export const CURRENCY = "CHF";

export const deliverables = [
  "Structured training app access (web + mobile)",
  "Printable PDF logbook with load and RPE tracking",
  "HD movement video library",
];

export const programs: Program[] = [
  {
    id: "alpine-strength",
    index: "01",
    title: "Alpine Strength",
    spec: "10 WKS · 4X/WK · 50 MIN",
    weeks: 10,
    focus: "Maximal Strength & Functional Hypertrophy",
    outcome: "Measurable increases in squat, deadlift and press over three progressive blocks.",
    equipment: "Full Gym (Barbell, Rack, Dumbbells)",
    equipmentShort: "Full Gym",
    price: 149,
    week: [
      {
        day: "MON",
        type: "train",
        code: "AS-A",
        title: "Lower Strength",
        duration: "50 MIN",
        main: ["Back Squat 4×5 @ RPE 8", "Romanian Deadlift 3×8 @ 3-1-1"],
        accessory: "Split squat, Copenhagen plank",
      },
      {
        day: "TUE",
        type: "train",
        code: "AS-B",
        title: "Upper Push / Pull",
        duration: "50 MIN",
        main: ["Bench Press 4×5 @ RPE 8", "Weighted Pull-up 4×6 @ RPE 8"],
        accessory: "DB row, face pull",
      },
      { day: "WED", type: "rest", title: "Recovery", accessory: "Zone 2 walk 30–40 min" },
      {
        day: "THU",
        type: "train",
        code: "AS-C",
        title: "Hinge Strength",
        duration: "50 MIN",
        main: ["Trap Bar Deadlift 5×3 @ RPE 8", "Front Squat 3×6 @ RPE 7"],
        accessory: "Hip thrust, Pallof press",
      },
      {
        day: "FRI",
        type: "train",
        code: "AS-D",
        title: "Upper Volume",
        duration: "45 MIN",
        main: ["Overhead Press 4×6 @ RPE 8", "Chest-Supported Row 4×10 @ 2-0-2"],
        accessory: "Incline DB press, curls",
      },
      { day: "SAT", type: "rest", title: "Rest", accessory: "Optional outdoor activity" },
      { day: "SUN", type: "rest", title: "Rest", accessory: "Mobility flow 10 min" },
    ],
  },
  {
    id: "peak-engine",
    index: "02",
    title: "Peak Engine",
    spec: "8 WKS · 4X/WK · 45 MIN",
    weeks: 8,
    focus: "Hybrid Aerobic Capacity & Work Stamina",
    outcome: "Higher aerobic threshold and repeatable work capacity while maintaining strength.",
    equipment: "Gym + Erg, Treadmill, or Outdoor Trail",
    equipmentShort: "Gym + Erg/Trail",
    price: 129,
    week: [
      {
        day: "MON",
        type: "train",
        code: "PE-A",
        title: "Strength + Threshold",
        duration: "45 MIN",
        main: ["Front Squat 3×5 @ RPE 7", "Erg 4×4 min @ RPE 7 / 2 min easy"],
        accessory: "Walking lunge, dead bug",
      },
      {
        day: "TUE",
        type: "train",
        code: "PE-B",
        title: "Zone 2 Base",
        duration: "45 MIN",
        main: ["Run / Erg 40 min @ 65–75% HRmax"],
        accessory: "Calf raises, hip airplanes",
      },
      { day: "WED", type: "rest", title: "Recovery", accessory: "Easy walk 30 min" },
      {
        day: "THU",
        type: "train",
        code: "PE-C",
        title: "Strength + Intervals",
        duration: "45 MIN",
        main: ["Deadlift 3×4 @ RPE 7", "Treadmill 8×1 min @ RPE 9 / 1 min walk"],
        accessory: "Push-up, single-arm row",
      },
      { day: "FRI", type: "rest", title: "Rest", accessory: "Mobility flow 10 min" },
      {
        day: "SAT",
        type: "train",
        code: "PE-D",
        title: "Long Aerobic",
        duration: "50 MIN",
        main: ["Trail / Erg 50 min @ Zone 2, final 10 min tempo"],
        accessory: "Carry complex 3×40 m",
      },
      { day: "SUN", type: "rest", title: "Rest", accessory: "Full rest" },
    ],
  },
  {
    id: "precision-core",
    index: "03",
    title: "Precision Core & Mobility",
    spec: "6 WKS · 3X/WK · 30 MIN",
    weeks: 6,
    focus: "Joint Durability, Spine Resilience & Posture",
    outcome: "Stronger trunk, better hip and shoulder range, fewer desk-related aches.",
    equipment: "Bodyweight + Single Kettlebell",
    equipmentShort: "Bodyweight + Kettlebell",
    price: 89,
    week: [
      {
        day: "MON",
        type: "train",
        code: "PC-A",
        title: "Spine & Hips",
        duration: "30 MIN",
        main: ["KB Goblet Squat 3×8 @ 3-1-1", "Bird Dog 3×6/side @ 5 s hold"],
        accessory: "90/90 hip switches",
      },
      { day: "TUE", type: "rest", title: "Mobility", accessory: "Thoracic flow 10 min" },
      {
        day: "WED",
        type: "train",
        code: "PC-B",
        title: "Shoulders & Trunk",
        duration: "30 MIN",
        main: ["KB Turkish Get-up 3×2/side @ RPE 7", "Side Plank 3×30 s/side"],
        accessory: "Wall slides, prone Y-raise",
      },
      { day: "THU", type: "rest", title: "Mobility", accessory: "Hip CARs 10 min" },
      {
        day: "FRI",
        type: "train",
        code: "PC-C",
        title: "Loaded Integration",
        duration: "30 MIN",
        main: ["KB Swing 5×10 @ RPE 7", "Suitcase Carry 4×30 m/side"],
        accessory: "Cossack squat, hollow hold",
      },
      { day: "SAT", type: "rest", title: "Rest", accessory: "Walk 30 min" },
      { day: "SUN", type: "rest", title: "Rest", accessory: "Full rest" },
    ],
  },
];

export const getProgram = (id: ProgramId) => programs.find((p) => p.id === id) ?? programs[0]!;

export const testimonials = [
  {
    quote:
      "Four sessions a week, each finished inside fifty minutes. My deadlift went up 30 kg over the ten weeks.",
    name: "Martin, 39",
    role: "Investment Analyst, Zurich",
  },
  {
    quote:
      "The structure removed the decision-making. I open the app, follow the session, log the numbers.",
    name: "Elena, 34",
    role: "Architect, Basel",
  },
  {
    quote:
      "Six weeks of the mobility system and my lower back no longer limits my training or my travel.",
    name: "Tobias, 42",
    role: "Product Director, Zug",
  },
];

export const logistics = [
  {
    label: "Delivery Format",
    body: "Instant access via structured web and mobile view, printable PDF logsheets, and a concise HD movement demo library.",
  },
  {
    label: "Session Duration",
    body: "Fixed 30–50 minute sessions including a structured warm-up. Start on time, finish on time.",
  },
  {
    label: "Equipment Matrix",
    body: "01 — Full Gym · 02 — Gym + Erg/Trail · 03 — Bodyweight + Kettlebell",
  },
  {
    label: "Built For",
    body: "Busy professionals who want a repeatable weekly structure, measurable strength numbers, and resilient joints.",
  },
  {
    label: "Not Built For",
    body: "Anyone seeking daily novelty workouts, crash-diet challenges, or hype-driven fitness entertainment.",
  },
  {
    label: "Payment",
    body: "One flat payment per program. No subscriptions, no renewals, lifetime access.",
  },
];
