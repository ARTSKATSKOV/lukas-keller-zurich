export type ProgramId = "alpine-strength" | "peak-engine" | "precision-core";

export type ProgramCategory = "all" | "strength" | "hybrid" | "minimal";

export interface ExerciseBlock {
  name: string;
  prescription: string;
  intent: string;
}

export interface DayPlan {
  day: string;
  dayFull: string;
  type: "train" | "rest";
  code?: string;
  title: string;
  duration?: string;
  warmup?: string;
  main?: string[];
  exercises?: ExerciseBlock[];
  accessory?: string;
  coachNote?: string;
}

export interface ProgressionBlock {
  phase: string;
  weeks: string;
  objective: string;
}

export interface Program {
  id: ProgramId;
  index: string;
  category: Exclude<ProgramCategory, "all">;
  badge: string;
  title: string;
  tagline: string;
  spec: string;
  weeks: number;
  sessionsPerWeek: number;
  sessionMinutes: string;
  level: string;
  focus: string;
  outcome: string;
  idealFor: string;
  equipment: string;
  equipmentShort: string;
  price: number;
  blocks: ProgressionBlock[];
  week: DayPlan[];
}

export const CURRENCY = "CHF";

export const programCategories: ReadonlyArray<{ id: ProgramCategory; label: string }> = [
  { id: "all", label: "All Systems" },
  { id: "strength", label: "Barbell & Max Strength" },
  { id: "hybrid", label: "Hybrid Stamina & Trail" },
  { id: "minimal", label: "Minimal Gear & Joint Health" },
];

export const deliverables = [
  "Interactive web & mobile session view (no app-store subscription)",
  "Printable A4 Swiss-grid PDF logsheets with load & RPE columns",
  "Concise 20-second movement standards & setup video library",
  "14-day complimentary program swap if equipment or level changes",
];

export const programs: Program[] = [
  {
    id: "alpine-strength",
    index: "01",
    category: "strength",
    badge: "Most Selected",
    title: "Alpine Strength",
    tagline: "Progressive barbell force and joint resilience in four 50-minute sessions.",
    spec: "10 Weeks · 4×/Week · 50 Min",
    weeks: 10,
    sessionsPerWeek: 4,
    sessionMinutes: "50 min",
    level: "Intermediate · Basic barbell familiarity",
    focus: "Maximal Strength & Functional Hypertrophy",
    outcome:
      "Measurable increases in squat, hinge, and overhead press across three structured blocks.",
    idealFor:
      "Professionals and outdoor athletes with full gym access seeking dense, repeatable strength without 90-minute workouts.",
    equipment: "Full Gym (Barbell, Squat Rack, Dumbbells, Pull-up Bar)",
    equipmentShort: "Full Gym",
    price: 149,
    blocks: [
      {
        phase: "Block I",
        weeks: "Weeks 1–3",
        objective: "Positional tempo control, tendon preparation, and baseline RPE calibration.",
      },
      {
        phase: "Block II",
        weeks: "Weeks 4–7",
        objective: "Progressive heavy-load accumulation in primary squat, press, and hinge lifts.",
      },
      {
        phase: "Block III",
        weeks: "Weeks 8–10",
        objective: "High-force realization sets followed by a structured Week 10 taper.",
      },
    ],
    week: [
      {
        day: "MON",
        dayFull: "Monday",
        type: "train",
        code: "AS-A",
        title: "Lower Strength",
        duration: "50 min",
        warmup: "8 min · Ankle dorsiflexion, goblet squat pry, 3 progressive barbell ramp sets",
        main: ["Back Squat 4×5 @ RPE 8", "Romanian Deadlift 3×8 @ 3-1-1"],
        exercises: [
          {
            name: "High-Bar or Low-Bar Back Squat",
            prescription: "4 × 5 @ RPE 8",
            intent: "Leave 2 crisp reps in reserve; rest 2.5 min between working sets.",
          },
          {
            name: "Barbell Romanian Deadlift",
            prescription: "3 × 8 @ 3-1-1 tempo",
            intent: "3-second eccentric lower, 1-second pause at mid-shin, controlled drive.",
          },
        ],
        accessory: "Rear-foot elevated split squat (3×8/side), Copenhagen adductor plank (3×25s)",
        coachNote:
          "Prioritize identical bar speed across all four squat sets rather than chasing an ego load on Week 1.",
      },
      {
        day: "TUE",
        dayFull: "Tuesday",
        type: "train",
        code: "AS-B",
        title: "Upper Push / Pull",
        duration: "50 min",
        warmup: "7 min · Band pull-aparts, scapular push-ups, progressive bench warm-up",
        main: ["Bench Press 4×5 @ RPE 8", "Weighted Pull-up 4×6 @ RPE 8"],
        exercises: [
          {
            name: "Paused Barbell Bench Press",
            prescription: "4 × 5 @ RPE 8",
            intent: "Brief 1-second touch on chest to eliminate bounce and protect shoulders.",
          },
          {
            name: "Weighted or Strict Chin-up / Pull-up",
            prescription: "4 × 6 @ RPE 8",
            intent: "Full dead-hang extension at the bottom; scale with band or lat pulldown.",
          },
        ],
        accessory: "Single-arm dumbbell row (3×10/side), external-rotation face pull (3×15)",
        coachNote:
          "Alternate push and pull sets with 90 seconds between exercises to finish well inside 50 minutes.",
      },
      {
        day: "WED",
        dayFull: "Wednesday",
        type: "rest",
        title: "Active Recovery",
        duration: "30–40 min",
        accessory: "Brisk outdoor walk at conversational nasal-breathing pace (Zone 2).",
        coachNote:
          "Low-intensity circulation accelerates recovery between lower-body strength days.",
      },
      {
        day: "THU",
        dayFull: "Thursday",
        type: "train",
        code: "AS-C",
        title: "Hinge Strength",
        duration: "50 min",
        warmup: "8 min · 90/90 hip switches, kettlebell hinge patterning, deadlift ramp sets",
        main: ["Trap Bar Deadlift 5×3 @ RPE 8", "Front Squat 3×6 @ RPE 7"],
        exercises: [
          {
            name: "Trap Bar or Conventional Deadlift",
            prescription: "5 × 3 @ RPE 8",
            intent: "Reset dead-stop on the floor each rep; crisp hip lock without hyperextension.",
          },
          {
            name: "Barbell Front Squat",
            prescription: "3 × 6 @ RPE 7",
            intent: "Upright thoracic posture and quad-dominant knee travel.",
          },
        ],
        accessory: "Barbell hip thrust (3×8), cable Pallof anti-rotation press (3×10/side)",
        coachNote:
          "Triples keep mechanical tension high while avoiding technique breakdown under fatigue.",
      },
      {
        day: "FRI",
        dayFull: "Friday",
        type: "train",
        code: "AS-D",
        title: "Upper Volume",
        duration: "45 min",
        warmup: "6 min · Thoracic foam extension, wall slides, empty-bar overhead press",
        main: ["Overhead Press 4×6 @ RPE 8", "Chest-Supported Row 4×10 @ 2-0-2"],
        exercises: [
          {
            name: "Standing Barbell Overhead Press",
            prescription: "4 × 6 @ RPE 8",
            intent: "Brace ribs down and glutes tight; press vertically past ears.",
          },
          {
            name: "Incline Chest-Supported Dumbbell Row",
            prescription: "4 × 10 @ 2-0-2",
            intent: "Zero lower-back fatigue after Thursday's hinge session.",
          },
        ],
        accessory: "30° Incline dumbbell press (3×10), hammer curl + triceps superset (2×12)",
        coachNote: "Clean upper-body volume session leaving your weekend fresh for outdoor sport.",
      },
      {
        day: "SAT",
        dayFull: "Saturday",
        type: "rest",
        title: "Outdoor / Free Movement",
        accessory: "Optional hike, ski tour, swim, or cycling without structured targets.",
        coachNote: "Strength training exists to support life outside the gym — enjoy the weekend.",
      },
      {
        day: "SUN",
        dayFull: "Sunday",
        type: "rest",
        title: "Full Rest & Mobility",
        duration: "10 min",
        accessory: "Evening hip flexor & thoracic decompression flow (10 min optional).",
        coachNote: "Sleep and hydration set up Monday's squat session.",
      },
    ],
  },
  {
    id: "peak-engine",
    index: "02",
    category: "hybrid",
    badge: "Endurance + Iron",
    title: "Peak Engine",
    tagline: "Concurrent aerobic threshold and strength retention without burnout.",
    spec: "8 Weeks · 4×/Week · 45 Min",
    weeks: 8,
    sessionsPerWeek: 4,
    sessionMinutes: "45 min",
    level: "All levels · Comfortable running, rowing, or cycling",
    focus: "Hybrid Aerobic Capacity & Work Stamina",
    outcome:
      "Higher lactate threshold and repeatable climbing stamina while preserving maximal strength.",
    idealFor:
      "Runners, cyclists, mountaineers, and executives balancing endurance capacity with lean muscular durability.",
    equipment: "Gym + Concept2 Erg, Bike, Treadmill, or Trail",
    equipmentShort: "Gym + Erg / Trail",
    price: 129,
    blocks: [
      {
        phase: "Block I",
        weeks: "Weeks 1–3",
        objective: "Aerobic base consolidation and low-soreness submaximal strength maintenance.",
      },
      {
        phase: "Block II",
        weeks: "Weeks 4–6",
        objective: "Progressive threshold intervals paired with heavy low-rep compound lifts.",
      },
      {
        phase: "Block III",
        weeks: "Weeks 7–8",
        objective: "VO2max density intervals and benchmark 20-minute aerobic power output.",
      },
    ],
    week: [
      {
        day: "MON",
        dayFull: "Monday",
        type: "train",
        code: "PE-A",
        title: "Strength + Threshold",
        duration: "45 min",
        warmup: "6 min · Easy erg spin + dynamic lunge matrix",
        main: ["Front Squat 3×5 @ RPE 7", "Erg 4×4 min @ RPE 7 / 2 min easy"],
        exercises: [
          {
            name: "Barbell Front Squat",
            prescription: "3 × 5 @ RPE 7",
            intent: "Crisp force production with 3 reps in reserve — zero grinding.",
          },
          {
            name: "Row / Ski / Bike Threshold Repeats",
            prescription: "4 × 4 min @ RPE 7–8",
            intent: "Sustained sustainable output; 2 min easy recovery spin between intervals.",
          },
        ],
        accessory: "Walking dumbbell lunge (2×10/side), controlled dead bug (2×8/side)",
        coachNote:
          "Keeping squats at RPE 7 preserves leg freshness so every 4-minute interval hits target wattage.",
      },
      {
        day: "TUE",
        dayFull: "Tuesday",
        type: "train",
        code: "PE-B",
        title: "Zone 2 Aerobic Base",
        duration: "45 min",
        warmup: "5 min · Progressive walk-to-jog or easy erg cadence ramp",
        main: ["Run / Erg 40 min @ 65–75% HRmax"],
        exercises: [
          {
            name: "Continuous Zone 2 Run, Row, or Bike",
            prescription: "40 min @ 65–75% HRmax",
            intent:
              "Strictly conversational effort; build mitochondrial density without cortisol spike.",
          },
        ],
        accessory: "Single-leg bent-knee calf raises (3×12/side), hip airplanes (2×5/side)",
        coachNote: "Soleus calf work protects Achilles tendons as running or hiking volume climbs.",
      },
      {
        day: "WED",
        dayFull: "Wednesday",
        type: "rest",
        title: "Recovery Day",
        duration: "30 min",
        accessory: "Easy 30-minute walk outdoors.",
        coachNote: "Absorb Monday and Tuesday's combined mechanical and aerobic load.",
      },
      {
        day: "THU",
        dayFull: "Thursday",
        type: "train",
        code: "PE-C",
        title: "Strength + VO2 Intervals",
        duration: "45 min",
        warmup: "7 min · Hip hinge prep, kettlebell swings, progressive deadlift warm-up",
        main: ["Deadlift 3×4 @ RPE 7", "Treadmill 8×1 min @ RPE 9 / 1 min walk"],
        exercises: [
          {
            name: "Trap Bar or Conventional Deadlift",
            prescription: "3 × 4 @ RPE 7",
            intent: "Maintain posterior-chain power with minimal eccentric muscle damage.",
          },
          {
            name: "Incline Treadmill, Hill, or Bike Intervals",
            prescription: "8 × 1 min @ RPE 9 (1 min walk)",
            intent: "High aerobic power repeats; match pace from rep 1 through rep 8.",
          },
        ],
        accessory: "Weighted push-up (3×10), single-arm dumbbell row (3×10/side)",
        coachNote:
          "Slight 3–4% incline reduces impact forces while driving cardiac output cleanly.",
      },
      {
        day: "FRI",
        dayFull: "Friday",
        type: "rest",
        title: "Rest & Mobility",
        duration: "10 min",
        accessory: "10-minute ankle, hip flexor, and thoracic rotation sequence.",
        coachNote: "Keep Friday completely low-stress ahead of Saturday's long session.",
      },
      {
        day: "SAT",
        dayFull: "Saturday",
        type: "train",
        code: "PE-D",
        title: "Long Aerobic + Tempo Finish",
        duration: "50 min",
        warmup: "First 10 minutes settled strictly in easy Zone 1–2",
        main: ["Trail / Erg 50 min @ Zone 2, final 10 min tempo"],
        exercises: [
          {
            name: "Progressive Endurance Session",
            prescription: "40 min Zone 2 + 10 min @ RPE 7",
            intent: "Teaches smooth fuel utilization and strong pacing in the final 20%.",
          },
        ],
        accessory: "Heavy farmer / suitcase carry complex (3×40 m)",
        coachNote:
          "Loaded carries under mild aerobic fatigue build bulletproof trunk stability for mountain terrain.",
      },
      {
        day: "SUN",
        dayFull: "Sunday",
        type: "rest",
        title: "Complete Rest",
        accessory: "Full off day — zero structured training.",
        coachNote: "Adaptation happens during recovery.",
      },
    ],
  },
  {
    id: "precision-core",
    index: "03",
    category: "minimal",
    badge: "Home & Travel Ready",
    title: "Precision Core & Mobility",
    tagline: "Joint durability, spinal resilience, and Kettlebell strength in 30 minutes.",
    spec: "6 Weeks · 3×/Week · 30 Min",
    weeks: 6,
    sessionsPerWeek: 3,
    sessionMinutes: "30 min",
    level: "All levels · Zero gym membership needed",
    focus: "Joint Durability, Spine Resilience & Posture",
    outcome:
      "Stronger deep trunk control, restored hip and overhead range, and fewer desk- or flight-related aches.",
    idealFor:
      "Frequent travelers, desk-intensive executives, or lifters rebuilding joint integrity between heavy barbell blocks.",
    equipment: "Floor Space + One Kettlebell (12–24 kg)",
    equipmentShort: "Bodyweight + Kettlebell",
    price: 89,
    blocks: [
      {
        phase: "Block I",
        weeks: "Weeks 1–2",
        objective: "Controlled articular rotations, diaphragmatic bracing, and isometric holds.",
      },
      {
        phase: "Block II",
        weeks: "Weeks 3–4",
        objective: "Loaded eccentric mobility and single-kettlebell anti-rotation strength.",
      },
      {
        phase: "Block III",
        weeks: "Weeks 5–6",
        objective: "Dynamic kettlebell integration, ballistic hip power, and resilient carries.",
      },
    ],
    week: [
      {
        day: "MON",
        dayFull: "Monday",
        type: "train",
        code: "PC-A",
        title: "Spine & Hips",
        duration: "30 min",
        warmup: "5 min · Cat-camel segmentation + deep squat breathing",
        main: ["KB Goblet Squat 3×8 @ 3-1-1", "Bird Dog 3×6/side @ 5 s hold"],
        exercises: [
          {
            name: "Tempo Kettlebell Goblet Squat",
            prescription: "3 × 8 @ 3-1-1",
            intent: "Active hip flexion into the bottom pause while keeping lumbar spine neutral.",
          },
          {
            name: "Braced Isometric Bird Dog",
            prescription: "3 × 6 / side (5s hold)",
            intent: "Posterior chain + deep multifidus co-contraction without pelvic tilt.",
          },
        ],
        accessory: "Controlled 90/90 internal/external hip switches (3×6/side)",
        coachNote:
          "Fits cleanly before morning meetings — zero CNS exhaustion, immediate hip freedom.",
      },
      {
        day: "TUE",
        dayFull: "Tuesday",
        type: "rest",
        title: "Micro-Mobility",
        duration: "10 min",
        accessory: "Optional 10-minute thoracic book-openers and neck decompression.",
        coachNote: "Can be done right beside your desk or hotel room floor.",
      },
      {
        day: "WED",
        dayFull: "Wednesday",
        type: "train",
        code: "PC-B",
        title: "Shoulders & Trunk",
        duration: "30 min",
        warmup: "5 min · Scapular CARs + quadruped thoracic rotations",
        main: ["KB Turkish Get-up 3×2/side @ RPE 7", "Side Plank 3×30 s/side"],
        exercises: [
          {
            name: "Slow Kettlebell Turkish Get-Up",
            prescription: "3 × 2 / side @ RPE 7",
            intent: "360-degree shoulder stability and cross-body trunk linkage.",
          },
          {
            name: "Strict Forearm Side Plank",
            prescription: "3 × 30s / side",
            intent: "Lateral trunk endurance (quadratus lumborum & glute medius).",
          },
        ],
        accessory: " Serratus wall slides (3×8), prone Y-T-W scapular raises (2×8)",
        coachNote: "Pause for one full breath at every transition of the get-up.",
      },
      {
        day: "THU",
        dayFull: "Thursday",
        type: "rest",
        title: "Hip Articular Flow",
        duration: "10 min",
        accessory: "Standing hip CARs + couch stretch (2 min/side).",
        coachNote: "Directly reverses prolonged sitting or flights.",
      },
      {
        day: "FRI",
        dayFull: "Friday",
        type: "train",
        code: "PC-C",
        title: "Loaded Integration",
        duration: "30 min",
        warmup: "5 min · Glute bridge marches + kettlebell deadlift hike practice",
        main: ["KB Swing 5×10 @ RPE 7", "Suitcase Carry 4×30 m/side"],
        exercises: [
          {
            name: "Hardstyle Kettlebell Swing",
            prescription: "5 × 10 @ RPE 7 (EMOM)",
            intent: "Crisp hip snap on the minute, 40 seconds standing nasal recovery.",
          },
          {
            name: "Unilateral Kettlebell Suitcase Carry",
            prescription: "4 × 30 m / side",
            intent: "Walk tall without lateral lean; elite anti-lateral-flexion trunk stimulus.",
          },
        ],
        accessory: "Assisted Cossack squat (2×6/side), hollow-body hold (3×20s)",
        coachNote: "Thirty focused minutes leaving you energized rather than depleted.",
      },
      {
        day: "SAT",
        dayFull: "Saturday",
        type: "rest",
        title: "Active Walk",
        duration: "30 min",
        accessory: "Unstructured 30-minute walk outdoors.",
        coachNote: "Natural gait integrates the hip extension gained during the week.",
      },
      {
        day: "SUN",
        dayFull: "Sunday",
        type: "rest",
        title: "Full Rest",
        accessory: "Complete rest.",
        coachNote: "Ready for Monday's progression.",
      },
    ],
  },
];

export const getProgram = (id: ProgramId) => programs.find((p) => p.id === id) ?? programs[0]!;

export const testimonials = [
  {
    programTitle: "01 · Alpine Strength",
    metric: "+30 kg deadlift · 0 missed weeks",
    quote:
      "Four sessions a week, each finished inside fifty minutes before markets open. My trap-bar deadlift moved up 30 kg over ten weeks with zero lower-back fatigue.",
    name: "Martin W., 39",
    role: "Portfolio Manager · Zürich",
  },
  {
    programTitle: "02 · Peak Engine",
    metric: "−18 sec/km threshold pace",
    quote:
      "The structure eliminated daily decision fatigue. I open the session sheet, hit the prescribed RPE, log the numbers, and still have legs for weekend ridge tours.",
    name: "Elena R., 34",
    role: "Partner Architect · Basel",
  },
  {
    programTitle: "03 · Precision Core & Mobility",
    metric: "3×30 min/wk · Travel-proof",
    quote:
      "Six weeks with one 16 kg kettlebell at home and my chronic desk stiffness disappeared. It reads like an engineering manual rather than fitness hype.",
    name: "Tobias M., 42",
    role: "VP of Engineering · Zug",
  },
];

export const logistics = [
  {
    label: "Delivery Format",
    body: "Instant browser-based mobile & desktop training view, printable A4 PDF logbooks, and concise 20-second movement demos.",
  },
  {
    label: "Fixed Session Cap",
    body: "Every session is engineered around a strict 30–50 minute clock — warm-up, main work, and accessories included.",
  },
  {
    label: "RPE Autoregulation",
    body: "Loads adapt automatically to sleep, work stress, and travel via clear Reps-in-Reserve (RPE) targets.",
  },
  {
    label: "Built For",
    body: "Time-constrained professionals and endurance athletes who value repeatable structure, measurable strength, and durable joints.",
  },
  {
    label: "Not Built For",
    body: "Anyone looking for random daily entertainment workouts, Influencer challenges, or recurring app subscriptions.",
  },
  {
    label: "Commercial Terms",
    body: "One transparent CHF payment per system. Lifetime access to updates, plus a 14-day free program exchange.",
  },
];

export const faqs = [
  {
    question: "How do I use the program in the gym — is there an app subscription?",
    answer:
      "No subscription and nothing to install from an app store. Immediately after checkout you receive a clean, mobile-optimized training view for gym use alongside printable A4 Swiss-grid PDF logsheets if you prefer pen and paper.",
  },
  {
    question: "What happens if work or travel forces me to miss a session?",
    answer:
      "Every program includes a clear rolling-week rule: you never 'fall behind' a calendar date. Simply pick up with the next sequential session (e.g., AS-C) when you return, keeping joint volume and recovery balanced.",
  },
  {
    question: "How do I know which of the three systems to start with?",
    answer:
      "Choose Alpine Strength if you have barbell access and want maximal strength; Peak Engine if you combine running, cycling, or ski touring with lifting; or Precision Core & Mobility if you train at home with a single kettlebell or want to bulletproof your spine and hips first.",
  },
  {
    question: "What does '@ RPE 8' or '@ 3-1-1' mean if I haven't trained that way before?",
    answer:
      "Every term is explained in plain English inside the guide. RPE 8 simply means stopping a set with 2 clean repetitions still in reserve — allowing you to progress safely without grinding to failure. Tempo 3-1-1 means 3 seconds lowering, 1 second pause, 1 second lifting.",
  },
  {
    question: "Can I repeat a program once I finish the 6, 8, or 10 weeks?",
    answer:
      "Yes. Because progression is governed by RPE and logged working weights rather than fixed percentages, most clients run Alpine Strength or Peak Engine two to three times per year with steadily higher baseline numbers.",
  },
  {
    question: "What if I pick a program and realize my gym lacks a piece of equipment?",
    answer:
      "Each lift already lists a direct movement substitution (for example, conventional or dumbbell deadlifts in place of a trap bar). If the overall program doesn't fit your setup within 14 days, reply to your receipt for an immediate swap to either of the other two systems.",
  },
];

export function formatProgramLogsheetText(program: Program): string {
  const lines: string[] = [
    `LUKAS KELLER — ZURICH STRENGTH & CONDITIONING`,
    `SYSTEM ${program.index}: ${program.title.toUpperCase()} (${program.spec})`,
    `Focus: ${program.focus}`,
    `Equipment: ${program.equipment}`,
    `====================================================================`,
    ``,
    `WEEK 1 MICROCYCLE LOGSHEET`,
    ``,
  ];

  for (const day of program.week) {
    lines.push(
      `[${day.day}] ${day.title}${day.code ? ` (${day.code})` : ""}${day.duration ? ` — ${day.duration}` : ""}`,
    );
    if (day.warmup) {
      lines.push(`  Warm-up: ${day.warmup}`);
    }
    if (day.exercises && day.exercises.length > 0) {
      for (const ex of day.exercises) {
        lines.push(`  • ${ex.name}: ${ex.prescription}`);
        lines.push(`    Load logged: [ ________ kg ]   RPE: [ ____ ]   Notes: ${ex.intent}`);
      }
    } else if (day.main) {
      for (const item of day.main) {
        lines.push(`  • ${item}   |   Load: [ ________ kg ]`);
      }
    }
    if (day.accessory) {
      lines.push(`  Accessory / Recovery: ${day.accessory}`);
    }
    lines.push(``);
  }

  lines.push(`© Lukas Keller · Strength & Conditioning · Zürich, Switzerland`);
  return lines.join("\n");
}
